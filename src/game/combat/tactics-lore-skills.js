// ======================= v15: 5th slot, lore abilities (wiki), evasion nerf, enemy tactics =======================
// ---- 5 ability slots from Sequence 7 ----
const nSlots=m=>m&&m.path&&m.seq<=7?5:4;
slotsOf=function(m){if(m.merc)return knownSkills(m);const k=knownSkills(m);m.slots=(m.slots||[]).filter(x=>k.includes(x)).slice(0,nSlots(m));return m.slots;};
autoSlot=function(m){m.slots=m.slots||[];const k=knownSkills(m);for(const s of k.slice().reverse())if(m.slots.length<nSlots(m)&&!m.slots.includes(s))m.slots.push(s);};
doSlot=function(s){const m=G.party.find(x=>x.id===AB);slotsOf(m);if(m.slots.length>=nSlots(m)){toast(`All ${nSlots(m)} slots are full. Remove one first.`);return;}m.slots.push(s);save();page();};
// a new Sequence's abilities go into the slots first
const _drinkV15=drink;drink=function(f){const m=G.party.find(x=>x.id===PM),before=m&&m.seq;_drinkV15(f);if(m&&m.seq!==before&&m.path){const fresh=PATHS[m.path].sk[9-m.seq]||[];m.slots=[...fresh,...(m.slots||[]).filter(x=>!fresh.includes(x))].slice(0,nSlots(m));save();}};
// ---- new statuses (none of these overlap an existing one) ----
Object.assign(STATUS,{
 transfer:{g:'⇆',c:'#e0c0ff',n:'Damage Transfer',d:'The next physical hit on you is moved onto whoever struck.'},
 thorns:{g:'✷',c:'#c8a060',n:'Spiked',d:'Physical attackers take 30% of the damage back.'},
 unseen:{g:'◌',c:'#8090a8',n:'Unseen',d:'Can\'t be picked as a target while an ally can be.',u:'rounds'},
 charging:{g:'⚠',c:'#ff6030',n:'Winding Up',d:'A crushing blow is coming. Guard, stun it, or hit it hard to stagger it.'}});
// ---- enemy tactics ----
Object.assign(MOVES,{
 windup:{n:'Wind Up',g:'⚠',tactic:1},crush:{n:'Crushing Blow',g:'⚔⚔⚔',el:'phys',m:2.6,pierce:1,fx:'charge'},
 rally:{n:'Rally',g:'◈',tactic:1},mend:{n:'Mend',g:'✚',tactic:1},dispel:{n:'Dispel',g:'✕',tactic:1},sapspirit:{n:'Sap Spirit',g:'☾',el:'mind',m:.7,fx:'drain',sap:5}});
const TACT={windup:['lostb','irontherian','landrhino','fourarmed','snowman','deertherian','bloodgoat','sphinx','mdragon','warden','pcaptain','furnace','thousandhunter','ruinwander','greenturtle'],
 rally:['acolyte','warden','asmann','treantpriest','pactbird','elderstree','rotshepherd','pcaptain','tombshadow'],
 mend:['fleshfungus','treantpriest','pactbird','acolyte','weepinfant','corpseflower','singshroom','marshm'],
 dispel:['evileye','spiriteye','libshade','paperdemon','cloakspecter','asmann','sphinx','skinscroll','ancientwraith','rogue6','nshadow','minddragon'],
 sapspirit:['spiriteater','wraith','deepsleeper','darkbat','shadowworm','vengespecter','skinshadow','tombshadow','howler']};
