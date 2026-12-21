// ======================= v53: Sequence 5, potions as items, advancement rituals (LotM wiki) =======================
// ---- power and digestion ----
PWR[5]=4.3;
pw=function(s){return PWR[Math.max(5,Math.min(10,s|0))]||1;};
const _digest53=digest;digest=(m,amt)=>_digest53(m,m&&m.seq===5?amt*.32:amt);
// ---- new statuses (each one does something no other status does) ----
Object.assign(STATUS,{
 weakpt:{g:'✕',c:'#ff9a3c',n:'Weak Point',d:'Each stack: +8% damage taken from your party. Up to 5.',u:'stacks'},
 songwar:{g:'♪',c:'#ff7050',n:'War Song',d:'Your party deals +20% damage while it plays.'},
 songcalm:{g:'♪',c:'#80d0ff',n:'Calm Song',d:'+6 Mind each round, −15% damage taken.'},
 songstorm:{g:'♪',c:'#c0e0ff',n:'Storm Song',d:'Lightning strikes a foe at the end of each round.'},
 spirits:{g:'❂',c:'#a0a8ff',n:'Bound Spirits',d:'Spirits orbit you. Release them to strike.',u:'spirits'},
 holyground:{g:'☀',c:'#ffe090',n:'Holy Ground',d:'Heals 6% max HP each round. Undead foes burn in it.',u:'rounds'},
 plague:{g:'☣',c:'#80c040',n:'Plague',d:'Loses 3% max HP per stack each round, and can spread to its allies.',u:'stacks'},
 stars:{g:'✦',c:'#c0c8ff',n:'Star Chart',d:'Stars set in the sky. Star Pillar releases them all.',u:'stars'},
 foresight:{g:'◎',c:'#e0d0ff',n:'Foresight',d:'50%: an attack is seen coming, dodged, and countered.',u:'rounds'},
 disorder:{g:'✺',c:'#8ab0a0',n:'Disorder',d:'The rules of the fight change every round.',u:'rounds'},
 scarred:{g:'✗',c:'#a04050',n:'Scarred',d:'Lost control and came back. −15% max HP and Mind for a few fights.'}});
// ---- Seq 5 for the 13 pathways (wiki: abilities, ingredients, rituals) ----
const S5={
 fool:{d:'Marionettist: they see the Spirit Body Threads of every living thing, and pull them.',
  sk:{marionette:{n:'Marionette',sp:10,tg:'foe',tag:'Control · Shield',d:'Pull its Spirit Body Threads. Below half HP it is yours for 3 rounds, and takes half the blows meant for you',custom:'marionette',vfx:'marionette'},
   threads:{n:'Spirit Body Threads',sp:9,tg:'foes',tag:'Medium Mind · All · Bind',d:'Threads through every foe at once: 40% each is bound for a turn',hit:{el:'mind',base:12,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.4,lab:'Bound'},vfx:'threads'}},
  acts:[['Direct the play: make 4 marionettes','skill:marionette',4],['Bind 5 foes in threads','skill:threads',5],['Win 3 fights in Amantha','amantha',3]],
  main:{wraithdust:['Dust of Ancient Wraiths','ash','#9a9ab8','ancientwraith'],gargcore:['Six-Winged Gargoyle Core Crystal','crystal','#8a8a9a','gargoyle']},extra:['gargeyes','Six-Winged Gargoyle Eyes','eye','#c0c0d0','gargoyle']},
 red:{d:'Reaper: culling. Find the weak point, cut it open, harvest what falls out.',
  sk:{reap:{n:'Reap',sp:9,tg:'foe',tag:'Execute · Heavy Physical',d:'Below 25% HP it simply dies (bosses take triple). Otherwise a heavy cut, and one more Weak Point',custom:'reap',vfx:'reap'},
   weakinv:{n:'Weakness Investigation',sp:6,tg:'foe',tag:'Weak Point ×3 · Reveal',d:'Find every flaw in its guard: 3 Weak Points, revealed 2',custom:'weakinv',vfx:'weakinv'}},
  acts:[['Cull: Reap 4 foes','skill:reap',4],['Investigate 5 weaknesses','skill:weakinv',5],['Win a boss fight','boss',1]],
  main:{wolfclaw:['Gray Demonic Wolf Front Claws','bone','#8a8a90','graywolf'],huntertongue:['Forest Hunter Tongue','organ','#a04050','foresthunter']},extra:['wolfblood','Gray Demonic Wolf Blood','vial','#7a2a30','graywolf']},
 vis:{d:'Dreamwalker: they step into dreams, and whoever wins in there wins out here.',
  sk:{dreamwalk:{n:'Dreamwalk',sp:10,tg:'foe',tag:'Dream Duel · Mind',d:'Pull it into a dream. Three exchanges, Mind against Mind. If it breaks, it wakes up dazed and wide open',custom:'dreamwalk',vfx:'dreamwalk'},
   placate:{n:'Placate',sp:8,tg:'party',tag:'Restore Mind · Cleanse',d:'Calm everyone down: party +20 Mind, and daze, blindness and weakness lift',heal:{mind:20},custom:'cleanse',vfx:'placate'}},
  acts:[['Walk in 4 dreams','skill:dreamwalk',4],['Placate your party 3 times','skill:placate',3],['Win 3 fights without losing any HP','clean',3]],
  main:{catcherheart:['Dream Catcher Heart','organ','#a080e0','dreamcatcher'],mindcrystal:['Mind Illusion Crystal','crystal','#e0a0ff',null]},extra:['breathgrass','Off-White Dragon\'s Breath Grass','plant','#d8d8c8',null]},
 tyrant:{d:'Ocean Songster: their songs stir storms and hearts. Illusory scales, lightning arrows.',
  sk:{oceansong:{n:'Change the Song',sp:4,tg:'party',tag:'Stance · Party',d:'War, then Calm, then Storm. The song holds until you change it',custom:'oceansong',vfx:'oceansong'},
   boltarrow:{n:'Lightning Bolt Arrow',sp:9,tg:'foe',tag:'Heavy Spirit',d:'An arrow made of lightning. ×1.5 while the Storm Song plays',hit:{el:'spirit',base:22,acc:100,sc:'spi'},vfx:'boltarrow'}},
  acts:[['Sing: change the song 6 times','skill:oceansong',6],['Loose 5 Lightning Bolt Arrows','skill:boltarrow',5],['Win 3 fights at sea','sea',3]],
  main:{sirenthroat:['Siren Throat','organ','#2a8a8a','sirenqueen'],jellycluster:['Crystal Jellyfish Crystal Cluster','crystal','#a0e0ff','jellyfish']},extra:['tideshell','Tide-Shell','organ','#c8b8a0','jellyfish']},
 dark:{d:'Spirit Warlock: spirits sealed in their teeth, let loose one at a time or all at once.',
  sk:{bindspirit:{n:'Bind Spirit',sp:6,tg:'foe',tag:'Medium Mind · +2 Spirits',d:'Rip a spirit loose from the air and keep it: 2 Bound Spirits orbit you (up to 6)',custom:'bindspirit',vfx:'bindspirit'},
   releasespirits:{n:'Release the Spirits',sp:7,tg:'foes',tag:'Spirit · 1 Hit per Spirit',d:'Every bound spirit flies at a foe. Foes that die near you give you a spirit back',custom:'releasespirits',vfx:'releasespirits'}},
  acts:[['Bind 5 spirits','skill:bindspirit',5],['Release the spirits 4 times','skill:releasespirits',4],['Put 5 undead to rest','undead',5]],
  main:{maddream:['Source of Mad Dreams','orb','#6a3a8a','maddreams'],spiritnest:['Spirit Nest','orb','#8090c0','spiritnest']},extra:['dissspirit','Near-Dissipated Spirit','vial','#b0b8e0','maddreams']},
 door:{d:'Traveler: they open a door in the air and step out somewhere else.',
  sk:{blink:{n:'Blink',sp:7,tg:'foe',tag:'Heavy Physical · Pierce',d:'Step past its guard and strike from behind. Ignores Guard and dodge; leaves an afterimage that dodges for you',custom:'blink',vfx:'blink'},
   travdoor:{n:'Traveler\'s Door',sp:9,tg:'party',tag:'Escape · Party Evasion',d:'Through the Spirit World and out. A sure escape; against a boss, the party dodges the next attack',custom:'travdoor',vfx:'travdoor'}},
  acts:[['Blink 5 times','skill:blink',5],['Travel: open 3 doors out','skill:travdoor',3],['Win 3 fights in Amantha','amantha',3]],
  main:{siskun:['Siskun Demon Worm','insect','#6a4a8a','siskun'],wolfheart:['Shadowless Demonic Wolf Heart','organ','#30303a','shadowlesswolf']},extra:['ghostpowder','Trapped Ghost Residue Powder','ash','#a0a0c0','icewraith']},
 error:{d:'Dream Stealer: theft becomes a concept. Steal a thought, an intent, a power.',
  sk:{stealpower:{n:'Steal Power',sp:8,tg:'foe',tag:'Steal a Move',d:'Take the move it was about to use. It can\'t use it again this fight, and you can',custom:'stealpower',vfx:'stealpower'},
   stealintent:{n:'Steal Intent',sp:7,tg:'foe',tag:'Daze · Steal Buffs',d:'Take what it meant to do: 85% it loses its turn, and its buffs are yours',st:{k:'panic',v:1,ch:.85,lab:'Intent stolen'},custom:'prometh',vfx:'stealintent'}},
  acts:[['Steal 4 powers','skill:stealpower',4],['Use stolen powers 4 times','skill:stolenmv',4],['Steal 3 intentions','skill:stealintent',3]],
  main:{ratheart:['Dream-Eating Rat Heart','organ','#8a6a7a','dreamrat'],depravedspirit:['Spirit of Depraved Breath','orb','#5a6a4a','depraved']},extra:['celestine','Celestine','crystal','#a0c8ff',null]},
 sun:{d:'Priest of Light: divine spells of the Sun. The undead have nowhere to stand.',
  sk:{holylight:{n:'Light of Holiness',sp:10,tg:'foe',tag:'Huge Spirit · ×2 Undead',d:'A pillar of blazing light from the sky. Twice as deadly to the dead',hit:{el:'spirit',base:24,acc:100,sc:'spi'},vfx:'holylight'},
   purehalo:{n:'Purification Halo',sp:9,tg:'party',tag:'Holy Ground · 3 Rounds',d:'The ground turns holy: your party heals each round, the undead burn',custom:'purehalo',vfx:'purehalo'}},
  acts:[['Call down Light of Holiness 5 times','skill:holylight',5],['Make holy ground 4 times','skill:purehalo',4],['Destroy 6 undead','undead',6]],
  main:{roostercomb:['King of Dawn Roosters Red Comb','organ','#e04030','dawnrooster'],whiterock:['Pure White Brilliant Rock','crystal','#f4f4ff','blizzwraith']},extra:['citron','Fingered Citron Juice','vial','#e0d040',null]},
 dem:{d:'Affliction: Lady of Diseases. Pain and plague, passed from one body to the next.',
  sk:{spreadplague:{n:'Spread Plague',sp:8,tg:'foes',tag:'Plague ×2 · All',d:'Sickness for everyone. 2 Plague each; it grows and spreads on its own',custom:'spreadplague',vfx:'spreadplague'},
   agony:{n:'Agony',sp:7,tg:'foe',tag:'Burst · Consumes Plague',d:'All its sickness at once: heavy damage and Mind loss for every Plague stack',custom:'agony',vfx:'agony'}},
  acts:[['Spread plague 4 times','skill:spreadplague',4],['Bring agony 4 times','skill:agony',4],['Win 3 fights in a Blizzard','blizzard',3]],
  main:{batface:['Flower-Faced Bat Head','organ','#c06080','flowerbat'],snakegall:['Two-Tailed Black Snake Gallbladder','organ','#2a3a2a','twotailsnake']},extra:['illblood','A Seriously Ill Person\'s Blood','vial','#6a2020',null]},
 hermit:{d:'Constellations Master: they hang stars in the air, one by one, and bring the sky down.',
  sk:{chartstar:{n:'Chart a Star',sp:5,tg:'self',tag:'+1 Star · Ward',d:'Set one more star in the sky (up to 3). Each one wards you a little',custom:'chartstar',vfx:'chartstar'},
   starpillar:{n:'Star Pillar',sp:9,tg:'foes',tag:'Spirit · All · Scales with Stars',d:'Bring every star down as one pillar. With 3 stars it also cages them',custom:'starpillar',vfx:'starpillar'}},
  acts:[['Chart 6 stars','skill:chartstar',6],['Raise 3 Star Pillars','skill:starpillar',3],['Solve 2 investigations','case',2]],
  main:{starbrain:['Star Patterned Monster Cerebrum','organ','#a0a8e0','starmonster'],destiny:['Destiny Crystal','crystal','#e0c0ff',null]},extra:['starpus','Star Patterned Monster Pus','vial','#8090c0','starmonster']},
 para:{d:'Astronomer: the stars tell them what comes next, and starlight bends to them.',
  sk:{predict:{n:'Prediction',sp:8,tg:'party',tag:'Foresight · Reveal All',d:'Read the sky: every foe revealed, and your party sees blows coming (dodge and counter, 50%)',custom:'predict',vfx:'predict'},
   starcurse:{n:'Star of Curses',sp:8,tg:'foe',tag:'Heavy Spirit · Weaken',d:'A ray of cursed starlight: Weakened 2',hit:{el:'spirit',base:18,acc:100,sc:'spi'},st:{k:'weak',v:2},vfx:'starcurse'}},
  acts:[['Predict 4 fights','skill:predict',4],['Fire 5 Stars of Curses','skill:starcurse',5],['Win 3 fights in Amantha','amantha',3]],
  main:{elephanteyes:['Star-Marked Elephant Man Eyes','eye','#c0b0ff','elephantman'],turtlecrystal:['Dancing Giant Turtle Crystal Shell','crystal','#80e0c0','danceturtle']},extra:['lenses','A Set of Convex and Concave Lenses','crystal','#e0f0ff',null]},
 hang:{d:'Shepherd: they graze on souls, and the souls keep working for them.',
  sk:{graze:{n:'Graze',sp:9,tg:'foe',tag:'Take a Soul',d:'A foe below 30% HP is swallowed whole. You keep one of its moves until you graze again',custom:'graze',vfx:'graze'},
   soulguide:{n:'Soul Guidance',sp:10,tg:'party',tag:'Revive',d:'Lead a lost soul back: a fallen ally stands at 30%. If no one has fallen, party +12 Mind',custom:'soulguide',vfx:'soulguide'}},
  acts:[['Graze 3 souls','skill:graze',3],['Guide 2 souls back','skill:soulguide',2],['Use a grazed soul 4 times','skill:grazed',4]],
  main:{scarecrow:['Crystallized Bloody Scarecrow','crystal','#a02030','scarecrow'],keeperbrain:['Herd Keeper Brain','organ','#c09080','herdkeeper']},extra:['oldwhip','A Whip That Has Flogged a Hundred','plant','#5a3a2a',null]},
 emp:{d:'Mentor of Disorder: they break the rules of a place and teach others to do it too.',
  sk:{disorder:{n:'Sow Disorder',sp:9,tg:'foes',tag:'Chaos · 3 Rounds',d:'For 3 rounds a new rule each round: foes turn on each other, damage doubles up, minds drain, or Spirit costs vanish',custom:'disorder',vfx:'disorder'},
   tilt:{n:'Tilt the Scale',sp:6,tg:'party',tag:'Bend the Rule',d:'Push the chaos your way: the rule changes to one that favours you, +1 round',custom:'tilt',vfx:'tilt'}},
  acts:[['Sow disorder 4 times','skill:disorder',4],['Tilt the scale 3 times','skill:tilt',3],['Win 5 fights','win',5]],
  main:{fairyspark:['Fairy Spark','orb','#e0ff80','fairyspark'],childhead:['Child of the Forest Head','organ','#2a3a1a','forestchild']},extra:['traitorear','A Serial Traitor\'s Ear','organ','#c09080','smugglerf']}};
