/* Football: the audit as four passes on a tactics board, then a full shootout.
   You draw your penalty with a finger or mouse, then go in goal against Rohit. */
{
const {S,fx,calm,M,confetti}=window.RD,$=id=>document.getElementById(id),K='#0e1026';

/* ---------- tactics board ---------- */
const TX=[[70,170],[190,70],[330,190],[440,90]],GO=[545,130],tb=$('tacB'),items=[...document.querySelectorAll('#tacL button')];let at=0;
$('tac').innerHTML=`<g fill="none" stroke="#fff" stroke-width="3" opacity=".75"><rect x="12" y="12" width="556" height="236"/><path d="M290 12v236"/><circle cx="290" cy="130" r="42"/><path d="M12 70h70v120H12M568 70h-70v120h70M568 104h-26v52h26"/></g>
${TX.slice(1).map((p,i)=>`<path d="M${TX[i]}Q${(TX[i][0]+p[0])/2} ${Math.min(TX[i][1],p[1])-34} ${p}" fill="none" stroke="#c6f432" stroke-width="3.5" stroke-dasharray="9 8" opacity=".85"/>`).join('')}<path d="M440 90Q500 80 545 130" fill="none" stroke="#ffb81c" stroke-width="4" stroke-dasharray="9 8"/>
${[[130,110],[250,150],[390,130],[480,170],[230,40]].map(([x,y])=>`<path d="M${x-9} ${y-9}l18 18m0-18l-18 18" stroke="#ff8f84" stroke-width="5" stroke-linecap="round"/>`).join('')}
${TX.map((p,i)=>`<g class="pl" data-i="${i}"><circle cx="${p[0]}" cy="${p[1]}" r="21" fill="#fff" stroke="${K}" stroke-width="4"/><text x="${p[0]}" y="${p[1]+7}" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="18" fill="${K}">${i+1}</text></g>`).join('')}
<g id="tball"><circle r="10" fill="#fff" stroke="${K}" stroke-width="3"/><circle r="3.5" fill="${K}"/></g>`;
const tball=$('tball');const put=(x,y)=>tball.setAttribute('transform',`translate(${x} ${y})`);let tr=0;
function roll(a,b,done){cancelAnimationFrame(tr);if(calm){put(...b);done?.();return}const t0=performance.now(),cx=(a[0]+b[0])/2,cy=Math.min(a[1],b[1])-34;(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/480)),e=1-(1-k)**2,q=1-e;put(q*q*a[0]+2*q*e*cx+e*e*b[0],q*q*a[1]+2*q*e*cy+e*e*b[1]);if(k<1)tr=requestAnimationFrame(f);else done?.()})(t0)}
const spot=i=>[TX[i][0]+24,TX[i][1]+20];put(...spot(0));
function show(i){const from=at===4?GO:spot(at);at=i;items.forEach((b,k)=>b.setAttribute('aria-current',k===i));document.querySelectorAll('.pl').forEach((g,k)=>g.classList.toggle('on',k===i));fx('kick');roll(from,spot(i));tb.textContent=i===3?'Shoot!':'Pass it on →'}
items.forEach((b,i)=>b.addEventListener('click',()=>show(i)));document.querySelectorAll('.pl').forEach((g,i)=>g.addEventListener('click',()=>show(i)));
items[0].setAttribute('aria-current',true);
tb.addEventListener('click',()=>{if(at===4)return show(0);if(at<3)return show(at+1);const f=spot(3);at=4;fx('kick');items.forEach(b=>b.setAttribute('aria-current',false));tb.textContent='Distinction! Run it back';roll(f,GO,()=>{fx('roar');const b=$('tac').getBoundingClientRect();if(!calm)confetti(b.left+b.width*.92,b.top+b.height/2,50)})});

/* ---------- holo card ---------- */
const pc=$('pcard');pc.addEventListener('pointermove',e=>{if(calm)return;const b=pc.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;pc.style.setProperty('--x',x*100+'%');pc.style.setProperty('--y',y*100+'%');pc.style.transform=`perspective(900px) rotateY(${(x-.5)*22}deg) rotateX(${(.5-y)*18}deg)`});pc.addEventListener('pointerleave',()=>pc.style.transform='');

