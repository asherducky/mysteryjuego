// ===== The Gatekeeper: every pose is the standing figure (gatekeeper-art.js) bent as a whole, never redrawn =====
// Everything here is drawn at 3 screen pixels per art pixel, so moves are as sharp as the idle.
const gkGrid=([w,s])=>{const o=[],r=/([A-Za-z.])(\d*)/g;let m;while((m=r.exec(s))){const i=m[1]==='.'?-1:'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefgh'.indexOf(m[1]);for(let n=+(m[2]||1);n>0;n--)o.push(i<0?null:GKPAL[i]);}const g=[];for(let i=0;i<o.length;i+=w)g.push(o.slice(i,i+w));return g;};
const GKW=171,GKH=150,GKC=['#0c0b1a','#1d1a3f','#2b285a','#464578','#6e6d9f','#a3a2ca','#eceaff'];   // canvas of every pose (feet at the bottom middle), and the crystal colours
// ---- the figure, split into the man and the ring behind his head ----
let GKMAN=null,GKRING=null;
function gkSplit(){if(GKMAN)return;const g=gkGrid(GKART.big),R=g.map(r=>r.map(()=>null)),lit=new Set(['#6e6d9f','#565489','#464578','#3c3975','#323159','#2b285a','#3b3857','#292740','#22213f','#1d1a3f']);
 const flood=(x,y,y0,y1,to)=>{const q=[[x,y]];while(q.length){const [a,b]=q.pop();if(b<y0||b>y1||!g[b]||!lit.has(g[b][a]))continue;if(to)to[b][a]=g[b][a];g[b][a]=null;q.push([a+1,b],[a-1,b],[a,b+1],[a,b-1]);}};
 for(const [x,y] of [[52,3],[52,16],[32,28],[72,28],[63,43],[36,39]])flood(x,y,0,47,R);
 for(let y=0;y<126;y++)for(let x=0;x<93;x++)if(x<33&&y>58&&y<75||x>70&&y>34&&y<59||x>66&&y>50&&y<78&&lit.has(g[y][x])||x>78&&y>76&&y<86&&lit.has(g[y][x])||x>66&&y>52&&y<67)g[y][x]=null;
 for(const [x,y] of [[64,121],[66,118],[68,124]])flood(x,y,116,125);GKMAN=g;GKRING=R;}
// bend: lean (pixels the hat moves toward the player), sink (rows taken out of the robe), flare (how far the cloak streams back)
function gkBend(o={}){gkSplit();const sink=o.sink||0,lean=o.lean||0,rows=[],cut=new Set();for(let i=0;i<sink;i++)cut.add(Math.round(72+i*36/sink));for(let y=0;y<126;y++)if(!cut.has(y))rows.push(y);
 const top=GKH-rows.length,off=y=>-Math.round(lean*Math.pow((125-y)/105,1.15)),g=Array.from({length:GKH},()=>Array(GKW).fill(null)),cx=GKW>>1;
 rows.forEach((y,j)=>{const f=1+(o.flare||0)*Math.max(0,(y-52)/74);for(let X=0;X<GKW;X++){const d=X-cx-off(y),q=d>8?8+(d-8)/f:d,x=Math.round(q+46);let c=(GKMAN[y]||[])[x];if(!c)continue;g[top+j][X]=c;}});
 return g;}
