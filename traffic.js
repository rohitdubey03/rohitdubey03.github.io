/* The road: passing traffic, road signs, the cow and fines.
   Uses the helpers that index.html puts on window.RD. */
{
const {S,fx,calm,M,confetti,bub,sayTT,honk,svgT,tt,HK}=window.RD,$=id=>document.getElementById(id);
const K='#0e1026';
const txt=(t,x,y,s,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial Black,Inter,sans-serif" font-weight="900" font-size="${s}" fill="${c}">${t}</text>`;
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
 const sc=innerWidth<760?.62:Math.min(.98,.62+innerWidth/4800),[w,h]=V[k],b=document.createElement('button');b.className='veh';b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.style.width=w*sc+'px';b.style.height=h*sc+'px';b.innerHTML=vimg(k,left);lane.appendChild(b);cars++;
 const sp={cow:34,cycle:80,bus:170,truck:150,taxi:240,scooter:260}[k]*(quick||1)*(innerWidth<760?.7:1),W=innerWidth+w*sc+20,a=b.animate([{transform:`translateX(${left?innerWidth+10:-w*sc-10}px)`},{transform:`translateX(${left?-w*sc-10:innerWidth+10}px)`}],{duration:W/sp*1000});
 b.firstChild.animate([{translate:'0 0'},{translate:'0 -2px'},{translate:'0 0'}],{duration:k==='cow'?700:240,iterations:Infinity});
 b.onclick=()=>{fx(V[k][2]);bub(b,V[k][3]);a.playbackRate=k==='cow'?1:1.8};a.onfinish=()=>{b.remove();cars--}}
let nxt=0;(function flow(){if(!document.hidden&&!RD.gated&&cars<(innerWidth<760?2:4)){send(null,Math.random()<.55);if(Math.random()<.3)fx(['scoot','car','bell','bus'][Math.random()*4|0])}nxt=setTimeout(flow,2600+Math.random()*3800)})();

/* ---------- roadside signs, one or two per stop, sliding past as you drive ---------- */
const tri=(a,b,ic)=>`<path d="M60 6L114 98H6z" fill="#fff" stroke="#e02d2d" stroke-width="9" stroke-linejoin="round"/>${ic||''}${txt(a,60,b?72:80,a.length>6?13:17,K)}${b?txt(b,60,88,13,K):''}`;
const rnd=(l,sl)=>`<circle cx="60" cy="54" r="47" fill="#fff" stroke="#e02d2d" stroke-width="10"/>${l.map((t,i)=>txt(t,60,60+(i-(l.length-1)/2)*18,t.length>7?12:16,K)).join('')}${sl?'<path d="M27 21l66 66" stroke="#e02d2d" stroke-width="8"/>':''}`;
const blu=l=>`<rect x="6" y="10" width="108" height="86" rx="10" fill="#1457c9" stroke="#fff" stroke-width="4"/>${l.map((t,i)=>txt(t,60,58+(i-(l.length-1)/2)*20,t.length>10?11:15)).join('')}`;
const oct=l=>`<path d="M40 6h40l28 28v40l-28 28H40L12 74V34z" fill="#e02d2d" stroke="#fff" stroke-width="4"/>${l.map((t,i)=>txt(t,60,60+(i-(l.length-1)/2)*20,t.length>6?13:20)).join('')}`;
const yel=l=>`<rect x="4" y="14" width="112" height="78" rx="6" fill="#ffcf1c" stroke="${K}" stroke-width="5"/>${l.map((t,i)=>txt(t,60,59+(i-(l.length-1)/2)*20,t.length>9?12:17,K)).join('')}`;
const SG={home:[[yel(['HORN OK','PLEASE']),'So honk. It is basically the law.'],[rnd(['KEEP','LEFT*']),'*suggestion']],
uber:[[tri('FRAUD','AHEAD'),'They look like normal riders. That is the trick.'],[rnd(['PROMO','ABUSE'],1),'50 codes, 1 rider. Nice try.']],
amazon:[[rnd(['404','PAGES'],1),'No broken listings past this point.'],[yel(['LOADING','ZONE']),'5M+ products. Watch your toes.']],
linkby:[[rnd(['30','MIN']),'Fraud review speed limit. It used to be 3 hours.'],[blu(['ONE ANALYST','WORKING']),'All of them. That is all of them.']],
lab:[[tri('GHOSTS','CROSSING'),'hunch says hi.'],[blu(['FROG','PARKING']),'ahem. That spot is taken.']],
football:[[rnd(['PARKING','THE BUS'],1),'We attack here.'],[blu(['STADIUM','0.2 KM']),'You can already hear it.']],
ooo:[[blu(['U-TURN','ALLOWED']),'Missed your exit? Good.'],[yel(['CHAI','500 M']),'The only sign that matters.']],
query:[[oct(['STOP;','DROP TABLE']),'Please do not.'],[tri('JOIN','AHEAD'),'LEFT JOIN only.']],
contact:[[yel(['HIRING','ZONE']),'No stopping. Except to email.'],[blu(['PHIR','MILENGE']),'Means: see you again.']],
bts:[[tri('FOSSILS',''),'College code. Do not touch.']]};
const sl=$('signs'),scs=[...document.querySelectorAll('.scene')],posts=[];
scs.forEach(s=>(SG[s.id]||[]).forEach(([d,j],i,a)=>{const b=document.createElement('button');b.className='sign';b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.innerHTML=`<svg viewBox="0 0 120 180"><rect x="55" y="90" width="10" height="90" fill="#8b90a8" stroke="${K}" stroke-width="3"/>${d}</svg>`;b.onclick=()=>{bub(b,j);fx('tick');if(!calm)b.firstChild.animate([{transform:'rotate(0)'},{transform:'rotate(14deg)'},{transform:'rotate(-10deg)'},{transform:'rotate(5deg)'},{transform:'rotate(0)'}],{duration:700})};sl.appendChild(b);posts.push([b,s,a.length>1?(i?.78:.34):.4])}));
function slide(){const H=innerHeight,W=innerWidth;for(const[b,s,at]of posts){const r=s.getBoundingClientRect(),q=(H*.5-r.top)/r.height-at,x=W*(.62-q*1.5);const vis=x>-140&&x<W+20;b.style.visibility=vis?'visible':'hidden';if(vis)b.style.transform=`translateX(${x}px)`}}

/* ---------- the cow in the road ---------- */
const cow=$('cow');cow.innerHTML=vimg('cow',true);let cowS=0;
cow.onclick=()=>{fx('moo');bub(cow,['Moo.','She is a senior stakeholder.','Honking has been noted.'][Math.random()*3|0])};
const cowP=.47;function placeCow(){cow.style.left=innerWidth*.04+cowP*(innerWidth*.92-tt.offsetWidth)+tt.offsetWidth+'px'}placeCow();addEventListener('resize',placeCow);

/* ---------- fines ---------- */
const ch=$('challan');let chT=0;
function challan(why,amt,note){if(RD.playing)return;S.fines+=amt;S.challans++;ch.innerHTML=`<button aria-label="Dismiss">×</button><b>E-CHALLAN</b><span>Portfolio Traffic Police</span><dl><dt>Vehicle</dt><dd>AP 31 SQL 1</dd><dt>Offence</dt><dd>${why}</dd><dt>Fine</dt><dd>₹${amt}</dd></dl><p>${note}</p><i>ADDED TO FARE</i>`;ch.classList.add('on');fx('whistle');clearTimeout(chT);chT=setTimeout(()=>ch.classList.remove('on'),innerWidth<760?3800:5000);RD.paint()}
ch.addEventListener('click',()=>ch.classList.remove('on'));
let hk=0,last=0,shots=0;
function gridlock(){sayTT('Oh no. You woke everyone up.',4200);fx('jam');setTimeout(()=>fx('jam'),1900);['truck','taxi','scooter','bus','taxi','scooter'].forEach((k,i)=>setTimeout(()=>send(k,i%2,.8),i*220));$('road').classList.add('shake');setTimeout(()=>$('road').classList.remove('shake'),3600);setTimeout(()=>challan('Honking for sport',500,'Ten honks. The cow has filed a complaint.'),3400)}
HK.honk.push(()=>{const t=performance.now();hk=t-last>9000?1:hk+1;last=t;if(hk===10){hk=0;gridlock()}else if(hk===5){setTimeout(()=>{fx('truck');sayTT('That truck honked back.',1800)},420)}
 const c=cow.getBoundingClientRect(),r=tt.getBoundingClientRect();if(cowS<2&&Math.abs(c.left-r.right)<260){cowS=2;fx('moo');sayTT('She moved! Nobody has ever seen that.',2600);cow.animate([{transform:'none'},{transform:'translateY(-150px) rotate(-8deg)'},{transform:`translate(140px,-60px)`,opacity:0}],{duration:1100,easing:'ease-in-out'}).onfinish=()=>cow.remove()}});
let run=[];
HK.drive.push((p,dy,vel)=>{slide();
 if(cowS<1&&p>cowP-.05&&p<cowP+.02){cowS=1;fx('moo');sayTT('Cow! Honk politely.',3000)}
 if(cowS===1&&p>cowP+.004){cowS=3;fx('screech');sayTT('Went over. Do not tell the cow.',2600);if(!calm)svgT.animate([{translate:'0 0'},{translate:'0 -90px',rotate:'-14deg'},{translate:'0 0',rotate:'0deg'}],{duration:760,easing:'cubic-bezier(.3,.1,.5,1)'})}
 const t=performance.now();if(t-RD.jump<2500||Math.abs(dy)>1500)run=[];else run.push([t,Math.abs(dy)]);run=run.filter(r=>t-r[0]<700);
 /* only for someone really flinging the page, once, and never over a game */
 if(run.reduce((a,r)=>a+r[1],0)>2300&&!shots&&!RD.playing&&!/football|contact/.test(RD.cur())){shots++;fx('shutter');const f=$('flash');if(!calm)f.animate([{opacity:.55},{opacity:0}],{duration:500});setTimeout(()=>challan('Speeding',200,`${Math.round(Math.abs(vel)*.8)} km/h in a reading zone. There were facts back there.`),420)}});
slide();

/* signs sit behind the page, so catch clicks on empty ground and pass them on */
addEventListener('click',e=>{if(RD.playing||e.target.closest('a,button,input,canvas,.stk,.pol,.card,svg[role]'))return;for(const[b]of posts){const r=b.getBoundingClientRect();if(b.style.visibility==='visible'&&e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)return b.onclick()}});
RD.hide=()=>ch.classList.remove('on');RD.challan=challan;RD.gridlock=gridlock;
}
