// ======================= v54: Twilight Giant, Death and Justiciar (Seq 9-5, LotM wiki) =======================
const cpCaps=k=>PATHS[k].caps.map(c=>({...c}));
PATHS.giant={n:'Twilight Giant',alias:'Warrior Pathway',eye:'#e0b050',seq:['Warrior','Pugilist','Weapon Master','Dawn Paladin','Guardian','Demon Hunter','Silver Knight','Glory','Hand of God','Twilight Giant'],
 d:['Combat Mastery: no weapon or armour is beyond them. A body far past any human\'s.','Pugilist: the body itself shrugs off Beyonder powers. Close combat like no one else.','Weapon Master: the more dangerous the weapon, the better they use it.',
  'Dawn Paladin: the Sword and Armor of Dawn, and sacred light over the whole field.','Guardian: kneel, plant the sword, and nothing gets past. Strength of Giants.'],
 sk:[['tgstrike','tgbrace'],['pugcombo','ironbody'],['wmastery','disarm'],['dawnsword','dawnarmor'],['protection','giantstr']],caps:cpCaps('tyrant')};
PATHS.death={n:'Death',alias:'Corpse Collector Pathway',eye:'#9ab8b0',seq:['Corpse Collector','Gravedigger','Spirit Medium','Spirit Guide','Gatekeeper','Undying','Ferryman','Death Consul','Pale Emperor','Death'],
 d:['They know the undead: what they are, and how to put them down. A cold, gloomy presence.','Spirit Communication: the spirits nearby help them.','Spirit Channeling: they speak with natural spirits and the restless dead.',
  'Language of the Dead pulls a spirit out of its body. Corpses rise and fight for them.','Gatekeeper: the Door to the Underworld, carried on the palm. It pulls.'],
 sk:[['undeadlore','coldtouch'],['spiritcall','gravespade'],['channel','possess'],['langdead','raisedead'],['underdoor','deathmark']],caps:cpCaps('dark')};
PATHS.just={n:'Justiciar',alias:'Arbiter Pathway',eye:'#e0d8a0',seq:['Arbiter','Sheriff','Interrogator','Judge','Disciplinary Paladin','Imperative Mage','Chaos Hunter','Balancer','Hand of Order','Justiciar'],
 d:['Authority: people believe them and obey. They keep the order of a place.','Jurisdiction: a place that is theirs. They never forget a face.','Illusory torture devices, Psychic Lashing and Psychic Piercing: lightning that strikes the spirit.',
  'A Judge\'s verdicts bind. Some things are simply not allowed near them.','Punishment: choose a target, glow like dawn, and carry out the sentence.'],
 sk:[['authority','order'],['jurisdiction','recognize'],['psylash','torture'],['verdict','sentence'],['punish','execution']],caps:cpCaps('emp')};
const NEWP2=['giant','death','just'];
// their own lean: giants are bodies, Death is spirit, Justiciars are mind
for(const c of PATHS.giant.caps){c.phy=Math.round(c.phy*1.1);c.end=Math.round(c.end*1.15);c.spi=Math.round(c.spi*.85);}
for(const c of PATHS.death.caps){c.spi=Math.round(c.spi*1.05);c.spd=Math.round(c.spd*.9);}
for(const c of PATHS.just.caps){c.mnd=Math.round(c.mnd*1.12);c.spi=Math.round(c.spi*1.1);c.phy=Math.round(c.phy*.92);}
for(const k of NEWP2){PK.push(k);const P=PATHS[k];P.caps.length=4;P.caps[4]={};for(const s in STATS)P.caps[4][s]=Math.round(P.caps[3][s]*1.4);}
for(let i=FUTURE.length-1;i>=0;i--)if(['Death','Twilight Giant','Justiciar'].includes(FUTURE[i][0]))FUTURE.splice(i,1);
// ---- statuses ----
Object.assign(STATUS,{
 thrall:{g:'☠',c:'#c8d0c0',n:'Risen Dead',d:'A skeleton fights at your side: it strikes a foe each round.',u:'rounds'},
 jurisd:{g:'⚖',c:'#e0d8a0',n:'Under Jurisdiction',d:'Loses Ward, Guard, Rage and Evasion each round, and 4% Mind.',u:'rounds'},
 banmind:{g:'⊘',c:'#c8a0ff',n:'Forbidden: Mind',d:'Its Mind attacks fail.',u:'rounds'},
 banphys:{g:'⊘',c:'#e6e6ea',n:'Forbidden: Physical',d:'Its physical attacks fail.',u:'rounds'},
 punished:{g:'☀',c:'#ffd080',n:'Punished',d:'Chosen for Punishment: your Disciplinary Paladin deals +60% to it.'}});
