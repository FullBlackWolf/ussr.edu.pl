/* The stationery is drawn at print resolution. No uploaded templates, remote images or HTML from the visitor. */
async function renderLetter(canvas, nickname, alias, preview=true, date='') {
 const family='"Marck Script","Ma Shan Zheng","KaiTi","Noto Sans CJK SC","Noto Sans",serif'
 const face='"Cormorant Garamond",Georgia,serif', pen='"Pinyon Script",cursive'
 if(typeof document!=="undefined")await Promise.all([document.fonts.load('600 40px '+face),document.fonts.load('56px '+pen),
 document.fonts.load('40px '+family,'Welcome '+nickname),document.fonts.load('40px "Ma Shan Zheng"',nickname||'Alexandra'),document.fonts.ready])
 const c=canvas.getContext('2d',{alpha:false})
 canvas.width=1800;canvas.height=2460;c.scale(2,2)
 const red='#8a1622',claret='#68101c',ink='#342d28',gold='#b58a46',pale='#d3b47b'
 const paper=c.createLinearGradient(0,0,880,1230)
 ;['#edd9af','#fff8e6','#fff9e9','#f7e9ca','#eddaaf'].forEach((v,i)=>paper.addColorStop(i/4,v))
 c.fillStyle=paper;c.fillRect(0,0,900,1230)
 function shape(d,col=gold,w=1,fill=false){const p=new Path2D(d);c.lineWidth=w;c.strokeStyle=col;c.fillStyle=col;fill?c.fill(p):c.stroke(p)}
 function line(x,y,a,b,col=gold,w=1){shape('M'+x+' '+y+'L'+a+' '+b,col,w)}
 function circ(x,y,r,col,w=1,fill=false){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle=c.fillStyle=col;c.lineWidth=w;fill?c.fill():c.stroke()}
 function words(t,y,font,color=ink,x=450,max=730,space=0){
  c.save();c.fillStyle=color;c.textAlign='center';c.font=font;c.letterSpacing=space+'px'
  c.direction='inherit';c.fillText(t,x,y,max);c.restore()
 }
 function turn(x,y,r,fn){c.save();c.translate(x,y);c.rotate(r);fn();c.restore()}
 function jewel(x,y,r,col=gold){turn(x,y,Math.PI/4,()=>{c.fillStyle=col;c.fillRect(-r/2,-r/2,r,r)})}
 function divider(y,d){for(let i of [-1,1]){line(450+18*i,y,450+i*d,y,gold,1.2);jewel(450+i*d,y,4);jewel(450+13*i,y,4)}jewel(450,y,9,red)}
 function rosette(x,y,r,col,n){
   turn(x,y,0,()=>{for(let i=0;i<n;i++){c.rotate(Math.PI*2/n);shape('M0 0 Q'+r*.48+' '+(-r*.56)+' 0 '+(-r)+' Q'+(-r*.48)+' '+(-r*.56)+' 0 0',col,.75)}})
 }
 // Engraved frame and four linked corner knots.
 for(const [a,color,width] of [[15,red,5],[23,gold,1.3],[31,gold,2],[46,red,1.8],[50,gold,1]]){
  c.strokeStyle=color;c.lineWidth=width;c.strokeRect(a,a,900-2*a,1230-2*a)
 }
 for(const [x,y,r,d] of [[0,0,0,900],[900,0,1,1230],[900,1230,2,900],[0,1230,3,1230]]){
 turn(x,y,r*Math.PI/2,()=>{
  for(let i=87;i<d-77;i+=11)jewel(i,38,3.8,gold)
  c.fillStyle='#f6e6c6';c.fillRect(24,24,50,50)
  shape('M22 78H76V23H23V68H66V33H33V57H55V43H44V50 M45 89V81H81V45H89',red,2)
  jewel(79,79,10);jewel(79,79,6,red)
 })
 }
 // Sunburst and stepped university tower.
 c.save();c.beginPath();c.rect(65,58,770,221);c.clip()
 for(let i=-60;i<=60;i++){
  const r=i*Math.PI/130, end=195+Math.abs(i)*2
  line(450,272,450+Math.sin(r)*end,272-Math.cos(r)*end,'#d5b27670',i%4?0.85:2.1)
 }
 circ(450,213,90,'#d8b474',1.6);circ(450,213,84,'#e4c488',1)
 c.restore()
 function building(x,y,w,h,cols,step){
  c.fillStyle='#faedcc';c.fillRect(x,y,w,h)
  c.strokeStyle=red;c.lineWidth=1.5;c.strokeRect(x,y,w,h)
  for(const dy of [2,5,h-4])line(x-2,y+dy,x+w+2,y+dy,red,1.5)
  for(let i=0;i<cols;i++)for(let j=y+8;j<y+h-6;j+=step){
   const left=x+3+i*(w-4)/cols
   c.fillStyle=red;c.fillRect(left,j,(w-5)/cols*.51,Math.min(y+h-j-5,step*.7))
  }
 }
 for(const side of [-1,1]){
  c.save();c.translate(450,0);c.scale(side,1)
  building(44,216,198,47,23,9);building(142,184,40,79,5,10);building(149,174,26,10,3,8)
  shape('M154 174L162 148L170 174Z',red,1,true)
  building(230,228,70,35,7,9);building(220,208,28,55,3,10);building(65,193,29,70,3,11)
  building(32,167,30,96,3,11);building(26,156,29,12,4,9)
  line(43,156,43,138,red,2);line(234,208,234,193,red,1.5)
  for(let i=0;i<9;i++){const p=261+i*10;const h=17+16*Math.sin(i*4)**2;shape('M'+(p-7)+' 263 q-5 -13 7 -'+h+' q12 16 6 '+h+'Z',gold,1,true)}
  c.restore()
 }
 building(413,145,74,115,8,12);building(424,126,52,19,6,10);building(434,112,32,14,4,8)
 shape('M443 112L450 64L457 112Z',red,1,true);circ(450,66,3,red,1,true)
 building(394,225,112,38,10,33)
 shape('M387 225L450 204L513 225Z',red,1,true);shape('M400 223L450 207L500 223Z','#f9ebcd',1.5)
 circ(450,173,12,red,2);circ(450,173,10,'#ffe6ac',1,true);shape('M450 166V173L456 176',red,2)
 line(102,264,798,264,red,3);line(131,270,769,270,gold,1.6)
 words('PEOPLE’S DEMOCRATIC UNIVERSITY',319,'600 32px '+face,claret,450,705,2.7)
 words('C H E L O M E Y     /     C A M P U S   M A I L',351,'bold 12px Arial',gold)
 words('Letter of Admission',449,'86px '+pen,red,450,715)
 divider(489,226)
 words(nickname||'Alexandra',571,'54px '+family,claret,450,670)
 words('It is our pleasure to welcome you to the',632,'600 32px '+face)
 words('Campus Mail Society of Chelomey.',676,'600 35px '+face,claret)
 words('May a letter find you wherever you are,',741,'32px '+family)
 words('and bring you a little of our city in the clouds.',782,'32px '+family)
 divider(826,74)
 words((alias||'alexandra')+'@ussr.edu.pl',880,'600 37px '+face,red,450,665)
 words(preview?'P R E V I E W     /     N O   A D D R E S S   I S S U E D':'I S S U E D     /     '+date,919,'bold 13px Arial',claret)
 turn(307,1007,-.065,()=>{
  words('Campus Mail Society',14,'47px '+pen,claret,0,335)
  shape('M-154 33Q-38 12 156 24Q73 19 49 30',red,1.4)
 })
 // Ink impression with an open book, orbit and a laurel branch.
 turn(652,1019,-.17,()=>{
  c.globalAlpha=.86
  for(let [r,w] of [[83,3.5],[77,1.4],[58,2],[54,1]])circ(0,0,r,red,w)
  for(let i=0;i<90;i++){c.rotate(Math.PI/45);line(0,84,0,86,red,1.7)}
  const arc=(s,r,a)=>{[...s].forEach((t,i)=>turn(0,0,(i-(s.length-1)/2)*a,()=>words(t,r,'bold 11px Georgia',red,0,14)))}
  arc('PEOPLE’S DEMOCRATIC UNIVERSITY',-64,.137);arc('CAMPUS MAIL',71,-.155)
  for(let s of [-1,1]){c.save();c.scale(s,1)
   shape('M0 21Q10 12 30 14V-6Q8-7 0 2ZM0 27Q14 17 35 20V-3',red,2.7)
   shape('M6 32Q50 20 42 -11',red,1.4)
   for(let i=0;i<6;i++)turn(0,0,i*.22,()=>shape('M41 -7Q36 -10 35 -17Q41 -13 41 -7M42 -7Q45 -12 48 -12Q47 -8 42 -7',red,1,true))
   c.restore()}
  for(let i=0;i<3;i++)turn(0,-22,i*Math.PI/3,()=>{c.beginPath();c.ellipse(0,0,22,8,0,0,Math.PI*2);c.lineWidth=1.7;c.stroke()})
  circ(0,-22,3,red,1,true)
 })
 divider(1113,312)
 words('A commemorative letter from a fictional university.',1140,'600 22px '+face,claret)
 words('It confers no academic admission, student status or qualification.',1164,'16px Georgia',ink)
 // Seeded fibre texture also keeps retries visually consistent.
 let n=1955
 for(let i=0;i<60000;i++){n=(n*16807)%2147483647;const x=n%900;n=(n*16807)%2147483647;c.fillStyle=i%2?'#97652916':'#fff8de3d';c.fillRect(x,n%1230,1+(n%6)/4,.65)}
}



if(typeof module!=='undefined')module.exports=renderLetter
