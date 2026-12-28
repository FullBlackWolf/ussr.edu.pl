const routes={"gallery":"/gallery/","about":"/about/","students":"/students/","faculty":"/faculty/","alumni":"/alumni/","visit":"/life/tour/","calendar":"/events/","credits":"/credits/","monuments":"/research/monuments/","life":"/life/","news":"/news/","academics":"/academics/","research":"/research/","events":"/events/","search":"/search/","design":"/schools/design/","robotics":"/schools/robotics/","ecology":"/schools/ecology/","art":"/schools/art/","energy":"/schools/energy/","space":"/schools/space/","computing":"/schools/computing/","food":"/schools/food/","marine":"/schools/marine/","health":"/schools/health/","society":"/schools/society/","education":"/schools/education/","transport":"/schools/transport/","materials":"/schools/materials/","walk":"/events/walk/","workshop":"/events/workshop/","talk":"/events/talk/","express":"/events/express/","press":"/events/press/","midnight":"/events/midnight/","orchard":"/events/orchard/","hands":"/events/hands/","orbit":"/events/orbit/","cloud-day":"/news/cloud-day/","wing":"/news/wing/","eras":"/news/eras/","tower":"/news/tower/","street":"/news/street/","water":"/news/water/","valley":"/news/valley/","sea":"/news/sea/","pool":"/news/pool/"}
const $=s=>document.querySelector(s)
const $$=s=>[...document.querySelectorAll(s)]
const media={
  "jubilee": "/assets/gallery/jubilee-gathering.webp",
  "80-23": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/668580/ss_b05b9a6d429ba8e4188a0c8b423636d78ec15075.1920x1080.jpg?t=1786632138",
  "80-17": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/668580/ss_e12d105eaaeb6943cd5715ced367f83c55923bdd.1920x1080.jpg?t=1786632138",
  "x2": "https://xboxwire.thesourcemediaassets.com/sites/2/2022/12/AtomicHeart_XboxWire_Location_Screenshot_02-5ba711978a09e22e57f7.jpg",
  "x3": "https://xboxwire.thesourcemediaassets.com/sites/2/2022/12/AtomicHeart_XboxWire_Location_Screenshot_03-5a96543d54bb5633e093.jpg",
  "x6": "https://xboxwire.thesourcemediaassets.com/sites/2/2022/12/AtomicHeart_XboxWire_Location_Screenshot_06-87b2f2d3ff666174f0be.jpg",
  "21-0": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2214821/ss_f1160b6ea870f4314c9367daadfe4b7abe91b45d.1920x1080.jpg?t=1785772177",
  "23-3": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2214823/ss_a04cee5cc698f5b578ece18f821e6499005c556b.1920x1080.jpg?t=1785772286",
  "23-6": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2214823/ss_5d3cb72a0f126df8f1e362c781916c8f66154212.1920x1080.jpg?t=1785772286"
}
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
const slides=[
 ['jubilee','University Jubilee','Celebrating 500 Years of Unwavering People’s Democracy','Art Exhibition','gallery'],
 ['80-23','Campus Life','The City of Tomorrow','Explore the Campus','visit','A festive canal in Chelomey with balloons, flying transport and a monumental statue'],
 ['x2','Architecture','A Campus in the Clouds','Discover the Tower','tower','The university tower and rooftop gardens above the clouds'],
 ['21-0','Engineering','Beyond the Shore','Explore the Pavilions','water','Curved walkways and red balloons above the water']
]
if($('.hero')){for(const s of slides.slice(1))$('.slides').insertAdjacentHTML('beforeend','<figure aria-hidden="true"><img src="'+media[s[0]]+'" alt="'+s[5]+'" fetchpriority="low"></figure>')
let current=0
function show(i){
 current=(i+slides.length)%slides.length
 const [,tag,title,link,key]=slides[current]
 $('.hero').classList.toggle('jubilee',current===0)
 $('h1').lang=current===0?'en':document.documentElement.lang
 $('.slides figure:nth-child(2) img').classList.add('canal')
 $$('.slides figure').forEach((el,n)=>{el.classList.toggle('active',n===current);el.setAttribute('aria-hidden',n!==current)})
 $('#category').textContent=tag
 $('h1').textContent=title
 $('.hero .cta').innerHTML=link+arrow
 $('.hero .cta').href=routes[key]
 $('#count').textContent='0'+(current+1)
 $('.progress i').style.width=100*(current+1)/slides.length+'%'
}
const hold=$('#holdSlides'),stage=$('.hero')
let play=!matchMedia('(prefers-reduced-motion: reduce)').matches,timer
function spin(on){
 play=on;clearInterval(timer)
 hold.setAttribute('aria-label',on?'Pause slideshow':'Play slideshow')
 hold.textContent=on?'Ⅱ':'▶'
 $('.heroText').setAttribute('aria-live',on?'off':'polite')
 if(on)timer=setInterval(()=>{if(!document.hidden&&!stage.matches(':hover')&&!stage.contains(document.activeElement))show(current+1)},12000)
}
hold.onclick=()=>{spin(!play);if(play)hold.blur()}
spin(play)
function step(dir){spin(false);show(current+dir)}
$$('.controls button:not(#holdSlides)').forEach((b,i)=>b.onclick=()=>step(i?1:-1))
$('.hero').onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
let touch
$('.hero').ontouchstart=e=>touch=e.touches[0]
$('.hero').ontouchend=e=>{if(!touch)return;const a=e.changedTouches[0],dx=touch.clientX-a.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(touch.clientY-a.clientY)*1.6)step(Math.sign(dx));touch=null}


}
const formulas={"sun-court-laboratory":x=>Math.min(36,x*3),"household-automata-laboratory":x=>8*x-24,"giants":x=>60*x-80,"atomic":x=>6/x,"replicator":x=>Math.floor((200+40*x)/50),"cloud-forest-observatory":x=>1.5*x,"clouds":x=>20*x,"weather":x=>180-x,"living-fresco-studio":x=>45*x-5,"second-sun-laboratory":x=>x*2,"steam":x=>(x-40)/8,"peoples-orbital-observatory":x=>60/x,"satellite":x=>96/x,"atmosphere":x=>x-Math.floor(x/4),"civic-forecast-laboratory":x=>Math.max(0,240-36*x),"computer":x=>100*x,"signal":x=>0.2*x,"polar-harvest-house":x=>2*x,"ration":x=>0.55*x,"cola":x=>x*(x-1)/2,"blue-hour-station":x=>Math.min(64,4*x),"restorative-motion-studio":x=>800/(x+1),"polar":x=>x/12,"prosthesis":x=>Math.floor(x/5),"free-labour-observatory":x=>4*x,"open-lecture-exchange":x=>48/x,"script":x=>120/x,"common-passage-studio":x=>36*x,"maglev":x=>18000/x+6,"aquarail":x=>30+5*x/6,"flight":x=>(x-5)/2,"second-life-workshop":x=>Math.floor(3*x/4),"clean":x=>4*x,"hydrogen":x=>x-2}
const menu=$('.hamb'),nav=$('#nav')
function toggle(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('a'))toggle(false)})
function legacy(){
 const key=location.hash.slice(1)
 if(location.pathname==='/'&&Object.hasOwn(routes,key)&&!document.getElementById(key))location.replace(routes[key])
}
legacy()
window.addEventListener('hashchange',legacy)
document.addEventListener('error',e=>{
 const img=e.target
 if(img.tagName==='IMG'&&img.src.startsWith('https://')&&img.origin!==location.origin&&!img.src.endsWith('/academy.webp')){img.src='/assets/academy.webp';img.alt='The university observatory above Chelomey';img.className='fallback'}
},true)
for(const img of $$('img'))if(img.complete&&!img.naturalWidth)img.dispatchEvent(new Event('error'))
const m=$('#model')
if(m){
 const input=$('#slider'),target=Number($('.trial').dataset.target),verdict=$('#verdict')
 const fine=document.createElement('input')
 fine.type='number'
 fine.id='setting'
 fine.min=input.min
 fine.max=input.max
 fine.step='1'
 fine.required=true
 fine.setAttribute('aria-label','Exact setting for '+$('.instrument label').firstChild.textContent)
 $('.instrument b').replaceWith(fine)
 $('.instrument label').htmlFor='setting'
 input.setAttribute('aria-label',fine.getAttribute('aria-label').replace('Exact setting for ',''))
 function model(){
  const x=Number(input.value),y=formulas[m.dataset.id](x)
  $('output').textContent=Number(y.toFixed(2)).toLocaleString('en-US')
  $('meter').value=y
  fine.value=x
  verdict.textContent=''
 }
 input.oninput=model
 fine.oninput=()=>{
  verdict.textContent=''
  if(fine.value&&fine.validity.valid){input.value=fine.value;model()}
 }
 $('#check').onclick=()=>{
  if(!fine.validity.valid){
   verdict.textContent='Enter a whole number from '+fine.min+' to '+fine.max+'.'
   fine.focus()
   return
  }
  const now=Number(input.value)
  verdict.textContent=now===target?'Correct. '+$('output').textContent+' '+$('.dial span').textContent+' at this setting.':now<target?'Try a higher setting.':'Try a lower setting.'
 }
 $('#reset').onclick=()=>{input.value=input.defaultValue;$('.trial details').open=false;model()}
 model()
}
const stations=$$('[data-station]')
if(stations.length){
 const panels=$$('.platform')
 function showStop(i){
  stations.forEach((a,j)=>{if(i===j)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')})
  panels.forEach((el,j)=>el.hidden=i!==j)
 }
 const selectHash=()=>showStop(Math.max(0,stations.findIndex(a=>a.hash===location.hash)))
 stations.forEach((a,i)=>a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  showStop(i)
  history.replaceState(null,'',a.hash)
 })
 selectHash()
 window.addEventListener('hashchange',selectHash)
}
const normalize=s=>s.toLowerCase().replace(/[’'.,:–—-]/g,' ').trim()
const words=s=>normalize(s).split(/\s+/).filter(Boolean)
if($('#query')){
 const q=$('#query'),group=$('#group'),items=$$('[data-field]')
 function update(){
  const keys=words(q.value)
  let count=0
  for(const el of items){
   const hay=normalize(el.dataset.terms+' '+el.textContent+' '+el.dataset.field)
   el.hidden=!!((group.value&&group.value!==el.dataset.field)||keys.some(k=>!hay.includes(k)))
   if(!el.hidden)count++
  }
  $('#tally').textContent=count+' of '+items.length
  $('#empty').hidden=count>0
 }
 q.oninput=group.onchange=update
 $('#clear').onclick=()=>{q.value=group.value='';update();q.focus()}
 update()
}
if($('#lookup')){
 const input=$('#lookup'),matches=$('#matches'),results=$('#results')
 input.value=new URLSearchParams(location.search).get('q')||''
 matches.textContent='Loading the university directory…'
 fetch(document.documentElement.lang==='eo'?'/directory-eo.json?v=1':'/directory.json?v=chelomey21').then(r=>r.json()).then(index=>{
 function search(){
 const q=input.value.trim(),key=words(q)
 const score=p=>{const title=normalize(p.title),text=normalize(p.words+' '+p.tag)
 let sum=0
 for(const k of key){
 if(title.includes(k))sum+=10
 else if(text.includes(k))sum++
 else return 0
 }
 return sum+(p.tag==='Laboratory'||p.tag==='History seminar'||p.tag==='Major'?2:0)
 }
 const list=q?index.map(p=>[p,score(p)]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]).map(a=>a[0]):index.filter(p=>['/academics/','/academics/studios/','/research/routes/','/labs/','/tomorrow/','/life/','/events/','/mail/'].includes(p.url))
 results.replaceChildren()
 matches.textContent=q?(list.length?list.length+' result'+(list.length===1?'':'s'):'No matches. Try “steam”, “cloud” or “rail”.'):'Popular destinations'
 for(const p of list){
 const a=document.createElement('a')
 a.href=p.url;a.className='row'
 a.innerHTML='<small class="meta"></small><h3></h3>'+arrow
 a.children[0].textContent=p.tag;a.children[1].textContent=p.title
 results.append(a)
 }
 }
 input.oninput=()=>{history.replaceState(null,'',input.value?'?q='+encodeURIComponent(input.value):location.pathname);search()}
 search()
 }).catch(()=>matches.textContent='The directory could not load. Please refresh the page or use the links below.')
}

if(document.querySelector('[data-print]'))document.querySelector('[data-print]').onclick=()=>window.print()