for(const [mv,ids] of Object.entries(TACT))for(const id of ids)if(MOBS[id]&&MOBS[id].moves&&!MOBS[id].moves.includes(mv))MOBS[id].moves.push(mv);
const THORNY=['bramble','chimetree','hedgehog','elderstree','treantpriest','corpseflower','landrhino','madgrass','greenturtle'];
for(const id of THORNY)if(MOBS[id])MOBS[id].thorns=1;
const _startFightV15=startFight;startFight=function(locId){const r=_startFightV15(locId);if(B)for(const e of Object.values(B.E))if(MOBS[e.id]&&MOBS[e.id].thorns)e.fx.thorns=1;return r;};
const pickTarget=()=>{const al=aliveP(),t=al.find(x=>B.P[x].fx.taunt);if(t)return t;const vis=al.filter(x=>!B.P[x].fx.unseen);return rand(vis.length?vis:al);};
const _enemyActV15=enemyAct;enemyAct=async function(k){const e=B.E[k],mv=e.q[0],M=MOVES[mv];
 if(!M||!M.tactic||e.fx.frenzy||e.fx.panic)return _enemyActV15(k);
 e.q.shift();e.q.push(rand(e.moves.filter(x=>x!==mv&&x!=='crush'))||'strike');const src=U[k],b=bodyOf(src);
 if(mv==='windup'){e.fx.charging=1;e.q.unshift('crush');num(k,'Winding up!',STATUS.charging.c);fxAura(src,'#ff6030',900);fx2({k:'shock',x:b.x,y:src.y-4,col:'#ff6030',r0:80,r1:10,life:30,w:4,flat:1});await wait(900);return;}
 if(mv==='rally'){const al=aliveE();for(const x of al){const E=B.E[x];E.fx.ward=(E.fx.ward||0)+Math.round(E.max*.08);const bb=bodyOf(U[x]);fx2({k:'shock',x:bb.x,y:bb.y,col:'#c4ecff',r0:60,r1:16,life:22,w:2});}num(k,'Rally: allies warded','#c4ecff');await wait(900);return;}
 if(mv==='mend'){const al=aliveE().sort((a,c)=>B.E[a].hp/B.E[a].max-B.E[c].hp/B.E[c].max);const t=al[0],E=B.E[t],g=Math.round(E.max*.15);E.hp=Math.min(E.max,E.hp+g);const bb=bodyOf(U[t]);
  for(let i=0;i<10;i++)fx2({k:'ember',x:bb.x+(Math.random()-.5)*30,y:U[t].y-10,vx:0,vy:-1.4,life:34,col:i%2?'#8ff0a0':'#e8ffe8'});num(t,'+'+g,EL.heal,'mended');await wait(900);return;}
 if(mv==='dispel'){const tg=pickTarget();if(!tg)return;const T=B.P[tg],gone=['ward','guard','rage','sense','subst','transfer','unseen','thorns'].filter(s=>T.fx[s]);gone.forEach(s=>delete T.fx[s]);
  const ht=hd(U[tg]);fx2({k:'beam',x0:hd(src).x,y0:hd(src).y,x1:ht.x,y1:ht.y,col:'#e0e0ff',life:16});fx2({k:'cross',x:ht.x,y:ht.y+30,life:30,col:'#e0e0ff'});num(tg,gone.length?'Dispelled: '+gone.map(s=>STATUS[s].n).join(', '):'Dispel (nothing to strip)','#e0e0ff');await wait(1000);return;}
 return _enemyActV15(k);};
// Spirit drain on Sap Spirit, Damage Transfer, Spiked, staggering a wind-up
let CURSK=null;
const _performV15=perform;perform=async function(a,tg){CURSK=a&&a.id;try{return await _performV15(a,tg);}finally{CURSK=null;}};
const _applyHitV15=applyHit;applyHit=function(k,v){const S=ST(k);if(!S||!v)return _applyHitV15(k,v);
 const atk=CURMV?CURMV.k:B.actor;
 if(CURMV&&B.P[k]&&S.fx.transfer&&v.h&&!v.dot&&B.E[CURMV.k]&&B.E[CURMV.k].hp>0){delete S.fx.transfer;const ek=CURMV.k;num(k,'Transferred',STATUS.transfer.c);fx2({k:'ribbon',x0:hd(U[k]).x,y0:hd(U[k]).y,x1:hd(U[ek]).x,y1:hd(U[ek]).y,col:'#e0c0ff',life:30});return _applyHitV15(ek,{...v,sub:'transferred'});}
 const r=_applyHitV15(k,v);
 if(S.fx.thorns&&v.h&&!v.dot&&atk&&atk!==k&&ST(atk)&&ST(atk).hp>0&&(isFoe(k)!==isFoe(atk))&&(v.el==='phys'||!v.el)&&!thRanged(atk)){const back=Math.max(1,Math.round(v.h*.3));setTimeout(()=>{if(B&&!B.over&&ST(atk).hp>0){_applyHitV15(atk,{h:back,el:'phys',sub:'spikes',dot:1});thornFx(atk);}},250);}
 if(isFoe(k)&&S.fx.charging&&v.h&&!v.dot&&v.h>=S.max*.12){delete S.fx.charging;if(S.q[0]==='crush')S.q.shift();setTimeout(()=>num(k,'Staggered!','#ffe080'),300);}
 if(CURMV&&B.P[k]&&MOVES[CURMV.mv]&&MOVES[CURMV.mv].sap&&(v.m||v.h)){S.sp=Math.max(0,S.sp-MOVES[CURMV.mv].sap);setTimeout(()=>num(k,'-'+MOVES[CURMV.mv].sap+' Spirit','#60a0ff'),450);}
 return r;};
const _v9RoundV15=v9Round;v9Round=function(){_v9RoundV15();if(!B)return;for(const [k,e] of Object.entries(B.E)){if(e.fx.charging&&e.fx.panic){delete e.fx.charging;if(e.q[0]==='crush')e.q.shift();num(k,'Wind-up broken','#ffe080');}if(e.q[0]!=='crush')delete e.fx.charging;}
 for(const p of Object.values(B.P))if(p.fx.unseen&&--p.fx.unseen<=0)delete p.fx.unseen;};
