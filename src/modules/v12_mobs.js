// ======================= v12: mob attack rework (own moves, own VFX per creature type) =======================
Object.assign(MOVES,{
 claw:{n:'Rend',g:'⚔',el:'phys',m:1.2,fx:'claw'},peck:{n:'Peck',g:'⚔',el:'phys',m:1.05,fx:'dive'},dive:{n:'Dive',g:'⚔⚔',el:'phys',m:1.5,fx:'dive'},
 sting:{n:'Sting',g:'⚔',el:'phys',m:1,fx:'sting',pst:{k:'bleed',v:2,ch:.3}},burrow:{n:'Burrow',g:'⚔⚔',el:'phys',m:1.4,fx:'burrow'},
 lash:{n:'Lash',g:'⚔',el:'phys',m:1.2,fx:'lash'},slam:{n:'Slam',g:'⚔⚔',el:'phys',m:1.4,fx:'slam'},charge:{n:'Charge',g:'⚔⚔',el:'phys',m:1.7,fx:'charge'},
 spit:{n:'Acid Spit',g:'⚔',el:'phys',m:1.15,fx:'spit',pst:{k:'bleed',v:2,ch:.4,lab:'Burning'}},flamespit:{n:'Flame Belch',g:'⚔',el:'phys',m:1.3,fx:'flamespit',pst:{k:'bleed',v:2,ch:.7,lab:'Burning'}},
 web:{n:'Web',g:'⚔',el:'phys',m:.7,fx:'web',pst:{k:'panic',v:1,ch:.35,lab:'Webbed'}},papercut:{n:'Paper Cuts',g:'⚔',el:'phys',m:1.1,fx:'papercut',pst:{k:'bleed',v:2,ch:.6}},
 gaze:{n:'Evil Gaze',g:'☾',el:'mind',m:1.3,fx:'gaze'},drain:{n:'Drain',g:'☾',el:'mind',m:1.1,fx:'drain',leech:.5},shriek:{n:'Shriek',g:'☾☾',el:'mind',m:.8,all:1,fx:'shriek'},
 spore:{n:'Spores',g:'☾☾',el:'mind',m:.7,all:1,fx:'spore',pst:{k:'blind',v:1,ch:.3}},chime:{n:'Chime',g:'☾☾',el:'mind',m:.8,all:1,fx:'chime'},
 riddle:{n:'Riddle',g:'☾',el:'mind',m:1.45,fx:'riddle'},lull:{n:'Lull',g:'☾',el:'mind',m:1,fx:'lull',pst:{k:'panic',v:1,ch:.35,lab:'Drowsy'}},
 charm:{n:'Charm',g:'☾',el:'mind',m:1.2,fx:'charm',pst:{k:'panic',v:1,ch:.3,lab:'Charmed'}},tide:{n:'Tide Crash',g:'⚔⚔',el:'phys',m:1.25,fx:'tide'}});
// give the old creatures their own moves (by body type)
const REMAP={bird:{bite:'peck',strike:'peck',curse:'shriek'},swarm:{bite:'sting',strike:'sting'},worm:{bite:'burrow'},bramble:{bite:'lash',strike:'lash'},
 mound:{bite:'slam',strike:'slam'},wraith:{strike:'claw',curse:'drain'},fish:{wail:'tide'},squid:{wail:'tide'},murloc:{wail:'tide'},brute:{strike:'charge'},rabbit:{bite:'claw'}};
const SPECIAL={evileye:{curse:'gaze'},spiriteye:{curse:'gaze'},singshroom:{wail:'spore',curse:'spore'},madgrass:{curse:'spore'},darkbat:{wail:'shriek'},mazeparrot:{curse:'riddle'},
 graybird:{curse:'gaze'},weepinfant:{wail:'shriek',curse:'lull'},skinscroll:{curse:'riddle',drag:'papercut'},libshade:{curse:'riddle'},tombshadow:{curse:'drain'},shadowworm:{curse:'drain'},
 greenturtle:{bite:'slam'},landrhino:{smash:'charge'},misfortcat:{curse:'gaze'},deertherian:{strike:'charge'},bloodgoat:{strike:'charge',roar:'gaze'},snowman:{strike:'slam'}};
