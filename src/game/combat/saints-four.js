// ======================= Sequence 4 in a fight, batch four =======================
for(const [id,p,r,n,d] of [['wh4','wheel','support','Misfortune Mage','+35% damage to Unlucky foes.'],['ch4','chain','vanguard','Puppet','+8% damage for each thing wrong with the foe, up to +40%.'],
 ['ab4','abyss','saboteur','Demon','+5% damage for each Desire on the foe.'],['j4','just','controller','Imperative Mage','+20% damage to foes under any of your laws: Jurisdiction, Forbidden, Punished or Imperative.'],
 ['be4','emp','saboteur','Earl of the Fallen','+20% damage to foes with two or more things wrong with them.']])PASV[id]={id,p,s:4,r,n,d};
for(const x of ['deprive4','tenlaws'])LAWHIT.add(x);for(const x of ['bestow4','magnify4'])TAXHIT.add(x);
Object.assign(S1FORM,{wheel:1,chain:1,abyss:1,just:1,emp:1});
// what counts as wrong with a foe, and what more time can be bought for
const S4BAD=['weak','exposed','blind','bleed','unlucky','slowed','plague','desire','panic','jinxed','jurisd','banmind','banphys','punished','mutated','mindplague','scarred','greed','bonded','swamped','imperative'],
 S4LONG=['weak','exposed','blind','bleed','unlucky','jinxed','jurisd','banmind','banphys','mutated','mindplague','greed','bonded','swamped','imperative'],
 S4GOOD=['rage','turret','holyground','foresight','disorder','thrall','beast','moonlit','bloom','wolf','zombie','hurricane','domain','command','nightdomain','gemmed','doll','golem','breakwater','misfield','blessed4'];
const s4Bad=E=>S4BAD.filter(f=>E.fx[f]).length,s4Longer=x=>{const E=B.E[x],L=S4LONG.filter(f=>E.fx[f]>0);for(const f of L)E.fx[f]=Math.min(6,E.fx[f]+1);if(L.length)num(x,'+1 round','#ffd860');return L.length;};
const _calcS4b=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcS4b(base,el,kind,tg,src,scale);if(!B||!src||!tg)return r;const P=B.P[src],E=B.E[tg],sub=[],up=(m,s)=>{r.v*=m;sub.push(s);};
 if(P&&E){const n=s4Bad(E),w=E.fx.desire||0;if(E.fx.greed)up(1.25,'+25% greed');if(P.fx.blessed4&&Math.random()<.25)up(2,'×2 blessed');
  if(hasPv(src,'wh4')&&E.fx.unlucky)up(1.35,'+35% misfortune');if(hasPv(src,'ch4')&&n)up(1+.08*Math.min(5,n),`+${8*Math.min(5,n)}% puppet`);if(hasPv(src,'ab4')&&w)up(1+.05*w,`+${5*w}% demon`);
  if(hasPv(src,'j4')&&s3Any(E,['jurisd','banmind','banphys','punished','imperative']))up(1.2,'+20% law');if(hasPv(src,'be4')&&n>1)up(1.2,'+20% fallen');
  if(CURSK==='cursepull'&&n)up(1+.08*n,`+${8*n}% pins`);if(CURSK==='fatesnake'&&P.fx.luck)up(1+.08*P.fx.luck,`+${8*P.fx.luck}% fate`);}
 else if(B.E[src]&&B.P[tg]){if(B.E[src].fx.imperative)up(.75,'−25% forbidden');if(B.E[src].fx.bonded&&B.E[src].bondOf===tg)up(.7,'−30% doll');if(s1Has('misfield'))up(.75,'−25% misfortune');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
const _customS4b=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(!a||a.custom!=='saint4')return _customS4b(a,k,tg,src,dst,tgs);const P=B.P[k],id=a.id,all=aliveE(),show=async(d,T)=>{const v=playVfx(a.vfx,src,d,a,T);await wait(v.ms);};
 if(id==='misfield'){await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.unlucky=Math.max(E.fx.unlucky||0,2);});if(B&&!B.over){P.fx.misfield=3;num(k,'Misfortune Field',STATUS.misfield.c);}}
 else if(id==='blessed4'){await show(src,aliveP());for(const x of aliveP()){B.P[x].fx.blessed4=3;num(x,'Blessed',STATUS.blessed4.c);}}
 else if(id==='dollbond')await s1Hit(a,k,[tg],src,dst,1,(x,E)=>{E.fx.bonded=3;E.bondOf=k;num(x,'Bound to the Doll',STATUS.bonded.c);});
 else if(id==='cursepull'||id==='fatesnake')await s1Hit(a,k,id==='cursepull'?[tg]:all,src,dst,1);
 else if(id==='openvessel')await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.weak=Math.max(E.fx.weak||0,2);E.fx.bleed=Math.max(E.fx.bleed||0,2);});
 else if(id==='acidswamp')await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.swamped=3;E.swampOf=k;slow6(x);});
 else if(id==='hellfire4'){const d=await s1Hit(a,k,[tg],src,dst,1);if(s1Up(tg)){addFx(tg,'desire',1,5);applyHit(tg,{m:Math.max(1,Math.round(d*.4)),el:'mind',sub:'hellfire',dot:1});}}
 else if(id==='foulwords')await s1Hit(a,k,all,src,dst,1,(x,E)=>{addFx(x,'desire',2,5);if(Math.random()<.3){E.fx.panic=1;num(x,'Listening',STATUS.panic.c);}});
 else if(id==='imperative4')await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.imperative=3;E.lawOf=k;num(x,'Forbidden',STATUS.imperative.c);});
 else if(id==='deprive4'){if(s1Strip(B.E[tg]))num(tg,'Taken away',STATUS.imperative.c);await s1Hit(a,k,[tg],src,dst,1,(x,E)=>{if(Math.random()<(E.boss?.2:.35)){E.fx.panic=1;num(x,'Deprived',STATUS.panic.c);}});}
 else if(id==='tenlaws')await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.exposed=Math.max(E.fx.exposed||0,2);});
 else if(id==='exploit4'){await show(src,aliveP());s1Clean();for(const x of aliveP()){const Q=B.P[x],L=S4GOOD.filter(f=>Q.fx[f]>0);for(const f of L)Q.fx[f]=Math.min(6,Q.fx[f]+1);const w=Math.round(Q.max*.1);Q.fx.ward=(Q.fx.ward||0)+w;num(x,L.length?`+1 round · Ward +${w}`:`Ward +${w}`,'#ffd860');}for(const x of all)s4Longer(x);}
 else if(id==='bestow4')await s1Hit(a,k,[tg],src,dst,1,(x,E)=>{E.fx.greed=3;num(x,'Greed',STATUS.greed.c);if(Math.random()<(E.boss?.2:.35)){E.fx.panic=1;num(x,'Sloth',STATUS.panic.c);}});
 else if(id==='magnify4')await s1Hit(a,k,all,src,dst,1,x=>s4Longer(x));
 return 'done';};
