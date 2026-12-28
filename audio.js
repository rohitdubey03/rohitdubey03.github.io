/* Original soundtrack, synthesised live, plus four recorded effects in sfx/.
   Snd.start() from a click, Snd.mood(id) per stop, Snd.fx(name) for effects. */
window.Snd=(()=>{
const BPM=108,S16=60/BPM/4,SWING=.018;
const hz=m=>440*2**((m-69)/12);
/* chords as midi notes, one per bar, 8-bar loops */
const SUN=[[53,57,60,64],[55,59,62,65],[52,55,59,62],[57,60,64,67],[50,53,57,60],[55,59,62,65],[48,52,55,59],[48,52,55,57]];
const SLY=[[57,60,64,67],[57,60,64,67],[53,57,60,64],[52,56,59,62],[57,60,64,67],[50,53,57,60],[52,56,59,62],[52,56,59,62]];
/* melodies: per bar, [step, midi, length in steps] */
const TUNE=[[[0,76,3],[3,79,3],[6,81,4],[12,79,2],[14,76,2]],[[0,74,6],[8,71,2],[10,74,2],[12,76,4]],[[0,74,3],[3,71,3],[6,67,6]],[[4,69,2],[6,72,2],[8,76,4],[12,74,4]],[[0,77,3],[3,76,3],[6,74,4],[12,72,2],[14,74,2]],[[0,76,3],[3,74,3],[6,71,6],[14,74,2]],[[0,72,8],[10,67,2],[12,69,2],[14,71,2]],[[0,72,4],[6,76,2],[8,79,6]]];
const SNEAK=[[[0,69,1],[3,72,1],[6,71,1],[8,69,2]],[[2,64,1],[4,67,1],[6,69,2]],[[0,72,1],[3,71,1],[6,69,1],[8,65,2]],[[4,68,1],[6,71,1],[8,74,3]],[[0,76,1],[3,74,1],[6,72,1],[8,69,2]],[[2,65,1],[4,69,1],[6,74,2]],[[0,71,1],[2,68,1],[4,71,1],[6,74,1],[8,76,4]],[]];
/* layers: drums k(ick) s(nare) h(at), c(hords), b(ass), l(ead); cut = brightness */
const MOOD={
 home:{ch:SUN,tn:TUNE,k:1,s:1,h:1,c:1,b:1,l:'marimba',cut:5200},
 uber:{ch:SLY,tn:SNEAK,k:.7,s:0,h:.7,c:.35,b:1.1,l:'pluck',cut:2200},
 amazon:{ch:SUN,tn:TUNE,k:1,s:1,h:1,c:1,b:1,l:'bell',cut:6500},
 linkby:{ch:SUN,tn:TUNE,k:1,s:1,h:1.2,c:.8,b:1.1,l:'pluck',cut:5000,up:2},
 traffic:{ch:SLY,tn:TUNE,k:1.2,s:1.1,h:1.4,c:.7,b:1.2,l:'brass',cut:6000,stomp:1,up:0},
 lab:{ch:SUN,tn:TUNE,k:1,s:1,h:1,c:.4,b:1,l:'chip',cut:7000},
 football:{ch:SUN,tn:TUNE,k:1.2,s:1,h:.4,c:.8,b:1,l:'brass',cut:4200,stomp:1},
 ooo:{ch:SUN,tn:TUNE,k:.5,s:0,h:.5,c:1.1,b:.8,l:'marimba',cut:2600},
 query:{ch:SLY,tn:SNEAK,k:.6,s:.5,h:.5,c:.9,b:.9,l:'chip',cut:1500},
 contact:{ch:SUN,tn:TUNE,k:1.1,s:1.1,h:1.1,c:1,b:1,l:'bell',cut:7000},
 bts:{ch:SUN,tn:TUNE,k:0,s:0,h:.3,c:1,b:.6,l:'marimba',cut:1800}};

function rig(ctx,vol){
 const lim=ctx.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=6;
 const out=ctx.createGain();out.gain.value=vol;lim.connect(out).connect(ctx.destination);
 const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;
 const mus=ctx.createGain();mus.gain.value=.62;mus.connect(lp).connect(lim);
 const fx=ctx.createGain();fx.gain.value=1.15;fx.connect(lim);
 const n=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 /* small echo for the lead */
 const dl=ctx.createDelay(1);dl.delayTime.value=S16*3;const fb=ctx.createGain();fb.gain.value=.28;const wet=ctx.createGain();wet.gain.value=.3;dl.connect(fb).connect(dl);dl.connect(wet).connect(mus);
 return{ctx,out,lp,mus,fx,noise:n,echo:dl}}

function tone(r,dst,type,f,t,len,g,o={}){const c=r.ctx,os=c.createOscillator(),a=c.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+(o.tt||len));if(o.vib){const v=c.createOscillator(),vg=c.createGain();v.frequency.value=o.vib;vg.gain.value=o.dep||30;v.connect(vg).connect(os.frequency);v.start(t);v.stop(t+len)}
 a.gain.setValueAtTime(0.0001,t);a.gain.linearRampToValueAtTime(g,t+(o.at||.006));a.gain.exponentialRampToValueAtTime(.0008,t+len);
 let last=os;if(o.lp){const l=c.createBiquadFilter();l.type='lowpass';l.frequency.value=o.lp;last.connect(l);last=l}
 last.connect(a);a.connect(dst);if(o.echo)a.connect(r.echo);os.start(t);os.stop(t+len+.03)}
function hiss(r,dst,t,len,g,type,f,q=.8){const c=r.ctx,s=c.createBufferSource(),l=c.createBiquadFilter(),a=c.createGain();s.buffer=r.noise;s.loop=true;l.type=type;l.frequency.value=f;l.Q.value=q;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(l).connect(a).connect(dst);s.start(t,Math.random()*.5);s.stop(t+len+.02)}

const LEAD={
 marimba(r,f,t,l){tone(r,r.mus,'sine',f,t,.5,.2,{echo:1});tone(r,r.mus,'sine',f*4,t,.08,.06)},
 bell(r,f,t,l){tone(r,r.mus,'sine',f,t,.9,.15,{echo:1});tone(r,r.mus,'sine',f*2.76,t,.3,.04)},
 pluck(r,f,t,l){tone(r,r.mus,'sawtooth',f,t,.28,.12,{lp:2600,echo:1})},
 chip(r,f,t,l){tone(r,r.mus,'square',f,t,.08+l*S16*.8,.055,{echo:1})},
 brass(r,f,t,l){const d=.12+l*S16;tone(r,r.mus,'sawtooth',f/2,t,d,.12,{lp:1900,at:.03});tone(r,r.mus,'sawtooth',f/2*1.006,t,d,.1,{lp:1900,at:.03})}};

/* schedule one 16th note */
function step(r,m,n,t0){const bar=(n>>4)%8,s=n%16,t=t0+(s%2?SWING:0),up=m.up||0,ch=m.ch[bar];
 if(s===0)r.lp.frequency.setTargetAtTime(m.cut,t,.25);
 if(m.k&&(s===0||s===7||s===10&&bar%2||s===8&&m.stomp)){tone(r,r.mus,'sine',150,t,.26,.62*m.k,{to:44,tt:.12,at:.002})}
 if(m.s&&(s===4||s===12)){hiss(r,r.mus,t,.15,.24*m.s,'bandpass',1900);tone(r,r.mus,'triangle',210,t,.09,.12*m.s)}
 if(m.stomp&&(s===4||s===12||s===14&&bar%4===3))for(let i=0;i<3;i++)hiss(r,r.mus,t+i*.011,.07,.2,'bandpass',1300);
 if(m.h&&s%2===0)hiss(r,r.mus,t,s%4===2?.09:.035,(s%4===2?.09:.05)*m.h,'highpass',7800);
 if(m.b){const root=ch[0]-12+up,B={0:0,3:0,6:7,8:0,11:12,14:7};if(s in B)tone(r,r.mus,'triangle',hz(root+B[s]-(root>45?12:0)),t,.24,.42*m.b,{lp:900})}
 if(m.c&&(s===2||s===6||s===13))ch.forEach((x,i)=>{tone(r,r.mus,'triangle',hz(x+12+up),t+i*.004,s===6?.5:.2,.055*m.c);});
 if(n%256>=64||m.tn===SNEAK)(m.tn[bar]||[]).forEach(([p,x,l])=>{if(p===s)LEAD[m.l](r,hz(x+up),t,l)});}

/* recorded effects; until they load, or if they fail, the synth version plays */
const BUF={},FILES={horn:'sfx/horn.mp3',ding:'sfx/ding.mp3',crickets:'sfx/crickets.mp3',money:'sfx/money.mp3',moo:'sfx/moo.mp3'};
const load=c=>Object.entries(FILES).forEach(async([k,u])=>{try{const r=await fetch(u);if(r.ok)BUF[k]=await c.decodeAudioData(await r.arrayBuffer())}catch{}});
const live={};
function rec(r,k,t,g){if(!BUF[k])return false;const s=r.ctx.createBufferSource(),a=r.ctx.createGain();s.buffer=BUF[k];a.gain.value=g;s.connect(a).connect(r.fx);if(k!=='horn'&&live[k])try{live[k].stop()}catch{}live[k]=s;s.start(t);return true}
/* effects */
const FX={
 /* horns: every vehicle has its own */
 honk(r,t){if(rec(r,'horn',t,.6))return;[0,.17].forEach((d,i)=>{const l=i?.26:.11;tone(r,r.fx,'sawtooth',415,t+d,l,.17,{lp:2100});tone(r,r.fx,'square',523,t+d,l,.07,{lp:2600})})},
 truck(r,t){[196,247,294].forEach(f=>tone(r,r.fx,'sawtooth',f,t,.75,.1,{lp:1500,at:.03}))},
 musical(r,t){[523,659,784,659,523,784,1047,784,1047].forEach((f,i)=>{tone(r,r.fx,'square',f,t+i*.095,.1,.055,{lp:3200});tone(r,r.fx,'sawtooth',f*1.007,t+i*.095,.1,.05,{lp:3200})})},
 bus(r,t){[165,208].forEach(f=>tone(r,r.fx,'sawtooth',f,t,.5,.15,{lp:1100,at:.02}))},
 car(r,t){[440,554].forEach(f=>tone(r,r.fx,'sawtooth',f,t,.22,.08,{lp:2000}))},
 scoot(r,t){[0,.12,.24].forEach(d=>tone(r,r.fx,'square',700,t+d,.07,.07,{lp:3000}))},
 bell(r,t){[0,.11,.3,.41].forEach(d=>{tone(r,r.fx,'sine',2350,t+d,.35,.09);tone(r,r.fx,'sine',3520,t+d,.2,.04)})},
 moo(r,t){if(rec(r,'moo',t,.4))return;tone(r,r.fx,'sawtooth',118,t,1.15,.3,{to:92,lp:520,at:.18,vib:5,dep:3});tone(r,r.fx,'triangle',236,t,1.05,.14,{to:180,lp:700,at:.2})},
 screech(r,t){tone(r,r.fx,'sawtooth',1750,t,.42,.07,{to:1150,lp:3500,vib:38,dep:120});hiss(r,r.fx,t,.4,.12,'bandpass',2600,3)},
 crash(r,t){hiss(r,r.fx,t,.35,.4,'lowpass',1800);tone(r,r.fx,'square',140,t,.2,.2,{to:50,lp:900});hiss(r,r.fx,t+.06,.3,.12,'highpass',4200)},
 whistle(r,t){[[0,.16],[.22,.55]].forEach(([d,l])=>tone(r,r.fx,'sine',2750,t+d,l,.13,{vib:34,dep:190,at:.01}))},
 ref(r,t){tone(r,r.fx,'sine',2900,t,.4,.13,{vib:38,dep:200,at:.01})},
 shutter(r,t){hiss(r,r.fx,t,.03,.3,'highpass',3000);hiss(r,r.fx,t+.09,.05,.22,'highpass',2000)},
 ooh(r,t){for(const f of[620,900])hiss(r,r.fx,t,1,.2,'bandpass',f,1.6)},
 roar(r,t){FX.cheer(r,t);FX.cheer(r,t+.25);[0,.3,.6,.75,.9].forEach(d=>{for(let i=0;i<3;i++)hiss(r,r.fx,t+.5+d+i*.012,.07,.2,'bandpass',1300)})},
 jam(r,t){['car','truck','scoot','bus','honk','musical','car','scoot','truck','honk'].forEach((k,i)=>FX[k](r,t+i*.21+Math.random()*.12))},
 pop(r,t){tone(r,r.fx,'sine',300,t,.09,.3,{to:900})},
 thud(r,t){tone(r,r.fx,'sine',130,t,.22,.6,{to:40});hiss(r,r.fx,t,.08,.25,'lowpass',700)},
 coin(r,t,i=0){const f=hz([72,74,76,79,81,84,86,88][i%8]);tone(r,r.fx,'square',f,t,.07,.05);tone(r,r.fx,'square',f*1.5,t+.06,.2,.05)},
 good(r,t){if(rec(r,'ding',t,.4))return;tone(r,r.fx,'triangle',hz(76),t,.1,.25);tone(r,r.fx,'triangle',hz(83),t+.07,.2,.25)},
 bad(r,t){tone(r,r.fx,'sawtooth',180,t,.25,.16,{to:90,lp:900})},
 kick(r,t){tone(r,r.fx,'sine',200,t,.13,.6,{to:55});hiss(r,r.fx,t,.04,.3,'lowpass',2500)},
 cheer(r,t){const c=r.ctx,s=c.createBufferSource(),l=c.createBiquadFilter(),a=c.createGain();s.buffer=r.noise;s.loop=true;l.type='bandpass';l.frequency.value=1000;l.Q.value=.6;a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(.32,t+.2);a.gain.exponentialRampToValueAtTime(.001,t+1.8);s.connect(l).connect(a).connect(r.fx);s.start(t);s.stop(t+1.9)},
 /* the music ducks so the silence is properly awkward */
 crickets(r,t){if(!rec(r,'crickets',t,.75))return FX.bad(r,t);const g=r.mus.gain;g.cancelScheduledValues(t);g.setTargetAtTime(.04,t,.08);g.setTargetAtTime(.62,t+3.1,.35)},
 cash(r,t){if(rec(r,'money',t,.6))return;hiss(r,r.fx,t,.06,.2,'highpass',4000);[88,93,100].forEach((m,i)=>tone(r,r.fx,'sine',hz(m),t+.07+i*.03,.6,.12))},
 swish(r,t){hiss(r,r.fx,t,.18,.16,'bandpass',2600,1.2)},
 tick(r,t){hiss(r,r.fx,t,.02,.12,'highpass',3000)},
 psst(r,t){hiss(r,r.fx,t,.35,.22,'highpass',4500)},
 ahem(r,t){tone(r,r.fx,'sawtooth',150,t,.16,.25,{to:105,lp:700});tone(r,r.fx,'sawtooth',140,t+.22,.22,.25,{to:185,lp:800})},
 tada(r,t){[67,72,76,79].forEach((m,i)=>tone(r,r.fx,'sawtooth',hz(m),t+(i<1?0:.13),i<1?.12:.7,.09,{lp:3000}))},
 hunch(r,t){tone(r,r.fx,'sine',420,t,.7,.22,{to:640,tt:.3});tone(r,r.fx,'sine',428,t,.7,.12,{to:560,tt:.6})},
 print(r,t){for(let i=0;i<14;i++)hiss(r,r.fx,t+i*.055,.035,.1,'bandpass',2200+(i%3)*500,2)}};

/* stadium crowd bed */
function beds(r){const c=r.ctx;
 const n=c.createBufferSource(),b=c.createBiquadFilter(),cg=c.createGain();n.buffer=r.noise;n.loop=true;b.type='bandpass';b.frequency.value=720;b.Q.value=.7;cg.gain.value=0;n.connect(b).connect(cg).connect(r.fx);n.start();r.crowd=cg}
let R=null,on=false,mood='home',next=0,n=0,tm=0,beat=null;
function pump(){if(!R||!on)return;const c=R.ctx;if(next<c.currentTime-.3)next=c.currentTime+.05;
 while(next<c.currentTime+.18){step(R,MOOD[mood],n,next);if(n%4===0&&beat){const d=(next-c.currentTime)*1000,b=n>>2;setTimeout(()=>on&&beat(b),Math.max(0,d))}n++;next+=S16}}
async function start(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;if(!R){R=rig(new A(),.75);beds(R);load(R.ctx)}on=true;try{await R.ctx.resume()}catch{}
 if(R.ctx.state!=='running')return false;if(!tm){next=R.ctx.currentTime+.06;tm=setInterval(pump,40)}R.out.gain.setTargetAtTime(1,R.ctx.currentTime,.05);return true}
function stop(){on=false;clearInterval(tm);tm=0;if(R){R.out.gain.setTargetAtTime(0,R.ctx.currentTime,.04);setTimeout(()=>{if(!on)R.ctx.suspend()},250)}}
document.addEventListener('visibilitychange',()=>{if(!R||!on)return;document.hidden?R.ctx.suspend():R.ctx.resume()});
return{start,stop,get on(){return on&&!!R&&R.ctx.state==='running'},mood(m){if(MOOD[m])mood=m},fx(k,a){if(R&&on&&R.ctx.state==='running'&&FX[k])FX[k](R,R.ctx.currentTime+.005,a)},onBeat(f){beat=f},
 crowd(g){if(R)R.crowd.gain.setTargetAtTime(g,R.ctx.currentTime,.4)},
 async renderFx(k){const c=new OfflineAudioContext(1,44100*3,44100),r=rig(c,1);FX[k](r,.02,0);return(await c.startRendering()).getChannelData(0)},
 /* offline render, used only for testing */
 async render(m,bars=8){const c=new OfflineAudioContext(1,Math.ceil(44100*bars*16*S16),44100),r=rig(c,.75);for(let i=0;i<bars*16;i++)step(r,MOOD[m],i+64,.05+i*S16);return(await c.startRendering()).getChannelData(0)},loaded:()=>Object.keys(BUF),moods:Object.keys(MOOD),effects:Object.keys(FX)}
})();
