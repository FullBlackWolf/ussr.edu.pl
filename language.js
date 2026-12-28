(()=>{
let eo=false
const setting='pdu.lang',root=document.documentElement
try{eo=localStorage.getItem(setting)==='eo'}catch{}
if(eo){
 root.lang='eo'
 const script=document.createElement('script')
 script.src='/esperanto.js?v=1'
 document.head.append(script)
}
function switchLanguage(){
 try{localStorage.setItem(setting,eo?'en':'eo');location.reload()}catch{
 if(eo){location.reload();return}
 const script=document.createElement('script')
 root.lang='eo';eo=true;script.src='/esperanto.js?v=1';document.head.append(script)
 }
}
document.addEventListener('DOMContentLoaded',()=>{
 const holders=document.querySelectorAll('header .utility,header .mobile')
 for(const h of holders.length?holders:document.querySelectorAll('header')){
  const b=document.createElement('button')
  b.className='switchLanguage';b.type='button';b.translate=false
  b.textContent=eo?'English':'Esperanto'
  b.setAttribute('aria-label',eo?'English':'Esperanto');b.lang=eo?'en':'eo'
  b.onclick=switchLanguage
  h.insertBefore(b,h.querySelector('.find'))
 }
})
window.addEventListener('pageshow',e=>{if(e.persisted)try{if((localStorage.getItem(setting)==='eo')!==eo)location.reload()}catch{}})
})()
