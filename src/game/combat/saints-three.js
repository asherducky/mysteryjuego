// ======================= Sequence 4 in a fight, batch three =======================
for(const [id,p,r,n,d] of [['dm4','dem','saboteur','Despair','+6% damage for each Plague on the foe.'],['h4','hermit','controller','Mysticologist','+5% damage for each Insight you hold.'],
 ['pa4','para','summoner','Alchemist','+20% damage while your Turret or Living Doll stands.'],['mo4','moon','support','Shaman King','+20% damage under your Full Moon or a Crimson Moon.'],
 ['mt4','mother','controller','Classical Alchemist','+20% damage to foes that are Mutated, Slowed or Weakened.']])PASV[id]={id,p,s:4,r,n,d};
for(const x of ['sleepbeauty','matchgirl','mermaidfoam'])HERMITSK.add(x),SPELLHIT.add(x);COGHIT.add('inventions');
Object.assign(S1FORM,{dem:1,hermit:1,para:1,moon:1,mother:1});
const s3Any=(E,L)=>L.some(f=>E.fx[f]);
const _calcS3=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcS3(base,el,kind,tg,src,scale);if(!B||!src||!tg)return r;const P=B.P[src],E=B.E[tg],sub=[],up=(m,s)=>{r.v*=m;sub.push(s);};
 if(P&&E){const g=E.fx.plague||0,n=P.fx.insight||0;if(P.fx.gemmed)up(1.2,'+20% gem');if(E.fx.mutated)up(1.2,'+20% mutated');if(E.fx.spellsleep)up(1.4,'+40% asleep');
  if(hasPv(src,'dm4')&&g)up(1+.06*g,`+${6*g}% despair`);if(hasPv(src,'h4')&&n)up(1+.05*n,`+${5*n}% mysticologist`);if(hasPv(src,'pa4')&&(P.fx.turret||P.fx.doll))up(1.2,'+20% alchemist');
  if(hasPv(src,'mo4')&&(weather==='crimson'||s1Has('moonlit')))up(1.2,'+20% shaman king');if(hasPv(src,'mt4')&&s3Any(E,['mutated','slowed','weak']))up(1.2,'+20% ripe');
  if(CURSK==='gorgongaze'&&g)up(1+.05*g,`+${5*g}% plague`);}
 else if(B.E[src]&&B.P[tg]){if(B.E[src].fx.mutated)up(.75,'−25% mutated');if(s1Has('golem'))up(.8,'−20% golem');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
const GOLEM4={stone:['Stone Golem','#b0a898'],mud:['Mud Golem','#a07848'],steel:['Steel Golem','#b8c8d8']};
const s3Sick=(x,n)=>{const E=B.E[x];E.fx.plague=Math.min(8,(E.fx.plague||0)+n);num(x,`Plague ×${E.fx.plague}`,STATUS.plague.c);};
const _customS3=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(!a||a.custom!=='saint3')return _customS3(a,k,tg,src,dst,tgs);const P=B.P[k],id=a.id,all=aliveE(),show=async(d,T)=>{const v=playVfx(a.vfx,src,d,a,T);await wait(v.ms);};
 const mend=f=>{if(B&&!B.over)for(const x of aliveP())s2Heal(x,B.P[x].max*f);};
 if(id==='plagues4')await s1Hit(a,k,all,src,dst,1,(x,E)=>{s3Sick(x,2);E.fx.weak=Math.max(E.fx.weak||0,2);if(Math.random()<.3){E.fx.panic=1;num(x,'Stiff',STATUS.panic.c);}});
 else if(id==='mirrorself'){await show(dst,[tg]);B.P[tg].fx.mirrored=2;B.P[tg].mirOf=k;num(tg,'Mirror Projection',STATUS.mirrored.c);}
 else if(id==='gorgongaze')await s1Hit(a,k,all,src,dst,1,(x,E)=>{if(Math.random()<.4){E.fx.panic=1;num(x,'Stone',STATUS.panic.c);}});
 else if(id==='sleepbeauty')await s1Hit(a,k,all,src,dst,1,(x,E)=>{if(Math.random()<(E.boss?.45:.75)){E.fx.panic=1;E.fx.spellsleep=2;num(x,'Asleep',STATUS.spellsleep.c);}else num(x,'Still awake','#9a96a4');});
 else if(id==='matchgirl'){await s1Hit(a,k,[tg],src,dst,1);if(B&&!B.over)for(const x of aliveP()){const Q=B.P[x];s2Heal(x,Q.max*.08);Q.sp=Math.min(Q.msp,Q.sp+Math.round(Q.msp*.06));}}
 else if(id==='mermaidfoam'){for(const x of all)if(s1Strip(B.E[x]))num(x,'Washed away',STATUS.domain.c);await s1Hit(a,k,all,src,dst,1);}
 else if(id==='soulgem'){await show(dst,[tg]);const Q=B.P[tg],g=Math.min(Q.msp-Q.sp,Math.round(Q.msp*.35));Q.sp+=g;Q.fx.gemmed=tg===k?3:2;num(tg,`+${g} Spirit`,STATUS.gemmed.c);}
 else if(id==='livingdoll'){await show(src,[k]);P.fx.doll=3;num(k,'Living Doll',STATUS.doll.c);}
 else if(id==='inventions')await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.weak=Math.max(E.fx.weak||0,2);});
 else if(id==='bloodarrow'){const d=await s1Hit(a,k,[tg],src,dst,1),x=aliveP().sort((m,n)=>B.P[m].hp/B.P[m].max-B.P[n].hp/B.P[n].max)[0];if(x)s2Heal(x,Math.min(d*.35,B.P[x].max*.4),'moonlight');}
 else if(id==='darkgaze')await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.blind=Math.max(E.fx.blind||0,2);if(E.mind<E.mmax*.5&&Math.random()<.5){E.fx.panic=1;num(x,'Lost in the dark',STATUS.panic.c);}});
 else if(id==='moonfall'||id==='greatharvest'){await s1Hit(a,k,all,src,dst,1);mend(.1);}
 else if(id==='mutation4')await s1Hit(a,k,[tg],src,dst,1,(x,E)=>{E.fx.mutated=3;num(x,rand(['An extra arm','Too many eyes','Mushrooms','Scales, inside','A second opinion']),STATUS.mutated.c);});
 else if(id==='golem4'){P.golemK=rand(Object.keys(GOLEM4));await show(src,[k]);P.fx.golem=4;num(k,GOLEM4[P.golemK][0],GOLEM4[P.golemK][1]);}
 return 'done';};
