(()=>{
const $=id=>document.getElementById(id),d=$('viewer'),art=[...document.querySelectorAll('.artGrid article')]
let i=0
function zoom(on){
 d.classList.toggle('magnify',on);$('expandArt').textContent=on?'Fit image':'Enlarge'
 const sc=d.querySelector('.artPhoto')
 sc.scrollTop=0;sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)/2
}
function display(n){
 i=(n+art.length)%art.length
 const card=art[i],text=s=>card.querySelector(s).textContent
 $('artNo').textContent=(i+1)+' / '+art.length
 $('artImage').src=card.querySelector('a').href;$('artImage').alt=text('h3')
 $('artTitle').textContent=text('h3')
 $('artBy').textContent=[text('small'),text('b'),text('.tombstone>p')].join('　·　')
 $('artNote').textContent=text('details p')
 if(!d.open)d.showModal()
 zoom(false);d.querySelector('.artScroll').scrollTop=0
}
art.forEach((a,j)=>a.querySelector('a').onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();display(j)})
$('prevArt').onclick=()=>display(i-1);$('nextArt').onclick=()=>display(i+1)
$('closeArt').onclick=()=>d.close()
$('expandArt').onclick=$('artImage').onclick=()=>zoom(!d.classList.contains('magnify'))
d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')display(i+1);if(e.key==='ArrowLeft')display(i-1)})
d.onclick=e=>{if(e.target===d)d.close()}
})()
