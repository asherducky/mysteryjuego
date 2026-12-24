// ---- how the last six pathways play: beasts, moons, chains, desire, weak points and luck ----
Object.assign(PROLE,{moon:['support','summoner'],mother:['support','controller'],chain:['vanguard','striker'],abyss:['striker','saboteur'],tower:['striker','controller'],wheel:['saboteur','striker']});
[['mo9','moon',9,'support','House Call','Each round, the ally with the lowest HP recovers 6% HP.'],
 ['mo7','moon',7,'summoner','Blood Servant','Your beast hits 60% harder, and heals you for a third of it.'],
 ['mo5','moon',5,'support','Crimson Tide','Your Full Moon rises by itself at the start of a fight, for 2 rounds.'],
 ['mt9','mother',9,'controller','Weeds','Your hits have a 25% chance to Weaken a foe.'],
 ['mt7','mother',7,'support','Green Fingers','Your healing is 30% stronger.'],
 ['mt5','mother',5,'support','Child of the Oak','Each round, the party gains Ward equal to 4% of their HP.'],
 ['ch9','chain',9,'vanguard','Bound','You take 25% less Mind damage.'],
 ['ch7','chain',7,'vanguard','Knitting Flesh','Below half HP, you heal 8% each round.'],
 ['ch5','chain',5,'vanguard','Not the End','Once a fight, a blow that would kill you leaves a Wraith instead: 30% HP, and it can\'t be targeted for a round.'],
 ['ab9','abyss',9,'striker','First Offence','+40% damage to a foe that hasn\'t been hurt yet.'],
 ['ab7','abyss',7,'striker','Grudge List','35% chance to strike back at whoever hits you.'],
 ['ab5','abyss',5,'saboteur','Degeneration','At the end of each round, every foe gains 1 Desire.'],
 ['to9','tower',9,'striker','Bookworm','Recover 6% of your Spirit each round.'],
 ['to7','tower',7,'striker','Trained Eye','Your hits have a 35% chance to find a Weak Point.'],
 ['to5','tower',5,'controller','Omniscience','Foes with 3 or more Weak Points deal 25% less damage.'],
 ['wh9','wheel',9,'striker','Something\'s Coming','You start every fight dodging the first attack, and +10% speed.'],
 ['wh7','wheel',7,'striker','Passive Luck','15% chance that a hit lands twice as hard.'],
 ['wh5','wheel',5,'saboteur','Savings','You start with 2 Luck and gain 1 whenever you\'re hit.']
].forEach(([id,p,s,r,n,d])=>PASV[id]={id,p,s,r,n,d});
DEBUFFS.push('desire','calamity','jinxed');
const ANIMAL6=/hound|dog|wolf|cat|panther|tiger|bear|bat|bird|crow|raven|parrot|falcon|condor|gull|petrel|rooster|owl|rhino|goat|rabbit|rat|hedgehog|snake|serp|fish|shark|dolphin|whale|marlin|turtle|frog|spider|ape|gorilla|baboon|fox|unicorn|bull|vulture|beast|prowler|whitemane|worm|squid|lavos|carp|jelly|hunter|honeyg|salamander|mosq|larva|insect/;
const isBeast=id=>ANIMAL6.test(id)&&!NOTANIMAL.has(id)&&!MOBS[id].human&&!MOBS[id].undead;
const addFx=(k,s,n,cap)=>{const S=ST(k);if(!S||S.hp<=0)return 0;S.fx[s]=Math.min(cap,(S.fx[s]||0)+n);num(k,`${STATUS[s].n} ×${S.fx[s]}`,STATUS[s].c);return S.fx[s];};
const curePick=k=>{const S=ST(k),d=S&&[...DEBUFFS,'unlucky'].find(s=>S.fx[s]);if(d){delete S.fx[d];num(k,STATUS[d].n+' lifts','#d8f0d0');}};
const _calcL6=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcL6(base,el,kind,tg,src,scale);if(!B)return r;const S=B.P[src],E=B.E[tg],s=[],up=(m,t)=>{r.v*=m;s.push(t);};
 if(S&&E){const id=CURSK;
  if(S.fx.luck)up(1+.05*S.fx.luck,`+${5*S.fx.luck}% luck`);if(S.fx.wolf&&el==='phys')up(1.3,'+30% wolf');
  if((el==='spirit'||el==='mind')&&aliveP().some(k=>B.P[k].fx.moonlit>0))up(1.2,'+20% full moon');
  if(id==='moonflash'&&S.fx.moonlit)up(1.3,'+30% moonlight');if(id==='naturewrath'&&E.fx.slowed)up(1.35,'+35% mired');
  if(id==='berserk'&&S._bk)up(1+.2*S._bk,`+${20*S._bk}% unbound`);if(id==='backalley'&&[...DEBUFFS,'slowed','unlucky'].some(x=>E.fx[x]))up(1.5,'+50% unfair');
  if(id==='conclusion'&&E.fx.weakpt)up(1+.15*E.fx.weakpt,`+${15*E.fx.weakpt}% proof`);if(id==='desireburst'&&E._ds)up(1+.3*E._ds,`+${30*E._ds}% desire`);
  if(id==='winnerall'&&S._lk)up(1+.3*S._lk,`+${30*S._lk}% all in`);if(id==='luckystrike'){const m=Math.min(2.2,.6+Math.random()*1.3+.08*(S.fx.luck||0));up(m,`×${m.toFixed(1)} luck`);}
  if(hasPv(src,'ab9')&&E.hp>=E.max)up(1.4,'+40% first offence');if(hasPv(src,'wh7')&&Math.random()<.15)up(2,'×2 lucky');}
 const T=B.P[tg],A=B.E[src];if(T&&A){if(T.fx.zombie)up(.7,'−30% zombie');if(hasPv(tg,'ch9')&&el==='mind')up(.75,'−25% bound');if(A.fx.weakpt>=3&&whoPv('to5'))up(.75,'−25% read');}
 if(s.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+s.join(' ');}return r;};
