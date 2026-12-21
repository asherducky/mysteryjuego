// ======================= v11: Hermit, Paragon, Hanged Man, Black Emperor (Seq 9-7, LotM wiki) =======================
PATHS.hermit={n:'Hermit',alias:'Mystery Pryer Pathway',eye:'#9a7ad8',seq:['Mystery Pryer','Melee Scholar','Warlock','Scrolls Professor','Constellations Master','Mysticologist','Clairvoyant','Sage','Knowledge Emperor','Hermit'],
 d:['A rough grasp of every mystical art: magic, witchcraft, divination and ritual.','Combat Prying: they study fighting itself, and master many martial styles.','Spellcasting: knowledge turned into spells, plus premonitions from their Spirituality.'],
 sk:[['pry','hex'],['combatpry','scholarguard'],['arcanebolt','wardsigil']],caps:[{phy:6,end:6,mnd:9,spi:12,spd:6},{phy:12,end:11,mnd:14,spi:19,spd:11}]};
PATHS.para={n:'Paragon',alias:'Savant Pathway',eye:'#d09040',seq:['Savant','Archaeologist','Appraiser','Artisan','Astronomer','Alchemist','Arcane Scholar','Knowledge Magister','Illuminator','Paragon'],
 d:['Recall: they remember everything they have ever learned. Aqua regia, nitroglycerin, gears.','A tough body, survival skills, and the taboos of old ruins.','Appraisal: they read the powers and dangers of any Beyonder item at a glance.'],
 sk:[['recall','nitro'],['survival','taboo'],['appraise','relic']],caps:[{phy:6,end:7,mnd:11,spi:9,spd:6},{phy:10,end:12,mnd:16,spi:13,spd:10}]};
PATHS.hang={n:'Hanged Man',alias:'Secrets Suppliant Pathway',eye:'#b02838',seq:['Secrets Suppliant','Listener','Shadow Ascetic','Rose Bishop','Shepherd','Black Knight','Trinity Templar','Profane Presbyter','Dark Angel','Hanged Man'],
 d:['High Spirituality that senses horrible things, and prayers to secret existences. Poor fighters.','Listen: they hear the whispers of distorted entities. Every Listener is mad inside.','Summon and manipulate Shadows, Shadow Curses, and lurking in the dark.'],
 sk:[['whisper','aurasense'],['listen','madwhisper'],['shadowsummon','shadowcurse']],caps:[{phy:5,end:6,mnd:9,spi:13,spd:6},{phy:8,end:9,mnd:15,spi:21,spd:10}]};
PATHS.emp={n:'Black Emperor',alias:'Lawyer Pathway',eye:'#8ab0a0',seq:['Lawyer','Barbarian','Briber','Baron of Corruption','Mentor of Disorder','Earl of the Fallen','Frenzied Mage','Duke of Entropy','Prince of Abolition','Black Emperor'],
 d:['Eloquence that bends judgment, and a nose for loopholes and weaknesses.','What the law cannot solve, force will. A body that breaks the rules, and an unbending mind.','Bribes, real or symbolic: Weaken, Charm, Arrogance, Connection.'],
 sk:[['eloquence','loophole'],['barbarian','unbowed'],['bribeweak','bribecharm']],caps:[{phy:7,end:7,mnd:10,spi:8,spd:7},{phy:16,end:16,mnd:15,spi:11,spd:11}]};