/* ---------- stadium ---------- */
const cv=$('stad'),c=cv.getContext('2d'),go=$('matchGo'),out=$('matchX'),tk=$('matchT');
const img=s=>{const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="240" height="220"'));return i};
const pic=u=>{const i=new Image();i.src='img/'+u+'.webp';return i},kit=pic('a-player'),glv2=pic('a-gloves'),home=pic('lufc-home'),away=pic('lufc-away');const GK={r:pic('gk-ready'),h:pic('gk-high'),l:pic('gk-low'),b:pic('gk-beaten')},head=new Image();head.src='img/head.webp';
const ball=img('<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#fff" stroke="#0e1026" stroke-width="3"/><path d="M30 17l9 6.5-3.4 10.6H24.4L21 23.5zM8 26l7-3 5 8-4 8-7-1M52 26l-7-3-5 8 4 8 7-1M22 50l3-7h10l3 7" fill="#0e1026"/></svg>');
let W=0,H=0,D=1,rf=0,pt=0,T=0,ex=.15,seen=false,g=null,fans=[],mx=0,my=0;
const ADS='   HIRE ROHIT   ★   HORN OK PLEASE   ★   hunch: HOLD. THE DATA SAYS WAIT   ★   cleansheets.club   ★   psst… SHOOT LEFT   ★   HIDDEN YIELD FC   ★   NO PARKING THE BUS   ★';
const L={goal:['TOP BINS! Somebody clip that!','Clinical. The spreadsheet saw it coming, the keeper did not.','GOAL! The scouts are writing, and they never write.','Bent it round him. Physics has left the ground.','In off the post! It all counts!'],
save:['SAVED! He had backtested that exact kick.','He read it like a well-documented schema.','Straight at the keeper. You need to bend it.'],
miss:['Row Z! That one is on the ring road.','High, wide and not very handsome.','The rickshaw outside has caught it.'],
kept:['WHAT A SAVE! Sign that keeper!','Denied! Rohit is asking for the raw data.','Big gloves, bigger moment!'],
conc:['Rohit scores, and he will not stop talking about it.','Slotted. A 0.76 xG finish, he would like you to know.','No chance. Bottom corner.'],
sky:['Rohit skies it! The parachute payments are gone!','Into the stand! A fan has kept it as an interview question.']};
const any=a=>a[Math.random()*a.length|0],talk=t=>tk.textContent=t;
const fit=()=>{const b=cv.getBoundingClientRect();if(!b.width)return;D=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*D;cv.height=H*D;fans=[];const n=W<600?210:520,C=['#fff','#fff','#ffcf1c','#2438ff','#dfe3ff','#ffb81c'];for(let i=0;i<n;i++)fans.push({x:Math.random()*W,r:i%6,p:Math.random()*6.3,c:C[Math.random()*6|0],s:['#7a4a2c','#c98d62','#5a3420','#e8b48c'][i%4]})};
/* goal box as seen from the spot */
const gb=()=>{const w=Math.min(W*.72,H*1.25),h=H*.36;return{x:(W-w)/2,y:H*.3,w,h}};
const spotB=()=>({x:W/2,y:H*.87});
function fresh(){return{on:false,me:[],ro:[],ph:'idle',t:0,k:.5,kt:.5,ky:0,b:null,path:null,net:null,gl:{x:W/2,y:H*.55},flash:'',var:0,usedVar:false}}

function start(){g=fresh();g.on=true;RD.playing=true;RD.hide();$('ttb').classList.add('off');S.match=S.match||'played';go.hidden=true;out.hidden=false;cv.style.touchAction='none';fx('ref');ex=.6;window.Snd?.crowd(.1);const b=cv.getBoundingClientRect();if(b.top<70||b.bottom>innerHeight-$('road').offsetHeight-6)scrollBy({top:b.top-76,behavior:calm?'instant':'smooth'});turn();kick()}
function stop(t){g.on=false;g.ph='idle';RD.playing=false;go.hidden=false;go.textContent='Rematch';out.hidden=true;cv.style.touchAction='pan-y';window.Snd?.crowd(.045);if(t)talk(t)}
const sc=a=>a.filter(Boolean).length;
function turn(){const a=g.me.length,b=g.ro.length,A=sc(g.me),B=sc(g.ro);
 if(a===b){const left=5-a;if(a>=5?A!==B:(A>B+left||B>A+left))return end(A>B);g.ph='aim';g.t=0;g.k=g.kt=.5;g.ky=0;g.b={...spotB(),s:1,r:0};g.net=null;talk(a>=5?'Sudden death. Draw your shot.':a?'Your kick. Draw it from the ball to the goal.':'Draw your shot from the ball into the goal. Curve the line to bend it. The keeper only reads the start.')}
 else{g.ph='ready';g.t=0;g.net=null;g.b={x:W/2,y:H*.47,s:.32,r:0};g.gl={x:W/2,y:H*.6};mx=W/2;my=H*.6;talk('You are in goal. Move your gloves to the ball.')}}
function end(win){S.match=win?`won ${sc(g.me)}-${sc(g.ro)}`:`lost ${sc(g.me)}-${sc(g.ro)}`;fx(win?'roar':'ref');ex=1.6;if(win&&!calm){const b=cv.getBoundingClientRect();confetti(b.left+b.width/2,b.top+b.height/3,90)}g.flash=win?'YOU WIN!':'ROHIT WINS';stop(win?`You win ${sc(g.me)}-${sc(g.ro)}. Rohit demands a rematch, or an interview.`:`Rohit wins ${sc(g.ro)}-${sc(g.me)}. House rules: loser hires him.`)}

/* your kick: the ball follows the line you drew */
function shoot(p){const q=gb(),e=p[p.length-1],n=p.length;g.inn=e.x>q.x+8&&e.x<q.x+q.w-8&&e.y>q.y+8&&e.y<q.y+q.h+14;
 /* keeper reads the first third of the line and guesses from there */
 const a=p[0],m=p[Math.max(1,Math.floor(n*.35))],sl=(m.x-a.x)/Math.max(8,a.y-m.y);let read=a.x+sl*(a.y-(q.y+q.h*.6));if(Math.random()<.2)read=q.x+q.w*Math.random();
 const u=Math.max(.06,Math.min(.94,(read-q.x)/q.w+(Math.random()-.5)*.1)),reach=.33+Math.random()*.1;g.kt=.5+Math.max(-reach,Math.min(reach,u-.5));g.ky=e.y<q.y+q.h*.45?-.28:0;g.hi=e.y<q.y+q.h*.58;g.sv=g.gl0=false;
 g.path=p;g.e=e;g.ph='fly';g.t=0;S.kicks++;fx('kick')}
function landed(){const q=gb(),kx=q.x+g.k*q.w,kw=q.w*.095,top=q.y+q.h*(.28+g.ky),saved=g.inn&&Math.abs(g.e.x-kx)<kw&&g.e.y>top;const goal=g.inn&&!saved;g.sv=saved;g.gl0=goal;if(goal)g.net={x:g.e.x,y:g.e.y,t:0};
 if(goal&&!g.usedVar&&g.me.length>0&&Math.random()<.45){g.usedVar=true;g.ph='var';g.t=0;fx('ref');talk('Hold on. They are checking something.');return}res(goal,saved)}
function res(goal,saved){g.me.push(goal);if(goal){S.goals++;fx('roar');ex=1.5;const b=cv.getBoundingClientRect();if(!calm)confetti(b.left+g.e.x,b.top+g.e.y,36)}else{if(saved){fx('ooh');fx('thud')}else fx('crickets');ex=saved?.8:.05}g.flash=goal?'GOAL!':saved?'SAVED':'MISS';talk(any(goal?L.goal:saved?L.save:L.miss));g.ph='show';g.t=0}
/* his kick: comes at you, with swerve */
function rohit(){const sky=Math.random()<.1;g.tx=W*(.14+Math.random()*.72);g.ty2=sky?-H*.12:H*(.3+Math.random()*.42);g.sky=sky;g.sw=(Math.random()-.5)*W*.34;g.ph='come';g.t=0;g.dur=Math.max(.62,.95-g.ro.length*.055);fx('kick')}
function arrived(){const d=Math.hypot(g.b.x-g.gl.x,(g.b.y-g.gl.y)*1.1),R=Math.max(46,W*.085),kept=!g.sky&&d<R,goal=!g.sky&&!kept;g.ro.push(goal);g.flash=g.sky?'OVER!':kept?'WHAT A SAVE':'ROHIT SCORES';talk(any(g.sky?L.sky:kept?L.kept:L.conc));if(kept){S.saves++;fx('thud');fx('roar');ex=1.5}else{fx(g.sky?'roar':'ooh');ex=1}g.ph='show';g.t=0}

/* ---------- drawing ---------- */
function stand(im,y1,fx0,top){if(!im.naturalWidth){crowd(0,y1);return}const iw=im.naturalWidth,ih=im.naturalHeight,k=Math.max(W/iw,y1/ih),sw=W/k,sh=y1/k,sx=Math.max(0,Math.min(iw-sw,iw*fx0-sw/2)),sy=ih-sh;c.drawImage(im,sx,sy,sw,sh,0,0,W,y1);
 const e=calm?0:Math.max(0,ex-.3);if(e<.05)return;const n=W<600?16:36,t0=y1*top,q=W/n;for(let i=0;i<n;i++){const d=(Math.sin(T*9+i*.55)+1)*e*4.2;c.drawImage(im,sx+sw*i/n,sy+sh*top,sw/n,sh*(1-top),i*q,t0-d,q+.6,y1-t0+d)}}
function crowd(y0,y1){const rows=6;c.fillStyle='#1a2050';c.fillRect(0,y0,W,y1-y0);const wave=(T*260)%(W*1.8);for(const f of fans){const y=y0+(f.r+.75)*(y1-y0)/rows,wv=ex>.9?Math.max(0,1-Math.abs(f.x-wave)/90)*16:0,b=calm?0:Math.max(0,Math.sin(T*(5+ex*5)+f.p))*ex*7+wv,s=(y1-y0)/rows*.36;c.fillStyle=f.c;c.fillRect(f.x-s*.8,y-b,s*1.6,s*1.7);c.fillStyle=f.s;c.beginPath();c.arc(f.x,y-b-s*.5,s*.68,0,7);c.fill();if(b>5){c.fillStyle=f.s;c.fillRect(f.x-s*1.1,y-b-s*1.5,s*.35,s*1.6);c.fillRect(f.x+s*.8,y-b-s*1.5,s*.35,s*1.6)}}}
function boards(y,h){c.fillStyle='#05060f';c.fillRect(0,y,W,h);c.save();c.beginPath();c.rect(0,y,W,h);c.clip();c.font=`800 ${h*.62}px Unbounded,Inter,sans-serif`;c.textAlign='left';c.fillStyle='#ffcf1c';const w=c.measureText(ADS).width;for(let x=-((calm?0:T*70)%w);x<W;x+=w)c.fillText(ADS,x,y+h*.74);c.restore()}
function light(x){c.fillStyle='#8b90a8';c.fillRect(x-3,H*.02,6,H*.2);c.fillStyle='#fffbe0';for(let i=0;i<6;i++){c.beginPath();c.arc(x-20+(i%3)*20,H*.03+(i/3|0)*13,6,0,7);c.fill()}const r=c.createRadialGradient(x,H*.05,4,x,H*.05,H*.4);r.addColorStop(0,'#fffbe066');r.addColorStop(1,'#fffbe000');c.fillStyle=r;c.fillRect(x-H*.4,0,H*.8,H*.45)}
function grass(y){const n=9;for(let i=0;i<n;i++){const a=y+(H-y)*(i/n)**1.5,b=y+(H-y)*((i+1)/n)**1.5;c.fillStyle=i%2?'#1c8a48':'#22a055';c.fillRect(0,a,W,b-a+1)}}
function net(q,bul){c.strokeStyle='#ffffff70';c.lineWidth=1.2;const nx=18,ny=8,P=(i,j)=>{let x=q.x+q.w*i/nx,y=q.y+q.h*j/ny;if(bul){const d=Math.hypot(x-bul.x,y-bul.y),k=Math.exp(-(d*d)/(q.h*q.h*.09))*Math.exp(-bul.t*2.2)*Math.cos(bul.t*9);x+=(x-bul.x)*k*.9;y+=(y-bul.y)*k*.9-10*k}return[x,y]};for(let i=0;i<=nx;i++){c.beginPath();for(let j=0;j<=ny;j++)c.lineTo(...P(i,j));c.stroke()}for(let j=0;j<=ny;j++){c.beginPath();for(let i=0;i<=nx;i++)c.lineTo(...P(i,j));c.stroke()}}
function bal(b){const r=H*.05*b.s;c.fillStyle='#0005';c.beginPath();c.ellipse(b.x,Math.min(H-6,(b.sh||b.y)+r*.95),r*.9,r*.25,0,0,7);c.fill();c.save();c.translate(b.x,b.y);c.rotate(b.r);if(ball.naturalWidth)c.drawImage(ball,-r*1.3,-r*1.19,r*2.6,r*2.38);c.restore()}
function hud(){const w=Math.min(W-24,330),x=(W-w)/2,y=10;c.fillStyle=K;c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.roundRect(x,y,w,54,12);c.fill();c.stroke();c.font='800 14px Unbounded,Inter,sans-serif';c.fillStyle='#fff';c.textAlign='left';c.fillText('YOU',x+14,y+23);c.textAlign='right';c.fillText('ROHIT',x+w-14,y+23);c.textAlign='center';c.font='800 22px Unbounded,Inter,sans-serif';c.fillStyle='#ffcf1c';c.fillText(`${sc(g.me)} - ${sc(g.ro)}`,W/2,y+33);
 const dot=(a,s,dir)=>{const n=Math.max(5,g.me.length),fr=Math.max(0,n-5);for(let i=0;i<5;i++){const v=a[i+fr];c.fillStyle=v===undefined?'#3a4070':v?'#8ff0c4':'#ff6b5e';c.beginPath();c.arc(s+dir*i*15,y+39,5,0,7);c.fill()}};dot(g.me,x+19,1);dot(g.ro,x+w-79,1)}
function big(t){const k=Math.min(1,g.t*5),s=Math.min(W*.115,70)*(1.6-.6*k);c.save();c.translate(W/2,H*(isBack()||g.ph==='idle'?.52:.8));c.rotate(-.05);c.font=`800 ${s}px Unbounded,Inter,sans-serif`;c.textAlign='center';c.lineWidth=12;c.lineJoin='round';c.strokeStyle=K;c.strokeText(t,0,0);c.fillStyle='#ffcf1c';c.fillText(t,0,0);c.restore()}
/* the keeper: his gloves lead the dive, so a save lands in them. Art faces right; left dives are mirrored */
function keeper(q){const act=g.ph==='fly'||g.ph==='show'||g.ph==='var',side=g.kt-.5,dir=side<0?-1:1,far=Math.abs(side)>.1,d=act?Math.min(1,Math.abs(g.k-.5)/Math.max(.02,Math.abs(side))):0,k=Math.min(q.h*.84/441,q.w*.5/678),gy=q.y+q.h,kx=q.x+g.k*q.w,beat=g.ph==='show'&&g.gl0&&g.t>.4;
 const put=(im,x,y,ax,ay,s,rot,m)=>{if(!im.naturalWidth)return;const w=im.naturalWidth*k*s,h=im.naturalHeight*k*s;c.save();c.translate(x,y);c.scale(m,1);c.rotate(rot);c.drawImage(im,-w*ax,-h*ay,w,h);c.restore()},shade=(x,w)=>{c.fillStyle='#0004';c.beginPath();c.ellipse(x,gy+2,w,q.h*.03,0,0,7);c.fill()};
 const bx=far?kx-dir*300*k*d:kx;
 if(beat){const u=calm?1:Math.min(1,(g.t-.4)*6),x=Math.max(q.x+150*k,Math.min(q.x+q.w-150*k,bx));shade(x,150*k);put(GK.b,x,gy+5-(1-u)*q.h*.15,.5,1,.86,calm?0:Math.sin(T*3)*.025,1);return}
 if(act&&far&&d>.12){const sv=g.sv&&g.ph==='show'?Math.min(1,g.t*9):0,im=g.hi?GK.h:GK.l,low=gy-272*k*.2+4,y0=g.hi?q.y+q.h*.24:low,x=kx+(1-d)*dir*300*k+(g.sv?(g.e.x-kx)*sv:0),y=Math.min(g.hi?gy-528*k*.55:low,y0+(g.sv?(g.e.y-y0)*sv:0))+(1-d)*q.h*.2;shade(bx,200*k);put(im,x,y,.89,g.hi?.17:.8,1,-(1-d)*.55,dir);return}
 if(g.sv&&g.ph==='show'){g.b.x+=(kx-g.b.x)*.2;g.b.y+=(gy-441*k*.6-g.b.y)*.2}
 const hop=act?(g.hi&&g.ph==='fly'?Math.sin(Math.min(1,g.t/.52)*Math.PI)*q.h*.16:0):calm?0:Math.abs(Math.sin(T*4.4))*q.h*.03;shade(kx,170*k*(1-hop/q.h));put(GK.r,kx,gy+5-hop,.5,1,1,0,1)}
function front(){const q=gb(),sky=c.createLinearGradient(0,0,0,H*.3);sky.addColorStop(0,'#0a0e33');sky.addColorStop(1,'#2a2f7d');c.fillStyle=sky;c.fillRect(0,0,W,H);stand(home,H*.5,.54,.3);boards(H*.5,H*.075);grass(H*.575);
 c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.moveTo(0,q.y+q.h);c.lineTo(W,q.y+q.h);c.stroke();c.beginPath();c.moveTo(W*.02,H);c.lineTo(q.x-W*.05,q.y+q.h);c.moveTo(W*.98,H);c.lineTo(q.x+q.w+W*.05,q.y+q.h);c.stroke();
 c.fillStyle='#0a0e3340';c.fillRect(q.x,q.y,q.w,q.h);net(q,g.net);c.strokeStyle='#fff';c.lineWidth=9;c.lineJoin='round';c.beginPath();c.moveTo(q.x,q.y+q.h);c.lineTo(q.x,q.y);c.lineTo(q.x+q.w,q.y);c.lineTo(q.x+q.w,q.y+q.h);c.stroke();
 const beh=g.net&&g.ph!=='aim';if(beh)bal(g.b);keeper(q);
 if(g.drawn&&g.ph==='aim'){c.strokeStyle='#ffcf1c';c.lineWidth=5;c.lineCap='round';c.setLineDash([2,11]);c.beginPath();g.drawn.forEach(p=>c.lineTo(p.x,p.y));c.stroke();c.setLineDash([])}
 c.fillStyle='#fff';c.beginPath();c.ellipse(W/2,H*.915,9,3,0,0,7);c.fill();if(!beh)bal(g.b||{...spotB(),s:1,r:0})}
function back(){const hz=H*.42;const sky=c.createLinearGradient(0,0,0,H*.2);sky.addColorStop(0,'#0a0e33');sky.addColorStop(1,'#2a2f7d');c.fillStyle=sky;c.fillRect(0,0,W,H);stand(away,hz-H*.05,.42,0);boards(hz-H*.055,H*.055);grass(hz);c.strokeStyle='#ffffffcc';c.lineWidth=3;c.beginPath();c.ellipse(W/2,hz+H*.045,W*.13,H*.03,0,0,7);c.stroke();c.beginPath();c.moveTo(W*.3,hz+H*.17);c.lineTo(W*.7,hz+H*.17);c.lineTo(W*.86,H);c.moveTo(W*.3,hz+H*.17);c.lineTo(W*.14,H);c.stroke();
 /* rohit: cutout head on a cartoon body */
 const run=g.ph==='ready'?Math.min(1,Math.max(0,(g.t-.7)/.6)):1,rx=W/2-W*.1*(1-run)-H*.045,ry=hz+H*.055-(run<1&&g.t>.7?Math.abs(Math.sin(g.t*16))*6:0),u=H*.2;c.save();c.translate(rx,ry);const sw=run<1&&g.t>.7?Math.sin(g.t*16)*.13:run===1?.12:.02,leg=(col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(-u*.085,-u*.3);c.lineTo(-u*(.09+sw),-u*.02);c.moveTo(u*.085,-u*.3);c.lineTo(u*(.09+sw),-u*.02);c.stroke()};leg(K,u*.125);leg('#dca273',u*.085);c.fillStyle='#fff';c.strokeStyle=K;c.lineWidth=2;for(const x of[-u*(.09+sw)-u*.02,u*(.09+sw)+u*.02]){c.beginPath();c.ellipse(x,0,u*.085,u*.045,0,0,7);c.fill();c.stroke()}
 if(kit.naturalWidth){const kw=u*.5,kh=kw*kit.naturalHeight/kit.naturalWidth;c.drawImage(kit,-kw/2,-u*.87,kw,kh)}c.fillStyle='#1457c9';c.font=`800 ${u*.15}px Unbounded,Inter,sans-serif`;c.textAlign='center';c.fillText('10',0,-u*.53);if(head.naturalWidth)c.drawImage(head,-u*.15,-u*1.14,u*.3,u*.355);c.restore();
 const G2=g.gl,s=Math.max(40,W*.075),gw=s*2.7,gloves=()=>{if(glv2.naturalWidth)c.drawImage(glv2,G2.x-gw/2,G2.y-gw*.4,gw,gw*glv2.naturalHeight/glv2.naturalWidth)};
 const kept=g.ph==='show'&&g.ro[g.ro.length-1]===false&&!g.sky;if(!kept){bal(g.b);gloves()}else{gloves();bal(g.b)}
 c.strokeStyle='#fff';c.lineWidth=16;c.beginPath();c.moveTo(4,H);c.lineTo(4,H*.17);c.lineTo(W-4,H*.17);c.lineTo(W-4,H);c.stroke()}
const isBack=()=>g.ph==='ready'||g.ph==='come'||g.ph==='show'&&g.me.length===g.ro.length;
function draw(){c.setTransform(D,0,0,D,0,0);const bk=isBack();bk?back():front();hud();if(g.ph==='show'||g.ph==='idle'&&g.flash)big(g.flash);
 if(g.ph==='var'){c.fillStyle='#0e1026e0';c.fillRect(0,H*.2,W,H*.5);c.textAlign='center';c.fillStyle='#fff';c.font=`800 ${Math.min(44,W*.08)}px Unbounded,Inter,sans-serif`;c.fillText('VAR CHECK',W/2,H*.38);c.font=`600 ${Math.min(20,W*.042)}px Inter,sans-serif`;c.fillStyle='#ffcf1c';c.fillText(g.t<1.1?'Possible offside. From a penalty.':g.t<2?'Asking a rickshaw driver for his view…':'He says GOAL.',W/2,H*.5)}}
function step(t){rf=0;const dt=Math.min(.04,(t-pt)/1000||.016);pt=t;T+=dt;ex+=((g.on?.45:.15)-ex)*dt*.8;g.t+=dt;if(g.net)g.net.t+=dt;
 if(g.ph==='aim'||g.ph==='idle')g.k=.5+(calm?0:Math.sin(T*2.2)*.12);
 if(g.ph==='fly'){const k=Math.min(1,g.t/.52),p=g.path,f=k*(p.length-1),i=Math.min(p.length-2,f|0),u=f-i;g.b={x:p[i].x+(p[i+1].x-p[i].x)*u,y:p[i].y+(p[i+1].y-p[i].y)*u,s:1-.5*k,r:k*14,sh:spotB().y+(gb().y+gb().h-spotB().y)*k};if(k>.18)g.k+=(g.kt-g.k)*Math.min(1,dt*11);if(k===1)landed()}
 if(g.ph==='var'&&g.t>2.9)res(true,false);
 if(g.ph==='ready'){glv(dt);if(g.t>1.35)rohit()}
 if(g.ph==='come'){glv(dt);const k=Math.min(1,g.t/g.dur),e=k**1.5,x0=W/2,y0=H*.47;g.b={x:x0+(g.tx-x0)*e+Math.sin(k*Math.PI)*g.sw*.6,y:y0+(g.ty2-y0)*e-Math.sin(k*Math.PI)*H*.07,s:.32+1.5*e,r:k*12,sh:H*.5+H*.42*e};if(k===1)arrived()}
 if(g.ph==='show'&&g.t>1.75&&g.on){g.flash='';turn()}
 draw();if(seen&&!document.hidden&&(g.on||!calm))rf=requestAnimationFrame(step)}
const glv=dt=>{const f=Math.min(1,dt*15);g.gl.x+=(mx-g.gl.x)*f;g.gl.y+=(my-g.gl.y)*f};
const kick=()=>{if(!rf&&g){pt=performance.now();rf=requestAnimationFrame(step)}};

/* ---------- input ---------- */
const pos=e=>{const b=cv.getBoundingClientRect();return{x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height}};let dr=null;
cv.addEventListener('pointerdown',e=>{if(!g.on)return;const p=pos(e);mx=p.x;my=p.y;if(g.ph==='aim'){cv.setPointerCapture(e.pointerId);dr=[p]}});
cv.addEventListener('pointermove',e=>{const p=pos(e);mx=p.x;my=Math.max(H*.2,Math.min(H*.92,p.y));if(dr&&g.ph==='aim'){const l=dr[dr.length-1];if(Math.hypot(p.x-l.x,p.y-l.y)>5)dr.push(p);g.drawn=[spotB(),...dr.slice(dr[0].y>H*.72?1:0)]}});
const line=(a,b)=>Array.from({length:12},(_,i)=>({x:a.x+(b.x-a.x)*i/11,y:a.y+(b.y-a.y)*i/11}));
cv.addEventListener('pointerup',e=>{if(!dr)return;const d=dr,p=pos(e),s=spotB();dr=null;g.drawn=null;if(g.ph!=='aim')return;if(p.y>H*.72)return talk('Finish the line inside the goal.');if(d.length<6)return shoot(line(s,p));
 /* resample the drawn line evenly, starting at the ball */
 const raw=[s,...d.filter(q=>q.y<s.y-6),p],cum=[0];for(let i=1;i<raw.length;i++)cum.push(cum[i-1]+Math.hypot(raw[i].x-raw[i-1].x,raw[i].y-raw[i-1].y));const tot=cum[cum.length-1],N=26,r=[];let j=0;for(let i=0;i<N;i++){const w=tot*i/(N-1);while(j<raw.length-2&&cum[j+1]<w)j++;const u=(w-cum[j])/Math.max(1e-6,cum[j+1]-cum[j]);r.push({x:raw[j].x+(raw[j+1].x-raw[j].x)*u,y:raw[j].y+(raw[j+1].y-raw[j].y)*u})}shoot(r)});
cv.addEventListener('pointercancel',()=>{dr=null;if(g)g.drawn=null});
/* keyboard: 1-6 pick a corner to shoot at, arrows move the gloves */
cv.addEventListener('keydown',e=>{if(!g.on)return;const n=+e.key;if(g.ph==='aim'&&n>=1&&n<=6){const q=gb();shoot(line(spotB(),{x:q.x+q.w*[.1,.5,.9][(n-1)%3],y:q.y+q.h*(n<4?.22:.8)}))}else if(/^Arrow/.test(e.key)&&(g.ph==='ready'||g.ph==='come')){e.preventDefault();e.stopPropagation();mx=Math.max(0,Math.min(W,mx+({ArrowLeft:-1,ArrowRight:1}[e.key]||0)*W*.14));my=Math.max(H*.25,Math.min(H*.85,my+({ArrowUp:-1,ArrowDown:1}[e.key]||0)*H*.14))}});
go.addEventListener('click',()=>{start();cv.focus({preventScroll:true})});out.addEventListener('click',()=>{g=fresh();g.b={...spotB(),s:1,r:0};stop('Left at half time. The fans understand. Mostly.');draw();kick()});
new ResizeObserver(()=>{fit();if(!g)g=fresh();if(!g.on)g.b={...spotB(),s:1,r:0};draw()}).observe(cv);
new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(!seen&&g?.on){g=fresh();g.b={...spotB(),s:1,r:0};stop('Match abandoned. Traffic.')}window.Snd?.crowd(seen?.045:0);if(seen)kick()}).observe(cv);
RD.match=()=>g;
}