const modelOf=M=>M.look&&(M.look.model||(M.look.hound?'hound':null));
for(const [id,M] of Object.entries(MOBS)){if(M.seq===6||!M.moves)continue;const r={...(REMAP[modelOf(M)]||{}),...(SPECIAL[id]||{})};
 let first=1;M.moves=M.moves.map(m=>{if(!r[m])return m;if(m==='bite'&&modelOf(M)==='worm'&&!first)return m;first=0;return r[m];});}
// which move is being drawn right now
let CURMV=null;
const _enemyActMob=enemyAct;enemyAct=async function(k){const e=B.E[k];CURMV={k,mv:e.q[0]};
 try{if(e.path&&PATHS[e.path]&&!e.fx.frenzy&&!e.fx.panic&&!e.fx.trap&&MOVES[e.q[0]]&&!MOVES[e.q[0]].self&&Math.random()<.5&&await rogueSkill(k))return;
  return await _enemyActMob(k);}finally{CURMV=null;}};
// a Beyonder enemy uses a real skill from its own pathway
async function rogueSkill(k){const e=B.E[k],seq=MOBS[e.id].seq||9,P=PATHS[e.path];
 const pool=P.sk.slice(0,Math.max(1,10-seq)).flat().filter(id=>{const S=SKILLS[id];return S&&S.hit&&(S.tg==='foe'||S.tg==='foes')&&!['firewall'].includes(id)&&!S.custom;});if(!pool.length)return false;
 const id=rand(pool),S=SKILLS[id];e.q.shift();e.q.push(rand(e.moves));
 const taunter=aliveP().find(x=>B.P[x].fx.taunt);const tgs=S.tg==='foes'?aliveP():[taunter||rand(aliveP())];if(!tgs[0])return true;
 const vals=tgs.map(tk=>{const tp=B.P[tk];if(tp.fx.sense){delete tp.fx.sense;actEv(tp.m,'dodge');return {txt:'Dodged!'};}
  const hc=(weather==='fog'?75:90)-(e.fx.blind?30:0)-(e.fx.unlucky?25:0)-tp.spd*.6;if(!roll(hc)){actEv(tp.m,'dodge');return {txt:'Miss'};}
  const el=S.hit.el==='mind'?'mind':S.hit.el,c=calc(e.atk*1.1*(S.hit.base/12)*(S.tg==='foes'?.8:1),el,'',tk,k);return el==='mind'?{m:c.v,sub:S.n}:{h:c.v,el,sub:S.n};});
 num(k,S.n,P.eye);await wait(350);const v=playVfx(S.vfx,U[k],U[tgs[0]],S,tgs);const times=v.impact||[v.ms*.6];
 tgs.forEach((t,i)=>at(times[0]+i*60,()=>{if(B&&!B.over)applyHit(t,vals[i]);}));await wait(v.ms);
 for(const st of [S.st,S.also].filter(Boolean))if(['panic','weak','bleed','blind','unlucky'].includes(st.k))tgs.forEach((t,i)=>{const T=B.P[t];if(!T||T.hp<=0||!(vals[i].h||vals[i].m))return;if(!(st.k==='panic'&&T.lastStun>=B.round-1)&&Math.random()<(st.ch||.6)*.6){if(st.k==='panic')T.lastStun=B.round;T.fx[st.k]=Math.max(T.fx[st.k]||0,st.v);num(t,st.lab||STATUS[st.k].n,STATUS[st.k].c);}});
 return true;}
