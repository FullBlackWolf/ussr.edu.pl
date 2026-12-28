'use strict'
const $=s=>document.querySelector(s)
const preview=$('[name=mode]').content==='preview'
const canvas=$('canvas'),alias=$('#alias'),nick=$('#nick'),inbox=$('#inbox')
let generation=0, timer, issued=false, stamp='', challenge='', widget, polling
const statusText=t=>$('#status').textContent=t
const aliasValue=()=>alias.value.trim().toLowerCase()
const nameValue=()=>nick.value.normalize('NFC').trim()
function message(s){return String(s||'').slice(0,240)}
async function draw(){
 const id=++generation, tmp=document.createElement('canvas')
 await renderLetter(tmp,nameValue().slice(0,160),aliasValue(),!issued,stamp)
 if(id!==generation)return
 canvas.width=tmp.width;canvas.height=tmp.height;canvas.getContext('2d').drawImage(tmp,0,0)
}
function refresh(){
 $('#example').textContent=(aliasValue()||'yourname')+'@ussr.edu.pl'
 clearTimeout(timer);timer=setTimeout(draw,260)
}
for(let input of [alias,nick])input.oninput=refresh
function valid(){
 if(!/^[a-z0-9][a-z0-9._-]{1,30}[a-z0-9]$/.test(aliasValue())||/[._-]{2}/.test(aliasValue()))return 'Use 3–32 characters. Start and end with a letter or number, and separate punctuation with letters or numbers.'
 if(!/[\p{L}\p{N}\p{S}]/u.test(nameValue())||/[\p{Cc}\u202a-\u202e\u2066-\u2069]/u.test(nameValue())||[...nameValue()].length>40)return 'Choose a visible nickname of up to 40 characters.'
 if(/@(?:[^@]+\.)?ussr\.edu\.pl$/i.test(inbox.value))return 'Please use a separate inbox outside ussr.edu.pl.'
}
async function expand(){
 clearTimeout(timer);await draw()
 $('#big').src=canvas.toDataURL()
 if(!$('dialog').open)$('dialog').showModal()
 $('dialog').scrollTop=0
}
$('#zoom').onclick=$('#enlarge').onclick=expand
$('#close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()}
$('#save').onclick=$('#saveBig').onclick=async()=>{
 await draw();const a=document.createElement('a');a.download='Chelomey-'+(issued?'letter':'preview')+'.png';a.href=canvas.toDataURL();a.click()
}
const labels={confirm:'Checking your address',verified:'Opening your address',code:'Check your inbox',active:'Address activated',sent:'Welcome to Chelomey',review:'Please contact the mail desk',expired:'Application closed'}
let nonce=''
async function request(action,data={}){
 if(preview)throw Error('Registration is not open.')
 const res=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),cache:'no-store',signal:AbortSignal.timeout(25000)})
 const r=await res.json()
 if(!res.ok)throw Error(r.error||'Please try again later.')
 return r
}
function state(r){
 clearTimeout(polling)
 if(!r.state){if(!preview&&$('#details').hidden)location.reload();return}
 alias.value=r.alias;nick.value=r.nick;issued=['active','sent'].includes(r.state);stamp=r.date||''
 refresh();$('#details').hidden=true;$('#next').hidden=false;$('#qqSign').hidden=true
 $('#step').textContent=labels[r.state]
 $('#help').textContent=({confirm:'We are checking availability. Please wait.',verified:'Your inbox is verified. Your free address will be ready shortly.',code:'Enter the six digits sent to your forwarding inbox within ten minutes. Check the junk folder too.',
 active:'Your address is active. Your commemorative letter is on its way.',
 sent:'Your letter was sent to '+r.alias+'@ussr.edu.pl for forwarding to your inbox.',
 review:'Please include your reference when you contact '+(r.support||'the mail desk')+'.',
 expired:'Your code expired or the address was unavailable. You can edit your details and try again.'})[r.state]
 $('#otp').hidden=r.state!=='code';$('#reset').hidden=!['code','expired'].includes(r.state)
 $('#ref').textContent=r.ref?'Reference '+r.ref:''
 if(['confirm','verified','active'].includes(r.state))polling=setTimeout(check,4000)
 if(r.state==='sent'&&nonce)account().catch(()=>statusText('Sign in again to check your allowance.'))
}
let paymentPoll
function showCredits(data){
 clearTimeout(paymentPoll)
 const panel=$('#purchase'),offers=$('#offers'),order=data.order
 panel.hidden=!data.offers?.length
 if(panel.hidden)return
 const pending=order&&!['closed','credited'].includes(order.state)
 $('#ticket').hidden=order?.state!=='scan'
 offers.replaceChildren()
 const hint=$('#paymentStatus')
 hint.textContent=order?({scan:'Scan with Alipay. Enter the pairing code below and confirm the address before paying.',pending:'Waiting for Alipay. If you already paid, do not pay again.',verified:'Payment verified. Applying credits…',credited:'Your last purchase was added to your balance.',closed:'This checkout has expired.',review:'This payment needs review. Please contact the mail desk without paying again.'})[order.state]:''
 if(order)hint.textContent+=' '+order.units+' forwards · ¥'+order.amount+' · '+order.ref
 if(!pending)for(const pack of data.offers){
  const buy=document.createElement('button')
  buy.type='button';buy.className='pack'
  buy.textContent=pack.units+' forwards · ¥'+pack.amount
  buy.onclick=async()=>{
   for(const b of offers.children)b.disabled=true
   try{showCredits(await request('topup',{units:pack.units}))}
   catch(e){hint.textContent=message(e.message);for(const b of offers.children)b.disabled=false}
  }
  offers.append(buy)
 }
 if(order?.state==='scan'){
  $('#pairing').textContent=order.pin
  $('#paymentCode').src=order.qr
  $('#openAlipay').href=order.url
 }
 if(pending&&order.state!=='review')paymentPoll=setTimeout(()=>account().catch(()=>statusText('Sign in with QQ again to check your balance. Do not pay twice.')),6000)
}