// stat caps (×1.4 the Seq 6 peak), skills, recipes, characteristics, acting
for(const [p,o] of Object.entries(S5)){const P=PATHS[p];if(!P)continue;P.d[4]=o.d;P.caps[4]={};for(const s in STATS)P.caps[4][s]=Math.round((P.caps[3]||P.caps[2])[s]*1.4);
 P.sk[4]=Object.keys(o.sk);Object.assign(SKILLS,o.sk);
 const main={};for(const [id,[n,ic,col]] of Object.entries(o.main)){MATS[id]=NM7(n,ic,col,'');main[id]=n;}
 const [xid,xn,xic,xcol]=o.extra;MATS[xid]=NM7(xn,xic,xcol,'');RECIPE[p+5]={main,extra:xid};
 MATS['c_'+p+5]={n:`${P.seq[4]} Characteristic`,ic:['orb',P.eye],d:`Left behind by a Sequence 5 ${P.n} Beyonder. Replaces the main ingredients of the ${P.seq[4]} potion.`,char:1,sell:3200};
 ACTS[p][4]=o.acts.map(a=>AE(...a));}
// dynamic skills: a stolen move, a grazed soul, and a potion to drink mid-fight
Object.assign(SKILLS,{
 stolenmv:{n:'Stolen Power',sp:5,tg:'foe',tag:'Stolen',d:'Use the move you took',custom:'usestolen',vfx:'stolenuse'},
 grazed:{n:'Grazed Soul',sp:6,tg:'foe',tag:'Soul Power',d:'A grazed soul fights for you',custom:'usegrazed',vfx:'grazeduse'},
 use_potion:{n:'Drink a Potion',sp:0,tg:'self',tag:'Item · Advance',d:'Drink a potion you brewed, here and now',custom:'drinkpot'}});
// ---- the ritual conditions (checked the moment you drink) ----
const inFight=()=>!!(typeof MODE!=='undefined'&&MODE==='battle'&&B&&!B.over);
function ritCtx(m){const b=inFight(),P=b?B.P[m.id]:null;const foes=b?aliveE().map(k=>B.E[k]):[];
 return {m,b,P:b&&P?P:null,foes,alone:b&&P?aliveP().filter(x=>x!==m.id).length===0:false,loc:b?B.loc:null};}
