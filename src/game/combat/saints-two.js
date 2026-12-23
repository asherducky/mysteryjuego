// ======================= Sequence 4 in a fight, batch two =======================
for(const [id,p,r,n,d] of [['dr4','door','support','Somewhere Else','+8% damage for each Door standing open.'],['er4','error','striker','Nothing Is Yours','+5% damage for each Spoil you hold.'],
 ['v4','vis','controller','Manipulator','Foes with less than half their Mind deal 25% less damage.'],['hm4','hang','vanguard','Black Knight','+20% damage while you have a Ward.'],
 ['to4','tower','support','Prophet','At the start of a fight, the whole party dodges the first attack on each of them.'],['d4','dark','controller','Nightwatcher','+20% damage to foes that are asleep, Dazed or Unlucky.']])PASV[id]={id,p,s:4,r,n,d};
Object.assign(S1FORM,{door:1,error:1,vis:1,hang:1,tower:1,dark:1});
const s2Out=E=>E.fx.panic||E.fx.unlucky,s2Doors=()=>Math.min(3,aliveP().reduce((n,k)=>n+(B.P[k].fx.doors||0),0));
const _calcS2=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcS2(base,el,kind,tg,src,scale);if(!B||!src||!tg)return r;const P=B.P[src],E=B.E[tg],sub=[],up=(m,s)=>{r.v*=m;sub.push(s);};
 if(P&&E){const n=P.fx.spoils||0,D=s2Doors();if(P.fx.concealed)up(1.25,'+25% concealed');if(hasPv(src,'dr4')&&D)up(1+.08*D,`+${8*D}% doors`);if(hasPv(src,'er4')&&n)up(1+.05*n,`+${5*n}% spoils`);if(hasPv(src,'hm4')&&P.fx.ward>0)up(1.2,'+20% black knight');if(hasPv(src,'d4')&&s2Out(E))up(1.2,'+20% nightwatcher');if(s1Has('nightdomain'))up(1.15,'+15% night');
  if(CURSK==='exile'&&D)up(1+.12*D,`+${12*D}% doors`);if(CURSK==='mindstorm'&&(E.fx.mindplague||E.fx.panic))up(1.35,'+35% shaken');if(CURSK==='astralart'&&E.fx.weakpt)up(1+.08*E.fx.weakpt,`+${8*E.fx.weakpt}% written`);if(CURSK==='longnight'&&s2Out(E))up(1.4,'×1.4 hunted');}
 else if(B.E[src]&&B.P[tg]){if(B.P[tg].fx.concealed)up(.5,'−50% concealed');if(s1Has('nightdomain'))up(.85,'−15% night');if(aliveP().some(x=>hasPv(x,'v4'))&&B.E[src].mind<B.E[src].mmax*.5)up(.75,'−25% manipulated');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
const s2Heal=(k,g,t)=>{const P=B&&B.P[k];g=Math.round(g);if(!P||P.hp<=0||g<1)return;P.hp=Math.min(P.max,P.hp+g);num(k,'+'+g,EL.heal,t);};
// Black Armour: every edge of it goes outward at once
function armorBurst(k){const P=B&&B.P[k];if(!P||!P.fx.blackarmor)return;delete P.fx.blackarmor;const s=U[k]&&bodyOf(U[k]);if(!s||B.over)return;num(k,'It bursts',STATUS.blackarmor.c);shakeT=8;
 for(let i=0;i<30;i++){const a=i*.21;fx2({k:'ember',x:s.x,y:s.y,vx:Math.cos(a)*10,vy:Math.sin(a)*7,life:26,col:i%3?'#6a50a8':'#1a1030'});}fx2({k:'shock',x:s.x,y:s.y,col:'#8a70c8',r0:14,r1:150,life:24,w:6});
 for(const x of aliveE()){const q=calc(20,'phys','',x,k,'spi'),b=bodyOf(U[x]);fx2({k:'ribbon',x0:s.x,y0:s.y,x1:b.x,y1:b.y,col:'#8a70c8',life:16});applyHit(x,{h:q.v,el:'phys',sub:'black armour',dot:1,echo:1});}}
const _customS2=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(!a||a.custom!=='saint2')return _customS2(a,k,tg,src,dst,tgs);const P=B.P[k],id=a.id,all=aliveE(),show=async(d,T)=>{const v=playVfx(a.vfx,src,d,a,T);await wait(v.ms);};
 if(id==='conceal4'){await show(dst,[tg]);const Q=B.P[tg];Q.fx.concealed=3;Q.fx.unseen=Math.max(Q.fx.unseen||0,3);s2Heal(tg,Q.max*.2);addDoor(k);num(tg,'Concealed',STATUS.concealed.c);}
 else if(id==='exile')await s1Hit(a,k,[tg],src,dst,1,(x,E)=>{E.fx.panic=1;E.fx.exposed=Math.max(E.fx.exposed||0,2);num(x,'Exiled',STATUS.concealed.c);});
 else if(id==='thousanddoors'){await s1Hit(a,k,all,src,dst,1);if(P.hp>0)addDoor(k,3);}
 else if(id==='parasitise'){for(const e of Object.values(B.E))if(e.parOf===k)delete e.fx.parasite;await s1Hit(a,k,[tg],src,dst,1,(x,E)=>{E.fx.parasite=3;E.parOf=k;num(x,'Occupied',STATUS.parasite.c);});addSpoil(k);}
 else if(id==='avatar4'){await show(src,[k]);P.fx.avatar=3;num(k,'Avatar',STATUS.avatar.c);}
 else if(id==='twelvehours'){await s1Hit(a,k,[tg],src,dst,1,(x,E)=>{if(Math.random()<.6){E.fx.panic=1;num(x,'Lost the day',STATUS.panic.c);}});addSpoil(k,2);}
 else if(id==='mentalplague')await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.mindplague=3;E._mp=0;E._mpOf=k;});
 else if(id==='mindstorm')await s1Hit(a,k,all,src,dst,1);
 else if(id==='dragonmind')await s1Hit(a,k,all,src,dst,1,(x,E)=>{if(Math.random()<.4){E.fx.panic=1;num(x,'Asleep',STATUS.panic.c);}});
 else if(id==='blackarmor'){await show(src,[k]);P.fx.blackarmor=3;P.fx.ward=(P.fx.ward||0)+Math.round(P.max*.35);P.fx.taunt=Math.max(P.fx.taunt||0,2);num(k,'Black Armour',STATUS.blackarmor.c);}
 else if(id==='fleshcull'){const E=B.E[tg];if(E.fx.guard||E.fx.ward)num(tg,'Cut through',STATUS.blackarmor.c);delete E.fx.guard;delete E.fx.ward;s2Heal(k,await s1Hit(a,k,[tg],src,dst,1)*.25,'culled');}
 else if(id==='ownshadow')s2Heal(k,await s1Hit(a,k,all,src,dst,1,(x,E)=>{E.fx.bleed=Math.max(E.fx.bleed||0,2);})*.25,'fed');
 else if(id==='prophecy4'){await show(dst,[tg]);const E=B.E[tg];E.fx.foretold=1;E.fx.revealed=Math.max(E.fx.revealed||0,3);E.fx.weakpt=Math.min(5,(E.fx.weakpt||0)+2);num(tg,'Foretold',STATUS.foretold.c);}
 else if(id==='astralart'){const E=B.E[tg],m=E.mmax&&E.mind/E.mmax<E.hp/E.max;await s1Hit(m?{...a,hit:{...a.hit,el:'mind'}}:a,k,[tg],src,dst,1);}
 else if(id==='brassgaze'){for(const x of all)B.E[x].fx.weakpt=Math.min(5,(B.E[x].fx.weakpt||0)+2);await s1Hit(a,k,all,src,dst,1);}
 else if(id==='nightdomain'){await show(src,aliveP());P.fx.nightdomain=4;for(const x of aliveE())B.E[x].fx.unlucky=Math.max(B.E[x].fx.unlucky||0,2);num(k,'Night Domain',STATUS.nightdomain.c);}
 else if(id==='hairbind')await s1Hit(a,k,all,src,dst,1,(x,E)=>{if(Math.random()<.5){E.fx.panic=1;num(x,'Bound',STATUS.panic.c);}});
 else if(id==='longnight')await s1Hit(a,k,[tg],src,dst,1);
 return 'done';};
