// ===== A sharper idea each for Demoness, Hermit, Paragon, Hanged Man, Black Emperor and Justiciar =====
STATUS.insight={g:'✎',c:'#a8c0ff',n:'Insight',d:'One for every Mystery Pryer power that isn\'t the one used just before it, up to 4. Spells hit 10% harder for each. Repeat yourself and it is gone.',u:'pages'};
const RW3={dem:{
 mightyblow:{d:'You step into the dark, and the dark steps out behind them. +40% from hiding (Unseen, or ready to dodge)'},
 shadowhide:{d:'You let go of the light, hat last. Dodge the next attack, Rage 1 · your next strike comes from hiding'},
 instigate:{d:'"I heard what he said about you." 75% it turns on its own ally'},
 discord:{d:'A golden apple, rolled into the middle of a conversation. Exposed 1'},
 blackflame:{d:'Fire that gives no light. +40% from hiding'},
 frost:{d:'You breathe out, and the puddles go quiet. Blinded 2'},
 mirrorsub:{d:'Your reflection bows out and takes your place. The next hit breaks it instead of you'},
 bloodcurse:{d:'One hair, one doll, three pins. Bleeding 3, Weakened 2'},
 rapture:{d:'The street smells of roses. It would be rude to leave. 55% each loses a turn'},
 widowsilk:{d:'By the tenth thread it isn\'t a question of threads. Bound, Bleeding 3 · +40% from hiding'},
 icespear:{d:'All the cold in the street takes a point. 35% it freezes and loses a turn · +40% from hiding'},
 invis:{d:'You fold the light over, twice, like a letter. Foes can\'t pick you while an ally stands · your strikes come from hiding'}},
 hermit:{
 pry:{d:'Something behind your eyes looks too. Revealed 3, Exposed 1'},
 hex:{d:'Chalk, spit, and a crow feather. Unlucky 2 · +10% per Insight'},
 combatpry:{d:'You have watched this fight eleven times already. +10% per Insight'},
 scholarguard:{d:'Plate fourteen, "The Closed Gate". Guard, Rage 1'},
 arcanebolt:{d:'Three rings like telescope lenses, and a small light. +10% per Insight'},
 wardsigil:{d:'You finish the last stroke just as you remember why. Party Ward 10'},
 plantsnare:{d:'A seed, some water, a very insistent sentence. 60% it loses a turn, Bleeding 2 · +10% per Insight'},
 lightning:{d:'You sign the clouds. They reply. +10% per Insight'},
 scrollbarrage:{d:'Three scrolls, three months of evenings. Fire, ice, lightning · +10% per Insight'},
 sealedscroll:{d:'Written yesterday, for today, in case. Party Ward 16'},
 starpillar:{d:'You hung them there, so you may take them down. Hits harder per Star; 3 also cage · +10% per Insight'}},
 para:{
 recall:{d:'Third cabinet, second drawer. Every foe Revealed 2'},
 nitro:{d:'Do not shake. Do not drop. Your turret fires along with it'},
 survival:{d:'Brandy for the wound, brandy for the archaeologist. +14 HP, Guard'},
 taboo:{d:'You read the inscription aloud. Exposed 2'},
 appraise:{d:'Hairline crack, replaced handle, 3 out of 6. Strips its buffs · Exposed 2, Revealed 1',custom:'appraise'},
 relic:{d:'You find the place behind its ear, and press. Your turret fires along with it'},
 turret:{d:'Two hundred and six moving parts. Fires every round for 4 rounds, and again whenever you throw Nitroglycerin, wake a Relic or call the Star of Curses'},
 overclock:{d:'The red line is a suggestion. Party Rage 2 · your turret runs 2 rounds longer'},
 predict:{d:'You read tomorrow off the brass planets. Every foe Revealed 2 · party dodges and counters 50% for 2 rounds'},
 starcurse:{d:'The star nobody puts on the charts. Weakened 2 · your turret fires along with it'}},
 hang:{
 whisper:{d:'You pass on something you were told. 30% it is Dazed'},
 aurasense:{d:'Everyone is a candle. Some are the wrong colour. Every foe Revealed 2'},
 listen:{d:'You let it hear the first bar. +6% for every 10% HP you are missing'},
 madwhisper:{d:'You stop holding it in. Exposed 1'},
 shadowsummon:{d:'Its own shadow gets up, with a list. 40% Bound · +6% for every 10% HP you are missing'},
 shadowcurse:{d:'A nail through the shape of it on the ground. Weakened 2 · +6% for every 10% HP you are missing'},
 shadowlurk:{d:'You pull your shadow over you like a blanket. Foes can\'t pick you while an ally stands'},
 bloodthorns:{d:'You ask the ground to remember being alive. Bleeding 3 · +6% for every 10% HP you are missing'},
 fleshgraft:{d:'"Hold still. It only looks for the wound." Party +18 HP'},
 fleshbomb:{d:'You can spare it. Costs 8 HP · +6% for every 10% HP you are missing'},
 fleshcloak:{d:'It is warm, and the teeth are on the outside. Ward 16 · attackers are bitten'}},
 emp:{
 eloquence:{d:'You have forty more pages. Weakened 2, never resisted'},
 loophole:{d:'Clause eleven says the floor is optional. Exposed 2 · +25% and Ward 5 for you against a Weakened foe'},
 barbarian:{d:'A boot, then a fist. Quicker than the law. +25% and Ward 5 for you against a Weakened foe'},
 unbowed:{d:'You adjust your collar. Guard, +12 Mind'},
 bribeweak:{d:'You pay their swords to be blunt today. Every foe Weakened 2'},
 bribecharm:{d:'"For your trouble." What trouble? Exactly. 70% it loses its turn'},
 corrupt:{d:'Under the price is a very old hunger. 70% it attacks its own side for 3 rounds'},
 decay:{d:'Somewhere a promise is quietly not kept. Weakened 2, Exposed 1 · +25% and Ward 5 for you against Weakened foes'},
 distortion:{d:'The same rule, with the emphasis elsewhere. Each buff becomes a weakness · +25% and Ward 5 for you against a Weakened foe'}},
 just:{
 authority:{d:'"Stop." 60% it obeys and loses its turn · 80% inside your Jurisdiction'},
 order:{d:'"One line. Left foot first." Every foe Weakened 1'},
 jurisdiction:{d:'From this lamp post to that drain. For 3 rounds foes lose Ward, Guard, Rage and 4% Mind a round, and your sentences hit 25% harder'},
 recognize:{d:'Four names, two warrants, one unpaid tab. Revealed 3, Exposed 2'},
 psylash:{d:'Two strokes, where a person has never been touched. +25% inside your Jurisdiction'},
 torture:{d:'You take a long time to fold back the cloth. 50% it breaks for a turn (70% inside your Jurisdiction), Exposed 2'},
 sentence:{d:'The list of charges reaches the floor and keeps going. More for each status on it · +25% inside your Jurisdiction'},
 punish:{d:'Prison, Exile, or Death. You deal +60% to it for the rest of the fight · +25% inside your Jurisdiction'},
 execution:{d:'The last thing to move is the light on the edge. ×2 on a Punished foe below 40% HP · +25% inside your Jurisdiction'}}};
