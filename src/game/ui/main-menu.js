// ======================= the main menu: Backlund across the river, under a pale brass moon, in the same charcoal, gray fog and brass as the rest of the game =======================
{const st=document.createElement('style');st.textContent=`
body #title{padding:0;text-align:left;background:#0f0f12;overflow:auto}
body #title .mart{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;object-position:72% 100%;image-rendering:pixelated}
body #title .mshade{position:fixed;inset:0;background:linear-gradient(90deg,#0c0d10e6 0,#0c0d10a8 34%,#0c0d1000 66%);pointer-events:none}
body #title .mwrap{position:relative;min-height:100%;box-sizing:border-box;padding:6vh 7vw;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
body #title h1{font-size:clamp(38px,6.4vw,84px);line-height:1;letter-spacing:.1em;text-shadow:0 3px 0 #000,0 0 40px #000}
body #title .menu{width:min(330px,100%);margin:38px 0 0;gap:2px}
body #title .menu button{text-align:left;font-size:20px;padding:11px 16px;background:none;border:0;border-left:2px solid transparent;color:#ddd3bf;transition:padding .12s}
body #title .menu button:hover:not(:disabled),body #title .menu button:focus-visible{outline:0;padding-left:24px;color:var(--gold);border-left-color:var(--gold);background:linear-gradient(90deg,#c9a24a26,#c9a24a00)}
body #title .menu small{display:block;font-size:13px;color:#a89e90;margin-top:2px}
body #title .svw{justify-content:flex-start;margin:0;gap:12px;max-width:none}body #title .mhead{display:flex;align-items:center;gap:16px;margin:30px 0 14px}body #title .mhead span{font-size:20px;color:var(--ink)}body #title .mhead button{padding:6px 12px}
body #title .mver{position:fixed;right:20px;bottom:14px;font-size:14px;color:#c4baa8;text-shadow:0 1px 2px #000,0 0 8px #000}
@media(max-width:700px){body #title .mshade{background:#0c0d1099}}`;document.head.appendChild(st);}
// the version shown on the menu. Raise it for each release and tag the commit with the same number
const GAMEVER='1.0.1';
let TMENU='main',MENUPIC=null,MENURAF=0;
const MNW=480,MNH=270;
function menuPic(){if(MENUPIC)return MENUPIC;const g=214,p=PlacePainter(MNW,MNH,g,4242),smoke=[];
 p.grad(0,g,['#0c0d10','#17191e','#2a2d34','#474a50','#6c6a66']);p.stars(110,96);
 p.glow(338,62,96,'#c9b88c',.26);p.disc(338,62,25,'#d8c9a0');p.disc(331,56,5,'#b8a87e');p.disc(346,70,4,'#b8a87e');p.disc(343,51,3,'#c0b088');p.disc(329,72,2,'#b8a87e');
 for(const [x,y,w] of [[250,70,70],[352,84,90],[60,46,80],[180,30,60],[410,40,60]])p.cloud(x,y,w,'#24262c');
 // the far bank
 for(let i=0;i*17<MNW+10;i++)p.house(i*17-6,g-22,16,p.ri(26,54),'#2c2e35',{flat:i%3===0,rh:7,lit:.12,ww:2,wh:3,roof:'#23252b'});
 for(const [x,H] of [[34,96],[128,84],[232,92],[446,104]]){p.rc(x,g-22-H,8,H,'#26282e');p.rc(x-1,g-22-H,10,3,'#1d1f24');smoke.push([x+4,g-24-H]);}
 p.haze(g-90,g-10,'#8a8c90',.3);
 // the clock tower
 {const x=392,b=g-20,c='#1f2126',e='#34363d';p.rc(x-11,b-124,22,124,c);p.rc(x-11,b-124,2,124,e);p.rc(x-14,b-128,28,5,e);p.rc(x-13,b-154,26,27,c);p.rc(x-13,b-154,2,27,e);p.disc(x,b-141,9,'#101115');p.disc(x,b-141,8,'#f2d894');p.glow(x,b-141,30,'#ffd880',.3);p.line(x,b-141,x,b-147,'#2a2018');p.line(x,b-141,x+4,b-139,'#2a2018');p.rc(x-15,b-157,30,3,e);for(let k=0;k<34;k++)p.rc(x-12+k*.36,b-158-k,24-k*.72,1,k%4?c:e);p.rc(x,b-198,1,8,e);for(const q of [-13,12])p.rc(x+q,b-168,2,12,e);for(let k=0;k<5;k++)p.win(x-2,b-112+k*20,4,9,k%2);}
 for(let i=0;i*25<MNW+10;i++){const x=i*25-8;p.house(x,g-14,24,p.ri(26,46),['#1a1b20','#1e1f24','#17181c'][i%3],{rh:9,lit:.3,ww:3,wh:4,roof:'#121317'});}
 p.haze(g-60,g,'#7c7e82',.22);
 // the river, with the moon in it
 p.water(g-14,g+22,['#44474d','#23252b','#121317']);for(let y=g-12;y<g+22;y++){const w=5+((y*37)%11)+(y-g+14)*.35;if(y%3)p.rc(338-w/2+((y*13)%5)-2,y,w,1,'#d0c090',.5);if(y%4===0)p.rc(388+(y*7)%5,y,5,1,'#f0d088',.5);}
 // the embankment: railing, lamps, and somebody waiting
 const f=g+24;p.rc(0,f,MNW,MNH-f,'#141519');for(let j=0,y=f+3;y<MNH;j++){const h=4+j;for(let i=-1;i*(16+j*3)<MNW;i++){const X=i*(16+j*3)+(j%2)*8;p.rc(X,y,15+j*3,h-1,(i*7+j*5+70)%4?'#1c1d22':'#222329');p.rc(X,y,15+j*3,1,'#2e3036');}y+=h;}
 p.rc(0,f-20,MNW,2,'#0c0a11');p.rc(0,f-20,MNW,1,'#4e4636');p.rc(0,f-3,MNW,3,'#0c0a11');for(let x=2;x<MNW;x+=7){p.rc(x,f-20,1,18,'#0c0a11');if(x%3===0)p.px(x,f-22,'#0c0a11');}for(let x=30;x<MNW;x+=70){p.rc(x-2,f-25,5,26,'#0c0a11');p.disc(x,f-27,2,'#0c0a11');}
 p.lamp(252,f+6,74,'#ffcf80');p.lamp(444,f+6,74,'#ffcf80');for(const x of [252,444]){p.glow(x,f+10,46,'#ffb050',.16);}
 {const x=306,y=f+10,k='#08070c',r='#7a6a48';p.dz(x-3,y-1,26,2,'#0a080e',.6);p.rc(x-4,y-12,4,12,k);p.rc(x+2,y-12,4,12,k);for(let j=0;j<30;j++){const w=11+(j>14?(j-14)*.32:0);p.rc(x-w/2+1,y-38+j,w,1,k);}p.rc(x-6,y-38,14,4,k);p.rc(x-2,y-46,6,8,k);p.rc(x-6,y-47,14,2,k);p.rc(x-3,y-57,8,10,k);p.rc(x-3,y-49,8,1,'#8a6a3c');p.rc(x+7,y-34,3,18,k);p.rc(x+9,y-18,1,18,k);p.rc(x+7,y-19,4,1,'#8a7040');for(let j=0;j<22;j++)p.px(x+6+(j>10?1:0),y-37+j,r);p.rc(x+4,y-56,1,8,r);p.rc(x+7,y-47,1,1,r);}
 p.haze(g-8,MNH,'#8a8c90',.1);p.vig(.5);const c=p.out();c.smoke=smoke;return MENUPIC=c;}