function togetherMax(m){const t=(G.tog||{})[m.id]||{};return Math.max(0,...Object.values(t));}
const RIT={
 fool:[['In a fight against a singing sea creature (a Siren), or with an Ocean Songster singing beside you',c=>c.b&&(c.foes.some(e=>/siren/.test(e.id))||G.party.some(x=>x.id!==c.m.id&&x.path==='tyrant'&&x.seq<=5&&B.P[x.id]&&B.P[x.id].hp>0))]],
 red:[['In a fight against a foe of a higher Sequence than you',c=>c.b&&c.foes.some(e=>e.seq<c.m.seq)],['That foe is below 25% HP, and knows it lost',c=>c.b&&c.foes.some(e=>e.seq<c.m.seq&&e.hp<e.max*.25)]],
 vis:[['Carry a Harpy Tail Feather (a contract with a harpy)',c=>hasMat('harpyfeather')],['Intense feeling: your Mind is below half, in a fight',c=>c.b&&c.P&&c.P.mind<c.P.mmax*.5]],
 tyrant:[['In a fight against an Obninsk (drink it in the belly of the beast)',c=>c.b&&c.foes.some(e=>e.id==='obninsk')]],
 dark:[['In a fight against a spirit',c=>c.b&&c.foes.some(e=>SPIRITY(e.id))],['Alone: no living allies',c=>c.alone]],
 door:[['Coordinates set: you have won fights in 4 different regions',c=>Object.keys(G.wr||{}).filter(k=>G.wr[k]>0).length>=4],['Carry a Spirit-Blood Star Chart',c=>hasMat('starchart')]],
 error:[['In a fight where 2 or more foes are asleep or dazed: you are in their dreams',c=>c.b&&c.foes.filter(e=>e.fx.panic).length>=2]],
 sun:[['In the Glacier Caves of Amantha: never-melting ice',c=>c.b&&c.loc&&c.loc.id==='aglacier'],['During a Blizzard',c=>c.b&&weather==='blizzard']],
 dem:[['You are Burning or Bleeding, in a fight',c=>c.b&&c.P&&c.P.fx.bleed>0],['At or below half HP, and still sane (Mind above half)',c=>c.b&&c.P&&c.P.hp<=c.P.max*.5&&c.P.mind>c.P.mmax*.5]],
 hermit:[['Carry a Complete Star Map',c=>hasMat('starmap')],['Under a clear night sky in Amantha, in a fight',c=>c.b&&G.region==='amantha'&&weather==='clear']],
 para:[['Under a Crimson Moon, in a fight',c=>c.b&&weather==='crimson']],
 hang:[['Your soul is half out: Mind at or below 20%, in a fight',c=>c.b&&c.P&&c.P.mind<=c.P.mmax*.2]],
 emp:[['Backlund\'s underground is yours: 25 wins in Backlund',c=>(G.wr.backlund||0)>=25],['Drink it in Backlund',c=>G.region==='backlund']]};
function ritOf(f){const p=f.replace(/\d/g,''),s=+f.slice(-1);return s<=5?(s===5?RIT[p]||[]:[]):[];}
function ritState(f,m){const c=ritCtx(m);return ritOf(f).map(([d,fn])=>{let ok=false;try{ok=!!fn(c);}catch(e){}return {d,ok};});}
const ritOK=(f,m)=>ritState(f,m).every(x=>x.ok);
const ritHTML=(f,m)=>{const R=ritState(f,m);if(!R.length)return '';return `<div class="small" style="color:#e8e2d4;margin-top:6px">Ritual</div>${R.map(r=>`<div class="small" style="color:${r.ok?'#8ff0a0':'#e8a49a'}">${r.ok?'✓':'✗'} ${r.d}</div>`).join('')}`;};
// ---- potions are items now: brew at the apothecary, drink from the Inventory or in a fight ----
const potName=f=>`${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} Potion`;
const nextSeqOf=m=>!m.path?9:m.seq>5?m.seq-1:null;
const potFor=(f,m)=>{const p=f.replace(/\d/g,''),s=+f.slice(-1);return !m.merc&&(m.path?m.path===p&&m.seq-1===s:s===9);};
function brewPot(f){const r=RECIPE[f],ch='c_'+f;if(!r)return;const mainOK=Object.keys(r.main).every(x=>hasMat(x));if(!(mainOK||hasMat(ch))||!hasMat('water')||!hasMat(r.extra))return;
 if(mainOK)Object.keys(r.main).forEach(x=>G.mats[x]--);else G.mats[ch]--;G.mats.water--;G.mats[r.extra]--;G.pots=G.pots||[];G.pots.push({f,t:Date.now()});save();
 toast(`You brew the <b>${potName(f)}</b>. It's in your Inventory, under Potions.`);page();}
function grantRecipe(f){const r=RECIPE[f];for(const x of Object.keys(r.main))addMat(x);addMat('water');addMat(r.extra);}
let NOPAGE=0;
function quietDrink(f){const pg=page;NOPAGE=1;page=function(){};try{drink(f);}finally{page=pg;NOPAGE=0;}}
function scar(m,n=5){G.scar=G.scar||{};G.scar[m.id]=Math.max(G.scar[m.id]||0,n);}
function drinkPot(i,mid){const m=G.party.find(x=>x.id===(mid||PM));const pot=(G.pots||[])[i];if(!m||!pot||!potFor(pot.f,m))return;
 const f=pot.f,s=+f.slice(-1),rit=ritOf(f),ok=ritOK(f,m),b=inFight();G.pots.splice(i,1);PM=m.id;const was=m.seq;
 if(rit.length&&!ok&&Math.random()<.65){// losing control
  if(b){grantRecipe(f);const keep=m.dig;m.dig=100;quietDrink(f);if(m.seq===was)m.dig=keep;else m.dig=0;scar(m,6);const P=B.P[m.id];
   if(P){refreshP(m);P.hp=Math.max(1,Math.round(P.hp-P.max*.4));P.mind=Math.max(1,Math.round(P.mmax*.25));P.fx.panic=2;P.fx.scarred=1;const u=U[m.id];fxAura(u,'#ff2040',1600);shakeT=16;flash=.4;flashCol='120,0,40';
    num(m.id,'Losing Control!','#ff3060');banner(`${m.name} is losing control!`,'#ff3060');}
   save();return 'lost';}
  mirrorFight(m,f);return 'mirror';}
 grantRecipe(f);if(b)quietDrink(f);else drink(f);
 if(m.seq!==was&&rit.length&&ok){m.dig=Math.max(m.dig,15);setTimeout(()=>toast(`The ritual holds. ${m.name} starts the ${seqName(m)} already 15% digested.`),700);}
 if(b)refreshP(m);save();if(!b&&!NOPAGE)page();return m.seq!==was?'ok':'fail';}
function refreshP(m){const P=B&&B.P[m.id];if(!P)return;const d=derived(m);const dh=d.hp-P.max,dm=d.mind-P.mmax,ds=d.sp-P.msp;
 Object.assign(P,{...d,hp:Math.max(1,P.hp+Math.max(0,dh)),max:d.hp,mind:Math.max(1,P.mind+Math.max(0,dm)),mmax:d.mind,msp:d.sp,sp:Math.min(d.sp,P.sp+Math.max(0,ds)),seq:seqOf(m)});
 if(m.seq<=5){const u=U[m.id];if(u){fxAura(u,'#ffe0a0',1400);const b=bodyOf(u);for(let i=0;i<24;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*50,y:b.y+30,vx:(Math.random()-.5)*2,vy:-2-Math.random()*3,life:40,col:i%2?'#ffffff':PATHS[m.path].eye});}}}
// mirror fight: your corrupted self
function mirrorFight(m,f){const d=derived(m),R=REGIONS[G.region],ef=pw(5)*(R.pow||1);
 MOBS.mirror5=MB(`${m.name.split(' ')[0]}, Losing Control`,5,Math.round(d.hp*1.15/ef),Math.round(d.mind*1.1/ef),Math.max(4,Math.round(d.hp*.1/ef*10)/10),Math.round(d.spd*.9+4),['strike','curse','smash','wave','pounce'],
  {...P_('#1a0a10','#a01020'),...(m.look||{}),coat:'#1a0a10',trim:PATHS[f.replace(/\d/g,'')].eye,eye:'#ff2040'},{boss:1,gold:0,drop:[],nolist:1,mirror:1});
 G.mirror={id:m.id,f};save();toast(`<b style="color:#ff3060">The potion fights back.</b> ${m.name} is losing control. Bring them back, or lose them to it.`);
 setTimeout(()=>startFight({id:'mirror',n:'Losing Control',d:'',boss:['mirror5'],scene:'chapel',dz:5,mirror:1}),600);}
const _victory53=victory;victory=function(){const mir=B&&B.loc&&B.loc.mirror&&G.mirror;
 // fights shared with companions (Guardian ritual), Amantha and Blizzard acting
 if(B&&!mir){G.tog=G.tog||{};const ids=Object.values(B.P).map(p=>p.m.id);for(const a of ids){G.tog[a]=G.tog[a]||{};for(const c of ids)if(c!==a)G.tog[a][c]=(G.tog[a][c]||0)+1;}
  for(const p of Object.values(B.P)){if(p.m.merc)continue;if(G.region==='amantha')actEv(p.m,'amantha');if(weather==='blizzard')actEv(p.m,'blizzard');}}
 tickScars();const r=_victory53();
 if(mir){const m=G.party.find(x=>x.id===G.mirror.id),f=G.mirror.f;G.mirror=null;if(m){PM=m.id;grantRecipe(f);m.dig=100;quietDrink(f);m.dig=3;scar(m,6);save();
   setTimeout(()=>toast(`${m.name} comes back. They are a <b>${seqName(m)}</b> now, but the potion left a mark: Scarred for 6 fights, and barely digested.`),900);}}
 return r;};
const _defeat53=defeat;defeat=function(){const mir=B&&B.loc&&B.loc.mirror&&G.mirror;tickScars();const r=_defeat53();
 if(mir){const m=G.party.find(x=>x.id===G.mirror.id);G.mirror=null;if(m){m.dig=Math.floor(m.dig/2);scar(m,8);save();setTimeout(()=>toast(`${m.name} pulls back from the edge, but the potion is gone. Digestion halved, Scarred for 8 fights.`),900);}}
 return r;};