for(const o of Object.values(RW3))for(const [k,v] of Object.entries(o))if(SKILLS[k])Object.assign(SKILLS[k],v);
for(const p of Object.keys(RW3))for(const id of PATHS[p].sk.flat())if(SKILLS[id])SKILLS[id].vfx=id;
// what is drawn as several blows is several blows
const MULTI={nightlimb:[3,.42,'3 Hits'],barbarian:[2,.56,'2 Hits'],bloodcurse:[3,.4,'3 Hits']};
for(const [k,[n,,t]] of Object.entries(MULTI)){SKILLS[k].hit={...SKILLS[k].hit,n};SKILLS[k].tag=t+' · '+SKILLS[k].tag;}
const HIDEHIT=new Set(['mightyblow','blackflame','widowsilk','icespear']),SPELLHIT=new Set(['hex','combatpry','arcanebolt','plantsnare','lightning','scrollbarrage','starpillar']),COGHIT=new Set(['nitro','relic','starcurse']),
 PAINHIT=new Set(['listen','shadowsummon','shadowcurse','bloodthorns','fleshbomb']),TAXHIT=new Set(['loophole','barbarian','decay','distortion']),LAWHIT=new Set(['psylash','torture','sentence','punish','execution']);
const _calcB3=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcB3(base,el,kind,tg,src,scale),p=B&&B.P[src],E=B&&B.E[tg];if(!p||!E||!CURSK)return r;const up=(m,t)=>{r.v=Math.max(1,Math.round(r.v*m));r.sub=(r.sub?r.sub+' ':'')+t;};
 if(HIDEHIT.has(CURSK)&&(p.fx.unseen||p.fx.sense))up(1.4,'+40% hidden');
 if(SPELLHIT.has(CURSK)&&p.fx.insight)up(1+.1*p.fx.insight,`+${10*p.fx.insight}% insight`);
 if(PAINHIT.has(CURSK)){const n=Math.floor((1-p.hp/p.max)*10);if(n>0)up(1+.06*n,`+${6*n}% pain`);}
 if(TAXHIT.has(CURSK)&&E.fx.weak)up(1.25,'+25% bought');
 if(MULTI[CURSK])r.v=Math.max(1,Math.round(r.v*MULTI[CURSK][1]));if(LAWHIT.has(CURSK)&&E.fx.jurisd)up(1.25,'+25% jurisdiction');return r;};
