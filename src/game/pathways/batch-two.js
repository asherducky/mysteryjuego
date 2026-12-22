// ===== Door's two new moves, and a sharper idea for Red Priest, Sun, Darkness, Twilight Giant and Death =====
Object.assign(STATUS,{daylight:{g:'☼',c:'#ffd850',n:'Daylight',d:'One for every song and blessing, up to 5. Burst of Light, Holy Light, Cleave and Light of Holiness hit 10% harder for each; Light of Holiness spends them all and heals the party.',u:'blessings'},
 grave:{g:'⚰',c:'#a89c80',n:'Grave',d:'Its grave is dug, up to 3 feet of it. Death powers hit it 15% harder per level. If it dies, it climbs back out on your side.',u:'deep'}});
Object.assign(SKILLS,{
 dooruppercut:{n:'Trapdoor Uppercut',sp:7,tg:'foe',tag:'2 Hits · Physical · Daze · Door',d:'You drop through one door and come up through another, fist first. One hit on the way up, one when it lands · 45% Dazed for a round · Door +1',hit:{el:'phys',base:9,n:2,acc:95,sc:'phy'},st:{k:'panic',v:1,ch:.45,lab:'Airborne'},custom:'dooruppercut',vfx:'dooruppercut'},
 doorbarrage:{n:'Hundred-Door Barrage',sp:12,tg:'foe',tag:'9 Hits · Huge Physical',d:'Eight doors, eight fists, then one from above that is much bigger. +25% for each Door standing open · +30% against Dazed foes',hit:{el:'phys',base:4,n:9,acc:95,sc:'phy'},custom:'doorbarrage',vfx:'doorbarrage'}});
const RW2={red:{
 track:{d:'You read the ground and it tells you everything. Exposed 2'},
 provoke:{d:'You make it personal. Every foe must come at you for 2 rounds · Guard'},
 mock:{d:'A cruel impression, and a good one. Exposed 1'},
 fireball:{tag:'Heavy Spirit · Burn',d:'All of it folded into something you can throw. Burning 1 · +35% against foes already Burning or Bleeding',st:{k:'bleed',v:1,lab:'Burning'}},
 firewall:{tag:'Medium Spirit · All · Burn',d:'You draw a line, and it stands up. Burning 1 · +35% against foes already Burning or Bleeding',st:{k:'bleed',v:1,lab:'Burning'}},
 firearmor:{d:'Plate made of flame. The heat only goes outward: Guard, and attackers burn'},
 blazingspear:{d:'Fire, pulled out long and thin and very straight. Burning 2 · +35% against foes already Burning or Bleeding'},
 fireravens:{d:'Each one has been told exactly where to go. Burning 2 · +35% against foes already Burning or Bleeding'},
 conspiracy:{d:'You planned this fight last week. Every foe Exposed 2, Revealed 2'},
 reap:{d:'Below 25% HP it simply dies (bosses take triple). Otherwise a heavy cut, and one more Weak Point'}},
 sun:{
 courage:{d:'An old marching tune. Backs straighten. Party +30% damage for 2 rounds · Daylight +1'},
 hymn:{d:'One verse, and the street has a church window in it. Party +12 Mind · Daylight +1'},
 holywater:{d:'Rain, but only on your side. Party +10 HP · Daylight +1'},
 holyoath:{d:'Strength, swiftness, fire, holiness, sworn on your own heart. +30% damage 3 rounds · Guard · Daylight +1'},
 sunhalo:{d:'A small second sun that thinks well of everybody. Party +10 HP, Ward 6 · Daylight +1'},
 notarize:{d:'Signed, stamped, true. Party Rage 2, Ward 10 · Daylight +1'},
 lightburst:{d:'Noon, briefly. ×2 against undead · +10% per Daylight'},
 sunlight:{d:'The clouds were waiting to be asked. ×2 against undead · +10% per Daylight'},
 cleave:{d:'Sunlight folded to an edge. ×2 against undead · +10% per Daylight'},
 holylight:{tag:'Huge Spirit · Spends Daylight',d:'The sky opens like an eye. ×2 against undead · spends all Daylight: +10% damage and 4 HP to the party for each'}},
 dark:{
 nightwatch:{d:'You lift the lantern and walk the beam along the wall. Every foe Revealed 1'},
 darkvision:{d:'You see what the flesh is hiding. Revealed 3'},
 lullaby:{d:'Three notes, over and over. 50% each foe falls asleep for a round'},
 dreaminv:{d:'You let yourself in while it sleeps. ×2 against sleeping or Dazed foes'},
 nightlimb:{d:'Your shadow has more elbows than you do. 40% Seized for a round · +40% against sleeping or Dazed foes'},
 nightmare:{d:'Something large has been standing behind you all along. 35% each is Terrified · +40% against sleeping or Dazed foes'},
 requiem:{d:'A bell nobody hung. 35% each foe sleeps · +40% against sleeping or Dazed foes'},
 releasespirits:{d:'You open your hand. Every bound spirit strikes a foe, one hit each. Foes that die near you give a spirit back'}},
 giant:{
 tgstrike:{d:'Two steps, hips, shoulder. No trick to it'},
 tgbrace:{d:'The street can come to you. Guard · Ward 6'},
 pugcombo:{d:'Jab, jab, hook'},
 ironbody:{d:'The curse finds that somebody has closed all the skin. Ward 12 · shakes off Dazed, Blinded and Weakened'},
 dawnsword:{tag:'Heavy Physical · Adds Ward',d:'You swing morning like a railway carriage. Hits harder by half of your Ward, and keeps the Ward'},
 dawnarmor:{d:'It weighs what morning weighs. Ward 24 · Guard'},
 giantstr:{tag:'Huge Physical · Stagger · Adds Ward',d:'The old blood remembers how tall it used to be. Hits harder by half of your Ward · 40% it loses its turn'}},
 death:{
 undeadlore:{d:'Cause of death, hour of death, and what keeps it walking. Revealed 2, Exposed 2'},
 coldtouch:{d:'The cold you bring home from work. Weakened 1'},
 spiritcall:{d:'The dead of this street lend their hands, over every foe\'s eyes. Blinded 1'},
 gravespade:{tag:'Heavy Physical · ×2 Undead · Grave',d:'Six feet, as is proper. ×2 against undead · Grave +1'},
 channel:{d:'The voice isn\'t yours, and it is furious'},
 langdead:{tag:'Heavy Mind · Daze · Grave',d:'One word, and it means: you may go. 30% it goes still · Grave +1'},
 underdoor:{d:'It opens inward, and everything leans. The weakest go through'},
 deathmark:{tag:'Expose · Weaken · Grave',d:'A very small door, left slightly open. Exposed 3, Weakened 2 · Grave +2'}}};