const NEWP=['hermit','para','hang','emp'];
for(const k of NEWP){PK.push(k);const c=PATHS[k].caps;c[2]={};for(const s in STATS)c[2][s]=Math.round(c[1][s]*1.8);}
for(let i=FUTURE.length-1;i>=0;i--)if(['Hermit','Paragon','Hanged Man','Black Emperor'].includes(FUTURE[i][0]))FUTURE.splice(i,1);
// ---- a new status: Weakened ----
STATUS.weak={g:'↓',c:'#b0b0b8',n:'Weakened',d:'Deals 40% less damage.',u:'rounds'};
const _calcV11=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcV11(base,el,kind,tg,src,scale);const S=src&&ST(src);if(S&&S.fx&&S.fx.weak){r.v=Math.max(1,Math.round(r.v*.6));r.sub=(r.sub?r.sub+' ':'')+'−40% weak';}return r;};
const _endRoundV11=endRound;endRound=function(){if(B)for(const e of [...Object.values(B.E),...Object.values(B.P)])if(e.fx.weak&&--e.fx.weak<=0)delete e.fx.weak;return _endRoundV11.apply(this,arguments);};
// ---- skills ----
Object.assign(SKILLS,{
 pry:{n:'Mystery Prying',sp:3,tg:'foe',tag:'Reveal · Expose',d:'Pry at what it really is: revealed 3, exposed 1',st:{k:'revealed',v:3},also:{k:'exposed',v:1},vfx:'pry'},
 hex:{n:'Witchcraft Hex',sp:4,tg:'foe',tag:'Light Spirit · Unlucky',d:'A crude hex: −25% hit for 2 rounds',hit:{el:'spirit',base:7,acc:100,sc:'spi'},st:{k:'unlucky',v:2},vfx:'hex'},
 combatpry:{n:'Combat Prying',sp:4,tg:'foe',tag:'Heavy Physical',d:'You have studied this fight. Find the gap, then strike it',hit:{el:'phys',base:13,acc:100,sc:'phy'},vfx:'combatpry'},
 scholarguard:{n:'Studied Stance',sp:3,tg:'self',tag:'Guard · Buff',d:'A stance from a manual you memorised: Guard, Rage 1',st:{k:'guard',v:1},also:{k:'rage',v:1},vfx:'scholarguard'},
 arcanebolt:{n:'Arcane Bolt',sp:7,tg:'foe',tag:'Heavy Spirit',d:'Focus, symbol, incantation: a spell built from knowledge',hit:{el:'spirit',base:18,acc:100,sc:'spi'},vfx:'arcanebolt'},
 wardsigil:{n:'Ward Sigil',sp:6,tg:'party',tag:'Ward · Party',d:'A premonition, and a sigil drawn just in time: party Ward 10',st:{k:'ward',v:10},vfx:'wardsigil'},
 recall:{n:'Recall',sp:3,tg:'foes',tag:'Reveal · All',d:'You remember exactly what these things are: every foe revealed 2',st:{k:'revealed',v:2},vfx:'recall'},
 nitro:{n:'Nitroglycerin',sp:5,tg:'foes',tag:'Medium Physical · All',d:'A flask you mixed this morning. Throw it',hit:{el:'phys',base:9,acc:95,sc:'spi'},vfx:'nitro'},
 survival:{n:'Survival Kit',sp:4,tg:'self',tag:'Heal · Guard',d:'Bandage, splint, keep going: +14 HP, Guard',heal:{hp:14},st:{k:'guard',v:1},vfx:'survival'},
 taboo:{n:'Ruin Taboo',sp:5,tg:'foe',tag:'Medium Mind · Expose',d:'Speak the taboo its ruin was built on: exposed 2',hit:{el:'mind',base:9,acc:100,sc:'spi'},st:{k:'exposed',v:2},vfx:'taboo'},
 appraise:{n:'Appraisal',sp:5,tg:'foe',tag:'Strip · Debuff',d:'Read its powers and its flaws at a glance: strips buffs, exposed 2',custom:'decrypt',vfx:'appraise'},
 relic:{n:'Relic Activation',sp:7,tg:'foe',tag:'Heavy Spirit',d:'Wake an old item\'s power, safely. Mostly',hit:{el:'spirit',base:17,acc:100,sc:'spi'},vfx:'relic'},
 whisper:{n:'Secret Prayer',sp:4,tg:'foe',tag:'Medium Mind · Daze',d:'Pray to something beyond the veil, aloud: 30% daze',hit:{el:'mind',base:10,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.3,lab:'Dazed'},vfx:'whisper'},
 aurasense:{n:'Aura Sense',sp:3,tg:'foes',tag:'Reveal · All',d:'Feel the eyes behind the veil, and theirs: every foe revealed 2',st:{k:'revealed',v:2},vfx:'aurasense'},
 listen:{n:'Listen',sp:6,tg:'foe',tag:'Heavy Mind',d:'Repeat what the whispers tell you, to its face',hit:{el:'mind',base:15,acc:100,sc:'spi'},vfx:'listen'},
 madwhisper:{n:'Mad Whispers',sp:6,tg:'foes',tag:'Light Mind · All',d:'Let them hear it too: exposed 1',hit:{el:'mind',base:7,acc:100,sc:'spi'},st:{k:'exposed',v:1},vfx:'madwhisper'},
 shadowsummon:{n:'Summon Shadows',sp:7,tg:'foe',tag:'Heavy Physical · Bind',d:'Call something from the shadows to hold it: 40% bound',hit:{el:'phys',base:15,acc:95,sc:'spi'},st:{k:'panic',v:1,ch:.4,lab:'Bound'},vfx:'shadowsummon'},
 shadowcurse:{n:'Shadow Curse',sp:6,tg:'foe',tag:'Medium Spirit · Weaken',d:'Curse it through its own shadow: Weakened 2',hit:{el:'spirit',base:12,acc:100,sc:'spi'},st:{k:'weak',v:2},vfx:'shadowcurse'},
 eloquence:{n:'Eloquence',sp:4,tg:'foe',tag:'Weaken',d:'Talk it into doubting itself: Weakened 2. Never resisted',st:{k:'weak',v:2},vfx:'eloquence'},
 loophole:{n:'Loophole',sp:4,tg:'foe',tag:'Medium Physical · Expose',d:'Find the gap in its rules and use it: exposed 2',hit:{el:'phys',base:10,acc:100,sc:'phy'},st:{k:'exposed',v:2},vfx:'loophole'},
 barbarian:{n:'Barbarous Blow',sp:5,tg:'foe',tag:'Heavy Physical',d:'What the law cannot settle, force will',hit:{el:'phys',base:16,acc:95,sc:'phy'},vfx:'barbarian'},
 unbowed:{n:'Unbowed',sp:3,tg:'self',tag:'Guard · Restore Mind',d:'Nothing gets into your head: Guard, +12 Mind',heal:{mind:12},st:{k:'guard',v:1},vfx:'unbowed'},
 bribeweak:{n:'Bribe: Weaken',sp:6,tg:'foes',tag:'Weaken · All',d:'Toss a coin their way. It counts: every foe Weakened 2',st:{k:'weak',v:2},vfx:'bribeweak'},
 bribecharm:{n:'Bribe: Charm',sp:6,tg:'foe',tag:'Charm',d:'A gift it can\'t refuse: 70% it loses its turn',st:{k:'panic',v:1,ch:.7,lab:'Charmed'},vfx:'bribecharm'}
});
// ---- materials (LotM wiki formulas) ----
Object.assign(MATS,{
 evileye:NM7('Cornea from a Nightmare Evil Eye','eye','#ff4060','Nightmare Evil Eyes, Khoy University Library.'),eyepus:NM7('Nightmare Evil Eye Pus','vial','#a0a040','Nightmare Evil Eyes.'),cursedcrystal:NM7('Cursed Crystal','crystal','#6a3a8a','Antique dealers and smugglers.'),
 ironspine:NM7('Iron-Armed Therianthrope Spine','organ','#8a8a90','Iron-Armed Therianthropes, Hornacis Pass.'),turtleheart:NM7('Four-Eyed Green Turtle Heart','organ','#3a8a4a','Four-Eyed Green Turtles, Pritz Tide Flats.'),turtleshell:NM7('Green Turtle Shell Powder','vial','#6aa060','Four-Eyed Green Turtles.'),
 antler:NM7('Deer-Headed Therianthrope Antlers','plant','#c8a880','Deer-Headed Therianthropes, the Sunken Temple.'),grayeye:NM7('Grandmother Gray Bird Eyeball','eye','#a0a0a8','Grandmother Gray Birds, the Sunken Temple.'),grayfeather:NM7('Grandmother Gray Bird Feathers','plant','#8a8a90','Grandmother Gray Birds.'),
 snowbrain:NM7('High Mountain Snowman Brain Core','orb','#e0f0ff','High Mountain Snowmen, Hornacis Foothills.'),libshadow:NM7('Library Shadow Spirit Crystal','crystal','#4a4a6a','Library Shadow Spirits, Khoy University Library.'),snowblood:NM7('High Mountain Snowman Blood','vial','#c0d8f0','High Mountain Snowmen.'),
 tombshadow:NM7('Ancient Tomb Shadow Crystal','crystal','#3a3040','Ancient Tomb Shadows, the Evernight Ruins.'),ruinspine:NM7('Ruin Wanderer Spinal Cord','organ','#8a7a6a','Ruin Wanderers, the Evernight Ruins.'),tombdust:NM7('Ancient Tomb Shadow Dust','vial','#5a5060','Ancient Tomb Shadows.'),
 spiriteye:NM7('Spirit World Evil Eye','eye','#c080ff','Spirit World Evil Eyes, the Sunken Temple.'),skinscroll:NM7('Human-Skin Ancient Scroll','plant','#d8b8a0','Human-Skin Scrolls, the Sunken Temple.'),eyetears:NM7('Spirit World Evil Eye Tears','vial','#d0b0ff','Spirit World Evil Eyes.'),
 blackshroom:NM7('Singing Black Mushroom','plant','#2a2a30','Singing Black Mushrooms, Tingen Outskirts.'),darkbat:NM7('Darkness Bat','organ','#1a1a24','Darkness Bats, Backlund Sewers.'),poisonshroom:NM7('Poisonous Mushroom','plant','#a04040','Singing Black Mushrooms.'),
 catear:NM7('Ear of a Black Cat of Misfortune','organ','#1a1a1a','Black Cats of Misfortune, the Bridge.'),burrowheart:NM7('Burrow Crawler Heart','organ','#8a5a3a','Burrow Crawlers, Backlund Sewers.'),catheart:NM7('Heart of a Black Cat of Misfortune','organ','#3a1a1a','Black Cats of Misfortune.'),
 shadowworm:NM7('Shadow Worm','insect','#2a1a3a','Shadow Worms, the Sunken Temple.'),goathorn:NM7('Blood-Eyed Black Goat Horn','plant','#3a3a3a','Blood-Eyed Black Goats, the Sunken Temple.'),goattail:NM7('Blood-Eyed Black Goat Tail','plant','#2a2a2a','Blood-Eyed Black Goats.'),
 wisdomfruit:NM7('Wisdom Fruit','plant','#c0d060','Antique dealers and smugglers.'),mazetongue:NM7('Maze Parrot Tongue','organ','#e06060','Maze Parrots, Pritz Docks.'),mazeblood:NM7('Maze Parrot Blood','vial','#c03030','Maze Parrots.'),
 madgrass:NM7('Grass of Madness','plant','#6a8a2a','Grass of Madness, Hornacis Pass.'),rhinohorn:NM7('Land Rhinoceros Core Horn Crystal','crystal','#a8a090','Land Rhinoceroses, Hornacis Pass.'),walnut:NM7('Deep-Grained Walnut','plant','#7a5a3a','Antique dealers.'),
 weepflower:NM7('Weeping Infant Flower','plant','#e0c0d0','Weeping Infant Flowers, the Sunken Temple.'),cannabis:NM7('Strange-Faced Cannabis Crystal','crystal','#80a060','Smugglers.'),jimson:NM7('Golden Jimsonweed Juice','vial','#e0c040','Antique dealers and smugglers.')});
