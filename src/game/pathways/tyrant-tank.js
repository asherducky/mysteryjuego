// ===== v59: the Tyrant pathway as the party's tank: more endurance, taunts at every Sequence, Grudge (blows taken, paid back by Raging Blow) =====
for(const c of PATHS.tyrant.caps){c.end=Math.round(c.end*1.25);c.spd=Math.round(c.spd*.88);c.spi=Math.round(c.spi*.92);}
const _derived59=derived;derived=function(m){const d=_derived59(m);d.defP=Math.min(.6,d.defP);if(m.path==='tyrant'&&!m.merc)d.hp=Math.round(d.hp*1.15);return d;};
Object.assign(STATUS,{breakwater:{g:'≋',c:'#60c0e0',n:'Water Curtain',d:'Every hit it takes sends 35% back at the attacker.',u:'rounds'},
 grudge:{g:'✊',c:'#ff7040',n:'Grudge',d:'One for every blow taken, up to 5. Raging Blow spends them all: +20% damage each.',u:'blows'}});
// The kit follows the novel: scales under the skin, anger saved up and paid back, water, wind, then song and lightning. Every Sequence has a way to Provoke.
Object.assign(SKILLS,{
 holddeck:{n:'Illusory Scales',sp:4,tg:'self',tag:'Taunt · Ward',d:'Scales surface beneath your skin and you dare them to try. Provoke 2 rounds · Ward 10',st:{k:'taunt',v:2},custom:'holddeck',vfx:'holddeck'},
 fury:{n:'Wrath',sp:5,tg:'self',tag:'Rage · Grudge',d:'One long breath, and you stop holding it in. Rage 3 · Grudge +2 · shakes off Dazed, Weakened and Blinded',st:{k:'rage',v:3},custom:'wrath',vfx:'fury'},
 ragingblow:{n:'Raging Blow',sp:6,tg:'foe',tag:'Heavy Physical · Spends Grudge',d:'Everything they did to you, given back at once. +20% per Grudge, and at 3 or more it can\'t miss',hit:{el:'phys',base:14,acc:85,sc:'phy'},custom:'ragingblow',vfx:'raging'},
 rageroar:{n:'Furious Roar',sp:5,tg:'foes',tag:'Taunt · All · Weaken',d:'Facing you is like facing a storm. Provoke 2 rounds · every foe Weakened 1 · you gain Rage 2',st:{k:'weak',v:1},custom:'rageroar',vfx:'rageroar'},
 waterwhip:{n:'Drowning Mask',sp:6,tg:'foe',tag:'Heavy Spirit · Daze',d:'A film of sea water closes over its face and will not wipe away. 60% it is Dazed for a round, choking',hit:{el:'spirit',base:18,acc:95,sc:'spi'},st:{k:'panic',v:1,ch:.6,lab:'Choking'},vfx:'waterwhip'},
 callrain:{n:'Call Rain',sp:6,tg:'self',tag:'Weather · Party Heal',d:'It starts to rain, and the rain is on your side. Party heals 9 HP · you gain Rage 2',custom:'rain',vfx:'callrain'},
 tidalwave:{n:'Azure Wave',sp:9,tg:'foes',tag:'Heavy Spirit · All · Taunt',d:'Azure lights cross, and the sea arrives where there is no sea. Whoever is left standing comes for you: Provoke 2 rounds',hit:{el:'spirit',base:18,acc:95,sc:'spi'},custom:'azurewave',vfx:'tidalwave'},
 stormwall:{n:'Howling Hurricane',sp:8,tg:'party',tag:'Party Ward · Taunt · Blind',d:'The gale leaves your body and circles the crew. Party Ward 12 · every foe Blinded 1 · Provoke 2 rounds',custom:'stormwall',vfx:'stormwall'},
 galestep:{n:'Ride the Wind',sp:7,tg:'foe',tag:'Medium Physical · Taunt · Evasion',d:'You don\'t run at them. You fly. Provoke 2 rounds · Evasion 1',hit:{el:'phys',base:13,acc:95,sc:'phy'},custom:'galestep',vfx:'galestep'},
 lightningstrike:{n:'Lightning Strike',sp:8,tg:'foe',tag:'Heavy Spirit · Daze',d:'Silver-white, and already there. Can\'t miss · 50% Dazed for a round · ×2 against undead and spirits',hit:{el:'spirit',base:32,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.5,lab:'Paralysed'},vfx:'lightningstrike'},
 breakwater:{n:'Water Curtain',sp:9,tg:'self',tag:'Taunt · Counter · 3 Rounds',d:'The sea stands up in front of you. Provoke 3 rounds · Ward 30 · every hit you take sends 35% back',custom:'breakwater',vfx:'breakwater'}});