for(const o of Object.values(RW2))for(const [k,v] of Object.entries(o))if(SKILLS[k])Object.assign(SKILLS[k],v);
// every reworked move plays its own effect
for(const p of ['red','sun','dark','giant','death'])for(const id of PATHS[p].sk.flat())if(SKILLS[id])SKILLS[id].vfx=id;
for(const [r,id] of [[3,'dooruppercut'],[4,'doorbarrage']]){SKILLS[id].id=id;if(!PATHS.door.sk[r].includes(id))PATHS.door.sk[r].push(id);}
const BLESS=new Set(['courage','hymn','holywater','holyoath','sunhalo','notarize']),SUNHIT=new Set(['lightburst','sunlight','cleave','holylight']),HOTHIT=new Set(['fireball','firewall','blazingspear','fireravens']),NIGHTHIT=new Set(['nightlimb','nightmare','requiem']),DEATHHIT=new Set(['coldtouch','spiritcall','gravespade','channel','langdead','underdoor']);
const _calcB2=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcB2(base,el,kind,tg,src,scale),p=B&&B.P[src],E=B&&B.E[tg];if(!p||!E||!CURSK)return r;const up=(m,t)=>{r.v=Math.max(1,Math.round(r.v*m));r.sub=(r.sub?r.sub+' ':'')+t;};
 if(HOTHIT.has(CURSK)&&E.fx.bleed)up(1.35,'+35% burning');if(NIGHTHIT.has(CURSK)&&E.fx.panic)up(1.4,'+40% asleep');
 if(SUNHIT.has(CURSK)){const n=CURSK==='holylight'?p._dl||0:p.fx.daylight||0;if(n)up(1+.1*n,`+${10*n}% daylight`);}
 if(DEATHHIT.has(CURSK)&&E.fx.grave)up(1+.15*E.fx.grave,`+${15*E.fx.grave}% grave`);
 if((CURSK==='dawnsword'||CURSK==='giantstr')&&p.fx.ward>0){const w=Math.round(p.fx.ward*.5);r.v+=w;r.sub=(r.sub?r.sub+' ':'')+`+${w} ward`;}
 if(CURSK==='pugcombo')r.v=Math.round(r.v*.6);if(CURSK==='dooruppercut')r.v=Math.round(r.v*.7);
 if(CURSK==='doorbarrage'){r.v=Math.round(r.v*.2);if(p.fx.doors)up(1+.25*p.fx.doors,`+${25*p.fx.doors}% doors`);if(E.fx.panic)up(1.3,'+30% dazed');}return r;};