// ---- skills ----
Object.assign(SKILLS,{
 tgstrike:{n:'Warrior\'s Strike',sp:3,tg:'foe',tag:'Heavy Physical',d:'Any weapon, used well',hit:{el:'phys',base:12,acc:95,sc:'phy'},vfx:'tgstrike'},
 tgbrace:{n:'Shield Up',sp:3,tg:'self',tag:'Guard · Ward',d:'Brace behind your guard: Guard, Ward 6',st:{k:'guard',v:1},also:{k:'ward',v:6},vfx:'tgbrace'},
 pugcombo:{n:'Pugilist\'s Combo',sp:4,tg:'foe',tag:'Light Physical ×3',d:'Jab, jab, hook',hit:{el:'phys',base:5,n:3,acc:95,sc:'phy'},vfx:'pugcombo'},
 ironbody:{n:'Supernatural Resistance',sp:4,tg:'self',tag:'Ward · Cleanse',d:'The body shrugs it off: Ward 12, and daze, blindness and weakness lift',st:{k:'ward',v:12},custom:'cleanse',vfx:'ironbody'},
 wmastery:{n:'Weapon Mastery',sp:6,tg:'foe',tag:'Heavy · Scales with Weapon',d:'Whatever you hold, you hold like a master. The heavier the weapon, the harder it lands',custom:'tgweapon',vfx:'wmastery'},
 disarm:{n:'Disarm',sp:5,tg:'foe',tag:'Weaken · Expose',d:'Knock the weapon aside: Weakened 3, exposed 1',st:{k:'weak',v:3},also:{k:'exposed',v:1},vfx:'disarm'},
 dawnsword:{n:'Sword of Dawn',sp:8,tg:'foe',tag:'Heavy Physical',d:'A greatsword of morning light, swung like a train',hit:{el:'phys',base:22,acc:95,sc:'phy'},vfx:'dawnsword'},
 dawnarmor:{n:'Armor of Dawn',sp:7,tg:'self',tag:'Ward · Guard',d:'Silver armour of light, weightless: Ward 24, Guard',st:{k:'ward',v:24},also:{k:'guard',v:1},vfx:'dawnarmor'},
 protection:{n:'Protection',sp:9,tg:'party',tag:'Party Guard · Ward · Taunt',d:'Kneel and plant the sword. A wall of dawn: party Guard and Ward 16, and every foe must come at you',custom:'protection',vfx:'protection'},
 giantstr:{n:'Strength of Giants',sp:9,tg:'foe',tag:'Huge Physical · Stagger',d:'A blow no human body could throw: 40% it loses its turn',hit:{el:'phys',base:28,acc:90,sc:'phy'},st:{k:'panic',v:1,ch:.4,lab:'Staggered'},vfx:'giantstr'},
 undeadlore:{n:'Knowledge of the Dead',sp:3,tg:'foe',tag:'Reveal · Expose',d:'You know what killed it, and what keeps it moving: revealed 2, exposed 2',st:{k:'revealed',v:2},also:{k:'exposed',v:2},vfx:'undeadlore'},
 coldtouch:{n:'Corpse-Cold Touch',sp:3,tg:'foe',tag:'Medium Physical · Weaken',d:'Hands as cold as the ones you wash: Weakened 1',hit:{el:'phys',base:9,acc:95,sc:'phy'},st:{k:'weak',v:1},vfx:'coldtouch'},
 spiritcall:{n:'Spirit Communication',sp:5,tg:'foes',tag:'Light Mind · All · Blind',d:'Ask the dead nearby for help. They cover every foe\'s eyes: Blinded 1',hit:{el:'mind',base:7,acc:100,sc:'spi'},st:{k:'blind',v:1},vfx:'spiritcall'},
 gravespade:{n:'Gravedigger\'s Spade',sp:4,tg:'foe',tag:'Heavy Physical · ×2 Undead',d:'Put it back in the ground',hit:{el:'phys',base:13,acc:95,sc:'phy'},vfx:'gravespade'},
 channel:{n:'Spirit Channeling',sp:6,tg:'foe',tag:'Heavy Spirit',d:'Let a dead soul speak through you, and scream',hit:{el:'spirit',base:16,acc:100,sc:'spi'},vfx:'channel'},
 possess:{n:'Possession',sp:6,tg:'foe',tag:'Turn · 2 Rounds',d:'A loitering spirit climbs inside it: 55% it fights its own side for 2 rounds',st:{k:'frenzy',v:2,ch:.55,lab:'Possessed'},vfx:'possess'},
 langdead:{n:'Language of the Dead',sp:8,tg:'foe',tag:'Heavy Mind · Daze',d:'A word that tells its spirit to leave the body: 30% it goes still',hit:{el:'mind',base:20,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.3,lab:'Spirit loosened'},vfx:'langdead'},
 raisedead:{n:'Raise the Dead',sp:9,tg:'self',tag:'Summon · 4 Rounds',d:'A skeleton climbs out of the floor and fights beside you for 4 rounds',custom:'raisedead',vfx:'raisedead'},
 underdoor:{n:'Door to the Underworld',sp:11,tg:'foes',tag:'Heavy · All · Pull Under',d:'Open the door on your palm. Everything is pulled toward it; the weakest go through',custom:'underdoor',vfx:'underdoor'},
 deathmark:{n:'Underworld Mark',sp:7,tg:'foe',tag:'Expose · Weaken',d:'The door\'s mark, pressed onto it: exposed 3, Weakened 2',st:{k:'exposed',v:3},also:{k:'weak',v:2},vfx:'deathmark'},
 authority:{n:'Authority',sp:4,tg:'foe',tag:'Command',d:'"Stop." 60% it obeys and loses its turn',st:{k:'panic',v:1,ch:.6,lab:'Obeys'},vfx:'authority'},
 order:{n:'Order',sp:4,tg:'foes',tag:'Weaken · All',d:'Keep the peace: nobody strikes hard while you watch. Every foe Weakened 1',st:{k:'weak',v:1},vfx:'order'},
 jurisdiction:{n:'Jurisdiction',sp:6,tg:'foes',tag:'Zone · 3 Rounds',d:'This street is yours. Foes in it lose Ward, Guard and Rage each round, and 4% Mind',st:{k:'jurisd',v:3},vfx:'jurisdiction'},
 recognize:{n:'Recognition',sp:4,tg:'foe',tag:'Reveal · Expose',d:'You never forget a face, or its tells: revealed 3, exposed 2',st:{k:'revealed',v:3},also:{k:'exposed',v:2},vfx:'recognize'},
 psylash:{n:'Psychic Lashing',sp:6,tg:'foe',tag:'Mind ×2',d:'Lightning on the whip. It strikes the spirit, not the body',hit:{el:'mind',base:9,n:2,acc:100,sc:'spi'},vfx:'psylash'},
 torture:{n:'Illusory Torture',sp:6,tg:'foe',tag:'Medium Mind · Daze · Expose',d:'A branding iron that isn\'t there: 50% it breaks for a turn, exposed 2',hit:{el:'mind',base:11,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.5,lab:'Interrogated'},also:{k:'exposed',v:2},vfx:'torture'},
 verdict:{n:'Verdict: Forbid',sp:8,tg:'foe',tag:'Ban · 2 Rounds',d:'Whatever it was about to do, physical or mental, is forbidden for 2 rounds',custom:'verdict',vfx:'verdict'},
 sentence:{n:'Sentence',sp:7,tg:'foe',tag:'Heavy · Scales with its Statuses',d:'Read out every charge. Each status on it adds to the sentence',custom:'sentence',vfx:'sentence'},
 punish:{n:'Punishment',sp:8,tg:'foe',tag:'Heavy Physical · Mark',d:'Choose it for Punishment. You glow like dawn, and deal +60% to it for the rest of the fight',hit:{el:'phys',base:15,acc:100,sc:'phy'},st:{k:'punished',v:99},vfx:'punish'},
 execution:{n:'Execution',sp:10,tg:'foe',tag:'Huge Physical · ×2 Punished & Low',d:'Carry out the sentence. Double on a Punished foe below 40% HP',hit:{el:'phys',base:24,acc:95,sc:'phy'},vfx:'execution'}});