SKILLS.boltarrow.hit.base=44; // spirit gets nothing from the fists, so the lightning carries its own weight
Object.assign(SKILLS.oceansong,{d:'War, then Calm, then Storm. The song holds until you change it, and the War Song drives foes at you: Provoke 2 rounds'});
Object.assign(PATHS.tyrant,{sk:[['haymaker','holddeck'],['fury','ragingblow','rageroar'],['waterwhip','callrain','tidalwave'],['windblades','stormwall','galestep'],['oceansong','boltarrow','lightningstrike','breakwater'],...PATHS.tyrant.sk.slice(5)]});
PATHS.tyrant.d[0]=PATHS.tyrant.d[0]+' Stands in front so the crew doesn\'t have to.';
const _calc59=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc59(base,el,kind,tg,src,scale);
 if(B&&B.P[src]&&B.E[tg]&&CURSK==='lightningstrike'&&SPIRITY(B.E[tg].id)){r.v*=2;r.sub=(r.sub?r.sub+' ':'')+'×2 undead';}return r;};
const _applyHit59=applyHit;applyHit=function(k,v){const h=v&&!v.dot&&v.h;const r=_applyHit59(k,v);const T=B&&B.P[k],a=B&&B.E[B.actor]?B.actor:(typeof CURMV!=='undefined'&&CURMV&&CURMV.k);
 if(T&&h&&a&&B.E[a]&&T.hp>0&&T.m.path==='tyrant'&&!T.m.merc&&T.m.seq<=8)T.fx.grudge=Math.min(5,(T.fx.grudge||0)+1);
 if(T&&T.fx.breakwater&&h&&a&&B.E[a]&&B.E[a].hp>0){const back=Math.max(1,Math.round(h*.35));setTimeout(()=>{if(B&&!B.over&&B.E[a]&&B.E[a].hp>0){_applyHit59(a,{h:back,el:'phys',sub:'water curtain',dot:1});const b=bodyOf(U[a]);fx2({k:'shock',x:b.x,y:b.y,col:'#60c0e0',r0:10,r1:60,life:16,w:3});}},250);}return r;};
const _v9Round59=v9Round;v9Round=function(){_v9Round59();if(!B)return;for(const p of Object.values(B.P))if(p.fx.breakwater&&--p.fx.breakwater<=0)delete p.fx.breakwater;};
const _custom59=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k],W_=n=>Math.round(n*(p.pow||1)),ward=(q,n)=>q.fx.ward=(q.fx.ward||0)+W_(n);
 if(a.custom==='holddeck'){ward(p,10);return null;}
 if(a.custom==='wrath'){for(const s of ['panic','weak','blind'])delete p.fx[s];if(p.m.path==='tyrant')p.fx.grudge=Math.min(5,(p.fx.grudge||0)+2);return null;}
 if(a.custom==='ragingblow'){const n=p.fx.grudge||0;delete p.fx.grudge;const hits=mkHits({...a.hit,acc:n>=3?100:a.hit.acc},tg,k);if(n)for(const h of hits)if(h.h){h.h=Math.round(h.h*(1+.2*n));h.sub=(h.sub?h.sub+' ':'')+`+${20*n}% grudge`;}
  const v=playVfx('raging',src,dst,a,tgs),t=(v.impact||[v.ms*.6])[0];if(v.q){queue(tg,hits);await wait(v.ms);return 'done';}await wait(t);if(B&&!B.over)hits.forEach(h=>applyHit(tg,h));await wait(v.ms-t);return 'done';}
 if(a.custom==='rain'){const v=playVfx('callrain',src,src,a,[k]);await wait(v.ms*.6);weather='rain';banner('Rain','#c8d0e0');for(const x of aliveP()){const Q=B.P[x],g=W_(9);Q.hp=Math.min(Q.max,Q.hp+g);num(x,'+'+g,EL.heal,'rain');}p.fx.rage=Math.max(p.fx.rage||0,2);render();await wait(v.ms*.4);return 'done';}
 if(a.custom==='azurewave'){p.fx.taunt=Math.max(p.fx.taunt||0,2);return null;}
 if(a.custom==='galestep'){p.fx.taunt=Math.max(p.fx.taunt||0,2);p.fx.sense=1;return null;}
 if(a.custom==='oceansong'){const r=await _custom59(a,k,tg,src,dst,tgs);if(p.fx.songwar){p.fx.taunt=Math.max(p.fx.taunt||0,2);num(k,'Provoking',STATUS.taunt.c);}return r;}
 if(a.custom==='rageroar'){const v=playVfx('rageroar',src,dst,a,tgs);await wait(v.impact[0]);p.fx.taunt=2;p.fx.rage=Math.max(p.fx.rage||0,2);for(const t of aliveE()){B.E[t].fx.weak=Math.max(B.E[t].fx.weak||0,1);}num(k,'Provoking',STATUS.taunt.c);await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='stormwall'){for(const x of aliveP())ward(B.P[x],12);for(const t of aliveE())B.E[t].fx.blind=Math.max(B.E[t].fx.blind||0,1);p.fx.taunt=2;const v=playVfx('stormwall',src,dst,a,tgs);num(k,'Provoking',STATUS.taunt.c);await wait(v.ms);return 'done';}
 if(a.custom==='breakwater'){p.fx.taunt=3;p.fx.breakwater=3;ward(p,30);const v=playVfx('breakwater',src,src,a,[k]);num(k,'Water Curtain',STATUS.breakwater.c);await wait(v.ms);return 'done';}
 return _custom59(a,k,tg,src,dst,tgs);};
