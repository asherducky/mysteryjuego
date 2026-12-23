// ======================= Sequence 4 in a fight, batch one =======================
for(const [id,p,r,n,d] of [['t4','tyrant','vanguard','Temper of the Sea','+20% damage while Provoking.'],['dt4','death','summoner','Undying','Once a fight, you come back with 30% HP.'],
 ['s4','sun','support','Flaring Heart','15% of the damage you deal heals whoever in the party is hurt most.'],['r4','red','striker','Iron and Blood','The whole party deals +12% damage while you stand.'],['g4','giant','striker','Demon Hunter','+20% damage to bosses and to foes of Sequence 4 or stronger. +35% damage to demons, monsters and the dead, and 20% less damage from them.']])PASV[id]={id,p,s:4,r,n,d};
for(const x of ['witherwind','underseal','serpentcoil'])DEATHHIT.add(x);for(const x of ['unshadowspear','flaringsun'])SUNHIT.add(x);for(const x of ['weaponize','culling'])HOTHIT.add(x);
const S1BUFF=['ward','guard','rage','sense','thorns'],S1BAD=['weak','blind','exposed','bleed','panic','unlucky','plague'],s1Strip=E=>{const L=S1BUFF.filter(s=>E.fx[s]);L.forEach(s=>delete E.fx[s]);return L.length;};
const s1Clean=()=>{for(const x of aliveP()){const Q=B.P[x],L=S1BAD.filter(s=>Q.fx[s]);if(L.length){L.forEach(s=>delete Q.fx[s]);num(x,'No shadow',STATUS.domain.c);}}};
const s1Has=f=>aliveP().some(x=>B.P[x].fx[f]);
// what a Demon Hunter hunts: everything that is not a person
const PEOPLE1=new Set(['cultist','moonmad','acolyte','lostb','pirate','pcaptain','diver','thug','smuggler','bellkeeper']),isMonster=id=>{const M=MOBS[id];return !!M&&(id==='hanth'||!M.human&&!M.rogue&&!PEOPLE1.has(id));};
const _calcS1=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcS1(base,el,kind,tg,src,scale);if(!B||!src||!tg)return r;const P=B.P[src],E=B.E[tg],sub=[],up=(m,s)=>{r.v*=m;sub.push(s);};
 if(P&&E){if(hasPv(src,'t4')&&P.fx.taunt)up(1.2,'+20% temper');if(hasPv(src,'g4')&&(E.boss||E.seq<=4))up(1.2,'+20% demon hunter');if(hasPv(src,'g4')&&isMonster(E.id))up(1.35,'+35% monster');if(aliveP().some(x=>hasPv(x,'r4')))up(1.12,'+12% iron and blood');if(s1Has('domain'))up(1.15,'+15% no shadows');
  if(E.fx.quarry&&E.quarryOf===src){up(1.3,'+30% quarry');if(CURSK==='dragonslay')up(1.5,'×1.5 the right oil');}if((CURSK==='unshadowspear'||CURSK==='flaringsun')&&SPIRITY(E.id))up(2,'×2 undead');}
 else if(B.E[src]&&B.P[tg]){if(B.E[src].fx.quarry&&B.E[src].quarryOf===tg)up(.75,'−25% quarry');if(hasPv(tg,'g4')&&isMonster(B.E[src].id))up(.8,'−20% demon hunter');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
const S1FORM={tyrant:1,death:1,sun:1,red:1,giant:1};
const s1Up=x=>B&&!B.over&&B.E[x]&&B.E[x].hp>0&&!B.E[x].gone;
// plays the effect, spreads the damage over its impacts, then runs fn on each target still standing
async function s1Hit(a,k,T,src,dst,mul,fn){const v=playVfx(a.vfx,src,dst,a,T),I=v.impact&&v.impact.length?v.impact:[v.ms*.6],n=I.length;let was=0,sum=0;
 for(let i=0;i<n;i++){await wait(Math.max(1,I[i]-was));was=I[i];const last=i===n-1,sh=n===1?1:last?.4:.6/(n-1);for(const x of T)if(s1Up(x)){const q=calc(a.hit.base*mul,a.hit.el,'',x,k,a.hit.sc),h=Math.max(1,Math.round(q.v*sh));sum+=h;applyHit(x,{h,el:a.hit.el,sub:last?q.sub:''});if(last&&fn&&s1Up(x))fn(x,B.E[x]);}}
 await wait(Math.max(1,v.ms-was));return sum;}
const _customS1=customMove;customMove=async function(a,k,tg,src,dst,tgs){const c=a&&a.custom,P=B.P[k];
 if(c==='mythform'&&S1FORM[P.m.path]){const id='form_'+P.m.path,v=playVfx(id,src,src,{...a,id,vfx:id},[k]);await wait(v.ms*.42);P.formed=1;P.fx.mythic=FORMR+1;num(k,FORM4[P.m.path].n,'#ffe0a0');await wait(v.ms*.58);return 'done';}
 if(c==='hurricane4'){const v=playVfx(a.vfx,src,dst,a,aliveE());await wait(v.ms);P.fx.hurricane=3;P._hur=0;P.fx.taunt=Math.max(P.fx.taunt||0,3);num(k,'Hurricane',STATUS.hurricane.c);return 'done';}
 if(c==='tsunami'){const n=P.fx.hurricane!=null||P._hur?P._hur||0:0;delete P.fx.hurricane;P._hur=0;if(n)num(k,`Hurricane ×${n}`,STATUS.hurricane.c);await s1Hit(a,k,aliveE(),src,dst,1+.25*n);return 'done';}
 if(c!=='saint1')return _customS1(a,k,tg,src,dst,tgs);
 const all=aliveE(),id=a.id;
 if(id==='eightarms'){await s1Hit(a,k,all,src,dst,1);P.fx.taunt=Math.max(P.fx.taunt||0,2);}
 else if(id==='witherwind')await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.weak=Math.max(E.fx.weak||0,2);digGrave(x,1);});
 else if(id==='underseal')await s1Hit(a,k,[tg],src,dst,1,(x,E)=>{E.fx.sealed=E.boss?1:2;num(x,'Sealed',STATUS.sealed.c);});
 else if(id==='serpentcoil'){const d=await s1Hit(a,k,[tg],src,dst,1),g=Math.round(d*.4);if(P.hp>0&&g){P.hp=Math.min(P.max,P.hp+g);num(k,'+'+g,EL.heal,'drained');}}
 else if(id==='unshadowdomain'){const v=playVfx(a.vfx,src,src,a,aliveP());await wait(v.ms*.5);P.fx.domain=4;s1Clean();for(const x of aliveE())if(s1Strip(B.E[x]))num(x,'Stripped',STATUS.domain.c);await wait(v.ms*.5);}
 else if(id==='unshadowspear'){const n=s1Strip(B.E[tg]);if(n)num(tg,`Burned off ×${n}`,STATUS.domain.c);await s1Hit(a,k,[tg],src,dst,1+.2*n);}
 else if(id==='flaringsun'){await s1Hit(a,k,all,src,dst,1);if(B&&!B.over)for(const x of aliveP()){const Q=B.P[x],g=Math.round(Q.max*.1);Q.hp=Math.min(Q.max,Q.hp+g);num(x,'+'+g,EL.heal);}}
 else if(id==='commandchain'){const v=playVfx(a.vfx,src,src,a,aliveP());await wait(v.ms);P.fx.command=4;num(k,'Chain of Command',STATUS.command.c);}
 else if(id==='weaponize'){const E=B.E[tg];if(E.fx.guard||E.fx.ward)num(tg,'Broken through',STATUS.command.c);delete E.fx.guard;delete E.fx.ward;await s1Hit(a,k,[tg],src,dst,1,(x,E)=>{E.fx.bleed=Math.max(E.fx.bleed||0,2);});}
 else if(id==='culling')await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.bleed=Math.max(E.fx.bleed||0,2);});
 else if(id==='huntersight'){const v=playVfx(a.vfx,src,dst,a,[tg]);await wait(v.ms);for(const e of Object.values(B.E))if(e.quarryOf===k)delete e.fx.quarry;const E=B.E[tg];E.fx.quarry=4;E.quarryOf=k;E.fx.revealed=Math.max(E.fx.revealed||0,3);num(tg,'Quarry',STATUS.quarry.c);}
 else if(id==='dragonslay')await s1Hit(a,k,[tg],src,dst,1);
 else if(id==='skyfist')await s1Hit(a,k,all,src,dst,1,(x,E)=>{if(Math.random()<.4){E.fx.panic=1;num(x,'Dazed',STATUS.panic.c);}});
 return 'done';};