// ---- ingredients and formulas (LotM wiki) ----
const R54={
 giant9:[{blackbeareyes:['A Mutant Black Bear\'s Eyes','eye','#2a2020','blackbear'],bloodhorn:['A Bloodthirsty Rhinoceros Horn','bone','#c04030','bloodrhino']},['onyx','Onyx','crystal','#1a1a20',null]],
 giant8:[{bearheart:['Heart of a Giant Black Bear','organ','#6a2020','giantbear'],wfinger:['Middle Finger of a Forest Wanderer','bone','#b08040','forestwanderer']},['amethyst','Amethyst','crystal','#9a60d0',null]],
 giant7:[{ironpaw:['Left Paw of an Iron Bear','bone','#6a6a70','ironbear'],apeear:['Ear of a Six-Armed Gray Ape','organ','#8a8a8a','grayape']},['arrows','Ten Arrows Dug Up from a Battlefield','bone','#8a7050',null]],
 giant6:[{dawnbreast:['Breastbone of a Dawn Bird','bone','#ffe0a0','dawnbird'],silverpaw:['Right Paw of a Silver Bear','bone','#d0d8e0','silverbear']},['opal','Opal','crystal','#e0f0ff',null]],
 giant5:[{stonecore:['Core of a Stone Giant','orb','#8a8478','stonegiant'],guardears:['Ears of a Forest Guardian','organ','#5a7a3a','forestguardian']},['pungentoil','An Essential Oil with a Pungent Odor','vial','#a0a040',null]],
 death9:[{blackfrog:['A Desiccated Black-Spotted Frog','organ','#3a3a2a','blackfrog'],clothcrystal:['Crystal of a Cloth-Wrapped Person','crystal','#c8c0a8','clothwrapped']},['shroud','A Used Burial Shroud','plant','#d8d0c0',null]],
 death8:[{croweye:['Eyeball of a Death-Calling Crow','eye','#1a1a1a','deathcrow'],bloodrose:['A Cemetery Blood Rose','plant','#8a1020','bloodrose']},['crowfeather','Death-Calling Crow Feathers','plant','#202024','deathcrow']],
 death7:[{catpaw:['Forepaw of a Phantom Cat','bone','#c0c8e0','phantomcat'],swcrystal:['Spirit World Crystal','crystal','#b080ff','crystalspirit']},['soil',null]],
 death6:[{deathshadow:['Shadow of Death','orb','#10101a','deathshadow'],lichsoul:['Soul of a Pale Lich','orb','#d0e0e0','palelich']},['lichbone','Fragmented Bones of a Pale Lich','bone','#e0e0d8','palelich']],
 death5:[{wandererskull:['Skull of an Underworld Wanderer','bone','#a8a8a0','underwanderer'],thousandcore:['Crystal Core of a Thousand-Armed Wraith','crystal','#8090a0','thousandwraith']},['spiderlily','Red Spider Lily Essential Oil','vial','#c01020',null]],
 just9:[{maneskin:['Facial Skin of a White-Maned Hunter','organ','#e0d0b0','whitemane'],falconfeathers:['Tail Feathers of an Imperial Crown Falcon','plant','#e0c060','crownfalcon']},['olive','A Green Olive','plant','#6a8a3a',null]],
 just8:[{wormeyes:['Eyes of a Fear Demon Worm','eye','#6a2040','fearworm'],warbearpaw:['Right Paw of a Silver War Bear','bone','#c0c8d0','warbear']},['designation','A Sheriff\'s Letter of Designation','plant','#e0d8c0',null]],
 just7:[{snakehorn:['Horn of a Flash-Patterned Black Snake','bone','#202838','flashsnake'],lakedust:['Dust of a Lake Spirit','ash','#80a0c0','lakespirit']},['tourmaline','Tourmaline','crystal','#202020',null]],
 just6:[{feudalscalp:['Scalp of a Black Domain Feudal Lord','organ','#3a2a3a','feudallord'],tigertail:['Tail of a Strange-Patterned Giant Tiger','plant','#d08030','giantiger']},['gavel','A Gavel Used for Over Ten Years','bone','#6a4a2a',null]],
 just5:[{apeheart:['Heart of a Metal Giant Ape','organ','#7a7a80','metalape'],stonespikes:['Forehead Spikes of a Vengeful Stone Spirit','crystal','#6a6a60','stonespirit']},['lambtail','Tail of a Black Lamb','plant','#1a1a1a',null]]};