const _playVfx59=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src)return _playVfx59(kind,src,dst,a,tgs);const bs=bodyOf(src),hs=hd(src),f=faceOf(src);
 const flag=()=>{fx2({k:'text',x:hs.x,y:hs.y-50,t:'⚑',col:'#ff9a3c',life:44,vy:-.4,size:24});};
 const rings=(col,n=3,r=120)=>{for(let i=0;i<n;i++)at(i*110,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:i%2?'#ffffff':col,r0:r,r1:16,life:24,w:4}));};
 switch(kind){
  case 'holddeck':{anim(src,'mind',70);rings('#ff9a3c',2,90);flag();at(120,()=>{fx2({k:'shield',x:src.x+f*50,y:bs.y-10,dir:f,life:46});shakeT=5;});return {ms:800};}
  case 'rageroar':{anim(src,'curse',90);flag();for(let i=0;i<4;i++)at(i*100,()=>fx2({k:'shock',x:hs.x+f*20,y:hs.y+10,col:i%2?'#ff6040':'#ffb060',r0:16,r1:420,life:30,w:5}));at(200,()=>{shakeT=12;});
   (tgs||[]).forEach((t,i)=>U[t]&&at(300+i*60,()=>{const h=hd(U[t]);fx2({k:'text',x:h.x,y:h.y-30,t:'!',col:'#ff6040',life:36,vy:-.4,size:22});}));return {ms:950,impact:[320]};}
  case 'lightningstrike':return _playVfx59('boltarrow',src,dst,a,tgs);
  case 'stormwall':{anim(src,'mind',90);flag();(tgs&&tgs.length?tgs:aliveP()).forEach((t,i)=>{const u=U[t];if(!u)return;const b=bodyOf(u);for(let j=0;j<10;j++)at(i*80+j*30,()=>fx2({k:'line',x:b.x+(Math.random()-.5)*60,y:b.y-60+j*12,a:f>0?0:3.14,len:70,d0:0,life:14,col:j%2?'#ffffff':'#a0e0ff'}));
   at(i*80+240,()=>fx2({k:'shield',x:u.x+faceOf(u)*50,y:b.y-10,dir:faceOf(u),life:44}));});return {ms:1000};}
  case 'breakwater':{anim(src,'mind',100);flag();fxAura(src,'#60c0e0',1000);for(let i=0;i<5;i++)at(i*90,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:i%2?'#ffffff':'#3a8ac0',r0:150-i*20,r1:20,life:26,w:5}));
   at(400,()=>{for(let i=0;i<18;i++)fx2({k:'ember',x:src.x+f*40,y:src.y-10,vx:f*(1+Math.random()*4),vy:-3-Math.random()*4,life:30,col:i%2?'#e0f4ff':'#60c0e0'});shakeT=10;});return {ms:1050};}
 }return _playVfx59(kind,src,dst,a,tgs);};
