/* The road: passing traffic, road signs, the cow, fines, and the rush hour game.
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
traffic:[[oct(['STOP','(JUST KIDDING)']),'Nobody has ever stopped here.'],[yel(['USE DIPPER','AT NIGHT']),'Classic truck wisdom.']],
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
 if(run.reduce((a,r)=>a+r[1],0)>2300&&!shots&&!RD.playing&&!/traffic|football|contact/.test(RD.cur())){shots++;fx('shutter');const f=$('flash');if(!calm)f.animate([{opacity:.55},{opacity:0}],{duration:500});setTimeout(()=>challan('Speeding',200,`${Math.round(Math.abs(vel)*.8)} km/h in a reading zone. There were facts back there.`),420)}});
slide();

/* ---------- rush hour ---------- */
const cv=$('rush'),c=cv.getContext('2d'),go=$('rushGo'),msg=$('rushM');const im={};const pic=u=>{const i=new Image();i.src='img/'+u+'.webp';return i};
Object.keys(V).forEach(k=>im[k]=pic(`v-${k}-l`));im.me=pic('a-rick');
const BAD={truck:['legacy ETL','monolith'],bus:['14 stakeholders','all-hands'],taxi:['quick call?','schema change','ad hoc request'],scooter:['final_v7_FINAL.xlsx','one tiny tweak'],cycle:['VLOOKUP'],cow:['cow. does not care']},GOOD=[['chai','☕',25],['dbt run: OK','✅',40],['index hit','⚡',40],['interview','📩',100]];
let G=null,W=0,H=0,D=1,rf=0;const LN=4,END=35;
const fit=()=>{const b=cv.getBoundingClientRect();if(!b.width)return;D=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*D;cv.height=H*D};
const ly=i=>H*.27+(H*.7)*(i+.5)/LN;
function reset(run){G={run,t:0,y:1,ty:1,ob:[],sp:0,hp:3,pt:0,inv:0,hc:0,fx:[],road:0,note:'',nt:0};if(!run)[[.45,0,'truck'],[.72,2,'cow'],[.62,3,'scooter'],[.9,1,'bus']].forEach(([x,l,k])=>G.ob.push({x:x*W,l,yy:l,k,t:BAD[k][0]}))}
function spawn(){const free=[0,1,2,3].sort(()=>Math.random()-.5),n=G.t>12&&Math.random()<.55?2:1;for(let i=0;i<n;i++){const k=['truck','bus','taxi','taxi','scooter','cycle','cow'][Math.random()*7|0];G.ob.push({x:W+140+i*40,l:free[i],yy:free[i],k,t:BAD[k][Math.random()*BAD[k].length|0]})}if(Math.random()<.6){const g=GOOD[Math.random()*(G.t>6?4:3)|0];G.ob.push({x:W+160+Math.random()*120,l:free[3],yy:free[3],g})}}
const say=(t,x,y,col='#fff')=>G.fx.push({t,x,y,a:1.2,col});
function rushHonk(){if(!G.run)return;if(G.hc>0)return;G.hc=1.1;fx('honk');S.honks++;const o=G.ob.filter(o=>o.k&&o.x>W*.12&&o.x<W*.8&&Math.round(o.l)===Math.round(G.ty)).sort((a,b)=>a.x-b.x)[0];if(!o)return;if(o.k==='cow'){say('cow does not care',o.x,ly(o.l)-40,'#ffc2d4');fx('moo')}else{o.l=o.l>0&&(o.l===3||Math.random()<.5)?o.l-1:o.l+1;say('okay okay',o.x,ly(o.l)-40)}}
function sprite(i,x,y,h,al=1){if(!i.naturalWidth)return 0;const w=h*i.naturalWidth/i.naturalHeight;c.globalAlpha=al;c.drawImage(i,x,y-h,w,h);c.globalAlpha=1;return w}
const VH={truck:.9,bus:.76,taxi:.62,scooter:.9,cycle:1.12,cow:.8};
function draw(){c.setTransform(D,0,0,D,0,0);const g=c.createLinearGradient(0,0,0,H*.27);g.addColorStop(0,'#ff8a5c');g.addColorStop(1,'#ffd08a');c.fillStyle=g;c.fillRect(0,0,W,H*.27);c.fillStyle='#fff3c4';c.beginPath();c.arc(W*.78,H*.2,H*.09,0,7);c.fill();
 c.fillStyle='#c94f5a';for(let i=0;i<16;i++){const x=((i*110-G.road*.25)%(16*110)+16*110)%(16*110)-110,h=H*(.07+((i*37)%10)/80);c.fillRect(x,H*.27-h,74,h);c.fillStyle='#ffd98a';for(let k=0;k<3;k++)c.fillRect(x+12+k*20,H*.27-h+8,8,8);c.fillStyle='#c94f5a'}
 c.fillStyle='#2b2f4d';c.fillRect(0,H*.27,W,H);c.fillStyle='#fff';for(let x=-(G.road%80);x<W;x+=80){c.fillRect(x,H*.27,40,6);c.fillRect(x,H-6,40,6)}
 c.fillStyle='#ffb81c';for(let l=1;l<LN;l++)for(let x=-(G.road%110);x<W;x+=110)c.fillRect(x,H*.27+H*.7*l/LN-2,54,4);
 const lh=H*.7/LN,items=[...G.ob.map(o=>({y:o.yy,o})),{y:G.y,me:1}].sort((a,b)=>a.y-b.y);c.textAlign='center';
 for(const it of items){if(it.me){if(G.inv>0&&(G.inv*10|0)%2)continue;sprite(im.me,W*.04,ly(G.y)+lh*.42+Math.sin(G.t*22)*1.3,lh*1.02);continue}
  const o=it.o,y=ly(o.yy)+lh*.42;if(o.g){const r=lh*.3,b=Math.sin(G.t*6+o.x*.02)*4;c.fillStyle='#8ff0c4';c.strokeStyle=K;c.lineWidth=3;c.beginPath();c.arc(o.x,y-r-6+b,r,0,7);c.fill();c.stroke();c.font=`${r}px sans-serif`;c.fillText(o.g[1],o.x,y-r-6+b+r*.35);pill(o.g[0],o.x,y-r*2-14+b,'#8ff0c4')}
  else{const h=lh*VH[o.k],w=sprite(im[o.k],o.x,y,h);pill(o.t,o.x+w/2,y-h-2,'#fff')}}
 for(const f of G.fx){c.globalAlpha=Math.min(1,f.a);c.font='800 17px Inter,sans-serif';c.lineWidth=5;c.strokeStyle=K;c.strokeText(f.t,f.x,f.y);c.fillStyle=f.col;c.fillText(f.t,f.x,f.y);c.globalAlpha=1}
 c.textAlign='left';c.font='700 16px "JetBrains Mono",monospace';c.fillStyle=K;c.fillRect(12,12,G.run?206:150,34);c.fillStyle='#fff';c.fillText(G.run?`${'🛺'.repeat(G.hp)}${'·'.repeat(3-G.hp)} ${Math.max(0,END-G.t).toFixed(0)}s ${G.pt}`:'RUSH HOUR',22,35)}
