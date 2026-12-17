'use strict';
window.__NEON_BOOTED=true;
const ICONS={
pistol:'<path d="M3 9h13v4h-6l-2 4H5l2-4H3z"/><path d="M16 9h5"/>',
shotgun:'<path d="M3 9h15v6H3z"/><path d="M8 15v4M13 9V6"/>',
garlic:'<path d="M12 4c4 3 6 6 6 9a6 6 0 0 1-12 0c0-3 2-6 6-9z"/>',
bolt:'<path d="M13 2 5 13h5l-2 9 8-11h-5z"/>',
rocket:'<path d="M12 2c3 3 4 7 4 10l3 4-4-1-3 3-3-3-4 1 3-4c0-3 1-7 4-10z"/>',
laser:'<circle cx="4" cy="12" r="2"/><path d="M6 12h10M16 8l5 4-5 4"/>',
minigun:'<circle cx="8" cy="12" r="4"/><path d="M12 10h9M12 12h9M12 14h9"/>',
poison:'<circle cx="12" cy="9" r="4"/><path d="M8 13c-2 2-2 5 0 6M16 13c2 2 2 5 0 6M12 13v7"/>',
chain:'<path d="M9 3 5 10h4l-2 7M15 7l-4 7h4l-2 7"/>',
nuke:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 10V5M10.3 13l-4.3 2.5M13.7 13l4.3 2.5"/>',
shuriken:'<path d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z"/>',
shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
bomb:'<circle cx="10" cy="14" r="6"/><path d="M14 9l3-3M17 6h3M17 6V3"/>',
teleport:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="4 3"/>',
freeze:'<path d="M12 2v20M4 6l16 12M20 6L4 18"/>',
burn:'<path d="M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-5 4-7 0 2 1 3 2 3z"/>',
knock:'<path d="M3 8h10a3 3 0 1 0-3-3M3 12h14a3 3 0 1 1-3 3M3 16h8"/>',
vamp:'<path d="M5 4h14v6l-4 8-3-5-3 5-4-8z"/>',
thorns:'<path d="M4 20 8 8l3 6 3-8 3 6 3-4"/>',
precision:'<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="9" ry="4"/>',
magnet:'<path d="M6 4v8a6 6 0 0 0 12 0V4"/><path d="M6 4h4v5H6zM14 4h4v5h-4z"/>',
adren:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/>',
echo:'<path d="M8 5v14M12 8v8M16 5v14M20 8v8"/>',
chip:'<rect x="7" y="7" width="10" height="10"/><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/>',
battery:'<rect x="4" y="8" width="14" height="8"/><path d="M18 10h2v4h-2M7 10v4M11 10v4"/>',
dna:'<path d="M8 3c8 4 8 14 0 18M16 3c-8 4-8 14 0 18M9 8h6M9 16h6"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
chart:'<path d="M4 20V10M9 20V4M14 20v-8M19 20V7"/>',
drop:'<path d="M12 3c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12z"/>',
clover:'<circle cx="9" cy="9" r="3"/><circle cx="15" cy="9" r="3"/><circle cx="9" cy="15" r="3"/><circle cx="15" cy="15" r="3"/>',
gift:'<rect x="4" y="10" width="16" height="10"/><path d="M4 10h16M12 10v10"/>',
skull:'<path d="M12 3a7 7 0 0 1 7 7v4l-2 2v3H7v-3l-2-2v-4a7 7 0 0 1 7-7z"/><circle cx="9.5" cy="11" r="1.5"/><circle cx="14.5" cy="11" r="1.5"/>',
clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 3"/>',
medal:'<circle cx="12" cy="14" r="5"/><path d="M9 9 6 3M15 9l3-6"/>',
crown:'<path d="M4 18h16M4 18l-1-9 5 4 4-7 4 7 5-4-1 9z"/>',
star:'<path d="M12 3l2.5 6 6.5.5-5 4.5 1.5 6.5-5.5-3.5-5.5 3.5 1.5-6.5-5-4.5 6.5-.5z"/>',
demon:'<path d="M12 5a6 6 0 0 1 6 6v3l-2 2v3H8v-3l-2-2v-3a6 6 0 0 1 6-6z"/><path d="M6 7 3 3M18 7l3-4"/>',
swords:'<path d="M4 4l12 12M20 4 8 16M4 20l4-4M20 20l-4-4"/>',
terminal:'<rect x="3" y="5" width="18" height="12"/><path d="M7 9l3 3-3 3M12 15h5"/>',
brain:'<path d="M12 4c-4 0-6 3-6 6s2 8 6 8 6-5 6-8-2-6-6-6z"/><path d="M12 4v14"/>',
lock:'<rect x="6" y="11" width="12" height="9"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',
coin:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9 10h6M9 14h6"/>',
trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M12 13v4M9 20h6"/>',
moon:'<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>',
wind:'<path d="M3 8h10a3 3 0 1 0-3-3M3 12h14a3 3 0 1 1-3 3M3 16h8"/>',
bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 3H4z"/>',
check:'<path d="M4 12l5 5L20 6"/>',
cross:'<path d="M6 6l12 12M18 6 6 18"/>',
heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/>',
diamond:'<path d="M12 3l7 9-7 9-7-9z"/>',
swordup:'<path d="M12 3l4 6h-3v8h-2V9H8z"/><path d="M9 21h6"/>',
titan:'<path d="M12 5a6 6 0 0 1 6 6v3l-2 2v3H8v-3l-2-2v-3a6 6 0 0 1 6-6z"/><path d="M6 7 3 3M18 7l3-4"/>',
twins:'<circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/>',
colossus:'<rect x="6" y="4" width="12" height="16"/><path d="M9 14h6"/>',
architect:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5 5l14 14M19 5 5 19"/>',
sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/>',
mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9l6 6M22 9l-6 6"/>'
};
const E={};function $(id){return E[id]||(E[id]=document.getElementById(id));}
function icon(k,s,c){return `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c||'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]||ICONS.diamond}</svg>`;}
function txt(id,v){const e=$(id);if(e&&e.__v!==v){e.__v=v;e.textContent=v;}}
function wid(id,v){const e=$(id);if(e&&e.__w!==v){e.__w=v;e.style.width=v;}}
function rgba(hex,a){let h=hex.slice(1);if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];const n=parseInt(h,16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;}
const TAU=6.283185;
const glowCache=new Map();
function glowSprite(c,r){r=Math.max(8,Math.ceil(r/4)*4);const k=c+r;let q=glowCache.get(k);if(q)return q;
q=document.createElement('canvas');q.width=q.height=r*2;const g=q.getContext('2d'),gr=g.createRadialGradient(r,r,0,r,r,r);
gr.addColorStop(0,rgba(c,.5));gr.addColorStop(.45,rgba(c,.16));gr.addColorStop(1,rgba(c,0));
g.fillStyle=gr;g.fillRect(0,0,r*2,r*2);glowCache.set(k,q);return q;}
function drawGlow(x,y,r,c){const s=glowSprite(c,r);ctx.drawImage(s,x-s.width/2,y-s.height/2);}
const CELL=96;let grid=new Map();
function gkey(a,b){return (a+2048)*4096+(b+2048);}
function rebuildGrid(){grid.clear();for(const e of enemies){if(e.dead)continue;const k=gkey(e.x/CELL|0,e.y/CELL|0);let a=grid.get(k);if(!a){a=[];grid.set(k,a);}a.push(e);}}
function forNear(x,y,rad,fn){const x0=(x-rad)/CELL|0,x1=(x+rad)/CELL|0,y0=(y-rad)/CELL|0,y1=(y+rad)/CELL|0;
for(let cx=x0;cx<=x1;cx++)for(let cy=y0;cy<=y1;cy++){const a=grid.get(gkey(cx,cy));if(a)for(let i=0;i<a.length;i++)fn(a[i]);}}
function compact(arr,keep){let w=0;for(let i=0;i<arr.length;i++){const v=arr[i];if(keep(v))arr[w++]=v;}arr.length=w;}
function angLerp(a,b,k){let d=b-a;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return a+d*k;}
// ===== БАЛАНС: орб уровня = 20% опыта; враги усиливаются каждый 5-й волной =====
const LVL_ORB_FRAC=0.2;
function waveTier(w){return Math.floor(w/5);}
function tierHp(w){return Math.pow(1.5,waveTier(w));}
function tierDmg(w){return 1+waveTier(w)*.15;}
function tierXp(w){return 1+waveTier(w)*.2;}
let settings={music:true,musicVol:.6,sfxVol:.8,shake:true,particles:1},muted=false;
const isTouch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
if(isTouch)document.body.classList.add('touch');
let compactUI=false,detail=true;
function measureUI(){compactUI=innerWidth<=760||innerHeight<=520||(isTouch&&innerHeight<=640);detail=renderScale>.75&&settings.particles>.4;}
function loadSettings(){let s=null;try{const v=localStorage.getItem('neon_settings');if(v){s=JSON.parse(v);settings=Object.assign(settings,s);}}catch(e){}if(!s&&isTouch)settings.particles=.4;}
function saveSettings(){try{localStorage.setItem('neon_settings',JSON.stringify(settings));}catch(e){}}
function loadMuted(){try{muted=localStorage.getItem('neon_muted')==='1';}catch(e){}}
function updateMuteBtn(){const b=$('muteBtn');if(!b)return;b.innerHTML=icon(muted?'mute':'sound',18);b.classList.toggle('muted',muted);}
function toggleMute(){muted=!muted;try{localStorage.setItem('neon_muted',muted?'1':'0');}catch(e){}updateMuteBtn();if(!muted){initAudio();sfx('select');}}
let credits=0,marketLevels={};
const MARKET=[
{id:'dmg',icon:'battery',name:'НЕЙРО-КОНДЕНСАТОР',desc:'+5% урон за уровень',max:5,base:100,growth:1.8,apply:(p,l)=>{p.dmgMult*=1+.05*l;}},
{id:'hp',icon:'dna',name:'БИОМОНИТОР',desc:'+10 макс. HP за уровень',max:5,base:80,growth:1.8,apply:(p,l)=>{p.maxHp+=10*l;p.hp+=10*l;}},
{id:'speed',icon:'gear',name:'СЕРВОПРИВОДЫ',desc:'+3% скорость за уровень',max:5,base:90,growth:1.8,apply:(p,l)=>{p.speedMult*=1+.03*l;}},
{id:'magnet',icon:'magnet',name:'МАГНИТНЫЙ ЗАХВАТ',desc:'+10% радиус сбора',max:5,base:70,growth:1.7,apply:null},
{id:'cd',icon:'chip',name:'РЕФЛЕКС-ЧИП',desc:'-4% кулдаун способностей',max:5,base:120,growth:1.9,apply:(p,l)=>{p.abilityCdMult=Math.max(.8,p.abilityCdMult*(1-.04*l));}},
{id:'xp',icon:'chart',name:'АНАЛИТИКА',desc:'+8% опыта за уровень',max:5,base:110,growth:1.8,apply:(p,l)=>{p.xpMult*=1+.08*l;}},
{id:'crit',icon:'precision',name:'БОЕВАЯ ОПТИКА',desc:'+2% крит шанс',max:5,base:100,growth:1.8,apply:(p,l)=>{p.critChance+=.02*l;}},
{id:'regen',icon:'drop',name:'НАНО-КРОВЬ',desc:'+0.2 HP/сек',max:5,base:130,growth:1.9,apply:(p,l)=>{p.regen+=.2*l;}},
{id:'luck',icon:'clover',name:'ЧЁРНЫЙ ЯЩИК',desc:'+15% шанс бонусных орбов',max:3,base:200,growth:2.2,apply:(p,l)=>{p.luckMult+=.15*l;}},
{id:'start',icon:'gift',name:'СТАРТОВЫЙ КОНТЕЙНЕР',desc:'+1 случайное оружие за уровень',max:2,base:250,growth:2.5,apply:null}];
function loadMarket(){try{const c=localStorage.getItem('neon_credits');if(c!==null)credits=parseInt(c)||0;}catch(e){}try{const m=localStorage.getItem('neon_market');if(m)marketLevels=JSON.parse(m);}catch(e){}}
function saveCredits(){try{localStorage.setItem('neon_credits',String(credits));}catch(e){}}
function saveMarket(){try{localStorage.setItem('neon_market',JSON.stringify(marketLevels));}catch(e){}}
function marketCost(it){return Math.floor(it.base*Math.pow(it.growth,marketLevels[it.id]||0));}
function calcCredits(){return Math.floor(kills+wave*15+gameTime*2+bossKills*80+runBonusCredits);}
function applyMarket(p){for(const it of MARKET){const l=marketLevels[it.id]||0;if(l>0&&it.apply)it.apply(p,l);}}
function grantStart(p){const l=marketLevels.start||0;if(l<=0)return;const pool=['pistol','shotgun','garlic','lightning','missile'].filter(w=>!p.weapons[w]);
for(let i=0;i<l&&pool.length;i++){const k=Math.random()*pool.length|0;p.weapons[pool[k]]=1;pool.splice(k,1);}}
function buildMarket(){
$('mktCredits').innerHTML=icon('coin',20,'#ffd319')+credits+' ED';
const g=$('mktGrid');g.innerHTML='';
MARKET.forEach(it=>{const l=marketLevels[it.id]||0,mx=l>=it.max,cost=marketCost(it);
const c=document.createElement('div');c.className='mkt-card'+(mx?' maxed':'');
let pips='';for(let i=0;i<it.max;i++)pips+=`<i class="${i<l?'on':''}"></i>`;
c.innerHTML=`<div class="m-name"><span class="mic">${icon(it.icon,20)}</span>${it.name}</div><div class="m-desc">${it.desc}</div><div class="m-pips">${pips}</div><button class="mkt-buy" type="button" ${(mx||credits<cost)?'disabled':''}>${mx?'МАКСИМУМ':'КУПИТЬ '+cost+' ED'}</button>`;
c.querySelector('.mkt-buy').onclick=()=>{if(mx||credits<cost)return;credits-=cost;marketLevels[it.id]=l+1;saveCredits();saveMarket();sfx('orb_gold');buildMarket();};
g.appendChild(c);});}
let VW=960,VH=600,camera={x:0,y:0},renderScale=1,frameEMA=16,slowT=0,fastT=0,lastRenderState='';
const cvs=$('game'),ctx=cvs.getContext('2d',{alpha:false});
let bgGrads=[],bgPats=[],blackoutGrad=null;
function buildBgCache(){bgGrads=[];bgPats=[];
for(const b of BIOMES){const g=ctx.createLinearGradient(0,0,0,VH);g.addColorStop(0,b.bg[0]);g.addColorStop(.5,b.bg[1]);g.addColorStop(1,b.bg[2]);bgGrads.push(g);
const t=document.createElement('canvas');t.width=t.height=192;const q=t.getContext('2d');q.lineWidth=1;
for(let i=0;i<4;i++){const p=i*48+.5;q.strokeStyle=i===0?b.gridB:b.gridA;q.beginPath();q.moveTo(p,0);q.lineTo(p,192);q.stroke();q.beginPath();q.moveTo(0,p);q.lineTo(192,p);q.stroke();}
bgPats.push(ctx.createPattern(t,'repeat'));}
blackoutGrad=ctx.createRadialGradient(VW/2,VH/2,90,VW/2,VH/2,Math.max(VW,VH)*.55);
blackoutGrad.addColorStop(0,'rgba(1,1,43,0)');blackoutGrad.addColorStop(1,'rgba(1,1,43,.9)');}
function resizeCanvas(){VW=innerWidth;VH=innerHeight;const d=Math.min(devicePixelRatio||1,2)*renderScale;
cvs.style.width=VW+'px';cvs.style.height=VH+'px';cvs.width=Math.max(2,VW*d|0);cvs.height=Math.max(2,VH*d|0);
ctx.setTransform(d,0,0,d,0,0);buildBgCache();measureUI();lastRenderState='';}
const AC=window.AudioContext||window.webkitAudioContext;let actx=null,mg=null,noiseBuf=null;
function initAudio(){try{if(!actx){if(!AC)return;actx=new AC();mg=actx.createGain();mg.gain.value=1;mg.connect(actx.destination);
noiseBuf=actx.createBuffer(1,actx.sampleRate,actx.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;Music.start();}
if(actx.state==='suspended')actx.resume();}catch(e){}}
const SFX={shoot:[800,400,.06,'square',.05],hit:[200,100,.08,'sawtooth',.08],kill:[400,80,.15,'square',.1],xp:[1200,1800,.08,'sine',.06],lvl:[600,1200,.3,'triangle',.15],hurt:[150,50,.2,'sawtooth',.15],boss:[80,40,.8,'sawtooth',.2],explode:[200,30,.3,'square',.15],lightning:[2000,100,.1,'sawtooth',.08],select:[500,900,.12,'sine',.1],bomb:[100,20,.6,'sawtooth',.25],shield:[800,1200,.3,'sine',.15],freeze:[1500,300,.5,'triangle',.15],teleport:[400,2000,.2,'sine',.12],unlock:[600,1400,.4,'triangle',.18],evo:[300,1500,.8,'triangle',.25],laser:[1200,600,.04,'sine',.04],nuke:[150,20,.8,'sawtooth',.3],achievement:[523,1047,.5,'triangle',.2],sniper:[1000,200,.2,'sine',.12],ghost:[300,100,.3,'sine',.08],swarm:[600,900,.1,'square',.06],boss_twin:[100,60,.6,'square',.2],boss_tank:[50,20,1,'sawtooth',.25],boss_sniper:[1500,400,.4,'sine',.18],boss_architect:[60,20,1.2,'sawtooth',.3],victory:[400,1600,1.5,'triangle',.25],orb_gold:[1500,2500,.2,'sine',.12],orb_hp:[400,800,.25,'triangle',.15],orb_lvl:[800,2000,.4,'triangle',.2],orb_dmg:[300,600,.3,'sawtooth',.15],combo_up:[400,800,.2,'square',.1],combo_break:[300,100,.3,'sawtooth',.15],biome:[200,900,.5,'triangle',.18],hack:[900,1400,.15,'square',.07],hackdone:[700,2100,.5,'triangle',.2],alarm:[600,300,.4,'sawtooth',.18],deny:[220,140,.1,'square',.06],drone:[1500,700,.05,'square',.035],phase:[120,900,.7,'sawtooth',.28],heal:[900,1500,.18,'sine',.07],split:[500,220,.16,'square',.09],dash:[300,1100,.16,'sawtooth',.09],block:[1400,700,.07,'square',.05]};
function sfx(k){if(!actx||settings.sfxVol<=0||muted)return;try{const p=SFX[k]||SFX.shoot,t=actx.currentTime,o=actx.createOscillator(),g=actx.createGain();
o.connect(g);g.connect(actx.destination);o.type=p[3];o.frequency.setValueAtTime(p[0],t);o.frequency.exponentialRampToValueAtTime(Math.max(1,p[1]),t+p[2]);
g.gain.setValueAtTime(Math.max(1e-4,p[4]*settings.sfxVol),t);g.gain.exponentialRampToValueAtTime(.001,t+p[2]);o.start(t);o.stop(t+p[2]);}catch(e){}}
const mtof=m=>440*Math.pow(2,(m-69)/12);
function getIntensity(){if(state==='playing'){if(bosses.length)return 2;if(activeEvent&&activeEvent.type==='blackout')return 2;if(wave>=8)return 2;if(wave>=3)return 1;}return 0;}
const Music={step:0,nextTime:0,timer:null,tempo:104,
start(){if(!actx||this.timer)return;this.nextTime=actx.currentTime+.1;this.timer=setInterval(()=>this.schedule(),30);},
stop(){if(this.timer){clearInterval(this.timer);this.timer=null;}},
schedule(){if(!actx)return;this.tempo=getIntensity()>=2?122:104;let n=0;
while(this.nextTime<actx.currentTime+.15&&n<64){this.play(this.step,this.nextTime);this.nextTime+=60/this.tempo/4;this.step=(this.step+1)%64;n++;}},
v(a){return Math.max(1e-4,a*settings.musicVol);},
tone(f,t,dur,type,vol){const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.value=f;
g.gain.setValueAtTime(this.v(vol),t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(mg);o.start(t);o.stop(t+dur+.02);},
noise(t,dur,freq,type,vol){const s=actx.createBufferSource(),g=actx.createGain(),f=actx.createBiquadFilter();s.buffer=noiseBuf;f.type=type;f.frequency.value=freq;
g.gain.setValueAtTime(this.v(vol),t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(mg);s.start(t);s.stop(t+dur+.02);},
play(s,t){if(!settings.music||settings.musicVol<=0||muted)return;
const bar=(Math.floor(s/16)+currentBiome)%4,i=s%16,I=getIntensity();
const roots=[33,29,36,31],ch=[[45,48,52],[41,45,48],[48,52,55],[43,47,50]];
if(i%4===0){const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);
g.gain.setValueAtTime(this.v(.5),t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(mg);o.start(t);o.stop(t+.18);}
if(I>=1&&(i===4||i===12))this.noise(t,.12,1800,'bandpass',.18);
if(i%2===1)this.noise(t,.04,7000,'highpass',(I>=2?.5:.28)*.15);
if(i%2===0)this.tone(mtof(roots[bar]+((i===6||i===14)?12:0)),t,.22,'sawtooth',.22);
if(I>=1&&(i%2===0||I>=2))this.tone(mtof(ch[bar][(i>>1)%3]+12+((i%2)?12:0)),t,.12,'square',.05);
if(I>=2&&i%8===6)this.tone(mtof(ch[bar][2]+24),t,.3,'sawtooth',.07);
if(i===0){const d=(60/this.tempo)*4;ch[bar].forEach(m=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sawtooth';o.frequency.value=mtof(m);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(this.v(.018),t+d*.3);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.05);});}}};
const ACHIEVEMENTS=[
{id:'kill100',name:'Первая кровь',icon:'drop',desc:'Убей 100 врагов за забег',target:100,type:'kills',reward:'Стартовый HP +10',apply:p=>{p.maxHp+=10;p.hp+=10;}},
{id:'kill500',name:'Истребитель',icon:'skull',desc:'Убей 500 врагов за забег',target:500,type:'kills',reward:'+5% урон',apply:p=>{p.dmgMult*=1.05;}},
{id:'kill1000',name:'Машина смерти',icon:'demon',desc:'Убей 1000 врагов за забег',target:1000,type:'kills',reward:'+10% скорострельность',apply:p=>{p.fireRateMult*=0.9;}},
{id:'time5',name:'Выживший',icon:'clock',desc:'Продержись 5 минут',target:300,type:'time',reward:'Стартовый HP +20',apply:p=>{p.maxHp+=20;p.hp+=20;}},
{id:'time10',name:'Ветеран',icon:'medal',desc:'Продержись 10 минут',target:600,type:'time',reward:'+10% урон',apply:p=>{p.dmgMult*=1.1;}},
{id:'time15',name:'Легенда',icon:'crown',desc:'Продержись 15 минут',target:900,type:'time',reward:'+20% ко всему',apply:p=>{p.dmgMult*=1.2;p.speedMult*=1.2;p.fireRateMult*=0.8;}},
{id:'lvl10',name:'Опытный',icon:'star',desc:'Достигни 10 уровня',target:10,type:'level',reward:'Стартовый уровень 2',apply:p=>{p.level=2;}},
{id:'lvl20',name:'Мастер',icon:'star',desc:'Достигни 20 уровня',target:20,type:'level',reward:'+25 макс HP',apply:p=>{p.maxHp+=25;p.hp+=25;}},
{id:'lvl30',name:'Грандмастер',icon:'star',desc:'Достигни 30 уровня',target:30,type:'level',reward:'+1 снаряд',apply:p=>{p.projectiles++;}},
{id:'boss5',name:'Охотник на боссов',icon:'titan',desc:'Убей 5 боссов за забег',target:5,type:'bosses',reward:'+15% урон по боссам',apply:p=>{p.bossDmgMult*=1.15;}},
{id:'boss10',name:'Убийца титанов',icon:'colossus',desc:'Убей 10 боссов за забег',target:10,type:'bosses',reward:'+30% урон по боссам',apply:p=>{p.bossDmgMult*=1.3;}},
{id:'boss20',name:'Повелитель боссов',icon:'burn',desc:'Убей 20 боссов за забег',target:20,type:'bosses',reward:'x2 урон по боссам',apply:p=>{p.bossDmgMult*=2;}},
{id:'weapons3',name:'Арсенал',icon:'pistol',desc:'Собери 3 разных оружия',target:3,type:'weapons',reward:'+10% ко всему',apply:p=>{p.dmgMult*=1.1;p.speedMult*=1.1;}},
{id:'weapons5',name:'Оружейник',icon:'swords',desc:'Собери 5 разных оружий',target:5,type:'weapons',reward:'+20% урон',apply:p=>{p.dmgMult*=1.2;}},
{id:'hack3',name:'Нетраннер',icon:'terminal',desc:'Взломай 3 терминала за забег',target:3,type:'hacks',reward:'+10% опыта навсегда',apply:p=>{p.xpMult*=1.1;}},
{id:'perk3',name:'Киберпсих',icon:'brain',desc:'Вживи 3 импланта за забег',target:3,type:'perks',reward:'+10% урон навсегда',apply:p=>{p.dmgMult*=1.1;}},
{id:'victory1',name:'Выход из сети',icon:'architect',desc:'Пройди Протокол Выхода',target:1,type:'victories',reward:'+500 ED',apply:null},
{id:'ng3',name:'Рекурсия',icon:'architect',desc:'Пройди NG+3',target:3,type:'ngmax',reward:'x2 кредиты навсегда',apply:null},
{id:'unlock_ninja',name:'Ниндзя',icon:'shuriken',desc:'Убей 500 врагов (всего)',target:500,type:'total_kills',reward:'Разблокирует Ниндзя',apply:null,unlockChar:'ninja'},
{id:'unlock_paladin',name:'Паладин',icon:'shield',desc:'Продержись 10 минут (всего)',target:600,type:'total_time',reward:'Разблокирует Паладина',apply:null,unlockChar:'paladin'}];
let achProgress={},achUnlocked={},totalStats={kills:0,time:0,bosses:0,games:0,victories:0,ngMax:0},scores=[],dailyScores={};
function loadAch(){try{const s=localStorage.getItem('neon_achievements');if(s){const d=JSON.parse(s);achProgress=d.progress||{};achUnlocked=d.unlocked||{};totalStats=Object.assign(totalStats,d.total||{});}}catch(e){}
try{const s=localStorage.getItem('neon_scores');if(s)scores=JSON.parse(s)||[];}catch(e){}
try{const s=localStorage.getItem('neon_daily');if(s)dailyScores=JSON.parse(s)||{};}catch(e){}}
function saveAch(){try{localStorage.setItem('neon_achievements',JSON.stringify({progress:achProgress,unlocked:achUnlocked,total:totalStats}));}catch(e){}}
function saveScores(){try{localStorage.setItem('neon_scores',JSON.stringify(scores));}catch(e){}}
function saveDaily(){try{localStorage.setItem('neon_daily',JSON.stringify(dailyScores));}catch(e){}}
function todaySeed(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function recordScore(c,t,w,k){scores.push({c,t,w,k});scores.sort((a,b)=>b.t-a.t);scores=scores.slice(0,5);saveScores();}
function recordDaily(c,t,w,k){const d=todaySeed();(dailyScores[d]=dailyScores[d]||[]).push({c,t,w,k});dailyScores[d].sort((a,b)=>b.t-a.t);dailyScores[d]=dailyScores[d].slice(0,5);saveDaily();}
function achProg(type,val){let ch=false;for(const a of ACHIEVEMENTS){if(a.type!==type||achUnlocked[a.id])continue;
const o=achProgress[a.id]||0,n=Math.max(o,val);if(n!==o){achProgress[a.id]=n;ch=true;}if(n>=a.target)unlockAch(a);}if(ch)saveAch();}
function unlockAch(a){if(achUnlocked[a.id])return;achUnlocked[a.id]=true;pushToast(3,a.icon,'ДОСТИЖЕНИЕ: '+a.name,a.reward,'#ffd319',3);sfx('achievement');
if(a.unlockChar){unlockedChars.add(a.unlockChar);saveChars();}
if(a.id==='victory1'){credits+=500;saveCredits();}saveAch();}
let unlockedChars=new Set(['shooter','monk','mage','engineer']);
function loadChars(){try{const s=localStorage.getItem('neon_chars');if(s)unlockedChars=new Set(JSON.parse(s));}catch(e){}}
function saveChars(){try{localStorage.setItem('neon_chars',JSON.stringify([...unlockedChars]));}catch(e){}}
const CHARACTERS={
shooter:{name:'СТРЕЛОК',icon:'pistol',color:'#05d9e8',desc:'Мастер огнестрельного оружия.',weapon:'pistol',lvl:2,bonus:'+20% урон',apply:p=>{p.dmgMult=1.2;}},
monk:{name:'МОНАХ',icon:'garlic',color:'#76ff03',desc:'Ближний бой и исцеление.',weapon:'garlic',lvl:1,bonus:'+0.5 реген/сек',apply:p=>{p.regen=.5;}},
mage:{name:'МАГ',icon:'bolt',color:'#b967ff',desc:'Повелитель стихий.',weapon:'lightning',lvl:1,bonus:'+30% дальность',apply:p=>{p.range=Math.floor(p.range*1.3);}},
engineer:{name:'ИНЖЕНЕР',icon:'rocket',color:'#ffd319',desc:'Специалист по взрывчатке.',weapon:'missile',lvl:1,bonus:'+50% AoE',apply:p=>{p.aoeMult=1.5;}},
ninja:{name:'НИНДЗЯ',icon:'shuriken',color:'#d1f7ff',desc:'Быстрый и смертоносный.',weapon:'pistol',lvl:1,bonus:'+40% скорость',apply:p=>{p.speedMult=1.4;p.critChance=.1;}},
paladin:{name:'ПАЛАДИН',icon:'shield',color:'#ff9e00',desc:'Несокрушимый защитник.',weapon:'garlic',lvl:1,bonus:'+50 HP, броня',apply:p=>{p.maxHp+=50;p.armor=2;}}};
const ABILITIES=[
{key:'bomb',name:'Бомба',icon:'bomb',unlockLvl:2,cd:30,run:p=>{const R=200,dmg=p.dmg*p.dmgMult*5;
burstAt(p.x,p.y,60,400,['#ff9e00','#ffd319','#ff2a6d']);shockwave(p.x,p.y,40,R,'#ffd319',.45,5);
forNear(p.x,p.y,R+80,e=>{if(e.dead)return;const dx=e.x-p.x,dy=e.y-p.y,d2=dx*dx+dy*dy,rr=R+e.r;if(d2<rr*rr)damageEnemy(e,dmg*(1-Math.sqrt(d2)/rr));});
shake=30;sfx('bomb');}},
{key:'shield',name:'Щит',icon:'shield',unlockLvl:5,cd:45,run:p=>{p.shieldTime=3;p.invuln=3;sfx('shield');
for(let i=0;i<24;i++){const a=i/24*TAU;particles.push({x:p.x+Math.cos(a)*30,y:p.y+Math.sin(a)*30,vx:0,vy:0,life:3,color:'#05d9e8',size:3,glow:'#7df9ff',follow:true});}}},
{key:'teleport',name:'Телепорт',icon:'teleport',unlockLvl:8,cd:15,run:p=>{let dx=0,dy=0;
if(keys.w||keys['ц']||keys.arrowup)dy--;if(keys.s||keys['ы']||keys.arrowdown)dy++;
if(keys.a||keys['ф']||keys.arrowleft)dx--;if(keys.d||keys['в']||keys.arrowright)dx++;
if(joy.active){const jx=joy.x-joy.bx,jy=joy.y-joy.by,l=Math.hypot(jx,jy);if(l>8){dx+=jx/l;dy+=jy/l;}}
const l=Math.hypot(dx,dy);if(!l){const a=Math.random()*TAU;dx=Math.cos(a);dy=Math.sin(a);}else{dx/=l;dy/=l;}
burstAt(p.x,p.y,14,120,['#b967ff']);p.x+=dx*220;p.y+=dy*220;burstAt(p.x,p.y,14,120,['#b967ff']);
p.invuln=Math.max(p.invuln,.5);sfx('teleport');}},
{key:'freeze',name:'Заморозка',icon:'freeze',unlockLvl:12,cd:60,run:p=>{for(const e of enemies)e.frozen=4;
shockwave(p.x,p.y,20,300,'#7df9ff',.5,3);
for(let i=0;i<45;i++){const a=Math.random()*TAU,r=Math.random()*300;
particles.push({x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,vx:(Math.random()-.5)*40,vy:-20-Math.random()*30,life:1+Math.random(),color:'#e0ffff',size:2+Math.random()*2,glow:'#7df9ff',snow:true});}
shake=10;sfx('freeze');}}];
const WEAPONS={
pistol:{name:'Пистолет',icon:'pistol',maxLvl:5,desc:'Точный выстрел с отдачей'},
shotgun:{name:'Дробовик',icon:'shotgun',maxLvl:5,desc:'Конус с разлётом'},
garlic:{name:'Чеснок',icon:'garlic',maxLvl:5,desc:'Пульсирующая аура'},
lightning:{name:'Молния',icon:'bolt',maxLvl:5,desc:'Разряд с ветвлением'},
missile:{name:'Ракета',icon:'rocket',maxLvl:5,desc:'След и ударная волна'},
laser:{name:'Лазер',icon:'laser',maxLvl:1,desc:'Луч с перегревом',evo:true},
minigun:{name:'Миниган',icon:'minigun',maxLvl:1,desc:'Поток с разбросом',evo:true},
poison:{name:'Яд. облако',icon:'poison',maxLvl:1,desc:'Урон + замедление',evo:true},
chainlightning:{name:'Цепн. молния',icon:'chain',maxLvl:1,desc:'Бегущая волна крита',evo:true},
nuke:{name:'Ядер. ракета',icon:'nuke',maxLvl:1,desc:'Огромный AoE',evo:true}};
const PASSIVES={
might:{name:'Мощь',icon:'swordup',desc:'+15% урон',max:5},
speed:{name:'Скорость',icon:'knock',desc:'+10% скорость',max:5},
maxhp:{name:'Здоровье',icon:'heart',desc:'+20 макс HP',max:5},
// СКОРОСТРЕЛ ОСЛАБЛЕН: было -10% кулдауна за уровень (итог -41%),
// стало -4% за уровень (итог -18%) — прирост скорострельности уменьшен в 3 раза
firerate:{name:'Скорострел',icon:'clock',desc:'-4% кулдаун',max:5},
magnet:{name:'Магнит',icon:'magnet',desc:'+50% радиус',max:5},
regen:{name:'Регенерация',icon:'star',desc:'+0.5 HP/сек',max:5},
crit:{name:'Крит',icon:'precision',desc:'+5% крит шанс',max:5},
armor:{name:'Броня',icon:'shield',desc:'-1 получ. урон',max:5}};
const EVOLUTIONS={
laser:{req:{pistol:5,might:5},from:'pistol',name:'ЛАЗЕР',icon:'laser',sub:'Пистолет 5 + Мощь 5',color:'#ff2a6d'},
minigun:{req:{shotgun:5,firerate:5},from:'shotgun',name:'МИНИГАН',icon:'minigun',sub:'Дробовик 5 + Скорострел 5',color:'#ff9e00'},
poison:{req:{garlic:5,maxhp:5},from:'garlic',name:'ЯДОВИТОЕ ОБЛАКО',icon:'poison',sub:'Чеснок 5 + Здоровье 5',color:'#76ff03'},
chainlightning:{req:{lightning:5,crit:5},from:'lightning',name:'ЦЕПНАЯ МОЛНИЯ',icon:'chain',sub:'Молния 5 + Крит 5',color:'#b967ff'},
nuke:{req:{missile:5,magnet:5},from:'missile',name:'ЯДЕРНАЯ РАКЕТА',icon:'nuke',sub:'Ракета 5 + Магнит 5',color:'#ffd319'}};
const BOSS_TYPES={
normal:{name:'КРАСНЫЙ ТИТАН',glyph:'normal',color:'#ff2a6d',r:48,hpMult:1,speed:32,dmg:1,xpMult:1,sound:'boss'},
twins:{name:'БЛИЗНЕЦЫ ХАОСА',glyph:'twins',color:'#b967ff',r:36,hpMult:.72,speed:52,dmg:.8,xpMult:1.5,sound:'boss_twin',count:2},
tank:{name:'ЖЕЛЕЗНЫЙ КОЛОСС',glyph:'tank',color:'#7df9ff',r:74,hpMult:2.6,speed:16,dmg:2,xpMult:2,sound:'boss_tank'},
sniper:{name:'ТЕНЬ-СТРЕЛОК',glyph:'sniper',color:'#ff2a6d',r:27,hpMult:.85,speed:62,dmg:1.5,xpMult:1.8,sound:'boss_sniper'},
architect:{name:'АРХИТЕКТОР СЕТИ',glyph:'architect',color:'#b967ff',r:64,hpMult:4.2,speed:22,dmg:3,xpMult:5,sound:'boss_architect'}};
function bossIcon(g){return g==='sniper'?'precision':g==='twins'?'twins':g==='tank'?'colossus':g==='architect'?'architect':'titan';}
function bossType(w){if(w>=30)return'architect';if(w<10)return'normal';if(w<15)return'twins';if(w<20)return'tank';if(w<25)return'sniper';
const t=['normal','twins','tank','sniper'];return t[Math.random()*t.length|0];}
const BIOMES=[
{name:'НЕОНОВЫЙ КВАРТАЛ',icon:'diamond',accent:'#05d9e8',bg:['#0d0221','#01012b','#0d0221'],gridA:'rgba(5,217,232,.07)',gridB:'rgba(255,42,109,.10)',ambient:'dust',desc:'Базовый микс врагов',spawnMult:1,speedMult:1,mix:{swarm:.14,runner:.24,spinner:.30,splitter:.36,elite:.42,tank:.48,bomber:.53,warden:.57,ghost:.62,shooter:.68,leech:.71,dasher:.76,sniper:.80}},
{name:'ПРОМЗОНА',icon:'gear',accent:'#ff9e00',bg:['#1a0a02','#2b1002','#1a0a02'],gridA:'rgba(255,158,0,.08)',gridB:'rgba(255,42,109,.12)',ambient:'embers',desc:'Танки, рой и подрывники',spawnMult:1.1,speedMult:.95,mix:{swarm:.24,runner:.32,spinner:.40,splitter:.46,elite:.50,tank:.62,bomber:.70,warden:.75,ghost:.78,shooter:.82,leech:.84,dasher:.87,sniper:.89}},
{name:'ДАТА-ЦЕНТР',icon:'terminal',accent:'#76ff03',bg:['#021a12','#012b1e','#021a12'],gridA:'rgba(118,255,3,.07)',gridB:'rgba(5,217,232,.10)',ambient:'matrix',desc:'Призраки, снайперы, лекари',spawnMult:1,speedMult:1,mix:{swarm:.10,runner:.18,spinner:.24,splitter:.29,elite:.33,tank:.38,bomber:.42,warden:.46,ghost:.60,shooter:.70,leech:.76,dasher:.82,sniper:.90}},
{name:'ПУСТОТА',icon:'moon',accent:'#b967ff',bg:['#0a0118','#15022b','#0a0118'],gridA:'rgba(185,103,255,.08)',gridB:'rgba(255,42,109,.10)',ambient:'glitch',desc:'Элитки, стражи, дробители',spawnMult:1.35,speedMult:1.15,mix:{swarm:.14,runner:.22,spinner:.30,splitter:.40,elite:.54,tank:.60,bomber:.65,warden:.74,ghost:.78,shooter:.82,leech:.85,dasher:.91,sniper:.94}}];
let currentBiome=0;
function biomeIndex(w){return Math.floor((w-1)/5)%BIOMES.length;}
function setBiomeHUD(i){const b=BIOMES[i];$('biome').innerHTML=icon(b.icon,14,b.accent)+`<span style="color:${b.accent}">${b.name}</span>`;}
const PERKS=[
{id:'burn',icon:'burn',name:'ЗАЖИГАТЕЛЬНЫЕ ПУЛИ',desc:'Атаки поджигают врагов',apply:p=>{p.perks.burn=1;}},
{id:'knock',icon:'knock',name:'КИНЕТИКА',desc:'Криты отбрасывают врагов',apply:p=>{p.perks.knock=1;}},
{id:'vamp',icon:'vamp',name:'ВАМПИРИЗМ',desc:'5% шанс +1 HP за убийство',apply:p=>{p.perks.vamp=1;}},
{id:'thorns',icon:'thorns',name:'ОБРАТНАЯ СВЯЗЬ',desc:'Контакт наносит урон',apply:p=>{p.perks.thorns=1;}},
{id:'precision',icon:'precision',name:'ТОЧНОСТЬ',desc:'+25% критического урона',apply:p=>{p.critMult+=.25;}},
{id:'orbit',icon:'orbit',name:'ДРОНЫ-ТУРЕЛИ',desc:'3 дрона стреляют по врагам',apply:p=>{p.perks.orbit=1;p.droneCd=[0,0,0];}},
{id:'vacuum',icon:'magnet',name:'ВАКУУМ',desc:'Радиус сбора x2',apply:p=>{p.perks.vacuum=1;}},
{id:'adren',icon:'adren',name:'АДРЕНАЛИН',desc:'+20% урона при HP<50%',apply:p=>{p.perks.adren=1;}},
{id:'cryo',icon:'freeze',name:'КРИО-ПУЛИ',desc:'Атаки замедляют врагов',apply:p=>{p.perks.cryo=1;}},
{id:'echo',icon:'echo',name:'ЭХО',desc:'15% шанс двойного выстрела',apply:p=>{p.perks.echo=1;}},
{id:'cool',icon:'chip',name:'ОВЕРКЛОК',desc:'-15% кулдаун способностей',apply:p=>{p.abilityCdMult=Math.max(.5,p.abilityCdMult*.85);}}];
const DAILY=[
{id:'fast',icon:'wind',name:'УСКОРЕНИЕ',desc:'Враги на 30% быстрее',apply:null,enemyMult:{speed:1.3}},
{id:'glass',icon:'diamond',name:'СТЕКЛО',desc:'HP = 50, но урон x2',apply:p=>{p.maxHp=50;p.hp=50;p.dmgMult*=2;}},
{id:'shotgun',icon:'shotgun',name:'ТОЛЬКО ДРОБОВИК',desc:'Старт: дробовик ур.3',apply:p=>{p.weapons={shotgun:3};}},
{id:'noregen',icon:'drop',name:'БЕЗ РЕГЕНЕРАЦИИ',desc:'Регенерация отключена',apply:p=>{p.regen=0;}},
{id:'elite',icon:'skull',name:'ЭЛИТНЫЙ ДЕСАНТ',desc:'Больше элиток',apply:null,enemyMult:{eliteChance:.5}},
{id:'slow',icon:'clock',name:'ЗАМЕДЛЕНИЕ',desc:'Скорость игрока -20%',apply:p=>{p.speedMult*=.8;}}];
let dailyMode=false,dailyMod=null;
function dailyModifier(){const t=todaySeed();return DAILY[Math.abs(t.split('-').reduce((a,b)=>a+parseInt(b),0))%DAILY.length];}
const keys={};let spacePressed=false;
const joy={active:false,id:null,bx:0,by:0,x:0,y:0};
addEventListener('keydown',e=>{
if(e.code==='Space'){e.preventDefault();if(!keys[' '])spacePressed=true;}
if(e.key==='Escape'){if(state==='playing')pauseGame();else if(state==='paused')resumeGame();else if(state==='settings')closeSettings();
else if(state==='market'||state==='charselect'||state==='achievements')showMenu();else if(state==='dailyintro'){dailyMode=false;showMenu();}}
if('mMьЬ'.includes(e.key))toggleMute();
keys[e.key.toLowerCase()]=true;if(e.code==='Space')keys[' ']=true;});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;if(e.code==='Space')keys[' ']=false;});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pauseGame();});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('pointerdown',()=>initAudio());
cvs.addEventListener('touchstart',e=>{e.preventDefault();if(state!=='playing')return;
for(const t of e.changedTouches){if(t.clientX<VW*.5){if(!joy.active){joy.active=true;joy.id=t.identifier;joy.bx=joy.x=t.clientX;joy.by=joy.y=t.clientY;}}
else if(!useAbility())denyAbility();}},{passive:false});
cvs.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(joy.active&&t.identifier===joy.id){joy.x=t.clientX;joy.y=t.clientY;}},{passive:false});
function joyEnd(e){for(const t of e.changedTouches)if(joy.active&&t.identifier===joy.id){joy.active=false;joy.id=null;}}
cvs.addEventListener('touchend',joyEnd);cvs.addEventListener('touchcancel',joyEnd);
let denyT=null;
function denyAbility(){const el=$('abilities');el.classList.remove('deny');void el.offsetWidth;el.classList.add('deny');sfx('deny');
clearTimeout(denyT);denyT=setTimeout(()=>el.classList.remove('deny'),320);}
let state='menu',player=null,enemies=[],bullets=[],xpOrbs=[],particles=[],eBullets=[],bosses=[],fx=[];
let wave=1,waveTimer=0,waveDuration=25,gameTime=0,kills=0,bossKills=0,hackCount=0;
let shake=0,damageFlash=0,whiteFlash=0,abilityCooldowns={},abRefs={};
let prevLevel=1,evolvedSet=new Set(),achSeen=new Set(),dmgBonusTimer=0,achTick=0;
let comboCount=0,comboMult=1,comboTimer=0,comboMax=1,comboTO=null,comboKey='';
const COMBO_TIMEOUT=3;
let renderT=0,eventTimer=40,activeEvent=null,terminal=null,runBonusCredits=0;
const TERM_CHANNEL=8,TERM_RADIUS=70,TERM_LIFE=25;
const MAX_E=380,MAX_B=400,MAX_EB=320,MAX_O=300;
const DRONE_RANGE=210,DRONE_CD=.75,DRONE_DMG=.6;
let ngPlus=0,isVictory=false,hitStop=0,levelQueue=0,perkQueue=0,abilityUsed=false;
let telemetry={kills:[],dps:[],damage:0};
function bucket(){const b=Math.floor(gameTime/10);while(telemetry.kills.length<=b)telemetry.kills.push(0);while(telemetry.dps.length<=b)telemetry.dps.push(0);return b;}
function recKill(){telemetry.kills[bucket()]++;}
function recDmg(d){telemetry.dps[bucket()]+=d;telemetry.damage+=d;}
function hitStopMs(ms){if(!settings.shake)return;hitStop=ms;const el=$('hitstop');el.classList.add('on');setTimeout(()=>el.classList.remove('on'),ms);}
function hideOverlays(){['menu','market','charselect','achievements','levelup','perkmenu','pausemenu','gameover','victory','dailyintro','runreport'].forEach(i=>$(i).classList.remove('show'));$('abilities').classList.remove('show');}
function fxMax(){return compactUI?140:280;}
function addFx(o){if(fx.length<fxMax())fx.push(o);}
function shockwave(x,y,r0,r1,color,life,w){addFx({kind:'ring',x,y,r0,r1,color,life,max:life,w:w||3,seed:Math.random()*100});}
function muzzle(x,y,a,len,color){addFx({kind:'flash',x,y,a,len,color,life:.09,max:.09});}
function tracer(x,y,a,len,color,w){addFx({kind:'tracer',x,y,a,len,color,w,life:.1,max:.1});}
function smokeCone(x,y,a,spread,len,color){addFx({kind:'cone',x,y,a,spread,len,color,life:.22,max:.22});}
function spark(x,y,color,s){addFx({kind:'spark',x,y,color,s:s||7,life:.13,max:.13});}
function shells(x,y,a,n){if(!detail)return;for(let i=0;i<n;i++){const sa=a+Math.PI*.5+(Math.random()-.5)*.7,sp=60+Math.random()*70;
addFx({kind:'shell',x,y,vx:Math.cos(sa)*sp,vy:Math.sin(sa)*sp-40,rot:Math.random()*TAU,vr:(Math.random()-.5)*14,life:.55,max:.55});}}
function shards(x,y,n,color){for(let i=0;i<n;i++){const a=i/n*TAU+Math.random()*.3,sp=220+Math.random()*260;
addFx({kind:'shard',x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,color,life:.32,max:.32});}}
function smokePuff(x,y,color){if(!detail)return;addFx({kind:'smoke',x,y,vx:(Math.random()-.5)*24,vy:(Math.random()-.5)*24,r:3+Math.random()*3,grow:14,color,life:.5,max:.5});}
function boltFx(x1,y1,x2,y2,w,delay){
const n=6,pts=[[x1,y1]];
for(let i=1;i<n;i++){const t=i/n;pts.push([x1+(x2-x1)*t+(Math.random()-.5)*18,y1+(y2-y1)*t+(Math.random()-.5)*18]);}
pts.push([x2,y2]);
const br=[],nb=1+(Math.random()*2|0),base=Math.atan2(y2-y1,x2-x1);
for(let k=0;k<nb;k++){const p=pts[2+(Math.random()*(n-2)|0)],a=base+(Math.random()<.5?1:-1)*(.6+Math.random()*.7),L=24+Math.random()*36;
br.push([[p[0],p[1]],[p[0]+Math.cos(a)*L*.5+(Math.random()-.5)*10,p[1]+Math.sin(a)*L*.5+(Math.random()-.5)*10],[p[0]+Math.cos(a)*L,p[1]+Math.sin(a)*L]]);}
addFx({kind:'bolt',pts,br,w,life:.18,max:.18,delay:delay||0});}
function updateFx(dt){
for(const f of fx){
if(f.delay>0){f.delay-=dt;continue;}
f.life-=dt;
if(f.kind==='shard'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.93;f.vy*=.93;}
else if(f.kind==='shell'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=300*dt;f.vx*=.98;f.rot+=f.vr*dt;}
else if(f.kind==='smoke'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.95;f.vy*=.95;f.r+=f.grow*dt;}}
compact(fx,f=>f.life>0);}
function drawFx(){
for(const f of fx){
if(f.delay>0)continue;
const k=Math.max(0,f.life/f.max);
if(f.kind==='tracer'){
ctx.globalAlpha=k;ctx.strokeStyle=f.color;ctx.lineWidth=f.w;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+Math.cos(f.a)*f.len,f.y+Math.sin(f.a)*f.len);ctx.stroke();
ctx.strokeStyle='#ffffff';ctx.lineWidth=Math.max(.8,f.w*.4);ctx.stroke();ctx.lineCap='butt';}
else if(f.kind==='flash'){
ctx.globalAlpha=k;ctx.fillStyle=f.color;
const c=Math.cos(f.a),s=Math.sin(f.a),L=f.len,W=L*.34;
ctx.beginPath();ctx.moveTo(f.x+c*L,f.y+s*L);ctx.lineTo(f.x-s*W,f.y+c*W);ctx.lineTo(f.x-c*L*.22,f.y-s*L*.22);ctx.lineTo(f.x+s*W,f.y-c*W);ctx.closePath();ctx.fill();
ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(f.x,f.y,L*.22,0,TAU);ctx.fill();}
else if(f.kind==='cone'){
const c1=f.a-f.spread,c2=f.a+f.spread;
ctx.globalAlpha=k*.2;ctx.fillStyle=f.color;
ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+Math.cos(c1)*f.len,f.y+Math.sin(c1)*f.len);ctx.lineTo(f.x+Math.cos(c2)*f.len,f.y+Math.sin(c2)*f.len);ctx.closePath();ctx.fill();
ctx.globalAlpha=k*.5;ctx.strokeStyle=f.color;ctx.lineWidth=1.5;ctx.stroke();}
else if(f.kind==='ring'){
const r=f.r0+(f.r1-f.r0)*(1-k);
ctx.globalAlpha=k*.85;ctx.strokeStyle=f.color;ctx.lineWidth=Math.max(.6,f.w*k);
ctx.beginPath();
for(let i=0;i<=22;i++){const a=i/22*TAU,nz=1+Math.sin(a*7+f.seed)*.035+Math.sin(a*13+f.seed*2)*.02;
const x=f.x+Math.cos(a)*r*nz,y=f.y+Math.sin(a)*r*nz;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
ctx.closePath();ctx.stroke();
if(f.w>=3){ctx.globalAlpha=k*.12;ctx.fillStyle=f.color;ctx.fill();}}
else if(f.kind==='bolt'){
ctx.globalAlpha=Math.min(1,k*1.4);ctx.lineJoin='round';
ctx.strokeStyle='#7df9ff';ctx.lineWidth=f.w*2.4;
ctx.beginPath();f.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
ctx.strokeStyle='#ffffff';ctx.lineWidth=f.w;ctx.stroke();
ctx.strokeStyle='#b967ff';ctx.lineWidth=Math.max(.7,f.w*.5);
for(const b of f.br){ctx.beginPath();b.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();}
ctx.lineJoin='miter';}
else if(f.kind==='shard'){
ctx.globalAlpha=k;ctx.strokeStyle=f.color;ctx.lineWidth=2;
ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x-f.vx*.035,f.y-f.vy*.035);ctx.stroke();}
else if(f.kind==='shell'){
ctx.globalAlpha=k;ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rot);
ctx.fillStyle='#ffd319';ctx.fillRect(-2.4,-1,4.8,2);ctx.restore();}
else if(f.kind==='smoke'){
ctx.globalAlpha=k*.22;ctx.fillStyle=f.color;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,TAU);ctx.fill();}
else if(f.kind==='burn'){
ctx.globalAlpha=k*.9;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(f.x,f.y,2.4+k*2,0,TAU);ctx.fill();
ctx.globalAlpha=k*.5;ctx.fillStyle=f.color;ctx.beginPath();ctx.arc(f.x,f.y,6+k*4,0,TAU);ctx.fill();}
else if(f.kind==='spark'){
ctx.globalAlpha=k;ctx.strokeStyle=f.color;ctx.lineWidth=1.6;const s=f.s*k;
ctx.beginPath();ctx.moveTo(f.x-s,f.y);ctx.lineTo(f.x+s,f.y);ctx.moveTo(f.x,f.y-s);ctx.lineTo(f.x,f.y+s);ctx.stroke();}}
ctx.globalAlpha=1;}
let toastTimer=0,toastPrio=0,toastKey='';
function pushToast(prio,ic,text,sub,color,dur){
if(compactUI&&prio<2)return;
if(toastTimer>0&&prio<toastPrio)return;
const el=$('toast'),k=ic+'|'+text;
if(k!==toastKey){el.innerHTML=`<span class="t-ic">${icon(ic,compactUI?14:20,color)}</span><span class="t-tx">${text}</span>`+(sub&&!compactUI?`<span class="t-sub">${sub}</span>`:'');
el.style.setProperty('--tc',color||'#ffd319');toastKey=k;}
el.classList.add('show');toastPrio=prio;toastTimer=dur||(compactUI?1.4:2.4);}
function clearToast(){$('toast').classList.remove('show');toastTimer=0;toastPrio=0;toastKey='';}
function bonusToast(ic,t,s,c,prio){pushToast(prio||1,ic,t,s,c);}
function burstAt(x,y,n,sp,cols){for(let i=0;i<n;i++){const a=Math.random()*TAU,s=sp*.3+Math.random()*sp;
particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.5+Math.random()*.4,color:cols[Math.random()*cols.length|0],size:2+Math.random()*3,trail:true});}}
function burst(color,n,sp){burstAt(player.x,player.y,n,sp,[color]);}
function makePlayer(key){const ch=CHARACTERS[key];
const p={x:0,y:0,r:14,hp:100,maxHp:100,speed:180,dmg:10,projectiles:1,pierce:0,range:400,xp:0,level:1,xpNeeded:8,
weapons:{},passives:{},critChance:0,critMult:2,magnetRange:80,regen:0,armor:0,dmgMult:1,fireRateMult:1,speedMult:1,aoeMult:1,
bossDmgMult:1,abilityCdMult:1,xpMult:1,luckMult:1,weaponCd:{},invuln:0,shieldTime:0,perks:{},perksTaken:[],droneCd:[0,0,0],
charKey:key,charColor:ch.color,lastDx:1,lastDy:0,poisonRadius:0,kickX:0,kickY:0,laserHold:0,laserBurn:0,aim:0};
p.weapons[ch.weapon]=ch.lvl;ch.apply(p);
for(const id in achUnlocked){const a=ACHIEVEMENTS.find(x=>x.id===id);if(a&&a.apply)a.apply(p);}
if(p.level>1){let n=8;for(let i=1;i<p.level;i++)n=Math.floor(n*1.35)+2;p.xpNeeded=n;}
p.hp=p.maxHp;applyMarket(p);grantStart(p);
if(dailyMode&&dailyMod&&dailyMod.apply)dailyMod.apply(p);
if(ngPlus>0){p.dmgMult*=1+ngPlus*.15;p.maxHp+=ngPlus*20;p.hp=p.maxHp;p.speedMult*=1+ngPlus*.05;}
recalcMagnet(p);return p;}
function xpMult(){return activeEvent&&activeEvent.type==='blackout'?1.5:1;}
function spawnMult(){return activeEvent&&activeEvent.type==='blackout'?1.3:1;}
function magMult(){return activeEvent&&activeEvent.type==='storm'?3:1;}
function rollEvent(){const r=Math.random();if(r<.32)startTerminal();else if(r<.57)startEvent('blackout');else if(r<.82)startEvent('storm');else corpDrop();}
function startTerminal(){let x=0,y=0,n=0;do{x=player.x+(Math.random()-.5)*VW*.8;y=player.y+(Math.random()-.5)*VH*.8;n++;}while(Math.hypot(x-player.x,y-player.y)<220&&n<25);
terminal={x,y,progress:0,life:TERM_LIFE};bonusToast('terminal','ТЕРМИНАЛ ДАННЫХ','Удерживай позицию','#05d9e8',2);sfx('hack');}
function startEvent(t){activeEvent={type:t,timer:t==='blackout'?20:25};
if(t==='blackout')bonusToast('moon','БЛЭКАУТ','Врагов +30%, опыта +50%','#b967ff',2);else bonusToast('wind','ШТОРМ ДАННЫХ','Магнит орбов x3','#76ff03',2);sfx('evo');}
function edgePos(){const s=Math.random()*4|0;
if(s===0)return[player.x+(Math.random()-.5)*VW,player.y-VH*.5-30];
if(s===1)return[player.x+VW*.5+30,player.y+(Math.random()-.5)*VH];
if(s===2)return[player.x+(Math.random()-.5)*VW,player.y+VH*.5+30];
return[player.x-VW*.5-30,player.y+(Math.random()-.5)*VH];}
function baseEnemy(x,y,type,over){
const e=Object.assign({x,y,type,hitFlash:0,frozen:0,poisoned:0,slowTimer:0,burn:0,orbitCd:0,
face:Math.random()*TAU,auraHit:0,seed:Math.random()*100,fuse:0,dashT:1+Math.random(),dashing:0,dashA:0,aimLock:0,orbA:Math.random()*TAU,orbR:210,healT:0,blockT:0},over);
e.maxHp=over.hp;return e;}
function corpDrop(){const n=4+Math.floor(wave/3),sm=BIOMES[currentBiome].speedMult,s=1+wave*.12;
const th=tierHp(wave),td=tierDmg(wave),tx=tierXp(wave);
for(let i=0;i<n&&enemies.length<MAX_E;i++){const[x,y]=edgePos();
enemies.push(baseEnemy(x,y,'elite',{r:16,hp:Math.round(40*s*th),speed:(50+wave*3)*sm,dmg:Math.round((12+wave*2)*td),xp:Math.max(1,Math.round((10+(wave/2|0))*tx)),color:'#ffd319',elite:true}));}
bonusToast('bell','ДЕСАНТ КОРПОРАЦИИ','Элитный отряд','#ff2a6d',2);sfx('alarm');shake=15;}
function gainLevels(){let g=0;while(player.xp>=player.xpNeeded&&g<50){player.xp-=player.xpNeeded;player.level++;
player.xpNeeded=Math.floor(player.xpNeeded*1.35)+2;if(player.level%5===0)perkQueue++;levelQueue++;g++;}}
function completeTerminal(){const gain=Math.floor(player.xpNeeded*.9);player.xp+=gain;runBonusCredits+=150;hackCount++;achProg('hacks',hackCount);
const a=spawnOrb(terminal.x,terminal.y-20,0,false,true);if(a)a.type='lvl';
const b=spawnOrb(terminal.x-20,terminal.y+10,Math.ceil(player.xpNeeded*.05),true,false);if(b)b.type='gold';
const c=spawnOrb(terminal.x+20,terminal.y+10,Math.ceil(player.xpNeeded*.05),true,false);if(c)c.type='gold';
burstAt(terminal.x,terminal.y,40,220,['#05d9e8','#76ff03','#ffd319']);shockwave(terminal.x,terminal.y,20,150,'#76ff03',.4,3);
bonusToast('check','ВЗЛОМ УСПЕШЕН','+'+gain+' XP, +150 ED','#76ff03',2);sfx('hackdone');terminal=null;gainLevels();}
let evKey='';
function updateEventHud(){const el=$('eventHud');let k='';
if(terminal)k='t'+Math.ceil(terminal.life)+'_'+Math.round(terminal.progress/TERM_CHANNEL*50);
else if(activeEvent)k=activeEvent.type+Math.ceil(activeEvent.timer);
if(k===evKey)return;evKey=k;
if(terminal){el.style.display='flex';el.innerHTML=icon('terminal',14)+`<span>ВЗЛОМ • <span>${Math.ceil(terminal.life)}с</span></span><div class="bar"><div class="fill" style="width:${terminal.progress/TERM_CHANNEL*100}%"></div></div>`;}
else if(activeEvent){el.style.display='flex';const b=activeEvent.type==='blackout';
el.innerHTML=icon(b?'moon':'wind',14)+`<span>${b?'БЛЭКАУТ':'ШТОРМ'} • <span>${Math.ceil(activeEvent.timer)}с</span></span>`;}
else el.style.display='none';}
function syncSettings(){$('sMusicOn').checked=settings.music;$('sMusicVol').value=Math.round(settings.musicVol*100);
$('sSfxVol').value=Math.round(settings.sfxVol*100);$('sShake').checked=settings.shake;$('sPart').value=String(settings.particles);
txt('vMusicOn',settings.music?'ВКЛ':'ВЫКЛ');txt('vMusicVol',Math.round(settings.musicVol*100)+'%');
txt('vSfxVol',Math.round(settings.sfxVol*100)+'%');txt('vShake',settings.shake?'ВКЛ':'ВЫКЛ');}
function bindSettings(){
$('sMusicOn').onchange=e=>{settings.music=e.target.checked;saveSettings();syncSettings();};
$('sMusicVol').oninput=e=>{settings.musicVol=e.target.value/100;saveSettings();syncSettings();};
$('sSfxVol').oninput=e=>{settings.sfxVol=e.target.value/100;saveSettings();syncSettings();};
$('sShake').onchange=e=>{settings.shake=e.target.checked;saveSettings();syncSettings();};
$('sPart').onchange=e=>{settings.particles=parseFloat(e.target.value);saveSettings();measureUI();};}
function pauseBtns(show){['resumeBtn','restartBtn','quitBtn'].forEach(i=>$(i).style.display=show?'':'none');$('settingsButtons').style.display=show?'none':'block';}
function pauseGame(){if(state!=='playing')return;state='paused';joy.active=false;hideOverlays();$('pausemenu').classList.add('show');
txt('pauseTitle','ПАУЗА');document.body.classList.add('state-paused');document.body.classList.remove('state-playing');pauseBtns(true);Music.stop();syncSettings();}
function resumePlay(){hideOverlays();state='playing';document.body.classList.add('state-playing');document.body.classList.remove('state-paused');$('abilities').classList.add('show');}
function resumeGame(){if(state!=='paused')return;resumePlay();if(actx)Music.start();}
function openSettings(){state='settings';txt('pauseTitle','НАСТРОЙКИ');hideOverlays();$('pausemenu').classList.add('show');syncSettings();pauseBtns(false);}
function closeSettings(){pauseBtns(true);showMenu();if(actx)Music.start();}
function quitToMenu(){pauseBtns(true);showMenu();if(actx)Music.start();}
function restartGame(){const k=player?player.charKey:'shooter';pauseBtns(true);ngPlus=0;dailyMode=false;startGame(k);}
function addCombo(){comboCount++;comboTimer=COMBO_TIMEOUT;const n=Math.floor(comboCount/10)+1;
if(n>comboMult){comboMult=n;if(n>comboMax)comboMax=n;sfx('combo_up');showCombo();}updateComboUI();}
function resetCombo(){if(comboMult>1)breakCombo();comboCount=0;comboMult=1;comboTimer=0;updateComboUI();}
function comboColor(m){return m<2?'#ffffff':m<3?'#ffd319':m<5?'#ff9e00':m<8?'#ff2a6d':'#b967ff';}
function showCombo(){const c=$('combo'),m=$('comboMult');m.textContent='x'+comboMult;m.style.color=comboColor(comboMult);
c.classList.remove('break');c.classList.add('show');clearTimeout(comboTO);comboTO=setTimeout(()=>{if(!c.classList.contains('break'))c.classList.remove('show');},1200);}
function breakCombo(){const c=$('combo');$('comboMult').textContent='BREAK';c.classList.add('break','show');sfx('combo_break');setTimeout(()=>c.classList.remove('show','break'),800);}
function updateComboUI(){const k=comboMult+'_'+Math.round(comboTimer/COMBO_TIMEOUT*50);if(k===comboKey)return;comboKey=k;
const el=$('combo-indicator');if(comboMult>1){el.style.display='flex';txt('comboMultSmall',comboMult);wid('comboTimerFill',comboTimer/COMBO_TIMEOUT*100+'%');}else el.style.display='none';}
function showMenu(){state='menu';dailyMode=false;hideOverlays();clearToast();$('menu').classList.add('show');
$('creditsMenu').innerHTML=icon('coin',20,'#ffd319')+credits+' ED';
$('eventHud').style.display='none';evKey='';$('perkHud').style.display='none';$('ngHud').style.display='none';$('bossbar').style.display='none';buildBoard();}
function buildBoard(){const b=$('board');if(!scores.length){b.innerHTML='<h3>// ТОП-5 ЗАБЕГОВ //</h3><div class="empty">Пока пусто... стань первым.</div>';return;}
let h='<h3>// ТОП-5 ЗАБЕГОВ //</h3>';scores.forEach((s,i)=>{const c=CHARACTERS[s.c];
h+=`<div class="row"><span class="pos">${i+1}.</span><span class="who">${icon(c?c.icon:'diamond',14)} ${c?c.name:'?'}</span><span class="t">${fmtTime(s.t)}</span><span>волна ${s.w}</span><span>${s.k} уб.</span></div>`;});b.innerHTML=h;}
function showCharSelect(){initAudio();sfx('select');state='charselect';hideOverlays();$('charselect').classList.add('show');
const g=$('charGrid');g.innerHTML='';
for(const k in CHARACTERS){const ch=CHARACTERS[k],w=WEAPONS[ch.weapon],un=unlockedChars.has(k);
const c=document.createElement('div');c.className='char-card'+(un?'':' locked');c.style.setProperty('--cc',ch.color);
if(un){c.innerHTML=`<div class="c-icon">${icon(ch.icon,46)}</div><div class="c-name" style="color:${ch.color}">${ch.name}</div><div class="c-desc">${ch.desc}</div><div class="c-weapon">${icon(w.icon,14)} ${w.name} ур.${ch.lvl}</div><div class="c-bonus">${ch.bonus}</div>`;c.onclick=()=>startGame(k);}
else{const r=ACHIEVEMENTS.find(a=>a.unlockChar===k);c.innerHTML=`<div class="c-icon" style="opacity:.3">${icon(ch.icon,46)}</div><div class="c-name" style="color:#666">???</div><div class="lock-icon">${icon('lock',40)}</div><div class="c-desc" style="color:#666">Взломай: ${r?r.name:'?'}</div>`;}
g.appendChild(c);}}
function showMarket(){initAudio();sfx('select');state='market';hideOverlays();$('market').classList.add('show');buildMarket();}
function showAch(){sfx('select');state='achievements';hideOverlays();$('achievements').classList.add('show');
$('achStats').innerHTML='<h3>// ОБЩАЯ СТАТИСТИКА //</h3>'+[['Всего игр',totalStats.games],['Всего убийств',totalStats.kills],['Всего времени',fmtTime(totalStats.time)],['Всего боссов',totalStats.bosses],['Побед',totalStats.victories],['Макс. NG+',totalStats.ngMax],['Достижений',Object.keys(achUnlocked).length+' / '+ACHIEVEMENTS.length]].map(r=>`<div class="stat-row"><span>${r[0]}:</span><span class="stat-val">${r[1]}</span></div>`).join('');
const g=$('achGrid');g.innerHTML='';
ACHIEVEMENTS.forEach(a=>{const un=achUnlocked[a.id],pr=Math.min(achProgress[a.id]||0,a.target);
const c=document.createElement('div');c.className='ach-card'+(un?' unlocked':' locked-ach');
c.innerHTML=`<div class="ach-icon">${icon(a.icon,26)}</div><div class="ach-name">${a.name}</div><div class="ach-desc">${a.desc}</div><div class="ach-progress">${pr} / ${a.target}</div><div class="ach-bar"><div class="ach-fill" style="width:${Math.min(100,pr/a.target*100)}%"></div></div><div class="ach-reward">+ ${a.reward}</div>${un?'<div class="ach-check">OK</div>':''}`;
g.appendChild(c);});}
function showDailyIntro(){dailyMod=dailyModifier();
$('dailyInfo').innerHTML=`<div style="font-size:18px;color:var(--purple);margin-bottom:10px">${icon('clock',22)} СЕГОДНЯ: ${todaySeed()}</div><div style="font-size:15px;color:var(--cyan);margin-bottom:10px">МОДИФИКАТОР: ${icon(dailyMod.icon,18)} ${dailyMod.name}</div><div style="font-size:13px;color:rgba(209,247,255,.7)">${dailyMod.desc}</div><div style="margin-top:14px;font-size:12px;color:var(--yellow)">Цель: волна 30 и победа над АРХИТЕКТОРОМ</div>`;
state='dailyintro';hideOverlays();$('dailyintro').classList.add('show');}
function startGame(key){try{
if(!unlockedChars.has(key))return;
initAudio();sfx('select');player=makePlayer(key);
enemies=[];bullets=[];xpOrbs=[];particles=[];eBullets=[];bosses=[];fx=[];grid.clear();
wave=1;waveTimer=0;waveDuration=25;gameTime=0;kills=0;bossKills=0;hackCount=0;
shake=0;damageFlash=0;whiteFlash=0;dmgBonusTimer=0;comboCount=0;comboMult=1;comboTimer=0;comboMax=1;comboKey='';
eventTimer=40;activeEvent=null;terminal=null;runBonusCredits=0;perkQueue=0;levelQueue=0;hitStop=0;achTick=0;abilityUsed=false;
joy.active=false;currentBiome=0;setBiomeHUD(0);abilityCooldowns={};abRefs={};prevLevel=player.level;
evolvedSet=new Set();achSeen=new Set();totalStats.games++;isVictory=false;
telemetry={kills:[],dps:[],damage:0};
document.body.classList.remove('ability-used');
hideOverlays();clearToast();pauseBtns(true);
$('bossbar').style.display='none';$('eventHud').style.display='none';evKey='';
$('dmgbonus').style.display='none';$('dmgbonus').__s=null;
$('combo').classList.remove('show','break');$('combo-indicator').style.display='none';
if(ngPlus>0){const n=$('ngHud');n.style.display='block';n.textContent='NG+'+ngPlus;}else $('ngHud').style.display='none';
const ch=CHARACTERS[key];$('charname').innerHTML=icon(ch.icon,14,ch.color)+`<span style="color:${ch.color}">${ch.name}</span>`;
updateWeaponsUI();buildAbilitiesUI();updatePerkHud();resumePlay();Music.start();
}catch(e){crash(e);}}
function endRunStats(){totalStats.kills+=kills;totalStats.time+=Math.floor(gameTime);totalStats.bosses+=bossKills;saveAch();}
function triggerVictory(){if(isVictory)return;isVictory=true;sfx('victory');
const earned=calcCredits()*(achUnlocked.ng3?2:1);credits+=earned;saveCredits();
totalStats.victories++;if(ngPlus>totalStats.ngMax)totalStats.ngMax=ngPlus;endRunStats();
achProg('victories',totalStats.victories);achProg('ngmax',totalStats.ngMax);
const t=Math.floor(gameTime);dailyMode?recordDaily(player.charKey,t,wave,kills):recordScore(player.charKey,t,wave,kills);
txt('vtime',fmtTime(t));txt('vlvl',player.level);txt('vkills',kills);txt('vcredits','+'+earned);txt('vng',ngPlus);
pauseBtns(true);state='victory';hideOverlays();clearToast();$('victory').classList.add('show');
setTimeout(()=>showReport(true),500);}
function gameOver(){if(state==='gameover')return;
pauseBtns(true);state='gameover';joy.active=false;sfx('explode');
let best=0;try{best=parseInt(localStorage.getItem('neon_best')||'0')||0;}catch(e){}
const t=Math.floor(gameTime);if(t>best){try{localStorage.setItem('neon_best',String(t));}catch(e){}}
endRunStats();
dailyMode?recordDaily(player.charKey,t,wave,kills):recordScore(player.charKey,t,wave,kills);
const earned=calcCredits()*(achUnlocked.ng3?2:1);credits+=earned;saveCredits();
txt('gcredits','+'+earned);txt('stime',fmtTime(t));txt('swave',wave);txt('slvl',player?player.level:1);txt('skills',kills);
txt('best',fmtTime(Math.max(best,t)));txt('scombo',comboMax);
hideOverlays();clearToast();$('gameover').classList.add('show');
setTimeout(()=>showReport(false),500);}
function fmtTime(s){s=Math.max(0,Math.floor(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function crash(err){console.error(err);txt('crashmsg',err&&err.message?err.message:'неизвестная ошибка');$('crashbox').classList.add('show');}
addEventListener('error',e=>{if(state==='playing')crash(e.error||e.message);});
function buildAbilitiesUI(){const c=$('abilities');c.innerHTML='';abRefs={};
ABILITIES.forEach(a=>{const s=document.createElement('div');s.className='aslot';
s.innerHTML=`<div class="cd"></div>${icon(a.icon,26)}<span class="cdtext"></span><span class="lvlreq">LVL ${a.unlockLvl}</span><span class="keyhint">SPACE</span>`;
c.appendChild(s);abRefs[a.key]={slot:s,cd:s.querySelector('.cd'),t:s.querySelector('.cdtext'),lr:s.querySelector('.lvlreq'),st:''};});
c.classList.add('show');}
function updateAbilitiesUI(){if(!player)return;
for(const a of ABILITIES){const r=abRefs[a.key];if(!r)continue;
const un=player.level>=a.unlockLvl,cd=abilityCooldowns[a.key]||0,rdy=un&&cd<=0,eff=a.cd*player.abilityCdMult;
const st=(un?1:0)+'|'+(rdy?1:0)+'|'+(a.key==='shield'&&player.shieldTime>0?1:0)+'|'+Math.ceil(cd)+'|'+Math.round(cd/eff*50);
if(st===r.st)continue;r.st=st;
r.slot.classList.toggle('locked',!un);r.slot.classList.toggle('ready',rdy);r.slot.classList.toggle('active',a.key==='shield'&&player.shieldTime>0);
if(!un){r.cd.style.setProperty('--cd','100%');r.t.textContent='';r.lr.style.display='block';}
else{r.lr.style.display='none';if(cd>0){r.cd.style.setProperty('--cd',cd/eff*100+'%');r.t.textContent=Math.ceil(cd)+'s';}
else{r.cd.style.setProperty('--cd','0%');r.t.textContent='';}}}}
function useAbility(){if(!player||state!=='playing')return false;
for(const a of ABILITIES){if(player.level<a.unlockLvl||(abilityCooldowns[a.key]||0)>0)continue;
a.run(player);abilityCooldowns[a.key]=a.cd*player.abilityCdMult;
if(!abilityUsed){abilityUsed=true;document.body.classList.add('ability-used');}return true;}return false;}
function checkEvolutions(){if(!player)return;
for(const k in EVOLUTIONS){if(evolvedSet.has(k))continue;const e=EVOLUTIONS[k];let ok=true;
for(const r in e.req){const have=(r in PASSIVES)?(player.passives[r]||0):(player.weapons[r]||0);if(have<e.req[r]){ok=false;break;}}
if(!ok||!player.weapons[e.from])continue;
delete player.weapons[e.from];player.weapons[k]=1;evolvedSet.add(k);
if(k==='laser')player.dmgMult*=1.5;
if(k==='minigun')player.fireRateMult*=.7;
if(k==='poison')player.poisonRadius=120;
if(k==='chainlightning')player.critChance+=.3;
if(k==='nuke'){player.aoeMult*=2;player.dmgMult*=1.3;}
pushToast(3,e.icon,'ЭВОЛЮЦИЯ: '+e.name,e.sub,e.color,3.2);sfx('evo');burst(e.color,70,400);shockwave(player.x,player.y,20,220,e.color,.5,4);shake=40;updateWeaponsUI();}}
function checkRunAch(){if(!player)return;
const t=Math.floor(gameTime),w=Object.keys(player.weapons).length;
for(const[k,v]of[['kills',kills],['time',t],['level',player.level],['bosses',bossKills],['weapons',w]]){
const id=k+v;if(!achSeen.has(id)){achProg(k,v);achSeen.add(id);}}
achProg('total_kills',totalStats.kills+kills);achProg('total_time',totalStats.time+t);}
const GATES={swarm:2,runner:2,spinner:3,splitter:4,elite:4,tank:5,bomber:6,warden:7,ghost:6,shooter:7,leech:9,dasher:8,sniper:8};
function pickType(w,m){
if(dailyMode&&dailyMod&&dailyMod.enemyMult&&dailyMod.enemyMult.eliteChance&&w>=4&&Math.random()<dailyMod.enemyMult.eliteChance)return'elite';
const r=Math.random();
for(const k in m)if(w>=GATES[k]&&r<m[k])return k;
return'grunt';}
function enemyStats(type,s,w){
const T={grunt:{r:12,hp:15*s,speed:55+w*3,dmg:8+w*2,xp:2+(w/3|0),color:'#ff2a6d'},
runner:{r:9,hp:8*s,speed:112+w*5,dmg:5+w,xp:3+(w/3|0),color:'#ff9e00'},
tank:{r:21,hp:70*s,speed:34+w*2,dmg:15+w*3,xp:7+(w/2|0),color:'#b967ff'},
shooter:{r:11,hp:20*s,speed:46+w*2,dmg:6+w,xp:4+(w/3|0),color:'#05d9e8',shootCd:2,shootTimer:1},
swarm:{r:7,hp:5*s,speed:132+w*6,dmg:4+w,xp:1+(w/4|0),color:'#ff71a5'},
elite:{r:17,hp:46*s,speed:52+w*3,dmg:12+w*2,xp:11+(w/2|0),color:'#ffd319',elite:true},
ghost:{r:13,hp:22*s,speed:62+w*3,dmg:10+w*2,xp:6+(w/3|0),color:'#d1f7ff',ghost:true,phaseTimer:3,phaseCd:3,visible:true},
sniper:{r:10,hp:24*s,speed:42+w*2,dmg:20+w*3,xp:9+(w/3|0),color:'#ff2a6d',sniper:true,shootCd:3,shootTimer:1.5,aiming:false},
spinner:{r:13,hp:26*s,speed:96+w*4,dmg:9+w*2,xp:6+(w/3|0),color:'#7df9ff',spin:true},
splitter:{r:18,hp:44*s,speed:48+w*2,dmg:10+w*2,xp:8+(w/2|0),color:'#76ff03',split:true},
shard:{r:7,hp:9*s,speed:138+w*5,dmg:6+w,xp:2+(w/4|0),color:'#c6ff6e'},
bomber:{r:15,hp:30*s,speed:74+w*3,dmg:16+w*3,xp:8+(w/2|0),color:'#ff9e00',bomber:true},
warden:{r:19,hp:78*s,speed:30+w*1.5,dmg:14+w*3,xp:12+(w/2|0),color:'#05d9e8',warden:true},
leech:{r:12,hp:26*s,speed:56+w*2,dmg:5+w,xp:12+(w/2|0),color:'#76ff03',leech:true},
dasher:{r:12,hp:28*s,speed:70+w*3,dmg:13+w*2,xp:9+(w/2|0),color:'#ff2a6d',dasher:true}};
const st=T[type]||T.grunt;
st.hp=Math.round(st.hp*tierHp(w));st.dmg=Math.round(st.dmg*tierDmg(w));st.xp=Math.max(1,Math.round(st.xp*tierXp(w)));
return st;}
function pushEnemy(x,y,type,s,w,dm){
const st=enemyStats(type,s,w);
const e=baseEnemy(x,y,type,st);
e.speed*=BIOMES[currentBiome].speedMult*dm;
if(type==='spinner')e.orbR=190+Math.random()*70;
enemies.push(e);return e;}
function spawnEnemy(){if(enemies.length>=MAX_E)return;
const[x,y]=edgePos(),s=1+wave*.12,type=pickType(wave,BIOMES[currentBiome].mix);
const dm=(dailyMode&&dailyMod&&dailyMod.enemyMult&&dailyMod.enemyMult.speed)||1;
pushEnemy(x,y,type,s,wave,dm);
if(type==='swarm'){const n=3+(Math.random()*3|0);
for(let i=1;i<n&&enemies.length<MAX_E;i++)pushEnemy(x+(Math.random()-.5)*60,y+(Math.random()-.5)*60,'swarm',s,wave,dm);
sfx('swarm');}}
function spawnBoss(){const tk=bossType(wave),tp=BOSS_TYPES[tk];
const s=1+wave*.34+(ngPlus>0?ngPlus*.45:0),n=tp.count||1,en=wave>=25;
for(let i=0;i<n;i++){const hp=Math.round(2600*s*tp.hpMult*(en?1.6:1));
const b=baseEnemy(player.x+(n>1?(i?90:-90):0),player.y-VH*.4-i*40,'boss',{
r:tp.r,hp,speed:tp.speed,dmg:(25+wave*3)*tp.dmg,xp:Math.floor((90+wave*16)*tp.xpMult),color:tp.color});
Object.assign(b,{bossType:tk,glyph:tp.glyph,enhanced:en,name:tp.name+(en?' [УСИЛЕН]':''),
shootTimer:1.4,shootCd:tk==='sniper'?1.5:tk==='twins'?1.8:2.5,chargeTimer:2.4,charging:false,chargeTarget:null,
spiral:i*Math.PI,phase:0,phaseInv:0,armor:2+wave*.4,link:i});
bosses.push(b);enemies.push(b);}
sfx(tp.sound);shake=25;$('bossbar').style.display='block';
$('bossname').innerHTML=icon(bossIcon(bosses[0].glyph),16,'#ff2a6d')+`<span>${bosses[0].name}</span>`;
pushToast(2,bossIcon(tk),bosses[0].name,'БРОНИРОВАН • 3 ФАЗЫ','#ff2a6d');}
function nearest(range){let best=null,bd=range*range;
forNear(player.x,player.y,range,e=>{if(e.dead||(e.ghost&&!e.visible))return;const dx=e.x-player.x,dy=e.y-player.y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=e;}});return best;}
function shoot(x,y,vx,vy,dmg,type,echo){if(bullets.length>=MAX_B)return;
const crit=Math.random()<player.critChance;
bullets.push({x,y,vx,vy,dmg:crit?dmg*player.critMult:dmg,life:1.2,pierce:player.pierce,hit:new Set(),type,crit});
if(crit&&detail)for(let i=0;i<4;i++)particles.push({x,y,vx:-vx*.12+(Math.random()-.5)*50,vy:-vy*.12+(Math.random()-.5)*50,life:.22,color:'#ffd319',size:2,trail:true});
if(!echo&&player.perks.echo&&Math.random()<.15&&bullets.length<MAX_B){
const a=Math.atan2(vy,vx)+.18,s=Math.hypot(vx,vy),c2=Math.random()<player.critChance;
bullets.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,dmg:c2?dmg*player.critMult:dmg,life:1.2,pierce:player.pierce,hit:new Set(),type,crit:c2,echo:true});}}
function segDist(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;
if(!l)return Math.hypot(px-x1,py-y1);
let t=((px-x1)*dx+(py-y1)*dy)/l;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(x1+t*dx),py-(y1+t*dy));}
function recoil(a,f){player.kickX-=Math.cos(a)*f;player.kickY-=Math.sin(a)*f;player.aim=a;}
function dronePos(i){const a=gameTime*2.5+i*2.094;return[player.x+Math.cos(a)*60,player.y+Math.sin(a)*60,a];}
function updateDrones(dt){
if(!player.perks.orbit)return;
for(let i=0;i<3;i++){
player.droneCd[i]-=dt;
if(player.droneCd[i]>0)continue;
const[ox,oy]=dronePos(i);
let best=null,bd=DRONE_RANGE*DRONE_RANGE;
forNear(ox,oy,DRONE_RANGE,e=>{if(e.dead||(e.ghost&&!e.visible))return;
const dx=e.x-ox,dy=e.y-oy,d2=dx*dx+dy*dy;if(d2<bd){bd=d2;best=e;}});
if(!best){player.droneCd[i]=.12;continue;}
player.droneCd[i]=DRONE_CD/player.fireRateMult;
const a=Math.atan2(best.y-oy,best.x-ox);
if(bullets.length<MAX_B)bullets.push({x:ox,y:oy,vx:Math.cos(a)*480,vy:Math.sin(a)*480,
dmg:player.dmg*player.dmgMult*DRONE_DMG,life:.7,pierce:0,hit:new Set(),type:'drone',crit:false});
tracer(ox,oy,a,30,'#7df9ff',1.6);muzzle(ox,oy,a,9,'#05d9e8');sfx('drone');}}
function fireWeapon(type,lvl,dt){
const P=player;P.weaponCd[type]=(P.weaponCd[type]||0)-dt;if(P.weaponCd[type]>0)return;
const aim=t=>t?Math.atan2(t.y-P.y,t.x-P.x):Math.atan2(P.lastDy,P.lastDx);
if(type==='pistol'){
P.weaponCd[type]=.5*Math.pow(.88,lvl-1)*P.fireRateMult;const t=nearest(P.range);if(!t)return;
const a=aim(t),n=1+Math.floor(lvl/3)+P.projectiles-1;
for(let i=0;i<n;i++){const q=a+(i-(n-1)/2)*.12,mx=P.x+Math.cos(q)*16,my=P.y+Math.sin(q)*16;
shoot(mx,my,Math.cos(q)*500,Math.sin(q)*500,P.dmg*P.dmgMult,'pistol');
tracer(mx,my,q,86,'#05d9e8',1.6);muzzle(mx,my,q,13,'#7df9ff');}
recoil(a,2.2);shells(P.x,P.y,a,1);sfx('shoot');}
else if(type==='shotgun'){
P.weaponCd[type]=.9*Math.pow(.9,lvl-1)*P.fireRateMult;
const a=aim(nearest(P.range*.7)),n=3+lvl;
for(let i=0;i<n;i++){const q=a+(i/(n-1)-.5)*.6+(Math.random()-.5)*.05,mx=P.x+Math.cos(q)*15,my=P.y+Math.sin(q)*15;
shoot(mx,my,Math.cos(q)*420,Math.sin(q)*420,P.dmg*.7*P.dmgMult,'shotgun');
tracer(mx,my,q,44+Math.random()*16,'#ff9e00',2);}
smokeCone(P.x+Math.cos(a)*14,P.y+Math.sin(a)*14,a,.34,74,'#ffd319');
muzzle(P.x+Math.cos(a)*16,P.y+Math.sin(a)*16,a,18,'#ffd319');
recoil(a,3.4);shells(P.x,P.y,a,2);sfx('shoot');}
else if(type==='garlic'){
P.weaponCd[type]=.6*Math.pow(.9,lvl-1)*P.fireRateMult;
const R=60+lvl*15,dmg=P.dmg*.4*P.dmgMult*(1+lvl*.2);
shockwave(P.x,P.y,R*.5,R,'#76ff03',.36,3);
addFx({kind:'aura',x:P.x,y:P.y,r:R,life:.3,max:.3,color:'#76ff03'});
forNear(P.x,P.y,R+80,e=>{if(e.dead||(e.ghost&&!e.visible))return;
const dx=e.x-P.x,dy=e.y-P.y,rr=R+e.r;if(dx*dx+dy*dy<rr*rr){damageEnemy(e,dmg);e.auraHit=.22;}});}
else if(type==='lightning'||type==='chainlightning'){
const ch=type==='chainlightning';
P.weaponCd[type]=(ch?.8:1.2*Math.pow(.88,lvl-1))*P.fireRateMult;
const n=ch?6+(Math.random()*3|0):2+lvl,dmg=P.dmg*(ch?2:1.5)*P.dmgMult,reach=ch?180:150;
let t=nearest(P.range*(ch?1.8:1.5));if(!t)return;
const hit=new Set();let cur={x:P.x,y:P.y};
for(let i=0;i<n&&t;i++){
damageEnemy(t,dmg*(ch?Math.pow(.75,i)*P.critMult:Math.pow(.8,i)));
boltFx(cur.x,cur.y,t.x,t.y,ch?3.2*(1-i*.06):3.4,i*.05);
spark(t.x,t.y,'#e0ffff',10);
hit.add(t);cur=t;
let best=null,bd=reach*reach;
forNear(cur.x,cur.y,reach,e=>{if(hit.has(e)||e.dead||(e.ghost&&!e.visible))return;
const dx=e.x-cur.x,dy=e.y-cur.y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=e;}});
t=best;}
recoil(Math.atan2(cur.y-P.y,cur.x-P.x),1.2);sfx('lightning');}
else if(type==='missile'||type==='nuke'){
const nk=type==='nuke';P.weaponCd[type]=(nk?2:1.5*Math.pow(.9,lvl-1))*P.fireRateMult;
const t=nearest(P.range*(nk?2.5:2));if(!t)return;const a=aim(t),sp=nk?180:200;
bullets.push({x:P.x,y:P.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dmg:P.dmg*(nk?4:2)*P.dmgMult,life:nk?4:3,pierce:99,
hit:new Set(),type,target:t,homing:nk?.08:.05+lvl*.01,aoe:nk?120*P.aoeMult:(50+lvl*10)*P.aoeMult,puff:0});
muzzle(P.x+Math.cos(a)*16,P.y+Math.sin(a)*16,a,nk?20:15,nk?'#ffd319':'#ff9e00');
recoil(a,nk?3:2);sfx('shoot');}
else if(type==='laser'){
P.weaponCd[type]=.05;const t=nearest(P.range*1.5);
if(!t){P.laserHold=0;return;}
P.laserHold+=.05;P.laserBurn-=.05;
const dmg=P.dmg*P.dmgMult*.8,jit=Math.min(3.2,Math.max(0,P.laserHold-1)*2.2);
const tx=t.x+(Math.random()-.5)*jit,ty=t.y+(Math.random()-.5)*jit;
addFx({kind:'beam',x:P.x,y:P.y,x2:tx,y2:ty,life:.09,max:.09});
if(P.laserBurn<=0){P.laserBurn=.1;addFx({kind:'burn',x:t.x,y:t.y,color:'#ff2a6d',life:.3,max:.3});}
forNear(P.x,P.y,P.range*1.5+80,e=>{if(e.dead||(e.ghost&&!e.visible))return;
if(segDist(e.x,e.y,P.x,P.y,t.x,t.y)<e.r+8)damageEnemy(e,dmg);});
P.aim=Math.atan2(t.y-P.y,t.x-P.x);sfx('laser');}
else if(type==='minigun'){
P.weaponCd[type]=.04*P.fireRateMult;
const t=nearest(P.range),base=aim(t),a=base+(Math.random()-.5)*.22;
const jx=(Math.random()-.5)*3,jy=(Math.random()-.5)*3,mx=P.x+Math.cos(a)*17+jx,my=P.y+Math.sin(a)*17+jy;
shoot(mx,my,Math.cos(a)*560,Math.sin(a)*560,P.dmg*.5*P.dmgMult,'minigun');
tracer(mx,my,a,30,'#ff9e00',1.4);
if(Math.random()<.35)muzzle(mx,my,a,10,'#ffd319');
if(Math.random()<.5)shells(P.x,P.y,base,1);
recoil(base,.5);sfx('shoot');}
else if(type==='poison'){
P.weaponCd[type]=.3*P.fireRateMult;
const R=P.poisonRadius||120,dmg=P.dmg*.3*P.dmgMult;
shockwave(P.x,P.y,R*.62,R,'#76ff03',.4,2);
for(let i=0;i<7;i++){const a=Math.random()*TAU,r=Math.random()*R;
particles.push({x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r,vx:(Math.random()-.5)*20,vy:-10-Math.random()*20,life:.8+Math.random()*.4,color:'#76ff03',size:4+Math.random()*4,glow:'#76ff03'});}
forNear(P.x,P.y,R+80,e=>{if(e.dead||(e.ghost&&!e.visible))return;
const dx=e.x-P.x,dy=e.y-P.y,rr=R+e.r;if(dx*dx+dy*dy<rr*rr){damageEnemy(e,dmg);e.poisoned=2;e.slowTimer=2;e.auraHit=.22;}});}}
function damageEnemy(e,dmg){
if(e.dead||(e.ghost&&!e.visible))return;
if(dmgBonusTimer>0)dmg*=2;
if(e.type==='boss'){
if(e.phaseInv>0){spark(e.x,e.y,'#ffd319',9);return;}
dmg*=player.bossDmgMult;
dmg=Math.max(1,dmg-e.armor);
dmg=Math.min(dmg,e.maxHp*.035);
}else if(e.warden)dmg*=.55;
if(player.perks.adren&&player.hp<player.maxHp*.5)dmg*=1.2;
if(player.perks.burn)e.burn=3;
if(player.perks.cryo)e.slowTimer=Math.max(e.slowTimer,1);
e.hp-=dmg;e.hitFlash=.1;recDmg(dmg);
particles.push({x:e.x,y:e.y-e.r,vx:0,vy:-40,life:.6,color:'#ffd319',size:0,text:Math.floor(dmg)});
if(e.type==='boss')checkBossPhase(e);
if(e.hp<=0){e.dead=true;killEnemy(e);}}
function checkBossPhase(e){
const f=e.hp/e.maxHp;
const want=f<=.33?2:f<=.66?1:0;
if(want>e.phase){
e.phase=want;e.phaseInv=.9;e.speed*=1.16;e.shootCd*=.8;
shockwave(e.x,e.y,e.r*.7,e.r*4.2,'#ffd319',.6,6);
shockwave(e.x,e.y,e.r*.4,e.r*2.6,'#ffffff',.4,3);
burstAt(e.x,e.y,44,320,['#ffd319','#ff2a6d','#ffffff']);
shake=Math.max(shake,26);sfx('phase');
const ringN=14+e.phase*6;
for(let j=0;j<ringN&&eBullets.length<MAX_EB;j++){const a=j/ringN*TAU;
eBullets.push({x:e.x,y:e.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,dmg:e.dmg*.4,life:3,r:7});}
pushToast(2,'burn',e.name+' — ФАЗА '+(e.phase+1),'УСКОРЕН • НЕУЯЗВИМ 0.9с','#ffd319');}}
function spawnOrb(x,y,xp,elite,boss){if(xpOrbs.length>=MAX_O)return null;
const r=Math.random(),L=player?player.luckMult:1;let type='xp';
if(boss)type=r<.3?'gold':r<.5?'hp':r<.65?'lvl':r<.85?'dmg':'gold';
else if(elite){if(r<.25*L)type='gold';else if(r<.4*L)type='hp';else if(r<.48*L)type='lvl';else if(r<.65*L)type='dmg';}
else{if(r<.03*L)type='gold';else if(r<.05*L)type='hp';else if(r<.055*L)type='lvl';else if(r<.08*L)type='dmg';}
const o={x,y,val:xp,type,dead:false};xpOrbs.push(o);return o;}
function bomberBlast(e){
const R=118;
shockwave(e.x,e.y,14,R,'#ff9e00',.45,5);shockwave(e.x,e.y,8,R*.6,'#ffd319',.3,3);
shards(e.x,e.y,10,'#ff9e00');burstAt(e.x,e.y,34,300,['#ff9e00','#ffd319','#ff2a6d']);
sfx('explode');shake=Math.max(shake,18);
const dx=player.x-e.x,dy=player.y-e.y;
if(dx*dx+dy*dy<(R+player.r)**2)damagePlayer(Math.max(6,e.dmg*1.5));}
function killEnemy(e){
sfx('kill');recKill();kills++;if(e.type==='boss')bossKills++;addCombo();
if(player.perks.vamp&&Math.random()<.05)player.hp=Math.min(player.maxHp,player.hp+1);
burstAt(e.x,e.y,e.type==='boss'?55:e.elite?22:e.type==='tank'?18:9,200,[e.elite?'#ffd319':e.color]);
if(detail)shards(e.x,e.y,e.type==='boss'?14:e.elite?8:5,e.elite?'#ffd319':e.color);
if(e.bomber)bomberBlast(e);
if(e.split&&enemies.length<MAX_E-2){
const s=1+wave*.12,dm=(dailyMode&&dailyMod&&dailyMod.enemyMult&&dailyMod.enemyMult.speed)||1;
for(let i=0;i<2;i++){const a=Math.random()*TAU;
const c=pushEnemy(e.x+Math.cos(a)*16,e.y+Math.sin(a)*16,'shard',s,wave,dm);
c.hp=c.maxHp=Math.max(4,e.maxHp*.3);}
shockwave(e.x,e.y,8,44,'#76ff03',.3,2);sfx('split');}
if(e.type==='boss'){
shake=34;hitStopMs(70);sfx('explode');whiteFlash=.12;
shockwave(e.x,e.y,20,e.r*4,'#ffd319',.6,6);shockwave(e.x,e.y,10,e.r*2.4,'#ffffff',.4,3);
const i=bosses.indexOf(e);if(i>=0)bosses.splice(i,1);
if(!bosses.length)$('bossbar').style.display='none';
else $('bossname').innerHTML=icon(bossIcon(bosses[0].glyph),16,'#ff2a6d')+`<span>${bosses[0].name}</span>`;
for(let k=0;k<10;k++)spawnOrb(e.x+(Math.random()-.5)*50,e.y+(Math.random()-.5)*50,Math.ceil(e.xp/10),false,true);
const o=spawnOrb(e.x,e.y-20,0,false,true);if(o)o.type='lvl';
const o2=spawnOrb(e.x+24,e.y+16,0,false,true);if(o2)o2.type='dmg';
if(e.bossType==='architect')triggerVictory();}
else if(e.elite){const n=2+(Math.random()*2|0);for(let k=0;k<n;k++)spawnOrb(e.x+(Math.random()-.5)*30,e.y+(Math.random()-.5)*30,Math.ceil(e.xp/n),true,false);}
else spawnOrb(e.x,e.y,e.xp,false,false);}
function orbEffect(o){
const m=comboMult,xm=player.xpMult*xpMult();
if(o.type==='xp'){player.xp+=o.val*m*xm;sfx('xp');}
else if(o.type==='gold'){const g=Math.floor(o.val*5*m*xm);player.xp+=g;sfx('orb_gold');bonusToast('diamond','+'+g+' XP','ЗОЛОТОЙ ОРБ','#ffd319',1);burst('#ffd319',18,150);}
else if(o.type==='hp'){const h=Math.floor(player.maxHp*.2);player.hp=Math.min(player.maxHp,player.hp+h);sfx('orb_hp');bonusToast('heart','+'+h+' HP','ОРБ ЗДОРОВЬЯ','#ff2a6d',1);burst('#ff2a6d',14,100);}
else if(o.type==='lvl'){const g=Math.max(1,Math.round(player.xpNeeded*LVL_ORB_FRAC));player.xp+=g;
sfx('orb_lvl');pushToast(2,'star','ОРБ УРОВНЯ','+'+g+' XP ('+Math.round(LVL_ORB_FRAC*100)+'% уровня)','#b967ff');burst('#b967ff',20,180);}
else{dmgBonusTimer=30;sfx('orb_dmg');bonusToast('swordup','УРОН x2','30 секунд','#76ff03',1);$('dmgbonus').style.display='flex';burst('#76ff03',22,150);}}
function damagePlayer(d){
if(state!=='playing'||!player||player.invuln>0)return;
player.hp-=Math.max(1,d-player.armor);player.invuln=.3;damageFlash=.3;shake=Math.max(shake,8);
sfx('hurt');resetCombo();if(player.hp<=0)gameOver();}
function genUpgrades(){const pool=[];
for(const k in WEAPONS){const w=WEAPONS[k];if(w.evo)continue;
let gone=false;for(const e in EVOLUTIONS)if(evolvedSet.has(e)&&EVOLUTIONS[e].from===k){gone=true;break;}
if(gone)continue;
const cur=player.weapons[k]||0;
if(cur<w.maxLvl)pool.push({isNew:!cur,name:w.name+(cur?' ур.'+(cur+1):''),icon:w.icon,desc:w.desc+(cur?' (улучшение)':' (новое!)'),tag:cur?'АПГРЕЙД':'НОВОЕ',apply:()=>{player.weapons[k]=cur+1;}});}
for(const k in PASSIVES){const cur=player.passives[k]||0;
if(cur<PASSIVES[k].max)pool.push({isNew:!cur,name:PASSIVES[k].name+(cur?' ур.'+(cur+1):''),icon:PASSIVES[k].icon,desc:PASSIVES[k].desc,tag:cur?'АПГРЕЙД':'НОВОЕ',apply:()=>{player.passives[k]=cur+1;applyPassive(k);recalcMagnet();}});}
return pool.sort(()=>Math.random()-.5).slice(0,3);}
function applyPassive(k){const p=player;
if(k==='might')p.dmgMult*=1.15;
else if(k==='speed')p.speedMult*=1.1;
else if(k==='maxhp'){p.maxHp+=20;p.hp=Math.min(p.maxHp,p.hp+20);}
else if(k==='firerate')p.fireRateMult*=.96;
else if(k==='regen')p.regen+=.5;
else if(k==='crit')p.critChance+=.05;
else if(k==='armor')p.armor+=1;}
function recalcMagnet(p){p=p||player;if(!p||!p.passives)return;
let m=1;const ml=p.passives.magnet||0;if(ml)m*=1+ml*.5;
const mm=marketLevels.magnet||0;if(mm)m*=1+.1*mm;
if(p.perks&&p.perks.vacuum)m*=2;p.magnetRange=80*m;}
function showLevelUp(){state='levelup';const c=$('options');c.innerHTML='';
const done=()=>{sfx('lvl');resumePlay();updateWeaponsUI();updateAbilitiesUI();checkEvolutions();};
const opts=genUpgrades();
if(!opts.length){const d=document.createElement('div');d.className='opt';
d.innerHTML=`<div class="ic">${icon('heart',36)}</div><div class="nm">+50 HP</div><div class="ds">Всё прокачано</div><div class="tag">БОНУС</div>`;
d.onclick=()=>{player.maxHp+=50;player.hp=Math.min(player.maxHp,player.hp+50);done();};c.appendChild(d);}
else opts.forEach(o=>{const d=document.createElement('div');d.className='opt'+(o.isNew?' new':'');
d.innerHTML=`<div class="ic">${icon(o.icon,36)}</div><div class="nm">${o.name}</div><div class="ds">${o.desc}</div><div class="tag">${o.tag}</div>`;
d.onclick=()=>{o.apply();done();};c.appendChild(d);});
hideOverlays();$('levelup').classList.add('show');}
function openPerkMenu(){
const left=PERKS.filter(p=>!player.perksTaken.includes(p.id));
if(!left.length){perkQueue=0;player.hp=Math.min(player.maxHp,player.hp+30);resumePlay();return;}
state='perks';const c=$('perkOptions');c.innerHTML='';
left.slice().sort(()=>Math.random()-.5).slice(0,3).forEach(pk=>{
const d=document.createElement('div');d.className='opt new';
d.innerHTML=`<div class="ic">${icon(pk.icon,36)}</div><div class="nm">${pk.name}</div><div class="ds">${pk.desc}</div><div class="tag">ИМПЛАНТ</div>`;
d.onclick=()=>{pk.apply(player);player.perksTaken.push(pk.id);perkQueue=Math.max(0,perkQueue-1);achProg('perks',player.perksTaken.length);
sfx('evo');updatePerkHud();recalcMagnet();resumePlay();};
c.appendChild(d);});
hideOverlays();$('perkmenu').classList.add('show');}
function updatePerkHud(){const el=$('perkHud');
if(!player||!player.perksTaken.length){el.style.display='none';return;}
el.style.display='flex';el.innerHTML=player.perksTaken.map(id=>{const p=PERKS.find(x=>x.id===id);return p?icon(p.icon,16):'';}).join('');}
function updateWeaponsUI(){const c=$('weapons');c.innerHTML='';if(!player)return;
for(const k in player.weapons){const w=WEAPONS[k],d=document.createElement('div');
d.className='wslot'+(w.evo?' evo':'');d.innerHTML=icon(w.icon,24)+`<span class="lvl">${player.weapons[k]}</span>`;c.appendChild(d);}}
function showReport(won){
if(state!=='gameover'&&state!=='victory')return;
const t=Math.floor(gameTime);
txt('rrSubtitle',won?'ПОБЕДА • ПРОТОКОЛ ВЫПОЛНЕН':'ЗАБЕГ ЗАВЕРШЁН');
txt('rrTime',fmtTime(t));txt('rrKills',kills);txt('rrLevel',player?player.level:1);
txt('rrDps',t>0?Math.floor(telemetry.damage/t):0);txt('rrCombo','x'+comboMax);
txt('rrCredits','+'+calcCredits()*(achUnlocked.ng3?2:1));
const b=$('rrBuild');b.innerHTML='';
const tag=(s,cls)=>{const d=document.createElement('div');d.className='tag'+(cls?' '+cls:'');d.textContent=s;b.appendChild(d);};
if(player){
for(const k in player.weapons)tag(WEAPONS[k].name+' ур.'+player.weapons[k],WEAPONS[k].evo?'evo':'');
for(const k in player.passives)tag(PASSIVES[k].name+' ур.'+player.passives[k]);
for(const id of player.perksTaken){const p=PERKS.find(x=>x.id===id);if(p)tag(p.name,'perk');}
if(ngPlus>0)tag('NG+'+ngPlus,'perk');}
$('runreport').classList.add('show');
chart('rrKillsChart',telemetry.kills,'#ff2a6d','убийств/10с');
chart('rrDpsChart',telemetry.dps.map(v=>Math.round(v/10)),'#05d9e8','DPS');}
function chart(id,data,color,label){
const c=$(id);if(!c)return;
const W=c.width=Math.max(200,c.clientWidth||420),H=c.height=Math.max(60,c.clientHeight||120);
const g=c.getContext('2d');g.clearRect(0,0,W,H);
g.strokeStyle='rgba(5,217,232,.2)';g.lineWidth=1;
for(let i=1;i<4;i++){const y=H*i/4;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
if(!data.length){g.fillStyle='rgba(209,247,255,.4)';g.font='11px monospace';g.textAlign='center';g.fillText('нет данных',W/2,H/2);return;}
const max=Math.max(...data,1),step=W/Math.max(data.length-1,1);
g.strokeStyle=color;g.lineWidth=2;g.beginPath();
data.forEach((v,i)=>{const x=i*step,y=H-v/max*(H-10)-5;i?g.lineTo(x,y):g.moveTo(x,y);});
g.stroke();g.fillStyle=color;
data.forEach((v,i)=>{const x=i*step,y=H-v/max*(H-10)-5;g.beginPath();g.arc(x,y,3,0,TAU);g.fill();});
g.fillStyle='rgba(209,247,255,.55)';g.font='11px monospace';g.textAlign='right';g.fillText('макс: '+max+' '+label,W-8,14);}
let last=performance.now();
const ANIM={playing:1,menu:1,charselect:1,achievements:1,settings:1,market:1,dailyintro:1};
function loop(now){
const ms=now-last,dt=Math.min(ms/1000,.05);last=now;
frameEMA+=(ms-frameEMA)*.05;
if(frameEMA>26){slowT+=ms;fastT=0;}else if(frameEMA<18){fastT+=ms;slowT=0;}else{slowT=0;fastT=0;}
if(slowT>1500&&renderScale>.6){renderScale=Math.max(.6,renderScale-.15);slowT=0;resizeCanvas();}
else if(fastT>4000&&renderScale<1){renderScale=Math.min(1,renderScale+.15);fastT=0;resizeCanvas();}
if(hitStop>0){hitStop-=ms;if(hitStop>0){requestAnimationFrame(loop);return;}}
try{if(state==='playing')update(dt);}catch(err){crash(err);state='paused';}
if(ANIM[state])renderT=now/1000;
if(ANIM[state]||state!==lastRenderState){try{render(renderT);}catch(err){console.error(err);}lastRenderState=state;}
$('pauseBtn').classList.toggle('show',state==='playing');
requestAnimationFrame(loop);}
function bossAI(e,dt,px,py,d2){
if(e.phaseInv>0)e.phaseInv=Math.max(0,e.phaseInv-dt);
if(e.frozen>0)return;
const chase=(m=1)=>{const a=Math.atan2(py-e.y,px-e.x);e.x+=Math.cos(a)*e.speed*m*dt;e.y+=Math.sin(a)*e.speed*m*dt;};
const ring=(n,sp,dm,r,life)=>{for(let j=0;j<n&&eBullets.length<MAX_EB;j++){const a=j/n*TAU;
eBullets.push({x:e.x,y:e.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dmg:e.dmg*dm,life,r});}};
e.shootTimer-=dt;
if(e.bossType==='architect'){chase(1+e.phase*.12);
if(e.shootTimer<=0){e.shootTimer=Math.max(.9,2-e.phase*.4);const ph=Math.floor(gameTime/9)%3;
if(ph===0)ring(24+e.phase*8,180+e.phase*30,.5,7,3);
else if(ph===1){for(let j=0;j<8+e.phase*4&&eBullets.length<MAX_EB;j++){const a=Math.random()*TAU;
eBullets.push({x:e.x,y:e.y,vx:Math.cos(a)*250,vy:Math.sin(a)*250,dmg:e.dmg*.7,life:2.5,r:8});}}
else{const base=Math.atan2(py-e.y,px-e.x),n=12+e.phase*4;
for(let j=0;j<n&&eBullets.length<MAX_EB;j++){const a=base+(j-n/2)*.12;
eBullets.push({x:e.x,y:e.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,dmg:e.dmg*.6,life:2,r:6});}}
shockwave(e.x,e.y,e.r*.6,e.r*1.7,'#b967ff',.35,3);sfx('boss_architect');}}
else if(e.bossType==='normal'){chase(1+e.phase*.15);
if(e.shootTimer<=0){e.shootTimer=Math.max(.8,e.shootCd-e.phase*.5);ring((e.enhanced?20:12)+e.phase*6,150+e.phase*25,.4,6,3);
shockwave(e.x,e.y,e.r*.5,e.r*1.4,'#ff2a6d',.3,3);sfx('shoot');}}
else if(e.bossType==='twins'){e.spiral+=dt*(2+e.phase);chase(1+e.phase*.15);
if(e.shootTimer<=0){e.shootTimer=Math.max(.7,e.shootCd-e.phase*.4);
for(let j=0;j<8+e.phase*3&&eBullets.length<MAX_EB;j++){const a=e.spiral+j/(8+e.phase*3)*TAU;
eBullets.push({x:e.x,y:e.y,vx:Math.cos(a)*180,vy:Math.sin(a)*180,dmg:e.dmg*.35,life:2.5,r:5});}sfx('shoot');}}
else if(e.bossType==='tank'){
e.chargeTimer-=dt;
if(e.charging){if(e.chargeTarget){const a=Math.atan2(e.chargeTarget.y-e.y,e.chargeTarget.x-e.x);
e.x+=Math.cos(a)*e.speed*(4+e.phase)*dt;e.y+=Math.sin(a)*e.speed*(4+e.phase)*dt;
if(Math.random()<.4)smokePuff(e.x-Math.cos(a)*e.r,e.y-Math.sin(a)*e.r,'#7df9ff');}
if(e.chargeTimer<=0){e.charging=false;e.chargeTimer=Math.max(1,2.4-e.phase*.6);}}
else{chase(1+e.phase*.1);if(e.chargeTimer<=0){e.charging=true;e.chargeTimer=1.5;e.chargeTarget={x:px,y:py};shake=Math.max(shake,15);
shockwave(e.x,e.y,e.r*.7,e.r*1.6,'#ff9e00',.4,4);}}
if(e.shootTimer<=0&&!e.charging){e.shootTimer=Math.max(1.6,4-e.phase);ring((e.enhanced?16:10)+e.phase*5,120,.5,8,3);sfx('shoot');}}
else{if(d2<40000){const a=Math.atan2(e.y-py,e.x-px);e.x+=Math.cos(a)*e.speed*1.5*dt;e.y+=Math.sin(a)*e.speed*1.5*dt;}
else if(d2>90000)chase(1+e.phase*.15);
if(e.shootTimer<=0&&d2<230000){e.shootTimer=Math.max(.6,e.shootCd-e.phase*.35);
const base=Math.atan2(py-e.y,px-e.x),n=(e.enhanced?7:5)+e.phase*2;
for(let j=0;j<n&&eBullets.length<MAX_EB;j++){const a=base+(j-(n-1)/2)*.15;
eBullets.push({x:e.x,y:e.y,vx:Math.cos(a)*350,vy:Math.sin(a)*350,dmg:e.dmg*.6,life:2.5,r:6,sniper:true});}
muzzle(e.x+Math.cos(base)*e.r,e.y+Math.sin(base)*e.r,base,16,'#ff2a6d');
sfx('sniper');addFx({kind:'aim',x:e.x,y:e.y,x2:px,y2:py,life:.22,max:.22});}}}
function enemyAI(e,dt,px,py,d2){
const want=Math.atan2(py-e.y,px-e.x);
e.face=angLerp(e.face,want,Math.min(1,dt*(e.type==='tank'||e.warden?3:12)));
if(e.burn>0){e.burn-=dt;const bd=player.dmg*.25*dt*(dmgBonusTimer>0?2:1);e.hp-=bd;recDmg(bd);
if(Math.random()<dt*6)particles.push({x:e.x+(Math.random()-.5)*e.r,y:e.y-Math.random()*e.r,vx:0,vy:-40,life:.4,color:'#ff9e00',size:2,glow:'#ff9e00'});
if(e.hp<=0){e.dead=true;killEnemy(e);return;}}
if(e.ghost){e.phaseTimer-=dt;if(e.phaseTimer<=0){e.visible=!e.visible;e.phaseTimer=e.phaseCd;
if(!e.visible){burstAt(e.x,e.y,6,40,['#d1f7ff']);sfx('ghost');}}}
if(e.leech){
e.healT-=dt;
const keep=250;
if(d2<keep*keep*.6){const a=Math.atan2(e.y-py,e.x-px);e.x+=Math.cos(a)*e.speed*dt;e.y+=Math.sin(a)*e.speed*dt;}
else if(d2>keep*keep){e.x+=Math.cos(want)*e.speed*dt;e.y+=Math.sin(want)*e.speed*dt;}
if(e.healT<=0){e.healT=.5;let healed=0;
forNear(e.x,e.y,190,a=>{if(a===e||a.dead||a.hp>=a.maxHp||a.type==='boss')return;
a.hp=Math.min(a.maxHp,a.hp+a.maxHp*.07);a.auraHit=.2;healed++;
if(healed<4)addFx({kind:'link',x:e.x,y:e.y,x2:a.x,y2:a.y,life:.35,max:.35,color:'#76ff03'});});
if(healed){shockwave(e.x,e.y,10,190,'#76ff03',.35,2);sfx('heal');}}
return;}
if(e.spin){
e.orbA+=dt*1.5;e.orbR=Math.max(84,e.orbR-dt*16);
const tx=px+Math.cos(e.orbA)*e.orbR,ty=py+Math.sin(e.orbA)*e.orbR;
e.x+=(tx-e.x)*Math.min(1,dt*3.4);e.y+=(ty-e.y)*Math.min(1,dt*3.4);
return;}
if(e.dasher){
if(e.dashing>0){e.dashing-=dt;
e.x+=Math.cos(e.dashA)*e.speed*4.2*dt;e.y+=Math.sin(e.dashA)*e.speed*4.2*dt;
if(detail&&Math.random()<.6)smokePuff(e.x,e.y,'#ff2a6d');}
else{e.dashT-=dt;
if(e.dashT>0.55){e.x+=Math.cos(want)*e.speed*.5*dt;e.y+=Math.sin(want)*e.speed*.5*dt;e.aimLock=0;}
else if(e.dashT>0){if(!e.aimLock){e.aimLock=1;e.dashA=want;addFx({kind:'aim',x:e.x,y:e.y,x2:px,y2:py,life:.5,max:.5,color:'#ff9e00'});}}
else{e.dashing=.34;e.dashA=want;sfx('dash');shockwave(e.x,e.y,6,40,'#ff2a6d',.25,2);e.dashT=1.6+Math.random()*.6;}}
return;}
if(e.bomber){
e.x+=Math.cos(want)*e.speed*dt;e.y+=Math.sin(want)*e.speed*dt;
if(d2<95*95){e.fuse+=dt;
if(e.fuse>=1.15){e.dead=true;killEnemy(e);return;}}
else e.fuse=Math.max(0,e.fuse-dt*.6);
return;}
if(e.sniper){
e.shootTimer-=dt;
if(d2<62500){const a=Math.atan2(e.y-py,e.x-px);e.x+=Math.cos(a)*e.speed*1.2*dt;e.y+=Math.sin(a)*e.speed*1.2*dt;}
else if(d2>122500){e.x+=Math.cos(want)*e.speed*dt;e.y+=Math.sin(want)*e.speed*dt;}
e.aiming=d2<250000&&e.shootTimer<e.shootCd*.7;
if(e.shootTimer<=0&&d2<250000){e.shootTimer=e.shootCd;e.aiming=false;
if(eBullets.length<MAX_EB)eBullets.push({x:e.x,y:e.y,vx:Math.cos(want)*400,vy:Math.sin(want)*400,dmg:e.dmg,life:3,r:7,sniper:true});
muzzle(e.x+Math.cos(want)*12,e.y+Math.sin(want)*12,want,12,'#ff2a6d');
sfx('sniper');addFx({kind:'aim',x:e.x,y:e.y,x2:px,y2:py,life:.22,max:.22});}
return;}
if(e.frozen>0)return;
const sm=(e.slowTimer>0?.4:1)*(e.warden?.85:1);
e.x+=Math.cos(want)*e.speed*sm*dt;e.y+=Math.sin(want)*e.speed*sm*dt;
if(e.type==='shooter'){e.shootTimer-=dt;
if(e.shootTimer<=0&&d2<160000){e.shootTimer=e.shootCd;const q=want;
if(eBullets.length<MAX_EB)eBullets.push({x:e.x,y:e.y,vx:Math.cos(q)*200,vy:Math.sin(q)*200,dmg:e.dmg*.5,life:2,r:5});
muzzle(e.x+Math.cos(q)*12,e.y+Math.sin(q)*12,q,10,'#05d9e8');}}}
function update(dt){
if(!player)return;
if(perkQueue>0){openPerkMenu();return;}
if(levelQueue>0){levelQueue--;showLevelUp();return;}
gameTime+=dt;
player.invuln=Math.max(0,player.invuln-dt);player.shieldTime=Math.max(0,player.shieldTime-dt);
damageFlash=Math.max(0,damageFlash-dt);whiteFlash=Math.max(0,whiteFlash-dt*3);shake=Math.max(0,shake-dt*20);
const kd=Math.max(0,1-dt*14);player.kickX*=kd;player.kickY*=kd;
if(player.regen>0)player.hp=Math.min(player.maxHp,player.hp+player.regen*dt);
if(!isFinite(player.x)||!isFinite(player.y)){player.x=0;player.y=0;}
if(!isFinite(player.xpNeeded)||player.xpNeeded<=0)player.xpNeeded=10;
if(dmgBonusTimer>0){dmgBonusTimer-=dt;const s=Math.ceil(dmgBonusTimer),el=$('dmgbonus');
if(el.__s!==s){el.__s=s;el.innerHTML=icon('swordup',12)+'<span>x2 '+s+'с</span>';}
if(dmgBonusTimer<=0){el.style.display='none';el.__s=null;}}
if(comboTimer>0){comboTimer-=dt;if(comboTimer<=0)resetCombo();else updateComboUI();}
for(const a of ABILITIES)if(abilityCooldowns[a.key]>0)abilityCooldowns[a.key]=Math.max(0,abilityCooldowns[a.key]-dt);
if(player.level>prevLevel){for(const a of ABILITIES)if(player.level>=a.unlockLvl&&prevLevel<a.unlockLvl)pushToast(3,a.icon,'Открыто: '+a.name,'','#ffd319',2.6);
prevLevel=player.level;sfx('unlock');}
if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)clearToast();}
if(spacePressed){spacePressed=false;if(!useAbility())denyAbility();}
eventTimer-=dt;
if(eventTimer<=0&&!activeEvent&&!terminal&&wave>=3){rollEvent();eventTimer=45+Math.random()*30;}
if(activeEvent){activeEvent.timer-=dt;if(activeEvent.timer<=0)activeEvent=null;}
if(terminal){terminal.life-=dt;
const dx=terminal.x-player.x,dy=terminal.y-player.y;
if(dx*dx+dy*dy<TERM_RADIUS*TERM_RADIUS){terminal.progress+=dt;
if(Math.random()<.6)particles.push({x:terminal.x+(Math.random()-.5)*30,y:terminal.y+(Math.random()-.5)*30,vx:-dx*.8,vy:-dy*.8,life:.4,color:'#05d9e8',size:2,glow:'#05d9e8'});
if(Math.random()<dt*3)sfx('hack');}
if(terminal&&terminal.progress>=TERM_CHANNEL)completeTerminal();
else if(terminal&&terminal.life<=0){terminal=null;bonusToast('cross','ТЕРМИНАЛ ПОТЕРЯН','Не успел взломать','#ff2a6d',2);sfx('alarm');}}
updateEventHud();
let dx=0,dy=0;
if(keys.w||keys['ц']||keys.arrowup)dy--;
if(keys.s||keys['ы']||keys.arrowdown)dy++;
if(keys.a||keys['ф']||keys.arrowleft)dx--;
if(keys.d||keys['в']||keys.arrowright)dx++;
let jm=0;
if(joy.active){const jx=joy.x-joy.bx,jy=joy.y-joy.by,l=Math.hypot(jx,jy);if(l>8){jm=Math.min(1,l/48);dx+=jx/l*jm;dy+=jy/l*jm;}}
const len=Math.hypot(dx,dy);if(len>1){dx/=len;dy/=len;}
const spd=player.speed*player.speedMult*(joy.active?Math.max(jm,len>0?.55:0):1);
if(len>0){player.x+=dx*spd*dt;player.y+=dy*spd*dt;player.lastDx=dx;player.lastDy=dy;
if(Math.random()<.4)particles.push({x:player.x,y:player.y,vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*20,life:.3,color:player.charColor,size:2});}
updateDrones(dt);
for(const k in player.weapons)fireWeapon(k,player.weapons[k],dt);
if(!player.weapons.laser)player.laserHold=0;
waveTimer+=dt;
const b=BIOMES[currentBiome],rate=Math.max(.15,.9-wave*.05);
if(Math.random()<dt/rate*b.spawnMult*spawnMult())spawnEnemy();
if(waveTimer>waveDuration){wave++;waveTimer=0;waveDuration=25+wave*3;
const bi=biomeIndex(wave);
if(bi!==currentBiome){currentBiome=bi;setBiomeHUD(bi);bonusToast(BIOMES[bi].icon,'РАЙОН: '+BIOMES[bi].name,BIOMES[bi].desc,BIOMES[bi].accent,2);sfx('biome');}
if(wave%5===0)spawnBoss();}
const px=player.x,py=player.y;
for(const bl of bullets){
if((bl.type==='missile'||bl.type==='nuke')&&bl.target&&!bl.target.dead){
const des=Math.atan2(bl.target.y-bl.y,bl.target.x-bl.x),cur=Math.atan2(bl.vy,bl.vx);
let df=des-cur;while(df>Math.PI)df-=TAU;while(df<-Math.PI)df+=TAU;
const turn=Math.max(-bl.homing*60*dt,Math.min(bl.homing*60*dt,df)),na=cur+turn,sp=Math.hypot(bl.vx,bl.vy);
bl.vx=Math.cos(na)*sp;bl.vy=Math.sin(na)*sp;}
if(bl.type==='missile'||bl.type==='nuke'){bl.puff-=dt;
if(bl.puff<=0){bl.puff=.035;smokePuff(bl.x,bl.y,bl.type==='nuke'?'#ffd319':'#8a8fa8');
if(bl.type==='nuke')particles.push({x:bl.x,y:bl.y,vx:0,vy:0,life:.25,color:'#ffd319',size:4,glow:'#ff9e00'});}}
bl.x+=bl.vx*dt;bl.y+=bl.vy*dt;bl.life-=dt;
let stop=false;
forNear(bl.x,bl.y,90,e=>{
if(stop||bl.life<=0||e.dead||bl.hit.has(e)||(e.ghost&&!e.visible))return;
const ddx=e.x-bl.x,ddy=e.y-bl.y,rr=e.r+5;
if(ddx*ddx+ddy*ddy>=rr*rr)return;
let dmg=bl.dmg;
if(e.warden){const sp=Math.hypot(bl.vx,bl.vy)||1;
const dot=(bl.vx/sp)*Math.cos(e.face)+(bl.vy/sp)*Math.sin(e.face);
if(dot<-.3){dmg*=.25;e.blockT=.18;spark(bl.x,bl.y,'#7df9ff',11);sfx('block');}}
damageEnemy(e,dmg);bl.hit.add(e);sfx('hit');
if(bl.crit&&player.perks.knock){const sp=Math.hypot(bl.vx,bl.vy)||1;e.x+=bl.vx/sp*26;e.y+=bl.vy/sp*26;}
spark(bl.x,bl.y,bl.crit?'#ffd319':'#ffffff',bl.type==='shotgun'?6:9);
burstAt(bl.x,bl.y,3,140,[bl.crit?'#ffd319':'#ffffff']);
if(bl.type==='missile'||bl.type==='nuke'){
const nk=bl.type==='nuke';sfx(nk?'nuke':'explode');shake=Math.max(shake,nk?40:10);if(nk){hitStopMs(50);whiteFlash=.16;}
shockwave(bl.x,bl.y,nk?24:12,bl.aoe*(nk?1.5:1.15),nk?'#ffd319':'#ff9e00',nk?.55:.4,nk?6:4);
if(nk)shockwave(bl.x,bl.y,10,bl.aoe*.8,'#ffffff',.3,3);
shards(bl.x,bl.y,nk?12:8,nk?'#ffd319':'#ff9e00');
burstAt(bl.x,bl.y,nk?60:26,250,nk?['#ffd319','#ff9e00','#ff2a6d']:['#ff9e00','#ffd319','#ff2a6d']);
forNear(bl.x,bl.y,bl.aoe+90,e2=>{if(e2.dead||e2===e||(e2.ghost&&!e2.visible))return;
const ax=e2.x-bl.x,ay=e2.y-bl.y;if(ax*ax+ay*ay<bl.aoe*bl.aoe)damageEnemy(e2,bl.dmg*.6);});
bl.life=0;stop=true;return;}
if(bl.pierce<=0){bl.life=0;stop=true;return;}
bl.pierce--;});}
compact(bullets,bl=>bl.life>0&&(bl.x-px)**2+(bl.y-py)**2<2250000);
for(const e of enemies){
if(e.dead)continue;
e.hitFlash=Math.max(0,e.hitFlash-dt);e.frozen=Math.max(0,e.frozen-dt);
e.poisoned=Math.max(0,e.poisoned-dt);e.slowTimer=Math.max(0,e.slowTimer-dt);
e.orbitCd=Math.max(0,e.orbitCd-dt);e.auraHit=Math.max(0,e.auraHit-dt);e.blockT=Math.max(0,e.blockT-dt);
const ddx0=e.x-px,ddy0=e.y-py,d20=ddx0*ddx0+ddy0*ddy0;
e.face=angLerp(e.face,Math.atan2(py-e.y,px-e.x),Math.min(1,dt*(e.type==='tank'?3:e.type==='boss'?4:12)));
if(e.type==='boss'){bossAI(e,dt,px,py,d20);
const bdx=e.x-px,bdy=e.y-py,brr=e.r+player.r;
if(bdx*bdx+bdy*bdy<brr*brr){if(player.perks.thorns)damageEnemy(e,player.dmg*3*dt);damagePlayer(Math.max(3,e.dmg*.4));}
continue;}
enemyAI(e,dt,px,py,d20);
if(e.dead)continue;
if(e.poisoned>0&&Math.random()<dt*3){damageEnemy(e,player.dmg*.2*player.dmgMult);
particles.push({x:e.x,y:e.y,vx:(Math.random()-.5)*30,vy:-20,life:.5,color:'#76ff03',size:2});}
const ddx=e.x-px,ddy=e.y-py,d2=ddx*ddx+ddy*ddy,rr=e.r+player.r;
if(d2<rr*rr&&!(e.ghost&&!e.visible)){if(player.perks.thorns)damageEnemy(e,player.dmg*3*dt);damagePlayer(Math.max(2,e.dmg*.35));}}
compact(enemies,e=>!e.dead);
rebuildGrid();
for(const eb of eBullets){eb.x+=eb.vx*dt;eb.y+=eb.vy*dt;eb.life-=dt;
const ex=eb.x-px,ey=eb.y-py,rr=eb.r+player.r;
if(ex*ex+ey*ey<rr*rr){damagePlayer(eb.dmg);eb.life=0;spark(eb.x,eb.y,'#ff2a6d',10);if(eb.sniper)shake=Math.max(shake,15);}}
compact(eBullets,eb=>eb.life>0&&(eb.x-px)**2+(eb.y-py)**2<810000);
const mR=player.magnetRange*magMult(),mR2=mR*mR,cr=player.r+8;
for(const o of xpOrbs){if(o.dead)continue;
const ox=o.x-px,oy=o.y-py,d2=ox*ox+oy*oy;
if(d2<mR2){const d=Math.sqrt(d2)||1,pull=(350*(1-d/mR)+100)*(activeEvent&&activeEvent.type==='storm'?2:1);
o.x-=ox/d*pull*dt;o.y-=oy/d*pull*dt;}
if(d2<cr*cr){o.dead=true;orbEffect(o);gainLevels();}}
compact(xpOrbs,o=>!o.dead&&Math.abs(o.x-px)<VW/2+500&&Math.abs(o.y-py)<VH/2+500);
for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;
if(p.trail){p.vx*=.92;p.vy*=.92;}
if(p.text)p.vy-=20*dt;
if(p.snow)p.vx+=(Math.random()-.5)*20*dt;
if(p.follow){p.x=player.x+(p.x-player.x)*.9;p.y=player.y+(p.y-player.y)*.9;}
p.life-=dt;}
compact(particles,p=>p.life>0);
const maxP=Math.floor(700*settings.particles*renderScale);
if(particles.length>maxP)particles.splice(0,particles.length-maxP);
updateFx(dt);
achTick+=dt;if(achTick>=.25){achTick=0;checkRunAch();}
txt('hp',Math.max(0,Math.floor(player.hp)));txt('mhp',player.maxHp);
wid('hpfill',Math.max(0,Math.round(player.hp/player.maxHp*100))+'%');
txt('lvl',player.level);wid('xpfill',Math.min(100,Math.round(player.xp/player.xpNeeded*100))+'%');
txt('timer',fmtTime(gameTime));txt('killcount',kills);txt('waveNum',wave);
if(bosses.length)wid('bossfill',Math.max(0,Math.round(bosses[0].hp/bosses[0].maxHp*100))+'%');
updateAbilitiesUI();}
function drawMenuBG(t){
const W=VW,H=VH,g=ctx.createLinearGradient(0,0,0,H);
g.addColorStop(0,'#0d0221');g.addColorStop(.5,'#16063a');g.addColorStop(.62,'#2b0a4e');g.addColorStop(1,'#01012b');
ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
for(let i=0;i<60;i++){const x=(i*137.508)%W,y=(i*89.7)%(H*.5),tw=.4+.6*Math.abs(Math.sin(t*2+i));
ctx.fillStyle=`rgba(209,247,255,${.25*tw})`;ctx.fillRect(x,y,2,2);}
const sy=H*.56,sr=Math.min(120,W*.2);
drawGlow(W/2,sy,sr*1.7,'#ff2a6d');
const sg=ctx.createLinearGradient(0,sy-sr,0,sy+sr);
sg.addColorStop(0,'#ffd319');sg.addColorStop(.5,'#ff9e00');sg.addColorStop(.75,'#ff2a6d');sg.addColorStop(1,'#b967ff');
ctx.fillStyle=sg;ctx.beginPath();ctx.arc(W/2,sy,sr,0,TAU);ctx.fill();
ctx.fillStyle='#16063a';
for(let i=0;i<7;i++){const y=sy-sr+((i*26+t*30)%(sr*2));ctx.fillRect(W/2-sr,y,sr*2,4+i*1.5);}
const hz=H*.62;
ctx.strokeStyle='rgba(255,42,109,.55)';ctx.lineWidth=1;
for(let i=0;i<22;i++){const p=((i/22)+t*.12)%1,y=hz+Math.pow(p,2.4)*(H-hz)*1.15;if(y>H)continue;
ctx.globalAlpha=.15+p*.6;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
ctx.globalAlpha=.35;
for(let i=-12;i<=12;i++){ctx.beginPath();ctx.moveTo(W/2+i*30,hz);ctx.lineTo(W/2+i*260,H);ctx.stroke();}
ctx.globalAlpha=1;ctx.strokeStyle='#05d9e8';ctx.lineWidth=2;
ctx.beginPath();ctx.moveTo(0,hz);ctx.lineTo(W,hz);ctx.stroke();}
function drawAmbient(t,b){
const W=VW,H=VH,cx=camera.x,cy=camera.y;
if(b.ambient==='dust'){for(let i=0;i<26;i++){const x=cx+(i*173.3)%W,y=cy+((i*97.7)+t*(14+(i%4)*8))%H;
ctx.fillStyle=i%3?'rgba(5,217,232,.16)':'rgba(255,42,109,.18)';ctx.fillRect(x,y,2,2);}}
else if(b.ambient==='embers'){for(let i=0;i<30;i++){const x=cx+(i*167.7)%W,y=cy+H-(((i*89.3)+t*(30+(i%5)*14))%(H+40)),f=.4+.6*Math.abs(Math.sin(t*6+i*2));
ctx.fillStyle=`rgba(255,158,0,${.25*f})`;ctx.fillRect(x+Math.sin(t*2+i)*8,y,2,2);}}
else if(b.ambient==='matrix'){for(let i=0;i<24;i++){const x=cx+(i*40.3)%W,y=cy+((i*131.7)+t*(80+(i%4)*40))%(H+60)-30;
ctx.fillStyle=`rgba(118,255,3,${.12+.1*Math.abs(Math.sin(t*3+i))})`;ctx.fillRect(x,y,2,10+(i%3)*6);}}
else{for(let i=0;i<18;i++){const x=cx+(i*211.3)%W,y=cy+(i*167.9)%H;
ctx.fillStyle=`rgba(185,103,255,${.15+.15*Math.abs(Math.sin(t*5+i*3))})`;ctx.fillRect(x,y,2,2);}
if(Math.sin(t*13.7)+Math.sin(t*7.3)>1.85)for(let i=0;i<3;i++){ctx.fillStyle='rgba(185,103,255,.06)';ctx.fillRect(cx,cy+Math.random()*H,W,2+Math.random()*6);}}}
function drawGameBG(t,b){
const W=VW,H=VH;
ctx.fillStyle=bgGrads[currentBiome];ctx.fillRect(camera.x,camera.y,W,H);
const off=(t*26)%48;
ctx.save();ctx.translate(-off,-off);ctx.fillStyle=bgPats[currentBiome];ctx.fillRect(camera.x+off,camera.y+off,W,H);ctx.restore();
drawAmbient(t,b);
if(activeEvent&&activeEvent.type==='storm'){ctx.strokeStyle='rgba(118,255,3,.28)';ctx.lineWidth=1;ctx.beginPath();
for(let i=0;i<16;i++){const x=camera.x+((i*97.3+t*320)%(W+200))-100,y=camera.y+(i*61.7)%H;ctx.moveTo(x,y);ctx.lineTo(x-44,y+14);}ctx.stroke();}}
function drawTerminal(t){
if(!terminal)return;const T=terminal;
drawGlow(T.x,T.y,44,'#05d9e8');
ctx.save();ctx.translate(T.x,T.y);ctx.rotate(Math.PI/4);
ctx.strokeStyle='#05d9e8';ctx.lineWidth=2;ctx.strokeRect(-14,-14,28,28);
ctx.fillStyle='rgba(5,217,232,.2)';ctx.fillRect(-14,-14,28,28);ctx.restore();
ctx.strokeStyle='#76ff03';ctx.lineWidth=4;ctx.beginPath();
ctx.arc(T.x,T.y,26,-Math.PI/2,-Math.PI/2+T.progress/TERM_CHANNEL*TAU);ctx.stroke();
ctx.strokeStyle=`rgba(255,42,109,${.25+.25*Math.abs(Math.sin(t*5))})`;ctx.lineWidth=1.5;
ctx.beginPath();ctx.arc(T.x,T.y,32,0,TAU);ctx.stroke();
if(player){const dx=T.x-player.x,dy=T.y-player.y;
if(dx*dx+dy*dy<TERM_RADIUS*TERM_RADIUS){ctx.strokeStyle='rgba(5,217,232,.55)';ctx.lineWidth=2;ctx.setLineDash([6,6]);
ctx.beginPath();ctx.moveTo(T.x,T.y);ctx.lineTo(player.x,player.y);ctx.stroke();ctx.setLineDash([]);}}
ctx.fillStyle='#05d9e8';ctx.font='bold 11px monospace';ctx.textAlign='center';ctx.fillText('HACK',T.x,T.y-38);ctx.textAlign='left';}
function drawJoystick(){if(!joy.active)return;
ctx.globalAlpha=.55;ctx.strokeStyle='#05d9e8';ctx.lineWidth=2;
ctx.beginPath();ctx.arc(joy.bx,joy.by,52,0,TAU);ctx.stroke();
const dx=joy.x-joy.bx,dy=joy.y-joy.by,l=Math.hypot(dx,dy)||1,c=Math.min(l,48);
ctx.fillStyle='rgba(5,217,232,.3)';ctx.beginPath();ctx.arc(joy.bx+dx/l*c,joy.by+dy/l*c,20,0,TAU);ctx.fill();ctx.stroke();
ctx.globalAlpha=1;}
function poly(n,r,rot){ctx.beginPath();for(let i=0;i<n;i++){const a=rot+i/n*TAU,x=Math.cos(a)*r,y=Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();}
function star(n,r1,r2,rot){ctx.beginPath();for(let i=0;i<n*2;i++){const a=rot+i/(n*2)*TAU,r=i%2?r2:r1,x=Math.cos(a)*r,y=Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();}
function shell(col,lw){ctx.fillStyle=rgba(col,.15);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.stroke();}
function ringS(col,r,lw){ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.stroke();}
function core(col,r){poly(4,r,Math.PI/4);ctx.fillStyle=rgba(col,.9);ctx.fill();}
function drawEnemyBody(e,t,col){
const r=e.r,f=e.face,sd=e.seed||0;
ctx.save();ctx.translate(e.x,e.y);
if(!detail){poly(6,r,f);shell(col,2);ctx.restore();return;}
switch(e.type){
case 'runner':{
ctx.rotate(f);const pu=1+Math.sin(t*11+sd)*.09;
for(let i=1;i<=2;i++){ctx.globalAlpha=.16/i;ctx.save();ctx.translate(-i*r*.8,0);
poly(3,r*1.05,0);ctx.fillStyle=col;ctx.fill();ctx.restore();}
ctx.globalAlpha=1;ctx.scale(pu,pu);
ctx.beginPath();ctx.moveTo(r*1.6,0);ctx.lineTo(-r*.85,r*.85);ctx.lineTo(-r*.4,0);ctx.lineTo(-r*.85,-r*.85);ctx.closePath();
shell(col,2);
poly(3,r*.5,0);ctx.strokeStyle=rgba(col,.85);ctx.lineWidth=1.2;ctx.stroke();
core(col,r*.16);break;}
case 'tank':{
ctx.rotate(f*.22);
poly(6,r,0);shell(col,2.6);
poly(6,r*.62,Math.PI/6);ctx.strokeStyle=rgba(col,.85);ctx.lineWidth=1.4;ctx.stroke();
ctx.strokeStyle=rgba(col,.7);ctx.lineWidth=2.4;
for(let i=0;i<3;i++){const a=i/3*TAU+t*.35;ctx.beginPath();ctx.arc(0,0,r*.86,a,a+.5);ctx.stroke();}
poly(3,r*.26,-t*.5);ctx.strokeStyle=col;ctx.lineWidth=1.4;ctx.stroke();break;}
case 'shooter':{
const aimA=Math.atan2(player.y-e.y,player.x-e.x),jit=e.shootTimer<e.shootCd*.4?(Math.random()-.5)*.1:0;
ctx.rotate(f);poly(4,r,0);shell(col,2);
poly(4,r*.5,Math.PI/4);ctx.strokeStyle=rgba(col,.85);ctx.lineWidth=1.2;ctx.stroke();
ctx.rotate(aimA-f+jit);
ctx.fillStyle=rgba(col,.35);ctx.strokeStyle=col;ctx.lineWidth=1.6;
ctx.beginPath();ctx.rect(r*.35,-r*.19,r*.95,r*.38);ctx.fill();ctx.stroke();
ctx.beginPath();ctx.rect(r*1.16,-r*.1,r*.2,r*.2);ctx.stroke();break;}
case 'swarm':{
ctx.rotate(t*1.4+sd);
for(let i=0;i<5;i++){const a=i/5*TAU,jr=r*.62+Math.sin(t*9+i*2+sd)*1.5;
ctx.save();ctx.translate(Math.cos(a)*jr,Math.sin(a)*jr);ctx.rotate(a+t*2);
poly(3,3.4,0);ctx.fillStyle=rgba(col,.3);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1.3;ctx.stroke();ctx.restore();}
poly(6,r*.3,t*2);ctx.strokeStyle=rgba(col,.75);ctx.lineWidth=1;ctx.stroke();break;}
case 'spinner':{
ringS(col,r*.95,1.4);
ctx.rotate(t*7+sd);
for(let i=0;i<3;i++){ctx.save();ctx.rotate(i/3*TAU);
ctx.beginPath();ctx.moveTo(r*.2,0);ctx.lineTo(r*1.25,r*.34);ctx.lineTo(r*.72,-r*.3);ctx.closePath();
ctx.fillStyle=rgba(col,.22);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1.7;ctx.stroke();ctx.restore();}
ctx.rotate(-t*9);poly(3,r*.34,0);ctx.strokeStyle=col;ctx.lineWidth=1.4;ctx.stroke();break;}
case 'splitter':{
ctx.rotate(f*.3);
poly(4,r,Math.PI/4);shell(col,2.2);
ctx.rotate(t*.6);poly(4,r*.66,0);ctx.strokeStyle=rgba(col,.9);ctx.lineWidth=1.5;ctx.stroke();
ctx.rotate(-t*1.3);poly(4,r*.36,Math.PI/4);ctx.strokeStyle=col;ctx.lineWidth=1.3;ctx.stroke();
ctx.strokeStyle=rgba(col,.55);ctx.lineWidth=1;
ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.moveTo(0,-r);ctx.lineTo(0,r);ctx.stroke();break;}
case 'shard':{
ctx.rotate(f+t*2);
poly(3,r*1.2,0);shell(col,1.6);
poly(3,r*.5,Math.PI);ctx.strokeStyle=rgba(col,.9);ctx.lineWidth=1.1;ctx.stroke();break;}
case 'bomber':{
ctx.rotate(f*.4);
poly(8,r,0);shell(col,2.2);
const k=e.fuse/1.15;
ringS(rgba('#ffd319',.5+k*.5),r*(.42+k*.3),1.6+k*2);
poly(4,r*.24,t*3);ctx.fillStyle=rgba('#ffd319',.6+k*.4);ctx.fill();
if(e.fuse>0){ctx.strokeStyle=rgba('#ff2a6d',.35+k*.5);ctx.lineWidth=2;
ctx.beginPath();ctx.arc(0,0,118,-Math.PI/2,-Math.PI/2+k*TAU);ctx.stroke();}
break;}
case 'warden':{
ctx.rotate(f);
poly(5,r,0);shell(col,2.4);
poly(5,r*.55,Math.PI/5);ctx.strokeStyle=rgba(col,.85);ctx.lineWidth=1.4;ctx.stroke();
ctx.strokeStyle=e.blockT>0?'#ffffff':rgba(col,.95);ctx.lineWidth=e.blockT>0?5:3.4;
ctx.beginPath();ctx.arc(0,0,r*1.16,-.85,.85);ctx.stroke();
ctx.strokeStyle=rgba(col,.4);ctx.lineWidth=1.2;
ctx.beginPath();ctx.arc(0,0,r*1.3,-.7,.7);ctx.stroke();
core(col,r*.15);break;}
case 'leech':{
ctx.rotate(f);
poly(4,r,0);shell(col,2);
poly(4,r*.44,Math.PI/4);ctx.strokeStyle=rgba(col,.9);ctx.lineWidth=1.2;ctx.stroke();
ctx.rotate(t*2.2);
for(let i=0;i<3;i++){ctx.save();ctx.rotate(i/3*TAU);ctx.translate(r*1.25,0);ctx.rotate(t*3);
poly(4,3.6,0);ctx.fillStyle=rgba(col,.35);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1.2;ctx.stroke();ctx.restore();}
break;}
case 'dasher':{
ctx.rotate(e.dashing>0?e.dashA:f);
const st=e.dashing>0?1.35:1;
for(let i=0;i<2;i++){const ox=-i*r*.6;
ctx.beginPath();ctx.moveTo(r*1.35*st+ox,0);ctx.lineTo(-r*.3+ox,r*.8);ctx.lineTo(r*.15+ox,0);ctx.lineTo(-r*.3+ox,-r*.8);ctx.closePath();
ctx.globalAlpha=i?.4:1;shell(col,i?1.2:2);}
ctx.globalAlpha=1;
if(e.dashT<.55&&e.dashing<=0){ctx.strokeStyle=rgba('#ff9e00',.6);ctx.lineWidth=1.6;
ctx.beginPath();ctx.moveTo(r*1.6,0);ctx.lineTo(r*3.4,0);ctx.stroke();}
break;}
case 'ghost':{
const fl=Math.sin(t*2.2+sd)*2.4;ctx.translate(0,fl);
if(!e.visible){ctx.setLineDash([3,5]);ctx.strokeStyle=rgba(col,.55);ctx.lineWidth=1.3;
ctx.beginPath();ctx.ellipse(0,0,r*.8,r*1.15,0,0,TAU);ctx.stroke();
ctx.beginPath();ctx.ellipse(0,0,r*.42,r*.62,0,0,TAU);ctx.stroke();ctx.setLineDash([]);}
else{for(let i=1;i<=2;i++){ctx.globalAlpha=.15/i;ctx.fillStyle=col;
ctx.beginPath();ctx.ellipse(-Math.cos(f)*i*8,-Math.sin(f)*i*8,r*.8,r*1.15,0,0,TAU);ctx.fill();}
ctx.globalAlpha=1;
ctx.beginPath();ctx.ellipse(0,0,r*.8,r*1.15,0,0,TAU);shell(col,1.8);
ctx.beginPath();ctx.ellipse(0,0,r*.42,r*.62,0,0,TAU);ctx.strokeStyle=rgba(col,.85);ctx.lineWidth=1.1;ctx.stroke();
ctx.save();ctx.rotate(t);poly(3,r*.22,0);ctx.strokeStyle=col;ctx.lineWidth=1.2;ctx.stroke();ctx.restore();}
break;}
case 'sniper':{
const jit=e.aiming?(Math.random()-.5)*2.6:0;
ctx.translate(jit,jit);ctx.rotate(f);
ctx.beginPath();ctx.rect(-r*.28,-r*1.05,r*.56,r*2.1);shell(col,1.8);
ctx.beginPath();ctx.rect(-r*1.05,-r*.24,r*2.1,r*.48);shell(col,1.8);
ringS(rgba(col,.9),r*.55,1.3);
ctx.fillStyle=rgba(col,.4);ctx.strokeStyle=col;ctx.lineWidth=1.5;
ctx.beginPath();ctx.rect(r*.5,-r*.11,r*1.15,r*.22);ctx.fill();ctx.stroke();
core(col,r*.16);break;}
default:{
if(e.elite){ctx.rotate(t*.55);
star(5,r*1.2,r*.52,0);shell(col,2.2);
ctx.rotate(-t*1.15);poly(4,r*.5,Math.PI/4);ctx.strokeStyle=rgba(col,.9);ctx.lineWidth=1.4;ctx.stroke();
ctx.rotate(t*.6);ctx.strokeStyle=col;ctx.lineWidth=1.6;
for(let i=-1;i<=1;i++){const bx=i*r*.44;
ctx.beginPath();ctx.moveTo(bx-r*.17,-r*1.1);ctx.lineTo(bx,-r*1.6);ctx.lineTo(bx+r*.17,-r*1.1);ctx.stroke();}
ringS(rgba(col,.6),r*.22,1.2);}
else{ctx.rotate(f+Math.sin(t*3.4+sd)*.13);
poly(4,r,Math.PI/4);shell(col,2);
poly(4,r*.5,Math.PI/4);ctx.strokeStyle=rgba(col,.85);ctx.lineWidth=1.2;ctx.stroke();
ctx.strokeStyle=rgba(col,.55);ctx.lineWidth=1.2;
for(let i=0;i<4;i++){const a=i/4*TAU+Math.PI/4;
ctx.beginPath();ctx.moveTo(Math.cos(a)*r*.72,Math.sin(a)*r*.72);ctx.lineTo(Math.cos(a)*r*1.12,Math.sin(a)*r*1.12);ctx.stroke();}
core(col,r*.14);}
}}
ctx.restore();}
function drawBossLayers(e,t){
const r=e.r;
if(e.bossType==='normal'||e.bossType==='architect'){
const n=(e.bossType==='architect'?3:2)+e.phase,cc=e.bossType==='architect'?'#b967ff':'#ffd319';
for(let k=0;k<n;k++){const rr=r*(1.25+k*.24),sp=(k%2?-1:1)*(.7+k*.35);
ctx.strokeStyle=rgba(cc,.32);ctx.lineWidth=1.4;
ctx.beginPath();ctx.arc(e.x,e.y,rr,0,TAU);ctx.stroke();
for(let j=0;j<3;j++){const a=t*sp+j/3*TAU,x=e.x+Math.cos(a)*rr,y=e.y+Math.sin(a)*rr;
ctx.save();ctx.translate(x,y);ctx.rotate(a*2);
poly(4,4,0);ctx.fillStyle=rgba(cc,.35);ctx.fill();ctx.strokeStyle=cc;ctx.lineWidth=1.3;ctx.stroke();ctx.restore();}}}
if(e.bossType==='twins'){const o=bosses.find(b=>b!==e&&b.bossType==='twins');
if(o){const pu=.35+.35*Math.abs(Math.sin(t*4));
ctx.strokeStyle=rgba('#b967ff',pu);ctx.lineWidth=3;
ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(o.x,o.y);ctx.stroke();
ctx.save();ctx.translate((e.x+o.x)/2,(e.y+o.y)/2);ctx.rotate(t*3);
poly(4,6,0);ctx.strokeStyle=rgba('#b967ff',pu+.2);ctx.lineWidth=2;ctx.stroke();ctx.restore();}}
if(e.bossType==='tank'){const a=Math.atan2(player.y-e.y,player.x-e.x);
ctx.save();ctx.translate(e.x,e.y);ctx.rotate(a);
const cc=e.charging?'#ff9e00':'#7df9ff';
ctx.fillStyle=rgba(cc,.35);ctx.strokeStyle=cc;ctx.lineWidth=1.6;
ctx.beginPath();ctx.rect(r*.5,-r*.64,r*.9,r*.32);ctx.fill();ctx.stroke();
ctx.beginPath();ctx.rect(r*.5,r*.32,r*.9,r*.32);ctx.fill();ctx.stroke();ctx.restore();}
if(e.bossType==='sniper'){const a=Math.atan2(player.y-e.y,player.x-e.x);
ctx.save();ctx.translate(e.x,e.y);ctx.rotate(a);
ctx.strokeStyle='#ff2a6d';ctx.lineWidth=3;
ctx.beginPath();ctx.moveTo(r*.4,0);ctx.lineTo(r*2.1,0);ctx.stroke();
ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(r*2.1,0,2.8,0,TAU);ctx.fill();ctx.restore();}
if(e.phaseInv>0){ctx.strokeStyle=rgba('#ffffff',.35+.35*Math.abs(Math.sin(t*22)));ctx.lineWidth=3;
ctx.beginPath();ctx.arc(e.x,e.y,r+14,0,TAU);ctx.stroke();}}
function drawBossGlyph(type,x,y,r,t){
ctx.save();ctx.translate(x,y);
const col=type==='architect'?'#b967ff':'#ffd319';
ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=Math.max(2,r*.07);
const s=r*.5;
if(type==='normal'){poly(6,s,t*.4);ctx.stroke();
poly(6,s*.55,-t*.6);ctx.lineWidth=1.6;ctx.stroke();
ctx.lineWidth=Math.max(2,r*.07);
ctx.beginPath();ctx.moveTo(-s*.8,-s*.6);ctx.lineTo(-s*1.2,-s*1.2);ctx.moveTo(s*.8,-s*.6);ctx.lineTo(s*1.2,-s*1.2);ctx.stroke();}
else if(type==='twins'){
ctx.save();ctx.translate(-s*.5,0);ctx.rotate(t);poly(3,s*.55,0);ctx.stroke();ctx.restore();
ctx.save();ctx.translate(s*.5,0);ctx.rotate(-t);poly(3,s*.55,0);ctx.stroke();ctx.restore();}
else if(type==='tank'){poly(8,s*1.05,Math.PI/8);ctx.stroke();
poly(8,s*.62,Math.PI/8+t*.2);ctx.lineWidth=1.6;ctx.stroke();
ctx.lineWidth=Math.max(2,r*.07);
ctx.beginPath();ctx.moveTo(-s*.3,s*.34);ctx.lineTo(s*.3,s*.34);ctx.stroke();}
else if(type==='sniper'){ctx.beginPath();ctx.arc(0,0,s*.8,0,TAU);ctx.stroke();
poly(4,s*.42,t*.5);ctx.lineWidth=1.5;ctx.stroke();
ctx.lineWidth=Math.max(2,r*.07);
ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(0,-s*.45);ctx.moveTo(0,s*.45);ctx.lineTo(0,s);
ctx.moveTo(-s,0);ctx.lineTo(-s*.45,0);ctx.moveTo(s*.45,0);ctx.lineTo(s,0);ctx.stroke();}
else{ctx.save();ctx.rotate(t*.3);poly(6,s,0);ctx.stroke();ctx.restore();
ctx.save();ctx.rotate(-t*.45);poly(3,s*.7,0);ctx.stroke();ctx.restore();
ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(0,s);ctx.moveTo(-s,0);ctx.lineTo(s,0);ctx.stroke();}
ctx.save();ctx.rotate(-t);poly(4,s*.2,0);ctx.fillStyle=col;ctx.fill();ctx.restore();
ctx.restore();}
function render(t){
ctx.save();
const sk=settings.shake?shake:0;
if(sk>0)ctx.translate((Math.random()-.5)*sk,(Math.random()-.5)*sk);
if(!player||state==='menu'||state==='charselect'||state==='achievements'||state==='settings'||state==='market'||state==='dailyintro'){drawMenuBG(t);ctx.restore();return;}
camera.x=player.x-VW/2;camera.y=player.y-VH/2;
const glowOn=renderScale>.75;
ctx.save();ctx.translate(-camera.x,-camera.y);
drawGameBG(t,BIOMES[currentBiome]);
drawTerminal(t);
for(const f of fx){if(f.kind!=='aura'||f.delay>0)continue;
const k=Math.max(0,f.life/f.max),r=f.r*(1.06-k*.06);
ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=k*.16;
const g=ctx.createRadialGradient(f.x,f.y,r*.2,f.x,f.y,r);
g.addColorStop(0,'rgba(118,255,3,0)');g.addColorStop(.75,'rgba(118,255,3,.5)');g.addColorStop(1,'rgba(118,255,3,0)');
ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,f.y,r,0,TAU);ctx.fill();ctx.restore();}
for(const f of fx){if(f.kind!=='link')continue;
const k=Math.max(0,f.life/f.max);
ctx.globalAlpha=k*.7;ctx.strokeStyle=f.color;ctx.lineWidth=1.6;ctx.setLineDash([4,4]);
ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x2,f.y2);ctx.stroke();ctx.setLineDash([]);}
ctx.globalAlpha=1;
for(const p of particles){if(p.text||p.laser)continue;
ctx.globalAlpha=Math.min(1,p.life*2);
if(glowOn&&p.glow)drawGlow(p.x,p.y,p.size*3,p.glow);
ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,TAU);ctx.fill();}
ctx.globalAlpha=1;
for(const o of xpOrbs){if(o.dead)continue;
const c=o.type==='xp'?'#05d9e8':o.type==='gold'?'#ffd319':o.type==='hp'?'#ff2a6d':o.type==='lvl'?'#b967ff':'#76ff03';
const s=o.type==='xp'?5:o.type==='gold'?8:o.type==='lvl'?9:7;
if(glowOn)drawGlow(o.x,o.y,s*3,c);
ctx.save();ctx.translate(o.x,o.y);
if(o.type==='gold'){star(5,s,s*.45,t*2-Math.PI/2);ctx.fillStyle=rgba(c,.25);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.stroke();core(c,1.8);}
else if(o.type==='lvl'){poly(6,s,t);ctx.fillStyle=rgba(c,.25);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=1.8;ctx.stroke();
ctx.strokeStyle='#ffffff';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(0,5);ctx.moveTo(-5,0);ctx.lineTo(5,0);ctx.stroke();}
else if(o.type==='hp'){poly(4,s,Math.PI/4+t*.6);ctx.fillStyle=rgba(c,.25);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.stroke();core(c,1.6);}
else if(o.type==='dmg'){poly(3,s,t*1.5);ctx.fillStyle=rgba(c,.25);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.stroke();core(c,1.5);}
else{poly(4,s,Math.PI/4);ctx.fillStyle=rgba(c,.3);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=1.4;ctx.stroke();core(c,1.3);}
ctx.restore();}
const px=player.x+player.kickX,py=player.y+player.kickY;
const blink=player.invuln>0&&player.shieldTime<=0&&Math.floor(player.invuln*20)%2===0;
if(!blink){
if(player.shieldTime>0){ctx.strokeStyle='rgba(5,217,232,.7)';ctx.lineWidth=3;
ctx.beginPath();ctx.arc(px,py,player.r+10+Math.sin(t*8)*2,0,TAU);ctx.stroke();}
if(player.weapons.poison){ctx.strokeStyle='rgba(118,255,3,.35)';ctx.lineWidth=2;ctx.setLineDash([5,5]);
ctx.beginPath();ctx.arc(px,py,player.poisonRadius||120,0,TAU);ctx.stroke();ctx.setLineDash([]);}
if(dmgBonusTimer>0){ctx.strokeStyle=`rgba(118,255,3,${.4+Math.sin(t*8)*.2})`;ctx.lineWidth=2;
ctx.beginPath();ctx.arc(px,py,player.r+6,0,TAU);ctx.stroke();}
if(glowOn)drawGlow(px,py,44,player.charColor);
ctx.save();ctx.translate(px,py);ctx.rotate(t*1.6);
poly(6,player.r+6,0);ctx.strokeStyle=player.charColor;ctx.lineWidth=2;ctx.stroke();ctx.restore();
ctx.save();ctx.translate(px,py);ctx.rotate(player.aim);
ctx.fillStyle=player.charColor;ctx.fillRect(player.r*.5,-2.6,player.r*.85,5.2);ctx.restore();
ctx.fillStyle=player.charColor;ctx.beginPath();ctx.arc(px,py,player.r,0,TAU);ctx.fill();
ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(px,py,player.r*.4,0,TAU);ctx.fill();}
for(const e of enemies){
if(e.dead)continue;
const fz=e.frozen>0,ps=e.poisoned>0,bn=e.burn>0;
let col=e.hitFlash>0?'#ffffff':e.color;
if(fz)col='#7df9ff';else if(ps)col='#76ff03';else if(bn)col='#ff9e00';
if(e.ghost&&!e.visible)ctx.globalAlpha=.5;
if(glowOn)drawGlow(e.x,e.y,e.r*(e.elite||e.type==='boss'?3:2.3),e.elite?'#ffd319':col);
if(e.type==='boss'){
drawBossLayers(e,t);
ctx.save();ctx.translate(e.x,e.y);
poly(e.bossType==='tank'?8:6,e.r,e.face*.3);
ctx.fillStyle=rgba(col,.14);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.stroke();
ctx.restore();
drawBossGlyph(e.bossType,e.x,e.y,e.r,t);
ctx.strokeStyle='#ffd319';ctx.lineWidth=2;
ctx.beginPath();ctx.arc(e.x,e.y,e.r+3,0,TAU);ctx.stroke();
if(e.enhanced){ctx.strokeStyle='rgba(255,42,109,.7)';ctx.lineWidth=2;
ctx.beginPath();ctx.arc(e.x,e.y,e.r+9+Math.sin(t*6)*3,0,TAU);ctx.stroke();}
if(e.charging){ctx.strokeStyle='#ff9e00';ctx.lineWidth=3;
ctx.beginPath();ctx.arc(e.x,e.y,e.r+6,0,TAU);ctx.stroke();}}
else drawEnemyBody(e,t,col);
if(e.auraHit>0){ctx.strokeStyle=rgba('#76ff03',Math.min(1,e.auraHit*4));ctx.lineWidth=2.4;
ctx.beginPath();ctx.arc(e.x,e.y,e.r+5,0,TAU);ctx.stroke();}
if(e.sniper&&e.aiming){
ctx.strokeStyle='rgba(255,42,109,.5)';ctx.lineWidth=1;
ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(player.x,player.y);ctx.stroke();
ctx.strokeStyle='#ff2a6d';ctx.lineWidth=2;
ctx.beginPath();ctx.arc(player.x,player.y,5,0,TAU);ctx.stroke();
ctx.beginPath();ctx.arc(e.x,e.y,e.r+8+Math.sin(t*15)*3,0,TAU);ctx.stroke();}
if(fz){ctx.strokeStyle='rgba(224,255,255,.8)';ctx.lineWidth=1.4;
ctx.save();ctx.translate(e.x,e.y);poly(6,e.r+4,t*.5);ctx.stroke();ctx.restore();}
ctx.globalAlpha=1;
if(e.type!=='boss'){const w=e.r*2,h=(e.type==='tank'||e.warden)?6:4;
ctx.fillStyle='rgba(1,1,43,.8)';ctx.fillRect(e.x-e.r,e.y-e.r-10,w,h);
ctx.fillStyle=ps?'#76ff03':e.elite?'#ffd319':'#05d9e8';
ctx.fillRect(e.x-e.r,e.y-e.r-10,w*Math.max(0,e.hp/e.maxHp),h);}}
for(const eb of eBullets){
if(glowOn)drawGlow(eb.x,eb.y,eb.r*3,'#ff2a6d');
const a=Math.atan2(eb.vy,eb.vx);
ctx.save();ctx.translate(eb.x,eb.y);ctx.rotate(a);
if(eb.sniper){ctx.beginPath();ctx.moveTo(eb.r*2,0);ctx.lineTo(-eb.r,eb.r*.7);ctx.lineTo(-eb.r,-eb.r*.7);ctx.closePath();}
else poly(4,eb.r,0);
ctx.fillStyle=rgba('#ff2a6d',.4);ctx.fill();ctx.strokeStyle=eb.sniper?'#ff2a6d':'#ff71a5';ctx.lineWidth=1.6;ctx.stroke();
ctx.restore();}
for(const bl of bullets){
const a=Math.atan2(bl.vy,bl.vx);
if(bl.type==='missile'||bl.type==='nuke'){
const nk=bl.type==='nuke',c=nk?'#ffd319':'#ff9e00',s=nk?11:8;
if(glowOn)drawGlow(bl.x,bl.y,s*2.6,c);
ctx.save();ctx.translate(bl.x,bl.y);ctx.rotate(a);
ctx.beginPath();ctx.moveTo(s,0);ctx.lineTo(-s*.7,s*.6);ctx.lineTo(-s*.35,0);ctx.lineTo(-s*.7,-s*.6);ctx.closePath();
ctx.fillStyle=rgba(c,.35);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=1.8;ctx.stroke();
ctx.restore();}
else if(bl.type==='drone'){
if(glowOn)drawGlow(bl.x,bl.y,10,'#05d9e8');
ctx.strokeStyle='#7df9ff';ctx.lineWidth=2;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(bl.x,bl.y);ctx.lineTo(bl.x-Math.cos(a)*11,bl.y-Math.sin(a)*11);ctx.stroke();
ctx.strokeStyle='#ffffff';ctx.lineWidth=.9;ctx.stroke();ctx.lineCap='butt';}
else{
const c=bl.crit?'#ffd319':bl.type==='pistol'?'#7df9ff':'#ff9e00';
const L=bl.crit?22:bl.type==='shotgun'?10:bl.type==='minigun'?8:15,W=bl.crit?3.4:bl.type==='shotgun'?2.4:1.8;
if(glowOn)drawGlow(bl.x,bl.y,12,c);
ctx.strokeStyle=c;ctx.lineWidth=W;ctx.lineCap='round';
ctx.beginPath();ctx.moveTo(bl.x,bl.y);ctx.lineTo(bl.x-Math.cos(a)*L,bl.y-Math.sin(a)*L);ctx.stroke();
ctx.strokeStyle='#ffffff';ctx.lineWidth=W*.42;ctx.stroke();ctx.lineCap='butt';}}
if(player.perks.orbit)for(let i=0;i<3;i++){
const[ox,oy,a]=dronePos(i);
if(glowOn)drawGlow(ox,oy,18,'#05d9e8');
ctx.save();ctx.translate(ox,oy);ctx.rotate(a*2);
poly(3,7,0);ctx.fillStyle=rgba('#05d9e8',.35);ctx.fill();ctx.strokeStyle='#05d9e8';ctx.lineWidth=1.6;ctx.stroke();
if(player.droneCd[i]>.55){ctx.strokeStyle='#7df9ff';ctx.lineWidth=1.2;
ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(9,0);ctx.stroke();}
ctx.restore();}
drawFx();
for(const f of fx){if(f.kind!=='beam'&&f.kind!=='aim')continue;
const k=Math.max(0,f.life/f.max);
if(f.kind==='beam'){
ctx.globalAlpha=Math.min(1,k*1.6);
ctx.strokeStyle='#ff2a6d';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x2,f.y2);ctx.stroke();
ctx.strokeStyle='#ff71a5';ctx.lineWidth=3.4;ctx.stroke();
ctx.strokeStyle='#ffffff';ctx.lineWidth=1.4;ctx.stroke();
ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(f.x2,f.y2,3.2,0,TAU);ctx.fill();}
else{ctx.globalAlpha=k*.7;ctx.strokeStyle=f.color||'#ff2a6d';ctx.lineWidth=1;ctx.setLineDash([7,5]);
ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x2,f.y2);ctx.stroke();ctx.setLineDash([]);}}
ctx.globalAlpha=1;
if(player.passives.magnet||magMult()>1){ctx.strokeStyle='rgba(5,217,232,.15)';ctx.lineWidth=1;
ctx.beginPath();ctx.arc(player.x,player.y,player.magnetRange*magMult(),0,TAU);ctx.stroke();}
ctx.font='bold 14px monospace';ctx.textAlign='left';
for(const p of particles){if(!p.text)continue;
ctx.globalAlpha=Math.min(1,p.life*2);ctx.fillStyle=p.color;ctx.fillText(p.text,p.x-10,p.y);}
ctx.globalAlpha=1;ctx.restore();
if(activeEvent&&activeEvent.type==='blackout'){ctx.fillStyle=blackoutGrad;ctx.fillRect(0,0,VW,VH);}
drawJoystick();
if(damageFlash>0){ctx.fillStyle=`rgba(255,42,109,${damageFlash*.3})`;ctx.fillRect(0,0,VW,VH);}
if(whiteFlash>0){ctx.fillStyle=`rgba(255,255,255,${Math.min(.7,whiteFlash*2.4)})`;ctx.fillRect(0,0,VW,VH);}
ctx.restore();}
$('startBtn').onclick=()=>{initAudio();dailyMode=false;showCharSelect();};
$('backBtn').onclick=()=>{sfx('select');showMenu();};
$('achBtn').onclick=()=>{initAudio();showAch();};
$('achBackBtn').onclick=()=>{sfx('select');showMenu();};
$('mktBtn').onclick=()=>{initAudio();showMarket();};
$('mktBackBtn').onclick=()=>{sfx('select');showMenu();};
$('dailyBtn').onclick=()=>{initAudio();showDailyIntro();};
$('dailyStartBtn').onclick=()=>{initAudio();dailyMode=true;dailyMod=dailyModifier();showCharSelect();};
$('dailyBackBtn').onclick=()=>{dailyMode=false;showMenu();};
$('setBtn').onclick=()=>{initAudio();openSettings();};
$('settingsBackBtn').onclick=()=>{sfx('select');closeSettings();};
$('wipeBtn').onclick=()=>{
if(!confirm('Стереть весь прогресс: кредиты, импланты рынка, достижения, героев и рекорды?'))return;
try{['neon_credits','neon_market','neon_achievements','neon_scores','neon_daily','neon_chars','neon_best'].forEach(k=>localStorage.removeItem(k));}catch(e){}
location.reload();};
$('resumeBtn').onclick=resumeGame;
$('restartBtn').onclick=()=>{if(state==='paused'||state==='gameover'||state==='victory')restartGame();};
$('quitBtn').onclick=()=>{if(state==='paused'||state==='gameover'||state==='victory')quitToMenu();};
$('retryBtn').onclick=()=>{if(state!=='gameover')return;ngPlus=0;dailyMode=false;showCharSelect();};
$('menuBtn').onclick=()=>{if(state!=='gameover')return;ngPlus=0;dailyMode=false;quitToMenu();};
$('pauseBtn').onclick=()=>{if(state==='playing')pauseGame();else if(state==='paused')resumeGame();};
$('muteBtn').onclick=e=>{e.stopPropagation();toggleMute();};
$('ngBtn').onclick=()=>{if(state!=='victory')return;ngPlus++;dailyMode=false;showCharSelect();};
$('vmenuBtn').onclick=()=>{if(state!=='victory')return;ngPlus=0;dailyMode=false;quitToMenu();};
$('rrRetryBtn').onclick=()=>{if(state!=='gameover'&&state!=='victory')return;$('runreport').classList.remove('show');dailyMode=false;ngPlus=0;showCharSelect();};
$('rrMenuBtn').onclick=()=>{if(state!=='gameover'&&state!=='victory')return;$('runreport').classList.remove('show');dailyMode=false;ngPlus=0;quitToMenu();};
addEventListener('resize',resizeCanvas);
addEventListener('orientationchange',()=>setTimeout(resizeCanvas,150));
function injectIcons(){
$('startBtn').insertAdjacentHTML('afterbegin',icon('bolt',18));
$('dailyBtn').insertAdjacentHTML('afterbegin',icon('clock',14));
$('mktBtn').insertAdjacentHTML('afterbegin',icon('coin',14));
$('achBtn').insertAdjacentHTML('afterbegin',icon('trophy',14));
$('setBtn').insertAdjacentHTML('afterbegin',icon('gear',14));
$('controlsText').innerHTML=isTouch
?'<b>Слева</b> — джойстик | <b>Тап справа</b> — способность<br>Атака автоматическая • Боссы каждые 5 волн • Пауза ⏸ сверху<br>Импланты каждые 5 уровней • Взламывай терминалы'
:'<b>WASD</b> — движение | <b>SPACE</b> — способность | <b>ESC</b> — пауза | <b>M</b> — звук<br>Атака автоматическая • Боссы каждые 5 волн • Районы каждые 5 волн<br>Импланты каждые 5 уровней • Взламывай терминалы';}
loadSettings();loadMuted();loadChars();loadAch();loadMarket();
bindSettings();syncSettings();injectIcons();updateMuteBtn();
resizeCanvas();showMenu();requestAnimationFrame(loop);