let CNT6=0;
const _applyHitL6=applyHit;applyHit=function(k,v){if(!B||!v)return _applyHitL6(k,v);const foe=isFoe(k),T=ST(k),atk=typeof CURMV!=='undefined'&&CURMV&&CURMV.k,by=atk&&B.E[atk];
 if(!foe&&T&&by&&(v.h||v.m)&&!v.dot){
  if(T.fx.luck&&Math.random()<.04*T.fx.luck){num(k,'Missed. Lucky.',STATUS.luck.c);return;}
  if(v.h&&v.h>=T.hp&&hasPv(k,'ch5')&&!T._ch5){T._ch5=1;T.hp=Math.max(1,Math.round(T.max*.3));T.fx.unseen=Math.max(T.fx.unseen||0,1);num(k,'Not the end','#c0d8f0');return;}}
 const b=T?T.hp:0,r=_applyHitL6(k,v);
 if(!foe&&T&&by&&v.h&&!v.dot&&T.hp>0){if(T.fx.zombie)by.fx.weak=Math.max(by.fx.weak||0,1);if(T.m.path==='chain')T.fx.binds=Math.min(5,(T.fx.binds||0)+1);if(hasPv(k,'wh5'))T.fx.luck=Math.min(5,(T.fx.luck||0)+1);
  if(hasPv(k,'ab7')&&!CNT6&&Math.random()<.35)setTimeout(()=>{if(!B||B.over||!B.E[atk]||B.E[atk].hp<=0)return;CNT6=1;try{applyHit(atk,{h:calc(9,'phys','',atk,k,'phy').v,el:'phys',sub:'grudge',dot:1});}finally{CNT6=0;}},260);}
 if(foe&&T){const hurt=Math.max(0,b-T.hp);T._t6=(T._t6||0)+hurt;const a=B.actor,P=B.P[a];if(P&&hurt&&!v.dot&&(CURSK||!atk)){
   if(CURSK==='bloodclaw'){const g=Math.max(1,Math.round(hurt*.5));P.hp=Math.min(P.max,P.hp+g);num(a,'+'+g,EL.heal,'drain');}
   if(CURSK==='serialkill'&&T.hp<=0){P.fx.rage=Math.max(P.fx.rage||0,3);P.sp=Math.min(P.msp,P.sp+Math.round(P.msp*.25));num(a,'Crossed off','#f08030');}
   if(T.hp>0&&hasPv(a,'mt9')&&Math.random()<.25)T.fx.weak=Math.max(T.fx.weak||0,1);if(T.hp>0&&hasPv(a,'to7')&&Math.random()<.35)addFx(k,'weakpt',1,5);}}
 return r;};
