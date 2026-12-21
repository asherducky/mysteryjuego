// ===== v59: the Tyrant pathway as the party's tank: more endurance, taunts at every Sequence, Undertow (−25% damage taken while Provoking) =====
for(const c of PATHS.tyrant.caps){c.end=Math.round(c.end*1.25);c.spd=Math.round(c.spd*.88);c.spi=Math.round(c.spi*.92);}
const _derived59=derived;derived=function(m){const d=_derived59(m);d.defP=Math.min(.6,d.defP);if(m.path==='tyrant'&&!m.merc)d.hp=Math.round(d.hp*1.15);return d;};
Object.assign(STATUS,{breakwater:{g:'≋',c:'#60c0e0',n:'Breakwater',d:'Every hit it takes sends 35% back at the attacker.',u:'rounds'}});
Object.assign(SKILLS,{
 holddeck:{n:'Hold the Deck',sp:4,tg:'self',tag:'Taunt · Ward',d:'Plant your feet and shout them down. Every foe must attack you for 2 rounds · Ward 8',st:{k:'taunt',v:2},also:{k:'ward',v:8},vfx:'holddeck'},
 rageroar:{n:'Furious Roar',sp:5,tg:'foes',tag:'Taunt · All · Weaken',d:'A bellow that makes them angry at you, and only you. You Provoke for 2 rounds, every foe Weakened 1, you gain Rage',st:{k:'weak',v:1},custom:'rageroar',vfx:'rageroar'},
 anchor:{n:'Drop Anchor',sp:7,tg:'self',tag:'Taunt · Ward · Guard',d:'Heavy as an anchor, and as hard to move. Provoke 2 rounds · Ward 22 · Guard',st:{k:'ward',v:22},also:{k:'guard',v:1},custom:'anchor',vfx:'anchor'},
 stormwall:{n:'Wall of Wind',sp:8,tg:'party',tag:'Party Ward · Taunt',d:'The wind folds around your crew and pushes every blade toward you. Party Ward 12 · you Provoke 2 rounds',custom:'stormwall',vfx:'stormwall'},
 breakwater:{n:'Breakwater',sp:9,tg:'self',tag:'Taunt · Counter · 3 Rounds',d:'Become the rock the sea breaks on. Provoke 3 rounds, Ward 30, and every hit you take sends 35% back',custom:'breakwater',vfx:'breakwater'}});
PATHS.tyrant.sk[0]=['haymaker','holddeck'];PATHS.tyrant.sk[1]=['fury','ragingblow','rageroar'];PATHS.tyrant.sk[2]=['waterwhip','callrain','anchor'];PATHS.tyrant.sk[3]=['windblades','stormwall','tidalwave'];PATHS.tyrant.sk[4]=['oceansong','boltarrow','breakwater'];
PATHS.tyrant.d[0]=PATHS.tyrant.d[0]+' Stands in front so the crew doesn\'t have to.';
// Undertow: a Provoking Tyrant takes 25% less damage
const _calc59=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc59(base,el,kind,tg,src,scale);const T=B&&B.P[tg];
 /* Undertow moved to the Tyrant's Seq 9 passive card (v60) */return r;};
const _applyHit59=applyHit;applyHit=function(k,v){const r=_applyHit59(k,v);const T=B&&B.P[k],a=B&&B.E[B.actor]?B.actor:(typeof CURMV!=='undefined'&&CURMV&&CURMV.k);
 if(T&&T.fx.breakwater&&v&&v.h&&!v.dot&&a&&B.E[a]&&B.E[a].hp>0){const back=Math.max(1,Math.round(v.h*.35));setTimeout(()=>{if(B&&!B.over&&B.E[a]&&B.E[a].hp>0){_applyHit59(a,{h:back,el:'phys',sub:'breakwater',dot:1});const b=bodyOf(U[a]);fx2({k:'shock',x:b.x,y:b.y,col:'#60c0e0',r0:10,r1:60,life:16,w:3});}},250);}return r;};