// ---- crystals, spikes, the gate, the slash: all flat steps of the same violet ----
const gkCrystal=(p,x,y,w,h,tilt=0,glow=0)=>{const P=k=>[[x-w*k+tilt*0,y+h*.55*k],[x-w*k*.9+tilt*.4,y-h*.45*k],[x+tilt*k,y-h*k],[x+w*k+tilt*.4,y-h*.55*k],[x+w*k*.9,y+h*.45*k],[x,y+h*k]];p.poly(P(1),GKC[0],{seam:0});p.poly(P(.82),GKC[1+glow],{seam:0});p.poly(P(.6),GKC[2+glow],{seam:0});p.poly(P(.36),GKC[3+glow],{seam:0});if(h>7)p.line(x-w*.3,y-h*.35,x-w*.3,y+h*.1,GKC[4+glow]);};
const gkSpike=(p,x,b,w,h,tilt,glow=0)=>{if(h<3)return;const P=k=>[[x-w*k,b],[x-w*.55*k+tilt*.5,b-h*.55*k],[x+tilt*k,b-h*k],[x+w*.6*k+tilt*.5,b-h*.45*k],[x+w*k,b]];p.poly(P(1),GKC[0],{seam:0});p.poly(P(.84),GKC[1+glow],{seam:0});p.poly(P(.62),GKC[2+glow],{seam:0});p.poly(P(.4),GKC[4+glow],{seam:0});p.line(x-w*.3,b-1,x+tilt*.7-w*.1,b-h*.66,GKC[5]);};
const GKFX={
 // spikes break out of the ground, k from 0 to 1. spread keeps the middle clear for his feet
 spikes:(k,o)=>{const p=Painter(191,86),b=85;for(let i=0;i<17;i++){const d=(i-8)/8,a=Math.abs(d),q=Math.max(0,Math.min(1,k*1.9-a*.9)),h=(o?46+22*auN(i,4):24+20*auN(i,4))*q*(a<.2?.25:1);gkSpike(p,95+d*84,b,5+auN(i,2)*4,h,d*15,i%3?0:1);}return p.g;},
 // the crescent, k from 0 (just begun) to 1 (fading): an arc that opens downward and toward the player
 slash:k=>{const W=150,H=126,g=Array.from({length:H},()=>Array(W).fill(null)),a1=-1.9-Math.min(1,k*1.8)*3.0,a0=k<.45?-1.7:-1.7-(k-.45)/.55*2.5,cx=84,cy=62;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=(x-cx)/1.22,Y=y-cy,r=Math.hypot(X,Y);let a=Math.atan2(Y,X);while(a>-1.6)a-=6.2832;while(a<=-7.88)a+=6.2832;if(a>a0||a<a1)continue;const u=(a0-a)/(a0-a1||1),w=Math.sin(Math.min(1,Math.max(0,u))*3.1416)**.8*19*(1-k*.45),e=57-r;if(e<0||e>w)continue;const z=e/w;g[y][x]=z<.07?GKC[4]:z<.42?GKC[6]:z<.62?GKC[5]:z<.8?GKC[4]:GKC[3];if(z>.8&&(x*3+y*5)%7<2)g[y][x]=null;}return g;},
 // the gate. k: how far its doors have closed
 gate:k=>{if(!k&&GKFX.base)return GKFX.base;const W=181,H=150,b=H-1,c=90,p=Painter(W,H);if(k>0){GKFX.gate(0);GKFX.base.forEach((r,y)=>r.forEach((v,x)=>{p.g[y][x]=v;}));}else{
  const arch=(r,col)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=x-c;if(Math.abs(d)<=r&&y>=b-88-Math.sqrt(r*r-d*d))p.g[y][x]=col;}};
  arch(56,GKC[0]);arch(54,GKC[2]);arch(52,GKC[3]);arch(50,GKC[1]);arch(47,GKC[0]);arch(45,'#05060e');
  for(let i=0;i<26;i++)p.px([[c-40+Math.round(auN(i,5)*80),b-8-Math.round(auN(i,6)*112)]],i%4?GKC[2]:GKC[5]);}
  const g=p.g,lw=Math.round(45*k);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=x-c,q=Math.abs(d);if(q>45||y<b-88-Math.sqrt(Math.max(0,45*45-d*d)))continue;const e=45-q;if(e>=lw)continue;const v=45-lw+e;   // each leaf slides in from its side
   const u=(b-y)%30,m=(v>5&&v<20||v>25&&v<40)&&u>4&&u<26;g[y][x]=e===lw-1?GKC[5]:e===lw-2?GKC[3]:m?((v===6||v===26||u===25)?GKC[2]:'#141326'):u===2?GKC[2]:GKC[1];}
  if(k>.97){p.ell(c,b-62,9,9,GKC[0],{seam:0}).ell(c,b-62,7.4,7.4,'#a39480',{seam:0}).ell(c,b-62,5.4,5.4,GKC[1],{seam:0}).ell(c,b-64,2,2,GKC[6],{seam:0}).poly([[c-1,b-63],[c+1,b-63],[c+2.6,b-57],[c-2.6,b-57]],GKC[6],{seam:0});}
  if(!k){gkCrystal(p,c,b-139,4,11,0,1);for(const s of [-1,1]){for(const [d,w,h] of [[61,6,104],[73,5.4,78],[83,4.6,48]])gkCrystal(p,c+s*d,b-h/2,w,h/2,0,d===61?1:0);for(const [d,h,t] of [[54,18,4],[66,26,6],[78,20,8],[86,13,6]])gkSpike(p,c+s*d,b,5,h,s*t,1);}}
  if(!k)GKFX.base=p.g;return p.g;}};
