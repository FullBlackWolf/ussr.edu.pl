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
const labels={confirm:'Confirm forwarding',creating:'Preparing payment',code:'Check your inbox',pending:'Pay with Alipay',paid:'Payment verified',active:'Address activated',sent:'Welcome to Chelomey',review:'Processing delayed',expired:'Order closed'}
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
 refresh();$('#details').hidden=true;$('#next').hidden=false
 $('#step').textContent=labels[r.state]
 $('#help').textContent=({confirm:'Open the Cloudflare confirmation email in your inbox and approve forwarding. We check automatically. No payment is due until verification succeeds.',creating:'We are preparing your personal Alipay QR code. Please wait.',code:'Enter the six digits sent to your forwarding inbox within ten minutes. Check the junk folder too.',
 pending:'Scan with Alipay to pay CNY 1.99 once for '+r.alias+'@ussr.edu.pl. Use this QR code only. We check your payment automatically. Do not pay twice.',
 paid:'Your registration is reserved. Please keep this order number. No further payment is needed.',
 active:'Your address is active. We are sending the letter to your new address.',
 sent:'Your letter was sent to '+r.alias+'@ussr.edu.pl for forwarding to your inbox. Check the junk folder if it does not arrive.',
 review:'Keep the order number below and contact our mail desk. Do not pay again. '+(r.support||''),
 expired:'This session has ended. If you paid, keep the order number and contact '+(r.support||'the mail desk')+' before starting again.'})[r.state]
 $('#otp').hidden=r.state!=='code';$('#reset').hidden=!['code','expired'].includes(r.state)
 $('#qr').hidden=!r.qr;if(r.qr)$('#qr').src=r.qr
 $('#ref').textContent=r.ref?'Order '+r.ref:''
 if(['confirm','creating','pending','paid','active'].includes(r.state))polling=setTimeout(check,6000)
}
async function check(){
 try{const r=await request('status');statusText('');state(r)}
 catch{statusText('Reconnecting. Please keep this page open and do not pay again.');polling=setTimeout(check,20000)}
}
$('#reset').onclick=async()=>{
 try{await request('reset');location.reload()}catch(e){statusText(message(e.message))}
}
$('#details').onsubmit=async e=>{
 e.preventDefault();const error=valid()
 if(error){statusText(error);return}
 statusText('')
 if(preview){await expand();statusText('This sample is yours to keep. No payment was taken and no address was created.');return}
 if(!challenge){statusText('Complete the verification first.');return}
 $('#submit').disabled=true
 try{state(await request('start',{alias:aliasValue(),nick:nameValue(),inbox:inbox.value.trim(),challenge}))}
 catch(err){statusText(message(err.message));challenge='';turnstile.reset(widget)}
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
 $('#optional').textContent='Required';inbox.required=true
 $('#submit').textContent='Send verification code →'
 $('#notice').textContent='Verify your inbox before paying. One confirmed payment opens one forwarding address. No recurring fee.'
 try{
 const cfg=await request('config')
 $('#notice').textContent+=' We use your details for verification, forwarding and delivery through '+cfg.provider+' and Resend. For help or removal, contact '+cfg.support+'.'
 const r=await request('status')
 if(r.state){state(r);return}
 const s=document.createElement('script')
 s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
 s.onload=()=>turnstile.ready(()=>{widget=turnstile.render('#challenge',{sitekey:cfg.sitekey,action:'pdu_mail',size:'flexible',callback:t=>{challenge=t},'expired-callback':()=>{challenge=''}});$('#submit').disabled=false})
 s.onerror=()=>statusText('Verification is unavailable. Registration is paused.')
 document.head.append(s)
 }catch{statusText('Registration is temporarily unavailable. No payment has been taken on this page.')}
}
init().catch(()=>statusText('Please reload to load the letter fonts.'))