async function account(){
 const r=await request('account')
 if(!r.alias)return false
 $('#balance').hidden=false
 $('#balanceAddress').textContent=r.alias+'@ussr.edu.pl'
 $('#freeCount').textContent=r.free+' / 10'
 $('#extraCount').textContent=r.paid
 showCredits(r)
 $('#details').hidden=true
 return true
}
async function check(){
 try{const r=await request('status');statusText('');state(r)}
 catch{statusText('Reconnecting. Please keep this page open.');polling=setTimeout(check,20000)}
}
$('#reset').onclick=async()=>{
 try{await request('reset');location.reload()}catch(e){statusText(message(e.message))}
}
$('#qqSign').onclick=async()=>{
 if(preview)return
 $('#qqSign').disabled=true
 try{
  const {url}=await request('qq/begin')
  const target=new URL(url)
  if(target.origin!=='https://graph.qq.com'||target.pathname!=='/oauth2.0/authorize')throw Error('Unexpected sign-in address.')
  location.assign(target.href)
 }catch(e){statusText(message(e.message));$('#qqSign').disabled=false}
}
$('#details').onsubmit=async e=>{
 e.preventDefault();const error=valid()
 if(error){statusText(error);return}
 statusText('')
 if(preview){await expand();statusText('Your sample stays on this device. No address was created.');return}
 if(!nonce||!challenge){statusText('Complete QQ sign-in and verification first.');return}
 $('#submit').disabled=true
 try{
  let proof
  try{proof=await campusProof(nonce)}catch{throw Error('Allow site storage in this browser to complete the device check.')}
  state(await request('start',{alias:aliasValue(),nick:nameValue(),inbox:inbox.value.trim(),challenge,...proof}))
 }catch(err){statusText(message(err.message));challenge='';turnstile.reset(widget)}
 finally{$('#submit').disabled=false}
}
$('#otp').onsubmit=async e=>{
 e.preventDefault();$('#otp button').disabled=true;statusText('Checking your code…')
 try{const r=await request('verify',{code:$('#code').value});statusText('');state(r)}
 catch(err){statusText(message(err.message))}
 finally{$('#otp button').disabled=false}
}
async function init(){
 await draw()
 if(preview){$('#submit').disabled=false;return}
 $('#details').hidden=true;$('#optional').textContent='Required';inbox.required=true
 $('#submit').textContent='Send verification code →'
 try{
  const cfg=await request('config')
  nonce=cfg.nonce
  $('#notice').textContent='One address per QQ account and browser. To prevent duplicate registrations, we use a secure cookie and a local browser key. Mail is forwarded through Tencent Cloud. For help, contact '+cfg.support+'.'
  const r=await request('status')
  if(r.state&&!(r.state==='sent'&&!nonce)){state(r);return}
  if(!nonce){
   $('#qqSign').disabled=false
   if(location.search.includes('qq=failed'))statusText('QQ sign-in was cancelled or expired. Please try again.')
   return
  }
  $('#qqSign').hidden=true
  if(await account())return
  $('#details').hidden=false
  const s=document.createElement('script')
  s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
  s.onload=()=>turnstile.ready(()=>{widget=turnstile.render('#challenge',{sitekey:cfg.sitekey,action:'pdu_mail',size:'flexible',callback:t=>{challenge=t},'expired-callback':()=>{challenge=''}});$('#submit').disabled=false})
  s.onerror=()=>statusText('Verification is unavailable. Registration is paused.')
  document.head.append(s)
 }catch{statusText('Registration is temporarily unavailable. Please try again later.')}
}
init().catch(()=>statusText('Please reload to load the letter fonts.'))