for(const [f,[mains,[xid,xn,xic,xcol]]] of Object.entries(R54)){const main={};for(const [id,[n,ic,col]] of Object.entries(mains)){MATS[id]=NM7(n,ic,col,'');main[id]=n;}if(xn)MATS[xid]=NM7(xn,xic,xcol,'');RECIPE[f]={main,extra:xid};
 const p=f.replace(/\d/g,''),s=+f.slice(-1),P=PATHS[p];MATS['c_'+f]={n:`${P.seq[seqIdx(s)]} Characteristic`,ic:['orb',P.eye],d:`Left behind by a Sequence ${s} ${P.n} Beyonder. Replaces the main ingredients of the ${P.seq[seqIdx(s)]} potion.`,char:1,sell:{9:60,8:160,7:420,6:1100,5:3200}[s]};}
// ---- acting ----
Object.assign(ACTS,{
 giant:[[AE('Fight: use Warrior\'s Strike 5 times','skill:tgstrike',5),AE('Win 3 fights in the wilds','wild',3)],[AE('Box: throw 4 combos','skill:pugcombo',4),AE('Win 2 fights without losing any HP','clean',2)],[AE('Master the weapon: use Weapon Mastery 5 times','skill:wmastery',5),AE('Disarm 3 foes','skill:disarm',3)],
  [AE('Swing the Sword of Dawn 5 times','skill:dawnsword',5),AE('Win a boss fight','boss',1)],[AE('Protect: use Protection 4 times','skill:protection',4),AE('Strength of Giants 4 times','skill:giantstr',4),AE('Win 3 fights in Amantha','amantha',3)]],
 death:[[AE('Study the dead: use Knowledge of the Dead 4 times','skill:undeadlore',4),AE('Put 4 undead to rest','undead',4)],[AE('Talk to spirits 4 times','skill:spiritcall',4),AE('Bury 5 undead','undead',5)],[AE('Channel 4 spirits','skill:channel',4),AE('Possess 3 foes','skill:possess',3)],
  [AE('Speak the Language of the Dead 4 times','skill:langdead',4),AE('Raise the dead 3 times','skill:raisedead',3)],[AE('Open the Door 4 times','skill:underdoor',4),AE('Mark 3 foes','skill:deathmark',3),AE('Put 8 undead to rest','undead',8)]],
 just:[[AE('Command: use Authority 4 times','skill:authority',4),AE('Keep Order 3 times','skill:order',3)],[AE('Claim your jurisdiction 4 times','skill:jurisdiction',4),AE('Recognise 4 foes','skill:recognize',4)],[AE('Interrogate: Illusory Torture 4 times','skill:torture',4),AE('Psychic Lashing 4 times','skill:psylash',4)],
  [AE('Pass 4 verdicts','skill:verdict',4),AE('Sentence 4 foes','skill:sentence',4)],[AE('Punish 4 foes','skill:punish',4),AE('Carry out 3 executions','skill:execution',3),AE('Win a boss fight','boss',1)]]});