// statuses and life drain from creature moves
const _applyHitMob=applyHit;applyHit=function(k,v){const r=_applyHitMob(k,v);
 if(CURMV&&B&&B.P[k]&&v&&(v.h||v.m)){const M=MOVES[CURMV.mv],T=B.P[k];if(M&&M.pst&&T.hp>0&&!(M.pst.k==='panic'&&T.lastStun>=B.round-1)&&Math.random()<M.pst.ch){if(M.pst.k==='panic')T.lastStun=B.round;T.fx[M.pst.k]=Math.max(T.fx[M.pst.k]||0,M.pst.v);setTimeout(()=>num(k,M.pst.lab||STATUS[M.pst.k].n,STATUS[M.pst.k].c),350);}
  if(M&&M.leech){const E=B.E[CURMV.k];if(E&&E.hp>0){const g=Math.round((v.h||v.m)*M.leech);E.hp=Math.min(E.max,E.hp+g);setTimeout(()=>num(CURMV?CURMV.k:k,'+'+g,EL.heal,'drained'),400);}}}
 return r;};
// ---- the animations ----
const _meleeMob=melee;melee=function(src,tg,kind){const e=CURMV&&U[CURMV.k]===src?B.E[CURMV.k]:null;if(!e)return _meleeMob(src,tg,kind);
 const mv=MOVES[CURMV.mv]||{},fx=mv.fx||({bird:'dive',swarm:'sting',worm:'burrow',bramble:'lash',mound:'slam',wraith:'claw',fish:'leap',murloc:'claw',squid:'tentacle',rabbit:'hop',brute:'charge',hound:'bite'})[src.model||(src.hound?'hound':'')]||(CURMV.mv==='pounce'?'hop':null);
 if(!fx||!MOBFX[fx])return _meleeMob(src,tg,kind);MOBFX[fx](src,tg,()=>hurtHook(tg));};
const _curseMob=curse;curse=function(src,tg){const e=CURMV&&U[CURMV.k]===src?B.E[CURMV.k]:null;const mv=e&&MOVES[CURMV.mv];
 const fx=mv&&(mv.fx||({wail:'wail',ink:'ink',wave:'wave',curse:src.model||src.hound?'gaze':null})[CURMV.mv]);if(!fx||!MOBFX[fx])return _curseMob(src,tg);MOBFX[fx](src,tg,()=>hurtHook(tg));};