// a sealed foe has nothing left but its fists
const _enemyActS1=enemyAct;enemyAct=async function(k){const e=B.E[k];if(!e||!e.fx.sealed)return _enemyActS1(k);const path=e.path;e.q[0]='strike';e.path=null;try{return await _enemyActS1(k);}finally{e.path=path;if(--e.fx.sealed<=0)delete e.fx.sealed;}};
const _applyHitS1=applyHit;applyHit=function(k,v){const T=B&&B.P[k];
 if(T&&v&&v.h&&v.h-(T.fx.ward||0)>=T.hp&&T.hp>0&&hasPv(k,'dt4')&&!T._dt4){T._dt4=1;T.hp=Math.max(1,Math.round(T.max*.3));delete T.fx.bleed;num(k,'Not today',STATUS.sealed.c);if(U[k])fxAura(U[k],'#70ffd0',1200);render();return;}
 const dealt=v&&(v.h||v.m)||0,r=_applyHitS1(k,v),a=B&&B.actor,P=a&&B.P[a];if(!P||!isFoe(k)||!v||v.dot||v.echo||v.txt||!dealt||CURMV)return r;
 if(hasPv(a,'s4')){const x=aliveP().sort((m,n)=>B.P[m].hp/B.P[m].max-B.P[n].hp/B.P[n].max)[0],Q=B.P[x],g=Math.round(dealt*.15);if(Q&&Q.hp<Q.max&&g){Q.hp=Math.min(Q.max,Q.hp+g);num(x,'+'+g,EL.heal);}}
 if(P.fx.command){const n=aliveP().length,h=Math.round((v.h||0)*.25*n),m=Math.round((v.m||0)*.25*n);if(h||m)setTimeout(()=>{if(!s1Up(k)||!U[k]||!U[a])return;const b=bodyOf(U[k]);for(let i=0;i<n;i++)fx2({k:'ribbon',x0:U[a].x-60-i*34,y0:U[a].y-70-i*26,x1:b.x,y1:b.y+(i-1)*12,col:i%2?'#ffc080':'#ff6040',life:14});fx2({k:'shock',x:b.x,y:b.y,col:'#ff8050',r0:8,r1:56,life:16,w:4});_applyHitS1(k,{...(h?{h}:{}),...(m?{m}:{}),el:v.el||'phys',sub:'volley',dot:1,echo:1});if(typeof checkEnd==='function'&&!B.busy)checkEnd();},300);}
 return r;};