// fog is painted once as soft banks, then slid across at two speeds
let MENUFOG=null;function menuFog(){if(MENUFOG)return MENUFOG;const c=document.createElement('canvas');c.width=MNW;c.height=70;const x=c.getContext('2d');for(let i=0;i<15;i++){const a=(i*97)%MNW,b=26+(i*29)%22,r=46+(i*31)%40;for(const o of [-MNW,0,MNW]){x.save();x.translate(a+o,b);x.scale(1,.26);const q=x.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(173,181,191,.2)');q.addColorStop(1,'rgba(173,181,191,0)');x.fillStyle=q;x.fillRect(-r,-r,r*2,r*2);x.restore();}}return MENUFOG=c;}
function menuAlive(){if(typeof cancelAnimationFrame!=='function'||typeof ImageData==='undefined')return;cancelAnimationFrame(MENURAF);const c=$('mart');if(!c)return;const pic=menuPic(),fog=menuFog(),k=2,x=c.getContext('2d');c.width=MNW*k;c.height=MNH*k;let last=0;
 const still=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const run=now=>{if(!c.isConnected||MODE!=='title')return;if(!still)MENURAF=requestAnimationFrame(run);if(now-last<50&&last)return;last=now;const T=now/1000;x.imageSmoothingEnabled=false;x.drawImage(pic,0,0,MNW*k,MNH*k);
  for(const [sx,sy] of pic.smoke)for(let i=0;i<7;i++){const f=(T*.1+i/7)%1,r=Math.round(2+f*8);x.fillStyle=`rgba(62,64,70,${.4*(1-f)})`;x.fillRect(Math.round(sx+f*34-r/2)*k,Math.round(sy-f*26-r/2)*k,r*k,r*k);}
  for(let i=0;i<18;i++){const y=202+(i*17)%32,X=(i*61+T*(3+i%4))%MNW;if(Math.sin(T*1.4+i*2)>0)x.fillStyle='rgba(214,206,184,.2)',x.fillRect(Math.round(X)*k,y*k,(4+i%5)*k,k);}
  areaLive(x,{la:pic.an.la,wa:[],mote:null},k,T,0);
  for(const [y,sp,a] of [[150,5,.8],[196,-9,1]]){const o=((T*sp)%MNW+MNW)%MNW;x.globalAlpha=a;for(const q of [o-MNW,o])x.drawImage(fog,Math.round(q)*k,y*k,MNW*k,70*k);}x.globalAlpha=1;};run(performance.now());}
function menuNew(){const n=[1,2,3].find(i=>!load(i));if(n)return newSlot(n);TMENU='full';titleScreen();}
function menuGo(k){TMENU=k;DELS=0;titleScreen();}
const _titleSlots=titleScreen;titleScreen=function(){_titleSlots();if(DELS&&TMENU==='main')DELS=0;const box=$('title'),slots=box.innerHTML.replace(/^<h1>.*?<\/h1>/,''),have=[1,2,3].filter(n=>load(n)),cur=load(SLOT)?SLOT:have.slice().sort((a,b)=>(load(b).saved||0)-(load(a).saved||0))[0],s=cur&&load(cur),m=s&&s.party[0];
 const main=`<div class="menu">${s?`<button onclick="playSlot(${cur})">Continue<small>${esc(m.name)} · ${m.path&&PATHS[m.path]?`Seq ${m.seq} ${PATHS[m.path].seq[seqIdx(m.seq)]}`:'Mundane'} · ${(REGIONS[s.region]||{}).n||''}</small></button>`:''}<button onclick="menuNew()">New game</button><button onclick="menuGo('saves')">${have.length?'Load game':'Import a save'}</button></div>`;
 box.innerHTML=`<canvas id="mart" class="mart" aria-hidden="true"></canvas><div class="mshade"></div><div class="mwrap"><h1>MYSTERY<br>JUEGO</h1>${TMENU==='main'?main:`<div class="mhead"><button onclick="menuGo('main')">Back</button><span>${TMENU==='full'?'All three slots are full. Delete one to start again.':'Saves'}</span></div>${slots}`}</div><span class="mver">v${GAMEVER}</span>`;menuAlive();};
// leaving the menu puts it back to its first page for next time
const _setModeMenu=setMode;setMode=function(m){if(m!=='title'){TMENU='main';DELS=0;}return _setModeMenu(m);};
addEventListener('keydown',ev=>{if(MODE!=='title')return;if(ev.key==='Escape'&&TMENU!=='main')return menuGo('main');if(ev.key!=='ArrowDown'&&ev.key!=='ArrowUp')return;const b=[...$('title').querySelectorAll('button')];if(!b.length)return;ev.preventDefault();const i=b.indexOf(document.activeElement);b[(i+(ev.key==='ArrowDown'?1:i<0?0:-1)+b.length)%b.length].focus();});