const digGrave=(tg,n)=>{const E=B&&B.E[tg];if(!E||E.hp<=0||E.gone)return;E.fx.grave=Math.min(3,(E.fx.grave||0)+n);num(tg,`Grave ×${E.fx.grave}`,STATUS.grave.c);};
const _customB2=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k],c=a&&a.custom;
 if(c==='dooruppercut'){addDoor(k);return null;}
 if(c==='doorbarrage'){const hs=mkHits(a.hit,tg,k),L=hs[hs.length-1],E=B.E[tg];if(L.h){L.h=Math.round(L.h*3.4);L.sub=(L.sub?L.sub+' ':'')+'from above';}const v=playVfx('doorbarrage',src,dst,a,[tg]),T=v.impact||[v.ms*.6];hs.forEach((h,i)=>at(T[Math.min(i,T.length-1)]+(T.length<2?i*60:0),()=>{if(B&&!B.over&&E&&E.hp>0)applyHit(tg,h);}));await wait(v.ms);return 'done';}
 if(c==='releasespirits'&&p.fx.spirits>0){const n=p.fx.spirits;delete p.fx.spirits;globalThis.FXN=n;const v=playVfx('releasespirits',src,dst,a,tgs),T=v.impact||[v.ms*.6];for(let i=0;i<n;i++)at(T[Math.min(i,T.length-1)]+(T.length<2?i*90:0),()=>{if(!B||B.over)return;let t=tgs[i%tgs.length];if(!t||!B.E[t]||B.E[t].hp<=0)t=aliveE()[0];if(t)applyHit(t,{h:calc(10,'spirit','',t,k).v,el:'spirit',sub:'spirit'});});await wait(v.ms);return 'done';}
 return _customB2(a,k,tg,src,dst,tgs);};
const _performB2=perform;perform=async function(a,tg){const k=B&&B.actor,p=k&&B.P[k],id=a&&a.id;if(!p)return _performB2(a,tg);
 if(BLESS.has(id)){p.fx.daylight=Math.min(5,(p.fx.daylight||0)+1);num(k,`Daylight ×${p.fx.daylight}`,STATUS.daylight.c);}
 if(id==='holylight'){const n=p._dl=p.fx.daylight||0;delete p.fx.daylight;if(n)at(1300,()=>{if(!B||B.over)return;for(const x of aliveP()){const Q=B.P[x],g=Math.round(4*n*(p.pow||1));Q.hp=Math.min(Q.max,Q.hp+g);num(x,'+'+g,EL.heal,'daylight');}});}
 const dig={gravespade:[1,1050],langdead:[1,1050],deathmark:[2,900]}[id];if(dig&&B.E[tg])at(dig[1],()=>digGrave(tg,dig[0]));
 return _performB2(a,tg);};
// whoever dies in a grave you dug gets up again for you
const _roundB2=v9Round;v9Round=function(){if(B&&!B.over){const d=aliveP().find(x=>B.P[x].m.path==='death');if(d)for(const e of Object.values(B.E))if(e.hp<=0&&e.fx.grave){delete e.fx.grave;const p=B.P[d],t=aliveE()[0];if(!t)break;p.fx.thrall=Math.max(p.fx.thrall||0,0)+2;p.thrallD=Math.max(p.thrallD||0,_calcDE(9,'phys','',t,d,'spi').v);num(d,'It climbs back out',STATUS.grave.c);}}return _roundB2();};