function tickScars(){if(G&&G.seen)delete G.seen.mirror5;if(!G.scar||!B)return;for(const p of Object.values(B.P)){const id=p.m.id;if(G.scar[id]>0&&--G.scar[id]<=0)delete G.scar[id];}}
const _derived53=derived;derived=function(m){const d=_derived53(m);if(G&&G.scar&&G.scar[m.id]>0){d.hp=Math.max(1,Math.round(d.hp*.85));d.mind=Math.max(1,Math.round(d.mind*.85));}return d;};
const _startFight53=startFight;startFight=function(l){const r=_startFight53(l);if(B&&G.scar)for(const [k,p] of Object.entries(B.P))if(G.scar[k]>0)p.fx.scarred=1;return r;};
const _statBlock53=statBlock;statBlock=m=>_statBlock53(m)+(G.scar&&G.scar[m.id]>0?`<div class="small" style="color:#e8707a;margin-top:4px">✗ Scarred: −15% HP and Mind for ${G.scar[m.id]} more fights</div>`:'');
// ---- the Potions page: brew, then drink ----
pPotion=function(){if(!knowsPot()){TAB='party';return pParty();}
 const m=G.party.find(x=>x.id===PM&&!x.merc)||me();PM=m.id;const target=nextSeqOf(m);
 const opts=target===null?[]:m.path?[m.path]:PK.filter(k=>G.kp&&G.kp[k]);
 const chance=!m.path?100:m.dig>=100?100:Math.round(30+m.dig*.6);
 const mine=(G.pots||[]).map((p,i)=>[p,i]);
 const potTile=([p,i])=>{const ok=potFor(p.f,m),R=ritOf(p.f),rok=ritOK(p.f,m);
  return `<div class="box"><b style="color:#c9a24a">${IMG('vial',palOf(PATHS[p.f.replace(/\d/g,'')].eye),18)} ${potName(p.f)}</b><div class="small">${PATHS[p.f.replace(/\d/g,'')].n} Pathway · Sequence ${+p.f.slice(-1)}</div><div style="margin-top:3px">${typeof roleTag==='function'?roleTag(p.f.replace(/\d/g,'')):''}</div>${ritHTML(p.f,m)}
  ${R.length&&!rok?'<p class="small" style="color:#e8707a;margin-top:4px">Without the ritual, it will most likely try to take them over.</p>':''}
  ${ok?`<button style="margin-top:8px" class="${!R.length||rok?'gold':''}" onclick="drinkPot(${i})">${R.length&&!rok?'Drink without the ritual':'Drink'}</button>`:`<p class="small" style="margin-top:6px">${m.name.split(' ')[0]} can't drink this one.</p>`}</div>`;};
 return `<h2>Potions</h2><p class="small">Brew a potion from its main ingredients (or a matching Beyonder Characteristic), Purified Water and one monster drop. It goes into your Inventory. Drink it any time, or in a fight from the item list. From Sequence 5 on, a potion needs its ritual. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:10px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="PM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <p>${m.name}: ${seqLabel(m)}${m.path?` · ${Math.floor(m.dig)}% digested`:''}</p>
 ${target===null?'<p class="small">Sequence 4 potions are not in the game yet.</p>':`<p class="small">${m.path?`Success chance: <span style="color:${chance>=100?'#8ff0a0':'#e8a49a'}">${chance}%</span>. Digest fully for a guaranteed advance. Failing wastes the potion and half your digestion.`:'Choosing a pathway is permanent. The first potion always works, but your stat caps only rise a little until you digest it.'}</p>`}
 ${mine.length?`<h3>Brewed</h3><div class="grid3">${mine.map(potTile).join('')}</div>`:''}
 <h3>Brew</h3><div class="grid3" style="margin-top:12px">${opts.map(k=>{const p=PATHS[k],f=k+target,r=RECIPE[f];if(!r)return '';const known=G.formulas[f],ch='c_'+f;
  const mainOK=Object.keys(r.main).every(x=>hasMat(x))||hasMat(ch);const ok=mainOK&&hasMat('water')&&hasMat(r.extra);
  const line=(x,txt)=>`<div class="small" style="color:${hasMat(x)?'#8ff0a0':'#e8a49a'}">${matIcon(x,14)} ${hasMat(x)?'✓':'✗'} ${txt}</div>${hasMat(x)?'':`<div class="small" style="color:#8d8697;margin:0 0 4px 22px;font-size:12px">${matWhere(x)}</div>`}`;
  return `<div class="box"><b style="color:#c9a24a">${p.seq[seqIdx(target)]}</b><div class="small">${p.n} Pathway · Sequence ${target}</div><div style="margin-top:3px">${typeof roleTag==='function'?roleTag(k):''}</div><p class="small" style="margin:6px 0">${p.d[seqIdx(target)]||''}</p>
  <p class="small">Peak: ${Object.entries(p.caps[seqIdx(target)]).map(([s,v])=>`${IC(s,12)}${v}`).join(' ')}</p>
  ${known?`<div class="small" style="color:#e8e2d4;margin-top:6px">Main</div>${Object.entries(r.main).map(([x,t])=>line(x,t)).join('')}<div class="small">or ${matIcon(ch,14)} ${hasMat(ch)?'✓':'✗'} ${MATS[ch].n}</div>
  <div class="small" style="color:#e8e2d4;margin-top:6px">Also</div>${line('water','Purified Water')}${line(r.extra,MATS[r.extra].n)}${ritHTML(f,m)}
  <button style="margin-top:10px" ${ok?'':'disabled'} class="${ok?'gold':''}" onclick="brewPot('${f}')">Brew</button> <button style="margin-top:10px" ${G.track===f?'class="gold"':''} onclick="trackF('${f}')">${G.track===f?'Tracked':'Track'}</button>`:'<p class="small" style="color:#e8a49a">Formula unknown. Contacts and gatherings sell formulas.</p>'}</div>`;}).join('')}</div>`;};
// Inventory: a Potions tab
const _pEquip53=pEquip;pEquip=function(){if(INV==='pots'){const T=(id,n)=>`<span class="opt ${INV===id?'on':''}" onclick="INV='${id}';page()">${n}</span>`;const pots=G.pots||[];
  return `<h2>Inventory</h2><div style="margin:10px 0">${T('gear','Gear')}${T('mats','Materials')}${T('pots','Potions')}</div><div class="box"><b>Potions</b> <span class="small">· brewed at the Potions page. They don't stack.</span>
  <div class="grid3" style="margin-top:8px">${pots.length?pots.map((p,i)=>{const who=G.party.filter(x=>potFor(p.f,x));return `<div class="box"><b style="color:#c9a24a">${IMG('vial',palOf(PATHS[p.f.replace(/\d/g,'')].eye),18)} ${potName(p.f)}</b><div class="small">Sequence ${+p.f.slice(-1)}</div>
   ${who.map(x=>`${ritHTML(p.f,x)}<button style="margin-top:6px" onclick="PM='${x.id}';drinkPot(${i},'${x.id}')">${x.name.split(' ')[0]} drinks${ritOf(p.f).length&&!ritOK(p.f,x)?' (no ritual)':''}</button>`).join('')||'<p class="small">No one in your party can drink it yet.</p>'}
   <button style="margin-top:6px" onclick="sellPot(${i})">Sell · ${cash(potPrice(p.f))}</button></div>`;}).join(''):'<p class="small">No potions. Brew one on the Potions page.</p>'}</div></div>`;}
 return _pEquip53().replace(/(<span class="opt[^"]*" onclick="INV='mats';page\(\)">Materials<\/span>)/,`$1<span class="opt" onclick="INV='pots';page()">Potions${(G.pots||[]).length?' ('+G.pots.length+')':''}</span>`);};
const potPrice=f=>{const s=+f.slice(-1);return {9:40,8:90,7:200,6:480,5:1400}[s]||40;};
function sellPot(i){const p=(G.pots||[])[i];if(!p)return;G.pots.splice(i,1);G.money+=potPrice(p.f);save();toast(`Sold the ${potName(p.f)}.`);page();}
// potions can be stolen on a defeat, like other carried things
const _defeat53b=defeat;defeat=function(){const r=_defeat53b();if(G.pots&&G.pots.length&&Math.random()<.35){const p=G.pots.splice(Math.floor(Math.random()*G.pots.length),1)[0];save();setTimeout(()=>toast(`While you were down, someone took your ${potName(p.f)}.`),1600);}return r;};
// ---- in a fight: the potion shows up as an item, and glows when its ritual is met ----
const _skillsOf53=skillsOf;skillsOf=function(m){const s=_skillsOf53(m);if(!inFight()||!B.P[m.id]||m.merc)return s;const extra=[];
 if(B.P[m.id].stolen)extra.push('stolenmv');if(G.graze&&G.graze[m.id])extra.push('grazed');if((G.pots||[]).some(p=>potFor(p.f,m)))extra.push('use_potion');
 if(!extra.length)return s;const i=s.indexOf('flee');if(i>=0)s.splice(i,0,...extra);else s.push(...extra);return s;};
const _actorSkills53=actorSkills;actorSkills=function(){const list=_actorSkills53();const P=B.P[B.actor],m=P&&P.m;if(!m)return list;
 return list.map(a=>{if(a.id==='use_potion'){const i=(G.pots||[]).findIndex(p=>potFor(p.f,m));if(i<0)return a;const f=G.pots[i].f,R=ritState(f,m),ok=R.every(r=>r.ok);
   return {...a,n:potName(f),d:R.length?R.map(r=>`${r.ok?'✓':'✗'} ${r.d}`).join(' · '):'No ritual needed',tag:R.length?(ok?'Ritual ready':'Ritual not met'):'Item · Advance',art:ok&&R.length?1:a.art};}
  if(a.id==='stolenmv'&&P.stolen){const M=MOVES[P.stolen.mv]||MOVES.strike;return {...a,n:'Stolen: '+M.n,tag:`${M.el==='mind'?'Mind':'Physical'}${M.all?' · All':''}`,tg:M.all?'foes':'foe',d:`The ${P.stolen.from}'s own move, in your hands`};}
  if(a.id==='grazed'&&G.graze[m.id]){const g=G.graze[m.id],M=MOVES[g.mv]||MOVES.strike;return {...a,n:'Soul: '+M.n,tag:`${M.el==='mind'?'Mind':'Physical'}${M.all?' · All':''} · Grazed`,tg:M.all?'foes':'foe',d:`The soul of a ${g.from} works for you`};}
  return a;});};
// ---- the Seq 5 mechanics ----
const dz5=(k)=>B&&B.E[k]&&B.E[k].hp>0&&!B.E[k].gone;
const _calc53=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc53(base,el,kind,tg,src,scale);if(!B)return r;const T=ST(tg),S=src&&ST(src),sub=[];
 if(src&&B.P[src]&&T&&T.fx.weakpt){r.v*=1+.08*T.fx.weakpt;sub.push(`+${T.fx.weakpt*8}% weak point`);}
 if(src&&B.P[src]&&aliveP().some(x=>B.P[x].fx.songwar)){r.v*=1.2;sub.push('+20% war song');}
 if(B.P[tg]&&T.fx.songcalm){r.v*=.85;sub.push('−15% calm song');}
 if(B.rule==='double'){r.v*=1.4;sub.push('×1.4 disorder');}
 if(src&&B.P[src]&&CURSK==='boltarrow'&&S.fx.songstorm){r.v*=1.5;sub.push('×1.5 storm');}
 if(src&&B.P[src]&&CURSK==='holylight'&&isFoe(tg)&&SPIRITY(B.E[tg].id)){r.v*=2;sub.push('×2 undead');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
const _perform53=perform;perform=async function(a,tg){if(a&&B&&B.rule==='free'&&a.sp)a={...a,sp:0};return _perform53(a,tg);};
// marionettes take half the blows meant for their master; foresight counters; spirits come back from the dead
const _applyHit53=applyHit;applyHit=function(k,v){if(!B||!v)return _applyHit53(k,v);const S=ST(k);
 if(S&&B.P[k]&&CURMV&&B.E[CURMV.k]&&!v.dot&&(v.h||v.m)&&S.fx.foresight&&Math.random()<.5){const ek=CURMV.k,back=Math.max(1,Math.round((v.h||v.m)*.6));num(k,'Foreseen','#e0d0ff');
  const a=hd(U[k]),b=hd(U[ek]);fx2({k:'beam',x0:a.x,y0:a.y,x1:b.x,y1:b.y,col:'#e0d0ff',life:12});setTimeout(()=>{if(B&&!B.over&&dz5(ek))_applyHit53(ek,{h:back,el:'spirit',sub:'counter'});},250);return;}
 if(S&&B.P[k]&&v.h&&!v.dot){const pk=aliveE().find(x=>B.E[x].fx.frenzy&&B.E[x].puppetOf===k);if(pk){const half=Math.round(v.h/2);v={...v,h:v.h-half};num(pk,'Marionette','#c9a24a');
  const a=hd(U[k]),b=hd(U[pk]);fx2({k:'ribbon',x0:a.x,y0:a.y,x1:b.x,y1:b.y,col:'#e8d8a0',life:24});setTimeout(()=>{if(B&&!B.over&&dz5(pk))_applyHit53(pk,{h:half,el:'phys',sub:'for its master'});},200);}}
 const was=S&&S.hp>0;const r=_applyHit53(k,v);
 if(was&&isFoe(k)&&S.hp<=0){for(const q of aliveP()){const Q=B.P[q];if(Q.m.path==='dark'&&Q.m.seq<=5){Q.fx.spirits=Math.min(6,(Q.fx.spirits||0)+1);num(q,'+1 spirit',STATUS.spirits.c);}}}
 return r;};
// end of each round: songs, holy ground, plague, disorder
const RULES={frenzy:['Turncoat Hour','Every foe may turn on its own side.'],double:['Bloody Accounts','All damage ×1.4, theirs and yours.'],drain:['Bankrupt Minds','Foes lose 10% Mind, your party gains it.'],free:['Free of Charge','Abilities cost no Spirit.']};
function setRule(r,fav){B.rule=r;const [n,d]=RULES[r];banner(`Disorder: ${n}`,'#8ab0a0');setTimeout(()=>{if(B)toast(`<b>${n}</b>: ${d}`);},300);}
const _v9Round53=v9Round;v9Round=function(){_v9Round53();if(!B||B.over)return;for(const p of Object.values(B.P))if(p.fx.foresight&&--p.fx.foresight<=0)delete p.fx.foresight;const P=aliveP().map(k=>[k,B.P[k]]),E=aliveE().map(k=>[k,B.E[k]]);
 if(P.some(([k,p])=>p.fx.songcalm))for(const [k,p] of P){p.mind=Math.min(p.mmax,p.mind+6);}
 if(P.some(([k,p])=>p.fx.songstorm)&&E.length){const [ek,e]=rand(E),src=P.find(([k,p])=>p.fx.songstorm);const b=bodyOf(U[ek]);fx2({k:'beam',x0:b.x+(Math.random()-.5)*30,y0:0,x1:b.x,y1:b.y,col:'#e0f0ff',life:10});flash=.25;flashCol='200,220,255';
  setTimeout(()=>{if(B&&!B.over&&dz5(ek))applyHit(ek,{h:calc(9,'spirit','',ek,src[0]).v,el:'spirit',sub:'storm song',dot:1});},150);}
 const holy=P.find(([k,p])=>p.fx.holyground>0);
 if(holy){for(const [k,p] of P){const g=Math.round(p.max*.06);p.hp=Math.min(p.max,p.hp+g);num(k,'+'+g,EL.heal,'holy ground');}
  for(const [ek,e] of E){const und=SPIRITY(e.id),v=Math.max(1,Math.round(e.max*(und?.1:.03)));const b=bodyOf(U[ek]);for(let i=0;i<8;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:U[ek].y-4,vx:0,vy:-2-Math.random()*2,life:26,col:i%2?'#fff0b0':'#ffd060'});applyHit(ek,{h:v,el:'spirit',sub:und?'holy ground ×undead':'holy ground',dot:1});}
  for(const [k,p] of P)if(p.fx.holyground&&--p.fx.holyground<=0)delete p.fx.holyground;}
 for(const [ek,e] of E){if(!(e.fx.plague>0)||e.hp<=0)continue;const v=Math.max(1,Math.round(e.max*.03*e.fx.plague));applyHit(ek,{h:v,el:'phys',sub:`plague ×${e.fx.plague}`,dot:1});const b=bodyOf(U[ek]);
  for(let i=0;i<5;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:b.y,vx:(Math.random()-.5)*1.5,vy:-.6,life:30,col:i%2?'#80c040':'#405a20'});
  const others=E.filter(([k2,e2])=>k2!==ek&&e2.hp>0);if(others.length&&Math.random()<.5){const [k2,e2]=rand(others);e2.fx.plague=Math.min(8,(e2.fx.plague||0)+1);const a=bodyOf(U[ek]),c=bodyOf(U[k2]);fx2({k:'orb',x0:a.x,y0:a.y,x1:c.x,y1:c.y,arc:30,r:1,at:.7,pal:['#c0ff80','#80c040','#304a10'],life:22});setTimeout(()=>num(k2,'Plague spreads',STATUS.plague.c),300);}}
 if(B.rule){const dis=P.find(([k,p])=>p.fx.disorder>0);
  if(B.rule==='frenzy')for(const [ek,e] of E)if(aliveE().length>1&&Math.random()<.35){e.fx.frenzy=Math.max(e.fx.frenzy||0,1);num(ek,'Turns','#ff4060');}
  if(B.rule==='drain')for(const [ek,e] of E){const v=Math.round(e.mmax*.1);e.mind=Math.max(0,e.mind-v);num(ek,'-'+v,EL.mind,'drained');for(const [k,p] of P)p.mind=Math.min(p.mmax,p.mind+Math.round(v/P.length));}
  if(dis){if(--dis[1].fx.disorder<=0){delete dis[1].fx.disorder;B.rule=null;toast('The disorder settles. Rules are rules again.');}else setRule(rand(Object.keys(RULES)));}else B.rule=null;}};
// ---- the moves ----
const _custom53=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k],E=B.E[tg];
 const fx=async(kind,t2)=>{const v=playVfx(kind,src,t2?U[t2]:dst,a,t2?[t2]:tgs);return v;};
 if(a.custom==='marionette'){const v=await fx('marionette');await wait(v.impact?v.impact[0]:700);if(!dz5(tg))return 'done';
  if(E.boss){num(tg,'Its threads are too thick','#9a96a4');applyHit(tg,{m:calc(14,'mind','',tg,k).v,sub:'threads'});}
  else if(E.hp<E.max*.5||Math.random()<.3){E.fx.frenzy=3;E.puppetOf=k;num(tg,'Marionette',STATUS.frenzy.c);}else{num(tg,'Resisted','#9a96a4');applyHit(tg,{m:calc(10,'mind','',tg,k).v,sub:'threads'});}
  await wait(Math.max(200,v.ms-(v.impact?v.impact[0]:700)));return 'done';}
 if(a.custom==='reap'){const v=await fx('reap');await wait(v.impact[0]);if(!dz5(tg))return 'done';
  if(E.hp<E.max*.25&&!E.boss){applyHit(tg,{h:E.hp,el:'phys',sub:'reaped'});num(tg,'Reaped','#ff6040');}
  else{const c=calc(18,'phys','blade',tg,k,'phy');const mul=E.boss&&E.hp<E.max*.25?3:1;applyHit(tg,{h:c.v*mul,el:'phys',sub:mul>1?'×3 reaping':c.sub});if(dz5(tg)){E.fx.weakpt=Math.min(5,(E.fx.weakpt||0)+1);num(tg,'Weak Point',STATUS.weakpt.c);}}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='weakinv'){const v=await fx('weakinv');await wait(v.ms);if(!dz5(tg))return 'done';E.fx.weakpt=Math.min(5,(E.fx.weakpt||0)+3);E.fx.revealed=Math.max(E.fx.revealed||0,2);num(tg,`Weak Point ×${E.fx.weakpt}`,STATUS.weakpt.c);return 'done';}
 if(a.custom==='dreamwalk'){const v=await fx('dreamwalk');await wait(500);let mine=Math.round(p.mind*.4+p.spiM*20),theirs=E.mind;banner('The dream','#a080e0');
  for(let i=0;i<3&&dz5(tg);i++){const hit=calc(14,'mind','',tg,k).v,back=Math.round(E.atk*.8);theirs-=hit;mine-=back;
   applyHit(tg,{m:hit,sub:'dream'});await wait(380);p.mind=Math.max(1,p.mind-back);num(k,'-'+back,EL.mind,'dream');await wait(380);if(theirs<=0)break;}
  if(dz5(tg)&&(E.mind<=0||theirs<=0||E.mind<E.mmax*.25)){E.fx.panic=Math.max(E.fx.panic||0,2);E.fx.exposed=Math.max(E.fx.exposed||0,3);applyHit(tg,{h:Math.round(E.max*(E.boss?.08:.2)),el:'phys',sub:'woke up wrong'});num(tg,'Lost in the dream','#c0a0ff');}
  else if(dz5(tg))num(tg,'Wakes up','#9a96a4');await wait(400);return 'done';}
 if(a.custom==='cleanse'){for(const t of tgs){const S=ST(t);if(!S)continue;for(const s of ['panic','blind','weak','unlucky','frenzy','exposed'])delete S.fx[s];}return null;}
 if(a.custom==='oceansong'){const order=['songwar','songcalm','songstorm'];const cur=order.findIndex(s=>aliveP().some(x=>B.P[x].fx[s]));const nx=order[(cur+1)%3];
  for(const x of Object.keys(B.P)){for(const s of order)delete B.P[x].fx[s];B.P[x].fx[nx]=1;}const v=await fx('oceansong');num(k,STATUS[nx].n,STATUS[nx].c);await wait(v.ms);return 'done';}
 if(a.custom==='bindspirit'){const v=await fx('bindspirit');await wait(v.impact[0]);if(dz5(tg))applyHit(tg,{m:calc(11,'mind','',tg,k).v,sub:'spirit torn loose'});p.fx.spirits=Math.min(6,(p.fx.spirits||0)+2);num(k,`Spirits ×${p.fx.spirits}`,STATUS.spirits.c);await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='releasespirits'){const n=p.fx.spirits||0;delete p.fx.spirits;const v=await fx('releasespirits');const list=aliveE();if(!n){await wait(500);if(list[0])applyHit(rand(list),{m:calc(6,'mind','',list[0],k).v,sub:'no spirits'});return 'done';}
  for(let i=0;i<n;i++){await wait(150);const al=aliveE();if(!al.length)break;const t=rand(al);const b=bodyOf(U[t]),s=hd(src);fx2({k:'orb',x0:s.x,y0:s.y-30,x1:b.x,y1:b.y,arc:60,r:2,at:.7,pal:['#ffffff','#a0a8ff','#30306a'],life:18});
   setTimeout(()=>{if(B&&!B.over&&dz5(t))applyHit(t,{h:calc(10,'spirit','',t,k).v,el:'spirit',sub:'spirit'});},260);}await wait(600);return 'done';}
 if(a.custom==='blink'){const v=await fx('blink');await wait(v.impact[0]);if(dz5(tg)){delete E.fx.guard;const c=calc(17,'phys','blade',tg,k,'phy');applyHit(tg,{h:c.v,el:'phys',sub:'from behind '+c.sub});}p.fx.sense=1;num(k,'Afterimage',STATUS.sense.c);await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='travdoor'){const v=await fx('travdoor');await wait(v.ms);if(B.loc&&B.loc.boss){for(const x of aliveP())B.P[x].fx.sense=1;num(k,'Doors for everyone',STATUS.sense.c);return 'done';}
  B.over='fled';G.inFight=0;num(k,'Through the door','#b0e0ff');save();setTimeout(()=>{toast('You step out of the Spirit World somewhere quiet. No rewards, no losses.');page('explore');},900);return 'end';}
 if(a.custom==='stealpower'){const mv=E.q[0]&&MOVES[E.q[0]]&&!MOVES[E.q[0]].self?E.q[0]:E.moves.find(x=>MOVES[x]&&!MOVES[x].self)||'strike';const v=await fx('stealpower');await wait(v.impact[0]);
  if(dz5(tg)){p.stolen={mv,from:E.n};if(E.moves.length>1)E.moves=E.moves.filter(x=>x!==mv);E.q=E.q.map(x=>x===mv?(E.moves[0]||'strike'):x);applyHit(tg,{m:calc(8,'mind','',tg,k).v,sub:'stolen'});num(k,'Stole '+(MOVES[mv]||MOVES.strike).n,'#e0e0a0');}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='usestolen'||a.custom==='usegrazed'){const g=a.custom==='usestolen'?p.stolen:G.graze[p.m.id];if(!g)return 'done';const M=MOVES[g.mv]||MOVES.strike;const list=M.all?aliveE():[tg];
  const v=playVfx(a.custom==='usestolen'?'stolenuse':'grazeduse',src,dst,a,list);await wait(v.impact[0]);
  for(const t of list){if(!dz5(t))continue;const c=calc(13*(M.m||1),M.el==='mind'?'mind':'phys','',t,k,'spi');applyHit(t,M.el==='mind'?{m:c.v,sub:M.n}:{h:c.v,el:'phys',sub:M.n,...(M.mind?{m:Math.round(c.v*.4)}:{})});}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='purehalo'){for(const x of aliveP())B.P[x].fx.holyground=3;const v=await fx('purehalo');num(k,'Holy Ground',STATUS.holyground.c);await wait(v.ms);return 'done';}
 if(a.custom==='spreadplague'){const v=await fx('spreadplague');await wait(v.impact[0]);for(const t of aliveE()){const S=B.E[t];S.fx.plague=Math.min(8,(S.fx.plague||0)+2);applyHit(t,{m:calc(5,'mind','',t,k).v,sub:'fever'});num(t,`Plague ×${S.fx.plague}`,STATUS.plague.c);}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='agony'){const n=E.fx.plague||0;const v=await fx('agony');await wait(v.impact[0]);if(dz5(tg)){delete E.fx.plague;const c=calc(n?7*n:10,'spirit','',tg,k);applyHit(tg,{h:c.v,el:'spirit',m:n?Math.round(4*n*(p.pow||1)):0,sub:n?`agony ×${n}`:'agony'});}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='chartstar'){p.fx.stars=Math.min(3,(p.fx.stars||0)+1);p.fx.ward=(p.fx.ward||0)+Math.round(5*(p.pow||1));const v=await fx('chartstar');num(k,`Stars ×${p.fx.stars}`,STATUS.stars.c);await wait(v.ms);return 'done';}
 if(a.custom==='starpillar'){const n=p.fx.stars||0;delete p.fx.stars;a._stars=n;const v=await fx('starpillar');await wait(v.impact[0]);
  for(const t of aliveE()){const c=calc(7*(1+n),'spirit','',t,k);applyHit(t,{h:c.v,el:'spirit',sub:n?`${n} stars`:'no stars'});if(n>=3&&dz5(t)&&Math.random()<.6){B.E[t].fx.panic=Math.max(B.E[t].fx.panic||0,1);num(t,'Starlight Cage',STATUS.panic.c);}}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='predict'){for(const x of aliveP())B.P[x].fx.foresight=2;for(const t of aliveE())B.E[t].fx.revealed=Math.max(B.E[t].fx.revealed||0,2);const v=await fx('predict');num(k,'Foresight',STATUS.foresight.c);await wait(v.ms);return 'done';}
 if(a.custom==='graze'){const v=await fx('graze');await wait(v.impact[0]);if(!dz5(tg))return 'done';
  if(E.hp<=E.max*.3&&!E.boss){const mv=E.moves.filter(x=>MOVES[x]&&!MOVES[x].self).sort((x,y)=>(MOVES[y].m||1)-(MOVES[x].m||1))[0]||'strike';G.graze=G.graze||{};G.graze[p.m.id]={mv,from:E.n};
   applyHit(tg,{h:E.hp,el:'spirit',sub:'grazed'});num(k,'Soul: '+(MOVES[mv]||MOVES.strike).n,'#c02838');p.hp=Math.min(p.max,p.hp+Math.round(p.max*.15));save();}
  else{applyHit(tg,{m:calc(14,'mind','',tg,k).v,sub:'the soul holds on'});}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='soulguide'){const down=Object.keys(B.P).find(x=>B.P[x].hp<=0);const v=await fx('soulguide',down||k);await wait(v.ms);
  if(down){const D=B.P[down];D.hp=Math.round(D.max*.3);D.mind=Math.max(D.mind,Math.round(D.mmax*.3));delete U[down].down;U[down].dying=0;U[down].gone=0;num(down,'Back on their feet','#8ff0a0');}
  else for(const x of aliveP()){const Q=B.P[x];Q.mind=Math.min(Q.mmax,Q.mind+Math.round(12*(p.pow||1)));num(x,'+Mind',EL.mind);}return 'done';}
 if(a.custom==='disorder'){p.fx.disorder=3;const v=await fx('disorder');setRule(rand(Object.keys(RULES)));await wait(v.ms);return 'done';}
 if(a.custom==='tilt'){const v=await fx('tilt');const d=aliveP().map(x=>B.P[x]).find(q=>q.fx.disorder>0);if(d)d.fx.disorder++;else p.fx.disorder=2;setRule(rand(['frenzy','drain','free']));await wait(v.ms);return 'done';}
 return _custom53(a,k,tg,src,dst,tgs);};
