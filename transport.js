// Chelomey Municipal Transport • plan units are five metres
export const hubs=[
 ['West Mooring',203,197,'Glasshouse Road','The garden lift opens on the west side of the nursery.'],
 ['Orchard',470,151,'Pear Avenue','Use the lower bridge for the fruit hall and tram platforms.'],
 ['Dome',755,157,'Star Walk','The north steps reach the telescope terrace.'],
 ['Sun Court',1050,194,'Helios Parade','Leave through the colonnade for the field station.'],
 ['Canal',144,430,'Festival Embankment','Meet the canal boats under the clock on Festival Bridge.'],
 ['Arts',393,378,'Library Street','The book return is on the south side of the square.'],
 ['Tower',651,417,'University Square','Take the central lift to the sky tram on level eight.'],
 ['Hangar',919,369,'Aviators’ Way','The public gallery faces the hangar doors. Follow the blue ramp to the lake line.'],
 ['Meridian',1160,449,'East Gate','The dining counter is inside the west concourse.'],
 ['Commons',233,678,'Cooperative Road','The workshop courtyard also opens onto the river walk.'],
 ['Foundry',484,687,'Pattern Street','A covered arcade connects the two machine halls.'],
 ['Lake',726,637,'Glasswater Promenade','Use the lower gates for the underwater express.'],
 ['Blue Hour',961,641,'Reading Pier','Rise one level from the tunnel to the reading room.'],
 ['East Quay',1148,750,'Baths Road','The public baths face the wooded bank.'],
 ['South Park',665,841,'Pioneer Crescent','A footbridge crosses the south gardens to the halls of residence.'],
 ['Cloud Nursery',322,265,'West Mooring · Lift W','The west lift rises to the orchard galleries. The morning shift guides newly formed clouds to the mooring rail.'],
 ['Building 3826',598,235,'Tower · Lift 38','Follow the silver footway from Central Tower. The public lift opens onto the transfer hall. The south balcony overlooks University Square.'],
 ['Weather Buoy',884,90,'Dome · Lift N','A pressure-balancing gallery links the solar weather instruments to the public observation drum.'],
 ['Air Harbour',1035,309,'Hangar · Lift H','The passenger pier shares a departure board with Cloud Dock. The glass gallery overlooks the mooring cradles.'],
 ['Wind Terrace',860,515,'Lake · Lift L','An enclosed walkway crosses the wind collectors. Take the south lift down to Glasswater Promenade.']
].map(([name,x,y,street,note],id)=>({name,x,y,street,note,id}))
export const lifts=[[0,15,145,4],[6,16,324,5],[2,17,510,6],[7,18,230,4],[11,19,175,4]]
for(const [ground,id,height,minutes] of lifts)Object.assign(hubs[id],{height,ground,minutes})
export const sites=hubs.map(h=>({...h,hub:h.id,type:h.height?'Aerial':'Station'}))
const places=[
 [0,-62,-42,'West Mooring Gardens','Gardens'],[0,58,65,'Garden Residences','Housing'],
 [1,21,-58,'Orchard Dome','Faculty'],[1,-70,65,'Fruit Exchange','Dining'],
 [2,9,-77,'Gagarin Observatory','Faculty'],[2,68,60,'Astronomers’ Court','Housing'],
 [3,40,-54,'Solar Pavilion','Faculty'],[3,-82,50,'Valley Field Station','Faculty'],
 [4,44,-73,'Festival Bridge','Culture'],[4,-45,66,'Canal Houses','Housing'],[4,100,42,'City Post Office','Civic'],
 [5,-57,-72,'University Gallery','Faculty'],[5,68,-56,'Concert Hall','Culture'],[5,13,83,'House of Books','Faculty'],
 [6,0,-87,'Central Tower','Civic'],[6,-84,-49,'Tower Studios','Faculty'],[6,-65,78,'Tower kitchen','Dining'],[6,76,52,'City Hall','Civic'],[6,70,-58,'Computing Palace','Faculty'],
 [7,53,-70,'Cloud Dock','Transport'],[7,-67,-42,'Hangar 01','Faculty'],[7,-51,72,'Robotics Studio','Faculty'],
 [8,-55,-68,'Meridian Terminal','Faculty'],[8,57,52,'Meridian counter','Dining'],[8,-65,65,'Meridian kitchen','Dining'],
 [9,-77,-43,'House of Free Labour','Faculty'],[9,59,-59,'Public Clinic','Civic'],[9,40,72,'Commons Residences','Housing'],
 [10,-61,-63,'Light Foundry','Faculty'],[10,47,-65,'Materials Arcade','Faculty'],[10,-52,72,'Hall of Instruments','Faculty'],
 [11,2,-67,'Glasswater Terminal','Transport'],[11,58,61,'Lake pavilion','Dining'],[11,-86,26,'Lake & Seabed Station','Faculty'],
 [12,43,-35,'Blue Hour Station','Culture'],[13,26,-68,'Promenade Hall','Culture'],[13,-52,50,'Institute of Human Motion','Faculty'],
 [14,-69,-43,'South Park Halls','Housing'],[14,73,-44,'Municipal Sports Ground','Civic'],
 [16,-56,-23,'3826 · Arrival Lobby','Aerial'],[16,54,-35,'3826 · Observation Deck','Aerial'],[16,49,40,'3826 · Machine Gallery','Aerial'],
 [18,52,-36,'Hot-Air Balloon Opera House','Aerial'],[12,-42,-47,'Subsonic Underwater Panorama Restaurant','Dining'],
 [17,50,30,'Space Football Stadium','Aerial'],[19,49,-32,'Cloudtop Open-Air Cinema','Aerial']
]
for(const [hub,dx,dy,name,type] of places){
 const h=hubs[hub];sites.push({hub,name,type,x:h.x+dx,y:h.y+dy,id:sites.length})
}
export const lines=[
 ['M1','Geomagnetic express','#ac2531',[4,5,6,7,8],[3,2,3,2],5,8,330,1390],
 ['T2','Sky tram','#bf5c0d',[0,1,6,7,3],[4,5,4,4],7,10,350,1360],
 ['U3','Underwater express','#006694',[10,11,12,13],[3,3,3],6,9,360,1380],
 ['B4','Blue tram','#404995',[4,5,6,2,3,8,13,11],[4,5,4,5,5,5,6],8,12,340,1380],
 ['G5','Garden cable','#117054',[0,4,9,10,14,11,7],[4,5,4,4,3,5],8,10,375,1320],
 ['V6','Civic trolley','#8c427b',[9,5,1,2],[6,5,4],6,9,330,1410],
 ['A7','Air ferry','#116572',[15,16,17,18,19],[3,4,4,3],9,12,360,1320]
].map(([code,name,color,stops,travel,period,weekend,first,last])=>({code,name,color,stops,travel,period,weekend,first,last}))
export const roads=[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[7,8],[9,10],[10,11],[11,14],[10,14],[0,4],[1,5],[2,6],[3,7],[3,8],[4,9],[5,9],[5,10],[6,10],[6,11],[7,11],[8,13],[1,6],[11,12],[12,13]]
export const point=p=>[p.x,p.y]
export function way(a,b){
 const p=sites[a],q=sites[b]
 if(a>b)return way(b,a).reverse()
 if(b>=hubs.length)return [point(p),point(q)]
 const x=q.x-p.x,y=q.y-p.y,s=(a*7+b)%2?1:-1
 return [point(p),[Math.round(p.x+x*.48+y*s*.058),Math.round(p.y+y*.48-x*s*.058)],point(q)]
}
export function metres(a,b){
 const p=way(a,b)
 return Math.round(p.slice(1).reduce((d,t,i)=>d+Math.hypot(t[0]-p[i][0],t[1]-p[i][1]),0)*5)
}
export const clock=t=>(t<0?'Previous day ':t>=1440?'Next day ':'')+new Date(((t%1440+1440)%1440)*60000).toISOString().slice(11,16)
export const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
export function run(l,day){
 const weekend=day>=5
 const start=l.first+(weekend?30:0),every=weekend?l.weekend:l.period
 return {start,every,end:start+Math.floor((l.last-start)/every)*every}
}
// A single edge spans one unbroken ride, so intermediate stops never incur a transfer.
const edges=sites.map(()=>[]),incoming=sites.map(()=>[])
function add(e){edges[e.a].push(e);incoming[e.b].push(e)}
for(const [a,b] of [...roads,...sites.slice(hubs.length).map(s=>[s.hub,s.id])]){
 const m=metres(a,b)
 for(const [src,dst] of [[a,b],[b,a]])add({a:src,b:dst,m,len:Math.ceil(m/78),via:[src,dst]})
}
for(const line of lines)for(const rev of [false,true]){
 const order=rev?[...line.stops].reverse():line.stops,travel=rev?[...line.travel].reverse():line.travel
 const offsets=[0];for(const t of travel)offsets.push(offsets.at(-1)+t)
 for(let i=0;i<order.length;i++)for(let j=i+1;j<order.length;j++){
  add({a:order[i],b:order[j],line,offset:offsets[i],len:offsets[j]-offsets[i],via:order.slice(i,j+1),terminus:order.at(-1)})
 }
}
for(const [g,h,height,min] of lifts)for(const [a,b] of [[g,h],[h,g]]){
 const m=metres(a,b)
 add({a,b,m,lift:h,len:Math.ceil(m/78)+min,via:[a,b]})
}
export function route(a,b,time,day,arrive,mode){
 const sign=arrive?-1:1,origin=arrive?b:a,goal=arrive?a:b
 const queue=[{id:origin,t:time,legs:[],rides:0,walk:0}],seen=new Set()
 while(queue.length){
  queue.sort((u,v)=>sign*(v.t-u.t)||v.rides-u.rides||v.walk-u.walk)
  const cur=queue.pop(),key=cur.id+'-'+(mode===1?cur.rides:0)
  if(seen.has(key))continue
  seen.add(key)
  if(cur.id===goal){
   const steps=cur.legs
   return {steps,start:arrive?cur.t:time,finish:arrive?time:cur.t,walk:cur.walk,rides:cur.rides}
  }
  for(const e of (arrive?incoming:edges)[cur.id]){
   const id=arrive?e.a:e.b
   let start=arrive?cur.t-e.len:cur.t,end=start+e.len,ready=start
   if(e.line){
    if(mode===2||mode===1&&cur.rides)continue
    const {start:first,end:last,every}=run(e.line,day)
    const base=first+e.offset,limit=last+e.offset
    start=arrive?Math.min(limit,base+every*Math.floor((cur.t-e.len-base)/every)):Math.max(base,base+every*Math.ceil((cur.t+2-base)/every))
    if(start<base||start>limit)continue
    ready=start-2; end=start+e.len
   }
   const leg={...e,start,end,ready}
   queue.push({id,t:arrive?ready:end,legs:arrive?[leg,...cur.legs]:[...cur.legs,leg],walk:cur.walk+(e.m||0),rides:cur.rides+Number(!!e.line)})
  }
 }
 throw new Error('Disconnected stop')
}