// a foretold move simply doesn't happen
const _enemyActS2=enemyAct;enemyAct=async function(k){const e=B.E[k];if(!e||!e.fx.foretold||e.fx.panic)return _enemyActS2(k);delete e.fx.foretold;const mv=e.q.shift(),L=e.moves.filter(x=>x!==mv&&x!=='crush');e.q.push(rand(L.length?L:e.moves));delete e.fx.charging;
 num(k,`${(MOVES[mv]||MOVES.strike).n}: as foretold, nothing`,STATUS.foretold.c);const b=bodyOf(U[k]);for(let i=0;i<16;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*60,y:b.y+(Math.random()-.5)*90,vx:0,vy:-1.6,life:30,col:i%2?'#d0f4ff':'#f4ecd4'});await wait(800);};
// half the blow goes to the host
const _applyHitS2=applyHit;applyHit=function(k,v){const T=B&&B.P[k];if(T&&v&&!v.txt&&!v.dot&&(v.h||v.m)&&CURMV){const x=aliveE().find(x=>B.E[x].fx.parasite&&B.E[x].parOf===k);
  if(x){const h=Math.round((v.h||0)*.5),m=Math.round((v.m||0)*.5);v={...v,...(v.h?{h:Math.max(1,v.h-h)}:{}),...(v.m?{m:Math.max(1,v.m-m)}:{}),sub:(v.sub?v.sub+' ':'')+'half to the host'};setTimeout(()=>{if(s1Up(x))_applyHitS2(x,{...(h?{h}:{}),...(m?{m}:{}),el:v.el||'phys',sub:'meant for you',dot:1,echo:1});},260);}}
 const r=_applyHitS2(k,v);if(T&&T.fx.blackarmor&&T.hp>0&&!(T.fx.ward>0))armorBurst(k);return r;};