function pill(t,x,y,b){c.font=`700 ${W<600?11:13}px Inter,sans-serif`;const w=c.measureText(t).width+14;c.fillStyle=b;c.strokeStyle=K;c.lineWidth=2.5;c.beginPath();c.roundRect(x-w/2,y-19,w,20,7);c.fill();c.stroke();c.fillStyle=K;c.fillText(t,x,y-4)}
let pt=0;function tick(t){rf=0;const dt=Math.min(.04,(t-pt)/1000||.016);pt=t;if(!G)return;if(G.run){G.t+=dt;const v=(W<600?170:260)+G.t*(W<600?5:8);G.road+=v*dt;G.y+=(G.ty-G.y)*Math.min(1,dt*13);G.inv-=dt;G.hc-=dt;G.sp-=dt;if(G.sp<=0){spawn();G.sp=Math.max(.62,1.25-G.t*.016)}
  const mx=W*.04,mw=(H*.7/LN)*1.02*496/334;for(const o of G.ob){o.x-=v*dt*(o.g?1:o.k==='cow'?1:.86);o.yy+=(o.l-o.yy)*Math.min(1,dt*7);const w=o.g?30:(H*.7/LN)*VH[o.k]*V[o.k][0]/V[o.k][1];if(o.dead||Math.abs(o.yy-G.y)>.55)continue;
   if(o.g?(o.x>mx&&o.x<mx+mw):(o.x<mx+mw*.88&&o.x+w>mx+mw*.12)){if(o.g){o.dead=1;G.pt+=o.g[2];fx('coin',G.pt/20|0);say('+'+o.g[2],o.x+30,ly(o.l)-30,'#8ff0c4')}else if(G.inv<=0){G.hp--;G.inv=1.4;G.pt=Math.max(0,G.pt-20);fx('crash');say(o.k==='cow'?'sorry ma’am':'hit: '+o.t,mx+mw,ly(o.l)-36,'#ff8f84');if(!calm)cv.animate([{translate:'0 0'},{translate:'-9px 4px'},{translate:'7px -4px'},{translate:'0 0'}],{duration:260});if(G.hp<=0)return over(false)}}}
  G.ob=G.ob.filter(o=>!o.dead&&o.x>-280);if(G.t>=END)return over(true)}else{G.t+=dt;if(!calm)G.road+=60*dt}
 for(const f of G.fx){f.a-=dt;f.y-=30*dt}G.fx=G.fx.filter(f=>f.a>0);draw();if(live())rf=requestAnimationFrame(tick)}