for(const p of NEWP)for(const s of [9,8,7])if(!MATS['c_'+p+s])MATS['c_'+p+s]={n:`${PATHS[p].seq[seqIdx(s)]} Characteristic`,ic:['orb',PATHS[p].eye],d:`Left behind by a Sequence ${s} ${PATHS[p].n} Beyonder. Replaces the main ingredients of the ${PATHS[p].seq[seqIdx(s)]} potion.`,char:1,sell:s===9?60:s===8?160:420};
Object.assign(RECIPE,{
 hermit9:{main:{evileye:'1 cornea from a Nightmare Evil Eye',cursedcrystal:'1 piece of a Cursed Crystal'},extra:'eyepus'},
 hermit8:{main:{ironspine:'The spine of an Iron-Armed Therianthrope',turtleheart:'The heart of a Four-Eyed Green Turtle'},extra:'turtleshell'},
 hermit7:{main:{antler:'1 Deer-Headed Therianthrope\'s antlers',grayeye:'1 eyeball of a Grandmother Gray Bird'},extra:'grayfeather'},
 para9:{main:{snowbrain:'The brain core of a High Mountain Snowman',libshadow:'The crystalline matter of a Library Shadow Spirit'},extra:'snowblood'},
 para8:{main:{tombshadow:'The crystallization of an Ancient Tomb Shadow',ruinspine:'The spinal cord of a Ruin Wanderer'},extra:'tombdust'},
 para7:{main:{spiriteye:'1 Spirit World Evil Eye',skinscroll:'1 Human-Skin Ancient Scroll'},extra:'eyetears'},
 hang9:{main:{blackshroom:'A Singing Black Mushroom',darkbat:'A Darkness Bat'},extra:'poisonshroom'},
 hang8:{main:{catear:'Ear of a Black Cat of Misfortune',burrowheart:'Heart of a Burrow Crawler'},extra:'catheart'},
 hang7:{main:{shadowworm:'A Shadow Worm',goathorn:'Horn of a Blood-Eyed Black Goat'},extra:'goattail'},
 emp9:{main:{wisdomfruit:'One Wisdom Fruit',mazetongue:'The tongue of a Maze Parrot'},extra:'mazeblood'},
 emp8:{main:{madgrass:'Grass of Madness',rhinohorn:'Core horn crystal of a Land Rhinoceros'},extra:'walnut'},
 emp7:{main:{weepflower:'1 Weeping Infant Flower',cannabis:'Strange-Faced Cannabis Crystal'},extra:'jimson'}});