// what a move does besides its hit
const _performL6=perform;perform=async function(a,tg){const k=B&&B.actor,p=k&&B.P[k],id=a&&a.id,E=B&&B.E[tg];if(!p)return _performL6(a,tg);
 if(a.heal&&hasPv(k,'mt7')){a={...a,heal:{hp:Math.round((a.heal.hp||0)*1.3),mind:Math.round((a.heal.mind||0)*1.3)}};}
 if(id==='berserk'){p._bk=p.fx.binds||0;delete p.fx.binds;}if(id==='winnerall'){p._lk=p.fx.luck||0;delete p.fx.luck;}if(id==='desireburst'&&E){E._ds=E.fx.desire||0;delete E.fx.desire;}
 const add={devilpact:['desire',1],desireseed:['desire',3],quotepage:['weakpt',1],caneform:['weakpt',1]}[id];if(add&&E)at(1100,()=>{if(B&&!B.over&&E.hp>0)addFx(tg,...add,5);});
 if(id==='freezeray'&&E)at(1100,()=>slow6(tg));
 try{return await _performL6(a,tg);}finally{p._bk=p._lk=0;if(E)E._ds=0;}};
const slow6=t=>{const E=B&&B.E[t];if(E&&E.hp>0&&!E.fx.slowed){E.fx.slowed=1;E.spd=Math.round(E.spd*.75);num(t,'Slowed',STATUS.slowed.c);}};
const heal6=(k,f)=>{const P=B.P[k],g=Math.max(1,Math.min(P.max-P.hp,Math.round(P.max*f)));if(P.hp<=0||P.hp>=P.max)return 0;P.hp+=g;num(k,'+'+g,EL.heal);return g;};
const STRAIN={shroom:['Mushroom Bull','#c0a0e0'],thorn:['Thorn Bull','#c08040'],toad:['Poison Toad-Bull','#90c030']};
const _customL6=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(!a||a.custom!=='l6')return _customL6(a,k,tg,src,dst,tgs);const p=B.P[k],E=B.E[tg],id=a.id,W=n=>Math.round(n*fixOf(p));
 const show=async(s=src,d=dst,t=tgs)=>{const v=playVfx(id,s,d,a,t);await wait(v.ms);return v;},ok=t=>B&&!B.over&&B.E[t]&&B.E[t].hp>0;
 if(id==='tamebeast'||id==='crossbreed'){const s=id==='crossbreed'?rand(Object.keys(STRAIN)):null;p.strain=s;p.fx.beast=4;p.beastD=calc(s==='thorn'?15:11,'phys','',aliveE()[0],k,'spi').v;await show(src,src,[k]);num(k,s?STRAIN[s][0]:'A beast at your side',s?STRAIN[s][1]:STATUS.beast.c);return 'done';}
 if(id==='beastgaze'){await show();if(ok(tg)){const b=isBeast(E.id);E.fx.weak=Math.max(E.fx.weak||0,2);if(b&&!E.boss||Math.random()<.45){E.fx.panic=1;num(tg,b?'Cowed':'Frozen in place',STATUS.panic.c);}else num(tg,'Resisted','#9a96a4');}return 'done';}
 if(id==='profelixir'||id==='treatment'){tgs.forEach(curePick);return null;}
 if(id==='fullmoon'){await show(src,src,[k]);p.fx.moonlit=4;num(k,'Full Moon',STATUS.moonlit.c);return 'done';}
 if(id==='moonflash'){p.fx.sense=1;return null;}
 if(id==='swampcall'){await show();for(const t of tgs)if(ok(t)){slow6(t);B.E[t].fx.exposed=Math.max(B.E[t].fx.exposed||0,3);if(Math.random()<.3){B.E[t].fx.panic=1;num(t,'Sinking',STATUS.panic.c);}}return 'done';}
 if(id==='temperance'){await show(src,src,[k]);p.fx.guard=1;addFx(k,'binds',2,5);return 'done';}
 if(id==='slowpress'){await show();if(ok(tg)){slow6(tg);E.fx.exposed=Math.max(E.fx.exposed||0,3);num(tg,STATUS.exposed.n,STATUS.exposed.c);}return 'done';}
 if(id==='worddie'){const v=playVfx(id,src,dst,a,[tg]),h=mkHits(a.hit,tg,k)[0],t0=(v.impact||[v.ms*.6])[0];await wait(t0);if(ok(tg)){applyHit(tg,h);if(ok(tg)&&!E.boss&&!h.txt&&E.hp<E.max*.2){num(tg,'Die.','#ff3040');applyHit(tg,{h:E.hp,el:'spirit',sub:'as told'});}}await wait(v.ms-t0);return 'done';}
 if(id==='ratiocinate'||id==='analysis'){await show();if(ok(tg)){if(id==='analysis')E.fx.weak=Math.max(E.fx.weak||0,3);else E.fx.revealed=Math.max(E.fx.revealed||0,3);addFx(tg,'weakpt',2,5);}return 'done';}
 if(id==='reconstruct'){const v=playVfx(id,src,dst,a,[tg]),t0=(v.impact||[v.ms*.6])[0],d=(E._t6||0)+(E._t6b||0);await wait(t0);if(ok(tg))applyHit(tg,{h:Math.max(calc(6,'spirit','',tg,k,'spi').v,Math.round(d*(E.boss?.3:.45))),el:'spirit',sub:'it happens again',dot:1});await wait(v.ms-t0);return 'done';}
 if(id==='imitation'){const M=MOVES[E&&E.q&&E.q[0]]||MOVES.strike,el=M.el==='mind'?'mind':M.el==='phys'||!M.el?'phys':'spirit',v=playVfx(id,src,dst,a,[tg]),t0=(v.impact||[v.ms*.6])[0];num(k,'Imitation: '+M.n,'#d8e4f0');await wait(t0);if(ok(tg))applyHit(tg,mkHits({el,base:22,acc:100,sc:'spi'},tg,k)[0]);await wait(v.ms-t0);return 'done';}
 if(id==='danintuit'){await show(src,src,[k]);p.fx.sense=1;addFx(k,'luck',1,5);return 'done';}
 if(id==='luckyday'){addFx(k,'luck',2,5);return null;}
 if(id==='calamitycall'){await show();if(ok(tg)){E.fx.calamity=2;E.calD=calc(32,'phys','',tg,k,'spi').v;num(tg,'Something is on its way',STATUS.calamity.c);}return 'done';}
 if(id==='misfortunecurse'){await show();if(ok(tg)){E.fx.jinxed=3;E.jinD=calc(12,'phys','',tg,k,'spi').v;E.fx.unlucky=Math.max(E.fx.unlucky||0,3);num(tg,STATUS.jinxed.n,STATUS.jinxed.c);}return 'done';}
 return null;};