let seen=false;const live=()=>seen&&!document.hidden&&(G.run||!calm);const kick=()=>{if(!rf&&G){pt=performance.now();rf=requestAnimationFrame(tick)}};
function over(win){const sec=Math.min(END,G.t|0);S.rush=Math.max(S.rush,sec);G.run=false;RD.playing=false;cv.style.touchAction='pan-y';go.hidden=false;go.textContent='Drive again';$('rushH').hidden=true;msg.textContent=win?`Made it to the office with ${G.pt} points. HR would like to know how.`:`Survived ${sec} seconds and ${G.pt} points. A normal Tuesday at the junction.`;fx(win?'tada':'crickets');const b=cv.getBoundingClientRect();if(win&&!calm)confetti(b.left+b.width/2,b.top+b.height/2,70);draw();kick()}
go.addEventListener('click',()=>{fit();reset(true);RD.playing=true;RD.hide();$('ttb').classList.add('off');go.hidden=true;$('rushH').hidden=false;cv.style.touchAction='none';msg.textContent='Move with the pointer, a finger, or ↑ ↓. Horn clears the lane. Cows ignore it.';fx('honk');cv.focus({preventScroll:true});const b=cv.getBoundingClientRect();if(b.top<70||b.bottom>innerHeight-$('road').offsetHeight-6)scrollBy({top:b.top-80,behavior:calm?'instant':'smooth'});kick()});
$('rushH').addEventListener('click',rushHonk);
const toLane=e=>{if(!G.run)return;const b=cv.getBoundingClientRect();G.ty=Math.max(0,Math.min(3,Math.floor(((e.clientY-b.top)/b.height-.27)/.7*LN)))};
cv.addEventListener('pointermove',toLane);cv.addEventListener('pointerdown',toLane);
addEventListener('keydown',e=>{if(!G||!G.run)return;if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();G.ty=Math.max(0,Math.min(3,Math.round(G.ty)+(e.key==='ArrowUp'?-1:1)))}else if(e.key===' '||e.key.toLowerCase()==='h'){e.preventDefault();e.stopImmediatePropagation();rushHonk()}else if(e.key==='Escape')over(false)},true);
new ResizeObserver(()=>{fit();if(!G)reset(false);draw()}).observe(cv);
new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(!seen&&G?.run)over(false);if(seen)kick()}).observe(cv);
/* signs sit behind the page, so catch clicks on empty ground and pass them on */
addEventListener('click',e=>{if(RD.playing||e.target.closest('a,button,input,canvas,.stk,.pol,.card,svg[role]'))return;for(const[b]of posts){const r=b.getBoundingClientRect();if(b.style.visibility==='visible'&&e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)return b.onclick()}});
RD.hide=()=>ch.classList.remove('on');RD.challan=challan;RD.gridlock=gridlock;RD.rush=()=>G;
}