const _calcV15=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcV15(base,el,kind,tg,src,scale);if(CURSK==='cleave'&&isFoe(tg)&&MOBS[B.E[tg].id]&&MOBS[B.E[tg].id].undead){r.v*=2;r.sub=(r.sub?r.sub+' ':'')+'×2 undead';}return r;};
// ---- lore abilities (LotM wiki, Abilities pages) ----
Object.assign(SKILLS,{
 flamejump:{n:'Flaming Jump',sp:6,tg:'foe',tag:'Medium Fire · Burn · Self Evasion',d:'Step into a flame and out of another, behind it: Burning 2, and you dodge the next attack',hit:{el:'phys',base:6,acc:100,sc:'spi'},st:{k:'bleed',v:1,lab:'Burning'},custom:'selfst',selfSt:{k:'sense',v:1},vfx:'flamejump'},
 dmgtransfer:{n:'Damage Transfer',sp:6,tg:'self',tag:'Redirect',d:'The next physical hit on you lands on whoever threw it',st:{k:'transfer',v:1},vfx:'dmgtransfer'},
 illusion2:{n:'Illusion Creation',sp:8,tg:'foes',tag:'Blind · All',d:'Fill the room with things that are not there: every foe Blinded 1',st:{k:'blind',v:1},vfx:'illusion2'},
 firearmor:{n:'Fire Armor',sp:5,tg:'self',tag:'Guard · Spiked',d:'Wrap yourself in fire: Guard, and attackers burn',st:{k:'guard',v:1},also:{k:'thorns',v:1},vfx:'firearmor'},
 blazingspear:{n:'Blazing Spear',sp:7,tg:'foe',tag:'Heavy Fire · Burn',d:'Compress the flames into a spear and throw it: Burning 2',hit:{el:'phys',base:17,acc:95,sc:'spi'},st:{k:'bleed',v:2,lab:'Burning'},vfx:'blazingspear'},
 dragonscales:{n:'Dragon Scales',sp:6,tg:'self',tag:'Ward · Guard',d:'Mind Dragon scales surface on your skin: Ward 18, Guard',st:{k:'ward',v:18},also:{k:'guard',v:1},vfx:'dragonscales'},
 psyinvis:{n:'Psychological Invisibility',sp:6,tg:'self',tag:'Unseen 2',d:'They stop noticing you: foes can\'t pick you while an ally stands',st:{k:'unseen',v:2},vfx:'psyinvis'},
 sunhalo:{n:'Sun Halo',sp:6,tg:'party',tag:'Heal · Ward · Party',d:'A halo of sunlight over everyone: +10 HP, Ward 6',heal:{hp:10},st:{k:'ward',v:6},vfx:'sunhalo'},
 cleave:{n:'Cleave of Purification',sp:7,tg:'foe',tag:'Heavy Physical · ×2 Undead',d:'A blade of sunlight. The dead take double',hit:{el:'phys',base:15,acc:95,sc:'phy'},vfx:'cleave'},
 mirrorsub:{n:'Mirror Substitution',sp:6,tg:'self',tag:'Substitute',d:'Leave a mirror image behind: the next hit shatters it instead of you',st:{k:'subst',v:1},vfx:'mirrorsub'},
 bloodcurse:{n:'Bloodline Curse',sp:7,tg:'foe',tag:'Medium Mind · Bleed · Weaken',d:'Curse its blood: Bleeding 3, Weakened 2',hit:{el:'mind',base:9,acc:100,sc:'spi'},st:{k:'bleed',v:3},also:{k:'weak',v:2},vfx:'bloodcurse'},
 icespear:{n:'Ice Spear',sp:7,tg:'foe',tag:'Heavy Spirit · Freeze',d:'Condense the cold into a spear: 35% it freezes and loses a turn',hit:{el:'spirit',base:17,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.35,lab:'Frozen'},vfx:'icespear'},
 invis:{n:'Invisibility',sp:6,tg:'self',tag:'Unseen 2',d:'Fold the light around you: foes can\'t pick you while an ally stands',st:{k:'unseen',v:2},vfx:'invis'},
 interfere:{n:'Interference',sp:6,tg:'foe',tag:'Strip · Blind',d:'Scramble its spirit: strips its buffs, Blinded 2',custom:'interfere',vfx:'interfere'},
 escapetrick:{n:'Escape Trick',sp:4,tg:'self',tag:'Evasion · Ward',d:'Already somewhere else: dodge the next attack, Ward 6',st:{k:'sense',v:1},also:{k:'ward',v:6},vfx:'escapetrick'},
 nightmare:{n:'Nightmare State',sp:8,tg:'foes',tag:'Medium Mind · All · Terrify',d:'Drag them into a waking nightmare: 35% each loses a turn',hit:{el:'mind',base:9,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.35,lab:'Terrified'},vfx:'nightmare'},
 midnightpoem:{n:'Midnight Poem',sp:6,tg:'party',tag:'Restore Mind · Party',d:'A quiet poem for the night shift: party +16 Mind',heal:{mind:16},vfx:'midnightpoem'},
 plantsnare:{n:'Plant Snare',sp:6,tg:'foe',tag:'Light Physical · Snare · Bleed',d:'Roots burst up and hold it: 60% it loses a turn, Bleeding 2',hit:{el:'phys',base:8,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.6,lab:'Snared'},also:{k:'bleed',v:2},vfx:'plantsnare'},
 lightning:{n:'Lightning',sp:8,tg:'foe',tag:'Heavy Spirit',d:'Symbol, word, and a bolt from a clear sky',hit:{el:'spirit',base:19,acc:100,sc:'spi'},vfx:'lightning'},
 shadowlurk:{n:'Shadow Lurking',sp:5,tg:'self',tag:'Unseen 2',d:'Sink into your own shadow: foes can\'t pick you while an ally stands',st:{k:'unseen',v:2},vfx:'shadowlurk'},
 fleshbomb:{n:'Flesh Bomb',sp:9,tg:'foes',tag:'Heavy Physical · All · Costs HP',d:'Tear off a piece of yourself and detonate it. Costs 12% of your HP',hit:{el:'phys',base:15,acc:95,sc:'spi'},selfHp:12,vfx:'fleshbomb'},
 fleshcloak:{n:'Flesh Cloak',sp:6,tg:'self',tag:'Ward · Spiked',d:'A cloak of living flesh: Ward 16, attackers are bitten',st:{k:'ward',v:16},also:{k:'thorns',v:1},vfx:'fleshcloak'},
 distortion:{n:'Distortion',sp:8,tg:'foe',tag:'Medium Mind · Invert Buffs',d:'Bend its rules: each buff it has becomes a weakness',hit:{el:'mind',base:8,acc:100,sc:'spi'},custom:'distort',vfx:'distortion'},
 tidalwave:{n:'Water Control',sp:9,tg:'foes',tag:'Heavy Physical · All',d:'Lift the water out of the air and drop it on them',hit:{el:'phys',base:13,acc:95,sc:'spi'},vfx:'tidalwave'}});
