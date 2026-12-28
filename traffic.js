/* The road: passing traffic and fines.
   Uses the helpers that index.html puts on window.RD. */
{
const {S,fx,calm,M,confetti,bub,sayTT,honk,svgT,tt,HK}=window.RD,$=id=>document.getElementById(id);
/* each vehicle: width, height on the road, horn, what it says. Art is img/v-NAME-r (facing right) and -l */
const V={
truck:[252,119,'musical','HORN OK PLEASE. You heard the truck.'],
bus:[256,96,'bus','There is always room for one more.'],
taxi:[158,79,'car','Left indicator on. Turning right.'],
scooter:[118,100,'scoot','Family on one scooter, zero problems.'],
cycle:[106,127,'bell','Balloons. Lightest payload on the network.'],
cow:[132,92,'moo','The cow has right of way. Always has.']};
const vimg=(k,left)=>`<img src="img/v-${k}-${left?'l':'r'}.webp" alt="" draggable="false">`;

/* ---------- passing traffic ---------- */
const lane=$('lane');let cars=0;
function send(k,left,quick){if(calm||cars>7)return;k=k||['truck','bus','taxi','scooter','cycle','taxi','scooter','cow'][Math.random()*8|0];
 const sc=innerWidth<760?.5:Math.min(.7,.45+innerWidth/5800),[w,h]=V[k],b=document.createElement('button');b.className='veh';b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.style.width=w*sc+'px';b.style.height=h*sc+'px';b.innerHTML=vimg(k,left);lane.appendChild(b);cars++;
 const sp={cow:70,cycle:80,bus:170,truck:150,taxi:240,scooter:260}[k]*(quick||1)*(innerWidth<760?.7:1),W=innerWidth+w*sc+20,a=b.animate([{transform:`translateX(${left?innerWidth+10:-w*sc-10}px)`},{transform:`translateX(${left?-w*sc-10:innerWidth+10}px)`}],{duration:W/sp*1000});
 b.firstChild.animate([{translate:'0 0'},{translate:'0 -2px'},{translate:'0 0'}],{duration:k==='cow'?700:240,iterations:Infinity});
 b.onclick=()=>{fx(V[k][2]);bub(b,V[k][3]);a.playbackRate=k==='cow'?1:1.8};a.onfinish=()=>{b.remove();cars--}}
let nxt=0;(function flow(){if(!document.hidden&&!RD.gated&&cars<1){send(null,Math.random()<.55);if(Math.random()<.2)fx(['scoot','car','bell','bus'][Math.random()*4|0])}nxt=setTimeout(flow,4000+Math.random()*5000)})();

/* ---------- fines ---------- */
const ch=$('challan');let chT=0;
function challan(why,amt,note){if(RD.playing)return;S.fines+=amt;S.challans++;const r=tt.getBoundingClientRect();ch.classList.toggle('l',r.left+r.width/2>innerWidth/2);ch.innerHTML=`<button aria-label="Dismiss">×</button><div><b>E-CHALLAN</b><span>${why}</span><p>${note}</p></div><div><div class="amt">₹${amt}</div><i>ADDED TO FARE</i></div>`;ch.classList.add('on');fx('whistle');clearTimeout(chT);chT=setTimeout(()=>ch.classList.remove('on'),innerWidth<760?3800:5000)}
ch.addEventListener('click',()=>ch.classList.remove('on'));
let hk=0,last=0,shots=0;
function gridlock(){sayTT('Oh no. You woke everyone up.',4200);fx('jam');setTimeout(()=>fx('jam'),1900);['truck','taxi','scooter','bus','taxi','scooter'].forEach((k,i)=>setTimeout(()=>send(k,i%2,.8),i*220));$('road').classList.add('shake');setTimeout(()=>$('road').classList.remove('shake'),3600);setTimeout(()=>challan('Honking for sport',500,'Ten honks. The cow has filed a complaint.'),3400)}
HK.honk.push(()=>{const t=performance.now();hk=t-last>9000?1:hk+1;last=t;if(hk===10){hk=0;gridlock()}else if(hk===5){setTimeout(()=>{fx('truck');sayTT('That truck honked back.',1800)},420)}});
let run=[];
HK.drive.push((p,dy,vel)=>{
 const t=performance.now();if(t-RD.jump<2500||Math.abs(dy)>1500)run=[];else run.push([t,Math.abs(dy)]);run=run.filter(r=>t-r[0]<700);
 /* only for someone really flinging the page, once, and never over a game */
 if(run.reduce((a,r)=>a+r[1],0)>2300&&!shots&&!RD.playing&&!/football|contact/.test(RD.cur())){shots++;fx('shutter');const f=$('flash');if(!calm)f.animate([{opacity:.55},{opacity:0}],{duration:500});setTimeout(()=>challan('Speeding',200,`${Math.round(Math.abs(vel)*.8)} km/h in a reading zone. There were facts back there.`),420)}});

RD.hide=()=>ch.classList.remove('on');RD.challan=challan;RD.gridlock=gridlock;
}