// ---- creatures ----
const LK=(id,o)=>({...(MOBS[id]?MOBS[id].look:{}),...o});
Object.assign(MOBS,{
 evileye:MB('Nightmare Evil Eye',9,24,36,6,9,['curse','wail','curse'],LK('wraith',{col:'#3a2a4a',eyec:'#ff4060'}),{drop:[['evileye',.5],['eyepus',.6]],dodge:10}),
 libshade:MB('Library Shadow Spirit',9,22,40,6,11,['wail','curse','ink'],LK('wraith',{col:'#4a4a6a',eyec:'#c0c8ff'}),{drop:[['libshadow',.5]],dodge:15}),
 snowman:MB('High Mountain Snowman',9,46,20,8,7,['strike','smash','strike'],LK('lostb',{col:'#d8e0e8',eyec:'#203040'}),{drop:[['snowbrain',.5],['snowblood',.6]]}),
 singshroom:MB('Singing Black Mushroom',10,22,26,4,5,['wail','curse'],{model:'mound',hound:1,col:'#2a2a30',eyec:'#c0a0ff'},{drop:[['blackshroom',.5],['poisonshroom',.6]],gold:3}),
 darkbat:MB('Darkness Bat',9,18,20,6,15,['bite','wail','bite'],LK('parrot',{col:'#16141c',eyec:'#ff3040'}),{drop:[['darkbat',.5]],dodge:20}),
 mazeparrot:MB('Maze Parrot',9,18,24,5,14,['bite','wail','curse'],LK('parrot',{col:'#8a2a6a',eyec:'#ffe040'}),{drop:[['mazetongue',.5],['mazeblood',.6]],dodge:20}),
 irontherian:MB('Iron-Armed Therianthrope',8,70,30,11,9,['strike','smash','pounce'],LK('lostb',{col:'#6a6a72',eyec:'#ffb040'}),{drop:[['ironspine',.5]]}),
 greenturtle:MB('Four-Eyed Green Turtle',8,66,30,8,5,['bite','ward','bite'],{model:'mound',hound:1,col:'#2a5a3a',eyec:'#e0ff60'},{drop:[['turtleheart',.5],['turtleshell',.6]]}),
 tombshadow:MB('Ancient Tomb Shadow',8,40,56,9,11,['wail','curse','drag'],LK('wraith',{col:'#2a2430',eyec:'#e0c070'}),{drop:[['tombshadow',.5],['tombdust',.6]],dodge:15}),
 ruinwander:MB('Ruin Wanderer',8,56,36,10,10,['strike','pounce','strike'],LK('lostb',{col:'#5a4a3a',eyec:'#a0ffa0'}),{drop:[['ruinspine',.5]]}),
 misfortcat:MB('Black Cat of Misfortune',8,36,40,9,15,['bite','curse','pounce'],LK('rabbit',{col:'#141416',eyec:'#ffe040'}),{drop:[['catear',.5],['catheart',.5]],dodge:20}),
 burrowcrawler:MB('Burrow Crawler',8,52,24,9,8,['bite','drag','ward'],LK('gemworm',{col:'#7a5236',eyec:'#ff9040'}),{drop:[['burrowheart',.5]]}),
 landrhino:MB('Land Rhinoceros',8,84,24,12,7,['smash','strike','roar'],LK('lostb',{col:'#8a8478',eyec:'#e0d0a0'}),{drop:[['rhinohorn',.5]]}),
 madgrass:MB('Grass of Madness',8,40,44,8,9,['curse','wail','drag'],LK('bramble',{col:'#4a6a1a',eyec:'#ff40ff'}),{drop:[['madgrass',.6]]}),
 deertherian:MB('Deer-Headed Therianthrope',7,150,80,15,11,['strike','smash','roar'],LK('lostb',{col:'#7a5a3a',eyec:'#ffffff'}),{drop:[['antler',.5]]}),
 graybird:MB('Grandmother Gray Bird',7,90,110,13,15,['bite','curse','wail'],LK('parrot',{col:'#8a8a90',eyec:'#ff2020'}),{drop:[['grayeye',.5],['grayfeather',.6]],dodge:20}),
 spiriteye:MB('Spirit World Evil Eye',7,90,150,14,12,['curse','wave','curse'].filter(m=>MOVES[m]),LK('wraith',{col:'#4a2a6a',eyec:'#ff80ff'}),{drop:[['spiriteye',.5],['eyetears',.6]],dodge:15}),
 skinscroll:MB('Human-Skin Scroll',7,110,120,13,10,['curse','drag','ward'],LK('wraith',{col:'#d8b8a0',eyec:'#a01010'}),{drop:[['skinscroll',.5]]}),
 shadowworm:MB('Shadow Worm',7,130,90,14,12,['bite','drag','curse'],LK('gemworm',{col:'#1a1020',eyec:'#c060ff'}),{drop:[['shadowworm',.5]]}),
 bloodgoat:MB('Blood-Eyed Black Goat',7,140,90,15,13,['strike','pounce','roar'],LK('hound',{col:'#141414',eyec:'#ff1010'}),{drop:[['goathorn',.5],['goattail',.6]]}),
 weepinfant:MB('Weeping Infant Flower',7,100,140,12,9,['wail','curse','wail'],LK('bramble',{col:'#c8a0b0',eyec:'#ffffff'}),{drop:[['weepflower',.5]]})});