// potion in a fight
const _custom53b=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(a.custom!=='drinkpot')return _custom53b(a,k,tg,src,dst,tgs);const m=B.P[k].m;const i=(G.pots||[]).findIndex(p=>potFor(p.f,m));if(i<0){num(k,'No potion','#9a96a4');return 'done';}
 const f=G.pots[i].f,b=bodyOf(src);fx2({k:'pix',r:'plus',pal:{g:PATHS[f.replace(/\d/g,'')].eye},x:b.x,y:b.y-50,life:30,s:4});anim(src,'mind',80);await wait(500);
 const was=m.seq,r=drinkPot(i,m.id);if(r==='mirror'){B.over='fled';return 'end';}
 if(r==='ok'){num(k,`${seqName(m)}!`,'#ffe0a0');banner(`${m.name} becomes a ${seqName(m)}`,PATHS[m.path].eye);}else if(r==='fail'){num(k,'The potion burns','#e8a49a');}
 await wait(900);return 'done';};
// ---- the pixel VFX for every Seq 5 ability ----
const _playVfx53=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src||!dst)return _playVfx53(kind,src,dst,a,tgs);
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst);
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 switch(kind){
  case 'marionette':{anim(src,'mind',90);fx2({k:'dim',v:.4,life:80});for(let i=0;i<5;i++)at(i*70,()=>fx2({k:'ribbon',x0:hs.x+(i-2)*8,y0:hs.y-60,x1:h.x+(i-2)*10,y1:h.y-20+i*14,col:i%2?'#f0e0b0':'#c9a24a',life:40}));
   at(420,()=>{fx2({k:'shock',x:bd.x,y:dst.y-2,col:'#c9a24a',r0:50,r1:8,life:24,w:3,flat:1});burst(h.x,h.y,10,['#f0e0b0','#c9a24a'],3);});return {ms:1000,impact:[460]};}
  case 'threads':{anim(src,'mind',90);each((u,i)=>{const hh=hd(u);for(let j=0;j<3;j++)at(i*60+j*60,()=>fx2({k:'ribbon',x0:hs.x,y0:hs.y-40,x1:hh.x+(j-1)*12,y1:hh.y+j*20,col:'#f0e0b0',life:34}));at(300+i*60,()=>burst(hh.x,hh.y+20,6,'#f0e0b0',2));});return {ms:950,impact:[340]};}
  case 'reap':{lungeTo(src,dst,40,70);at(260,()=>{for(let i=0;i<9;i++)fx2({k:'line',x:bd.x,y:bd.y,a:-.9+i*.05*dr,len:90,d0:10,life:12,col:i%2?'#ff6040':'#ffffff'});fx2({k:'shock',x:bd.x,y:bd.y,col:'#ff4020',r0:10,r1:80,life:18,w:5});burst(bd.x,bd.y,14,['#ff4020','#2a0a0a','#ffffff'],6);shakeT=10;});return {ms:900,impact:[280]};}
  case 'weakinv':{anim(src,'mind',70);for(let i=0;i<3;i++)at(i*120,()=>fx2({k:'cross',x:bd.x+(i-1)*18,y:bd.y-20+i*20,life:30,col:'#ff9a3c'}));at(200,()=>fx2({k:'shock',x:h.x,y:h.y,col:'#ff9a3c',r0:60,r1:10,life:24,w:2}));return {ms:800};}
  case 'dreamwalk':{anim(src,'mind',110);fx2({k:'dim',v:.65,life:150});for(let i=0;i<8;i++)at(i*60,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,arc:40+i*10,r:1,at:.6,pal:['#ffffff','#c0a0ff','#4a3a7a'],life:28}));
   at(500,()=>{fx2({k:'shock',x:h.x,y:h.y,col:'#c0a0ff',r0:10,r1:140,life:40,w:3});fx2({k:'shock',x:hs.x,y:hs.y,col:'#c0a0ff',r0:10,r1:100,life:40,w:2});});return {ms:900,impact:[500]};}
  case 'placate':{anim(src,'mind',80);each((u,i)=>{const hh=hd(u);at(i*90,()=>{fx2({k:'halo',x:hh.x,y:hh.y-30,col:'#c0d8ff',life:50});for(let j=0;j<5;j++)fx2({k:'ember',x:hh.x+(Math.random()-.5)*30,y:hh.y,vx:0,vy:-1,life:36,col:'#e0e8ff'});});});return {ms:900};}
  case 'oceansong':{anim(src,'mind',100);for(let i=0;i<4;i++)at(i*120,()=>fx2({k:'shock',x:bs.x,y:bs.y-20,col:i%2?'#80d0ff':'#2a8aa0',r0:20,r1:260,life:36,w:3}));
   for(let i=0;i<10;i++)at(i*60,()=>fx2({k:'text',x:bs.x+(Math.random()-.5)*80,y:bs.y-60,t:'♪',col:'#a0e0ff',life:50,vy:-.8,size:14+i%3*4}));return {ms:900};}
  case 'boltarrow':{anim(src,'mind',60);at(220,()=>{fx2({k:'beam',x0:hs.x+dr*20,y0:hs.y,x1:h.x,y1:h.y,col:'#e0f0ff',life:12});fx2({k:'beam',x0:hs.x+dr*20,y0:hs.y+3,x1:h.x,y1:h.y+3,col:'#6ab0ff',life:16});flash=.35;flashCol='200,220,255';});
   at(300,()=>{fx2({k:'shock',x:h.x,y:h.y,col:'#c0e0ff',r0:8,r1:90,life:20,w:4});burst(h.x,h.y,12,['#ffffff','#80c0ff'],7);shakeT=8;});return {ms:850,impact:[310]};}
  case 'bindspirit':{anim(src,'curse',90);fx2({k:'dim',v:.4,life:70});at(200,()=>{fx2({k:'ribbon',x0:h.x,y0:h.y,x1:hs.x,y1:hs.y-20,col:'#a0a8ff',life:30});burst(h.x,h.y,8,['#ffffff','#a0a8ff'],3);});
   for(let i=0;i<2;i++)at(400+i*120,()=>fx2({k:'halo',x:hs.x+(i?20:-20),y:hs.y-50,col:'#a0a8ff',life:40}));return {ms:850,impact:[260]};}
  case 'releasespirits':{anim(src,'curse',100);fx2({k:'dim',v:.5,life:100});fx2({k:'shock',x:bs.x,y:bs.y-30,col:'#a0a8ff',r0:10,r1:120,life:30,w:3});return {ms:700,impact:[200]};}
  case 'blink':{fx2({k:'fade',u:src,life:16});for(let i=0;i<4;i++)at(i*40,()=>fx2({k:'ghostcopy',u:src,x:src.x+(dst.x-src.x)*i/4,y:src.y,life:18}));
   at(200,()=>{fx2({k:'shock',x:bd.x-dr*30,y:bd.y,col:'#b0e0ff',r0:40,r1:6,life:16,w:3});for(let i=0;i<6;i++)fx2({k:'line',x:bd.x,y:bd.y,a:i*1.05,len:50,d0:10,life:12,col:'#e0f4ff'});shakeT=8;});return {ms:750,impact:[240]};}
  case 'travdoor':{anim(src,'mind',90);each((u,i)=>{const b=bodyOf(u);at(i*80,()=>{fx2({k:'shock',x:b.x,y:b.y,col:'#b0e0ff',r0:90,r1:10,life:34,w:4});fx2({k:'halo',x:b.x,y:b.y-40,col:'#e0f4ff',life:40});});});return {ms:900};}
  case 'stealpower':case 'stealintent':{anim(src,'mind',80);at(150,()=>fx2({k:'shock',x:h.x,y:h.y,col:'#e0e0a0',r0:50,r1:6,life:22,w:3}));
   for(let i=0;i<6;i++)at(220+i*50,()=>fx2({k:'orb',x0:h.x,y0:h.y,x1:hs.x,y1:hs.y-10,arc:20+i*6,r:1,at:.7,pal:['#ffffff','#e0e0a0','#6a6a30'],life:22}));return {ms:900,impact:[260]};}
  case 'stolenuse':case 'grazeduse':{const col=kind==='stolenuse'?'#e0e0a0':'#c02838';anim(src,'curse',80);each((u,i)=>{const hh=hd(u);at(200+i*60,()=>{fx2({k:'orb',x0:hs.x,y0:hs.y,x1:hh.x,y1:hh.y,arc:40,r:2,at:.7,pal:['#ffffff',col,'#2a1a1a'],life:20});});
   at(400+i*60,()=>{fx2({k:'shock',x:hh.x,y:hh.y,col,r0:8,r1:70,life:18,w:3});burst(hh.x,hh.y,8,['#ffffff',col],5);});});return {ms:850,impact:[420]};}
  case 'holylight':{anim(src,'mind',100);fx2({k:'dim',v:.5,life:90});at(250,()=>{fx2({k:'flamecol',u:dst,w:30,h:200,life:34,col:'#ffe080'});for(let i=0;i<3;i++)fx2({k:'beam',x0:bd.x+(i-1)*10,y0:0,x1:bd.x+(i-1)*10,y1:dst.y,col:i===1?'#ffffff':'#ffe080',life:26});flash=.5;flashCol='255,240,190';});
   at(330,()=>{fx2({k:'shock',x:bd.x,y:dst.y-2,col:'#ffe080',r0:10,r1:120,life:26,w:6,flat:1});burst(bd.x,bd.y,16,['#ffffff','#ffd060'],6);shakeT=12;});return {ms:1000,impact:[340]};}
  case 'purehalo':{anim(src,'mind',100);for(let i=0;i<3;i++)at(i*150,()=>fx2({k:'shock',x:540,y:500,col:'#ffe090',r0:40,r1:520,life:40,w:4,flat:1}));
   each((u,i)=>{const hh=hd(u);at(200+i*80,()=>fx2({k:'halo',x:hh.x,y:hh.y-34,col:'#ffe090',life:60}));});return {ms:950};}
  case 'spreadplague':{anim(src,'curse',90);fx2({k:'dim',v:.35,life:90});each((u,i)=>{const b=bodyOf(u);at(150+i*80,()=>{fx2({k:'orb',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,arc:50,r:2,at:.7,pal:['#c0ff80','#80c040','#304a10'],life:24});});
   at(360+i*80,()=>{for(let j=0;j<10;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:b.y+(Math.random()-.5)*40,vx:(Math.random()-.5),vy:-.5,life:40,col:j%2?'#80c040':'#3a5a1a'});});});return {ms:950,impact:[380]};}
  case 'agony':{anim(src,'curse',80);at(200,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col:'#80c040',r0:80,r1:6,life:22,w:5});});at(380,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col:'#c02040',r0:6,r1:110,life:24,w:6});burst(bd.x,bd.y,18,['#80c040','#c02040','#ffffff'],7);shakeT=12;});return {ms:900,impact:[400]};}
  case 'chartstar':{anim(src,'mind',80);const n=(B&&B.P[src.key]&&B.P[src.key].fx.stars)||1;for(let i=0;i<n;i++)at(i*90,()=>{fx2({k:'star',x:bs.x-60+i*60,y:bs.y-150,col:'#c0c8ff',life:60,big:1});fx2({k:'beam',x0:bs.x-60+i*60,y0:bs.y-150,x1:bs.x,y1:bs.y-40,col:'#8090e0',life:14});});return {ms:800};}
  case 'starpillar':{const n=Math.max(1,(a&&a._stars)||1);anim(src,'mind',110);fx2({k:'dim',v:.6,life:120});each((u,i)=>{const b=bodyOf(u);at(200+i*80,()=>{for(let j=0;j<n+1;j++)fx2({k:'beam',x0:b.x+(j-n/2)*10,y0:0,x1:b.x+(j-n/2)*10,y1:u.y,col:j%2?'#ffffff':'#a0a8ff',life:24});
   fx2({k:'shock',x:b.x,y:u.y-2,col:'#c0c8ff',r0:10,r1:60+n*20,life:26,w:5,flat:1});burst(b.x,b.y,8+n*4,['#ffffff','#a0a8ff'],6);});});at(260,()=>{shakeT=6+n*3;flash=.2+n*.1;flashCol='200,210,255';});return {ms:1000,impact:[300]};}
  case 'predict':{anim(src,'mind',90);for(let i=0;i<7;i++)at(i*50,()=>fx2({k:'star',x:200+i*120,y:60+((i*37)%50),col:'#e0d0ff',life:60}));each((u,i)=>{const hh=hd(u);at(250+i*80,()=>fx2({k:'shock',x:hh.x,y:hh.y,col:'#e0d0ff',r0:40,r1:8,life:22,w:2}));});return {ms:850};}
  case 'starcurse':{anim(src,'mind',70);at(120,()=>fx2({k:'star',x:hs.x,y:hs.y-70,col:'#c080ff',life:30,big:1}));at(260,()=>{fx2({k:'beam',x0:hs.x,y0:hs.y-70,x1:h.x,y1:h.y,col:'#c080ff',life:16});fx2({k:'beam',x0:hs.x,y0:hs.y-68,x1:h.x,y1:h.y+2,col:'#ffffff',life:10});});
   at(330,()=>{fx2({k:'shock',x:h.x,y:h.y,col:'#c080ff',r0:8,r1:80,life:20,w:4});burst(h.x,h.y,10,['#ffffff','#c080ff','#4a2a6a'],5);});return {ms:850,impact:[340]};}
  case 'graze':{anim(src,'curse',100);fx2({k:'dim',v:.5,life:100});at(250,()=>{for(let i=0;i<10;i++)fx2({k:'orb',x0:bd.x+(Math.random()-.5)*30,y0:bd.y,x1:hs.x,y1:hs.y,arc:20+i*5,r:1,at:.8,pal:['#ffffff','#e08090','#6a1020'],life:30});});return {ms:1000,impact:[300]};}
  case 'soulguide':{anim(src,'mind',100);at(200,()=>{fx2({k:'beam',x0:bd.x,y0:0,x1:bd.x,y1:dst.y,col:'#e0e8ff',life:30});fx2({k:'halo',x:h.x,y:h.y-30,col:'#ffffff',life:60});for(let i=0;i<12;i++)fx2({k:'ember',x:bd.x+(Math.random()-.5)*30,y:dst.y,vx:0,vy:-2,life:40,col:'#e0e8ff'});});return {ms:1000};}
  case 'disorder':case 'tilt':{anim(src,'curse',90);fx2({k:'dim',v:.35,life:80});for(let i=0;i<8;i++)at(i*60,()=>fx2({k:'text',x:200+Math.random()*700,y:120+Math.random()*200,t:['?','!','✺','§'][i%4],col:i%2?'#8ab0a0':'#e0e0e0',life:40,vy:-.6,size:18}));
   at(300,()=>fx2({k:'shock',x:540,y:420,col:'#8ab0a0',r0:20,r1:400,life:30,w:3}));return {ms:850};}
 }
 return _playVfx53(kind,src,dst,a,tgs);};