// a blessed ally isn't where the blow lands; a blow at the doll lands on whoever it looks like; a blow under an Imperative is a crime
const _applyHitS4b=applyHit;applyHit=function(k,v){const T=B&&B.P[k],by=CURMV&&CURMV.k;if(!T||!v||v.txt||v.dot||!(v.h||v.m)||!B.E[by])return _applyHitS4b(k,v);
 if(T.fx.blessed4&&Math.random()<.2){num(k,'Missed. Lucky.',STATUS.blessed4.c);return;}
 const was=T.hp,r=_applyHitS4b(k,v),A=B&&B.E[by];if(!A)return r;const o=B,echo=(x,of,base,sub)=>setTimeout(()=>{if(B!==o||!s1Up(x)||!B.P[of])return;const b=U[x]&&bodyOf(U[x]);if(b)for(let i=0;i<10;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:b.y+(Math.random()-.5)*50,vx:(Math.random()-.5)*4,vy:-2-Math.random()*2,life:24,col:STATUS[sub].c});applyHit(x,{h:calc(base,'spirit','',x,of,'spi').v,el:'spirit',sub:sub==='bonded'?'the same wound':'sentenced',dot:1,echo:1});},280);
 if(T.hp<was)for(const x of aliveE())if(B.E[x].fx.bonded&&B.E[x].bondOf===k)echo(x,k,24,'bonded');
 if(A.fx.imperative&&A._lawd!==CURMV&&B.P[A.lawOf]){A._lawd=CURMV;echo(by,A.lawOf,16,'imperative');}
 return r;};
const _v9RoundS4b=v9Round;v9Round=function(){_v9RoundS4b();if(!B||B.over)return;const dn=(S,f)=>{if(S.fx[f]&&--S.fx[f]<=0)delete S.fx[f];};
 for(const [k,p] of Object.entries(B.P)){if(p.fx.misfield){if(p.hp>0)for(const x of aliveE()){B.E[x].fx.unlucky=Math.max(B.E[x].fx.unlucky||0,2);const u=U[x];if(u){const h=hd(u);for(let i=0;i<3;i++)fx2({k:'debris',x:h.x+(i-1)*14,y:h.y-70-i*12,vx:0,vy:4,life:26,col:i%2?'#a06a50':'#b0b8d8',s:6});}applyHit(x,{h:calc(16,'phys','',x,k,'spi').v,el:'phys',sub:rand(ACCID),dot:1});}dn(p,'misfield');}dn(p,'blessed4');}
 for(const [x,e] of Object.entries(B.E)){if(e.fx.swamped){if(s1Up(x)&&B.P[e.swampOf]){const u=U[x];if(u)for(let i=0;i<8;i++)fx2({k:'ember',x:u.x+(Math.random()-.5)*60,y:u.y-4,vx:0,vy:-1-Math.random()*2,life:28,col:i%2?'#e0ff90':'#80d030'});applyHit(x,{h:calc(8,'spirit','',x,e.swampOf,'spi').v,el:'spirit',sub:'acid',dot:1});}dn(e,'swamped');}
  for(const f of ['bonded','imperative','greed'])dn(e,f);}};
// a slow hit (an echo, a burn, a returned blow) can finish the fight while the game is waiting for you: notice, and end it
let endT=0;const endWatch=()=>{if(endT||!B||B.over)return;const o=B;let n=0;const go=()=>{endT=0;if(B!==o||o.over||aliveE().length&&aliveP().length)return;if(o.busy&&n++<20){endT=setTimeout(go,300);return;}checkEnd();};endT=setTimeout(go,450);};
const _applyHitEnd=applyHit;applyHit=function(k,v){const r=_applyHitEnd.apply(this,arguments);if(B&&!B.over&&(!aliveE().length||!aliveP().length))endWatch();return r;};