// the copy breaks instead, and a sleeper only wakes once
const _applyHitS3=applyHit;applyHit=function(k,v){const T=B&&(B.P[k]||B.E[k]);if(!T||!v||v.txt||v.dot||!(v.h||v.m))return _applyHitS3(k,v);
 if(B.P[k]&&T.fx.mirrored&&CURMV){const x=CURMV.k,of=T.mirOf;if(--T.fx.mirrored<=0)delete T.fx.mirrored;num(k,'It breaks the mirror',STATUS.mirrored.c);const b=U[k]&&bodyOf(U[k]);
  if(b)for(let i=0;i<22;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:b.y+(Math.random()-.5)*90,vx:3+Math.random()*7,vy:-3+Math.random()*5,life:26,col:i%3?'#d8f0ff':'#d8a0f0'});
  if(x&&B.E[x])setTimeout(()=>{if(!s1Up(x)||!B.P[of])return;_applyHitS3(x,{h:calc(10,'spirit','',x,of,'spi').v,el:'spirit',sub:'shards',dot:1,echo:1});if(s1Up(x))s3Sick(x,1);},260);return;}
 if(B.E[k]&&T.fx.spellsleep&&B.actor&&B.P[B.actor]&&CURSK!=='sleepbeauty'&&!T._wake){T._wake=1;const o=B;setTimeout(()=>{if(B===o){delete T.fx.spellsleep;T._wake=0;}},700);}
 return _applyHitS3(k,v);};
// what works for you at the end of each round
function helperHit(k,base,el,name,col,fn){const L=aliveE();if(!L.length||!U[k])return;const x=rand(L),b=bodyOf(U[x]),q=calc(base,el,'',x,k,'spi'),x0=U[k].x+66,y0=U[k].y-60;fx2({k:'ribbon',x0,y0,x1:b.x,y1:b.y,col,life:16});fx2({k:'slash',x:b.x,y:b.y,big:1,life:16,col});fx2({k:'shock',x:b.x,y:b.y,col,r0:8,r1:52,life:16,w:4});B.P[k]._hlp=performance.now();
 at(200,()=>{if(!s1Up(x))return;applyHit(x,{h:q.v,el,sub:name,dot:1});if(fn&&s1Up(x))fn(x,B.E[x]);});}
const _v9RoundS3=v9Round;v9Round=function(){_v9RoundS3();if(!B||B.over)return;const dn=(S,f)=>{if(S.fx[f]&&--S.fx[f]<=0)delete S.fx[f];};
 for(const [k,p] of Object.entries(B.P)){
  if(p.fx.doll){if(p.hp>0){helperHit(k,17,'phys','living doll',STATUS.doll.c);for(const x of aliveP())B.P[x].fx.ward=(B.P[x].fx.ward||0)+Math.round(B.P[x].max*.05);}dn(p,'doll');}
  if(p.fx.golem){const K=p.golemK||'stone';if(p.hp>0)helperHit(k,K==='steel'?21:14,'phys',GOLEM4[K][0].toLowerCase(),GOLEM4[K][1],(x,E)=>{if(K==='mud')slow6(x);else if(K==='stone'&&Math.random()<.25){E.fx.panic=1;num(x,'Dazed',STATUS.panic.c);}});dn(p,'golem');}
  dn(p,'gemmed');}
 for(const e of Object.values(B.E)){dn(e,'mutated');dn(e,'spellsleep');}};
