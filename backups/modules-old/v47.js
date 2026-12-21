// ===== v47: creature shading in fixed steps + redrawn spirits =====
// --- colour helpers (hex <-> hsl) ---
function hx2hsl(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(v=>v+v).join('');const r=parseInt(c.slice(0,2),16)/255,g=parseInt(c.slice(2,4),16)/255,b=parseInt(c.slice(4,6),16)/255;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return [h,s,l];}
function hsl2hx(h,s,l){h=((h%360)+360)%360;s=Math.max(0,Math.min(1,s));l=Math.max(0,Math.min(1,l));const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));
 return '#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');}
// shadows lean cool, lights lean warm; every colour gets the same visible gap between steps
const hueTo=(h,t,a)=>{let d=((t-h+540)%360)-180;return h+d*a;};
const CRAMP={};
const CDARK={};
function cRamp(c){if(CRAMP[c])return CRAMP[c];const [h,s,l0]=hx2hsl(c),dk=CDARK[c],l=dk?l0:Math.max(.24,Math.min(.68,l0)),k=dk?.45:1;
 return CRAMP[c]=[hsl2hx(hueTo(h,250,.18),s*.9+.04,l-.2*k),hsl2hx(hueTo(h,250,.08),s,l-.1*k),hsl2hx(h,s,l),hsl2hx(hueTo(h,45,.1),s*.95,l+.11*k),hsl2hx(h,s,l+.09*k)];}
// same as paintGrid, but: no edge wobble, no checker dither, fixed steps, soft tinted outline
function paintGridC(W,H,caps,o={}){
 const g=Array.from({length:H},()=>Array(W).fill(null)),own=Array.from({length:H},()=>Array(W).fill(null));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let best=null;const cx=x+.5,cy=y+.5;
  for(const q of caps){const ax=q.a[0],ay=q.a[1],dx=q.b[0]-ax,dy=q.b[1]-ay,l2=dx*dx+dy*dy||1,tt=Math.max(0,Math.min(1,((cx-ax)*dx+(cy-ay)*dy)/l2)),px=ax+dx*tt,py=ay+dy*tt,r=q.r0+(q.r1-q.r0)*tt;
   const d=Math.hypot(cx-px,cy-py)-r,z=q.z||0;
   if(d<0&&(!best||z>best.z||(z===best.z&&d<best.d)))best={z,d,q,nx:(cx-px)/Math.max(r,.5),ny:(cy-py)/Math.max(r,.5)};}
  if(!best||best.q.erase)continue;const q=best.q;own[y][x]=q.col;if(q.flat){g[y][x]=q.col;continue;}
  const R=cRamp(q.col),l=(-best.nx*.6-best.ny*.8)*.5+.5+(q.lit||0);
  const i=l<.2?0:l<.4?1:l<.72?2:l<.9?3:3;g[y][x]=R[i];}
 // a 1px light edge only where the body faces the top-left and open air
 const s0=g.map(r=>r.slice());
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const q=own[y][x];if(!q||!s0[y][x])continue;if(!(s0[y-1]||[])[x]&&!s0[y][x-1]&&s0[y][x]!==q)g[y][x]=cRamp(q)[4];}
 const put=(x,y,c,free)=>{x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<W&&y<H&&(free||g[y][x]))g[y][x]=c;};
 for(const L of o.lines||[]){const [x0,y0,x1,y1,c,free]=L,n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)put(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,free);}
 for(const D of o.dots||[])put(D[0],D[1],D[2],1);
 // soft outline: a very dark tone of the colour next to it, not flat black
 const s=g.map(r=>r.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(s[y][x])continue;let nb=null;
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const v=(s[y+b]||[])[x+a];if(v){nb=(own[y+b]||[])[x+a]||v;break;}}
  if(nb){const [h,sa]=hx2hsl(nb);g[y][x]=hsl2hx(hueTo(h,250,.2),Math.min(.5,sa),.07);}}
 return g;}