const MOBFX=(()=>{const bd=u=>bodyOf(u),h=u=>hd(u),dr=(s,t)=>t.x>s.x?1:-1,E=u=>u.eyec||'#ff4040',C=u=>u.col||'#3a3040';
 const hitAt=(ms,fn,hit)=>at(ms,()=>{fn&&fn();hit();});
 const sparks=(x,y,n,col,sp=5)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:24,col:Array.isArray(col)?col[i%col.length]:col});};
 const kick=(u,d,a=14)=>fx2({k:'offs',u,keys:[[0,0,0],[.3,d*a,0],[1,0,0]],life:22});
 return {
  bite:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.2,-d*14,0],[.5,D-d*110,-10],[.75,D-d*110,0],[1,0,0]],life:54});
   hitAt(420,()=>{const b=bd(t);shakeT=6;fx2({k:'slash',x:b.x,y:b.y-14,life:10,col:'#ffffff',a:-.6});fx2({k:'slash',x:b.x,y:b.y+14,life:10,col:E(s),a:2.6});sparks(b.x,b.y,8,['#c8483c','#ffffff']);kick(t,d);},hit);},
  claw:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.35,D-d*100,0],[.7,D-d*100,0],[1,0,0]],life:56});
   for(let i=0;i<3;i++)at(360+i*70,()=>{const b=bd(t);fx2({k:'slash',x:b.x+(i-1)*10,y:b.y-20+i*16,life:10,col:i%2?E(s):'#f0e8e0',a:-.9+i*.1,big:i===1});});
   hitAt(430,()=>{shakeT=7;sparks(bd(t).x,bd(t).y,10,['#c8483c',E(s)]);kick(t,d,16);},hit);},
  dive:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.3,D*.4,-120],[.55,D-d*60,-10],[.7,D-d*60,0],[1,0,0]],life:60});fx2({k:'speed',u:s,dir:d,life:30,delay:10});
   hitAt(540,()=>{const b=bd(t);shakeT=9;fx2({k:'shock',x:b.x,y:b.y,col:'#ffffff',r0:4,r1:50,life:14,w:2});for(let i=0;i<8;i++)fx2({k:'debris',x:b.x,y:b.y-30,vx:(Math.random()-.5)*5,vy:-2-Math.random()*2,life:34,col:C(s),s:2});kick(t,d);},hit);},
  hop:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.15,0,6],[.45,D*.6,-90],[.65,D-d*70,0],[1,0,0]],life:60});
   hitAt(500,()=>{const b=bd(t);shakeT=8;fx2({k:'shock',x:t.x,y:t.y-4,col:'#d8d0c0',r0:8,r1:70,life:18,w:3,flat:1});sparks(b.x,b.y,8,'#ffffff');kick(t,d);},hit);},
  sting:(s,t,hit)=>{const hs=h(s),b=bd(t);for(let i=0;i<18;i++)at(i*22,()=>fx2({k:'orb',x0:hs.x+(Math.random()-.5)*40,y0:hs.y+(Math.random()-.5)*30,x1:b.x+(Math.random()-.5)*40,y1:b.y+(Math.random()-.5)*40,arc:20+Math.random()*40,r:1,at:.7,pal:['#ffffff',E(s),C(s)],life:22}));
   hitAt(560,()=>{for(let i=0;i<6;i++)at(i*40,()=>fx2({k:'cross',x:b.x+(Math.random()-.5)*40,y:b.y+(Math.random()-.5)*40,life:10,col:E(s)}));kick(t,dr(s,t),6);},hit);},
  burrow:(s,t,hit)=>{fx2({k:'fade',u:s,life:70});for(let i=0;i<10;i++)fx2({k:'debris',x:s.x,y:s.y-6,vx:(Math.random()-.5)*5,vy:-3-Math.random()*2,life:30,col:'#5a4a3a',s:3});
   for(let i=1;i<5;i++)at(i*70,()=>fx2({k:'debris',x:s.x+(t.x-s.x)*i/5,y:s.y-4,vx:0,vy:-2,life:16,col:'#4a3a2a',s:3}));
   hitAt(450,()=>{shakeT=10;fx2({k:'tendril',x:t.x,y:t.y,h:90,col:C(s),tip:E(s),life:30});for(let i=0;i<14;i++)fx2({k:'debris',x:t.x,y:t.y-6,vx:(Math.random()-.5)*7,vy:-4-Math.random()*3,life:36,col:i%2?'#5a4a3a':C(s),s:3});fx2({k:'offs',u:t,keys:[[0,0,0],[.3,0,-20],[1,0,0]],life:26});},hit);},
  lash:(s,t,hit)=>{const hs=h(s),b=bd(t);fx2({k:'tendril',x:s.x,y:s.y,h:80,col:C(s),tip:E(s),life:26});
   at(200,()=>{for(let i=0;i<14;i++)at(i*14,()=>{const q=i/13;fx2({k:'ember',x:hs.x+(b.x-hs.x)*q,y:hs.y+(b.y-hs.y)*q-Math.sin(q*Math.PI)*50,vx:0,vy:0,life:16,col:i%3?C(s):E(s)});});});
   hitAt(430,()=>{shakeT=6;fx2({k:'slash',x:b.x,y:b.y,life:12,col:'#a0d060',a:.4,big:1});sparks(b.x,b.y,8,['#a0d060',C(s)]);kick(t,dr(s,t));},hit);},
  slam:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.35,D*.5,-60],[.55,D-d*90,0],[.8,D-d*90,0],[1,0,0]],life:60});
   hitAt(460,()=>{shakeT=14;fx2({k:'shock',x:t.x,y:t.y-4,col:'#c8b8a0',r0:10,r1:130,life:24,w:5,flat:1});for(let i=0;i<12;i++)fx2({k:'debris',x:t.x,y:t.y-6,vx:(Math.random()-.5)*8,vy:-3-Math.random()*3,life:36,col:'#6a5a4a',s:4});fx2({k:'offs',u:t,keys:[[0,0,0],[.2,0,10],[1,0,0]],life:20});},hit);},
  charge:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.25,-d*30,0],[.5,D-d*80,0],[.75,D-d*80,0],[1,0,0]],life:62});fx2({k:'speed',u:s,dir:d,life:30,delay:14});
   for(let i=0;i<6;i++)at(180+i*40,()=>fx2({k:'debris',x:s.x+d*i*30,y:s.y-4,vx:-d*2,vy:-2,life:22,col:'#5a4a3a',s:3}));
   hitAt(480,()=>{shakeT=14;fx2({k:'shock',x:bd(t).x,y:bd(t).y,col:'#ffffff',r0:6,r1:80,life:18,w:4});sparks(bd(t).x,bd(t).y,12,['#ffffff','#c8483c'],7);kick(t,d,30);},hit);},
  leap:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.4,D*.55,-100],[.6,D-d*80,-10],[.75,D-d*80,0],[1,0,0]],life:62});
   hitAt(520,()=>{const b=bd(t);shakeT=8;for(let i=0;i<16;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*6,vy:-3-Math.random()*3,life:32,col:i%2?'#80c0ff':'#ffffff',s:2});kick(t,d);},hit);},
  tentacle:(s,t,hit)=>{const hs=h(s),b=bd(t);for(let j=0;j<2;j++)for(let i=0;i<16;i++)at(j*120+i*14,()=>{const q=i/15;fx2({k:'ember',x:hs.x+(b.x-hs.x)*q,y:hs.y+40+(b.y-hs.y-40)*q-Math.sin(q*Math.PI)*(40+j*30),vx:0,vy:0,life:18,col:i%3?C(s):E(s)});});
   hitAt(460,()=>{shakeT=7;for(let i=0;i<10;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*6,vy:-2-Math.random()*3,life:30,col:'#80c0ff',s:2});kick(t,dr(s,t));},hit);},
  spit:(s,t,hit)=>{const hs=h(s),b=bd(t);fx2({k:'offs',u:s,keys:[[0,0,0],[.3,-dr(s,t)*8,4],[1,0,0]],life:20});at(140,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,arc:50,r:3,at:.7,pal:['#e0ffa0','#80d040','#3a6a20'],life:24}));
   hitAt(420,()=>{shakeT=5;for(let i=0;i<12;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*5,vy:-1-Math.random()*3,life:30,col:i%2?'#80d040':'#c0ff60',s:2});for(let i=0;i<6;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:b.y,vx:0,vy:-1,life:30,col:'#a0e060'});},hit);},
  flamespit:(s,t,hit)=>{const hs=h(s),b=bd(t);fx2({k:'flamecol',u:{x:hs.x,y:hs.y+20},w:14,h:40,life:20});for(let i=0;i<10;i++)at(120+i*25,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:b.x+(Math.random()-.5)*30,y1:b.y+(Math.random()-.5)*30,arc:20,r:2,at:.6,pal:['#fff0a0','#ff8020','#a02010'],life:18}));
   hitAt(460,()=>{shakeT=9;fx2({k:'flamecol',u:t,w:30,h:90,life:30});},hit);},
  web:(s,t,hit)=>{const hs=h(s),b=bd(t);at(100,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,arc:30,r:2,at:.6,pal:['#ffffff','#e0e0e0','#a0a0a0'],life:20}));
   hitAt(380,()=>{fx2({k:'pix',r:'web',pal:{k:'#d8d8e0',w:'#ffffff'},x:b.x,y:b.y,life:50,s:4});fx2({k:'offs',u:t,keys:[[0,0,0],[.2,-3,0],[.4,3,0],[1,0,0]],life:30});},hit);},
  papercut:(s,t,hit)=>{const hs=h(s);for(let i=0;i<9;i++)at(i*40,()=>{const b=bd(t);fx2({k:'orb',x0:hs.x,y0:hs.y+(Math.random()-.5)*40,x1:b.x+(Math.random()-.5)*30,y1:b.y+(Math.random()-.5)*40,arc:10,r:1,at:.6,pal:['#ffffff','#f4efe4','#a09880'],life:16});});
   hitAt(460,()=>{const b=bd(t);for(let i=0;i<5;i++)at(i*30,()=>fx2({k:'slash',x:b.x+(Math.random()-.5)*30,y:b.y+(Math.random()-.5)*40,life:8,col:'#f4efe4',a:Math.random()*6}));sparks(b.x,b.y,6,'#c01020');},hit);},
  gaze:(s,t,hit)=>{const hs=h(s),ht=h(t);fx2({k:'dim',v:.3,life:70});fx2({k:'pix',r:'eye',pal:{k:'#100810',w:'#e0d0d0',b:E(s)},x:hs.x,y:hs.y-60,life:70,s:4,fadeIn:1});
   at(450,()=>{fx2({k:'beam',x0:hs.x,y0:hs.y-50,x1:ht.x,y1:ht.y,col:E(s),life:22});fx2({k:'beam',x0:hs.x,y0:hs.y-48,x1:ht.x,y1:ht.y+2,col:'#ffffff',life:12});});
   hitAt(620,()=>{shakeT=6;fx2({k:'halo',x:ht.x,y:ht.y,col:E(s),life:30});fx2({k:'offs',u:t,keys:[[0,0,0],[.25,-5,0],[.5,5,0],[1,0,0]],life:30});},hit);},
  drain:(s,t,hit)=>{const hs=h(s),b=bd(t);fx2({k:'dim',v:.25,life:80});fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,col:E(s),life:50});
   hitAt(500,()=>{for(let i=0;i<14;i++)at(i*30,()=>fx2({k:'orb',x0:b.x+(Math.random()-.5)*30,y0:b.y+(Math.random()-.5)*30,x1:hs.x,y1:hs.y+20,arc:30,r:1,at:.8,pal:['#ffffff',E(s),'#400010'],life:24}));fx2({k:'halo',x:hs.x,y:hs.y+20,col:E(s),life:50});},hit);},
  shriek:(s,t,hit)=>{const hs=h(s),d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.2,0,-8],[.6,0,-8],[1,0,0]],life:40});for(let i=0;i<4;i++)at(i*110,()=>fx2({k:'wave2',x:hs.x,y:hs.y,r:500,dir:d,col:i%2?E(s):'#e0e0f0',life:28}));
   hitAt(500,()=>{shakeT=6;for(const k2 of aliveP())fx2({k:'offs',u:U[k2],keys:[[0,0,0],[.25,-4,0],[.5,4,0],[1,0,0]],life:26});},hit);},
  spore:(s,t,hit)=>{const b=bd(s);for(let i=0;i<40;i++)at(i*15,()=>fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:b.y,vx:(t.x>s.x?1:-1)*(2+Math.random()*4),vy:-.5-Math.random(),life:60,col:i%3?C(s):E(s)}));
   fx2({k:'dim',v:.2,life:70});hitAt(700,null,hit);},
  chime:(s,t,hit)=>{const hs=h(s);fx2({k:'pix',r:'bell',pal:{k:'#4a4a6a',w:'#e0f0ff'},x:hs.x,y:hs.y-60,life:60,s:4,fadeIn:1});for(let i=0;i<5;i++)at(200+i*120,()=>fx2({k:'shock',x:hs.x,y:hs.y-40,col:i%2?'#c0e0ff':'#ffffff',r0:10,r1:420,life:30,w:2}));
   hitAt(620,()=>{for(const k2 of aliveP())fx2({k:'pix',r:'note',pal:{k:'#c0e0ff',w:'#ffffff'},x:h(U[k2]).x,y:h(U[k2]).y-60,life:30,s:3});},hit);},
  riddle:(s,t,hit)=>{const hs=h(s),ht=h(t);fx2({k:'glyphs',x0:hs.x,y0:hs.y,x1:ht.x,y1:ht.y,life:40});fx2({k:'pix',r:'qmark',pal:{k:'#2a2010',w:'#e0d090'},x:ht.x,y:ht.y-80,life:60,s:4,fadeIn:1});
   hitAt(700,()=>{fx2({k:'shout',x:ht.x,y:ht.y,col:'#e0d090',dir:1,life:26});fx2({k:'offs',u:t,keys:[[0,0,0],[.25,-5,0],[.5,5,0],[1,0,0]],life:30});},hit);},
  lull:(s,t,hit)=>{const hs=h(s),ht=h(t);fx2({k:'dim',v:.3,life:80});fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:ht.x,y1:ht.y,col:'#a0b8ff',life:60});hitAt(650,()=>{if(typeof fxZzz==='function')fxZzz(t);fx2({k:'halo',x:ht.x,y:ht.y,col:'#a0b8ff',life:40});},hit);},
  charm:(s,t,hit)=>{const hs=h(s),ht=h(t);for(let i=0;i<6;i++)at(i*70,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:ht.x,y1:ht.y,arc:30+i*8,r:1,at:.7,pal:['#ffffff','#ff90c0','#a02060'],life:24}));
   hitAt(600,()=>{fx2({k:'pix',r:'heart',pal:{k:'#6a1030',w:'#ff90c0'},x:ht.x,y:ht.y-70,life:40,s:3,fadeIn:1});fx2({k:'halo',x:ht.x,y:ht.y,col:'#ff90c0',life:36});},hit);},
  tide:(s,t,hit)=>{const d=dr(s,t);for(let i=0;i<3;i++)at(i*100,()=>fx2({k:'wave2',x:s.x,y:s.y-30,r:600,dir:d,col:i%2?'#80c0ff':'#2a6aa0',life:34}));
   hitAt(500,()=>{shakeT=10;for(const k2 of aliveP()){const b=bd(U[k2]);for(let i=0;i<8;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*5,vy:-2-Math.random()*3,life:30,col:i%2?'#80c0ff':'#ffffff',s:2});}},hit);},
  wail:(s,t,hit)=>{const hs=h(s);for(let i=0;i<3;i++)at(i*160,()=>fx2({k:'shock',x:hs.x,y:hs.y,col:i%2?E(s):'#c8c0d8',r0:10,r1:380,life:30,w:3}));hitAt(560,()=>{for(const k2 of aliveP())fx2({k:'offs',u:U[k2],keys:[[0,0,0],[.3,-4,0],[.6,4,0],[1,0,0]],life:24});},hit);},
  ink:(s,t,hit)=>{const hs=h(s),b=bd(t);for(let i=0;i<16;i++)at(i*20,()=>fx2({k:'orb',x0:hs.x,y0:hs.y+20,x1:b.x+(Math.random()-.5)*50,y1:b.y+(Math.random()-.5)*50,arc:30,r:3,at:.7,pal:['#3a3048','#1a1420','#08060c'],life:22}));
   hitAt(520,()=>{fx2({k:'dim',v:.35,life:40});},hit);},
  wave:(s,t,hit)=>{const hs=h(s);fx2({k:'dim',v:.3,life:80});for(let i=0;i<5;i++)at(i*100,()=>fx2({k:'shock',x:hs.x,y:hs.y,col:i%2?'#c040ff':E(s),r0:10,r1:420,life:32,w:4}));
   hitAt(600,()=>{for(const k2 of aliveP())fx2({k:'glyphs',x0:hs.x,y0:hs.y,x1:h(U[k2]).x,y1:h(U[k2]).y,life:20});},hit);}
 };})();