// a few Seq 5 creatures live outside Amantha
Object.assign(MOBS,{
 dreamrat:MB('Dream-Eating Rat',5,330,320,24,18,['bite','curse','lull'].filter(x=>MOVES[x]),LK('rabbit',{col:'#5a4a5a',eyec:'#e0a0ff'}),{drop:[['ratheart',.5]],gold:110,dodge:20}),
 danceturtle:MB('Enchanted Dancing Giant Turtle',5,460,260,22,8,['bite','ward','wave'],{model:'mound',hound:1,col:'#2a6a5a',eyec:'#80ffe0'},{drop:[['turtlecrystal',.5]],gold:110}),
 sirenqueen:MB('Siren Matriarch',5,320,380,24,15,['wail','curse','bite'],{model:'bird',hound:1,col:'#1a5a6a',eyec:'#a0ffff'},{drop:[['sirenthroat',.5]],gold:110,dodge:15}),
 jellyfish:MB('Crystal Jellyfish',5,300,340,23,12,['wave','curse','ward'],LK('wraith',{col:'#80c0e0',eyec:'#ffffff'}),{drop:[['jellycluster',.5],['tideshell',.6]],gold:110,dodge:15}),
 obninsk:MB('Obninsk',5,640,300,27,7,['bite','smash','drag'],LK(MOBS.marlin?'marlin':'squid',{col:'#1a2a3a',eyec:'#ff4020'}),{drop:[['jellycluster',.3]],gold:160})});