// ---- their creatures ----
Object.assign(MOBS,{
 blackbear:MB('Mutant Black Bear',9,52,18,8,7,['strike','smash','bite'],LK('lostb',{col:'#1a1614',eyec:'#ff4020'}),{drop:[['blackbeareyes',.5]]}),
 bloodrhino:MB('Bloodthirsty Rhinoceros',9,58,16,8,6,['strike','pounce','smash'],LK('lostb',{col:'#7a4a40',eyec:'#ff2020'}),{drop:[['bloodhorn',.5]]}),
 giantbear:MB('Giant Black Bear',8,88,26,12,8,['strike','smash','roar'],LK('lostb',{col:'#201a18',eyec:'#ff6020'}),{drop:[['bearheart',.5]]}),
 forestwanderer:MB('Forest Wanderer',8,66,30,11,13,['strike','pounce','bite'],LK('lostb',{col:'#a07040',eyec:'#ffe060'}),{drop:[['wfinger',.5]],dodge:10}),
 ironbear:MB('Iron Bear',7,170,70,15,8,['strike','smash','ward'],LK('lostb',{col:'#5a5a62',eyec:'#ffb040'}),{drop:[['ironpaw',.5]]}),
 grayape:MB('Six-Armed Gray Ape',7,140,90,16,14,['strike','pounce','strike'],LK('lostb',{col:'#7a7a80',eyec:'#ff3030'}),{drop:[['apeear',.5]],dodge:10}),
 dawnbird:MB('Dawn Bird',6,190,170,21,20,['dive','shriek','dive'].filter(x=>MOVES[x]),LK('parrot',{col:'#e0c070',eyec:'#ffffff'}),{drop:[['dawnbreast',.5]],gold:60,dodge:20}),
 silverbear:MB('Silver Bear',6,300,150,23,10,['strike','smash','roar'],LK('lostb',{col:'#c8d0d8',eyec:'#203040'}),{drop:[['silverpaw',.5]],gold:60}),
 stonegiant:MB('Stone Giant',5,560,220,27,6,['smash','strike','ward'],LK('lostb',{col:'#6a6458',eyec:'#e0d0a0'}),{drop:[['stonecore',.5]],gold:110}),
 forestguardian:MB('Forest Guardian',5,420,300,24,11,['lash','spore','ward'].filter(x=>MOVES[x]),LK('bramble',{col:'#3a5a2a',eyec:'#c0ff80'}),{drop:[['guardears',.5]],gold:110}),
 blackfrog:MB('Black-Spotted Frog',9,26,22,5,9,['bite','curse','bite'],{model:'mound',hound:1,col:'#2a3a2a',eyec:'#e0ff60'},{drop:[['blackfrog',.5]],gold:5}),
 clothwrapped:MB('Cloth-Wrapped Person',9,40,34,7,7,['strike','wail','drag'],LK('wraith',{col:'#c8c0a8',eyec:'#202020'}),{drop:[['clothcrystal',.5]],undead:1}),
 deathcrow:MB('Death-Calling Crow',8,44,52,9,16,['bite','wail','curse'],LK('parrot',{col:'#141418',eyec:'#e0e0ff'}),{drop:[['croweye',.5],['crowfeather',.6]],dodge:20}),
 bloodrose:MB('Cemetery Blood Rose',8,62,44,9,7,['lash','spore','drag'].filter(x=>MOVES[x]),LK('bramble',{col:'#6a1020',eyec:'#ff4060'}),{drop:[['bloodrose',.6]]}),
 phantomcat:MB('Phantom Cat',7,110,130,14,17,['bite','curse','pounce'],LK('rabbit',{col:'#a0a8c8',eyec:'#ffffff'}),{drop:[['catpaw',.5]],dodge:25}),
 crystalspirit:MB('Spirit World Crystal Wisp',7,90,160,13,14,['curse','wave','ward'],LK('wraith',{col:'#9a70e0',eyec:'#ffffff'}),{drop:[['swcrystal',.5],['soil',.5]],dodge:15}),
 deathshadow:MB('Shadow of Death',6,200,280,22,16,['drain','curse','wail'].filter(x=>MOVES[x]),LK('wraith',{col:'#0c0c14',eyec:'#c0c0c0'}),{drop:[['deathshadow',.5]],gold:60,dodge:20,undead:1}),
 palelich:MB('Pale Lich',6,240,260,21,11,['curse','drain','ward'].filter(x=>MOVES[x]),LK('wraith',{col:'#c8d0d0',eyec:'#40ffc0'}),{drop:[['lichsoul',.5],['lichbone',.6]],gold:60,undead:1}),
 underwanderer:MB('Underworld Wanderer',5,420,380,26,12,['drag','curse','strike'],LK('wraith',{col:'#3a3a40',eyec:'#a0ffe0'}),{drop:[['wandererskull',.5]],gold:110,undead:1}),
 thousandwraith:MB('Thousand-Armed Wraith',5,380,440,27,14,['drag','wail','drain'].filter(x=>MOVES[x]),LK('wraith',{col:'#6a7a8a',eyec:'#ffffff'}),{drop:[['thousandcore',.5]],gold:110,undead:1,dodge:10}),
 whitemane:MB('White-Maned Hunter',9,44,24,8,12,['bite','pounce','roar'],LK('panther',{col:'#c8a060',eyec:'#ffe060'}),{drop:[['maneskin',.5]]}),
 crownfalcon:MB('Imperial Crown Falcon',9,28,22,7,17,['bite','pounce','bite'],LK('parrot',{col:'#a07020',eyec:'#ffe040'}),{drop:[['falconfeathers',.5]],dodge:20}),
 fearworm:MB('Fear Demon Worm',8,64,50,10,9,['bite','wail','drag'],LK('gemworm',{col:'#4a1a2a',eyec:'#ff2060'}),{drop:[['wormeyes',.5]]}),
 warbear:MB('Silver War Bear',8,92,26,12,8,['strike','smash','roar'],LK('lostb',{col:'#b8c0c8',eyec:'#203040'}),{drop:[['warbearpaw',.5]]}),
 flashsnake:MB('Flash-Patterned Black Snake',7,120,100,16,15,['bite','spit','bite'].filter(x=>MOVES[x]),LK('gemworm',{col:'#141820',eyec:'#80c0ff'}),{drop:[['snakehorn',.5]],dodge:15}),
 lakespirit:MB('Lake Spirit',7,100,150,13,12,['wave','curse','ward'],LK('wraith',{col:'#5a80a0',eyec:'#e0ffff'}),{drop:[['lakedust',.5]],dodge:15}),
 feudallord:MB('Black Domain Feudal Lord',6,230,260,22,17,['curse','strike','wave'],{...P_('#1a141c','#6a4a8a'),hat:'none',hair:'#0a0a0a',skin:'#7a8a7a',long:1},{drop:[['feudalscalp',.5]],gold:60,dodge:15}),
 giantiger:MB('Strange-Patterned Giant Tiger',6,280,160,24,18,['bite','pounce','roar'],LK('panther',{col:'#c07028',eyec:'#ffffff'}),{drop:[['tigertail',.5]],gold:60,dodge:10}),
 metalape:MB('Metal Giant Ape',5,520,240,28,12,['smash','strike','pounce'],LK('lostb',{col:'#7a7a84',eyec:'#ff6020'}),{drop:[['apeheart',.5]],gold:110}),
 stonespirit:MB('Vengeful Stone Spirit',5,360,400,25,10,['curse','smash','ward'],LK('wraith',{col:'#6a6a60',eyec:'#ff4030'}),{drop:[['stonespikes',.5]],gold:110,dodge:10})});