const _v9Round59=v9Round;v9Round=function(){_v9Round59();if(!B)return;for(const p of Object.values(B.P))if(p.fx.breakwater&&--p.fx.breakwater<=0)delete p.fx.breakwater;};
const _custom59=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='rageroar'){const v=playVfx('rageroar',src,dst,a,tgs);await wait(v.impact[0]);p.fx.taunt=2;p.fx.rage=Math.max(p.fx.rage||0,2);for(const t of aliveE()){B.E[t].fx.weak=Math.max(B.E[t].fx.weak||0,1);}num(k,'Provoking',STATUS.taunt.c);await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='anchor'){p.fx.taunt=2;return null;}
 if(a.custom==='stormwall'){for(const x of aliveP())B.P[x].fx.ward=(B.P[x].fx.ward||0)+12;p.fx.taunt=2;const v=playVfx('stormwall',src,dst,a,tgs);num(k,'Provoking',STATUS.taunt.c);await wait(v.ms);return 'done';}
 if(a.custom==='breakwater'){p.fx.taunt=3;p.fx.breakwater=3;p.fx.ward=(p.fx.ward||0)+30;const v=playVfx('breakwater',src,src,a,[k]);num(k,'Breakwater',STATUS.breakwater.c);await wait(v.ms);return 'done';}
 return _custom59(a,k,tg,src,dst,tgs);};
const _playVfx59=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src)return _playVfx59(kind,src,dst,a,tgs);const bs=bodyOf(src),hs=hd(src),f=faceOf(src);
 const flag=()=>{fx2({k:'text',x:hs.x,y:hs.y-50,t:'⚑',col:'#ff9a3c',life:44,vy:-.4,size:24});};
 const rings=(col,n=3,r=120)=>{for(let i=0;i<n;i++)at(i*110,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:i%2?'#ffffff':col,r0:r,r1:16,life:24,w:4}));};
 switch(kind){
  case 'holddeck':{anim(src,'mind',70);rings('#ff9a3c',2,90);flag();at(120,()=>{fx2({k:'shield',x:src.x+f*50,y:bs.y-10,dir:f,life:46});shakeT=5;});return {ms:800};}
  case 'rageroar':{anim(src,'curse',90);flag();for(let i=0;i<4;i++)at(i*100,()=>fx2({k:'shock',x:hs.x+f*20,y:hs.y+10,col:i%2?'#ff6040':'#ffb060',r0:16,r1:420,life:30,w:5}));at(200,()=>{shakeT=12;});
   (tgs||[]).forEach((t,i)=>U[t]&&at(300+i*60,()=>{const h=hd(U[t]);fx2({k:'text',x:h.x,y:h.y-30,t:'!',col:'#ff6040',life:36,vy:-.4,size:22});}));return {ms:950,impact:[320]};}
  case 'anchor':{anim(src,'mind',80);flag();fx2({k:'beam',x0:src.x,y0:0,x1:src.x,y1:src.y,col:'#4a7aa0',life:20});at(220,()=>{fx2({k:'shock',x:src.x,y:src.y-2,col:'#60c0e0',r0:10,r1:200,life:30,w:6,flat:1});shakeT=14;
   for(let i=0;i<14;i++)fx2({k:'debris',x:src.x,y:src.y,vx:(Math.random()-.5)*7,vy:-2-Math.random()*4,life:30,col:i%2?'#c8e0f0':'#4a6a80',s:4});fx2({k:'shield',x:src.x+f*50,y:bs.y-10,dir:f,life:50});});return {ms:900};}
  case 'stormwall':{anim(src,'mind',90);flag();(tgs&&tgs.length?tgs:aliveP()).forEach((t,i)=>{const u=U[t];if(!u)return;const b=bodyOf(u);for(let j=0;j<10;j++)at(i*80+j*30,()=>fx2({k:'line',x:b.x+(Math.random()-.5)*60,y:b.y-60+j*12,a:f>0?0:3.14,len:70,d0:0,life:14,col:j%2?'#ffffff':'#a0e0ff'}));
   at(i*80+240,()=>fx2({k:'shield',x:u.x+faceOf(u)*50,y:b.y-10,dir:faceOf(u),life:44}));});return {ms:1000};}
  case 'breakwater':{anim(src,'mind',100);flag();fxAura(src,'#60c0e0',1000);for(let i=0;i<5;i++)at(i*90,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:i%2?'#ffffff':'#3a8ac0',r0:150-i*20,r1:20,life:26,w:5}));
   at(400,()=>{for(let i=0;i<18;i++)fx2({k:'ember',x:src.x+f*40,y:src.y-10,vx:f*(1+Math.random()*4),vy:-3-Math.random()*4,life:30,col:i%2?'#e0f4ff':'#60c0e0'});shakeT=10;});return {ms:1050};}
 }return _playVfx59(kind,src,dst,a,tgs);};