for(const k of ['snowman','irontherian','ruinwander','landrhino','deertherian'])if(MOBS[k].look)MOBS[k].look.big=0;
// ---- where they live ----
const LOC=(r,id)=>REGIONS[r].locs.find(l=>l.id===id);
REGIONS.tingen.locs.push({id:'library',n:'Khoy University Library',d:'The stacks after closing. Shadows read along with you, and something watches from the margins.',pool:['libshade','evileye','larva'],cnt:[1,2],scene:'chapel',dz:9});
LOC('tingen','marsh').pool.push('singshroom');
for(const id of ['sewer'])LOC('backlund',id).pool.push('darkbat','burrowcrawler');
{const b=LOC('backlund','bridge');if(b)b.pool.push('misfortcat');}
LOC('pritz','pdocks').pool.push('mazeparrot');LOC('pritz','pflats').pool.push('greenturtle');
REGIONS.hornacis.locs.unshift({id:'hfoot',n:'Hornacis Foothills',d:'Snow on the high paths even in summer. Something big leaves footprints in it.',pool:['snowman','hound','owl'],cnt:[1,2],scene:'marsh',dz:9});
LOC('hornacis','hpass').pool.push('irontherian','landrhino','madgrass');
Object.assign(LOC('hornacis','hruin'),{dz:8,pool:['tombshadow','ruinwander','hedgehog'].filter(m=>MOBS[m])});
REGIONS.hornacis.locs.push({id:'hdeep',n:'The Sunken Temple',d:'Below the Evernight Ruins. Things down here were worshipped once, and remember it.',pool:['nshadow','deertherian','graybird','spiriteye','skinscroll','shadowworm','bloodgoat','weepinfant'].filter(m=>MOBS[m]),cnt:[2,3],scene:'chapel',dz:7});
// ---- shops for the herb and crystal ingredients ----
Object.assign(VENUES.market_tingen.pool,{cursedcrystal:40,wisdomfruit:35,walnut:8,jimson:22});
Object.assign(VENUES.market_sea.pool,{cursedcrystal:45,wisdomfruit:30,jimson:20,cannabis:60});
if(VENUES.market_backlund)Object.assign(VENUES.market_backlund.pool,{cannabis:55,c_hermit9:120,c_para9:120});
// ---- formulas: Madame Hester (Hermit), a Backlund barrister (Black Emperor), and new groups ----
if(PEOPLE.hester&&PEOPLE.hester.svc)PEOPLE.hester.svc.push({t:2,kind:'formula',f:'hermit9',price:26});
CONTACTS.hale={n:'Mr. Hale',role:'Barrister, Backlund',meet:'He wins cases he has no business winning, and he wants a word with you.',req:()=>(G.wr.backlund||0)>=1,hint:'A barrister in Backlund looks for people who can be persuaded. (Win a fight in Backlund.)',offers:[]};
PEOPLE.hale={at:'bar',look:{coat:'#1c1c24',trim:'#8ab0a0',hat:'top',hair:'#2a2420',skin:'#e2c4a6',long:1},likes:['wisdomfruit','sapphire','walnut'],
 bio:['A barrister who never seems to lose an argument.','People agree with him, and only later wonder why.','He has a formula, and a client who would like it used.'],
 svc:[{t:2,kind:'formula',f:'emp9',price:30},{t:4,kind:'formula',f:'emp8',price:70}]};
