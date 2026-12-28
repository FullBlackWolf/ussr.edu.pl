'use strict';
const canvas=document.querySelector('canvas'),sample=document.querySelector('#sample'),modal=document.querySelector('dialog');
let timer;
function draw(){return renderLetter(canvas,sample.value.trim()||'Alexandra','alexandra',true)}
draw();
sample.oninput=()=>{clearTimeout(timer);timer=setTimeout(draw,180)};
async function show(){await draw();document.querySelector('#big').src=canvas.toDataURL();modal.showModal()}
async function save(){await draw();const a=document.createElement('a');a.href=canvas.toDataURL();a.download='Campus-Mail-Preview.png';a.click()}
for(const id of ['zoom','enlarge'])document.getElementById(id).onclick=show;
for(const id of ['save','saveBig'])document.getElementById(id).onclick=save;
document.getElementById('close').onclick=()=>modal.close();