// ---- poses ----
// his own arms stay as they are in the idle: the body leans, dashes and floats, and the crystals do the work
const GKPOSE={big:()=>gkBend(),wind:()=>gkBend({lean:-9,sink:5,flare:.08}),dash:()=>gkBend({lean:34,sink:20,flare:.75}),cut:()=>gkBend({lean:24,sink:12,flare:.5}),
 key:()=>gkBend({lean:5}),toll:()=>gkBend({lean:-4}),hands:()=>gkBend({lean:9,sink:5,flare:.12}),shut:()=>gkBend({lean:-3}),rite:()=>gkBend({flare:.22})};
const GKSPR={},gkCan=(k,f)=>GKSPR[k]||(GKSPR[k]=gridCanvas(f())),gkSprite=n=>{const k='p_'+n;if(GKSPR[k])return GKSPR[k];let g;if(n==='card'){g=gkGrid(GKART.big);const m=g[0].length>>1;for(const [x,y,w,s] of GKBITS)gkGrid([w,s]).forEach((r,j)=>r.forEach((c,i)=>{const Y=g.length+y+j,X=m+x+i;if(c&&g[Y]&&X>=0&&X<g[0].length&&!g[Y][X])g[Y][X]=c;}));}else g=GKPOSE[n]();
 return GKSPR[k]={d:{w:g[0].length,h:g.length,lift:0,c:[]},n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};
// an effect as a picture, in one of n steps
const gkFx=(n,k,o,steps=12)=>{const q=Math.max(0,Math.min(steps,Math.round(k*steps)));return gkCan(n+q+(o||''),()=>GKFX[n](q/steps,o));};
// ---- which pose, when. Each move is a list of [pose, seconds]; the last one holds ----
const GKMOVES={strike:[['wind',9]],turnkey:[['key',9]],tolldead:[['toll',9]],spirithands:[['wind',.18],['hands',9]],closedoor:[['shut',9]],lastrites:[['toll',.25],['rite',9]]};
const gkLift=u=>{const mv=gkActs(u),m={lastrites:16,spirithands:6,tolldead:5}[mv]||0;return m?Math.round(m*Math.min(1,wPhase()/.4)+Math.sin(t*4)*1.5)*3:0;};
const gkUnit=u=>B&&B.E&&u.key&&B.E[u.key],gkActs=u=>CURMV&&u.key&&CURMV.k===u.key&&GKMOVES[CURMV.mv]?CURMV.mv:null;
// the basic attack follows the game's own lunge, whose blow lands on frame 16: he winds up, dashes, cuts, then slides back
const gkLunge=u=>{const a=u.anim;if(a&&a.kind==='lunge'){if(CURMV)CURMV._cut=1;return a.f;}return CURMV&&CURMV._cut?99:-1;};
function gkPose(u){const e=gkUnit(u);if(!e)return 'card';const mv=gkActs(u);if(mv==='strike'){const f=gkLunge(u);return f<0?'wind':f<10?'dash':f<36?'cut':'big';}if(mv){let s=wPhase();for(const [p,d] of GKMOVES[mv]){if(s<d)return p;s-=d;}}return e.fx&&e.fx.sealing&&e.hp>0?'shut':'big';}
NEWART.gatekeeper={n:'The Gatekeeper',k:1,w:93,h:126,hi:1,scene:'gate',draw:()=>gkSprite('card').n.g,pick:u=>{if(u.key)u.px=3;return gkSprite(gkPose(u));}};
drawModel=(function(_d){return function(u,sil){if(!u||u.redraw!=='gatekeeper')return _d(u,sil);u.px=3;const y=u.y;u.y-=gkLift(u);let r;try{r=_d(u,sil);}finally{u.y=y;}u.hh=318;u.ww=130;return r;};})(drawModel);
// ---- around him: f 0 is behind, 1 in front ----
let GKBITC=null;
// get the pictures ready a piece per frame while he stands, so no move stutters the first time
const GKWARM=[];for(const n of ['wind','dash','cut','key','toll','hands','shut','rite'])GKWARM.push(()=>gkSprite(n));for(let i=0;i<=12;i++)GKWARM.push(()=>gkFx('gate',i/12),()=>gkFx('spikes',i/12,0),()=>gkFx('spikes',i/12,1),()=>gkFx('slash',i/12));
const gkPut=(c,x,y,a=1)=>{CX.globalAlpha=Math.max(0,Math.min(1,a));CX.drawImage(c,Math.round(x/3)*3,Math.round(y/3)*3,c.width*3,c.height*3);CX.globalAlpha=1;};
const gkHoop=(x,y,r,c,a,n=60)=>{for(let i=0;i<n;i++){const q=i*6.2832/n;auR(x+Math.cos(q)*r,y+Math.sin(q)*r,6,6,c,a);}CX.globalAlpha=1;};
function gkAura(s,f){const u=Object.values(U).find(v=>v&&v.redraw==='gatekeeper');if(!u)return;gkSplit();CX.imageSmoothingEnabled=false;if(GKWARM.length&&!CURMV)GKWARM.shift()();
 const p=gkPose(u),e=gkUnit(u),mv=gkActs(u),T=mv?wPhase():0,x=Math.round(s.x/3)*3,y=s.y,seal=e&&e.fx&&e.fx.sealing;
 const lean={dash:-84,cut:-60,hands:-24,key:-12,wind:24,toll:9,shut:9}[p]||0,up=gkLift(u),sink=({dash:60,cut:36,hands:15,wind:15}[p]||0)-up;
 if(!f){
  // the gate: open behind him in the second phase, closing while he seals it
  if(e&&(s.open||mv==='closedoor'||seal)){if(e._gate==null)e._gate=t;const k=mv==='closedoor'?Math.min(1,T/.8):seal?1:0,c=gkFx('gate',k);gkPut(c,x-90*3,y-c.height*3+3,Math.min(1,(t-e._gate)/.6)*(k?.95:.8));}else if(e)e._gate=null;
  // the ring behind his head: it swells with the bell and the last rites
  const big=mv==='tolldead'?1+.12*Math.sin(T*9):mv==='lastrites'?1.25:1,R=gkCan('ring',()=>GKRING);
  if(big===1)gkPut(R,x-46*3+lean*.9,y-126*3+sink);else{const cx=x+18+lean,cy=y-291-up,r=60*big+(mv==='lastrites'?Math.min(1,T*2)*42:0);for(const [d,c] of [[0,GKC[3]],[6,GKC[4]],[-6,GKC[2]]])gkHoop(cx,cy,r+d,c,.95,96);for(let i=0;i<8;i++){const a=i*.7854+T*(mv==='lastrites'?1.2:.4);for(let q=12;q<30;q+=3)auR(cx+Math.cos(a)*(r+q),cy+Math.sin(a)*(r+q),i%2?3:6,i%2?3:6,GKC[i%2?4:5],.95);}CX.globalAlpha=1;}
  if(mv==='tolldead')for(let i=0;i<4;i++){const k=T*.9-i*.22;if(k>0&&k<1)gkHoop(x+18,y-291-up,60+k*430,k<.4?GKC[5]:GKC[3],(1-k)*.9,110);}
  if(mv==='strike'&&(p==='dash'||p==='cut')){const c=gkSprite('dash').n,h=Math.max(0,1-Math.max(0,gkLunge(u)-10)/10);if(h)for(const i of [3,2,1])gkPut(c,x-(c.width>>1)*3+i*48,y-c.height*3,.48*h/i);}
  // his crystals drift, and are pulled in or thrown out by what he does
  if(!GKBITC)GKBITC=GKBITS.map(([a,b,w,g])=>[a,b,gridCanvas(gkGrid([w,g]))]);
  const wide=p==='rite'?1.45:p==='shut'?1.3:p==='hands'?1.2:p==='dash'?.75:1;
  GKBITC.forEach(([a,b,c],i)=>{const low=b+c.height>=-9;if(low&&p!=='big')return;const dy=low?0:Math.round(Math.sin(t*(s.open?1.9:1.1)+i*1.7)*(2+i%3)),q=a<0?a*wide:a*wide;gkPut(c,x+q*3+lean*.5,y+(b+dy)*3);});return;}
 if(mv==='strike'&&p==='cut'){const k=(gkLunge(u)-10)/22;if(k<=1){const c=gkFx('slash',k);gkPut(c,x-335,y-c.height*3+9);}}
 if(mv==='spirithands'||mv==='lastrites'){const o=mv==='lastrites'?1:0,k=(T-.2)/.35;if(k>0){const c=gkFx('spikes',Math.min(1,k),o);gkPut(c,x-95*3,y-c.height*3+9);}}
 if(mv==='turnkey'){  // a crystal key turns in the air before him
  const kx=x-141,ky=y-225+Math.sin(T*5)*6,w=Math.cos(Math.min(1,Math.max(0,(T-.35)/.35))*3.1416),W=Math.max(3,Math.abs(w)*18);gkHoop(kx-3,ky-54,15,GKC[0],1,24);gkHoop(kx-3,ky-54,12,GKC[6],1,24);auR(kx-3,ky-39,9,57,GKC[0]);auR(kx-3,ky-39,6,54,GKC[5]);for(const q of [0,12])auR(w>0?kx+3:kx-W,ky+q,W,6,GKC[q?5:6]);if(T>.65&&T<1)gkHoop(kx,ky-20,(T-.65)*260,GKC[5],1-(T-.65)*2.8,40);CX.globalAlpha=1;}
 for(let i=0;i<(s.open?12:7);i++){const k=(t*(.16+auN(i)*.14)+auN(i,2))%1;auR(x+(auN(i,3)-.5)*330,y-k*300,6,6+(i%3)*6,i%3?GKC[3]:GKC[5],Math.sin(k*3.14)*.8);}CX.globalAlpha=1;}
// a quarter second to wind up before he moves
melee=(function(_m){return function(src,tg,kind){if(src&&src.redraw==='gatekeeper'&&CURMV&&CURMV.mv==='strike'){wPhase();setTimeout(()=>{if(!B||U[src.key]!==src)return;_m(src,tg,kind);if(src.anim&&src.anim.kind==='lunge')src.anim.dist+=src.x>tg.x?96:-96;   /* he is wide: stop a step short */},250);return;}return _m(src,tg,kind);};})(melee);