const _v9RoundS2=v9Round;v9Round=function(){_v9RoundS2();if(!B||B.over)return;const dn=(S,f)=>{if(--S.fx[f]<=0)delete S.fx[f];};
 for(const [k,e] of Object.entries(B.E)){if(e.fx.parasite){const P=B.P[e.parOf];if(e.hp>0&&P&&P.hp>0){const q=calc(11,'spirit','',k,e.parOf,'spi');applyHit(k,{h:q.v,el:'spirit',sub:'parasite',dot:1});s2Heal(e.parOf,Math.min(q.v,P.max*.12),'fed');}dn(e,'parasite');}
  if(e.fx.mindplague){if(s1Up(k)&&B.P[e._mpOf]){const n=e._mp=(e._mp||0)+1,q=calc(6+4*n,'mind','',k,e._mpOf,'spi');applyHit(k,{m:q.v,el:'mind',sub:`plague ×${n}`,dot:1});}dn(e,'mindplague');}}
 for(const [k,p] of Object.entries(B.P)){
  if(p.fx.avatar){const L=aliveE();if(p.hp>0&&L.length){const x=rand(L),E=B.E[x],q=calc(13,'spirit','',x,k,'spi'),b=bodyOf(U[x]),s=S1BUFF.find(f=>E.fx[f]);p._av=performance.now();fx2({k:'ribbon',x0:b.x+60,y0:b.y-30,x1:U[k].x,y1:U[k].y-90,col:'#fff0a0',life:22});for(let i=0;i<10;i++)fx2({k:'ember',x:b.x,y:b.y,vx:-4-Math.random()*5,vy:(Math.random()-.5)*5,life:24,col:i%2?'#fff0a0':'#90e0d0'});applyHit(x,{h:q.v,el:'spirit',sub:'avatar',dot:1});if(s){p.fx[s]=s==='ward'?(p.fx.ward||0)+Math.min(E.fx.ward,Math.round(p.max*.15)):E.fx[s];delete E.fx[s];num(k,`Stole ${STATUS[s].n}`,STATUS.avatar.c);}addSpoil(k);}dn(p,'avatar');}
  if(p.fx.concealed)dn(p,'concealed');if(p.fx.blackarmor){if(p.fx.blackarmor<=1&&p.hp>0)armorBurst(k);else dn(p,'blackarmor');}
  if(p.fx.nightdomain){if(p.hp>0)for(const x of aliveE())B.E[x].fx.unlucky=Math.max(B.E[x].fx.unlucky||0,2);dn(p,'nightdomain');}}};
const _startFightS2=startFight;startFight=function(){const r=_startFightS2.apply(this,arguments);if(B&&!B._to4&&B.round<=1){B._to4=1;if(Object.keys(B.P).some(x=>hasPv(x,'to4')))for(const Q of Object.values(B.P))if(Q.hp>0)Q.fx.sense=Math.max(Q.fx.sense||0,1);}return r;};
