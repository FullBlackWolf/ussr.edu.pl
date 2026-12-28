(()=>{
const $=s=>document.querySelector(s),desk=$('#portal')
const menu=location.pathname.startsWith('/canteen'),daily=!!$('#week')
const data=JSON.parse($('#deskData').textContent)
const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
const hours=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key='pdu.week.v1'
const read=()=>{try{const v=JSON.parse(localStorage.getItem(key)||'null');if(Array.isArray(v?.plan)&&Array.isArray(v?.tray))return v}catch{}return {plan:[],tray:[],serial:0}}
let state=read(),filter={q:'',type:'',day:''}
const prefill=data.find(c=>c.id===new URLSearchParams(location.search).get('class'))
if(prefill&&prefill.code){filter.q=prefill.code;$('#findSlot').value=filter.q}
if(!daily){
 $('#portal').insertAdjacentHTML('afterbegin','<a class="deskJump" href="#booking-panel"></a>')
 $('.deskgrid aside').id='booking-panel'
}
const session=data.find(a=>a.id===new URLSearchParams(location.search).get('session'))
if(session&&!menu){filter.q=session.title;$('#findSlot').value=filter.q}
function diningPreset(){if(menu&&new URLSearchParams(location.search).get('counter')==='diner'){state.counter=3;state.day=5;state.pick=8}}
const stamp=a=>days[a.day]+' · '+hours(a.start)+'–'+hours(a.start+a.length)
const sorted=()=>[...state.plan].sort((a,b)=>a.day-b.day||a.start-b.start)
function mixer(a){
 const parts=a.ingredients.split(' · ')
 return '<details class="mix"><summary>Recompose ingredients</summary><div class="bands"></div>'+parts.map((t,i)=>'<label>'+esc(t)+'<input type="range" aria-label="'+esc(t)+' share" min="0" max="100" value="'+[60,30,10][i]+'"></label>').join('')+'<p class="mixNote"></p></details>'
}
function blend(el){
 const sliders=[...el.querySelectorAll('input')],v=sliders.map(i=>Number(i.value))
 const total=v.reduce((a,b)=>a+b,0)
 const mix=v.map(x=>total?Math.floor(x/total*100):0)
 if(total){
  const left=100-mix.reduce((a,b)=>a+b,0)
  const order=v.map((_,i)=>i).sort((a,b)=>(100*v[b]%total)-(100*v[a]%total))
  for(const i of order.slice(0,left))mix[i]++
 }
 el.querySelector('.bands').innerHTML=mix.map(p=>'<i style="width:'+p+'%"></i>').join('')
 const recipe=sliders.map((i,j)=>(i.dataset.ingredient||i.getAttribute('aria-label').replace(/ share$/,''))+' '+mix[j]+'%').join(' · ')
 el.querySelector('.mixNote').textContent=total?recipe:'Choose at least one ingredient.'
 el.closest('.dish').querySelector('[data-add]').disabled=!total
 el.dataset.recipe=recipe
}
const overlap=a=>state.plan.find(b=>b.day===a.day&&a.start<b.start+b.length&&b.start<a.start+a.length)
const report=message=>{$('#status').textContent=message;$('#liveMessage').textContent=message;$('#liveMessage').hidden=!message;clearTimeout(report.timer);report.timer=setTimeout(()=>$('#liveMessage').hidden=true,4100)}
desk.insertAdjacentHTML('beforeend','<div hidden id="liveMessage"></div>')
const save=message=>{
 try{localStorage.setItem(key,JSON.stringify(state))}catch{message='This browser could not save your changes. Enable site storage to use My week.';state=read()}
 paint();report(message)
}
function entry(a){
 const body=a.category==='Meal'?'<ul>'+a.items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>':''
 return '<div class="booking"><small class="meta">'+esc(a.category)+' · '+esc(stamp(a))+'</small><h3><a href="'+(/^\/[a-z0-9/-]+(?:#studio)?$/.test(a.url)?a.url:'/campus/')+'">'+esc(a.title)+'</a></h3><p>'+esc(a.room)+'</p>'+body+'<a class="mapTrip" href="/map/?event='+encodeURIComponent(a.id)+'">Plan commute ↗</a><button class="minor" data-remove="'+esc(a.id)+'">'+(a.category==='Class'?'Drop class':a.category==='Meal'?'Cancel order':a.commons?'Cancel reservation':'Leave activity')+'</button></div>'
}
function blocked(b){return 'Time conflict with '+b.title+' · '+stamp(b)+'. Choose another time or remove the existing booking in My week.'}
function list(){
 const entries=data.filter(a=>(!filter.type||filter.type===(a.subject||a.category))&&(!filter.day||String(a.day)===filter.day)&&filter.q.toLowerCase().trim().split(/\s+/).every(k=>Object.values(a).map(v=>v+' '+(window.pduTranslate?.(String(v))||'')).join(' ').toLowerCase().includes(k)))
 $('#available').innerHTML='<p class="meta">'+entries.length+' of '+data.length+'</p>'+entries.map(a=>{
  const has=state.plan.some(b=>b.id===a.id),other=overlap(a)
  if(menu)return '<article class="dish"><img src="/assets/photos/'+({flask:'ration',star:'cola'}[a.id]||a.id)+'.webp" alt=""><div><span class="meta">'+a.category+' · '+a.heat+'</span><h3>'+a.title+'</h3><p>'+a.story+'</p><small>'+a.ingredients+'</small><div class="recipe"><label>Texture<select class="texture"><option>'+a.texture+'</option><option>Light foam</option><option>Smooth purée</option></select></label><label>Portion<select class="portion"><option>Regular</option><option>Small</option><option>Large</option></select></label></div><button class="cta" data-add="'+a.id+'">Add to tray</button></div></article>'
  return '<article class="offering"><small class="meta">'+(a.code||a.category)+' · '+stamp(a)+'</small><h3><a href="'+a.url+'">'+a.title+' ↗</a></h3><p>'+a.intro+'</p><small>'+(a.subject?a.subject+' · ':'')+a.room+'</small><button class="'+(has?'minor':'cta')+'" '+(has?'data-remove':'data-add')+'="'+a.id+'">'+(has?(a.category==='Class'?'Drop class':'Leave activity'):(a.category==='Class'?'Add class':'Join activity'))+'</button>'+(!has&&other?'<p class="conflict">Clashes with '+esc(other.title)+'</p>':'')+'</article>'
 }).join('')+(!entries.length?'<p>No matches. <button class="minor" id="unfilter">Show everything</button></p>':'')
 if(menu)for(const [i,div] of [...document.querySelectorAll('.dish')].entries()){
  div.querySelector('.recipe').insertAdjacentHTML('beforebegin',mixer(entries[i]))
  blend(div.querySelector('.mix'))
 }
}
const counters=['Tower kitchen','Lake pavilion','Meridian counter','Subsonic Underwater Panorama Restaurant']
const slots=[480,510,720,750,780,810,1020,1050,1080,1110,1140,1170]
function basket(){
 $('.deskJump').textContent=menu?'My tray ('+state.tray.reduce((s,x)=>s+x.qty,0)+') ↓':'My bookings ↓'
 if(!menu){
 const picked=sorted().filter(a=>$('#chooseType')&&(data[0].category==='Class'?a.category==='Class':!['Class','Meal','Commons'].includes(a.category)))
 $('#basket').innerHTML=(picked.map(entry).join('')||'<p>Choose a session to begin.</p>')+'<a class="more" href="/campus/">View my week →</a>'
 return
 }
 const options=(a,selected,label=x=>x)=>a.map((v,i)=>'<option value="'+i+'" '+(selected===i?'selected':'')+'>'+label(v)+'</option>').join('')
 $('#basket').innerHTML=state.tray.map((a,i)=>'<div class="booking"><h3>'+esc(a.title)+'</h3><p>'+esc(a.portion)+' · '+esc(a.texture)+'</p><small>'+esc(a.recipe||'')+'</small><div class="quantity"><button aria-label="Remove one '+esc(a.title)+'" data-minus="'+i+'">−</button><b>'+a.qty+'</b><button aria-label="Add one '+esc(a.title)+'" data-plus="'+i+'">+</button></div></div>').join('')+
 (state.tray.length?'<label>Collection counter<select id="counter">'+options(counters,state.counter||0)+'</select></label><label>Collection day<select id="day">'+options(days,state.day||0)+'</select></label><label>Ten-minute pickup<select id="pick">'+options(slots,state.pick??2,hours)+'</select></label><p>Common table · No charge</p><button class="cta" id="place">Place order</button>':'<p>Your tray is empty. Choose a dish and its texture to start.</p>')+'<p><a class="more" href="/campus/">My week →</a></p>'+sorted().filter(a=>a.category==='Meal').map(entry).join('')
}
function paint(){
 if(!daily){list();basket();return}
 const n=state.plan.filter(a=>a.category==='Class').length,k=state.plan.filter(a=>a.category==='Meal').length
 const cc=state.plan.filter(a=>a.commons).length
 $('#overview').innerHTML='<div class="counts">'+[[n,'Classes','enrol'],[state.plan.length-n-k-cc,'Activities','community'],[k,'Orders','canteen'],[cc,'Commons','commons']].map(([v,t,url])=>'<a href="/'+url+'/"><strong>'+v+'</strong>'+t+' ↗</a>').join('')+'</div><button class="minor" id="print">Print timetable</button>'
 $('#week').innerHTML=days.map((d,i)=>'<section class="weekday"><h2>'+d+'</h2><div>'+(sorted().filter(a=>a.day===i).map(entry).join('')||'<p>Free day</p>')+'</div></section>').join('')
}
desk.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {add,remove,plus,minus}=b.dataset
 if(b.id==='print'){window.print();return}
 if(b.id==='unfilter'){filter={q:'',type:'',day:''};desk.querySelectorAll('.tools input,.tools select').forEach(t=>t.value='');list();return}
 if(remove!==undefined){const old=state.plan.find(x=>x.id===remove);if(!old)return;state.plan=state.plan.filter(x=>x.id!==remove);save(old.title+' removed from My week.');return}
 if(add){
 const a=data.find(x=>x.id===add)
 if(menu){
  const box=b.closest('.dish'),texture=box.querySelector('.texture').value,portion=box.querySelector('.portion').value
  const recipe=box.querySelector('.mix').dataset.recipe
  const item=state.tray.find(x=>x.id===add&&x.portion===portion&&x.texture===texture&&x.recipe===recipe)
  if(item)item.qty++;else state.tray.push({id:add,title:a.title,texture,portion,recipe,qty:1})
  save(a.title+' added to tray.');return
 }
 if(state.plan.some(x=>x.id===add))return
 const collision=overlap(a)
 if(collision){report(blocked(collision));return}
 state.plan.push(a);save(a.title+' added to My week.');return
 }
 if(plus!==undefined||minus!==undefined){const item=state.tray[plus??minus];item.qty+=plus!==undefined?1:-1;state.tray=state.tray.filter(a=>a.qty>0);save('Tray updated.');return}
 if(b.id==='place'&&state.tray.length){
  const code='CK-'+String((state.serial||0)+1).padStart(3,'0')
  const meal={id:code,category:'Meal',title:'Collection '+code,day:Number($('#day').value),start:slots[Number($('#pick').value)],room:counters[Number($('#counter').value)],length:10,url:'/canteen/',items:state.tray.map(a=>a.qty+' × '+a.title+' · '+a.portion+' · '+a.texture+' · '+(a.recipe||''))}
  const clash=overlap(meal);if(clash){report(blocked(clash));return}
  state.serial=(state.serial||0)+1;state.plan.push(meal);state.tray=[];save(code+' confirmed · '+meal.room+' · '+stamp(meal));return
 }
})
if(!daily){
 desk.addEventListener('input',e=>{
 if(e.target.closest('.mix')){blend(e.target.closest('.mix'));return}
 const id=e.target.id
 if(['counter','day','pick'].includes(id)){state[id]=Number(e.target.value);return}
 if(!['findSlot','chooseType','chooseDay'].includes(id))return
 filter={q:$('#findSlot').value,type:$('#chooseType').value,day:$('#chooseDay')?.value||''};list()
 })
}
window.addEventListener('pageshow',()=>{state=read();diningPreset();paint()})
window.addEventListener('storage',e=>{if(e.key===key){state=read();paint()}})
paint()
})()
