const $=s=>document.querySelector(s)
const $$=s=>[...document.querySelectorAll(s)]
const media={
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
 ['80-23','Campus Life','The City of Tomorrow','Explore the Campus','visit'],
 ['x2','Architecture','A Campus in the Clouds','Discover the Tower','tower','The university tower and rooftop gardens above the clouds'],
 ['21-0','Engineering','Beyond the Shore','Explore the Pavilions','water','Curved walkways and red balloons above the water']
]
for(const s of slides.slice(1))$('.slides').insertAdjacentHTML('beforeend','<figure aria-hidden="true"><img src="'+media[s[0]]+'" alt="'+s[5]+'" fetchpriority="low"></figure>')
let current=0
function show(i){
 current=(i+slides.length)%slides.length
 const [,tag,title,link,key]=slides[current]
 $$('.slides figure').forEach((el,n)=>{el.classList.toggle('active',n===current);el.setAttribute('aria-hidden',n!==current)})
 $('#category').textContent=tag
 $('h1').textContent=title
 $('.hero .cta').innerHTML=link+arrow
 $('.hero .cta').href='#'+key
 $('#count').textContent='0'+(current+1)
 $('.progress i').style.width=100*(current+1)/slides.length+'%'
}
$$('.controls button').forEach((b,i)=>b.onclick=()=>show(current+(i?1:-1)))
$('.hero').onkeydown=e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)}
let touch
$('.hero').ontouchstart=e=>touch=e.touches[0]
$('.hero').ontouchend=e=>{if(!touch)return;const a=e.changedTouches[0],dx=touch.clientX-a.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(touch.clientY-a.clientY)*1.6)show(current+Math.sign(dx));touch=null}