for(const k of ['blackbear','bloodrhino','giantbear','forestwanderer','ironbear','grayape','silverbear','warbear'])if(MOBS[k].look)MOBS[k].look.big=0;
for(const [f,[mains,x]] of Object.entries(R54)){for(const [id,a] of Object.entries(mains))if(a[3]&&MOBS[a[3]])MATS[id].d=MOBS[a[3]].n+'s.';if(x[1]&&x[4]&&MOBS[x[4]])MATS[x[0]].d=MOBS[x[4]].n+'s.';}
// ---- where they live in Loen ----
const AddPool=(r,id,...m)=>{const l=REGIONS[r]&&REGIONS[r].locs.find(x=>x.id===id);if(l)l.pool.push(...m.filter(x=>MOBS[x]));};
AddPool('hornacis','hfoot','blackbear','bloodrhino');AddPool('hornacis','hpass','giantbear','forestwanderer','warbear');AddPool('hornacis','hruin','ironbear','grayape');AddPool('hornacis','h6','giantiger');
AddPool('tingen','marsh','blackfrog');AddPool('tingen','cemetery','clothwrapped','deathcrow','bloodrose');AddPool('tingen','woods','whitemane','crownfalcon');AddPool('tingen','t6','deathshadow','palelich');
AddPool('hornacis','hdeep','phantomcat','crystalspirit','flashsnake','lakespirit');AddPool('backlund','sewer','fearworm');AddPool('backlund','b6','feudallord');
// ---- shops for the extra ingredients ----
const VP=(v,o)=>{if(VENUES[v])Object.assign(VENUES[v].pool,o);};
VP('market_tingen',{onyx:12,amethyst:30,shroud:6});VP('market_backlund',{arrows:60,olive:4,gavel:160});VP('market_sea',{tourmaline:70});VP('gather_backlund',{designation:45});
if(VENUES.gather_backlund)VENUES.gather_backlund.formulas=Object.assign(VENUES.gather_backlund.formulas||{},{giant9:75});
if(VENUES.gather_tingen)VENUES.gather_tingen.formulas=Object.assign(VENUES.gather_tingen.formulas||{},{death9:70});
for(const p of NEWP2){VENUES.gather_backlund.rare[p+7]=180;VENUES.gather_backlund.rare[p+6]=480;VENUES.gather_backlund.rare[p+5]=5750;}
// ---- people who teach them ----
CONTACTS.corwin={n:'Mr. Corwin Ash',role:'Undertaker, Tingen',meet:'He buries Raphael Cemetery\'s dead, and makes sure they stay buried.',req:()=>(G.kills.warden||0)>=1,hint:'Someone at Raphael Cemetery has been waiting for the Warden to fall. (Defeat the Grave Warden.)'};
PEOPLE.corwin={at:'bar',look:{coat:'#1a1a1c',trim:'#9ab8b0',hat:'top',hair:'#c8c8c8',skin:'#d8c8b8',long:1},likes:['shroud','clothcrystal','bloodrose'],
 bio:['An undertaker with clean hands and very cold ones.','He talks to the graves while he works. Sometimes they answer.','He has a formula, and he has been looking for someone the dead don\'t frighten.'],
 svc:[{t:1,kind:'formula',f:'death9',price:30},{t:3,kind:'formula',f:'death8',price:80}]};
REGIONS.tingen.contacts.push('corwin');
CONTACTS.whitlock={n:'Judge Whitlock',role:'Magistrate, Backlund',meet:'He has sat on the bench for thirty years and has never once been interrupted.',req:()=>(G.wr.backlund||0)>=3,hint:'A Backlund magistrate notices people who keep the peace. (Win 3 fights in Backlund.)'};
PEOPLE.whitlock={at:'bar',look:{coat:'#2a2a2a',trim:'#e0d8a0',hat:'top',hair:'#e0e0e0',skin:'#e2c4a6',long:1},likes:['olive','gavel','designation'],
 bio:['A magistrate whose verdicts nobody seems able to disobey.','People stand up straighter when he walks in, and don\'t know why.','The Crown\'s own Beyonders came from courts like his, long ago.'],
 svc:[{t:1,kind:'formula',f:'just9',price:30},{t:2,kind:'formula',f:'just8',price:80},{t:3,kind:'formula',f:'just7',price:190},{t:4,kind:'formula',f:'just6',price:480},{t:5,kind:'formula',f:'just5',price:1400}]};
REGIONS.backlund.contacts.push('whitlock');