const SPIRITM=['wraith','eye','paper','scroll','drowned','sleeper','shepherd','bellghost'];const OLDSPRITE=sprite,OLDWRAITH=MODELS.wraith;
// all creatures use the cleaner painter (people are drawn elsewhere and stay as they are)
sprite=function(u,f){const key=['C',u.model,u.col,u.eyec,u.horn,u.bill,u.big,u.legs,u.shell,u.candles,u.v,u.face,u.brain,u.kind,f].join('|');if(SPR[key])return SPR[key];
 if(!SPIRITM.includes(u.model))return OLDSPRITE(u,f);const d=MODELS[u.model](u,f),g=paintGridC(d.w,d.h,d.c,{lines:d.lines,dots:d.dots});return SPR[key]={d,n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};

// ---------------- spirits ----------------
const SHROUD=c=>shade(c,-.28);
// hooded ghost: real hood edge, shoulders, reaching clawed arms, torn hem
MODELS.wraith=(u,f)=>{const col=u.col,dk=SHROUD(col),void_='#08070c',c=[];
 c.push(Cp([14,9],[15,10],4.8,4.8,col,{z:2}));                          // hood
 c.push(Cp([12,3],[14,5],1.4,2.6,col,{z:2}));                           // hood peak
 c.push(Cp([12,11],[12,11],3.2,3.4,void_,{z:3,flat:1}));                // face in shadow
 c.push(Cp([15,16],[15,28],5,6.5,col,{z:0}));                             // robe
 c.push(Cp([11,15],[19,15],2.6,2.6,col,{z:1}));                          // shoulders
 c.push(Cp([9,17],[3,22+f],2.2,1.5,col,{z:3}),Cp([19,17],[23,23-f],1.8,1.2,dk,{z:-1})); // arms
 for(let i=0;i<5;i++){const x=10+i*2.4,len=33+(i%2?2:0)+(i===2?1:0);c.push(Cp([x,28],[x+(f?1:-1)*(i%2?.8:-.8),len],1.7,.5,i%2?dk:col,{z:i%2?-1:0}));}
 const dots=[[10,11,u.eyec],[13,11,u.eyec],[2,23+f,BONE],[1,22+f,BONE],[3,24+f,BONE]];
 const lines=[[15,17,15,27,dk],[18,18,19,27,dk]];
 if(u.kind==='chain')lines.push([7,20,22,24,'#6a6a72'],[6,26,22,29,'#6a6a72']);
 if(u.kind==='skin'){c.push(Cp([17,12],[22,26],2.4,3.2,'#c8a890',{z:4}));lines.push([19,15,20,24,'#8a6050'],[21,18,21,25,'#8a6050']);}
 if(u.kind==='book')c.push(Cp([5,22+f],[8,22+f],2,2.2,'#5a3a28',{z:4,flat:1}));
 return {w:30,h:37,lift:5,c,lines,dots};};
// floating evil eye: a great eyeball trailing nerves
MODELS.eye=(u,f)=>{const col=u.col,c=[Cp([14,12],[14,12],8.5,8.5,col),Cp([10,12],[10,12],5,5.2,'#e6dccb',{z:1}),Cp([8,12],[8,12],2.8,2.8,u.eyec,{z:2,flat:1})];
 for(let i=0;i<3;i++){const x=11+i*4;c.push(Cp([x,20],[x+(i%2?2:-2)*(f?1:-1),27+(i%2)*3],.7,.25,shade(col,.1),{z:-1}));}
 return {w:28,h:33,lift:9,c,lines:[[6,8,4,6,'#a03040'],[12,17,13,19,'#a03040'],[14,8,16,6,'#a03040']],dots:[[7,12,OUT],[8,12,OUT],[7,13,OUT],[8,11,'#ffffff']]};};
// paper demon: a cut-out paper figure with folds and a single drawn eye
MODELS.paper=(u,f)=>{const col=u.col,dk=shade(col,-.2),c=[];
 c.push(Cp([13,6],[13,6],4.2,4.2,col,{z:2,flat:0}));
 c.push(Cp([10,12],[16,12],2.2,2.2,col,{z:1}),Cp([12,13],[14,27],4,5.5,col));
 c.push(Cp([9,13],[3,17+f],1.2,.8,col,{z:3}),Cp([17,13],[23,18-f],1.2,.8,dk,{z:-1}));
 c.push(Cp([10,27],[8,34],1.6,1,col),Cp([16,27],[18,34],1.6,1,dk));
 const lines=[[13,10,13,30,dk],[9,18,17,20,dk],[9,24,17,22,dk],[10,4,16,8,dk]];
 for(let x=7;x<=19;x+=3)lines.push([x,31,x+1,33,'#08070c',1]);
 return {w:26,h:36,lift:3,c,lines,dots:[[11,6,'#08070c'],[12,6,'#08070c'],[12,5,u.eyec==='#202020'?'#a01010':u.eyec],[10,7,'#08070c'],[13,7,'#08070c']]};};
// human-skin scroll: a half-unrolled scroll that hangs in the air, with an eye drawn on it
MODELS.scroll=(u,f)=>{const col=u.col,wd='#5a3a28',c=[Cp([4,5],[24,5],1.8,1.8,wd,{z:2}),Cp([6,6],[22,6],.1,.1,col),Cp([7,6],[21,28],6.5,6.5,col,{flat:0}),Cp([5,29+f],[23,29+f],2,2,wd,{z:2})];
 c[2]=Cp([14,8],[14,26],7,7,col);
 return {w:28,h:33,lift:8,c,lines:[[9,12,19,12,shade(col,-.3)],[9,22,19,22,shade(col,-.3)],[10,15,10,19,shade(col,-.3)],[18,15,18,19,shade(col,-.3)]],
  dots:[[13,17,u.eyec],[14,17,u.eyec],[15,17,u.eyec],[14,16,OUT],[14,18,OUT],[12,17,shade(col,-.4)],[16,17,shade(col,-.4)]]};};
// drowned sailor: a bloated body in a sailor's coat, weed hanging off it
MODELS.drowned=(u,f)=>{const col=u.col,coat='#24384a',weed='#3a5a2a',c=[];
 c.push(Cp([13,8],[13,9],4.2,4.4,col,{z:2}),Cp([9,4],[17,4],1.6,1,'#1a2632',{z:3}));
 c.push(Cp([13,15],[13,25],5,5.4,coat),Cp([7,15],[3,24+f],2,1.7,col,{z:3}),Cp([19,15],[22,24-f],2,1.7,shade(coat,-.1),{z:-1}));
 c.push(Cp([10,29],[9,38],2.2,1.8,coat),Cp([16,29],[17,38],2.2,1.8,shade(coat,-.1)));
 c.push(Cp([16,6],[19,14],.8,.5,weed,{z:4}),Cp([8,18],[6,27],.8,.5,weed,{z:4}),Cp([16,22],[18,30],.8,.5,weed,{z:4}));
 return {w:26,h:40,lift:0,c,lines:[[13,16,13,28,'#d8d0b8']],dots:[[11,8,u.eyec],[14,8,u.eyec],[12,11,OUT],[13,11,OUT],[9,20,'#c9a24a'],[9,24,'#c9a24a']]};};
// deep-sleeper: a long wrapped body floating on its back, skull head
MODELS.sleeper=(u,f)=>{const col=u.col,dk=shade(col,-.22),c=[Cp([9,14],[33,15],3.6,3.2,col),Cp([5,13],[5,13],3.6,3.6,BONE,{z:1})];
 const lines=[];for(let x=11;x<=31;x+=4)lines.push([x,10,x-2,19,dk]);
 for(let i=0;i<3;i++)c.push(Cp([14+i*7,18],[15+i*7+(f?1:-1),21+i%2],.5,.2,shade(col,.15),{z:-1}));
 return {w:38,h:27,lift:10,c,lines,dots:[[4,12,OUT],[6,12,OUT],[4,13,u.eyec],[6,13,u.eyec],[5,15,OUT]]};};
// rotten shepherd: a hunched robed figure with a crook, fungus on the back
MODELS.shepherd=(u,f)=>{const col=u.col,dk=shade(col,-.25),c=[];
 c.push(Cp([11,9],[13,11],4.4,4.6,col,{z:2}),Cp([10,11],[10,11],2.6,2.6,'#08070c',{z:3,flat:1}));
 c.push(Cp([15,14],[16,30],4.6,6,col),Cp([20,13],[23,20],3,2.5,col,{z:1}));
 c.push(Cp([10,16],[5,22+f],2,1.5,col,{z:4}));
 for(let i=0;i<4;i++)c.push(Cp([19+i%2*3,12+i*3],[19+i%2*3,12+i*3],1.4,1.4,'#a8c060',{z:3}));
 return {w:28,h:38,lift:0,c,lines:[[4,6,4,37,'#5a4028',1],[4,6,7,3,'#5a4028',1],[7,3,9,5,'#5a4028',1]],dots:[[9,11,u.eyec],[11,11,u.eyec]]};};
// the Bell-Keeper: a tall grey choir robe holding a great bell, chains trailing
MODELS.bellghost=(u,f)=>{const col=u.col,dk=SHROUD(col),brass='#a8843a',c=[];
 c.push(Cp([18,9],[19,10],6.4,6.4,col,{z:2}),Cp([16,3],[18,5],1.6,3,col,{z:2}),Cp([16,11],[16,11],3.8,4,'#08070c',{z:3,flat:1}));
 c.push(Cp([19,18],[19,38],7,9,col),Cp([13,17],[25,17],3.4,3.4,col,{z:1}));
 c.push(Cp([11,20],[6,27],2.4,1.8,col,{z:4}),Cp([5,27],[5,27],1.6,1.6,BONE,{z:5}));
 c.push(Cp([5,30],[5,36],3,5,brass,{z:5}),Cp([5,28],[5,28],1.4,1.4,brass,{z:5}));
 for(let i=0;i<6;i++){const x=9+i*3.4;c.push(Cp([x,38],[x+(f?1:-1)*(i%2?.8:-.8),44+(i%2)*2],2,.6,i%2?dk:col,{z:i%2?-1:0}));}
 return {w:38,h:47,lift:4,c,lines:[[2,37,8,37,shade(brass,-.4)],[19,20,19,37,dk],[23,21,24,37,dk],[25,24,34,34,'#6a6a72'],[26,30,33,40,'#6a6a72']],
  dots:[[14,11,u.eyec],[17,11,u.eyec],[5,38,'#08070c']]};};
// the ghost models fade slightly, like the wraith always has
drawModel=(function(_d){return function(u,sil){const g=['eye','paper','scroll','sleeper','bellghost'].includes(u.model)&&!sil;if(g){CX.save();CX.globalAlpha*=.92;}try{return _d(u,sil);}finally{if(g)CX.restore();}};})(drawModel);

// who gets which body
const OLDLOOK={};(function(){const set=(id,model,extra)=>{const M=MOBS[id];if(!M||!M.look)return;OLDLOOK[id]=M.look;M.look={...M.look,model,...(extra||{})};delete M.look.big;};
 set('evileye','eye');set('spiriteye','eye');
 set('paperdemon','paper',{eyec:'#a01010'});set('skinscroll','scroll');
 set('drowned','drowned');set('deepsleeper','sleeper');set('rotshepherd','shepherd');set('bellkeeper','bellghost');
 set('ancientwraith','wraith',{kind:'chain'});set('skinshadow','wraith',{kind:'skin'});set('libshade','wraith',{kind:'book'});
 for(const k in MOBPV)delete MOBPV[k];})();
// demo: old sprite and body on the left, the new one on the right
function snapMob(k){const s=mobSprite(k);if(!s)return null;const a=document.createElement('canvas');a.width=s.w;a.height=s.h;a.getContext('2d').drawImage(s.o,s.x0,s.y0,s.w,s.h,0,0,s.w,s.h);return a;}
shadeDemo=function(){const list=['wraith','spiriteater','restless','ancientwraith','skinshadow','libshade','evileye','spiriteye','paperdemon','skinscroll','drowned','deepsleeper','rotshepherd','bellkeeper','owl','hound','squid','marshm'].filter(k=>MOBS[k]);
 const NEW=sprite,cur={};for(const k in OLDLOOK){cur[k]=MOBS[k].look;MOBS[k].look=OLDLOOK[k];}sprite=OLDSPRITE;const NW=MODELS.wraith;MODELS.wraith=OLDWRAITH;for(const k in MOBPV)delete MOBPV[k];
 const old={};try{for(const k of list)old[k]=snapMob(k);}finally{sprite=NEW;MODELS.wraith=NW;for(const k in cur)MOBS[k].look=cur[k];for(const k in MOBPV)delete MOBPV[k];}
 let d=$('shdemo');if(d)d.remove();d=document.createElement('div');d.id='shdemo';
 d.style.cssText='position:fixed;inset:20px;z-index:300;background:#121016;border:1px solid #c9a24a;overflow:auto;padding:16px;font-family:Georgia,serif;color:#e8e2d4';
 d.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">Creature art: before and after</b><button onclick="$('shdemo').remove()">Close</button></div>
 <p class="small">Left: the old sprite. Right: what the game now shows.</p><div id="shgrid" style="display:grid;grid-template-columns:repeat(auto-fill,280px);gap:14px;margin-top:10px"></div>`;document.body.appendChild(d);
 const grid=$('shgrid');const cell=(title,pairs)=>{const w=document.createElement('div');w.style.cssText='background:#1a1820;border:1px solid #2e2b36;padding:8px';
  w.innerHTML=`<div style="font-size:12px;margin-bottom:6px">${title}</div><div style="display:flex;gap:8px"></div>`;const row=w.lastChild;for(const [lab,cv] of pairs){if(!cv)continue;const box=document.createElement('div');box.style.cssText='text-align:center;font-size:10px;color:#8d8697';
   const c=document.createElement('canvas');c.width=128;c.height=150;c.style.cssText='width:128px;height:150px;image-rendering:pixelated;background:#2a2d35;display:block';
   const x=c.getContext('2d');x.imageSmoothingEnabled=false;const f=Math.min(1,140/cv.height,120/cv.width);const s=f>=1?1:1/Math.ceil(1/f);const dw=cv.width*s,dh=cv.height*s;x.fillStyle='#1e2026';x.fillRect(0,144,128,6);x.drawImage(cv,Math.round((128-dw)/2),Math.round(144-dh),dw,dh);
   box.appendChild(c);box.append(lab);row.appendChild(box);}grid.appendChild(w);};
 const hu=document.createElement('canvas');hu.width=200;hu.height=260;onCanvas(hu,x=>{x.setTransform(1,0,0,1,0,0);person({...partyUnit(me(),0),x:100,y:250,flip:1},false);});cell('Reference: your character',[['human',hu]]);
 for(const k of list)cell(MOBS[k].n,[['before',old[k]],['now',snapMob(k)]]);};