const news=[
 ['tower','Architecture','18 Dec 2026','A new look at the gardens above the clouds','x2',
 'From a distance, the central tower looks like a single block of white stone. Look down from the air and a second campus comes into view. Rows of trees line the roofs, and footpaths wind around pockets of green high above the square.',
 'In the winter architecture studio, students traced a route from the front steps to the highest garden. A small question shaped their drawings. Where would someone carrying a stack of books stop to sit in the shade?'],
 ['street','Robotics','10 Dec 2026','Teaching a robot when to step aside','80-17',
 'On the morning after a festival, a cleaning robot has to contend with more than paper streamers. A couple stops to talk, a reader stretches out on a bench, and a group of friends fills the width of the pavement.',
 'Our robotics studio uses this street as a test of courtesy. Students map where people pause and compare three responses to a crowded path. The machine can slow down, take a detour or wait for someone to pass. Sometimes the best instruction is to stand still.'],
 ['water','Engineering','02 Dec 2026','Inside the floating pavilions of the lake district','21-0',
 'The shortest route between two pavilions is seldom the one people take. At the lake, the walkways curl out over open water before doubling back to the next doorway. A journey of a few metres becomes a chance to see the skyline.',
 'Engineering students have been drawing the joints where the ramps meet the platforms. Their models ask how a person could carry a full cup of tea from one pavilion to the next as the water rises and falls.'],
 ['valley','Environment','24 Nov 2026','Following the cable line into the valley','x3',
 'The cabins leave the canopy behind almost at once. Seen from above, a patch of fir trees that looked continuous from the valley floor breaks up into clearings, houses and narrow roads.',
 'The field class records these gaps on transparent sheets. Layered over a map of the cable line, the tracings show where a new station would cut through a continuous stand of trees.'],
 ['sea','Marine Science','12 Nov 2026','A field notebook from the underwater station','23-3',
 'At noon, the upper windows turn blue and the lamps along the lower passage begin to glow. Students at the marine station draw the same stand of plants every hour, marking the last moment each leaf is visible in natural light.',
 'The drawings are pinned up in sequence. Walk along the wall and the day passes in a few seconds.'],
 ['pool','Design','06 Nov 2026','What a ceiling can tell us about water','23-6',
 'A row of lamps appears twice in the pool hall. The lights overhead keep their shape, while the reflection below bends at the slightest movement.',
 'For their first exercise in architectural drawing, students work in pairs. One draws the ceiling. The other draws only the light in the water. Comparing the pages reveals which details survive a reflection.']
]
const events=[
 ['walk','14 Jan 2027','Canal walk','A walk along the festival route','Canal steps · 10:00','x6','Begin at the canal steps and follow the bunting to the monument. Look for the place where the line of the flags crosses the route of the flying vehicles. The walk ends at the bridge, where the city appears twice in the water.'],
 ['workshop','21 Jan 2027','Open studio','Designing for the pedestrian','Robotics Studio · 14:00','80-17','Bring a sketch of a familiar crossing. In this studio exercise, trade maps with another visitor and draw a path for a street sweeper that leaves room for a pair of walkers to stay side by side.'],
 ['talk','28 Jan 2027','Gallery talk','The sculptor and the skyline','University Gallery · 16:00','artwork','Compare a silhouette that stretches horizontally across a rooftop with one that turns on a hilltop. The gallery conversation begins with a simple exercise. Trace each work in a single line without lifting your pencil.']
]
const pages={
 about:['About PDU','People’s Democratic University','x2','People’s Democratic University is an imaginary university in Chelomey, the floating city of <em>Atomic Heart</em>. Here, students study the machines on the pavement, the gardens on the roofs and the sculptures along the water.','This independent fan project combines fictional campus stories and events with short essays on real works of art. It has no admissions office, awards no qualifications and is unaffiliated with the game’s creators.'],
 visit:['Campus tour','A Day in Chelomey','80-23','<b>09:00 · The canal</b><br>Start under the bridge. A line of flags leads the eye from the balconies to the figure holding a sphere above the water. Watch the gap between the rooftops for a passing air taxi.','<b>12:00 · The central tower</b><br>Follow the tree-lined avenue to the <a href="#tower">roof gardens</a>. From here you can trace the curve of the terraces around the main entrance.','<b>17:00 · The lake</b><br>Leave the square by the western steps. The long ramps of the <a href="#water">floating pavilions</a> catch the last sunlight. Follow the outer loop for the best view across the water.'],
 students:['Student guide','Student Life','80-17','Start with the <a href="#visit">campus tour</a>, then choose a place to work. Try the <a href="#workshop">robotics studio</a> for a hands-on design exercise or join a <a href="#walk">walk along the canal</a> with a sketchbook.'],
 faculty:['Faculty & Staff','Teaching Resources','x3','Explore three short teaching cases for an urban field class. Map pedestrian behaviour on a <a href="#street">busy pavement</a>, study forest cover from the <a href="#valley">cable line</a>, or compare a room and its reflection in the <a href="#pool">pool hall</a>.'],
 alumni:['Alumni','The Alumni Walk','x6','Return to the canal and look up at the balconies. A familiar route changes when seen from the water. Revisit the <a href="#visit">three stops of the campus walk</a> or join the next <a href="#talk">gallery conversation</a>.'],
 design:['School of Architecture & Urban Design','Architecture & Urban Design','x2','How do people find their way around a city with streets on several levels? The school studies public space through measured drawings, scale models and walks. Start with the <a href="#tower">roof gardens</a> or the <a href="#water">lake pavilions</a>.'],
 robotics:['Institute of Robotics','Robotics & Automation','80-17','A good street sweeper must be able to read a crowd. The institute studies how machines share public spaces, with a focus on movement, sensing and human behaviour. Explore the <a href="#street">pavement study</a>.'],
 ecology:['School of Environmental Sciences','Environmental Sciences','23-3','Fieldwork connects two places at opposite ends of the landscape. The <a href="#valley">mountain survey</a> follows a line through the trees. The <a href="#sea">underwater station</a> follows daylight into the sea.'],
 art:['School of Art & Cultural History','Art & Cultural History','artwork','Our seminars pair works of public art with the buildings and landscapes around them. This term’s collection follows the movement of two monumental sculptures. <a href="#monuments">Read the illustrated essay</a>.'],
 monuments:['Art & Cultural History','Monuments in Motion','artwork','<b>Worker and Kolkhoz Woman · Vera Mukhina, 1937</b><br>Start with the scarf. Its long edge runs almost level with the woman’s outstretched arm. That narrow strip of steel gives the air a direction, and the figures seem to move against it. Seen from below, the gap between arm and scarf frames a sliver of sky.','<b>The Motherland Calls · Yevgeny Vuchetich, 1967</b><br>In Volgograd, the movement comes from a turn. The feet carry the figure forward, the open hand reaches back, and the sword draws a steep diagonal. The folds of the dress follow the twist all the way down to the hill.','In Chelomey the figures beside the canal hold a sphere overhead. Look back from the bridge and notice how the water adds a second, constantly moving sculpture below the first.'],
 credits:['About this site','Image Credits',null,'The campus views show the fictional world of <em>Atomic Heart</em> by Mundfish. Game imagery belongs to its respective rights holders. The scenes are presented in a noncommercial fan project.','Game imagery from <a href="https://store.steampowered.com/app/668580/">Atomic Heart</a>, <a href="https://store.steampowered.com/app/2214821/">Annihilation Instinct</a>, <a href="https://store.steampowered.com/app/2214823/">Enchantment Under the Sea</a> and <a href="https://news.xbox.com/en-us/2022/12/09/get-to-know-the-world-of-atomic-heart/">Xbox Wire’s location feature</a>.','<em>Worker and Kolkhoz Woman</em> by Vera Mukhina. <a href="https://commons.wikimedia.org/wiki/File:Ouvrier_kolkhosienne_2.jpg">Photograph by Willem van de Poll</a>, CC0, cropped to show the figures.','<em>The Motherland Calls</em> by Yevgeny Vuchetich. <a href="https://en.wikipedia.org/wiki/File:The_Motherland_Calls_detail_-_Volgograd,_October_2018.jpg">Photographic detail by Arne Müseler</a>, 2018. The photograph is licensed under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Sculpture rights are separate.']
}
for(const [key,tag,date,title,img,...body] of news)pages[key]=[tag+' · '+date,title,img,...body]
for(const [key,date,tag,title,place,img,body] of events)pages[key]=[tag,title,img,'<b>'+date+' · '+place+'</b>',body]
pages.calendar=['Events','Campus Calendar',null,...events.map(([key,date,,title,place])=>'<b>'+date+'</b><br><a href="#'+key+'">'+title+'</a><br>'+place)]
const photo=key=>key==='artwork'?$('.art').outerHTML.replaceAll('loading="lazy"',''):key?'<figure><img src="'+media[key]+'" alt="" class="'+(key==='80-23'?'canal':'')+'"></figure>':''
$('.cards').innerHTML=news.map(([key,tag,date,title,img],i)=>'<a class="card" href="#'+key+'" '+(i>2?'hidden':'')+'>'+photo(img)+'<span class="meta">'+tag+'<time>'+date+'</time></span><h3>'+title+'</h3></a>').join('')
$('#all').onclick=()=>{
 const open=$('#all').getAttribute('aria-expanded')==='true'
 $$('.card').slice(3).forEach(c=>c.hidden=open)
 $('#all').innerHTML=(open?'View All News':'Show Less')+arrow
 $('#all').setAttribute('aria-expanded',!open)
}
$('.agenda').innerHTML=events.map(([key,date,,title,place])=>'<a href="#'+key+'"><span class="meta">'+date+'</span><h3>'+title+'</h3><small>'+place+'</small></a>').join('')
$$('.departments a').forEach(a=>a.innerHTML+=arrow)
const menu=$('.hamb'),nav=$('nav')
function openMenu(state){menu.setAttribute('aria-expanded',state);nav.classList.toggle('open',state)}
menu.onclick=()=>openMenu(!nav.classList.contains('open'))
$$('.utility a').forEach(a=>{const link=a.cloneNode(true);link.className='audience';nav.append(link)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)})
const dialog=$('dialog'),article=$('article')
const onPage=()=>location.hash.slice(1)
function route(){
 const key=onPage(),page=Object.hasOwn(pages,key)?pages[key]:null
 openMenu(false)
 if(!page&&key!=='search'){dialog.close();return}
 if(page){
 const [tag,title,img,...paras]=page
 article.innerHTML='<div class="kicker">'+tag+'</div><h2 id="heading">'+title+'</h2>'+photo(img)+paras.map(p=>'<p>'+p+'</p>').join('')
 }else{
 article.innerHTML='<h2 id="heading">Search PDU</h2><input type="search" placeholder="Search stories, schools and events" aria-label="Search PDU"><div id="results"></div>'
 const input=$('article input')
 input.oninput=()=>{
 const q=input.value.toLowerCase().trim()
 const hits=Object.entries(pages).filter(([,v])=>[v[0],v[1],...v.slice(3)].join(' ').replace(/<[^>]+>/g,'').toLowerCase().includes(q))
 $('#results').innerHTML=hits.map(([k,v])=>'<a class="result" href="#'+k+'">'+v[1]+arrow+'</a>').join('')||'<p>No matches. Try “robotics” or “canal”.</p>'
 }
 input.oninput()
 }
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 if(key==='search')$('article input').focus()
 else $('.close').focus({preventScroll:true})
}
function closeDialog(){dialog.close();history.replaceState(null,'',location.pathname+location.search)}
$('.close').onclick=closeDialog
dialog.oncancel=e=>{e.preventDefault();closeDialog()}
dialog.onclick=e=>{if(e.target===dialog)closeDialog()}
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('a'))openMenu(false)})
$$('[data-search]').forEach(b=>b.onclick=()=>location.hash='search')
window.addEventListener('hashchange',route)
route()


