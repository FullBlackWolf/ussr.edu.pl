(()=>{
const $=id=>document.getElementById(id),app=$('commonApp')
const {key,residences,goods,loans,votes,activities,halls}=JSON.parse($('commonData').textContent)
const storage='pdu.week.v1',days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
const times=Array.from({length:27},(_,i)=>480+30*i)
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
const safe=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const action=(cmd,label,i='',cls='')=>'<button type="button" class="commonBtn '+cls+'" data-act="'+cmd+'" data-id="'+i+'">'+label+'</button>'
const select=(id,label,arr,idx=0)=>'<label>'+label+'<select id="'+id+'" name="'+id+'">'+arr.map((x,i)=>'<option value="'+i+'" '+(idx===i?'selected':'')+'>'+safe(x)+'</option>').join('')+'</select></label>'
const index=id=>$(id).selectedIndex
const field=(id,label,max=80)=>'<label>'+label+'<input id="'+id+'" name="'+id+'" required maxlength="'+max+'" autocomplete="off"></label>'
const panel=(head,body)=>'<section class="service"><h2>'+head+'</h2>'+body+'</section>'
const line=(title,detail,control='')=>'<div class="serviceRow"><div><h3>'+safe(title)+'</h3><p>'+safe(detail)+'</p></div>'+control+'</div>'
const jump=(url,t)=>'<a class="commonsJump" href="'+url+'">'+safe(t)+' ↗</a>'
const route=room=>jump('/map/?place='+encodeURIComponent(room),'Directions')
const checked=(n,t,on)=>'<label class="check"><input type="checkbox" name="'+n+'" '+(on?'checked':'')+'>'+t+'</label>'
const submit=t=>'<button type="submit" class="commonBtn">'+t+'</button>'
const lists=['orders','equipment','studies','ideas','circles']
let state,c,category=0,interest=0,pick=0,day=0,slot=4,part=0,custom='',qty=1
const roles=['Observe','Learn alongside a neighbour','Contribute','Guide others']
const kinds=['All interests','Arts','Engineering','Care','Nature']
const stock=['All shelves',...new Set(goods.map(g=>g[0]))]
const formats=['Solo studio','Shared flat','Family apartment','Step-free suite']
const services=['Automatic laundry','Cleaning automaton','Quiet evenings','Step-free access','Tactile controls','Shared supper']
const research=['Planetary computing time','Open laboratory bench','Materials and fabrication','Field expedition kit','Open publication studio']
const shares=['Public locker','Deliver to my residence','Collect at source']
function read(){
 try{state=JSON.parse(localStorage.getItem(storage)||'null')||{}}catch{state={}}
 if(!Array.isArray(state.plan))state.plan=[]
 if(!Array.isArray(state.tray))state.tray=[]
 c=state.commons??={choices:{},serial:0}
 for(const k of lists)c[k]??=[]
}
const house=()=>residences[c.home?.i??0]
const label=k=>halls.find(h=>h[0]===k)?.[1]||'Campus commons'
function report(t){
 const status=$('commonStatus');status.textContent=t
 if(t){status.classList.add('shown');clearTimeout(report.timer);report.timer=setTimeout(()=>status.classList.remove('shown'),5200)}
}
function save(msg){
 try{localStorage.setItem(storage,JSON.stringify(state))}
 catch{read();report('Enable local storage to save your choices.');return}
 paint();report(msg)
}
const serial=()=>String(++c.serial).padStart(3,'0')
const sessions=()=>state.plan.filter(a=>a.commons&&(!key||a.commons===key)).sort((a,b)=>a.day-b.day||a.start-b.start)
const details=(a)=>days[a.day]+' · '+clock(a.start)+'–'+clock(a.start+a.length)+' · '+a.room
function events(){
 const arr=sessions()
 return panel('My reservations',arr.map(a=>line(a.title,details(a),'<div>'+jump('/map/?event='+encodeURIComponent(a.id),'Plan trip')+action('cancel','Cancel',a.id,'linkBtn')+'</div>')).join('')+(arr.length?'':'<p>No sessions reserved.</p>')+jump('/campus/','Open my full week'))
}
function summary(){
 const n=state.plan.filter(a=>a.category==='Meal').length
 const s=c.home
 return panel(s?house().name:'Where would you like to live?',(s?'<p>'+safe(formats[s.format])+' · '+safe(house().description)+'</p>':'<p>Choose a place by the canal, in the gardens or near the observatory. You can use every other service before selecting a home.</p>')+jump('/commons/homes/',s?'Change room or services':'Choose a home')+jump('/map/','City atlas'))+
 '<div class="houseCounts">'+[['stores',c.orders.length,'Supply requests'],['tools',c.equipment.length,'Items on loan'],['learning',c.studies.length,'Investigations'],['assembly',c.ideas.length,'Proposals']].map(([p,no,t])=>'<a href="/commons/'+p+'/"><strong>'+no+'</strong>'+t+' ↗</a>').join('')+'</div>'+
 panel('At the common table','<p>'+n+' meal collections planned this week. Choose dishes from the recomposition kitchen, or have ingredients delivered.</p>'+jump('/canteen/','Order a meal')+jump('/commons/stores/','Open the pantry'))+
 events()+panel('Active requests',c.orders.map(o=>line(o.title,o.dest+' · '+o.status,jump('/commons/stores/','Manage'))).join('')+c.equipment.map(i=>line(loans[i][0],loans[i][1],jump('/commons/tools/','Return'))).join('')+c.studies.map(a=>line(a.title,a.type,jump('/commons/learning/','Manage'))).join('')+(!(c.orders.length+c.equipment.length+c.studies.length)?'<p>Your provisions, loans and research allocations will appear here.</p>':''))
}
function homes(){
 const h=c.home
 return panel('Residence register',residences.map((r,i)=>line(r.name,r.description,'<div>'+route(r.name)+action('residence',h?.i===i?'Current home':'Select',i,'linkBtn')+'</div>')).join(''))+
 panel('Set up my home','<form id="room"><div class="fieldPair">'+select('residence','Residence',residences.map(r=>r.name),h?.i)+select('format','Room arrangement',formats,h?.format)+'</div><p>Water, power, heating, the city network and maintenance are included in every home.</p><div class="checkGroup">'+services.map((t,i)=>checked('svc'+i,t,h?.services?.includes(i))).join('')+'</div>'+checked('sync','Set this as my daily commute origin',true)+submit('Confirm home')+(h?action('vacate','Release room','','linkBtn'):'')+'</form>')+
 (h?panel('My address',line(house().name,formats[h.format]+' · '+h.services.map(i=>services[i]).join(' · '),route(house().name))):'')
}
function storeRow(o){
 const next={'Requested':'Receive','Received':'Return for reuse'}
 return line(o.title,o.dest+' · '+o.status+(o.spec?' · '+o.spec:''),'<div>'+action('receive',next[o.status],o.id)+(o.status==='Requested'?action('withdraw','Cancel',o.id,'linkBtn'):action('finish','Used up',o.id,'linkBtn'))+'</div>')
}
function stores(){
 const dest=c.home?house().name:'Choose a residence first'
 return panel('Household provisions','<form id="supply"><div class="fieldPair">'+select('shelf','Browse shelves',stock,category)+select('destination','Collection or delivery',[shares[0]+' · City Post Office',shares[1]+' · '+dest,shares[2]],pick)+'</div><label>Size, fit or household preferences (optional)<input id="fitNote" maxlength="64" value="'+safe(custom)+'"></label><label>Quantity<input type="number" id="qty" min="1" step="1" required value="'+qty+'"></label>'+
 goods.map(([g,t,r,d],i)=>category&&stock[category]!==g?'':line(t,d+' · '+r,action('supply','Request',i))).join('')+'</form>')+
 panel('My deliveries',c.orders.map(storeRow).join('')||'<p>Requests appear here for receipt or cancellation.</p>')+
 panel('Production & circulation','<p>Each request goes straight to a public workshop. The automatic line prepares the requested quantity, drawing on returned stock before it forms new parts.</p>'+[...new Set(goods.map(g=>g[2]))].map(room=>{
 const queued=c.orders.filter(a=>a.source===room&&a.status==='Requested').reduce((sum,a)=>sum+a.qty,0)
 return line(room,queued?queued+' items in your production queue':'Ready for requests',route(room))
 }).join('')+'<p>'+counters('used')+' items used · '+counters('returned')+' returned to the common store for cleaning, repair and reuse.</p>'+jump('/commons/tools/','Borrow equipment'))
}
const counters=k=>c[k]||0
function tools(){
 return panel('Equipment to take home','<p>Collect at the listed workshop. Keep the item while you need it, then return it or pass it to the repair bench.</p>'+loans.map(([t,r,d],i)=>line(t,r+' · '+d,c.equipment.includes(i)?'<div>'+action('return','Return',i)+action('repair','Send for repair',i,'linkBtn')+'</div>':action('loan','Borrow',i))).join(''))+panel('Workshop returns','<p>'+counters('ready')+' returned to the library · '+counters('repair')+' sent for repair</p>')
}
function study(){
 return panel('Start an investigation','<form id="research">'+field('topic','Question or project title')+select('allocation','Choose a resource',research)+submit('Reserve resources')+'</form>'+c.studies.map(s=>line(s.title,s.type+' · '+s.ref+' · '+s.room,'<div>'+route(s.room)+action('release','Release',s.id,'linkBtn')+'</div>')).join(''))+panel('Open knowledge',jump('/enrol/','All classes')+jump('/papers/','Read papers and data')+jump('/drawings/','Engineering drawings')+jump('/people/','Meet a mentor')+jump('/funding/','Research programmes'))
}
function assembly(){
 return panel('Neighbourhood proposals','<p>Choose one option for each question. You can change or withdraw it. Your selections are kept in your own meeting notebook.</p>'+votes.map(([q,...opts],i)=>'<fieldset><legend>'+safe(q)+'</legend>'+opts.map((o,j)=>'<button class="choice" data-act="vote" data-id="'+i+'-'+j+'" aria-pressed="'+(c.choices[i]===j)+'">'+(c.choices[i]===j?'✓ ':'')+safe(o)+'</button>').join('')+'</fieldset>').join(''))+
 panel('Bring a new idea','<form id="idea">'+field('ideaName','Proposal')+field('benefit','Who would it help and how?',210)+select('venue','Meeting place',['House of Free Labour','City Hall','University Gallery','House of Books'])+submit('Add to my agenda')+'</form>'+c.ideas.map(a=>line(a.title,a.text+' · '+a.room,'<div>'+action('discuss','Arrange a discussion',a.id)+action('discard','Withdraw',a.id,'linkBtn')+'</div>')).join(''))
}
function sessionsPanel(){
 const repo=activities[key]
 if(!repo)return ''
 return panel(key==='labour'?'Choose a voluntary project':'Reserve a time','<div class="fieldPair">'+select('day','Day',days,day)+select('time','Start time',times.map(clock),slot)+(key==='labour'?select('interest','Interest',kinds,interest)+select('role','My part',roles,part):'')+'</div><p>Weekly on Chelomey time. Choose a day and start time above. You can cancel in My week.</p>'+
 repo.map(([t,r,n,d,g],i)=>interest&&kinds[interest]!==g?'':line(t,d+' · '+r+' · '+n+' min','<div>'+route(r)+action('reserve','Reserve',i)+'</div>')).join(''))+events()
}
const locations=['House of Free Labour','University Gallery','Robotics Studio','Light Foundry','House of Books','West Mooring Gardens','Concert Hall','Lake pavilion']
function circles(){
 return panel('Start a workshop of your own','<p>Set aside a place for a shared craft, a lesson you can offer or a project you want to learn. Choose your weekly time above. You may keep the idea here without scheduling it.</p><form id="circle">'+field('craft','What would you like to do?')+'<div class="fieldPair">'+select('building','Meeting place',locations)+select('duration','Time together',['30 minutes','1 hour','90 minutes','2 hours'],1)+'</div>'+submit('Create workshop')+'</form>'+c.circles.map(a=>line(a.title,a.room+' · '+a.length+' min','<div>'+action('meet','Reserve time',a.id)+action('retire','Close workshop',a.id,'linkBtn')+'</div>')).join('')+jump('/commons/tools/','Borrow the tools')+jump('/commons/learning/','Reserve research resources'))
}
function paint(){
 const base={homes,stores,care:()=>'',tools,learning:study,labour:()=>'',rest:()=>'',assembly}
 app.innerHTML=(key?base[key]():summary())+sessionsPanel()+(key==='labour'?circles():'')
}
function book([title,room,length],idea){
 const start=times[slot]
 const old=state.plan.find(a=>a.day===day&&a.start<start+length&&start<a.start+a.length)
 if(old){report('Time conflict with '+old.title+' · '+details(old));return}
 const a={day,start,length,title:title+(key==='labour'?' · '+roles[part]:''),category:'Commons',room,id:'COM-'+serial(),commons:key,url:'/commons/'+key+'/'}
 if(idea)a.idea=idea
 state.plan.push(a);save('Reserved · '+details(a))
}
app.onchange=e=>{
 const n=e.target.selectedIndex
 switch(e.target.id){
 case 'shelf':category=n;paint();break
 case 'destination':pick=n;break
 case 'interest':interest=n;paint();break
 case 'role':part=n;break
 case 'day':day=n;break
 case 'time':slot=n;break
 }
}
app.oninput=e=>{
 if(e.target.id==='fitNote')custom=e.target.value
 if(e.target.id==='qty')qty=Number(e.target.value)
}
app.onsubmit=e=>{
 e.preventDefault()
 const f=e.target,form=new FormData(f)
 if(f.id==='circle'){
 const title=form.get('craft').trim()
 if(!title)return report('Enter a craft or a question.')
 c.circles.push({id:serial(),title,room:locations[index('building')],length:30*(index('duration')+1)})
 save('Workshop added. Choose a day and a role above to meet.');return
 }
 if(f.id==='room'){
 const i=index('residence')
 c.home={i,format:index('format'),services:services.flatMap((_,i)=>form.has('svc'+i)?[i]:[])}
 if(form.has('sync')){try{localStorage.setItem('pdu.home',residences[i].site)}catch{report('Home could not be saved.');return}}
 save('Home confirmed · '+house().name);return
 }
 if(f.id==='research'){
 const title=form.get('topic').trim();if(!title)return report('Enter a research question.')
 const id=serial(),j=index('allocation')
 c.studies.push({id,title,ref:'LAB-'+id,type:research[j],room:['Computing Palace','Robotics Studio','Light Foundry','Valley Field Station','House of Books'][j]})
 save('Resource allocation LAB-'+id+' is ready.')
 }
 if(f.id==='idea'){
 const title=form.get('ideaName').trim(),text=form.get('benefit').trim()
 if(!title||!text)return report('Add the proposal and its purpose.')
 c.ideas.push({id:serial(),title,text,room:['House of Free Labour','City Hall','University Gallery','House of Books'][index('venue')]})
 save('Added to your meeting notebook.')
 }
}
app.onclick=e=>{
 const b=e.target.closest('[data-act]');if(!b)return
 const {act,id}=b.dataset,i=Number(id)
 const remove=(arr)=>c[arr]=c[arr].filter(x=>x.id!==id)
 switch(act){
 case 'residence':$('residence').selectedIndex=i;$('room').scrollIntoView({block:'center'});$('residence').focus({preventScroll:true});return
 case 'vacate':if(localStorage.getItem('pdu.home')===String(house().site))localStorage.removeItem('pdu.home');c.home=null;save('Home released. Existing deliveries keep their original address.');return
 case 'supply':{
 if(!$('supply').reportValidity()||!Number.isSafeInteger(qty))return report('Choose a whole quantity.')
 if(pick===1&&!c.home)return report('Choose a residence in Homes & utilities or select a locker.')
 const item=goods[i],no=serial(),dest=['City Post Office',house().name,item[2]][pick]
 c.orders.unshift({id:no,title:'CS-'+no+' · '+qty+' × '+item[1],dest,status:'Requested',spec:custom,qty,source:item[2]})
 save('Requested · CS-'+no+' · '+dest);return}
 case 'withdraw':remove('orders');save('Request cancelled.');return
 case 'receive':case 'finish':{
 const o=c.orders.find(a=>a.id===id)
 if(o.status==='Requested'){o.status='Received';save('Receipt recorded.');return}
 const k=act==='finish'?'used':'returned';c[k]=counters(k)+o.qty;remove('orders');save('Household record updated.');return}
 case 'loan':c.equipment.push(i);save('Ready for collection at '+loans[i][1]);return
 case 'repair':case 'return':{
 const k=act==='repair'?'repair':'ready';c[k]=counters(k)+1;c.equipment=c.equipment.filter(n=>n!==i);save('Equipment returned.');return}
 case 'release':remove('studies');save('Research resources released.');return
 case 'meet':{const a=c.circles.find(x=>x.id===id);book([a.title,a.room,a.length],id);return}
 case 'retire':remove('circles');state.plan=state.plan.filter(a=>a.idea!==id);save('Workshop and meeting times released.');return
 case 'vote':{const [x,y]=id.split('-').map(Number);if(c.choices[x]===y)delete c.choices[x];else c.choices[x]=y;save('Meeting notebook updated.');return}
 case 'discard':remove('ideas');state.plan=state.plan.filter(a=>a.idea!==id);save('Proposal and its discussions withdrawn.');return
 case 'discuss':{const a=c.ideas.find(a=>a.id===id);book(['Discussion · '+a.title,a.room,60],id);return}
 case 'reserve':book(activities[key][i]);return
 case 'cancel':state.plan=state.plan.filter(a=>a.id!==id);save('Reservation removed.');return
 }
}
function load(){read();paint()}
window.addEventListener('pageshow',load)
window.addEventListener('storage',e=>{if(e.key===storage||!e.key)load()})
load()
})()