REGIONS.backlund.contacts.push('hale');
Object.assign(FACS,{
 know:{n:'Church of Knowledge',org:'Church of the God of Knowledge and Wisdom',kind:'church',where:'backlund',path:'hermit',front:'a Lenburg mission chapel',col:'#a0b8ff',
  rumor:'Missionaries from Lenburg study "unusual" texts in Backlund and want helpers. (Professor Aldous, trust 1, or win 2 fights in Backlund.)',req:()=>trustOf('aldous')>=1||(G.wr.backlund||0)>=2,
  ranks:['Reader','Scribe','Scholar','Archivist'],d:'Foreign scholar-priests who collect knowledge of every kind, and guard the kinds that should not be read.',
  m:[{n:'The library',d:'Something in Khoy University\'s library is looking back at the readers.',mob:'evileye',c:3},{n:'Tomb dust',d:'Ancient Tomb Shadows in the Hornacis ruins. Bring back what they guard.',mob:'tombshadow',c:3},{n:'The eye below',d:'A Spirit World Evil Eye has woken in the Sunken Temple.',mob:'spiriteye',c:2}]},
 steam:{n:'Machinery Hivemind',org:'Church of the God of Steam and Machinery',kind:'church',where:'backlund',path:'para',front:'a Backlund engineering society',col:'#e0a060',
  rumor:'The Steam church\'s engineers recruit people who don\'t panic at strange things. (Win 3 fights in Backlund.)',req:()=>(G.wr.backlund||0)>=3,
  ranks:['Apprentice','Mechanic','Engineer','Deacon'],d:'The Steam church\'s Beyonders. Gears, gunpowder and a deep faith in progress.',
  m:[{n:'Overdue books',d:'Library Shadow Spirits in Khoy University. The church wants samples.',mob:'libshade',c:3},{n:'Dig site',d:'Ruin Wanderers keep killing surveyors in the Hornacis ruins.',mob:'ruinwander',c:3},{n:'The scroll',d:'A scroll of human skin is moving on its own in the Sunken Temple.',mob:'skinscroll',c:2}]}});