const ACCID=['a roof tile','a loose cobble','its own weapon','a runaway cart','a chimney pot','a very angry goose'];
const _newRoundL6=newRound;newRound=function(){if(B&&B.round===0)for(const [k,p] of Object.entries(B.P)){if(hasPv(k,'wh9'))p.fx.sense=1;if(hasPv(k,'wh5'))p.fx.luck=2;if(hasPv(k,'mo5'))p.fx.moonlit=2;}return _newRoundL6.apply(this,arguments);};
const _derivedL6=derived;derived=function(m){const d=_derivedL6(m);if((m.pas||[]).includes('wh9'))d.spd=Math.round(d.spd*1.1);return d;};
const _roundL6=v9Round;v9Round=function(){_roundL6();if(!B||B.over)return;
 for(const [k,p] of Object.entries(B.P)){if(p.hp<=0)continue;
  if(p.fx.beast>0){const t=aliveE();if(t.length&&U[k]){const tg=rand(t),s=p.strain,u=U[tg];if(u){const b=bodyOf(u),x0=U[k].x-faceOf(U[k])*54;fx2({k:'slash',x:b.x,y:b.y,big:1,life:16,col:s?STRAIN[s][1]:'#d8a060'});fx2({k:'shock',x:x0,y:U[k].y-10,col:s?STRAIN[s][1]:'#d8a060',r0:6,r1:34,life:14,w:3,flat:1});
     at(200,()=>{if(!B||B.over||B.E[tg].hp<=0)return;const d=Math.round((p.beastD||8)*(hasPv(k,'mo7')?1.6:1));applyHit(tg,{h:d,el:'phys',sub:s?STRAIN[s][0].toLowerCase():'beast',dot:1});if(hasPv(k,'mo7'))p.hp=Math.min(p.max,p.hp+Math.round(d/3));if(s==='toad')B.E[tg].fx.plague=Math.min(5,(B.E[tg].fx.plague||0)+1);});}
    if(s==='shroom')for(const x of aliveP())heal6(x,.04);}if(--p.fx.beast<=0){delete p.fx.beast;p.strain=null;}}
  if(p.fx.bloom>0){heal6(k,.07);if(--p.fx.bloom<=0)delete p.fx.bloom;}
  if(p.fx.wolf>0){heal6(k,.05);if(--p.fx.wolf<=0)delete p.fx.wolf;}
  if(p.fx.zombie>0&&--p.fx.zombie<=0)delete p.fx.zombie;
  if(p.fx.moonlit>0){heal6(k,.05);if(--p.fx.moonlit<=0)delete p.fx.moonlit;}
  if(hasPv(k,'ch7')&&p.hp<p.max*.5)heal6(k,.08);if(hasPv(k,'to9'))p.sp=Math.min(p.msp,p.sp+Math.max(1,Math.round(p.msp*.06)));}
 if(whoPv('mo9')){const w=aliveP().sort((a,b)=>B.P[a].hp/B.P[a].max-B.P[b].hp/B.P[b].max)[0];if(w)heal6(w,.06);}
 if(whoPv('mt5'))for(const k of aliveP())B.P[k].fx.ward=(B.P[k].fx.ward||0)+Math.max(1,Math.round(B.P[k].max*.04));
 const ds=whoPv('ab5');
 for(const [k,e] of Object.entries(B.E)){if(e.hp<=0||e.gone)continue;e._t6b=e._t6||0;e._t6=0;if(ds)e.fx.desire=Math.min(5,(e.fx.desire||0)+1);
  if(e.fx.jinxed>0){const w=rand(ACCID),u=U[k];if(u){const h=hd(u);fx2({k:'debris',x:h.x,y:h.y-60,vx:0,vy:4,life:24,col:'#a06a50',s:8});}applyHit(k,{h:Math.max(1,Math.min(e.jinD||6,e.boss?1e9:e.hp)),el:'phys',sub:w,dot:1});if(--e.fx.jinxed<=0)delete e.fx.jinxed;}
  if(e.hp>0&&e.fx.calamity>0&&--e.fx.calamity<=0){delete e.fx.calamity;const u=U[k];if(u){const b=bodyOf(u);for(let i=0;i<5;i++)fx2({k:'line',x:b.x+40+i*6,y:b.y-60,a:-1.1,len:160,d0:10,life:16,col:i%2?'#ffa050':'#ffffff'});fx2({k:'shock',x:b.x,y:u.y-4,col:'#ffa050',r0:10,r1:240,life:30,w:7,flat:1});shakeT=16;}
   const d=e.calD||20;for(const t of aliveE())applyHit(t,{h:t===k?d:Math.round(d*.5),el:'phys',sub:'calamity',dot:1});}}};