const _v9RoundS1=v9Round;v9Round=function(){_v9RoundS1();if(!B||B.over)return;
 for(const [k,p] of Object.entries(B.P)){if(p.fx.hurricane&&p.hp>0){const n=p._hur=(p._hur||0)+1;for(const x of aliveE()){const q=calc(7+4*n,'spirit','',x,k,'spi'),b=bodyOf(U[x]);for(let i=0;i<14;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*70,y:b.y+(Math.random()-.5)*110,vx:9*(i%2?1:-1),vy:-3,life:22,col:i%3?'#b0f0ff':'#ffffff'});applyHit(x,{h:q.v,el:'spirit',sub:`hurricane ×${n}`,dot:1});}if(--p.fx.hurricane<=0)delete p.fx.hurricane;}
  if(p.fx.domain){if(p.hp>0){s1Clean();for(const x of aliveE())s1Strip(B.E[x]);}if(--p.fx.domain<=0)delete p.fx.domain;}if(p.fx.command&&--p.fx.command<=0)delete p.fx.command;}
 for(const e of Object.values(B.E))if(e.fx.quarry&&--e.fx.quarry<=0)delete e.fx.quarry;};
// in the form, a basic attack is the form's
const _basicS1=basicAttack;basicAttack=async function(W_,src,dst,k,tg){const P=B&&B.P[k];if(!P||!P.fx.mythic||!S1FORM[P.m.path])return _basicS1(W_,src,dst,k,tg);const id='blow_'+P.m.path,rolls={[tg]:rollW(W_,{shots:W_.shots,hf:W_.hf,pel:W_.pel,tot:W_.tot},tg,k)};if(ITEMS[P.m.weapon]===W_)wmGain(P.m);
 const v=playVfx(id,src,dst,{id,vfx:id,tg:'foe'},[tg]),i0=v.impact?v.impact[0]:1;await wait(i0);while(B&&!B.over&&rolls[tg].length)applyHit(tg,rolls[tg].shift());await wait(Math.max(1,v.ms-i0));};
const _victoryS1=victory;victory=function(){if(B){const n=Object.values(B.E).filter(e=>e.seq<=4).length;for(const p of Object.values(B.P))if(!p.m.merc){if(G.region==='balam')actEv(p.m,'balam');for(let i=0;i<n;i++)actEv(p.m,'saintkill');}}return _victoryS1.apply(this,arguments);};
