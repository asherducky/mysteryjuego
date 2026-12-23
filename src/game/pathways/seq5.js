// ======================= v53: Sequence 5, potions as items, advancement rituals (LotM wiki) =======================
// ---- power and digestion ----
const _digest53=digest;digest=(m,amt)=>_digest53(m,m&&m.seq===5?amt*.32:amt);
// ---- new statuses (each one does something no other status does) ----
Object.assign(STATUS,{
 weakpt:{g:'✕',c:'#ff9a3c',n:'Weak Point',d:'Each stack: +8% damage taken from your party. Up to 5.',u:'stacks'},
 songwar:{g:'♪',c:'#ff7050',n:'War Song',d:'Your party deals +20% damage while it plays.'},
 songcalm:{g:'♪',c:'#80d0ff',n:'Calm Song',d:'+8% Mind each round, −15% damage taken.'},
 songstorm:{g:'♪',c:'#c0e0ff',n:'Storm Song',d:'Lightning strikes a foe at the end of each round.'},
 spirits:{g:'❂',c:'#a0a8ff',n:'Bound Spirits',d:'Spirits orbit you. Release them to strike.',u:'spirits'},
 holyground:{g:'☀',c:'#ffe090',n:'Holy Ground',d:'Heals 6% max HP each round. Foes burn in it, undead and spirits worst of all.',u:'rounds'},
 plague:{g:'☣',c:'#80c040',n:'Plague',d:'Loses 3% max HP per stack each round (1% for bosses and foes of Sequence 4 or stronger), and can spread to its allies.',u:'stacks'},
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