if(MOBS.ancientwraith)MOBS.ancientwraith.drop.push(['wraithdust',.4]);
REGIONS.sea.locs.push({id:'sea5',n:'The Singing Deep',d:'Far past the whale roads, where the sea gets louder than the wind. Sequence 5 waters.',pool:['sirenqueen','jellyfish','obninsk'],cnt:[2,3],scene:'reef',dz:5,open:()=>actP().some(m=>m.path&&m.seq<=6),rumor:'Sailors won\'t talk about the waters past the whales. (Reach Sequence 6.)'});
{const l=REGIONS.backlund.locs.find(x=>x.id==='b6');if(l)l.pool.push('dreamrat');}
{const l=REGIONS.pritz.locs.find(x=>x.id==='p6');if(l)l.pool.push('danceturtle');}
// formulas: the Backlund gathering's rare stock now reaches Seq 5
for(const p of PK)VENUES.gather_backlund.rare[p+5]=5750;
// groups give formulas up to Seq 5 now
facGift=function(f){const F=FACS[f.id];const p=F.path||(me()&&me().path);if(!p)return null;
 const m=G.party.find(x=>x.path===p&&!x.merc),s=(m?m.seq:10)-1;if(!F.path&&G.fac.mi<2)return null;
 if(s<5||!facF(p,s)||G.formulas[p+s])return null;G.formulas[p+s]=1;knowPath(p);return `the ${PATHS[p].seq[seqIdx(s)]} formula`;};
