'use strict';
const ICONS={
pistol:'<path d="M3 9h13v4h-6l-2 4H5l2-4H3z"/><path d="M16 9h5"/>',
shotgun:'<path d="M3 9h15v6H3z"/><path d="M8 15v4M13 9V6"/>',
garlic:'<path d="M12 4c4 3 6 6 6 9a6 6 0 0 1-12 0c0-3 2-6 6-9z"/><path d="M12 4V2"/>',
bolt:'<path d="M13 2 5 13h5l-2 9 8-11h-5z"/>',
rocket:'<path d="M12 2c3 3 4 7 4 10l3 4-4-1-3 3-3-3-4 1 3-4c0-3 1-7 4-10z"/><circle cx="12" cy="9" r="2"/>',
laser:'<circle cx="4" cy="12" r="2"/><path d="M6 12h10M16 8l5 4-5 4"/>',
minigun:'<circle cx="8" cy="12" r="4"/><path d="M12 10h9M12 12h9M12 14h9"/>',
poison:'<circle cx="12" cy="9" r="4"/><path d="M8 13c-2 2-2 5 0 6M16 13c2 2 2 5 0 6M12 13v7"/>',
chain:'<path d="M9 3 5 10h4l-2 7M15 7l-4 7h4l-2 7"/>',
nuke:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 10V5M10.3 13l-4.3 2.5M13.7 13l4.3 2.5"/>',
shuriken:'<path d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z"/>',
shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
bomb:'<circle cx="10" cy="14" r="6"/><path d="M14 9l3-3M17 6h3M17 6V3"/>',
teleport:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="10" stroke-dasharray="2 4"/>',
freeze:'<path d="M12 2v20M4 6l16 12M20 6L4 18"/>',
burn:'<path d="M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-5 4-7 0 2 1 3 2 3 0-2 0-4 0-6z"/>',
knock:'<path d="M3 8h10a3 3 0 1 0-3-3M3 12h14a3 3 0 1 1-3 3M3 16h8"/>',
vamp:'<path d="M5 4h14v6l-4 8-3-5-3 5-4-8z"/><path d="M9 8h.01M15 8h.01"/>',
thorns:'<path d="M4 20 8 8l3 6 3-8 3 6 3-4"/>',
precision:'<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="9" ry="4"/><circle cx="21" cy="12" r="1.5"/>',
magnet:'<path d="M6 4v8a6 6 0 0 0 12 0V4"/><path d="M6 4h4v5H6zM14 4h4v5h-4z"/>',
adren:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/><path d="M12 8l-2 4h4l-2 4"/>',
echo:'<path d="M8 5v14M12 8v8M16 5v14M20 8v8"/>',
chip:'<rect x="7" y="7" width="10" height="10"/><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/>',
battery:'<rect x="4" y="8" width="14" height="8"/><path d="M18 10h2v4h-2M7 10v4M10 10v4M13 10v4"/>',
dna:'<path d="M8 3c8 4 8 14 0 18M16 3c-8 4-8 14 0 18M9 8h6M9 16h6"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
chart:'<path d="M4 20V10M9 20V4M14 20v-8M19 20V7"/>',
drop:'<path d="M12 3c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12z"/>',
clover:'<circle cx="9" cy="9" r="3"/><circle cx="15" cy="9" r="3"/><circle cx="9" cy="15" r="3"/><circle cx="15" cy="15" r="3"/><path d="M12 12v8"/>',
gift:'<rect x="4" y="10" width="16" height="10"/><path d="M4 10h16M12 10v10M8 10a2 2 0 1 1 4-3 2 2 0 1 1 4 3"/>',
skull:'<path d="M12 3a7 7 0 0 1 7 7v4l-2 2v3H7v-3l-2-2v-4a7 7 0 0 1 7-7z"/><circle cx="9.5" cy="11" r="1.5"/><circle cx="14.5" cy="11" r="1.5"/>',
clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 3"/>',
medal:'<circle cx="12" cy="14" r="5"/><path d="M9 9 6 3M15 9l3-6"/>',
crown:'<path d="M4 18h16M4 18l-1-9 5 4 4-7 4 7 5-4-1 9z"/>',
star:'<path d="M12 3l2.5 6 6.5.5-5 4.5 1.5 6.5-5.5-3.5-5.5 3.5 1.5-6.5-5-4.5 6.5-.5z"/>',
demon:'<path d="M12 5a6 6 0 0 1 6 6v3l-2 2v3H8v-3l-2-2v-3a6 6 0 0 1 6-6z"/><circle cx="10" cy="12" r="1"/><circle cx="14" cy="12" r="1"/><path d="M6 7 3 3M18 7l3-4"/>',
swords:'<path d="M4 4l12 12M20 4 8 16M4 20l4-4M20 20l-4-4"/>',
terminal:'<rect x="3" y="5" width="18" height="12"/><path d="M7 9l3 3-3 3M12 15h5M8 21h8"/>',
brain:'<path d="M12 4c-4 0-6 3-6 6s2 8 6 8 6-5 6-8-2-6-6-6z"/><path d="M12 4v14"/>',
lock:'<rect x="6" y="11" width="12" height="9"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',
coin:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9 10h6M9 14h6"/>',
trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5a3 3 0 0 0 3 4M16 5h3a3 3 0 0 1-3 4M12 13v4M9 20h6"/>',
moon:'<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>',
wind:'<path d="M3 8h10a3 3 0 1 0-3-3M3 12h14a3 3 0 1 1-3 3M3 16h8"/>',
bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 3H4z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
check:'<path d="M4 12l5 5L20 6"/>',
cross:'<path d="M6 6l12 12M18 6 6 18"/>',
heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/>',
diamond:'<path d="M12 3l7 9-7 9-7-9z"/>',
swordup:'<path d="M12 3l4 6h-3v8h-2V9H8z"/><path d="M9 21h6"/>',
titan:'<path d="M12 5a6 6 0 0 1 6 6v3l-2 2v3H8v-3l-2-2v-3a6 6 0 0 1 6-6z"/><circle cx="10" cy="12" r="1"/><circle cx="14" cy="12" r="1"/><path d="M6 7 3 3M18 7l3-4"/>',
twins:'<circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/>',
colossus:'<rect x="6" y="4" width="12" height="16"/><path d="M9 9h.01M15 9h.01M9 14h6"/>',
architect:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5 5l14 14M19 5 5 19"/><circle cx="12" cy="12" r="3"/>',
sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9l6 6M22 9l-6 6"/>'
};
const E={};function $(id){return E[id]||(E[id]=document.getElementById(id));}
function icon(key,size,color){const body=ICONS[key]||ICONS.diamond;return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color||'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;}
function txt(id,v){const e=$(id);if(e&&e.__v!==v){e.__v=v;e.textContent=v;}}
function wid(id,v){const e=$(id);if(e&&e.__w!==v){e.__w=v;e.style.width=v;}}
function rgba(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;}
const glowCache=new Map();
function glowSprite(color,r){r=Math.max(8,Math.ceil(r/4)*4);const key=color+r;let c=glowCache.get(key);if(c)return c;c=document.createElement('canvas');c.width=c.height=r*2;const g=c.getContext('2d');const gr=g.createRadialGradient(r,r,0,r,r,r);gr.addColorStop(0,rgba(color,.5));gr.addColorStop(.45,rgba(color,.16));gr.addColorStop(1,rgba(color,0));g.fillStyle=gr;g.fillRect(0,0,r*2,r*2);glowCache.set(key,c);return c;}
function drawGlow(x,y,r,color){const s=glowSprite(color,r);ctx.drawImage(s,x-s.width/2,y-s.height/2);}
const CELL=96;let grid=new Map();
function gkey(cx,cy){return (cx+2048)*4096+(cy+2048);}
function rebuildGrid(){grid.clear();for(let i=0;i<enemies.length;i++){const e=enemies[i];if(e.dead)continue;const k=gkey(e.x/CELL|0,e.y/CELL|0);let a=grid.get(k);if(!a){a=[];grid.set(k,a);}a.push(e);}}
function forNear(x,y,rad,fn){const x0=(x-rad)/CELL|0,x1=(x+rad)/CELL|0,y0=(y-rad)/CELL|0,y1=(y+rad)/CELL|0;for(let cx=x0;cx<=x1;cx++)for(let cy=y0;cy<=y1;cy++){const a=grid.get(gkey(cx,cy));if(a)for(let i=0;i<a.length;i++)fn(a[i]);}}
function compact(arr,keep){let w=0;for(let i=0;i<arr.length;i++){const v=arr[i];if(keep(v))arr[w++]=v;}arr.length=w;}
// ===== НАСТРОЙКИ =====
let settings={music:true,musicVol:.6,sfxVol:.8,shake:true,particles:1};
let muted=false;
function loadSettings(){let s=null;try{const v=localStorage.getItem('neon_settings');if(v){s=JSON.parse(v);settings=Object.assign(settings,s);}}catch(e){}if(!s&&isTouch)settings.particles=0.4;}
function saveSettings(){try{localStorage.setItem('neon_settings',JSON.stringify(settings));}catch(e){}}
function loadMuted(){try{muted=localStorage.getItem('neon_muted')==='1';}catch(e){}}
function saveMuted(){try{localStorage.setItem('neon_muted',muted?'1':'0');}catch(e){}}
function updateMuteBtn(){const b=$('muteBtn');if(!b)return;b.innerHTML=icon(muted?'mute':'sound',18);b.classList.toggle('muted',muted);b.setAttribute('aria-label',muted?'Звук выключен (M)':'Звук включён (M)');}
function toggleMute(){muted=!muted;saveMuted();updateMuteBtn();if(!muted){initAudio();sfx('select');}}
const isTouch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
if(isTouch)document.body.classList.add('touch');
let compactUI=false;
function measureUI(){compactUI=window.innerWidth<=760||window.innerHeight<=520||(isTouch&&window.innerHeight<=640);}
// ===== РЫНОК =====
let credits=0,marketLevels={};
const MARKET=[
{id:'dmg',icon:'battery',name:'НЕЙРО-КОНДЕНСАТОР',desc:'+5% урон за уровень',max:5,base:100,growth:1.8,apply:(p,l)=>{p.dmgMult*=1+0.05*l;}},
{id:'hp',icon:'dna',name:'БИОМОНИТОР',desc:'+10 макс. HP за уровень',max:5,base:80,growth:1.8,apply:(p,l)=>{const b=10*l;p.maxHp+=b;p.hp+=b;}},
{id:'speed',icon:'gear',name:'СЕРВОПРИВОДЫ',desc:'+3% скорость за уровень',max:5,base:90,growth:1.8,apply:(p,l)=>{p.speedMult*=1+0.03*l;}},
{id:'magnet',icon:'magnet',name:'МАГНИТНЫЙ ЗАХВАТ',desc:'+10% радиус сбора за уровень',max:5,base:70,growth:1.7,apply:null},
{id:'cd',icon:'chip',name:'РЕФЛЕКС-ЧИП',desc:'-4% кулдаун способностей за уровень',max:5,base:120,growth:1.9,apply:(p,l)=>{p.abilityCdMult=Math.max(.8,p.abilityCdMult*(1-0.04*l));}},
{id:'xp',icon:'chart',name:'АНАЛИТИКА',desc:'+8% получаемого опыта за уровень',max:5,base:110,growth:1.8,apply:(p,l)=>{p.xpMult*=1+0.08*l;}},
{id:'crit',icon:'precision',name:'БОЕВАЯ ОПТИКА',desc:'+2% крит шанс за уровень',max:5,base:100,growth:1.8,apply:(p,l)=>{p.critChance+=0.02*l;}},
{id:'regen',icon:'drop',name:'НАНО-КРОВЬ',desc:'+0.2 HP/сек за уровень',max:5,base:130,growth:1.9,apply:(p,l)=>{p.regen+=0.2*l;}},
{id:'luck',icon:'clover',name:'ЧЁРНЫЙ ЯЩИК',desc:'+15% шанс бонусных орбов за уровень',max:3,base:200,growth:2.2,apply:(p,l)=>{p.luckMult+=0.15*l;}},
{id:'start',icon:'gift',name:'СТАРТОВЫЙ КОНТЕЙНЕР',desc:'ур.1: +1 случайное оружие; ур.2: +2',max:2,base:250,growth:2.5,apply:null}
];
function loadMarket(){try{const c=localStorage.getItem('neon_credits');if(c!==null)credits=parseInt(c)||0;}catch(e){}try{const m=localStorage.getItem('neon_market');if(m)marketLevels=JSON.parse(m);}catch(e){}}
function saveCredits(){try{localStorage.setItem('neon_credits',String(credits));}catch(e){}}
function saveMarket(){try{localStorage.setItem('neon_market',JSON.stringify(marketLevels));}catch(e){}}
function marketCost(it){const l=marketLevels[it.id]||0;return Math.floor(it.base*Math.pow(it.growth,l));}
function calcCredits(){return Math.floor(kills*1+wave*15+gameTime*2+bossKills*50+runBonusCredits);}
function applyMarket(p){for(const it of MARKET){const l=marketLevels[it.id]||0;if(l>0&&it.apply)it.apply(p,l);}recalcMagnetRange(p);}
function grantStartContainers(p){const l=marketLevels['start']||0;if(l<=0)return;const pool=['pistol','shotgun','garlic','lightning','missile'].filter(w=>!p.weapons[w]);for(let i=0;i<l&&pool.length;i++){const idx=Math.floor(Math.random()*pool.length);p.weapons[pool[idx]]=1;pool.splice(idx,1);}}
function buildMarket(){
$('mktCredits').innerHTML=icon('coin',20,'#ffd319')+credits+' ED';
const g=$('mktGrid');g.innerHTML='';
MARKET.forEach(it=>{
const l=marketLevels[it.id]||0,maxed=l>=it.max,cost=marketCost(it);
const card=document.createElement('div');card.className='mkt-card'+(maxed?' maxed':'');
let pips='';for(let i=0;i<it.max;i++)pips+=`<i class="${i<l?'on':''}"></i>`;
card.innerHTML=`<div class="m-name"><span class="mic">${icon(it.icon,20)}</span>${it.name}</div><div class="m-desc">${it.desc}</div><div class="m-pips">${pips}</div><button class="mkt-buy" ${(maxed||credits<cost)?'disabled':''}>${maxed?'МАКСИМУМ':'КУПИТЬ '+cost+' ED'}</button>`;
card.querySelector('.mkt-buy').onclick=()=>{if(maxed||credits<cost)return;credits-=cost;marketLevels[it.id]=l+1;saveCredits();saveMarket();sfx('orb_gold');buildMarket();};
g.appendChild(card);
});
}
function showMarket(){initAudio();sfx('select');state='market';hideAllOverlays();$('market').classList.add('show');buildMarket();}
function backFromMarket(){sfx('select');showMenu();}
// ===== CANVAS / КАМЕРА / КАЧЕСТВО =====
let VW=960,VH=600,camera={x:0,y:0};
let renderScale=1,frameEMA=16,slowT=0,fastT=0,lastRenderState='';
const cvs=$('game'),ctx=cvs.getContext('2d',{alpha:false});
let bgGrads=[],bgPatterns=[],blackoutGrad=null;
function buildBgCache(){
bgGrads=[];bgPatterns=[];
for(const b of BIOMES){
const g=ctx.createLinearGradient(0,0,0,VH);g.addColorStop(0,b.bg[0]);g.addColorStop(.5,b.bg[1]);g.addColorStop(1,b.bg[2]);bgGrads.push(g);
const t=document.createElement('canvas');t.width=t.height=192;const g2=t.getContext('2d');g2.lineWidth=1;
for(let i=0;i<4;i++){const p=i*48+.5;g2.strokeStyle=i===0?b.gridB:b.gridA;g2.beginPath();g2.moveTo(p,0);g2.lineTo(p,192);g2.stroke();g2.beginPath();g2.moveTo(0,p);g2.lineTo(192,p);g2.stroke();}
bgPatterns.push(ctx.createPattern(t,'repeat'));
}
blackoutGrad=ctx.createRadialGradient(VW/2,VH/2,90,VW/2,VH/2,Math.max(VW,VH)*.55);
blackoutGrad.addColorStop(0,'rgba(1,1,43,0)');blackoutGrad.addColorStop(1,'rgba(1,1,43,.9)');
}
function resizeCanvas(){VW=window.innerWidth;VH=window.innerHeight;measureUI();const dpr=Math.min(window.devicePixelRatio||1,2)*renderScale;cvs.style.width=VW+'px';cvs.style.height=VH+'px';cvs.width=Math.max(2,Math.floor(VW*dpr));cvs.height=Math.max(2,Math.floor(VH*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);buildBgCache();lastRenderState='';}
// ===== АУДИО =====
const AudioCtx=window.AudioContext||window.webkitAudioContext;let actx=null,musicGain=null,noiseBuf=null;
function initAudio(){try{if(!actx){actx=new AudioCtx();musicGain=actx.createGain();musicGain.gain.value=1;musicGain.connect(actx.destination);noiseBuf=actx.createBuffer(1,actx.sampleRate,actx.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;Music.start();}if(actx.state==='suspended')actx.resume();}catch(e){}}
function sfx(type){if(!actx||settings.sfxVol<=0||muted)return;try{const t=actx.currentTime,o=actx.createOscillator(),g=actx.createGain();o.connect(g);g.connect(actx.destination);
const P={shoot:{f:800,t2:400,dur:.06,type:'square',vol:.05},hit:{f:200,t2:100,dur:.08,type:'sawtooth',vol:.08},kill:{f:400,t2:80,dur:.15,type:'square',vol:.1},xp:{f:1200,t2:1800,dur:.08,type:'sine',vol:.06},lvl:{f:600,t2:1200,dur:.3,type:'triangle',vol:.15},hurt:{f:150,t2:50,dur:.2,type:'sawtooth',vol:.15},boss:{f:80,t2:40,dur:.8,type:'sawtooth',vol:.2},explode:{f:200,t2:30,dur:.3,type:'square',vol:.15},lightning:{f:2000,t2:100,dur:.1,type:'sawtooth',vol:.08},select:{f:500,t2:900,dur:.12,type:'sine',vol:.1},bomb:{f:100,t2:20,dur:.6,type:'sawtooth',vol:.25},shield:{f:800,t2:1200,dur:.3,type:'sine',vol:.15},freeze:{f:1500,t2:300,dur:.5,type:'triangle',vol:.15},teleport:{f:400,t2:2000,dur:.2,type:'sine',vol:.12},unlock:{f:600,t2:1400,dur:.4,type:'triangle',vol:.18},evo:{f:300,t2:1500,dur:.8,type:'triangle',vol:.25},laser:{f:1200,t2:600,dur:.04,type:'sine',vol:.04},poison:{f:200,t2:100,dur:.1,type:'sawtooth',vol:.06},nuke:{f:150,t2:20,dur:.8,type:'sawtooth',vol:.3},achievement:{f:523,t2:1047,dur:.5,type:'triangle',vol:.2},sniper:{f:1000,t2:200,dur:.2,type:'sine',vol:.12},ghost:{f:300,t2:100,dur:.3,type:'sine',vol:.08},swarm:{f:600,t2:900,dur:.1,type:'square',vol:.06},boss_twin:{f:100,t2:60,dur:.6,type:'square',vol:.2},boss_tank:{f:50,t2:20,dur:1,type:'sawtooth',vol:.25},boss_sniper:{f:1500,t2:400,dur:.4,type:'sine',vol:.18},boss_architect:{f:60,t2:20,dur:1.2,type:'sawtooth',vol:.3},victory:{f:400,t2:1600,dur:1.5,type:'triangle',vol:.25},orb_gold:{f:1500,t2:2500,dur:.2,type:'sine',vol:.12},orb_hp:{f:400,t2:800,dur:.25,type:'triangle',vol:.15},orb_lvl:{f:800,t2:2000,dur:.4,type:'triangle',vol:.2},orb_dmg:{f:300,t2:600,dur:.3,type:'sawtooth',vol:.15},combo_up:{f:400,t2:800,dur:.2,type:'square',vol:.1},combo_break:{f:300,t2:100,dur:.3,type:'sawtooth',vol:.15},biome:{f:200,t2:900,dur:.5,type:'triangle',vol:.18},hack:{f:900,t2:1400,dur:.15,type:'square',vol:.07},hackdone:{f:700,t2:2100,dur:.5,type:'triangle',vol:.2},alarm:{f:600,t2:300,dur:.4,type:'sawtooth',vol:.18},deny:{f:220,t2:140,dur:.1,type:'square',vol:.06}};
const p=P[type]||P.shoot;o.type=p.type;o.frequency.setValueAtTime(p.f,t);o.frequency.exponentialRampToValueAtTime(Math.max(1,p.t2),t+p.dur);g.gain.setValueAtTime(p.vol*settings.sfxVol,t);g.gain.exponentialRampToValueAtTime(.001,t+p.dur);o.start(t);o.stop(t+p.dur);}catch(e){}}
const mtof=m=>440*Math.pow(2,(m-69)/12);
function getIntensity(){if(state==='playing'){if(bosses.length>0)return 2;if(activeEvent&&activeEvent.type==='blackout')return 2;if(wave>=8)return 2;if(wave>=3)return 1;}return 0;}
const Music={step:0,nextTime:0,timer:null,tempo:104,
start(){if(!actx||this.timer)return;this.nextTime=actx.currentTime+0.1;this.timer=setInterval(()=>this.schedule(),30);},
stop(){if(this.timer){clearInterval(this.timer);this.timer=null;}},
schedule(){if(!actx)return;this.tempo=getIntensity()>=2?122:104;let guard=0;while(this.nextTime<actx.currentTime+0.15&&guard<64){this.playStep(this.step,this.nextTime);this.nextTime+=60/this.tempo/4;this.step=(this.step+1)%64;guard++;}},
playStep(s,t){if(!settings.music||settings.musicVol<=0||muted)return;const bar=(Math.floor(s/16)+currentBiome)%4,idx=s%16,I=getIntensity();const roots=[33,29,36,31],chords=[[45,48,52],[41,45,48],[48,52,55],[43,47,50]];
if(idx%4===0)this.kick(t);if(I>=1&&(idx===4||idx===12))this.snare(t);if(idx%2===1)this.hat(t,I>=2?.5:.28);
if(idx%2===0){const oct=(idx===6||idx===14)?12:0;this.bass(mtof(roots[bar]+oct),t);}
if(I>=1){const ch=chords[bar];const note=ch[(idx>>1)%3]+12+((idx%2)?12:0);if(idx%2===0||I>=2)this.arp(mtof(note),t);}
if(idx===0)this.pad(chords[bar].map(m=>mtof(m)),t,(60/this.tempo)*4);
if(I>=2&&idx%8===6)this.lead(mtof(chords[bar][2]+24),t);},
v(a){return a*settings.musicVol;},
bass(f,t){const o=actx.createOscillator(),g=actx.createGain(),fl=actx.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;fl.type='lowpass';fl.frequency.setValueAtTime(700,t);fl.frequency.exponentialRampToValueAtTime(120,t+.2);g.gain.setValueAtTime(this.v(.22),t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(fl);fl.connect(g);g.connect(musicGain);o.start(t);o.stop(t+.25);},
arp(f,t){const o=actx.createOscillator(),g=actx.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(this.v(.05),t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(musicGain);o.start(t);o.stop(t+.14);},
lead(f,t){const o=actx.createOscillator(),g=actx.createGain(),fl=actx.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;fl.type='lowpass';fl.frequency.value=2200;g.gain.setValueAtTime(this.v(.07),t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(fl);fl.connect(g);g.connect(musicGain);o.start(t);o.stop(t+.32);},
pad(freqs,t,dur){freqs.forEach(f=>{for(let d=-6;d<=6;d+=12){const o=actx.createOscillator(),g=actx.createGain(),fl=actx.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;fl.type='lowpass';fl.frequency.value=900;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(this.v(.018),t+dur*.3);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(fl);fl.connect(g);g.connect(musicGain);o.start(t);o.stop(t+dur+.05);}});},
kick(t){const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(this.v(.5),t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(musicGain);o.start(t);o.stop(t+.18);},
snare(t){const s=actx.createBufferSource(),g=actx.createGain(),fl=actx.createBiquadFilter();s.buffer=noiseBuf;fl.type='bandpass';fl.frequency.value=1800;g.gain.setValueAtTime(this.v(.18),t);g.gain.exponentialRampToValueAtTime(.001,t+.12);s.connect(fl);fl.connect(g);g.connect(musicGain);s.start(t);s.stop(t+.14);},
hat(t,vol){const s=actx.createBufferSource(),g=actx.createGain(),fl=actx.createBiquadFilter();s.buffer=noiseBuf;fl.type='highpass';fl.frequency.value=7000;g.gain.setValueAtTime(this.v(vol*.15),t);g.gain.exponentialRampToValueAtTime(.001,t+.04);s.connect(fl);fl.connect(g);g.connect(musicGain);s.start(t);s.stop(t+.06);}};
// ===== ДОСТИЖЕНИЯ =====
const ACHIEVEMENTS=[
{id:'kill100',name:'Первая кровь',icon:'drop',desc:'Убей 100 врагов за забег',target:100,type:'kills',reward:'Стартовый HP +10',rewardApply:p=>{p.maxHp+=10;p.hp+=10;}},
{id:'kill500',name:'Истребитель',icon:'skull',desc:'Убей 500 врагов за забег',target:500,type:'kills',reward:'+5% урон',rewardApply:p=>{p.dmgMult*=1.05;}},
{id:'kill1000',name:'Машина смерти',icon:'demon',desc:'Убей 1000 врагов за забег',target:1000,type:'kills',reward:'+10% скорость атаки',rewardApply:p=>{p.fireRateMult*=0.9;}},
{id:'time5',name:'Выживший',icon:'clock',desc:'Продержись 5 минут',target:300,type:'time',reward:'Стартовый HP +20',rewardApply:p=>{p.maxHp+=20;p.hp+=20;}},
{id:'time10',name:'Ветеран',icon:'medal',desc:'Продержись 10 минут',target:600,type:'time',reward:'+10% урон',rewardApply:p=>{p.dmgMult*=1.1;}},
{id:'time15',name:'Легенда',icon:'crown',desc:'Продержись 15 минут',target:900,type:'time',reward:'+20% ко всему',rewardApply:p=>{p.dmgMult*=1.2;p.speedMult*=1.2;p.fireRateMult*=0.8;}},
{id:'lvl10',name:'Опытный',icon:'star',desc:'Достигни 10 уровня',target:10,type:'level',reward:'Стартовый уровень 2',rewardApply:p=>{p.level=2;p.xpNeeded=12;}},
{id:'lvl20',name:'Мастер',icon:'star',desc:'Достигни 20 уровня',target:20,type:'level',reward:'+25 макс HP',rewardApply:p=>{p.maxHp+=25;p.hp+=25;}},
{id:'lvl30',name:'Грандмастер',icon:'star',desc:'Достигни 30 уровня',target:30,type:'level',reward:'+1 снаряд',rewardApply:p=>{p.projectiles++;}},
{id:'boss5',name:'Охотник на боссов',icon:'titan',desc:'Убей 5 боссов за забег',target:5,type:'bosses',reward:'+15% урон по боссам',rewardApply:p=>{p.bossDmgMult=(p.bossDmgMult||1)*1.15;}},
{id:'boss10',name:'Убийца титанов',icon:'colossus',desc:'Убей 10 боссов за забег',target:10,type:'bosses',reward:'+30% урон по боссам',rewardApply:p=>{p.bossDmgMult=(p.bossDmgMult||1)*1.3;}},
{id:'boss20',name:'Повелитель боссов',icon:'burn',desc:'Убей 20 боссов за забег',target:20,type:'bosses',reward:'x2 урон по боссам',rewardApply:p=>{p.bossDmgMult=(p.bossDmgMult||1)*2;}},
{id:'weapons3',name:'Арсенал',icon:'pistol',desc:'Собери 3 разных оружия',target:3,type:'weapons',reward:'+10% ко всему',rewardApply:p=>{p.dmgMult*=1.1;p.speedMult*=1.1;}},
{id:'weapons5',name:'Оружейник',icon:'swords',desc:'Собери 5 разных оружий',target:5,type:'weapons',reward:'+20% урон',rewardApply:p=>{p.dmgMult*=1.2;}},
{id:'hack3',name:'Нетраннер',icon:'terminal',desc:'Взломай 3 терминала за забег',target:3,type:'hacks',reward:'+10% опыта навсегда',rewardApply:p=>{p.xpMult*=1.1;}},
{id:'perk3',name:'Киберпсих',icon:'brain',desc:'Вживи 3 импланта за забег',target:3,type:'perks',reward:'+10% урон навсегда',rewardApply:p=>{p.dmgMult*=1.1;}},
{id:'victory1',name:'Выход из сети',icon:'architect',desc:'Пройди Протокол Выхода',target:1,type:'victories',reward:'+500 ED',rewardApply:p=>{}},
{id:'ng3',name:'Рекурсия',icon:'architect',desc:'Пройди NG+3',target:3,type:'ngmax',reward:'x2 кредиты навсегда',rewardApply:p=>{}},
{id:'unlock_ninja',name:'Ниндзя',icon:'shuriken',desc:'Убей 500 врагов (всего)',target:500,type:'total_kills',reward:'Разблокирует Ниндзя',rewardApply:p=>{},unlockChar:'ninja'},
{id:'unlock_paladin',name:'Паладин',icon:'shield',desc:'Продержись 10 минут (всего)',target:600,type:'total_time',reward:'Разблокирует Паладина',rewardApply:p=>{},unlockChar:'paladin'}
];
let achProgress={},achUnlocked={},totalStats={kills:0,time:0,bosses:0,games:0,victories:0,ngMax:0},scores=[],dailyScores={};
function loadAchievements(){try{const s=localStorage.getItem('neon_achievements');if(s){const d=JSON.parse(s);achProgress=d.progress||{};achUnlocked=d.unlocked||{};totalStats=d.total||{kills:0,time:0,bosses:0,games:0,victories:0,ngMax:0};}}catch(e){}try{const sc=localStorage.getItem('neon_scores');if(sc)scores=JSON.parse(sc);}catch(e){scores=[];}try{const ds=localStorage.getItem('neon_daily');if(ds)dailyScores=JSON.parse(ds);}catch(e){dailyScores={};}}
function saveAchievements(){try{localStorage.setItem('neon_achievements',JSON.stringify({progress:achProgress,unlocked:achUnlocked,total:totalStats}));}catch(e){}}
function saveScores(){try{localStorage.setItem('neon_scores',JSON.stringify(scores));}catch(e){}}
function saveDaily(){try{localStorage.setItem('neon_daily',JSON.stringify(dailyScores));}catch(e){}}
function recordScore(c,t,w,k){scores.push({c,t,w,k});scores.sort((a,b)=>b.t-a.t);scores=scores.slice(0,5);saveScores();}
function recordDailyScore(c,t,w,k){const today=getTodaySeed();if(!dailyScores[today])dailyScores[today]=[];dailyScores[today].push({c,t,w,k});dailyScores[today].sort((a,b)=>b.t-a.t);dailyScores[today]=dailyScores[today].slice(0,5);saveDaily();}
function getTodaySeed(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function buildBoard(){const b=$('board');if(!scores.length){b.innerHTML='<h3>// ТОП-5 ЗАБЕГОВ //</h3><div class="empty">Пока пусто... стань первым.</div>';return;}let h='<h3>// ТОП-5 ЗАБЕГОВ //</h3>';scores.forEach((s,i)=>{const ch=CHARACTERS[s.c];h+=`<div class="row"><span class="pos">${i+1}.</span><span class="who">${icon(ch?ch.icon:'diamond',14)} ${ch?ch.name:'?'}</span><span class="t">${fmtTime(s.t)}</span><span>волна ${s.w}</span><span>${s.k} уб.</span></div>`;});b.innerHTML=h;}
function updateAchProgress(type,value){let changed=false;for(const a of ACHIEVEMENTS){if(a.type!==type||achUnlocked[a.id])continue;const old=achProgress[a.id]||0,nv=Math.max(old,value);if(nv!==old){achProgress[a.id]=nv;changed=true;}if(nv>=a.target)unlockAchievement(a);}if(changed)saveAchievements();}
function unlockAchievement(a){if(achUnlocked[a.id])return;achUnlocked[a.id]=true;showAchToast(a);if(a.unlockChar){unlockedChars.add(a.unlockChar);saveUnlockedChars();}if(a.id==='victory1'){credits+=500;saveCredits();}saveAchievements();}
let unlockedChars=new Set(['shooter','monk','mage','engineer']);
function loadUnlockedChars(){try{const s=localStorage.getItem('neon_chars');if(s)unlockedChars=new Set(JSON.parse(s));}catch(e){}}
function saveUnlockedChars(){try{localStorage.setItem('neon_chars',JSON.stringify([...unlockedChars]));}catch(e){}}
const CHARACTERS={
shooter:{name:'СТРЕЛОК',icon:'pistol',color:'#05d9e8',desc:'Мастер огнестрельного оружия.',weapon:'pistol',weaponLvl:2,bonus:'+20% урон',apply:p=>{p.dmgMult=1.2;}},
monk:{name:'МОНАХ',icon:'garlic',color:'#76ff03',desc:'Мастер ближнего боя и исцеления.',weapon:'garlic',weaponLvl:1,bonus:'+0.5 реген/сек',apply:p=>{p.regen=0.5;}},
mage:{name:'МАГ',icon:'bolt',color:'#b967ff',desc:'Повелитель стихий.',weapon:'lightning',weaponLvl:1,bonus:'+30% дальность',apply:p=>{p.range=Math.floor(p.range*1.3);}},
engineer:{name:'ИНЖЕНЕР',icon:'rocket',color:'#ffd319',desc:'Специалист по взрывчатке.',weapon:'missile',weaponLvl:1,bonus:'+50% AoE',apply:p=>{p.aoeMult=1.5;}},
ninja:{name:'НИНДЗЯ',icon:'shuriken',color:'#d1f7ff',desc:'Быстрый и смертоносный.',weapon:'pistol',weaponLvl:1,bonus:'+40% скорость',apply:p=>{p.speedMult=1.4;p.critChance=0.1;}},
paladin:{name:'ПАЛАДИН',icon:'shield',color:'#ff9e00',desc:'Несокрушимый защитник.',weapon:'garlic',weaponLvl:1,bonus:'+50 HP, броня',apply:p=>{p.maxHp+=50;p.hp=p.maxHp;p.armor=2;}}};
const ABILITIES=[
{key:'bomb',name:'Бомба',icon:'bomb',unlockLvl:2,cd:30,activate:p=>{const radius=200,dmg=p.dmg*p.dmgMult*5;for(let i=0;i<80;i++){const a=Math.random()*Math.PI*2,s=100+Math.random()*400;particles.push({x:p.x,y:p.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.8+Math.random()*.4,color:['#ff9800','#ffd319','#ff2a6d','#fff'][Math.floor(Math.random()*4)],size:3+Math.random()*4,trail:true});}for(let i=0;i<40;i++){const a=(i/40)*Math.PI*2;particles.push({x:p.x+Math.cos(a)*radius,y:p.y+Math.sin(a)*radius,vx:Math.cos(a)*50,vy:Math.sin(a)*50,life:.5,color:'#ffd319',size:4,trail:false,glow:'#ff9800'});}forNear(p.x,p.y,radius+80,e=>{if(e.dead)return;const dx=e.x-p.x,dy=e.y-p.y,d2=dx*dx+dy*dy,rr=radius+e.r;if(d2<rr*rr)damageEnemy(e,dmg*(1-Math.sqrt(d2)/rr));});screenShake=30;sfx('bomb');}},
{key:'shield',name:'Щит',icon:'shield',unlockLvl:5,cd:45,activate:p=>{p.shieldTime=3;p.invuln=3;sfx('shield');for(let i=0;i<30;i++){const a=(i/30)*Math.PI*2;particles.push({x:p.x+Math.cos(a)*30,y:p.y+Math.sin(a)*30,vx:Math.cos(a)*10,vy:Math.sin(a)*10,life:3,color:'#05d9e8',size:3,trail:false,glow:'#7df9ff',follow:true});}}},
{key:'teleport',name:'Телепорт',icon:'teleport',unlockLvl:8,cd:15,activate:p=>{let dx=0,dy=0;if(keys['w']||keys['ц']||keys['arrowup'])dy-=1;if(keys['s']||keys['ы']||keys['arrowdown'])dy+=1;if(keys['a']||keys['ф']||keys['arrowleft'])dx-=1;if(keys['d']||keys['в']||keys['arrowright'])dx+=1;if(joy.active){const jx=joy.x-joy.bx,jy=joy.y-joy.by,jl=Math.hypot(jx,jy);if(jl>8){dx+=jx/jl;dy+=jy/jl;}}const len=Math.hypot(dx,dy);if(len===0){const a=Math.random()*Math.PI*2;dx=Math.cos(a);dy=Math.sin(a);}else{dx/=len;dy/=len;}for(let i=0;i<20;i++){const a=Math.random()*Math.PI*2;particles.push({x:p.x+Math.cos(a)*15,y:p.y+Math.sin(a)*15,vx:Math.cos(a)*100,vy:Math.sin(a)*100,life:.4,color:'#b967ff',size:3,trail:false,glow:'#b967ff'});}p.x+=dx*220;p.y+=dy*220;for(let i=0;i<20;i++){const a=Math.random()*Math.PI*2;particles.push({x:p.x+Math.cos(a)*15,y:p.y+Math.sin(a)*15,vx:Math.cos(a)*100,vy:Math.sin(a)*100,life:.4,color:'#b967ff',size:3,trail:false,glow:'#b967ff'});}p.invuln=Math.max(p.invuln,.5);sfx('teleport');}},
{key:'freeze',name:'Заморозка',icon:'freeze',unlockLvl:12,cd:60,activate:p=>{for(const e of enemies)e.frozen=4;for(let i=0;i<60;i++){const a=Math.random()*Math.PI*2,r=Math.random()*300;particles.push({x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,vx:(Math.random()-.5)*40,vy:-20-Math.random()*30,life:1+Math.random(),color:'#e0ffff',size:2+Math.random()*2,trail:false,glow:'#7df9ff',snow:true});}screenShake=10;sfx('freeze');}}];
const WEAPONS={
pistol:{name:'Пистолет',icon:'pistol',maxLvl:5,desc:'Базовая стрельба'},
shotgun:{name:'Дробовик',icon:'shotgun',maxLvl:5,desc:'Веер пуль'},
garlic:{name:'Чеснок',icon:'garlic',maxLvl:5,desc:'Аура урона'},
lightning:{name:'Молния',icon:'bolt',maxLvl:5,desc:'Цепная молния'},
missile:{name:'Ракета',icon:'rocket',maxLvl:5,desc:'Самонаводящаяся'},
laser:{name:'Лазер',icon:'laser',maxLvl:1,desc:'Непрерывный луч',evo:true},
minigun:{name:'Миниган',icon:'minigun',maxLvl:1,desc:'Скорострельный веер',evo:true},
poison:{name:'Яд. облако',icon:'poison',maxLvl:1,desc:'Урон + замедление',evo:true},
chainlightning:{name:'Цепн. молния',icon:'chain',maxLvl:1,desc:'Всегда крит',evo:true},
nuke:{name:'Ядер. ракета',icon:'nuke',maxLvl:1,desc:'Огромный AoE',evo:true}};
const PASSIVES={
might:{name:'Мощь',icon:'swordup',desc:'+15% урон',max:5},
speed:{name:'Скорость',icon:'knock',desc:'+10% скорость',max:5},
maxhp:{name:'Здоровье',icon:'heart',desc:'+20 макс HP',max:5},
firerate:{name:'Скорострел',icon:'clock',desc:'-10% кулдаун',max:5},
magnet:{name:'Магнит',icon:'magnet',desc:'+50% радиус',max:5},
regen:{name:'Регенерация',icon:'star',desc:'+0.5 HP/сек',max:5},
crit:{name:'Крит',icon:'precision',desc:'+5% крит шанс',max:5},
armor:{name:'Броня',icon:'shield',desc:'-1 получ. урон',max:5}};
const EVOLUTIONS={
laser:{requires:{pistol:5,might:5},from:'pistol',name:'ЛАЗЕР',icon:'laser',sub:'Пистолет ур.5 + Мощь ур.5',color:'#ff2a6d'},
minigun:{requires:{shotgun:5,firerate:5},from:'shotgun',name:'МИНИГАН',icon:'minigun',sub:'Дробовик ур.5 + Скорострел ур.5',color:'#ff9800'},
poison:{requires:{garlic:5,maxhp:5},from:'garlic',name:'ЯДОВИТОЕ ОБЛАКО',icon:'poison',sub:'Чеснок ур.5 + Здоровье ур.5',color:'#76ff03'},
chainlightning:{requires:{lightning:5,crit:5},from:'lightning',name:'ЦЕПНАЯ МОЛНИЯ',icon:'chain',sub:'Молния ур.5 + Крит ур.5',color:'#b967ff'},
nuke:{requires:{missile:5,magnet:5},from:'missile',name:'ЯДЕРНАЯ РАКЕТА',icon:'nuke',sub:'Ракета ур.5 + Магнит ур.5',color:'#ffd319'}};
const BOSS_TYPES={
normal:{name:'КРАСНЫЙ ТИТАН',glyph:'normal',color:'#ff2a6d',r:45,hpMult:1,speed:30,dmg:1,xpMult:1,sound:'boss'},
twins:{name:'БЛИЗНЕЦЫ ХАОСА',glyph:'twins',color:'#b967ff',r:35,hpMult:0.7,speed:50,dmg:0.8,xpMult:1.5,sound:'boss_twin',count:2},
tank:{name:'ЖЕЛЕЗНЫЙ КОЛОСС',glyph:'tank',color:'#7df9ff',r:70,hpMult:3,speed:15,dmg:2,xpMult:2,sound:'boss_tank'},
sniper:{name:'ТЕНЬ-СТРЕЛОК',glyph:'sniper',color:'#ff2a6d',r:25,hpMult:0.8,speed:60,dmg:1.5,xpMult:1.8,sound:'boss_sniper'},
architect:{name:'АРХИТЕКТОР СЕТИ',glyph:'architect',color:'#b967ff',r:60,hpMult:5,speed:20,dmg:3,xpMult:5,sound:'boss_architect'}};
function getBossTypeForWave(w){if(w>=30)return'architect';if(w<10)return'normal';if(w<15)return'twins';if(w<20)return'tank';if(w<25)return'sniper';if(w<30)return'twins';const t=['normal','twins','tank','sniper'];return t[Math.floor(Math.random()*t.length)];}
const BIOMES=[
{key:'neon',name:'НЕОНОВЫЙ КВАРТАЛ',icon:'diamond',accent:'#05d9e8',bg:['#0d0221','#01012b','#0d0221'],gridA:'rgba(5,217,232,.07)',gridB:'rgba(255,42,109,.10)',ambient:'dust',desc:'Базовый микс врагов',spawnMult:1,speedMult:1,mix:{swarm:.2,runner:.3,elite:.38,tank:.45,ghost:.52,shooter:.58,sniper:.64}},
{key:'industrial',name:'ПРОМЗОНА',icon:'gear',accent:'#ff9e00',bg:['#1a0a02','#2b1002','#1a0a02'],gridA:'rgba(255,158,0,.08)',gridB:'rgba(255,42,109,.12)',ambient:'embers',desc:'Больше танков и роя',spawnMult:1.1,speedMult:0.95,mix:{swarm:.32,runner:.4,elite:.46,tank:.62,ghost:.66,shooter:.7,sniper:.74}},
{key:'data',name:'ДАТА-ЦЕНТР',icon:'terminal',accent:'#76ff03',bg:['#021a12','#012b1e','#021a12'],gridA:'rgba(118,255,3,.07)',gridB:'rgba(5,217,232,.10)',ambient:'matrix',desc:'Призраки и снайперы',spawnMult:1,speedMult:1,mix:{swarm:.14,runner:.24,elite:.3,tank:.36,ghost:.55,shooter:.68,sniper:.8}},
{key:'void',name:'ПУСТОТА',icon:'moon',accent:'#b967ff',bg:['#0a0118','#15022b','#0a0118'],gridA:'rgba(185,103,255,.08)',gridB:'rgba(255,42,109,.10)',ambient:'glitch',desc:'Элитки, ускоренный спавн',spawnMult:1.35,speedMult:1.15,mix:{swarm:.24,runner:.34,elite:.52,tank:.58,ghost:.64,shooter:.7,sniper:.76}}];
let currentBiome=0;
function getBiomeIndex(w){return Math.floor((w-1)/5)%BIOMES.length;}
function setBiomeHUD(i){const b=BIOMES[i];$('biome').innerHTML=icon(b.icon,14,b.accent)+`<span style="color:${b.accent};text-shadow:0 0 6px ${b.accent}">${b.name}</span>`;}
function announceBiome(b){showBonusToast(b.icon,'РАЙОН: '+b.name,b.desc,b.accent,2);sfx('biome');}
const PERKS=[
{id:'burn',icon:'burn',name:'ЗАЖИГАТЕЛЬНЫЕ ПУЛИ',desc:'Атаки поджигают врагов (3 сек)',apply:p=>{p.perks.burn=true;}},
{id:'knock',icon:'knock',name:'КИНЕТИКА',desc:'Криты отбрасывают врагов',apply:p=>{p.perks.knock=true;}},
{id:'vamp',icon:'vamp',name:'ВАМПИРИЗМ',desc:'5% шанс +1 HP за убийство',apply:p=>{p.perks.vamp=true;}},
{id:'thorns',icon:'thorns',name:'ОБРАТНАЯ СВЯЗЬ',desc:'Контакт с тобой наносит урон',apply:p=>{p.perks.thorns=true;}},
{id:'precision',icon:'precision',name:'ТОЧНОСТЬ',desc:'+25% критического урона',apply:p=>{p.critMult+=0.25;}},
{id:'orbit',icon:'orbit',name:'ДРОНЫ-СТРАЖИ',desc:'3 орбитальных дрона бьют врагов',apply:p=>{p.perks.orbit=true;}},
{id:'vacuum',icon:'magnet',name:'ВАКУУМ',desc:'Радиус сбора опыта x2',apply:p=>{p.perks.vacuum=true;}},
{id:'adren',icon:'adren',name:'АДРЕНАЛИН',desc:'+20% урона при HP ниже 50%',apply:p=>{p.perks.adren=true;}},
{id:'cryo',icon:'freeze',name:'КРИО-ПУЛИ',desc:'Атаки замедляют врагов на 1 сек',apply:p=>{p.perks.cryo=true;}},
{id:'echo',icon:'echo',name:'ЭХО',desc:'15% шанс двойного выстрела',apply:p=>{p.perks.echo=true;}},
{id:'cool',icon:'chip',name:'ОВЕРКЛОК',desc:'-15% кулдаун способностей',apply:p=>{p.abilityCdMult=Math.max(.5,p.abilityCdMult*0.85);}}];
let perkQueue=0;
function openPerkMenu(){
const remaining=PERKS.filter(pk=>!player.perksTaken.includes(pk.id));
if(!remaining.length){perkQueue=0;player.hp=Math.min(player.maxHp,player.hp+30);state='playing';document.body.classList.add('state-playing');document.body.classList.remove('state-paused');$('abilities').classList.add('show');return;}
state='perks';
const opts=remaining.sort(()=>Math.random()-.5).slice(0,3);
const c=$('perkOptions');c.innerHTML='';
opts.forEach(pk=>{const d=document.createElement('div');d.className='opt new';
d.innerHTML=`<div class="ic">${icon(pk.icon,36)}</div><div class="nm">${pk.name}</div><div class="ds">${pk.desc}</div><div class="tag">ИМПЛАНТ</div>`;
d.onclick=()=>{pk.apply(player);player.perksTaken.push(pk.id);perkQueue--;updateAchProgress('perks',player.perksTaken.length);hideAllOverlays();sfx('evo');updatePerkHud();recalcMagnetRange();state='playing';document.body.classList.add('state-playing');document.body.classList.remove('state-paused');$('abilities').classList.add('show');};
c.appendChild(d);});
hideAllOverlays();$('perkmenu').classList.add('show');
}
function updatePerkHud(){const el=$('perkHud');if(!player||!player.perksTaken||!player.perksTaken.length){el.style.display='none';return;}el.style.display='flex';el.innerHTML=player.perksTaken.map(id=>{const pk=PERKS.find(p=>p.id===id);return pk?icon(pk.icon,16):'';}).join('');}
const DAILY_MODIFIERS=[
{id:'fast',icon:'wind',name:'УСКОРЕНИЕ',desc:'Враги на 30% быстрее',apply:p=>{},enemyMult:{speed:1.3}},
{id:'glass',icon:'diamond',name:'СТЕКЛО',desc:'HP игрока = 50, но урон x2',apply:p=>{p.maxHp=50;p.hp=50;p.dmgMult*=2;}},
{id:'shotgun',icon:'shotgun',name:'ТОЛЬКО ДРОБОВИК',desc:'Стартовое оружие — дробовик ур.3',apply:p=>{p.weapons={shotgun:3};}},
{id:'noregen',icon:'drop',name:'БЕЗ РЕГЕНЕРАЦИИ',desc:'Регенерация отключена',apply:p=>{p.regen=0;}},
{id:'elite',icon:'skull',name:'ЭЛИТНЫЙ ДЕСАНТ',desc:'Больше элиток, меньше обычных',apply:p=>{},enemyMult:{eliteChance:0.5}},
{id:'slow',icon:'clock',name:'ЗАМЕДЛЕНИЕ',desc:'Скорость игрока -20%',apply:p=>{p.speedMult*=0.8;}}
];
let dailyMode=false,dailySeed='',dailyModifier=null;
function getDailyModifier(){const today=getTodaySeed();const idx=Math.abs(today.split('-').reduce((a,b)=>a+parseInt(b),0))%DAILY_MODIFIERS.length;return DAILY_MODIFIERS[idx];}
function showDailyIntro(){
dailyModifier=getDailyModifier();
const today=getTodaySeed();
$('dailyInfo').innerHTML=`<div style="font-size:20px;color:var(--purple);margin-bottom:10px">${icon('clock',24)} СЕГОДНЯ: ${today}</div><div style="font-size:16px;color:var(--cyan);margin-bottom:10px">МОДИФИКАТОР: ${icon(dailyModifier.icon||'bolt',20)} ${dailyModifier.name}</div><div style="font-size:14px;color:rgba(209,247,255,.7)">${dailyModifier.desc}</div><div style="margin-top:16px;font-size:13px;color:var(--yellow)">Цель: дойти до волны 30 и победить АРХИТЕКТОРА</div>`;
state='dailyintro';
hideAllOverlays();$('dailyintro').classList.add('show');
}
// ===== ВВОД =====
const keys={};let spaceJustPressed=false;
const joy={active:false,id:null,bx:0,by:0,x:0,y:0};
addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();if(!keys[' '])spaceJustPressed=true;}
if(e.key==='Escape'){if(state==='playing')pauseGame();else if(state==='paused')resumeGame();else if(state==='settings')closeSettings();else if(state==='market')backFromMarket();else if(state==='charselect')backToMenu();else if(state==='dailyintro'){dailyMode=false;showMenu();}else if(state==='achievements')backFromAch();}
if(e.key==='m'||e.key==='ь'||e.key==='M'||e.key==='Ь')toggleMute();
keys[e.key.toLowerCase()]=true;if(e.code==='Space')keys[' ']=true;});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;if(e.code==='Space')keys[' ']=false;});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pauseGame();});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('pointerdown',()=>initAudio());
cvs.addEventListener('touchstart',e=>{e.preventDefault();if(state!=='playing')return;for(const t of e.changedTouches){if(t.clientX<VW*0.5){if(!joy.active){joy.active=true;joy.id=t.identifier;joy.bx=t.clientX;joy.by=t.clientY;joy.x=t.clientX;joy.y=t.clientY;}}else{if(!tryUseAbility())denyAbility();}}},{passive:false});
cvs.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){if(joy.active&&t.identifier===joy.id){joy.x=t.clientX;joy.y=t.clientY;}}},{passive:false});
function joyEnd(e){for(const t of e.changedTouches){if(joy.active&&t.identifier===joy.id){joy.active=false;joy.id=null;}}}
cvs.addEventListener('touchend',joyEnd);cvs.addEventListener('touchcancel',joyEnd);
let denyT=null;
function denyAbility(){const el=$('abilities');el.classList.remove('deny');void el.offsetWidth;el.classList.add('deny');sfx('deny');if(denyT)clearTimeout(denyT);denyT=setTimeout(()=>el.classList.remove('deny'),320);}
// ===== СОСТОЯНИЕ =====
let state='menu',player=null,enemies=[],bullets=[],xpOrbs=[],particles=[],eBullets=[];
let wave=1,waveTimer=0,waveDuration=25,gameTime=0,kills=0,bossKills=0,hackCount=0;
let bosses=[],screenShake=0,damageFlash=0,abilityCooldowns={};
let prevLevelForUnlock=1,evolvedSet=new Set(),runAchievementsChecked=new Set(),dmgBonusTimer=0,achTick=0;
let comboCount=0,comboMultiplier=1,comboTimer=0,comboMax=1,comboToastTimeout=null;
const COMBO_TIMEOUT=3,COMBO_PER_MULT=10;
let renderT=0,eventTimer=40,activeEvent=null,terminal=null,runBonusCredits=0;
const TERMINAL_CHANNEL=8,TERMINAL_RADIUS=70,TERMINAL_LIFE=25;
const MAX_ENEMIES=350,MAX_BULLETS=400,MAX_EBULLETS=300,MAX_ORBS=300;
let ngPlusLevel=0,isVictory=false,hitStopTimer=0,levelUpQueue=0,abilityUsed=false;
let runTelemetry={killsByMinute:[],dpsByMinute:[],damageDealt:0};
function startTelemetry(){runTelemetry={killsByMinute:[],dpsByMinute:[],damageDealt:0};}
function teleBucket(){const b=Math.floor(gameTime/10);while(runTelemetry.killsByMinute.length<=b)runTelemetry.killsByMinute.push(0);while(runTelemetry.dpsByMinute.length<=b)runTelemetry.dpsByMinute.push(0);return b;}
function recordKill(){runTelemetry.killsByMinute[teleBucket()]++;}
function recordDamage(d){const b=teleBucket();runTelemetry.dpsByMinute[b]+=d;runTelemetry.damageDealt+=d;}
function triggerHitStop(ms=40){if(!settings.shake)return;hitStopTimer=ms;const el=$('hitstop');el.classList.add('on');setTimeout(()=>{el.classList.remove('on');},ms);}
function hideAllOverlays(){
['menu','market','charselect','achievements','levelup','perkmenu','pausemenu','gameover','victory','dailyintro','runreport'].forEach(id=>{$(id).classList.remove('show');});
$('abilities').classList.remove('show');
}
// ===== ЕДИНОЕ УВЕДОМЛЕНИЕ =====
let toastTimer=0,toastPrio=0,toastKey='';
function pushToast(prio,iconKey,text,sub,color,dur){
if(compactUI&&prio<2)return;
if(toastTimer>0&&prio<toastPrio)return;
const el=$('toast'),key=iconKey+'|'+text+'|'+(sub||'');
if(key!==toastKey){
el.innerHTML=`<span class="t-ic">${icon(iconKey,compactUI?14:20,color)}</span><span class="t-tx">${text}</span>`+(sub&&!compactUI?`<span class="t-sub">${sub}</span>`:'');
el.style.setProperty('--tc',color||'#ffd319');
toastKey=key;
}
el.dataset.prio=prio;
el.classList.add('show');
toastPrio=prio;toastTimer=dur||(compactUI?1.4:2.4);
}
function clearToast(){$('toast').classList.remove('show');toastTimer=0;toastPrio=0;toastKey='';}
function showUnlockToast(k,t){pushToast(3,k,t,'','#ffd319',2.6);sfx('unlock');}
function showAchToast(a){pushToast(3,a.icon,'ДОСТИЖЕНИЕ: '+a.name,a.reward,'#ffd319',3);sfx('achievement');}
function showEvoToast(evo){pushToast(3,evo.icon,'ЭВОЛЮЦИЯ: '+evo.name,evo.sub,evo.color,3.2);sfx('evo');for(let i=0;i<100;i++){const a=Math.random()*Math.PI*2,s=100+Math.random()*400;particles.push({x:player.x,y:player.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1+Math.random()*.5,color:evo.color,size:3+Math.random()*4,trail:true,glow:evo.color});}screenShake=40;}
function showBonusToast(k,t,s,c,prio){pushToast(prio||1,k,t,s,c);}
// ===== ИГРОК =====
function makePlayer(charKey){const ch=CHARACTERS[charKey];
const p={x:0,y:0,r:14,hp:100,maxHp:100,speed:180,dmg:10,fireRate:1,projectiles:1,pierce:0,range:400,xp:0,level:1,xpNeeded:8,weapons:{},passives:{},critChance:0,critMult:2,magnetRange:80,regen:0,armor:0,dmgMult:1,fireRateMult:1,speedMult:1,aoeMult:1,bossDmgMult:1,abilityCdMult:1,xpMult:1,luckMult:1,weaponCd:{},invuln:0,shieldTime:0,perks:{},perksTaken:[],charKey,charColor:ch.color,lastDx:0,lastDy:0,poisonRadius:0,laserTarget:null};
p.weapons[ch.weapon]=ch.weaponLvl;
ch.apply(p);
p.hp=p.maxHp;
for(const id in achUnlocked){const a=ACHIEVEMENTS.find(x=>x.id===id);if(a&&a.rewardApply)a.rewardApply(p);}
if(p.level>1){let needed=8;for(let i=1;i<p.level;i++)needed=Math.floor(needed*1.35)+2;p.xpNeeded=needed;p.xp=0;}
p.hp=p.maxHp;
applyMarket(p);grantStartContainers(p);recalcMagnetRange(p);
if(dailyMode&&dailyModifier&&dailyModifier.apply)dailyModifier.apply(p);
if(ngPlusLevel>0){p.dmgMult*=1+ngPlusLevel*0.15;p.maxHp+=ngPlusLevel*20;p.hp=p.maxHp;p.speedMult*=1+ngPlusLevel*0.05;}
return p;}
function eventXpMult(){return(activeEvent&&activeEvent.type==='blackout')?1.5:1;}
function eventSpawnMult(){return(activeEvent&&activeEvent.type==='blackout')?1.3:1;}
function eventMagnetMult(){return(activeEvent&&activeEvent.type==='storm')?3:1;}
function rollEvent(){const r=Math.random();if(r<.32)startTerminal();else if(r<.57)startActiveEvent('blackout');else if(r<.82)startActiveEvent('storm');else corpDrop();}
function startTerminal(){let x=player.x,y=player.y,tries=0;do{x=player.x+(Math.random()-.5)*VW*0.8;y=player.y+(Math.random()-.5)*VH*0.8;tries++;}while(Math.hypot(x-player.x,y-player.y)<220&&tries<25);terminal={x,y,progress:0,life:TERMINAL_LIFE};showBonusToast('terminal','ТЕРМИНАЛ ДАННЫХ','Встань рядом и удерживай позицию','#05d9e8',2);sfx('hack');}
function startActiveEvent(type){activeEvent={type,timer:type==='blackout'?20:25};if(type==='blackout')showBonusToast('moon','БЛЭКАУТ','Врагов +30%, но опыта +50%','#b967ff',2);else showBonusToast('wind','ШТОРМ ДАННЫХ','Магнит орбов x3','#76ff03',2);sfx('evo');}
function corpDrop(){const n=4+Math.floor(wave/3),sm=BIOMES[currentBiome].speedMult;for(let i=0;i<n;i++){const side=Math.floor(Math.random()*4);let x,y;if(side===0){x=player.x-Math.random()*VW*0.5+Math.random()*VW*0.5;y=player.y-VH*0.5-30;}else if(side===1){x=player.x+VW*0.5+30;y=player.y-Math.random()*VH*0.5+Math.random()*VH*0.5;}else if(side===2){x=player.x-Math.random()*VW*0.5+Math.random()*VW*0.5;y=player.y+VH*0.5+30;}else{x=player.x-VW*0.5-30;y=player.y-Math.random()*VH*0.5+Math.random()*VH*0.5;}const s=1+wave*.12;enemies.push({x,y,type:'elite',r:16,hp:40*s,maxHp:40*s,speed:(50+wave*3)*sm,dmg:12+wave*2,xp:10+Math.floor(wave/2),color:'#ffd319',elite:true,hitFlash:0,frozen:0,poisoned:0,slowTimer:0,burn:0,orbitCd:0});}showBonusToast('bell','ДЕСАНТ КОРПОРАЦИИ','Элитный отряд на подходе','#ff2a6d',2);sfx('alarm');screenShake=15;}
function completeTerminal(){const gain=Math.floor(player.xpNeeded*0.9);player.xp+=gain;runBonusCredits+=150;hackCount++;updateAchProgress('hacks',hackCount);
const o1=spawnBonusOrb(terminal.x,terminal.y-20,0,false,true);if(o1)o1.type='lvl';
const o2=spawnBonusOrb(terminal.x-20,terminal.y+10,Math.ceil(player.xpNeeded*.05),true,false);if(o2)o2.type='gold';
const o3=spawnBonusOrb(terminal.x+20,terminal.y+10,Math.ceil(player.xpNeeded*.05),true,false);if(o3)o3.type='gold';
for(let i=0;i<50;i++){const a=Math.random()*Math.PI*2,s=60+Math.random()*220;particles.push({x:terminal.x,y:terminal.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.7+Math.random()*.4,color:['#05d9e8','#76ff03','#ffd319'][Math.floor(Math.random()*3)],size:3,trail:true,glow:'#05d9e8'});}
showBonusToast('check','ВЗЛОМ УСПЕШЕН','+'+gain+' XP, +150 ED','#76ff03',2);sfx('hackdone');terminal=null;
let guard=0;while(player.xp>=player.xpNeeded&&guard<50){player.xp-=player.xpNeeded;player.level++;player.xpNeeded=Math.floor(player.xpNeeded*1.35)+2;if(player.level%5===0)perkQueue++;levelUpQueue++;guard++;}}
let eventHudKey='';
function updateEventHud(){const el=$('eventHud');let key='';
if(terminal)key='t'+Math.ceil(terminal.life)+'_'+Math.round(terminal.progress/TERMINAL_CHANNEL*50);
else if(activeEvent)key=activeEvent.type+Math.ceil(activeEvent.timer);
if(key===eventHudKey)return;eventHudKey=key;
if(terminal){el.style.display='flex';el.innerHTML=icon('terminal',14)+`<span>ВЗЛОМ • <span>${Math.ceil(terminal.life)}с</span></span><div class="bar"><div class="fill" style="width:${(terminal.progress/TERMINAL_CHANNEL)*100}%"></div></div>`;}
else if(activeEvent){el.style.display='flex';const k=activeEvent.type==='blackout'?'moon':'wind';const nm=activeEvent.type==='blackout'?'БЛЭКАУТ':'ШТОРМ';el.innerHTML=icon(k,14)+`<span>${nm} • <span>${Math.ceil(activeEvent.timer)}с</span></span>`;}
else el.style.display='none';}
function syncSettingsUI(){$('sMusicOn').checked=settings.music;$('sMusicVol').value=Math.round(settings.musicVol*100);$('sSfxVol').value=Math.round(settings.sfxVol*100);$('sShake').checked=settings.shake;$('sPart').value=String(settings.particles);txt('vMusicOn',settings.music?'ВКЛ':'ВЫКЛ');txt('vMusicVol',Math.round(settings.musicVol*100)+'%');txt('vSfxVol',Math.round(settings.sfxVol*100)+'%');txt('vShake',settings.shake?'ВКЛ':'ВЫКЛ');}
function bindSettings(){$('sMusicOn').onchange=e=>{settings.music=e.target.checked;saveSettings();syncSettingsUI();};$('sMusicVol').oninput=e=>{settings.musicVol=e.target.value/100;saveSettings();syncSettingsUI();};$('sSfxVol').oninput=e=>{settings.sfxVol=e.target.value/100;saveSettings();syncSettingsUI();};$('sShake').onchange=e=>{settings.shake=e.target.checked;saveSettings();syncSettingsUI();};$('sPart').onchange=e=>{settings.particles=parseFloat(e.target.value);saveSettings();};}
function showPauseButtons(){$('resumeBtn').style.display='';$('restartBtn').style.display='';