const _customB3=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(!a||a.custom!=='appraise')return _customB3(a,k,tg,src,dst,tgs);
 const E=B.E[tg],v=playVfx('appraise',src,dst,a,[tg]);await wait(v.ms);if(!E||E.hp<=0)return 'done';const took=['ward','rage','enraged','sense','guard'].filter(s=>E.fx[s]);for(const s of took)delete E.fx[s];
 E.fx.exposed=Math.max(E.fx.exposed||0,2);E.fx.revealed=Math.max(E.fx.revealed||0,1);num(tg,took.length?`Struck off: ${took.map(s=>STATUS[s].n).join(', ')}`:'Exposed',STATUS.exposed.c);return 'done';};
const HERMITSK=new Set(PATHS.hermit.sk.flat());
const _performB3=perform;perform=async function(a,tg){const k=B&&B.actor,p=k&&B.P[k],id=a&&a.id;if(!p)return _performB3(a,tg);
 if(HERMITSK.has(id)){if(p._lastSp===id)delete p.fx.insight;else if(p._lastSp)p.fx.insight=Math.min(4,(p.fx.insight||0)+1);p._lastSp=id;if(p.fx.insight)num(k,`Insight ×${p.fx.insight}`,STATUS.insight.c);}
 if((id==='authority'||id==='torture')&&B.E[tg]&&B.E[tg].fx.jurisd&&a.st)a={...a,st:{...a.st,ch:a.st.ch+.2}};
 if(id==='overclock'&&p.fx.turret>0){p.fx.turret+=2;num(k,`Turret ${p.fx.turret} rounds`,STATUS.turret.c);}
 const cog=COGHIT.has(id)&&p.fx.turret>0,tax=TAXHIT.has(id)&&(a.tg==='foes'?aliveE():[tg]).some(t=>B.E[t]&&B.E[t].fx.weak),r=await _performB3(a,tg);if(!B||B.over)return r;
 if(cog){const t=B.E[tg]&&B.E[tg].hp>0?tg:aliveE()[0];if(t)applyHit(t,{h:p.turretD||8,el:'phys',sub:'turret joins in'});}
 if(tax&&p.hp>0){const w=Math.round(5*(p.pow||1));p.fx.ward=(p.fx.ward||0)+w;num(k,`Ward +${w}`,STATUS.ward.c);}return r;};