FACS.aurora.path='hang';FACS.aurora.d='Worshippers of the True Creator. They teach the Secrets Suppliant pathway freely, ask for terrible things, and do not like being left.';
for(const f of ['know','steam'])FACS[f].m=FACS[f].m.filter(x=>MOBS[x.mob]);
Object.assign(FHEAR,{know:()=>!!G.met.aldous||(G.wr.backlund||0)>=1,steam:()=>(G.wr.backlund||0)>=2});
Object.assign(FHOW,{know:'Professor Aldous mentions Lenburg missionaries in Backlund who collect forbidden books.',steam:'Factory hands say the Steam church\'s engineers handle the accidents nobody can explain.'});
Object.assign(FGEAR,{know:{pendant:18,watch:28,glasseye:90},steam:{heavyrev:50,revolver:24,matchbox:90}});
// ---- acting ----
Object.assign(ACTS,{
 hermit:[[AE('Pry into mysteries: use Mystery Prying 4 times','skill:pry',4),AE('Solve 2 investigations','case',2)],[AE('Study the fight: use Combat Prying 5 times','skill:combatpry',5),AE('Win 3 fights','win',3)],[AE('Cast spells: use Arcane Bolt 5 times','skill:arcanebolt',5),AE('Make foes miss you 4 times','dodge',4)]],
 para:[[AE('Remember: use Recall 4 times','skill:recall',4),AE('Solve 2 investigations','case',2)],[AE('Explore: win 3 fights in the wilds','wild',3),AE('Use Ruin Taboo 3 times','skill:taboo',3)],[AE('Appraise: use Appraisal 4 times','skill:appraise',4),AE('Use Relic Activation 3 times','skill:relic',3)]],
 hang:[[AE('Pray to the veil: use Secret Prayer 4 times','skill:whisper',4),AE('Win 2 fights in fog','fog',2)],[AE('Listen: use Listen 4 times','skill:listen',4),AE('Use Mad Whispers 3 times','skill:madwhisper',3)],[AE('Command shadows: use Summon Shadows 4 times','skill:shadowsummon',4),AE('Curse 3 foes with Shadow Curse','skill:shadowcurse',3)]],
 emp:[[AE('Argue: use Eloquence 4 times','skill:eloquence',4),AE('Exploit loopholes: use Loophole 4 times','skill:loophole',4)],[AE('Settle it by force: use Barbarous Blow 5 times','skill:barbarian',5),AE('Win 2 fights without losing any HP','clean',2)],[AE('Bribe: use Bribe: Weaken 3 times','skill:bribeweak',3),AE('Bribe: use Bribe: Charm 3 times','skill:bribecharm',3)]]});