const ADD={fool:[[2,'flamejump','dmgtransfer','illusion2']],red:[[2,'firearmor','blazingspear']],vis:[[3,'dragonscales','psyinvis']],sun:[[2,'sunhalo','cleave']],
 dem:[[2,'mirrorsub','bloodcurse'],[3,'icespear','invis']],door:[[2,'interfere','escapetrick']],dark:[[2,'nightmare'],[3,'midnightpoem']],hermit:[[2,'plantsnare','lightning']],
 hang:[[2,'shadowlurk'],[3,'fleshbomb','fleshcloak']],emp:[[3,'distortion']],tyrant:[[3,'tidalwave']]};
for(const [p,L] of Object.entries(ADD))for(const [i,...ids] of L){const a=PATHS[p].sk[i];for(const id of ids)if(!a.includes(id))a.push(id);}
const _customV15=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='selfst'){p.fx[a.selfSt.k]=Math.max(p.fx[a.selfSt.k]||0,a.selfSt.v);setTimeout(()=>num(k,STATUS[a.selfSt.k].n,STATUS[a.selfSt.k].c),900);return null;}
 if(a.custom==='interfere'){const E=B.E[tg];const v=playVfx('interfere',src,dst,a,[tg]);await wait(v.ms);for(const s of ['ward','rage','enraged','sense','guard','taunt'])delete E.fx[s];E.fx.blind=Math.max(E.fx.blind||0,3);num(tg,'Interfered · Blinded',STATUS.blind.c);return 'done';}
 if(a.custom==='distort'){const E=B.E[tg],map={ward:'exposed',guard:'exposed',rage:'weak',enraged:'weak',sense:'blind'},did=[];for(const [b,w] of Object.entries(map))if(E.fx[b]){delete E.fx[b];E.fx[w]=Math.max(E.fx[w]||0,2);did.push(STATUS[w].n);}
  if(did.length)setTimeout(()=>num(tg,'Distorted: '+[...new Set(did)].join(', '),'#8ab0a0'),1000);return null;}
 return _customV15(a,k,tg,src,dst,tgs);};
// Evasion no longer stops area attacks or crushing blows (patched in enemyAct); Unseen changes who enemies pick.