const $=id=>document.getElementById(id),name=i=>sites[i].name
const params=new URLSearchParams(location.search)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num=(key,def,max=sites.length)=>{const v=params.get(key);return v&&/^\d+$/.test(v)&&v<max?Number(v):def}
const byName=s=>sites.find(p=>p.name===s)?.id
function getHome(){try{const i=Number(localStorage.getItem('pdu.home')??-1);if(sites[i])return i}catch{}return byName('Canal Houses')}
const dayName=t=>days[t],fmt=m=>m<1000?m+' m':(m/1000).toFixed(1)+' km'
const pin=(i)=>'<button data-site="'+i+'">'+esc(name(i))+'</button>'
const badge=l=>'<b class="routeBadge" style="background:'+l.color+'">'+l.code+'</b>'
const service=(l,d)=>{const r=run(l,d);return clock(r.start)+'–'+clock(r.end)+' · every '+r.every+' min'}
const linesAt=i=>lines.filter(l=>l.stops.includes(i))
let home=getHome(),plan=[]
function bookings(){
 try{plan=JSON.parse(localStorage.getItem('pdu.week.v1')||'{}').plan||[]}catch{plan=[]}
 plan=Array.isArray(plan)?plan.filter(a=>a&&byName(a.room)!=null&&days[a.day]&&Number.isInteger(a.start)&&a.start>=0&&a.start<1440&&Number.isInteger(a.length)).sort((a,b)=>a.day-b.day||a.start-b.start):[]
}
bookings()
function trip(i){
 const a=plan[i],prev=plan[i-1]?.day===a.day?plan[i-1]:null
 return {from:prev?byName(prev.room):home,to:byName(a.room),day:a.day,t:a.start,prev}
}
const event=plan.findIndex(a=>a.id===params.get('event')),preset=event>=0?trip(event):null
let from=preset?.from??num('from',home),to=preset?.to??num('to',byName(params.get('place'))??16),day=preset?.day??num('day',0,7),time=preset?.t??num('time',495,1440),arrive=!!preset||num('by',0,2)===1,mode=num('mode',0,3)
let selected=to,layer='network',focus='',results=[],warning=''
const v=$('viewport'),paper=$('paper')
let zoom=1,px=0,py=0,k=1
function offset(){
 k=Math.min(v.clientWidth/1320,v.clientHeight/950)*zoom
 const w=1320*k,h=950*k
 px=Math.max(-Math.abs(w-v.clientWidth)/2,Math.min(Math.abs(w-v.clientWidth)/2,px))
 py=Math.max(-Math.abs(h-v.clientHeight)/2,Math.min(Math.abs(h-v.clientHeight)/2,py))
 paper.style.cssText='width:'+w+'px;height:'+h+'px;left:'+((v.clientWidth-w)/2+px)+'px;top:'+((v.clientHeight-h)/2+py)+'px'
}
function center(i,z){zoom=z;offset();px=(660-sites[i].x)*k;py=(475-sites[i].y)*k;offset();draw()}
function fit(){zoom=1;px=py=0;offset();draw()}
function scale(f,x=0,y=0){
 const old=zoom;zoom=Math.max(1,Math.min(6,zoom*f))
 px=x+(px-x)*zoom/old;py=y+(py-y)*zoom/old
 if(zoom===1){fit();return}
 offset();draw()
}
$('fit').onclick=fit
$('closer').onclick=()=>scale(1.45);$('farther').onclick=()=>scale(1/1.45)
v.onwheel=e=>{if(!e.ctrlKey&&zoom===1)return;e.preventDefault();const r=v.getBoundingClientRect();scale(e.deltaY>0?.83:1.2,e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)}
let drag
v.onpointerdown=e=>{if(e.target.closest('button')||zoom===1)return;v.setPointerCapture(e.pointerId);drag=[e.clientX-px,e.clientY-py]}
v.onpointermove=e=>{if(drag){px=e.clientX-drag[0];py=e.clientY-drag[1];offset()}}
v.onlostpointercapture=()=>{drag=null}
v.onkeydown=e=>{
 if(['+','=','-'].includes(e.key)){scale(e.key==='-'?1/1.4:1.4);return}
 if(!e.key.startsWith('Arrow'))return;e.preventDefault();px+=e.key==='ArrowLeft'?55:e.key==='ArrowRight'?-55:0;py+=e.key==='ArrowUp'?55:e.key==='ArrowDown'?-55:0;offset()
}
new ResizeObserver(()=>{offset();draw()}).observe(v)
const points=ids=>ids.slice(1).flatMap((id,i)=>way(ids[i],id)).map(a=>a.join(',')).join(' ')
const trace=(ids,c,w,dash='')=>'<polyline points="'+points(ids)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round" fill="none"/>'
function draw(){
 const air=layer==='air',build=layer==='buildings'
 v.classList.toggle('zoomed',zoom>1)
 for(const tab of ['network','buildings','air'])$(tab).setAttribute('aria-pressed',tab===layer)
 const r=results[mode];if(!r)return
 const isAir=s=>s.type==='Aerial'
 const routeSites=new Set([from,to,...r.steps.flatMap(s=>s.via)])
 let svg=''
 for(const l of [...lines].sort((a,b)=>Number(a.code===focus)-Number(b.code===focus))){
  const aerial=l.code==='A7'
  if(focus&&focus!==l.code||build||air!==aerial&&!focus)continue
  const wide=['M1','B4','T2'].includes(l.code)
  svg+=trace(l.stops,'#fffcec',wide?12:9)+trace(l.stops,l.color,wide?8:6,aerial?'16 8':'')
 }
 if(air)for(const [ground,id] of lifts)svg+=trace([ground,id],'#305467',4,'7 8')
 if(!focus&&!air&&!build)svg+=trace([4,5,6],'#ac2531',6,'9 14')+trace([6,7],'#ac2531',6,'9 14')
 if(!focus)for(const l of r.steps){
  svg+=trace(l.via,'#fffee9',16)+trace(l.via,l.line?.color||'#202c36',10,l.line?'':'3 14')
 }
 $('rails').innerHTML=svg
 const compact=v.clientWidth<550&&zoom<1.75,small=k<.44
 const set=new Set(lines.find(l=>l.code===focus)?.stops||[])
 const markers=sites.map(s=>{
  const i=s.id,station=i<hubs.length,endpoint=i===from||i===to,chosen=i===selected,show=endpoint||chosen
  if(focus&&!set.has(i)||!focus&&!show&&!routeSites.has(i)&&!(air?(isAir(s)&&(station||k>.9)||lifts.some(a=>a[0]===i)):build?!isAir(s):station&&(!isAir(s)||i===16)))return ''
  let label=focus||show||station&&(!compact||[0,2,4,6,8,9,11,13,16].includes(i))||!station&&k>1.16||air&&isAir(s)&&station
  if(build&&k<.85&&!show)label=false
  if(air&&!show&&!isAir(s)&&small)label=false
  const side=s.x<240?'right':s.x>1080?'left':''
  const classes=['mapPin',station?'hub':'entryPin',isAir(s)?'aerial':'',chosen?'chosen':'',!focus&&endpoint?'endpoint':'',side,i===from?'origin':'',s.y<120||[5,7,11,14,18].includes(i)?'below':''].join(' ')
  const marker=!focus&&endpoint?(i===from?(from===to?'•':'A'):'B'):isAir(s)?'✦':''
  return '<button class="'+classes+'" data-site="'+i+'" title="'+esc(s.name)+'" aria-label="'+esc(s.name)+'" style="left:'+s.x/13.2+'%;top:'+s.y/9.5+'%"><i>'+marker+'</i>'+(label?'<span>'+esc(s.name)+'</span>':'')+'</button>'
 })
 $('pins').innerHTML=markers.join('')
 if(window.pduTranslate)for(const tag of $('pins').querySelectorAll('span'))tag.textContent=window.pduTranslate(tag.textContent)
 placeLabels()
 $('lineKey').innerHTML=lines.map(l=>'<button data-line="'+l.code+'" aria-pressed="'+(focus===l.code)+'">'+badge(l)+l.name+'</button>').join('')
}
function placeLabels(){
 const nodes=[...$('pins').children],map=paper.getBoundingClientRect()
 const used=nodes.map(n=>n.querySelector('i').getBoundingClientRect())
 used.push(v.querySelector('.zoom').getBoundingClientRect())
 const tagged=nodes.filter(n=>n.querySelector('span')).sort((a,b)=>Number(b.matches('.endpoint,.chosen'))-Number(a.matches('.endpoint,.chosen')))
 const positions=['up','down','east','west','ne','nw','se','sw']
 for(const n of tagged){
  const tag=n.querySelector('span')
  if(k<.34)tag.textContent=tag.textContent.replace('Building 3826','№ 3826').replace('Canal Houses','Canal H.').replace('West Mooring','West').replace('Gagarin Observatory','Observatory')
  const preferred=n.matches('.below')?'down':'up'
  let found=false
  for(const direction of [preferred,...positions]){
   tag.className=direction
   const box=tag.getBoundingClientRect()
   if(box.left<map.left+1||box.right>map.right-1||box.top<map.top||box.bottom>map.bottom)continue
   if(used.some(p=>box.left<p.right+2&&box.right>p.left-2&&box.bottom>p.top-2&&box.top<p.bottom+2))continue
   used.push(box);found=true;break
  }
  if(!found)tag.hidden=true
 }
}
function inspect(i,move=false){
 selected=i;const p=sites[i],h=hubs[p.hub]
 $('stationInfo').innerHTML='<div><span class="meta">'+p.type+' · '+h.street+'</span><h3>'+esc(p.name)+'</h3><p>'+(!p.street?'Via '+h.name+' station. ':'')+h.note+'</p><p>'+linesAt(p.hub).map(badge).join(' ')+(h.height?' +'+([198,382,267][i-59]||h.height)+' m · '+h.minutes+' min by lift':'')+'</p></div><div class="selectPair"><button id="startHere">Start here</button><button id="endHere">Go here</button></div>'
 if(move){focus='';layer=h.height?'air':p.street?'network':'buildings';center(i,Math.max(zoom,2.15))}
 else draw()
}
const groups=[...new Set(sites.map(s=>s.type))]
const options=groups.map(g=>'<optgroup label="'+g+'">'+sites.filter(s=>s.type===g).sort((a,b)=>a.name.localeCompare(b.name)).map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join('')+'</optgroup>').join('')
$('depart').innerHTML=$('dest').innerHTML=options
$('weekDay').innerHTML=days.map(n=>'<option>'+n+'</option>').join('')
function share(){
 return '/map/?'+new URLSearchParams({from,to,day,time,by:Number(arrive),mode})
}
function travelLink(from,to,day,t){
 return '/map/?'+new URLSearchParams({from,to,day,time:t,by:1})
}
function statusGap(r,prev){
 if(!prev)return ''
 const gap=r.start-prev.start-prev.length
 return gap<0?'<strong class="tooLate">Leave '+(-gap)+' min before the previous booking ends.</strong>':gap+' min to spare'
}
function personal(){
 const group=plan.map((a,i)=>{
  const {from:f,to:b,day:d,t,prev}=trip(i),r=route(f,b,t,d,true,0)
  return '<a href="'+esc(travelLink(f,b,d,t))+'"><span class="meta">'+dayName(d)+' · '+clock(t)+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(name(f))+' → '+esc(name(b))+'</p><b>Leave '+clock(r.start)+' ↗</b> '+statusGap(r,prev)+'</a>'
 })
 $('journeys').innerHTML=group.join('')||'<p><a href="/enrol/">Choose a class</a>, <a href="/community/">join an activity</a> or <a href="/canteen/">order lunch</a>. Your first trip each day starts at home. Later trips start at the previous booking.</p>'
 $('homeLine').innerHTML='Home · '+esc(name(home))+' <button id="setHome">Save origin as home</button>'
}
function render(){
 const r=results[mode]
 $('choices').innerHTML=results.map((res,i)=>'<button data-mode="'+i+'" aria-pressed="'+(mode===i)+'">'+['Fastest','No changes','Walk'][i]+'<b>'+((res.steps.at(-1)?.end??res.finish)-res.start)+' min</b></button>').join('')
 let parts='',last=r.start
 for(const s of r.steps){
  const l=s.line
  let move=l?badge(l)+' '+l.name+' towards '+name(s.terminus):s.lift?'Footway &amp; '+hubs[s.lift].street:([s.a,s.b].includes(12)&&[s.a,s.b].every(t=>t<15)?'Lake passage':'Walk')
  const pause=s.start-last
  if(pause>0)parts+='<li class="pause">'+(l?(pause>2?(pause-2)+' min wait · ':'')+'2 min to board at ':'Wait '+pause+' min at ')+esc(name(s.a))+'</li>'
  parts+='<li style="--thread:'+(l?.color||'#766a52')+'"><small>'+clock(s.start)+' – '+clock(s.end)+' · '+(l?(s.via.length-1)+' stop'+(s.via.length===2?'':'s'):fmt(s.m))+'</small><b>'+move+'</b>'+esc(name(s.a))+' → '+esc(name(s.b))+(s.via.length>2?'<details><summary>Intermediate stops</summary>'+s.via.slice(1,-1).map(pin).join(' → ')+'</details>':'')+'</li>'
  last=s.end
 }
 const match=arrive&&plan.findIndex(a=>a.day===day&&a.start===time&&byName(a.room)===to)
 const before=match>0?trip(match).prev:null
 $('routeResult').innerHTML='<h3>'+clock(r.start)+' → '+clock(last)+'</h3><p>'+fmt(r.walk)+' on foot · '+(r.rides?Math.max(0,r.rides-1)+' changes':'No boarding')+(arrive&&time>last?' · '+(time-last)+' min early':'')+'</p>'+(before&&byName(before.room)===from?'<p>'+statusGap(r,before)+'</p>':'')+'<ol>'+parts+'</ol>'+(!parts?'<p>You are already here.</p>':'')
 $('shareNote').textContent=''
 history.replaceState(null,'',share())
}
function refresh(){
 $('depart').value=from;$('dest').value=to;$('weekDay').selectedIndex=day;$('timing').selectedIndex=Number(arrive);$('at').value=clock(time)
 results=[0,1,2].map(i=>route(from,to,time,day,arrive,i))
 focus='';layer=sites[to].type==='Aerial'||sites[from].type==='Aerial'?'air':'network'
 render();inspect(to);fit()
}
for(const id of ['depart','dest','weekDay','timing','at'])$(id).onchange=()=>{
 if(!$('at').value){$('at').value=clock(time);return}
 from=+$('depart').value;to=+$('dest').value;day=$('weekDay').selectedIndex;arrive=!!$('timing').selectedIndex;time=$('at').valueAsNumber/60000;refresh()
}
$('reverse').onclick=()=>{[from,to]=[to,from];refresh()}
for(const l of ['network','buildings','air'])$(l).onclick=()=>{layer=l;focus='';fit()}
$('printTrip').onclick=()=>window.print()
$('copyTrip').onclick=async()=>{const url=location.origin+share();try{await navigator.clipboard.writeText(url);$('shareNote').textContent='Trip link copied.'}catch{$('shareNote').textContent=url}}
$('services').innerHTML=lines.map(l=>'<details><summary>'+badge(l)+l.name+' <small>'+name(l.stops[0])+' ↔ '+name(l.stops.at(-1))+'</small></summary><div><p>Mon–Fri　'+service(l,0)+'</p><p>Sat–Sun　'+service(l,6)+'</p><p>'+l.stops.map((id,j)=>(j?' — '+l.travel[j-1]+' min — ':'')+pin(id)).join('')+'</p><button data-line="'+l.code+'">Show line on map ↗</button></div></details>').join('')
document.querySelector('.city').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const {site,mode:m,line}=b.dataset
 if(m!=null){mode=+m;focus='';render();draw()}
 if(site!=null){
  inspect(+site,true)
  if(!v.contains(b)&&!b.classList.contains('mapPin'))v.scrollIntoView({block:'center'})
 }
 if(line){
  focus=focus===line?'':line;layer=line==='A7'?'air':'network';fit()
  if(focus){const l=lines.find(l=>l.code===focus);$('stationInfo').innerHTML='<div>'+badge(l)+' '+l.name+' · '+service(l,day)+'<p>'+l.stops.map(pin).join(' → ')+'</p></div><button id="backRoute">Show my route</button>'}
  else inspect(to)
  if(b.closest('#services'))v.scrollIntoView({block:'center'})
 }
 if(b.id==='startHere'||b.id==='endHere'){
  if(b.id==='startHere')from=selected;else to=selected
  refresh()
 }
 if(b.id==='backRoute')refresh()
 if(b.id==='setHome'){try{localStorage.setItem('pdu.home',from);home=from;personal();$('setHome').textContent='Saved on this device'}catch{$('setHome').textContent='Browser storage unavailable'}}
})
window.addEventListener('pageshow',()=>{bookings();home=getHome();personal()})
window.addEventListener('storage',()=>{bookings();home=getHome();personal();render()})
document.addEventListener('pdu-locale',draw)
personal();refresh()
if(!params.size){layer='network';fit()}
