// ===================== Beyond the Fog: game layer =====================
var weather='clear',SCENE='street';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rand=a=>a[Math.random()*a.length|0];
const $=id=>document.getElementById(id);
for(const k in U)delete U[k];

// ======================= CORE DATA =======================
const WEATHER={
 clear:{n:'Calm Night',d:''},
 rain:{n:'Rain',d:'Firearms −20% hit · Blades & blunt +20% dmg'},
 fog:{n:'Thick Fog',d:'All attacks −15% hit (firearms −25%) · Mind dmg +30%'},
 storm:{n:'Sea Storm',d:'Firearms −25% hit · Everyone +15% dmg'},
 crimson:{n:'Crimson Moon',d:'Enemies +25% dmg · Double loot'}
};
const EL={phys:'#e6e6ea',mind:'#c8a0ff',spirit:'#f0d070',heal:'#8ff0a0'};
const STATUS={
 revealed:{g:'◉',c:'#c9a24a',n:'Revealed',d:'Next moves visible. Party +15% hit on it.'},
 exposed:{g:'✜',c:'#ff7050',n:'Exposed',d:'Takes +25% damage.'},
 trap:{g:'⚠',c:'#d8b070',n:'Trapped',d:'Its next attack triggers the trap and is cancelled.'},
 sense:{g:'◇',c:'#f0d070',n:'Evasion',d:'Dodges the next attack.'},
 guard:{g:'⛨',c:'#8ab8e8',n:'Guarding',d:'Next hit −50%.'},
 ward:{g:'◈',c:'#c4ecff',n:'Ward',d:'Absorbs damage.'},
 panic:{g:'✺',c:'#c8a0ff',n:'Dazed',d:'Loses its next turn.'},
 blind:{g:'◌',c:'#9ab8d8',n:'Blinded',d:'−30% hit.'},
 taunt:{g:'⚑',c:'#ff9a3c',n:'Provoking',d:'Enemies must attack this unit.'},
 rage:{g:'▲',c:'#ff5040',n:'Rage',d:'+30% damage dealt.'},
 enraged:{g:'☠',c:'#ff3040',n:'Lost Control',d:'+30% damage, new attacks.'}
};
// ---- stats ----
const STATS={phy:'Physical',end:'Endurance',mnd:'Mind',spi:'Spirit',spd:'Speed'};
const STATD={phy:'Melee damage',end:'HP and physical defence',mnd:'Mind bar and mental defence',spi:'Spiritual damage and Spirit capacity',spd:'Hit chance and turn order'};
const HUMAN={phy:5,end:5,mnd:5,spi:0,spd:5};
// ---- equipment (r: rarity 0 common, 1 uncommon, 2 rare, 3 sealed) ----
const ITEMS={
 cane:{slot:'weapon',n:'Walking Cane',g:'╿',dmg:6,acc:90,fx:'cane',kind:'blunt',tag:'Light Physical',price:6,r:0},
 swordcane:{slot:'weapon',n:'Sword Cane',g:'╿',dmg:8,acc:90,fx:'cane',kind:'blade',tag:'Medium Physical',price:28,r:1},
 knife:{slot:'weapon',n:'Hunting Knife',g:'†',dmg:5,acc:95,fx:'knife',kind:'blade',tag:'Light Physical',price:5,r:0},
 silverdagger:{slot:'weapon',n:'Silver Dagger',g:'†',dmg:7,acc:95,fx:'knife',kind:'blade',tag:'Medium Physical',price:34,mindHit:2,note:'+2 Mind dmg per hit',r:2},
 revolver:{slot:'weapon',n:'Revolver',g:'⌐',dmg:4,acc:80,fx:'gun',kind:'gun',shots:2,tag:'Light Physical ×2',price:12,r:0},
 heavyrev:{slot:'weapon',n:'Heavy Revolver',g:'⌐',dmg:6,acc:75,fx:'gun',kind:'gun',shots:2,tag:'Medium Physical ×2',price:45,r:2},
 wool:{slot:'body',n:'Wool Coat',g:'▣',price:0,r:0},
 greatcoat:{slot:'body',n:'Leather Greatcoat',g:'▣',hp:6,price:18,r:0},
 vest:{slot:'body',n:'Reinforced Vest',g:'▣',hp:12,spd:-1,price:40,r:1},
 robe:{slot:'body',n:'Priest\'s Robe',g:'▣',hp:2,mind:10,price:32,r:1},
 coin:{slot:'acc',n:'Lucky Coin',g:'◎',accB:5,price:14,r:0},
 pendant:{slot:'acc',n:'Silver Pendant',g:'◆',mind:8,price:20,r:1},
 sachet:{slot:'acc',n:'Lavender Sachet',g:'❀',sp:5,price:16,r:0},
 watch:{slot:'acc',n:'Pocket Watch',g:'◷',spd:2,price:30,r:1},
 mirror:{slot:'acc',n:'Cracked Mirror Shard',g:'◇',dmgB:3,mind:-8,price:70,r:3},
 bonecharm:{slot:'acc',n:'Bone Charm',g:'☩',hp:-6,spd:3,accB:8,price:85,r:3}
};
const SLOTN={weapon:'Weapon',body:'Body',acc:'Accessory'};
function itemDesc(id){const i=ITEMS[id];const s=[];
 if(i.slot==='weapon')s.push(`${i.tag} · ${i.acc}% hit`);
 for(const [k,l] of [['hp','HP'],['mind','Mind'],['sp','Spirit'],['spd','Speed'],['accB','% hit'],['dmgB','dmg']])if(i[k])s.push(`${i[k]>0?'+':''}${i[k]} ${l}`);
 if(i.note)s.push(i.note);if(i.r===3)s.push('Sealed Artifact');return s.join(' · ');}

// ---- skills (generic: hit / st / heal parts) ----
const SKILLS={
 guard:{n:'Guard',sp:0,tg:'self',tag:'Defend',d:'Next hit −50%, +6 Mind',st:{k:'guard',v:1},heal:{mind:6},vfx:'ring'},
 patch:{n:'Patch Up',sp:0,tg:'ally',tag:'Heal',d:'Ally +10 HP',heal:{hp:10},vfx:'motes'},
 vision:{n:'Spirit Vision',sp:5,tg:'foe',tag:'Reveal',d:'See its next moves · +15% hit on it',st:{k:'revealed',v:2},vfx:'divine'},
 sense:{n:'Danger Sense',sp:5,tg:'ally',tag:'Protect',d:'Ally dodges the next attack',st:{k:'sense',v:1},vfx:'eye'},
 cards:{n:'Thrown Cards',sp:4,tg:'foe',tag:'Light Physical ×3',d:'Cards thrown like blades',hit:{el:'phys',base:3,n:3,acc:95,sc:'phy'},vfx:'cards'},
 acro:{n:'Acrobatics',sp:3,tg:'self',tag:'Evade',d:'Dodge the next attack · +4 Mind',st:{k:'sense',v:1},heal:{mind:4},vfx:'ring'},
 trap:{n:'Set Trap',sp:5,tg:'foe',tag:'Medium Physical',d:'Fires on its next attack and cancels it',special:'trap',vfx:'trap'},
 track:{n:'Track Prey',sp:4,tg:'foe',tag:'Debuff',d:'Exposed: +25% dmg taken, 2 rounds',st:{k:'exposed',v:2},vfx:'ring'},
 provoke:{n:'Provoke',sp:5,tg:'self',tag:'Taunt',d:'All foes must attack you for 2 rounds · Guard',st:{k:'taunt',v:2},also:{k:'guard',v:1},vfx:'roar'},
 mock:{n:'Mockery',sp:4,tg:'foe',tag:'Medium Mind',d:'Words that make it lose composure',hit:{el:'mind',base:10,acc:95,sc:'spi'},st:{k:'exposed',v:1},vfx:'mind'},
 unsettle:{n:'Unsettle',sp:5,tg:'foe',tag:'Medium Mind',d:'Read its fears · reveals next move',hit:{el:'mind',base:12,acc:95,sc:'spi'},st:{k:'revealed',v:1},vfx:'mind'},
 reassure:{n:'Reassure',sp:4,tg:'ally',tag:'Restore Mind',d:'Ally +15 Mind',heal:{mind:15},vfx:'motes'},
 readmind:{n:'Read Minds',sp:7,tg:'foes',tag:'Light Mind · All',d:'Reveal every foe and shake them',hit:{el:'mind',base:6,acc:100,sc:'spi'},st:{k:'revealed',v:2},vfx:'wave'},
 soothe:{n:'Soothe',sp:6,tg:'party',tag:'Restore Mind · Party',d:'Party +12 Mind',heal:{mind:12},vfx:'motes'},
 haymaker:{n:'Haymaker',sp:3,tg:'foe',tag:'Medium Physical',d:'A sailor\'s heavy punch',hit:{el:'phys',base:9,acc:90,sc:'phy'},vfx:'melee'},
 sealegs:{n:'Sea Legs',sp:3,tg:'self',tag:'Defend',d:'Guard · dodge the next attack',st:{k:'guard',v:1},also:{k:'sense',v:1},vfx:'ring'},
 fury:{n:'Fury',sp:5,tg:'self',tag:'Buff',d:'+30% damage for 3 rounds',st:{k:'rage',v:3},vfx:'roar'},
 ragingblow:{n:'Raging Blow',sp:6,tg:'foe',tag:'Heavy Physical',d:'Anger made into force',hit:{el:'phys',base:16,acc:85,sc:'phy'},vfx:'melee'},
 nightwatch:{n:'Night Watch',sp:5,tg:'foes',tag:'Reveal · All',d:'Eyes that never close: reveal every foe',st:{k:'revealed',v:1},vfx:'wave'},
 darkstrike:{n:'Dark Strike',sp:3,tg:'foe',tag:'Medium Physical',d:'Strike from the shadows, +30% hit',hit:{el:'phys',base:8,acc:120,sc:'phy'},vfx:'melee'},
 lullaby:{n:'Lullaby',sp:7,tg:'foes',tag:'Sleep · All',d:'50% for each foe to fall asleep (skip turn)',st:{k:'panic',v:1,ch:.5,lab:'Asleep'},vfx:'song'},
 verse:{n:'Calming Verse',sp:5,tg:'party',tag:'Restore Mind · Party',d:'Party +10 Mind',heal:{mind:10},vfx:'song'},
 opendoor:{n:'Open Door',sp:3,tg:'ally',tag:'Evade',d:'Step through a door that isn\'t there: ally dodges next attack',st:{k:'sense',v:1},vfx:'door'},
 spiritsight:{n:'Spirit Sight',sp:4,tg:'foe',tag:'Reveal · Debuff',d:'Reveal and expose its weak point',st:{k:'revealed',v:1},also:{k:'exposed',v:1},vfx:'eye'},
 spark:{n:'Lightning Spark',sp:5,tg:'foe',tag:'Medium Spirit',d:'A small trick: a crackle of lightning',hit:{el:'spirit',base:11,acc:95,sc:'spi'},vfx:'spark'},
 flash:{n:'Flash',sp:4,tg:'foes',tag:'Blind · All',d:'Blinding light: foes −30% hit for 2 rounds',st:{k:'blind',v:2},vfx:'flash'},
 pilfer:{n:'Pilfer',sp:3,tg:'foe',tag:'Light Physical',d:'A quick hand: also steals £2–5',hit:{el:'phys',base:5,acc:100,sc:'phy'},money:1,vfx:'melee'},
 weakspot:{n:'Opportunity',sp:3,tg:'foe',tag:'Debuff',d:'Spot the opening: exposed 2 rounds',st:{k:'exposed',v:2},vfx:'eye'},
 deceive:{n:'Deceive',sp:6,tg:'foe',tag:'Daze',d:'A convincing lie: 75% it loses its next turn',st:{k:'panic',v:1,ch:.75,lab:'Deceived'},vfx:'mind'},
 silver:{n:'Silver Tongue',sp:5,tg:'foe',tag:'Medium Mind',d:'Words that cut deeper than knives',hit:{el:'mind',base:12,acc:95,sc:'spi'},vfx:'mind'}
};
// ---- pathways (names, abilities and formulas from the LotM wiki) ----
const PATHS={
 fool:{n:'Fool',alias:'Seer Pathway',eye:'#c9a24a',
  seq:['Seer','Clown','Magician','Faceless','Marionettist','Bizarro Sorcerer','Scholar of Yore','Miracle Invoker','Attendant of Mysteries','Fool'],
  d:['Spirituality, intuition and memory grow; Spirit Vision and divination arts. Barely any physical gain.','Body control, acrobatics, controlled expressions, thrown cards.'],
  sk:[['vision','sense'],['cards','acro']],
  caps:[{phy:6,end:6,mnd:9,spi:12,spd:7},{phy:12,end:12,mnd:14,spi:20,spd:15}]},
 red:{n:'Red Priest',alias:'Hunter Pathway',eye:'#ff9a3c',
  seq:['Hunter','Provoker','Pyromaniac','Conspirer','Reaper','Iron-blooded Knight','War Bishop','Weather Warlock','Conqueror','Red Priest'],
  d:['Strength, agility, natural healing. Tracks by scent and faint footprints. Traps.','Provocation that makes targets lose composure.'],
  sk:[['trap','track'],['provoke','mock']],
  caps:[{phy:9,end:9,mnd:6,spi:8,spd:8},{phy:15,end:15,mnd:11,spi:12,spd:13}]},
 vis:{n:'Visionary',alias:'Spectator Pathway',eye:'#7fd0ff',
  seq:['Spectator','Telepathist','Psychiatrist','Hypnotist','Dreamwalker','Manipulator','Dream Weaver','Discerner','Author','Visionary'],
  d:['Sharper observation, inference and memory. Reads body language.','Reads deeper, into aura and Ether Body.'],
  sk:[['unsettle','reassure'],['readmind','soothe']],
  caps:[{phy:6,end:6,mnd:10,spi:12,spd:6},{phy:9,end:10,mnd:16,spi:20,spd:10}]},
 tyrant:{n:'Tyrant',alias:'Sailor Pathway',eye:'#60c0e0',
  seq:['Sailor','Folk of Rage','Seafarer','Wind-blessed','Ocean Songster','Cataclysmic Interrer','Sea King','Calamity','Thunder God','Tyrant'],
  d:['Great strength and balance, swims and breathes long underwater.','Rage that turns into raw strength.'],
  sk:[['haymaker','sealegs'],['fury','ragingblow']],
  caps:[{phy:9,end:9,mnd:7,spi:7,spd:7},{phy:15,end:15,mnd:10,spi:12,spd:12}]},
 dark:{n:'Darkness',alias:'Sleepless Pathway',eye:'#8a9aff',
  seq:['Sleepless','Midnight Poet','Nightmare','Soul Assurer','Spirit Warlock','Nightwatcher','Horror Bishop','Servant of Concealment','Knight of Misfortune','Darkness'],
  d:['Barely needs sleep, sees in the dark, grows stronger at night.','Poems that calm allies or put enemies to sleep.'],
  sk:[['nightwatch','darkstrike'],['lullaby','verse']],
  caps:[{phy:7,end:8,mnd:9,spi:10,spd:8},{phy:10,end:11,mnd:15,spi:18,spd:12}]},
 door:{n:'Door',alias:'Apprentice Pathway',eye:'#b0e0ff',
  seq:['Apprentice','Trickmaster','Astrologer','Scribe','Traveler','Secrets Sorcerer','Wanderer','Planeswalker','Key of Stars','Door'],
  d:['Door Opening: passes through walls. Spirit vision and ritual knowledge.','Small tricks: flame, lightning, flash, smoke, wind.'],
  sk:[['opendoor','spiritsight'],['spark','flash']],
  caps:[{phy:6,end:6,mnd:8,spi:12,spd:9},{phy:9,end:9,mnd:12,spi:20,spd:14}]},
 error:{n:'Error',alias:'Marauder Pathway',eye:'#e0e0a0',
  seq:['Marauder','Swindler','Cryptologist','Prometheus','Dream Stealer','Parasite','Mentor of Deceit','Trojan Horse of Destiny','Worm of Time','Error'],
  d:['Theft, sleight of hand and an eye for openings.','Charm and lies that other people believe.'],
  sk:[['pilfer','weakspot'],['deceive','silver']],
  caps:[{phy:7,end:6,mnd:8,spi:10,spd:9},{phy:10,end:9,mnd:12,spi:16,spd:15}]}
};
const PK=Object.keys(PATHS);
const FUTURE=[['Sun','Bard'],['White Tower','Reader'],['Hanged Man','Secrets Supplicant'],['Death','Corpse Collector'],['Twilight Giant','Warrior'],['Demoness','Assassin'],['Hermit','Mystery Pryer'],['Paragon','Savant'],['Wheel of Fortune','Monster'],['Mother','Planter'],['Moon','Apothecary'],['Abyss','Criminal'],['Chained','Prisoner'],['Black Emperor','Lawyer'],['Justiciar','Arbiter']];
const seqIdx=s=>9-s;
// ---- materials ----
const MATS={
 water:{n:'Purified Water',g:'≈',d:'The base of every potion. Apothecary.',price:1},
 ash:{n:'Ritual Ash',g:'∴',d:'Cultists.'},fang:{n:'Hound Fang',g:'⋎',d:'Shadow Hounds.'},ink:{n:'Lavos Ink Sac',g:'●',d:'Lavos Squids.'},
 scale:{n:'Murloc Scale',g:'◈',d:'Murlocs in the Lavos Reef.'},soil:{n:'Spirit World-Contaminated Soil',g:'▒',d:'Mist Wraiths and Spirit Eaters.'},sapphire:{n:'Sapphire',g:'◆',d:'Pirates carry them.'},
 lavos:{n:'Lavos Squid\'s Blood',g:'♦',d:'Lavos Squids, Berserk Sea.'},star:{n:'Star Crystal',g:'✦',d:'Mist Wraiths in Backlund fog. Gatherings.'},
 chestnut:{n:'Blood Red Chestnut',g:'●',d:'Bramble Beasts, Tingen Outskirts.'},marsh:{n:'Crystal of an Activated Marsh',g:'◆',d:'Activated Marsh, only in rain.'},
 manhal:{n:'Matured Manhal Fish\'s Eyeball',g:'◉',d:'Manhal Fish, sea rain and storms.'},blackfish:{n:'Goat-Horned Blackfish Blood',g:'♦',d:'Goat-Horned Blackfish, Berserk Sea.'},
 bladder:{n:'Murloc\'s Bladder',g:'◍',d:'Murlocs, Lavos Reef.'},conch:{n:'Man-Eating Conch',g:'⊛',d:'Man-Eating Conches, Lavos Reef.'},
 mbflower:{n:'Midnight Beauty Flower',g:'❀',d:'Gatherings and black markets.'},owleye:{n:'Six-Legged Owl Eyes',g:'◎',d:'Six-Legged Owls, Tingen Outskirts in fog.'},
 gemworm:{n:'Gem-Devouring Worm',g:'∾',d:'Backlund Sewers.'},illusion:{n:'Illusion Crystal',g:'✧',d:'Gatherings.'},
 mosquito:{n:'Blood-Speckled Black Mosquito',g:'⁂',d:'Mosquito swarms, Tingen Outskirts.'},candlecore:{n:'Core of a Candle Devourer',g:'✹',d:'Candle Devourer, the Old Chapel.'},
 goathorn:{n:'Hornacis Gray Mountain Goat Horn Crystal',g:'⋀',d:'Gatherings.'},rose:{n:'Human-Faced Rose Stalk',g:'❦',d:'Black markets.'},
 lily:{n:'Evil Corpse Lily Rootstock',g:'⚘',d:'Backlund Black Market.'},parrot:{n:'Cuspids Parrot Tongue',g:'❥',d:'Cuspids Parrots, Pirate Waters.'},
 salamander:{n:'Rainbow Salamander Pituitary',g:'◐',d:'Backlund Gathering.'},rabbit:{n:'Farsman Rabbit Spinal Fluid',g:'♢',d:'Farsman Rabbits, Misty Woods in fog.'},
 alveoli:{n:'Deep-Diver\'s Alveoli',g:'❍',d:'Deep-Divers, Lavos Reef in storms.'},warbird:{n:'War-Cry Bird Breastbone',g:'⋏',d:'War-Cry Birds, Pirate Waters.'},
 vocal:{n:'Crimson Moon Howler\'s Vocal Cords',g:'≋',d:'Crimson Moon Howlers, Backlund under a crimson moon.'},bell:{n:'Soul-Snaring Bell Flower',g:'♫',d:'Black markets.'},
 spiriteater:{n:'Spirit Eater Stomach Pouch',g:'◒',d:'Spirit Eaters, Backlund Sewers.'},marlin:{n:'Deep Sea Marlin Blood',g:'♦',d:'Deep Sea Marlins, Lavos Reef.'},
 pitcher:{n:'Human-Faced Pitcher Plant',g:'♣',d:'Vane\'s Hold.'},larvae:{n:'Soul-Bewitching Insect Larvae',g:'⁘',d:'Larvae swarms, Tingen Outskirts.'}
};
for(const p of PK)for(const s of [9,8])MATS['c_'+p+s]={n:`${PATHS[p].seq[seqIdx(s)]} Characteristic`,g:'❂',d:`Left behind by a Sequence ${s} ${PATHS[p].n} Beyonder. Replaces the main ingredients of the ${PATHS[p].seq[seqIdx(s)]} potion. Sells only at Beyonder gatherings.`,char:1,sell:s===9?60:160};
const RECIPE={
 fool9:{main:{lavos:'10 ml Lavos Squid\'s Blood',star:'50 g Star Crystal'},extra:'ash'},
 fool8:{main:{goathorn:'Crystal of a Hornacis Gray Mountain Goat Horn',rose:'Stalk of a Human-Faced Rose'},extra:'ink'},
 red9:{main:{chestnut:'1 Blood Red Chestnut',marsh:'The Crystal of an Activated Marsh'},extra:'fang'},
 red8:{main:{lily:'Rootstock of an Evil Corpse Lily Cluster',parrot:'Tongue of a Cuspids Parrot'},extra:'fang'},
 vis9:{main:{manhal:'A Matured Manhal Fish\'s Eyeball',blackfish:'35 ml Goat-Horned Blackfish Blood'},extra:'ink'},
 vis8:{main:{salamander:'A Rainbow Salamander\'s pituitary gland',rabbit:'10 ml Farsman Rabbit spinal fluid'},extra:'soil'},
 tyrant9:{main:{bladder:'Murloc\'s Bladder',conch:'One Man-Eating Conch'},extra:'scale'},
 tyrant8:{main:{alveoli:'Deep-Diver\'s Alveoli',warbird:'War-Cry Bird\'s Breastbone'},extra:'scale'},
 dark9:{main:{mbflower:'1 Midnight Beauty Flower',owleye:'1 pair of Six-Legged Owl Eyes'},extra:'ash'},
 dark8:{main:{vocal:'Crimson Moon Howler\'s Vocal Cords',bell:'Soul-Snaring Bell Flower'},extra:'ash'},
 door9:{main:{gemworm:'1 Gem-Devouring Worm',illusion:'1 Illusion Crystal'},extra:'soil'},
 door8:{main:{spiriteater:'Stomach pouch of a Spirit Eater',marlin:'20 ml Deep Sea Marlin\'s Blood'},extra:'soil'},
 error9:{main:{mosquito:'1 Blood-Speckled Black Mosquito',candlecore:'Core of a Candle Devourer'},extra:'sapphire'},
 error8:{main:{pitcher:'1 Human-Faced Pitcher Plant',larvae:'Larvae of a Soul-Bewitching Insect Colony'},extra:'sapphire'}
};
// ---- foes ----
const P_=(coat,trim,o={})=>Object.assign({coat,trim,pants:'#1a1418',hat:'hood',hair:'#000',skin:'#2a1a1a',eye:'#ff3040',acc:trim,long:1,robe:1},o);
const MOBS={
 cultist:{n:'Cultist',hp:26,mind:24,atk:6,spd:8,moves:['strike','curse','curse'],drop:[['ash',.6]],gold:4,look:P_('#4a1420','#a3263a')},
 hound:{n:'Shadow Hound',hp:22,mind:16,atk:5,spd:12,moves:['bite','bite','pounce'],drop:[['fang',.6]],gold:3,look:{hound:1}},
 bramble:{n:'Bramble Beast',hp:28,mind:14,atk:6,spd:9,moves:['bite','pounce'],drop:[['chestnut',.4]],gold:3,look:{hound:1,col:'#2a3a1a',eyec:'#e04030'}},
 mosq:{n:'Mosquito Swarm',hp:16,mind:10,atk:4,spd:14,moves:['bite','bite'],dodge:25,drop:[['mosquito',.4]],gold:2,look:{model:'swarm',hound:1,col:'#3a1018',eyec:'#ff4040'}},
 larva:{n:'Bewitching Larvae',hp:18,mind:20,atk:4,spd:10,moves:['bite','ink'],drop:[['larvae',.4]],gold:2,look:{model:'swarm',hound:1,col:'#c8b8e0',eyec:'#ff80e0'}},
 owl:{n:'Six-Legged Owl',hp:20,mind:20,atk:5,spd:13,moves:['bite','wail'],dodge:15,drop:[['owleye',.5]],gold:3,weather:'fog',look:{model:'bird',hound:1,col:'#4a3a2a',eyec:'#ffd040',legs:6}},
 rabbit:{n:'Farsman Rabbit',hp:18,mind:24,atk:4,spd:14,moves:['bite','wail'],dodge:20,drop:[['rabbit',.6]],gold:3,weather:'fog',look:{hound:1,col:'#a0a0b8',eyec:'#e0f0ff'}},
 marshm:{n:'Activated Marsh',hp:44,mind:30,atk:7,spd:6,moves:['strike','drag'],drop:[['marsh',1]],gold:6,weather:'rain',look:{model:'mound',hound:1,col:'#3a4a2a',eyec:'#d0ff60'}},
 moonmad:{n:'Moon-mad Cultist',hp:32,mind:20,atk:9,spd:10,moves:['strike','strike','curse'],drop:[['ash',1]],char9:.25,gold:8,weather:'crimson',look:P_('#8a1020','#ff5060',{eye:'#ffd040'})},
 acolyte:{n:'Fog Acolyte',hp:34,mind:30,atk:7,spd:9,moves:['strike','curse','ward'],drop:[['ash',.7]],gold:6,look:P_('#3a3a52','#9a9ab8',{eye:'#c0c8ff',skin:'#2a2a3a'})},
 rogue:{n:'Rogue Beyonder',hp:36,mind:32,atk:8,spd:10,moves:['strike','curse','strike'],rogue:1,gold:10,look:P_('#2a2a2a','#888',{hat:'top',robe:0,long:1,skin:'#c8a888'})},
 wraith:{n:'Mist Wraith',hp:24,mind:40,atk:6,spd:11,moves:['wail','strike','wail'],dodge:20,drop:[['star',1],['soil',.5]],gold:5,weather:'fog',look:{model:'wraith',col:'#b8bcc8',eyec:'#ffffff'}},
 howler:{n:'Crimson Moon Howler',hp:34,mind:22,atk:9,spd:11,moves:['bite','pounce','wail'],drop:[['vocal',.5]],gold:7,weather:'crimson',look:{hound:1,col:'#5a1018',eyec:'#ffd040'}},
 gemworm:{n:'Gem-Devouring Worm',hp:30,mind:14,atk:6,spd:7,moves:['bite','drag'],drop:[['gemworm',.5]],gold:6,look:{model:'worm',hound:1,col:'#6a5a4a',eyec:'#60ffd0'}},
 spiriteater:{n:'Spirit Eater',hp:26,mind:36,atk:6,spd:10,moves:['wail','curse'],dodge:15,drop:[['spiriteater',.5],['soil',.5]],gold:6,look:{model:'wraith',col:'#5a3a7a',eyec:'#ff80ff'}},
 candle:{n:'Candle Devourer',hp:40,mind:30,atk:8,spd:8,moves:['curse','strike','wail'],drop:[['candlecore',1]],gold:10,look:{model:'mound',hound:1,col:'#d8c8a0',eyec:'#ff6020',candles:1}},
 lostb:{n:'Lost Beyonder',hp:90,mind:60,atk:9,spd:9,moves:['strike','curse','strike'],boss:1,char8:.5,gold:30,look:P_('#2a0a3a','#b04cff',{hat:'top',robe:0,skin:'#5a4a6a',eye:'#e060ff'})},
 pirate:{n:'Pirate',hp:30,mind:22,atk:8,spd:9,moves:['strike','strike','pounce'],drop:[['sapphire',.3]],gold:9,look:{coat:'#5a2a1a',trim:'#d0a040',pants:'#2a1a10',hat:'wide',hair:'#2a1a10',skin:'#b08060',eye:'#e8e2d4',acc:'#d0a040'}},
 squid:{n:'Lavos Squid',hp:28,mind:18,atk:7,spd:10,moves:['bite','ink'],drop:[['lavos',.5],['ink',.6]],gold:4,look:{model:'squid',hound:1,col:'#8a2a3a',eyec:'#ffd060'}},
 blackfish:{n:'Goat-Horned Blackfish',hp:30,mind:16,atk:7,spd:8,moves:['bite','pounce'],drop:[['blackfish',.5]],gold:4,look:{model:'fish',hound:1,col:'#14182a',eyec:'#60a0ff',horn:1}},
 manhalf:{n:'Matured Manhal Fish',hp:34,mind:36,atk:6,spd:11,moves:['ink','bite','wail'],drop:[['manhal',1]],gold:6,weather:'rain storm',look:{model:'fish',hound:1,col:'#2a6a6a',eyec:'#c0fff0',big:1}},
 parrot:{n:'Cuspids Parrot',hp:16,mind:18,atk:5,spd:14,moves:['bite','wail'],dodge:20,drop:[['parrot',.4]],gold:3,look:{model:'bird',hound:1,col:'#2a8a3a',eyec:'#ffe040'}},
 warbird:{n:'War-Cry Bird',hp:22,mind:16,atk:7,spd:12,moves:['bite','pounce','wail'],drop:[['warbird',.4]],gold:4,look:{model:'bird',hound:1,col:'#8a2a1a',eyec:'#fff0a0'}},
 murloc:{n:'Murloc',hp:30,mind:18,atk:7,spd:9,moves:['strike','drag'],drop:[['bladder',.4],['scale',.7]],gold:4,look:{coat:'#2a5a4a',trim:'#6ac0a0',pants:'#1a3a30',hat:'none',hair:'#2a5a4a',skin:'#4a8a6a',eye:'#ffe060',acc:'#6ac0a0'}},
 conch:{n:'Man-Eating Conch',hp:34,mind:14,atk:7,spd:5,moves:['bite','drag','ward'],drop:[['conch',.4]],gold:5,look:{model:'mound',hound:1,col:'#c89a7a',eyec:'#ff4060',shell:1}},
 diver:{n:'Deep-Diver',hp:36,mind:24,atk:8,spd:10,moves:['bite','drag','pounce'],drop:[['alveoli',.5]],gold:6,weather:'storm',look:{model:'fish',hound:1,col:'#0a1a2a',eyec:'#40ffff',big:1}},
 marlin:{n:'Deep Sea Marlin',hp:28,mind:16,atk:8,spd:12,moves:['bite','pounce'],drop:[['marlin',.4]],gold:5,look:{model:'fish',hound:1,col:'#2a4a8a',eyec:'#e0f0ff',bill:1}}
};
const MOVES={strike:{n:'Strike',g:'⚔',el:'phys',m:1},bite:{n:'Bite',g:'⚔',el:'phys',m:1},pounce:{n:'Pounce',g:'⚔⚔',el:'phys',m:1.7},
 curse:{n:'Curse',g:'☾',el:'mind',m:1.3},drag:{n:'Drag Under',g:'⚔☾',el:'phys',m:1.3,mind:.6},wail:{n:'Wail',g:'☾☾',el:'mind',m:.8,all:1},
 ink:{n:'Ink Cloud',g:'☾',el:'mind',m:1.1},ward:{n:'Ward',g:'◈',self:1},wave:{n:'Madness Wave',g:'☾☾',el:'mind',m:1.1,all:1}};
// ---- world ----
const REGIONS={
 tingen:{n:'Tingen',d:'A quiet university city in Loen. Where your story starts.',x:30,y:38,weather:{rain:10,fog:6,crimson:2},
  locs:[{id:'east',n:'Iron Cross Street',d:'Petty cultists and stray shadows.',pool:['cultist','hound'],cnt:[1,2],scene:'street',wmob:{crimson:'moonmad'}},
        {id:'marsh',n:'Tingen Outskirts',d:'Woods and marsh. Bramble Beasts and insect swarms.',pool:['bramble','hound','mosq','larva'],cnt:[1,2],scene:'marsh',wmob:{rain:'marshm',fog:'owl'}},
        {id:'woods',n:'Misty Woods',d:'Quiet woods past the outskirts. Often foggy; strange animals in fog.',pool:['bramble','hound'],cnt:[1,2],scene:'marsh',wmob:{fog:'rabbit'},foggy:1}],
  contacts:['hester','smyrin','rook']},
 backlund:{n:'Backlund',d:'The capital. Fog, factories and far more Beyonders.',x:58,y:30,weather:{fog:14,rain:6,crimson:3},
  locs:[{id:'east2',n:'East Borough',d:'Organised cults and rogue Beyonders.',pool:['cultist','acolyte','rogue','hound'],cnt:[2,3],scene:'street',wmob:{fog:'wraith',crimson:'howler'}},
        {id:'sewer',n:'Backlund Sewers',d:'Worms that eat gems. Things that eat spirits.',pool:['gemworm','spiriteater','hound'],cnt:[2,3],scene:'sewer'},
        {id:'chapel',n:'The Old Chapel',d:'A Beyonder lost control here. Boss.',boss:['candle','lostb','hound'],scene:'chapel'}],
  contacts:['glass']},
 sea:{n:'Berserk Sea',d:'Pirate waters and strange fish. Storms are common.',x:70,y:72,weather:{storm:12,rain:8},
  locs:[{id:'waters',n:'Pirate Waters',d:'Pirates, birds and sea creatures. Fought on deck.',pool:['pirate','squid','blackfish','parrot','warbird'],cnt:[2,3],scene:'deck',wmob:{rain:'manhalf',storm:'manhalf'}},
        {id:'reef',n:'Lavos Reef',d:'Squid grounds, murlocs and conches.',pool:['squid','murloc','conch','marlin'],cnt:[2,3],scene:'reef',wmob:{storm:'diver',rain:'manhalf'}}],
  contacts:['vane']}
};
const ROUTES={'tingen-backlund':{cost:8,n:'Steam train'},'backlund-sea':{cost:30,n:'Ship from Pritz Harbor'},'tingen-sea':{cost:36,n:'Train and ship'}};
const route=(a,b)=>ROUTES[a+'-'+b]||ROUTES[b+'-'+a];
// ---- people (original characters) ----
const CONTACTS={
 hester:{n:'Madame Hester',role:'Fortune teller, Tingen',meet:'You find her reading cards in a tea shop.',req:()=>G.wins>=1,hint:'People talk of a fortune teller who only reads for those who have seen a little danger. (Win a fight.)',
  offers:[{kind:'formula',f:'fool9',price:20},{kind:'formula',f:'dark9',price:24},{kind:'unlock',id:'gather_tingen',req:'beyonder',reqd:'Once you are a Beyonder she invites you to a gathering.'}]},
 smyrin:{n:'Old Smyrin',role:'Antique dealer, Tingen',meet:'His shop sells more than antiques, if he trusts you.',req:()=>(G.wr.tingen||0)>=3,hint:'An old antique dealer only deals with people the streets know. (Win 3 fights in Tingen.)',
  offers:[{kind:'unlock',id:'market_tingen'},{kind:'formula',f:'error9',price:24}]},
 rook:{n:'Rook',role:'Bounty hunter, Tingen',meet:'You share a table at a dockside bar.',req:()=>(G.locw.marsh||0)>=2,hint:'A bounty hunter drinks with people who hunt in the outskirts. (Win 2 fights in the Tingen Outskirts.)',
  offers:[{kind:'formula',f:'red9',price:22}]},
 glass:{n:'Mr. Glass',role:'Masked gentleman, Backlund',meet:'A card slides under your door: an invitation.',req:()=>isBeyonder()&&(G.wr.backlund||0)>=1,hint:'A masked gentleman invites only Beyonders who have proven themselves in the capital. (Be a Beyonder, win a fight in Backlund.)',
  offers:[{kind:'formula',f:'vis9',price:30},{kind:'formula',f:'door9',price:30},{kind:'unlock',id:'gather_backlund'},{kind:'unlock',id:'market_backlund',req:'dig50',reqd:'Digest your potion to 50% first.'}]},
 vane:{n:'Captain Vane',role:'Smuggler, Berserk Sea',meet:'She needs extra hands on deck, and pays in favours.',req:()=>(G.wr.sea||0)>=2,hint:'A smuggler captain hires only crews that survived these waters. (Win 2 fights at sea.)',
  offers:[{kind:'unlock',id:'market_sea'},{kind:'formula',f:'tyrant9',price:26}]}
};
const VENUES={
 gather_tingen:{n:'Tingen Beyonder Gathering',region:'tingen',kind:'gather',host:'A masked host',
  say:['"Masks on. No names. Trade fairly or leave."','"Someone here wants help with a job. Ask around the table."'],
  pool:{star:70,illusion:65,mbflower:55,goathorn:80,c_fool9:110,c_red9:110,c_dark9:110},formulas:{fool8:60,red8:60,vis8:60,dark8:60},allies:['fool','red','dark','vis']},
 gather_backlund:{n:'Backlund Gathering',region:'backlund',kind:'gather',host:'Mr. Glass',
  say:['"Welcome back. The fog keeps our secrets."','"Several of our guests are looking for partners."'],
  pool:{star:55,illusion:55,goathorn:70,salamander:75,mbflower:50,lavos:45,blackfish:45,c_vis9:110,c_door9:110,c_fool8:280,c_tyrant9:110,c_error9:110},
  formulas:{fool8:55,red8:55,vis8:55,tyrant8:55,dark8:55,door8:55,error8:55,dark9:40,door9:40,error9:40,tyrant9:40},allies:PK},
 market_tingen:{n:'Smyrin\'s Back Room',region:'tingen',kind:'market',host:'Old Smyrin',
  say:['"Don\'t touch the mirror. Unless you\'re buying it."','"Everything here has a history. Some of it is still happening."'],
  pool:{coin:14,pendant:20,mirror:70,rose:60,mbflower:60,sachet:14,watch:32}},
 market_backlund:{n:'Backlund Black Market',region:'backlund',kind:'market',host:'A hooded dealer',
  say:['"Cash only. Questions cost extra."','"Fresh from a sealed vault. Don\'t ask which."'],
  pool:{silverdagger:34,heavyrev:45,bonecharm:85,watch:30,marsh:60,lily:65,rose:55,bell:70,mirror:75,c_red9:120,c_vis9:120}},
 market_sea:{n:'Vane\'s Hold',region:'sea',kind:'market',host:'Captain Vane',
  say:['"Salvage, mostly. Some of it bites."','"If it came from the reef, I have it."'],
  pool:{manhal:50,lavos:35,heavyrev:40,vest:36,pitcher:65,conch:45,bladder:45,c_tyrant9:120}}
};
const SHOP={cane:6,swordcane:28,knife:5,revolver:12,greatcoat:18,vest:40,robe:32,sachet:16,coin:14};
const MENTORS={
 tingen:[{id:'box',n:'Boxing Club',stat:'phy',cost:6,gain:.6},{id:'dock',n:'Dock Work',stat:'end',cost:-3,gain:.4,d:'Pays you £3'},{id:'fence',n:'Fencing Lessons',stat:'spd',cost:8,gain:.6},
  {id:'pray',n:'Evening Prayer',stat:'mnd',cost:4,gain:.5},{id:'hspirit',n:'Hester\'s Spirit Lessons',stat:'spi',cost:10,gain:.6,req:()=>G.met.hester,reqd:'Meet Madame Hester'}],
 backlund:[{id:'gbox',n:'Gentlemen\'s Boxing',stat:'phy',cost:14,gain:1},{id:'gfence',n:'Fencing Master',stat:'spd',cost:14,gain:1},{id:'psy',n:'Psychology Lectures',stat:'mnd',cost:12,gain:1},
  {id:'lift',n:'Factory Shifts',stat:'end',cost:-5,gain:.6,d:'Pays you £5'},{id:'gspirit',n:'Mr. Glass\'s Circle',stat:'spi',cost:16,gain:1,req:()=>G.met.glass,reqd:'Meet Mr. Glass'}],
 sea:[{id:'deck',n:'Deck Work',stat:'end',cost:-4,gain:.8,d:'Pays you £4'},{id:'swim',n:'Night Swims',stat:'spd',cost:0,gain:.6},{id:'brawl',n:'Deck Brawls',stat:'phy',cost:0,gain:.7},{id:'stars',n:'Reading the Stars',stat:'spi',cost:6,gain:.6}]
};
const TRAIN_CD=45000,ASK_CD=30000,ROT=600000;
const MERCS={
 thug:{n:'Thug',cost:12,st:{phy:6,end:7,mnd:3,spi:0,spd:3},weapon:'cane',body:'greatcoat',skills:['guard'],look:{coat:'#4a3a2a',trim:'#8a6a4a',hat:'cap'}},
 marksman:{n:'Marksman',cost:15,st:{phy:4,end:4,mnd:4,spi:0,spd:6},weapon:'revolver',body:'wool',skills:['guard'],look:{coat:'#2a3a2a',trim:'#7a9a6a',hat:'wide'}},
 doctor:{n:'Street Doctor',cost:18,st:{phy:3,end:4,mnd:6,spi:0,spd:4},weapon:'knife',body:'wool',skills:['patch'],look:{coat:'#3a3a3a',trim:'#e8e8e8',hat:'bowler'}}
};
const NAMES=['Tom','Ada','Bill','Rose','Jack','Nell','Hugh','Mabel','Silas','Ivy','Edgar','Clara','Owen','Lydia','Felix','Greta'];
const COATS2=['#7a2a22','#575b6a','#2f4a6e','#2e5a3a','#5a3a6e','#6e5a2a','#3a3a3a','#7a4a2a','#1c1c24'];
const TRIMS2=['#d88a4a','#c9c3b4','#9ab8d8','#c9a24a','#b0d0a0','#e0a0c0','#e8e8e8'];
const HAIRS=['#1c1820','#3a2418','#5a3a22','#8a6a3a','#c8b080','#7a2a1a','#d0d0d0'];
const SKINS=['#f0d0b0','#e2c4a6','#c99a78','#a87850','#7a5034','#5a3a24'];
const HATS2=['top','bowler','wide','cap','none'];

// ======================= SAVE / STATS =======================
let G=null;
const SAVE='btf_save3';
function save(){try{localStorage.setItem(SAVE,JSON.stringify(G));}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem(SAVE));}catch(e){return null;}}
const me=()=>G.party[0];
const isBeyonder=()=>!!me().path;
function eq(m){return [m.weapon,m.body,m.acc].filter(Boolean).map(i=>ITEMS[i]);}
// stat cap: right after drinking you only get a bit past the previous peak; digestion raises it to this Sequence's peak
function capsOf(m){
 if(m.merc)return {...MERCS[m.cls].st};
 if(!m.path)return {...HUMAN};
 const P=PATHS[m.path],i=m.seq===9?0:1,prev=i===0?HUMAN:P.caps[0],peak=P.caps[i],f=.25+.75*m.dig/100,c={};
 for(const k in STATS)c[k]=Math.floor((prev[k]+(peak[k]-prev[k])*f)*10)/10;return c;
}
function statsOf(m){return m.merc?{...MERCS[m.cls].st}:m.st;}
function derived(m){
 const s=statsOf(m),d={hp:20+s.end*5,mind:14+s.mnd*5,sp:Math.round(s.spi*2)+(m.path?6:0),spd:s.spd*2,accB:s.spd*1.5,phyB:s.phy*.6,spiM:.6+s.spi*.06,defP:s.end*.018,defM:s.mnd*.018,dmgB:0};
 for(const i of eq(m)){d.hp+=i.hp||0;d.mind+=i.mind||0;d.sp+=i.sp||0;d.spd+=i.spd||0;d.accB+=i.accB||0;d.dmgB+=i.dmgB||0;}
 d.hp=Math.max(1,Math.round(d.hp));d.mind=Math.max(1,Math.round(d.mind));d.spd=Math.round(d.spd);return d;
}
function skillsOf(m){const s=['atk'];if(m.merc)return s.concat(MERCS[m.cls].skills);s.push('guard');if(m.path){s.push(...PATHS[m.path].sk[0]);if(m.seq===8)s.push(...PATHS[m.path].sk[1]);}return s;}
const seqName=m=>PATHS[m.path].seq[seqIdx(m.seq)];
function seqLabel(m){return m.merc?'Mercenary':m.path?`Sequence ${m.seq} · ${seqName(m)}`:'Not a Beyonder';}
const hasMat=(k,n=1)=>(G.mats[k]||0)>=n;
const addMat=(k,n=1)=>{G.mats[k]=(G.mats[k]||0)+n;};
function grow(m,k,amt){if(m.merc)return 0;const c=capsOf(m)[k];const b=m.st[k];m.st[k]=Math.max(b,Math.min(c,b+amt));return m.st[k]-b;}
function digest(m,amt){if(m.merc||!m.path)return 0;const b=m.dig;m.dig=Math.min(100,m.dig+amt);return m.dig-b;}

// ======================= VIEW SWITCHING =======================
let MODE='title';
function setMode(m){MODE=m;$('app').style.display=m==='page'?'block':'none';$('battle').style.display=m==='page'?'none':'flex';$('title').style.display=m==='title'?'block':'none';
 $('bov').style.display=m==='battle'?'':'none';$('bbar').style.display=m==='battle'?'':'none';$('bresult').style.display='none';tip.style.display='none';fitStage();}
function fitStage(){const bar=MODE==='battle'?100:0;const w=Math.min(W,innerWidth-24,(innerHeight-bar-24)*W/H);const s=$('stage');s.style.width=w+'px';s.style.height=(w*H/W)+'px';$('bbar').style.width=w+'px';}
addEventListener('resize',fitStage);
let TAB='explore';const AFTER=[];
function page(tab){if(tab)TAB=tab;setMode('page');for(const k in U)delete U[k];
 const tabs=[['explore','Explore'],['map','Map'],['party','Party'],['equip','Inventory'],['people','Connections'],['index','Index']];
 $('nav').innerHTML=TAB==='create'?`<span class="brand">BEYOND THE FOG</span>`:`<span class="brand">BEYOND THE FOG</span>${tabs.map(([k,n])=>`<span class="tab ${TAB===k?'on':''}" onclick="page('${k}')">${n}</span>`).join('')}
 <span class="right"><span>${REGIONS[G.region].n}</span><span class="money">£${G.money}</span><button onclick="save();titleScreen()">Menu</button></span>`;
 const F={explore:pExplore,map:pMap,party:pParty,equip:pEquip,people:pPeople,index:pIndex,venue:pVenue,shop:pShop,apoth:pApoth,potion:pPotion,create:pCreate,train:pTrain}[TAB];
 AFTER.length=0;$('page').innerHTML=F();AFTER.forEach(f=>f());
}
function toast(msg){const d=document.createElement('div');d.textContent=msg;d.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#17131c;border:1px solid #c9a24a;padding:10px 18px;z-index:20;color:#e8e2d4;max-width:640px';document.body.appendChild(d);setTimeout(()=>d.remove(),3400);}
const cdLeft=k=>Math.max(0,(G.cd[k]||0)-Date.now());
const cdSpan=k=>`<span data-until="${G.cd[k]||0}">${Math.ceil(cdLeft(k)/1000)}s</span>`;
setInterval(()=>{if(MODE!=='page')return;let refresh=false;document.querySelectorAll('[data-until]').forEach(e=>{const s=Math.ceil((+e.dataset.until-Date.now())/1000);if(s>0)e.textContent=s>=60?`${Math.floor(s/60)}m ${s%60}s`:s+'s';else if(!e.dataset.done){e.dataset.done=1;refresh=true;}});if(refresh&&document.activeElement.tagName!=='INPUT')page();},1000);
document.addEventListener('mouseover',ev=>{if(MODE!=='page')return;const el=ev.target.closest&&ev.target.closest('[data-tip]');if(!el){tip.style.display='none';return;}
 tip.innerHTML=el.dataset.tip;tip.style.display='block';const r=el.getBoundingClientRect();tip.style.left=Math.min(innerWidth-260,r.right+8)+'px';tip.style.top=Math.min(innerHeight-160,r.top)+'px';});

// ======================= TITLE =======================
function titleScreen(){setMode('title');for(const k in U)delete U[k];weather='clear';SCENE='street';const sv=load();
 $('title').innerHTML=`<h1>BEYOND THE FOG</h1><div class="sub">A LORD OF THE MYSTERIES FAN PROTOTYPE</div><div class="menu">
 ${sv?`<button onclick="G=load();page('explore')">Continue · ${sv.party[0].name}</button>`:''}<button onclick="newCharacter()">New Game</button></div>`;}
function newMember(name,look,weapon){return {id:'me',name,look,weapon,body:'wool',acc:null,path:null,seq:0,dig:0,st:{phy:3,end:3,mnd:3,spi:0,spd:3}};}
function blankGame(){return {party:[newMember('Nameless',{coat:'#2f4a6e',trim:'#c9c3b4',hat:'bowler',hair:'#3a2418',skin:'#e2c4a6',long:1},'cane')],
 money:20,mats:{},items:[],seen:{},wins:0,wr:{},locw:{},merc:0,region:'tingen',met:{},unlocked:{},formulas:{},cd:{},deals:{}};}

// ======================= CHARACTER CREATOR (no tabs until Begin) =======================
let CC;
function newCharacter(){G=blankGame();CC={name:'',look:{...me().look},weapon:'cane',fresh:1};page('create');}
function editLook(){CC={name:me().name,look:{...me().look},weapon:me().weapon};page('create');}
function pCreate(){
 const L=CC.look,sw=(arr,key)=>arr.map(c=>`<span class="sw ${L[key]===c?'on':''}" style="background:${c}" onclick="CC.look.${key}='${c}';page()"></span>`).join('');
 AFTER.push(()=>{drawPreview('prev',lookUnit(L,CC.weapon,120,280),1.25);const n=$('ccname');n.focus();n.setSelectionRange(n.value.length,n.value.length);});
 return `<h2>${CC.fresh?'Create your character':'Edit looks'}</h2><p class="small">${CC.fresh?'You start as an ordinary person in Tingen: no Sequence, no allies. Every stat is capped at 5 (Spirit 0) until you drink a potion.':''}</p>
 <div class="grid2" style="grid-template-columns:1fr 360px;margin-top:14px"><div class="box">
 <h3 style="margin-top:0">Name</h3><input type="text" id="ccname" maxlength="16" placeholder="Name" value="${CC.name}" oninput="CC.name=this.value">
 <h3>Coat</h3>${sw(COATS2,'coat')}<h3>Trim</h3>${sw(TRIMS2,'trim')}
 <h3>Hat</h3>${HATS2.map(h=>`<span class="opt ${L.hat===h?'on':''}" onclick="CC.look.hat='${h}';page()">${h}</span>`).join('')}
 <h3>Coat length</h3><span class="opt ${L.long?'on':''}" onclick="CC.look.long=1;page()">long</span><span class="opt ${!L.long?'on':''}" onclick="CC.look.long=0;page()">short</span>
 <h3>Hair</h3>${sw(HAIRS,'hair')}<h3>Skin</h3>${sw(SKINS,'skin')}
 ${CC.fresh?`<h3>Starting weapon</h3>${['cane','revolver','knife'].map(k=>`<span class="opt ${CC.weapon===k?'on':''}" onclick="CC.weapon='${k}';page()">${ITEMS[k].n}</span>`).join('')}<p class="small">${itemDesc(CC.weapon)}</p>`:''}
 </div><div class="box" style="text-align:center"><canvas id="prev" width="300" height="380" style="width:300px;background:#2a2d35;image-rendering:pixelated"></canvas>
 <div style="margin-top:14px">${CC.fresh?`<button onclick="titleScreen()">Back to title</button> <button class="gold" onclick="finishCreator()">Begin</button>`:`<button onclick="page('party')">Cancel</button> <button class="gold" onclick="saveLook()">Save</button>`}</div></div></div>`;
}
function lookUnit(L,weapon,x,y){const w=ITEMS[weapon]||{};return {x,y,coat:L.coat,trim:L.trim,pants:'#22212a',hat:L.hat,hair:L.hair,skin:L.skin,eye:'#2a2030',acc:L.trim,long:L.long,cane:w.fx==='cane'?1:0,knife:w.fx==='knife'?1:0};}
function onCanvas(c,fn){const x=c.getContext('2d');x.imageSmoothingEnabled=false;const sv=CX;CX=x;try{fn(x);}finally{CX=sv;x.setTransform(1,0,0,1,0,0);}}
function drawPreview(id,u,sc=1){const c=$(id);if(!c)return;onCanvas(c,x=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#2a2d35';x.fillRect(0,0,c.width,c.height);
 x.setTransform(sc,0,0,sc,0,0);x.fillStyle='#1e2026';x.fillRect(0,u.y,c.width,60);person(u,false);});}
function finishCreator(){const m=me();m.name=(CC.name||'').trim()||'Nameless';m.look=CC.look;m.weapon=CC.weapon;CC=null;save();page('explore');}
function saveLook(){const m=me();m.name=(CC.name||'').trim()||m.name;m.look=CC.look;save();page('party');}

// ======================= EXPLORE =======================
function pExplore(){
 const R=REGIONS[G.region];const venues=Object.entries(VENUES).filter(([k,v])=>v.region===G.region&&G.unlocked[k]);
 const Wt=Object.entries(R.weather).map(([w,c])=>`${WEATHER[w].n} ${c}%`).join(' · ');const ask=cdLeft('ask');
 return `<h2>${R.n}</h2><p class="small">${R.d}</p>
 <h3>Go out</h3><div class="grid3">${R.locs.map(l=>`<div class="box click" onclick="startFight('${l.id}')"><b>${l.n}</b><p class="small">${l.d}</p>
  ${l.wmob?`<p class="small">${Object.entries(l.wmob).map(([w,m])=>`${WEATHER[w].n}: ${G.seen[m]?MOBS[m].n:'???'}`).join(' · ')}</p>`:''}</div>`).join('')}</div>
 <p class="small" style="margin-top:6px">Weather when you go out: usually calm · ${Wt}</p>
 <h3>In town</h3><div class="grid3">
  <div class="box ${ask?'lock':'click'}" onclick="askAround()"><b>Ask around</b><p class="small">${ask?`You need to lie low for ${cdSpan('ask')}.`:'Visit bars and tea shops. You might hear about someone useful.'}</p></div>
  <div class="box click" onclick="page('train')"><b>Training</b><p class="small">Mentors raise your stats up to your Sequence's limit.</p></div>
  <div class="box click" onclick="page('shop')"><b>General Store</b><p class="small">Weapons, coats, trinkets.</p></div>
  <div class="box click" onclick="page('apoth')"><b>Apothecary</b><p class="small">Purified Water for potions.</p></div>
  ${venues.map(([k,v])=>`<div class="box click" onclick="VEN='${k}';page('venue')"><b>${v.n}</b><p class="small">${v.kind==='gather'?'Beyonders trade formulas, materials and favours.':'Sealed artifacts and rare goods.'}</p></div>`).join('')}
 </div>`;
}
function askAround(){
 if(cdLeft('ask'))return;G.cd.ask=Date.now()+ASK_CD;
 const unmet=REGIONS[G.region].contacts.filter(c=>!G.met[c]);const ready=unmet.filter(c=>CONTACTS[c].req());
 if(ready.length&&Math.random()<.6){const c=ready[0];G.met[c]=1;save();toast(`You met ${CONTACTS[c].n}. ${CONTACTS[c].meet}`);page('people');return;}
 const r=Math.random();
 if(unmet.length&&r<.4){toast(CONTACTS[rand(unmet)].hint);}
 else if(r<.65){const n=2+(Math.random()*4|0);G.money+=n;toast(`You pick up gossip and a few coins (+£${n}).`);}
 else if(r<.85){save();toast('A rumour leads you into trouble…');setTimeout(()=>startFight(REGIONS[G.region].locs[0].id),700);return;}
 else toast(unmet.length?'Nobody interesting tonight.':'You already know everyone worth knowing here.');
 save();page();
}
// ======================= TRAINING =======================
let TM='me';
function pTrain(){
 const list=G.party.filter(m=>!m.merc);const m=list.find(x=>x.id===TM)||me();TM=m.id;const c=capsOf(m);
 return `<h2>Training</h2><p class="small">Each mentor needs ${TRAIN_CD/1000}s between sessions. Stats can't pass your current cap; digesting your potion raises the cap. Mercenaries don't train. <button onclick="page('explore')" style="margin-left:8px">Back</button></p>
 <div style="margin:10px 0">${list.map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="TM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <div class="grid2"><div class="box"><b style="color:#c9a24a">${m.name}</b> <span class="small">· ${seqLabel(m)}</span>${statBlock(m)}</div>
 <div class="box"><b>Mentors in ${REGIONS[G.region].n}</b>${MENTORS[G.region].map(t=>{const key=t.id+':'+m.id,cd=cdLeft(key),capped=m.st[t.stat]>=c[t.stat],lock=t.req&&!t.req(),cant=t.cost>0&&G.money<t.cost;
  return `<div class="item"><span>${t.n} <span class="small">· ${STATS[t.stat]} +${t.gain}</span><br><span class="small">${lock?t.reqd:capped?`${STATS[t.stat]} is at its cap (${c[t.stat]})`:t.d||(t.cost?`£${t.cost} a session`:'Free')}${m.path?' · +3% digestion':''}</span></span>
  <button ${cd||capped||lock||cant?'disabled':''} onclick="train('${t.id}')">${cd?cdSpan(key):'Train'}</button></div>`;}).join('')}</div></div>`;
}
function train(id){const t=MENTORS[G.region].find(x=>x.id===id),m=G.party.find(x=>x.id===TM),key=id+':'+m.id;if(cdLeft(key))return;
 G.money-=t.cost;G.cd[key]=Date.now()+TRAIN_CD;const g=grow(m,t.stat,t.gain);const d=digest(m,3);save();
 toast(`${m.name}: ${STATS[t.stat]} +${g.toFixed(1)}${d?` · digestion +${d}%`:''}${t.cost<0?` · earned £${-t.cost}`:''}`);page();}
function statBlock(m){const s=statsOf(m),c=capsOf(m),top=m.path?PATHS[m.path].caps[m.seq===9?0:1]:HUMAN,max=20;
 return `<div style="margin-top:8px;display:grid;gap:5px">${Object.keys(STATS).map(k=>`<div class="statrow" data-tip="<b>${STATS[k]}</b><div class=small>${STATD[k]}<br>Now ${s[k].toFixed(1)} · cap ${c[k]}${m.path?` · Seq ${m.seq} peak ${top[k]}`:''}</div>"><span>${STATS[k]}</span><div class="bar st"><i style="width:${s[k]/max*100}%"></i><span class="cap" style="left:${c[k]/max*100}%"></span></div><span>${Math.floor(s[k])} / ${Math.floor(c[k])}</span></div>`).join('')}
 ${m.path?`<div class="statrow" data-tip="<b>Digestion</b><div class=small>Fights and training digest your potion. It raises your stat caps toward the Sequence's peak. At 100% the next potion can't fail.</div>"><span>Digestion</span><div class="bar dg"><i style="width:${m.dig}%"></i></div><span>${Math.floor(m.dig)}%</span></div>`:''}</div>`;}
// ======================= MAP =======================
function pMap(){
 const nodes=Object.entries(REGIONS);
 const lines=Object.keys(ROUTES).map(r=>{const [a,b]=r.split('-');return `<line x1="${REGIONS[a].x}" y1="${REGIONS[a].y}" x2="${REGIONS[b].x}" y2="${REGIONS[b].y}" stroke="#4a4052" stroke-width="2" stroke-dasharray="6 6" vector-effect="non-scaling-stroke"/>`;}).join('');
 return `<h2>Map</h2><p class="small">Travel between regions. Each has its own foes, weather, people and markets.</p>
 <div class="map" style="margin-top:12px"><svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100"><rect width="100" height="100" fill="#15121a"/>
 <path d="M0,58 C20,52 35,66 50,60 S80,52 100,58 L100,100 L0,100Z" fill="#0d1822"/>${lines}</svg>
 ${nodes.map(([k,r])=>`<div class="node ${G.region===k?'here':''}" style="left:${r.x}%;top:${r.y}%" onclick="travel('${k}')"><div class="dot"></div><div class="lab">${r.n}${G.region===k?' · you are here':` · £${route(G.region,k).cost}`}</div></div>`).join('')}</div>
 <div class="grid3" style="margin-top:12px">${nodes.map(([k,r])=>`<div class="box"><b>${r.n}</b><p class="small">${r.d}</p>${G.region===k?'<p class="small">You are here.</p>':`<button style="margin-top:6px" onclick="travel('${k}')" ${G.money<route(G.region,k).cost?'disabled':''}>${route(G.region,k).n} · £${route(G.region,k).cost}</button>`}</div>`).join('')}</div>`;
}
function travel(k){if(k===G.region)return;const r=route(G.region,k);if(G.money<r.cost){toast('Not enough money.');return;}G.money-=r.cost;G.region=k;save();toast(`You arrive in ${REGIONS[k].n}.`);page('explore');}
// ======================= PARTY =======================
function pParty(){
 AFTER.push(()=>G.party.forEach((m,i)=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('pv'+i,u);}));
 return `<h2>Party</h2><p class="small">Up to 3 members. Beyonder allies come from deals at gatherings; mercenaries are hired muscle with their own gear.</p>
 <div class="grid3" style="margin-top:12px">${G.party.map((m,i)=>{const d=derived(m);return `<div class="box"><canvas id="pv${i}" width="160" height="230" style="width:120px;display:block;margin:0 auto 8px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}${m.ally?' · Ally':''}</div>
  <p class="small">HP ${d.hp} · Mind ${d.mind}${d.sp?` · Spirit ${d.sp}`:''}</p>${statBlock(m)}
  <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">${m.merc||m.ally?`<button onclick="dismiss('${m.id}')">${m.merc?'Dismiss':'Part ways'}</button>`:`<button onclick="editLook()">Edit looks</button>`}
  ${m.merc?'':`<button class="${m.seq===8?'':'gold'}" onclick="PM='${m.id}';page('potion')">Potions…</button><button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button>`}</div></div>`;}).join('')}
 ${G.party.length<3?`<div class="box"><b>Hire a mercenary</b><p class="small">Their gear is their own and can't be changed. They don't train.</p>${Object.entries(MERCS).map(([k,c])=>`<button style="width:100%;margin-top:6px" ${G.money<c.cost?'disabled':''} onclick="hire('${k}')">${c.n} · £${c.cost}<span class="small" style="display:block">${ITEMS[c.weapon].n} · ${c.skills.map(s=>SKILLS[s].n).join(', ')}</span></button>`).join('')}
 <p class="small" style="margin-top:10px">Beyonder allies: look for requests at a Beyonder gathering.</p></div>`:''}</div>`;
}
function partyUnit(m,i){
 const pos=[[130,512],[250,500],[370,518]][i];
 const L=m.merc?{...MERCS[m.cls].look,hair:m.look.hair,skin:m.look.skin,long:0}:m.look;
 const u=lookUnit(L,m.weapon,pos[0],pos[1]);u.eye='#e8e2d4';u.key=m.id;
 if(m.path){u.eye=PATHS[m.path].eye;u.acc=u.eye;}
 if(m.body==='robe'){u.long=1;u.robe=1;}
 return u;
}
function hire(k){const c=MERCS[k];if(G.money<c.cost||G.party.length>=3)return;G.money-=c.cost;G.merc++;
 G.party.push({id:'m'+G.merc,name:`${rand(NAMES)} the ${c.n}`,merc:1,cls:k,weapon:c.weapon,body:c.body,acc:null,look:{hair:rand(HAIRS),skin:rand(SKINS)}});save();page();}
function dismiss(id){const m=G.party.find(x=>x.id===id);if(!m.merc){for(const s of ['weapon','body','acc'])if(m[s]&&m[s]!=='wool')G.items.push(m[s]);}G.party=G.party.filter(x=>x.id!==id);save();page();}
// ======================= INVENTORY (grid) =======================
let EQM='me',INV='gear';
const esc=s=>s.replace(/"/g,'&quot;');
function tileItem(id,i,m,extra=''){const it=ITEMS[id],cur=m&&m[it.slot]?ITEMS[m[it.slot]]:null;
 const cmp=cur&&cur!==it?`<br><span style='color:#8d8697'>Equipped: ${cur.n}</span>`:'';
 return `<div class="tile r${it.r||0}" ${i!==null?`onclick="equip(${i})"`:''} data-tip="${esc(`<b>${it.n}</b><div class=small style='color:#c9a24a'>${SLOTN[it.slot]}</div><div class=small>${itemDesc(id)||'No bonus.'}${cmp}</div>${i!==null?'<div class=small>Click to equip</div>':''}`)}"><span class="g">${it.g}</span><span class="n">${it.n}</span>${extra}</div>`;}
function tileMat(k,n,extra='',tipx=''){const m=MATS[k];return `<div class="tile ${m.char?'r3':m.price?'':'r1'}" data-tip="${esc(`<b>${m.n}</b><div class=small>${m.d||''}</div>${tipx}`)}"><span class="g">${m.g}</span><span class="n">${m.n}</span>${n!=null?`<span class="c">×${n}</span>`:''}${extra}</div>`;}
function pEquip(){
 const m=G.party.find(x=>x.id===EQM)||me();EQM=m.id;const d=derived(m);
 const T=(id,n)=>`<span class="opt ${INV===id?'on':''}" onclick="INV='${id}';page()">${n}</span>`;
 const slotT=sl=>`<div style="text-align:center"><div class="small">${SLOTN[sl]}</div>${m[sl]?tileItem(m[sl],null,null).replace('class="tile','class="tile eq'):'<div class="tile dis"><span class="n">empty</span></div>'}${!m.merc&&sl!=='weapon'&&m[sl]&&m[sl]!=='wool'?`<span class="opt" style="font-size:11px" onclick="unequip('${sl}')">remove</span>`:''}</div>`;
 const gear=`<div class="grid2" style="grid-template-columns:320px 1fr"><div class="box"><div style="margin-bottom:8px">${G.party.map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="EQM='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div>
  <b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}</div>
  ${m.merc?'<p class="small" style="margin-top:6px;color:#e8a49a">Mercenaries bring their own gear. It can\'t be changed.</p>':''}
  <div class="inv" style="grid-template-columns:repeat(3,84px)">${['weapon','body','acc'].map(slotT).join('')}</div>
  <p class="small" style="margin-top:10px">HP ${d.hp} · Mind ${d.mind}${d.sp?` · Spirit ${d.sp}`:''} · Turn speed ${d.spd}${d.dmgB?` · +${d.dmgB} dmg`:''}</p></div>
  <div class="box"><b>Bag</b> <span class="small">· ${G.items.length} items · hover to compare, click to equip on ${m.name.split(' ')[0]}</span>
  <div class="inv">${G.items.length?G.items.map((id,i)=>tileItem(id,i,m)).join(''):'<p class="small">Empty. Buy gear at the General Store or a black market.</p>'}</div></div></div>`;
 const mats=Object.entries(G.mats).filter(([k,n])=>n>0);
 const matv=`<div class="box"><b>Materials</b> <span class="small">· hover for where they come from</span><div class="inv">${mats.length?mats.map(([k,n])=>tileMat(k,n)).join(''):'<p class="small">None yet. Monsters drop ingredients.</p>'}</div></div>`;
 return `<h2>Inventory</h2><div style="margin:10px 0">${T('gear','Gear')}${T('mats','Materials')}</div>${INV==='gear'?gear:matv}`;
}
function equip(i){const m=G.party.find(x=>x.id===EQM);if(m.merc){toast('Mercenaries use their own gear.');return;}const id=G.items[i];const sl=ITEMS[id].slot;G.items.splice(i,1);if(m[sl]&&m[sl]!=='wool')G.items.push(m[sl]);m[sl]=id;save();page();}
function unequip(sl){const m=G.party.find(x=>x.id===EQM);if(m.merc)return;if(m[sl]&&m[sl]!=='wool')G.items.push(m[sl]);m[sl]=sl==='body'?'wool':null;save();page();}
// ======================= SHOPS =======================
const back=`<button onclick="page('explore')" style="margin-left:10px">Back</button>`;
function buyTile(id,p){const isItem=!!ITEMS[id];const price=`<span class="p">£${p}</span>`;
 const t=isItem?tileItem(id,null,null,price):tileMat(id,G.mats[id]||null,price);
 return t.replace('<div class="tile',`<div onclick="${isItem?`buyItem('${id}',${p})`:`buyMat('${id}',${p})`}" class="tile${G.money<p?' dis':''}`);}
function pShop(){return `<h2>General Store</h2><p class="small">${REGIONS[G.region].n} · <span class="money">£${G.money}</span> · click to buy ${back}</p>
 <div class="box" style="margin-top:10px"><div class="inv">${Object.entries(SHOP).map(([id,p])=>buyTile(id,p)).join('')}</div></div>`;}
function buyItem(id,p){if(G.money<p)return;G.money-=p;G.items.push(id);save();toast(`Bought ${ITEMS[id].n}. It's in your Inventory.`);page();}
function buyMat(k,p){if(G.money<p)return;G.money-=p;addMat(k);save();toast(`Bought ${MATS[k].n}.`);page();}
function pApoth(){return `<h2>Apothecary</h2><p class="small">Every potion needs Purified Water. The rest comes from monsters, gatherings and black markets. <span class="money">£${G.money}</span> ${back}</p>
 <div class="box" style="margin-top:10px"><div class="inv">${buyTile('water',MATS.water.price)}</div></div>`;}
// ---- venues: scene, rotating stock, ally requests ----
let VEN=null;
function hashS(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h;}
function seeded(seed){let s=seed>>>0;return ()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
const rotation=()=>Math.floor(Date.now()/ROT);
function venueStock(k){const v=VENUES[k],r=seeded(hashS(k)+rotation()*977),keys=Object.keys(v.pool).map(x=>[x,r()]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);return keys.slice(0,6);}
function allyOffers(k){const v=VENUES[k];if(!v.allies)return [];const r=seeded(hashS(k+'a')+rotation()*131);const out=[];
 const want=Object.keys(MATS).filter(x=>!MATS[x].char&&!MATS[x].price&&!VENUES[k].pool[x]);
 for(let i=0;i<2;i++){const p=v.allies[Math.floor(r()*v.allies.length)];const nm=NAMES[Math.floor(r()*NAMES.length)];
  const mat=want[Math.floor(r()*want.length)];
  out.push({id:`${k}:${rotation()}:${i}`,p,name:nm,price:40+Math.floor(r()*5)*10,mat,dig:20+Math.floor(r()*40),look:{coat:COATS2[Math.floor(r()*COATS2.length)],trim:TRIMS2[Math.floor(r()*TRIMS2.length)],hat:HATS2[Math.floor(r()*HATS2.length)],hair:HAIRS[Math.floor(r()*HAIRS.length)],skin:SKINS[Math.floor(r()*SKINS.length)],long:r()<.5?1:0}});}
 return out;}
function pVenue(){const v=VENUES[VEN],gather=v.kind==='gather',stock=venueStock(VEN),next=(rotation()+1)*ROT;
 const say=v.say[rotation()%v.say.length];AFTER.push(()=>drawVenue(VEN));
 const forms=Object.entries(v.formulas||{}).map(([f,p])=>formulaRow(f,p)).join('');
 const sell=gather?Object.entries(G.mats).filter(([k,n])=>n>0&&MATS[k].char).map(([k,n])=>`<div class="item"><span>${MATS[k].n} ×${n}</span><button onclick="sellChar('${k}')">Sell £${MATS[k].sell}</button></div>`).join(''):'';
 const allies=gather?allyOffers(VEN).map(o=>{const done=G.deals[o.id];const P=PATHS[o.p];const ok=G.money>=o.price&&hasMat(o.mat)&&G.party.length<3;
  return `<div class="item"><span><span style="color:#e8e2d4">${o.name}</span>, a Sequence 9 ${P.seq[0]}<br><span class="small">"I'll join you for £${o.price} and one ${MATS[o.mat].n}." · ${o.dig}% digested · you have ${G.mats[o.mat]||0}</span></span>${done?'<span class="small">agreed</span>':`<button ${ok?'':'disabled'} onclick="makeDeal('${o.id}')">Agree</button>`}</div>`;}).join(''):'';
 return `<h2>${v.n}</h2><p class="small"><span class="money">£${G.money}</span> · New stock and requests in <span data-until="${next}">…</span> ${back}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">${v.host}:</span> ${say}</div>
 <div class="grid2" style="margin-top:12px;grid-template-columns:${gather?'1fr 1fr':'1fr'}">
  <div class="box"><b>For sale</b> <span class="small">· click to buy</span><div class="inv">${stock.map(id=>buyTile(id,v.pool[id])).join('')}</div>${forms?`<h3>Formulas</h3>${forms}`:''}</div>
  ${gather?`<div class="box"><b>Requests</b><p class="small">Beyonders looking for a partner. Make the deal and they join your party for good.</p>${allies}${G.party.length>=3?'<p class="small" style="color:#e8a49a">Your party is full.</p>':''}
   <h3>Sell characteristics</h3><p class="small">Only gatherings buy Beyonder Characteristics.</p>${sell||'<p class="small">You have none.</p>'}</div>`:''}</div>`;}
function formulaRow(f,p){const path=f.replace(/\d/g,''),s=+f.slice(-1);const nm=PATHS[path].seq[seqIdx(s)];
 return `<div class="item"><span>${nm} formula <span class="small">· ${PATHS[path].n} Seq ${s}</span></span>${G.formulas[f]?'<span class="small">known</span>':`<button ${G.money<p?'disabled':''} onclick="buyFormula('${f}',${p})">£${p}</button>`}</div>`;}
function buyFormula(f,c){if(G.money<c)return;G.money-=c;G.formulas[f]=1;save();const path=f.replace(/\d/g,'');toast(`You learned the ${PATHS[path].seq[seqIdx(+f.slice(-1))]} formula.`);page();}
function sellChar(k){if(!hasMat(k))return;G.mats[k]--;G.money+=MATS[k].sell;save();page();}
function makeDeal(id){const o=allyOffers(VEN).find(x=>x.id===id);if(!o||G.party.length>=3||G.money<o.price||!hasMat(o.mat))return;
 G.money-=o.price;G.mats[o.mat]--;G.deals[id]=1;G.merc++;
 const m={id:'a'+G.merc,name:o.name,ally:1,look:o.look,weapon:rand(['cane','knife','revolver']),body:'wool',acc:null,path:o.p,seq:9,dig:o.dig,st:{phy:3,end:3,mnd:3,spi:0,spd:3}};
 const c=capsOf(m);for(const k in STATS)m.st[k]=Math.max(0,c[k]-1-Math.random());
 G.party.push(m);save();toast(`${o.name} the ${PATHS[o.p].seq[0]} joins your party.`);page();}
// ======================= CONNECTIONS =======================
function offerOK(o){if(!o.req)return true;if(o.req==='beyonder')return isBeyonder();if(o.req==='dig50')return isBeyonder()&&me().dig>=50;return true;}
function pPeople(){
 return `<h2>Connections</h2><p class="small">People open doors: potion formulas, gatherings and black markets. Use <span style="color:#e8e2d4">Ask around</span> to hear about them; each wants something before they'll talk to you.</p>
 <div class="grid2" style="margin-top:12px">${Object.entries(CONTACTS).map(([k,c])=>{const met=G.met[k];const reg=Object.values(REGIONS).find(r=>r.contacts.includes(k)).n;
 return `<div class="box ${met?'':'lock'}"><b style="color:${met?'#c9a24a':'#5a5262'}">${met?c.n:'Unknown contact'}</b><div class="small">${met?c.role:`Somewhere in ${reg}`}</div>
 ${met?`<p class="small" style="margin:6px 0">${c.meet}</p>${c.offers.map(o=>offerRow(o)).join('')}`:`<p class="small" style="margin-top:6px">${c.hint}</p>`}</div>`;}).join('')}</div>`;
}
function offerRow(o){const ok=offerOK(o);
 if(o.kind==='formula')return formulaRow(o.f,o.price);
 const v=VENUES[o.id];if(G.unlocked[o.id])return `<div class="item"><span>${v.n}</span><span class="small">open · ${REGIONS[v.region].n}</span></div>`;
 return `<div class="item"><span>${v.n}${ok?'':`<br><span class="small">${o.reqd}</span>`}</span><button ${ok?'':'disabled'} onclick="unlockVenue('${o.id}')">${ok?'Get access':'Locked'}</button></div>`;
}
function unlockVenue(id){G.unlocked[id]=1;save();toast(`${VENUES[id].n} is now open in ${REGIONS[VENUES[id].region].n}.`);page();}
// ======================= POTIONS =======================
let PM='me';
function pPotion(){
 const m=G.party.find(x=>x.id===PM&&!x.merc)||me();PM=m.id;const target=m.path?(m.seq===9?8:null):9;
 const opts=target===null?[]:m.path?[m.path]:PK;
 const chance=!m.path?100:m.dig>=100?100:Math.round(30+m.dig*.6);
 return `<h2>Potions</h2><p class="small">Each potion needs its novel main ingredients (or a matching Beyonder Characteristic), Purified Water, and one monster drop. You also need the formula. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:10px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="PM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <p>${m.name}: ${seqLabel(m)}${m.path?` · ${Math.floor(m.dig)}% digested`:''}</p>
 ${target===null?'<p class="small">Sequence 7 potions are not in the game yet.</p>':`<p class="small">${m.path?`Success chance: <span style="color:${chance>=100?'#8ff0a0':'#e8a49a'}">${chance}%</span>. Digest fully for a guaranteed advance. Failing wastes the ingredients and half your digestion.`:'Choosing a pathway is permanent. The first potion always works, but your stat caps only rise a little until you digest it.'}</p>`}
 <div class="grid3" style="margin-top:12px">${opts.map(k=>{const p=PATHS[k],f=k+target,r=RECIPE[f],known=G.formulas[f],ch='c_'+f;
  const mainOK=Object.keys(r.main).every(x=>hasMat(x))||hasMat(ch);const ok=mainOK&&hasMat('water')&&hasMat(r.extra);
  const line=(x,txt)=>`<div class="small" style="color:${hasMat(x)?'#8ff0a0':'#e8a49a'}">${hasMat(x)?'✓':'✗'} ${txt}</div>`;
  return `<div class="box"><b style="color:#c9a24a">${p.seq[seqIdx(target)]}</b><div class="small">${p.n} Pathway · Sequence ${target}</div><p class="small" style="margin:6px 0">${p.d[seqIdx(target)]}</p>
  <p class="small">Peak: ${Object.entries(p.caps[seqIdx(target)]).map(([s,v])=>`${STATS[s]} ${v}`).join(' · ')}</p>
  ${known?`<div class="small" style="color:#e8e2d4;margin-top:6px">Main</div>${Object.entries(r.main).map(([x,t])=>line(x,t)).join('')}<div class="small">or ${hasMat(ch)?'✓':'✗'} ${MATS[ch].n}</div>
  <div class="small" style="color:#e8e2d4;margin-top:6px">Also</div>${line('water','Purified Water')}${line(r.extra,MATS[r.extra].n)}
  <button style="margin-top:10px" ${ok?'':'disabled'} class="${ok?'gold':''}" onclick="drink('${f}')">Drink</button>`:'<p class="small" style="color:#e8a49a">Formula unknown. Contacts and gatherings sell formulas.</p>'}</div>`;}).join('')}</div>`;
}
function drink(f){const m=G.party.find(x=>x.id===PM);const r=RECIPE[f],path=f.replace(/\d/g,''),s=+f.slice(-1),ch='c_'+f;
 if(Object.keys(r.main).every(x=>hasMat(x)))Object.keys(r.main).forEach(x=>G.mats[x]--);else G.mats[ch]--;G.mats.water--;G.mats[r.extra]--;
 const chance=!m.path?100:m.dig>=100?100:30+m.dig*.6;
 if(Math.random()*100>=chance){m.dig=Math.floor(m.dig/2);save();toast(`The potion burns. ${m.name} barely keeps control. Ingredients lost, digestion halved.`);page();return;}
 m.path=path;m.seq=s;m.dig=0;{const c=capsOf(m);for(const k in STATS)m.st[k]=Math.max(m.st[k],Math.floor(c[k]*.7*10)/10);}save();toast(`${m.name} is now a ${PATHS[path].seq[seqIdx(s)]}. New skills: ${PATHS[path].sk[seqIdx(s)].map(x=>SKILLS[x].n).join(', ')}.`);page('party');}
// ======================= INDEX =======================
let IDX='paths';
function pIndex(){
 const T=(id,n)=>`<span class="opt ${IDX===id?'on':''}" onclick="IDX='${id}';page()">${n}</span>`;let body='';
 if(IDX==='paths')body=Object.entries(PATHS).map(([k,p])=>`<div class="box" style="margin-bottom:12px"><h3 style="margin-top:0">${p.n} Pathway <span class="small">· ${p.alias}</span></h3>
  <div class="grid2" style="margin-top:8px;grid-template-columns:260px 1fr"><div class="seqs">${p.seq.map((s,i)=>`<span class="n">${9-i}</span><span class="${i>1?'lock':''}">${s}${i<2?' · <span class="small">in game</span>':''}</span>`).join('')}</div>
  <div class="small">${[9,8].map(s=>{const i=seqIdx(s),f=k+s;return `<span style="color:#e8e2d4">Seq ${s} ${p.seq[i]}:</span> ${p.d[i]}<br>Skills: ${p.sk[i].map(x=>`${SKILLS[x].n} (${SKILLS[x].tag})`).join(', ')}<br>Peak: ${Object.entries(p.caps[i]).map(([a,v])=>`${STATS[a]} ${v}`).join(' · ')}<br>Formula: ${Object.values(RECIPE[f].main).join(', ')} · Purified Water · ${MATS[RECIPE[f].extra].n}`;}).join('<br><br>')}</div></div></div>`).join('')+
  `<h3>Future pathways</h3><div class="grid4">${FUTURE.map(([p,s])=>`<div class="box small"><span style="color:#e8e2d4">${p}</span><br>Seq 9: ${s}</div>`).join('')}</div><p class="small" style="margin-top:8px">Sequence names, abilities and main ingredients from the Lord of the Mysteries wiki.</p>`;
 if(IDX==='stats')body=`<div class="grid3">${Object.keys(STATS).map(k=>`<div class="box"><b>${STATS[k]}</b><p class="small">${STATD[k]}</p><p class="small">Human cap ${HUMAN[k]}</p></div>`).join('')}
  <div class="box"><b>Caps and digestion</b><p class="small">Ordinary people are capped at 5 (Spirit 0). A potion lifts the caps a little at first; digesting it through fights and training raises them to the Sequence's peak. At 100% digestion your next potion can't fail.</p></div></div>`;
 if(IDX==='foes')body=`<div class="grid3">${Object.entries(MOBS).map(([k,m])=>{const seen=G.seen[k];const where=Object.values(REGIONS).filter(r=>r.locs.some(l=>(l.pool||[]).includes(k)||(l.boss||[]).includes(k)||Object.values(l.wmob||{}).includes(k))).map(r=>r.n).join(', ');
  const drops=(m.drop||[]).map(([d,c])=>`${MATS[d].n} ${Math.round(c*100)}%`).concat(m.rogue?['its pathway\'s Seq 9 Characteristic 50%']:[],m.char9?['a Seq 9 Characteristic 25%']:[],m.char8?['a Seq 8 Characteristic 50%']:[]);
  return `<div class="box"><b style="color:${seen?'#e8a49a':'#5a5262'}">${seen?m.n:'???'}</b>${m.boss?' <span class="small">Boss</span>':''}<div class="small">${where}${m.weather?` · ${m.weather.split(' ').map(w=>WEATHER[w].n).join('/')} only`:''}</div>
  ${seen?`<p class="small">HP ${m.hp} · Mind ${m.mind} · Atk ${m.atk} · Speed ${m.spd}${m.dodge?` · Dodge ${m.dodge}%`:''}</p><p class="small">Moves: ${[...new Set(m.moves)].map(x=>MOVES[x].n).join(', ')}</p><p class="small">Drops: ${drops.join(', ')||'—'} · £${m.gold}</p>`:'<p class="small">Not yet encountered.</p>'}</div>`;}).join('')}</div>`;
 if(IDX==='mats')body=`<div class="inv">${Object.keys(MATS).map(k=>tileMat(k,G.mats[k]||0,'',`<div class=small>Used in: ${Object.entries(RECIPE).filter(([f,r])=>r.main[k]||r.extra===k).map(([f])=>PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]).join(', ')||(k==='water'?'every potion':MATS[k].char?'its own potion':'—')}</div>`)).join('')}</div>`;
 if(IDX==='items')body=`<div class="inv">${Object.keys(ITEMS).map(k=>tileItem(k,null,null,`<span class="p">£${ITEMS[k].price}</span>`)).join('')}</div>`;
 if(IDX==='weather')body=`<div class="grid3">${Object.entries(WEATHER).map(([k,w])=>`<div class="box"><b>${w.n}</b><p class="small">${w.d||'No effects. The default.'}</p><p class="small">${Object.values(REGIONS).filter(r=>r.weather[k]).map(r=>`${r.n} ${r.weather[k]}%`).join(' · ')}</p></div>`).join('')}</div>`;
 if(IDX==='status')body=`<div class="grid3">${Object.values(STATUS).map(s=>`<div class="box"><span class="ic" style="border-color:${s.c};color:${s.c}">${s.g}</span> ${s.n}<p class="small">${s.d}</p></div>`).join('')}
  <div class="box"><b>Damage numbers</b><p class="small"><span style="color:${EL.phys}">Physical</span> · <span style="color:${EL.mind}">Mind</span> · <span style="color:${EL.spirit}">Spirit</span> · <span style="color:${EL.heal}">Heal</span>. The grey line lists modifiers.</p></div></div>`;
 return `<h2>Index</h2><div style="margin:10px 0">${T('paths','Pathways')}${T('stats','Stats')}${T('foes','Bestiary')}${T('mats','Materials')}${T('items','Equipment')}${T('weather','Weather')}${T('status','Status effects')}</div>${body}`;
}

// ======================= BATTLE =======================
let B=null;
function rollWeather(R,loc){let r=Math.random()*100;const w={...R.weather};if(loc.foggy)w.fog=(w.fog||0)+14;for(const [k,c] of Object.entries(w)){if(r<c)return k;r-=c;}return 'clear';}
function startFight(locId){
 const R=REGIONS[G.region],loc=R.locs.find(l=>l.id===locId);weather=rollWeather(R,loc);SCENE=loc.scene||'street';
 let list=loc.boss?[...loc.boss]:Array.from({length:loc.cnt[0]+(Math.random()*(loc.cnt[1]-loc.cnt[0]+1)|0)},()=>rand(loc.pool));
 const wm=loc.wmob&&loc.wmob[weather];if(wm)list[list.length-1]=wm;
 for(const k in U)delete U[k];
 B={loc,round:0,order:[],oi:-1,actor:null,sel:null,ai:0,busy:false,over:null,target:null,P:{},E:{},nums:[],loot:{money:0,mats:{}},hover:null};
 G.party.forEach((m,i)=>{const d=derived(m);U[m.id]=partyUnit(m,i);B.P[m.id]={...d,m,hp:d.hp,max:d.hp,mind:d.mind,mmax:d.mind,sp:d.sp,msp:d.sp,fx:{},used:{},took:{}};});
 const slots=[[690,506],[820,516],[950,502]];
 list.forEach((id,i)=>{const M=MOBS[id],key='e'+i;G.seen[id]=1;let n=M.n,path=null,look={...M.look};
  if(M.rogue){path=rand(PK);n=`Rogue ${PATHS[path].seq[0]}`;look.eye=PATHS[path].eye;look.coat=rand(COATS2);}
  U[key]=Object.assign({x:slots[i][0],y:slots[i][1],flip:1,key},look);
  B.E[key]={id,n,path,hp:M.hp,max:M.hp,mind:M.mind,mmax:M.mind,atk:M.atk,spd:M.spd,boss:M.boss,dodge:M.dodge||0,moves:[...M.moves],fx:{},q:[rand(M.moves),rand(M.moves)]};});
 B.target='e0';setMode('battle');
 banner(`${loc.n}${weather!=='clear'?` · ${WEATHER[weather].n}`:''}`,weather==='crimson'?'#ff5060':weather==='clear'?'#c9a24a':'#c8d0e0');
 newRound();
}
const aliveE=()=>Object.keys(B.E).filter(k=>B.E[k].hp>0&&!B.E[k].gone);
const aliveP=()=>Object.keys(B.P).filter(k=>B.P[k].hp>0);
const isFoe=k=>!!(B&&B.E[k]);
const ST=k=>isFoe(k)?B.E[k]:B&&B.P[k];
const NM=k=>isFoe(k)?B.E[k].n:B.P[k].m.name;
function newRound(){B.round++;B.order=[...aliveP(),...aliveE()].map(k=>[k,ST(k).spd+Math.random()*4]).sort((a,b)=>b[1]-a[1]).map(a=>a[0]);B.oi=-1;nextTurn();}
async function nextTurn(){
 if(B.over)return;B.actor=null;B.sel=null;
 for(;;){B.oi++;if(B.oi>=B.order.length)return endRound();
  const k=B.order[B.oi],st=ST(k);if(!st||st.hp<=0||st.gone)continue;
  if(st.fx.panic){delete st.fx.panic;num(k,isFoe(k)?'Skips turn':'Panicked','#c8a0ff');render();await wait(650);continue;}
  if(isFoe(k)){B.busy=true;render();await enemyAct(k);B.busy=false;if(checkEnd())return;continue;}
  B.actor=k;B.ai=0;B.busy=false;if(!aliveE().includes(B.target))B.target=aliveE()[0];render();return;}
}
function endRound(){
 for(const p of Object.values(B.P))if(p.hp>0)p.sp=Math.min(p.msp,p.sp+3);
 for(const e of [...Object.values(B.E),...Object.values(B.P)])for(const s of ['revealed','exposed','blind','taunt','rage'])if(e.fx[s]&&--e.fx[s]<=0)delete e.fx[s];
 newRound();
}
function checkEnd(){if(!aliveE().length){B.over='win';victory();return true;}if(!aliveP().length){B.over='lose';defeat();return true;}return false;}
function num(k,txt,col,sub,big){const u=U[k];if(!u)return;const h=head(u);B.nums.push({x:h.x+(Math.random()-.5)*30,y:h.y-10,txt,col,sub,life:70,big});}
function hitChance(base,kind,tg,src){let c=base+(src&&B.P[src]?B.P[src].accB:0);
 if(weather==='fog')c-=kind==='gun'?25:15;if(weather==='rain'&&kind==='gun')c-=20;if(weather==='storm'&&kind==='gun')c-=25;
 if(isFoe(tg)&&B.E[tg].fx.revealed)c+=15;if(isFoe(tg)&&B.E[tg].dodge)c-=B.E[tg].dodge;return Math.max(5,Math.min(100,c));}
const roll=c=>Math.random()*100<c;
function calc(base,el,kind,tg,src,scale){let v=base;const sub=[];const S=src&&B.P[src];
 if(S){if(el==='phys')v+=S.phyB*(scale==='phy'?1.5:1)+S.dmgB;else v*=S.spiM;if(S.fx.rage){v*=1.3;sub.push('+30% rage');}}
 if(el==='phys'&&weather==='rain'&&(kind==='blade'||kind==='blunt')){v*=1.2;sub.push('+20% rain');}
 if(el==='mind'&&weather==='fog'){v*=1.3;sub.push('+30% fog');}
 if(weather==='storm'){v*=1.15;sub.push('+15% storm');}
 if(src&&isFoe(src)&&weather==='crimson'){v*=1.25;sub.push('+25% moon');}
 if(src&&isFoe(src)&&B.E[src].fx.enraged){v*=1.3;sub.push('+30% rage');}
 const T=ST(tg);if(T.fx.exposed){v*=1.25;sub.push('+25% exposed');}if(T.fx.guard&&el==='phys'){v*=.5;sub.push('−50% guard');}
 if(B.P[tg]){const d=el==='phys'?T.defP:T.defM;if(d>.01){v*=1-d;sub.push(`−${Math.round(d*100)}% ${el==='phys'?'END':'MND'}`);}}
 return {v:Math.max(1,Math.round(v)),sub:sub.join(' ')};}
function queue(tg,vals){U[tg]._dmgQ=vals;}
function hurtHook(u,d,col){const q=u._dmgQ;const v=q&&q.length?q.shift():null;if(v===null)return;applyHit(u.key,v);}
function applyHit(k,v){
 const st=ST(k);if(!st)return;
 if(v.txt){num(k,v.txt,'#9a96a4');render();return;}
 if(st.fx.ward&&v.h){const a=Math.min(st.fx.ward,v.h);st.fx.ward-=a;v.h-=a;if(!st.fx.ward)delete st.fx.ward;if(a)num(k,'Ward −'+a,'#c4ecff');}
 if(v.h){st.hp=Math.max(0,st.hp-v.h);U[k].hurt=16;num(k,String(v.h),EL[v.el||'phys'],v.sub,1);if(st.fx.guard)delete st.fx.guard;if(st.took)st.took.hp=1;}
 if(v.m){st.mind=Math.max(0,st.mind-v.m);if(!v.h)U[k].hurt=10;num(k,String(v.m),EL.mind,v.h?'':v.sub,!v.h);if(st.took)st.took.mind=1;}
 if(st.hp<=0){if(isFoe(k)){st.gone=1;U[k].dying=1;}else U[k].down=1;}
 else if(st.mind<=0){if(isFoe(k)){st.gone=1;st.fled=1;U[k].dying=1;num(k,'Flees!',EL.mind);}else{st.fx.panic=1;st.mind=Math.round(st.mmax*.5);num(k,'Panic!',EL.mind);}}
 if(isFoe(k)&&st.boss&&!st.fx.enraged&&st.hp>0&&st.hp<st.max/2){st.fx.enraged=1;st.moves.push('wave','wave');banner(`${st.n} loses control!`,'#ff3040');shakeT=20;}
 render();
}
function actorSkills(){const m=B.P[B.actor].m;return skillsOf(m).map(s=>s==='atk'?{...ITEMS[m.weapon],id:'atk',w:m.weapon,sp:0,tg:'foe',d:itemDesc(m.weapon)}:{id:s,...SKILLS[s]});}
function pickSkill(i){if(!B||B.busy||B.over||!B.actor)return;const a=actorSkills()[i];if(!a||B.P[B.actor].sp<a.sp)return;
 if(a.tg==='self'||a.tg==='foes'||a.tg==='party'){B.ai=i;return perform(a,a.tg==='foes'?(aliveE().includes(B.target)?B.target:aliveE()[0]):B.actor);}
 const list=a.tg==='ally'?aliveP():aliveE();const start=a.tg==='ally'?list.indexOf(B.actor):list.indexOf(B.target);
 B.sel={a,list,i:Math.max(0,start)};B.ai=i;render();}
function moveSel(d){if(!B.sel)return;B.sel.i=(B.sel.i+d+B.sel.list.length)%B.sel.list.length;render();}
function confirmSel(k){if(!B.sel)return;const tg=k||B.sel.list[B.sel.i];const a=B.sel.a;B.sel=null;if(isFoe(tg))B.target=tg;perform(a,tg);}
function mkHits(h,tg,k){return Array.from({length:h.n||1},()=>{if(!roll(hitChance(h.acc,h.el==='phys'?'blade':'mind',tg,k)))return {txt:h.el==='phys'?'Miss':'Resisted'};const c=calc(h.base,h.el,'',tg,k,h.sc);return h.el==='mind'?{m:c.v,sub:c.sub}:{h:c.v,el:h.el,sub:c.sub};});}
function playVfx(kind,src,dst){
 const h=head(dst);
 switch(kind){
  case 'melee':melee(src,dst,'knife');return 1000;
  case 'mind':anim(src,'mind',110);mindThread(src,dst);return 1900;
  case 'divine':anim(src,'cast',140);divine(dst);return 2300;
  case 'eye':anim(src,'cast',50);P({kind:'eye',x:h.x,y:h.y-30,life:60,col:'#c9a24a'});return 900;
  case 'ring':P({kind:'ring',x:src.x,y:src.y,life:30,col:'#8ab8e8'});return 600;
  case 'roar':anim(src,'curse',50);shakeT=8;for(let i=0;i<3;i++)P({kind:'ring',x:src.x,y:src.y-80,life:30+i*10,col:'#ff9a3c'});return 800;
  case 'motes':anim(src,'mind',60);for(let i=0;i<24;i++)P({kind:'mote',x:h.x+(Math.random()-.5)*60,y:h.y+60+Math.random()*60,vy:-1-Math.random(),life:60,col:'#8ff0a0'});return 1000;
  case 'wave':anim(src,'mind',80);for(let i=0;i<4;i++)setTimeout(()=>P({kind:'ring',x:src.x,y:src.y-80,life:50,col:'#c8a0ff'}),i*150);return 1200;
  case 'song':anim(src,'cast',90);for(let i=0;i<14;i++)P({kind:'mote',x:src.x+(Math.random()-.2)*300,y:src.y-120-Math.random()*60,vx:1.5,vy:-.4,life:80,col:'#a0b0ff'});return 1300;
  case 'door':anim(src,'cast',60);for(let i=0;i<18;i++)P({kind:'mote',x:h.x-20+(i%2)*40,y:h.y+i*8,vy:-.3,life:50,col:'#b0e0ff'});return 900;
  case 'spark':anim(src,'cast',50);setTimeout(()=>{flash=.5;flashCol='200,220,255';shakeT=6;for(let i=0;i<20;i++)P({kind:'mote',x:h.x,y:h.y+40,vx:(Math.random()-.5)*6,vy:(Math.random()-.5)*6,life:25,col:'#f0f4ff'});},500);return 1000;
  case 'flash':anim(src,'cast',50);setTimeout(()=>{flash=.9;flashCol='255,255,240';},400);return 900;
  case 'cards':anim(src,'throw',60,{rel:20});for(let i=0;i<3;i++)setTimeout(()=>{for(let j=0;j<6;j++)P({kind:'mote',x:src.x+(dst.x-src.x)*(j/6),y:src.y-110+(dst.y-src.y)*(j/6),life:12+j*2,col:'#f0e8d8'});},300+i*180);return 1100;
  case 'trap':anim(src,'lunge',40,{dist:0});for(let i=0;i<10;i++)P({kind:'mote',x:dst.x+(Math.random()-.5)*60,y:dst.y-4,vy:-.3,life:50,col:'#a08060'});return 800;
 }return 600;}
async function perform(a,tg){
 const k=B.actor,p=B.P[k];B.busy=true;p.sp-=a.sp;render();const src=U[k],dst=U[tg];
 if(a.id==='atk'){const Wp=ITEMS[a.w];p.used.atk=1;
  const vals=Array.from({length:Wp.shots||1},()=>{if(!roll(hitChance(Wp.acc,Wp.kind,tg,k)))return {txt:'Miss'};const c=calc(Wp.dmg,'phys',Wp.kind,tg,k);const o={h:c.v,el:'phys',sub:c.sub};if(Wp.mindHit)o.m=Wp.mindHit;return o;});
  queue(tg,vals);if(Wp.fx==='gun'){revolver(src,dst);await wait(1150);}else{melee(src,dst,Wp.fx);await wait(1000);}}
 else{
  if(a.id!=='guard'&&a.id!=='patch')p.used.skill=(p.used.skill||0)+1;
  const tgs=a.tg==='foes'?aliveE():a.tg==='party'?aliveP():[tg];
  if(a.special==='trap'){B.E[tg].fx.trap=calc(10,'phys','trap',tg,k,'phy').v;await wait(playVfx('trap',src,dst));num(tg,'Trap set','#d8b070');}
  else{
   const hits=a.hit?tgs.map(t=>mkHits(a.hit,t,k)):null;const queued=a.hit&&(a.vfx==='melee'||a.vfx==='mind');
   if(queued)queue(tgs[0],hits[0]);
   await wait(playVfx(a.vfx,src,dst));
   tgs.forEach((t,i)=>{if(hits&&!(queued&&i===0))hits[i].forEach(v=>applyHit(t,v));
    const S=ST(t);if(!S||S.gone||S.hp<=0)return;
    for(const st of [a.st,a.also].filter(Boolean)){if(st.ch&&Math.random()>st.ch){num(t,'Resisted','#9a96a4');continue;}S.fx[st.k]=Math.max(S.fx[st.k]||0,st.v);num(t,st.lab||STATUS[st.k].n,STATUS[st.k].c);}
    if(a.heal){if(a.heal.hp){S.hp=Math.min(S.max,S.hp+a.heal.hp);num(t,'+'+a.heal.hp,EL.heal,'HP');}if(a.heal.mind){S.mind=Math.min(S.mmax,S.mind+a.heal.mind);num(t,'+'+a.heal.mind,EL.mind,'Mind');}}});
   if(a.money&&hits&&hits[0].some(v=>v.h)){const g=2+(Math.random()*4|0);B.loot.money+=g;num(k,`+£${g}`,'#e0c870');}
  }
 }
 render();B.busy=false;if(checkEnd())return;nextTurn();
}
async function enemyAct(k){
 const e=B.E[k],mv=e.q.shift();e.q.push(rand(e.moves));const M=MOVES[mv];const src=U[k];
 if(e.fx.trap){const d=e.fx.trap;delete e.fx.trap;shakeT=8;for(let i=0;i<16;i++)P({kind:'mote',x:src.x,y:src.y-20,vx:(Math.random()-.5)*5,vy:-2-Math.random()*3,g:.15,life:35,col:'#c8a070'});
  applyHit(k,{h:d,el:'phys',sub:'trap'});num(k,'Trapped!','#d8b070');await wait(900);return;}
 if(M.self){e.fx.ward=(e.fx.ward||0)+8;P({kind:'ring',x:src.x,y:src.y,life:30,col:'#c4ecff'});num(k,'Ward','#c4ecff');await wait(700);return;}
 const taunter=aliveP().find(x=>B.P[x].fx.taunt);
 const targets=M.all?aliveP():[taunter||rand(aliveP())];if(!targets[0])return;
 const vals=targets.map(tk=>{const tp=B.P[tk];if(tp.fx.sense){delete tp.fx.sense;return {txt:'Dodged!'};}
  const hc=(weather==='fog'?75:90)-(e.fx.blind?30:0)-tp.spd*.6;if(!roll(hc))return {txt:'Miss'};const c=calc(e.atk*M.m,M.el,'',tk,k);
  if(M.el==='mind')return {m:c.v,sub:c.sub};const o={h:c.v,el:'phys',sub:c.sub};if(M.mind)o.m=Math.round(e.atk*M.mind);return o;});
 if(M.el==='mind'){if(!src.hound&&!src.model)anim(src,'curse',100);queue(targets[0],[vals[0]]);curse(src,U[targets[0]]);await wait(1350);targets.slice(1).forEach((tk,i)=>applyHit(tk,vals[i+1]));await wait(400);}
 else{queue(targets[0],[vals[0]]);melee(src,U[targets[0]],'knife');await wait(1000);}
}
function victory(){
 const mult=weather==='crimson'?2:1;
 for(const e of Object.values(B.E)){const M=MOBS[e.id];B.loot.money+=M.gold*mult;
  for(const [m,c] of M.drop||[])if(Math.random()<c)B.loot.mats[m]=(B.loot.mats[m]||0)+mult;
  const chars=[[e.path&&'c_'+e.path+'9',.5],[M.char9&&'c_'+rand(PK)+'9',M.char9],[M.char8&&'c_'+rand(PK)+'8',M.char8]];
  for(const [id,c] of chars)if(id&&Math.random()<c)B.loot.mats[id]=(B.loot.mats[id]||0)+1;}
 G.money+=B.loot.money;for(const [m,n] of Object.entries(B.loot.mats))addMat(m,n);G.wins++;G.wr[G.region]=(G.wr[G.region]||0)+1;G.locw[B.loc.id]=(G.locw[B.loc.id]||0)+1;
 const lines=[];for(const p of Object.values(B.P)){const m=p.m;if(m.merc)continue;const g={};
  if(p.used.atk)g.phy=grow(m,'phy',.25);if(p.took.hp)g.end=grow(m,'end',.2);if(p.took.mind)g.mnd=grow(m,'mnd',.2);if(p.used.skill)g.spi=grow(m,'spi',.15);g.spd=grow(m,'spd',.1);
  const dg=digest(m,(B.loc.boss?10:6)+Math.min(6,(p.used.skill||0)*2));
  const parts=Object.entries(g).filter(([s,v])=>v>0).map(([s,v])=>`${STATS[s]} +${v.toFixed(2)}`);if(dg)parts.push(`digestion +${dg}%`);
  if(parts.length)lines.push(`<span style="color:#c9a24a">${m.name}</span> <span class="small">${parts.join(' · ')}</span>`);}
 save();
 setTimeout(()=>{$('bresult').style.display='flex';$('bresult').innerHTML=`<div class="box"><h2>Victory</h2><p class="money">+£${B.loot.money}</p><p>${Object.entries(B.loot.mats).map(([m,n])=>`${MATS[m].n} ×${n}`).join('<br>')||'<span class="small">No materials this time.</span>'}</p>${lines.length?`<div style="margin-top:10px;font-size:13px">${lines.join('<br>')}</div>`:''}<button class="gold" style="margin-top:14px" onclick="page('explore')">Continue</button></div>`;},1200);
}
function defeat(){const lost=Math.min(G.money,Math.round(G.money*.25));G.money-=lost;save();
 setTimeout(()=>{$('bresult').style.display='flex';$('bresult').innerHTML=`<div class="box"><h2 style="color:#e8a49a">Defeated</h2><p>You wake up somewhere safe, pockets lighter.</p><p class="money">−£${lost}</p><button style="margin-top:12px" onclick="page('explore')">Continue</button></div>`;},1200);}

// ----- battle HUD -----
const bar=(c,v,m,thin)=>`<div class="bar ${c} ${thin?'thin':''}"><i style="width:${Math.max(0,v/m*100)}%"></i></div>`;
const icons=st=>Object.entries(st.fx).filter(([s,v])=>STATUS[s]&&v).map(([s,v])=>`<span class="ic" title="${STATUS[s].n}: ${STATUS[s].d}" style="border-color:${STATUS[s].c};color:${STATUS[s].c}">${STATUS[s].g}${typeof v==='number'&&v>1&&s!=='trap'&&s!=='ward'?`<sub>${v}</sub>`:''}</span>`).join('');
function cardHTML(k){if(!k||!ST(k))return '';const st=ST(k),foe=isFoe(k);
 const sub=foe?(st.fx.revealed?`Next: ${MOVES[st.q[0]].g} ${MOVES[st.q[0]].n}`:'Next: ?'):seqLabel(st.m);
 return `<div class="nm"><b>${NM(k)}</b><span>${sub}</span></div>${bar('hp',st.hp,st.max)}<div class="row2"><span>HP</span><span>${st.hp}/${st.max}</span></div>
 ${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>Mind</span><span>${st.mind}/${st.mmax}</span></div>
 ${!foe&&st.msp?`${bar('sp',st.sp,st.msp,1)}<div class="row2"><span>Spirit</span><span>${st.sp}/${st.msp}</span></div>`:''}<div class="icons">${icons(st)}</div>`;}
function render(){
 if(!B||MODE!=='battle')return;const selK=B.sel?B.sel.list[B.sel.i]:null;
 const ally=selK&&!isFoe(selK)?selK:(B.hover&&!isFoe(B.hover)?B.hover:B.actor||aliveP()[0]);
 const foe=selK&&isFoe(selK)?selK:(B.hover&&isFoe(B.hover)&&aliveE().includes(B.hover)?B.hover:aliveE().includes(B.target)?B.target:aliveE()[0]);
 $('cardL').innerHTML=cardHTML(ally);$('cardR').innerHTML=cardHTML(foe);$('cardR').style.display=foe?'':'none';
 $('order').innerHTML=B.order.filter(k=>ST(k)&&ST(k).hp>0&&!ST(k).gone).map(k=>`<div class="${isFoe(k)?'foe':'ally'} ${B.order[B.oi]===k?'now':''} ${B.order.indexOf(k)<B.oi?'done':''}">${NM(k).split(' ')[0]}</div>`).join('');
 $('wx').style.display=weather==='clear'?'none':'';$('wx').innerHTML=`${WEATHER[weather].n} · ${WEATHER[weather].d}`;
 const SK=$('skills');if(B.over||!B.actor){SK.innerHTML='';$('hint').textContent='';return;}
 SK.innerHTML=actorSkills().map((a,i)=>`<button class="sk ${B.ai===i?'foc':''}" ${B.busy||B.P[B.actor].sp<a.sp?'disabled':''} onclick="pickSkill(${i})" onmouseenter="tipSkill(event,${i})" onmouseleave="tip.style.display='none'"><span class="k">${i+1}</span>${a.n}<span class="c ${a.sp?'':'free'}">${a.sp?a.sp+' SP':'free'}</span><span class="tg">${a.tag}</span></button>`).join('');
 $('hint').textContent=B.sel?`${B.sel.a.n} → choose ${B.sel.a.tg==='ally'?'an ally':'a target'}`:`${NM(B.actor)}'s turn`;
}
const tip=$('tip');
function tipSkill(ev,i){const a=actorSkills()[i];tip.innerHTML=`<b>${a.n}</b><div class="small" style="color:#c9a24a">${a.tag}</div><div class="small">${a.d}</div>`;const r=ev.currentTarget.getBoundingClientRect();tip.style.display='block';tip.style.left=r.left+'px';tip.style.top=(r.top-84)+'px';}
addEventListener('keydown',ev=>{if(MODE!=='battle'||!B||B.over||B.busy||!B.actor)return;const K=ev.key,n=actorSkills().length;
 if(B.sel){if(K==='ArrowLeft'||K==='ArrowUp')moveSel(-1);else if(K==='ArrowRight'||K==='ArrowDown')moveSel(1);else if(K==='Enter'||K===' ')confirmSel();else if(K==='Escape'){B.sel=null;render();}else return;}
 else{if(K>='1'&&K<=String(n))pickSkill(+K-1);else if(K==='ArrowLeft'||K==='ArrowUp'){B.ai=(B.ai+n-1)%n;render();}else if(K==='ArrowRight'||K==='ArrowDown'){B.ai=(B.ai+1)%n;render();}else if(K==='Enter'||K===' ')pickSkill(B.ai);else return;}
 ev.preventDefault();});
function unitAt(ev){const r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
 for(const k in U){const u=U[k],st=ST(k);if(!st||st.gone||u.gone>=1)continue;const w=u.hound?90:55;if(Math.abs(x-u.x)<w&&y>u.y-(u.hound?190:230)&&y<u.y+12)return k;}return null;}
cv.addEventListener('click',ev=>{if(MODE!=='battle'||!B||B.over)return;const k=unitAt(ev);if(!k)return;if(B.sel){if(B.sel.list.includes(k))confirmSel(k);return;}if(isFoe(k)){B.target=k;render();}});
cv.addEventListener('mousemove',ev=>{if(MODE!=='battle'||!B)return;const k=unitAt(ev);if(k!==B.hover){B.hover=k;if(B.sel&&k&&B.sel.list.includes(k))B.sel.i=B.sel.list.indexOf(k);render();}
 if(!k){tip.style.display='none';return;}const st=ST(k),foe=isFoe(k);
 const info=foe?[`Attack ${st.atk} · Speed ${st.spd}${st.dodge?` · Dodge ${st.dodge}%`:''}`,st.fx.revealed?`Next: ${st.q.map(x=>MOVES[x].n).join(' → ')}`:'Next: ?','At 0 Mind it flees']:[seqLabel(st.m),`Turn speed ${st.spd}`,'At 0 Mind: panics, loses a turn'];
 tip.innerHTML=`<b>${NM(k)}</b>${bar('hp',st.hp,st.max)}<div class="row2"><span>HP</span><span>${st.hp}/${st.max}</span></div>${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>Mind</span><span>${st.mind}/${st.mmax}</span></div><div class="small" style="margin-top:4px">${info.join('<br>')}</div><div class="icons">${icons(st)}</div>`;
 tip.style.display='block';tip.style.left=Math.min(innerWidth-260,ev.clientX+16)+'px';tip.style.top=(ev.clientY+16)+'px';});
cv.addEventListener('mouseleave',()=>{tip.style.display='none';if(B){B.hover=null;render();}});

// ======================= ART: monster models =======================
function drawModel(u,sil){
 const ps=pose(u),p=PX,x=u.x+ps.ox,y=u.y,b=Math.round((Math.sin(t*3+u.x)+1)*.5)*p/3,C=c=>ps.white?'#f4efe4':sil?'#07060a':c,col=u.col||'#333333',ec=u.eyec||'#ffffff',dk=shade(col,-.35),lt=shade(col,.25);
 switch(u.model){
  case 'squid':{const by=y-24*p-b*2;
   for(let i=0;i<6;i++){const tx=x-9*p+i*3*p;for(let j=0;j<8;j++){const w=Math.round(Math.sin(t*3+i+j*.6)*1.5);rect(tx+w*p,by+12*p+j*p*1.5,p*1.5,p*1.7,C(j%2?col:dk));}}
   rect(x-8*p,by,16*p,13*p,C(col));rect(x-6*p,by-4*p,12*p,4*p,C(col));rect(x-4*p,by-7*p,8*p,3*p,C(col));
   if(!sil){rect(x-8*p,by,16*p,p,lt);for(let i=0;i<4;i++)rect(x-6*p+i*4*p,by+3*p,p,p,dk);}
   rect(x-6*p,by+7*p,2*p,2*p,C(ec));rect(x+3*p,by+7*p,2*p,2*p,C(ec));break;}
  case 'fish':{const s=u.big?1.25:1,by=y-17*p-b*2,L=Math.round(22*s),Hh=Math.round(9*s);
   rect(x-L/2*p,by,L*p,Hh*p,C(col));rect(x-(L/2+2)*p,by+2*p,2*p,(Hh-4)*p,C(col));
   rect(x+L/2*p,by+Math.sin(t*6)*p,3*p,3*p,C(dk));rect(x+L/2*p,by+(Hh-3)*p-Math.sin(t*6)*p,3*p,3*p,C(dk));rect(x+(L/2+2)*p,by+3*p,2*p,(Hh-6)*p,C(dk));
   rect(x-2*p,by-3*p,8*p,3*p,C(dk));
   if(!sil){rect(x-L/2*p,by+(Hh-2)*p,L*p,2*p,lt);for(let i=0;i<4;i++)rect(x-4*p+i*3*p,by+3*p,p,p,dk);}
   rect(x-(L/2-2)*p,by+2*p,2*p,2*p,C(ec));rect(x-(L/2+2)*p,by+5*p,3*p,p,C('#000000'));
   if(u.horn){rect(x-(L/2-1)*p,by-4*p,p,4*p,C('#c8b898'));rect(x-(L/2-2)*p,by-6*p,p,2*p,C('#c8b898'));rect(x-(L/2-4)*p,by-4*p,p,4*p,C('#c8b898'));}
   if(u.bill)rect(x-(L/2+9)*p,by+3*p,8*p,p,C(lt));
   if(!sil)for(let i=0;i<3;i++)rect(x-10*p+i*9*p,by+Hh*p+4*p+Math.sin(t*2+i)*p,p,p,'rgba(200,230,255,.4)');break;}
  case 'bird':{const by=y-28*p+Math.sin(t*5+u.x)*2*p,fl=Math.sin(t*12+u.x)>0;
   rect(x-5*p,by,10*p,7*p,C(col));rect(x-8*p,by-3*p,5*p,5*p,C(col));rect(x-10*p,by-p,2*p,2*p,C('#e0b040'));rect(x+5*p,by+2*p,5*p,2*p,C(dk));
   if(fl){rect(x-3*p,by-7*p,8*p,7*p,C(dk));rect(x,by-10*p,6*p,3*p,C(dk));}else{rect(x-3*p,by+5*p,8*p,5*p,C(dk));rect(x,by+10*p,6*p,2*p,C(dk));}
   rect(x-7*p,by-2*p,p,p,C(ec));
   if(u.legs){for(let i=0;i<3;i++){rect(x-3*p+i*2*p,by+7*p,p/2,4*p,C('#2a2018'));rect(x-2*p+i*2*p,by+7*p,p/2,3*p,C('#2a2018'));}if(!sil){rect(x-8*p,by-5*p,2*p,2*p,dk);rect(x-5*p,by-5*p,2*p,2*p,dk);}}
   else{rect(x-2*p,by+7*p,p,3*p,C('#2a2018'));rect(x+p,by+7*p,p,3*p,C('#2a2018'));}break;}
  case 'swarm':{for(let i=0;i<26;i++){const a=t*(1.5+i%5*.3)+i*2.3,r=(6+i%7*2)*p;const sx=x+Math.cos(a)*r,sy=y-18*p+Math.sin(a*1.3)*r*.6;rect(sx,sy,p,p,C(col));if(i%4===0&&!sil)rect(sx+p,sy,p/2,p/2,ec);}break;}
  case 'mound':{const by=y-b;rect(x-14*p,by-8*p,28*p,8*p,C(col));rect(x-11*p,by-13*p,22*p,5*p,C(col));rect(x-7*p,by-16*p,14*p,3*p,C(col));
   if(u.shell&&!sil){for(let i=0;i<4;i++)rect(x-10*p+i*5*p,by-14*p+i%2*2*p,2*p,12*p,dk);rect(x+8*p,by-20*p,4*p,6*p,lt);}
   if(!sil){rect(x-14*p,by-p,28*p,p,dk);for(let i=0;i<5;i++)rect(x-12*p+i*6*p,by-6*p+Math.sin(t*2+i)*p,2*p,p,lt);}
   rect(x-8*p,by-11*p,2*p,2*p,C(ec));rect(x-3*p,by-11*p,2*p,2*p,C(ec));rect(x-7*p,by-6*p,6*p,p,C('#000000'));
   if(u.candles)for(let i=0;i<4;i++){const cx=x-9*p+i*6*p,cy=by-16*p-(i%2)*3*p;rect(cx,cy-5*p,2*p,5*p,C('#e8dcc0'));if(!sil){rect(cx,cy-7*p+Math.sin(t*9+i)*p/2,2*p,2*p,'#ffb040');rect(cx+p/2,cy-8*p,p,p,'#fff0a0');}}
   if(!u.shell&&!u.candles&&!sil)for(let i=0;i<4;i++)rect(x-12*p+i*7*p,by-18*p-((t*20+i*13)%20),p,p,'rgba(150,200,120,.5)');break;}
  case 'wraith':{const by=y-34*p+Math.sin(t*2+u.x)*2*p,a=sil?1:.82;const ga=CX.globalAlpha;CX.globalAlpha=ga*a;
   rect(x-6*p,by,12*p,8*p,C(col));rect(x-8*p,by+6*p,16*p,12*p,C(col));
   for(let i=0;i<5;i++){const h=6+((i*3)%4)*2+Math.sin(t*4+i)*2;rect(x-8*p+i*3.2*p,by+18*p,2.6*p,h*p,C(i%2?col:dk));}
   rect(x-12*p,by+8*p+Math.sin(t*3)*p,4*p,8*p,C(dk));rect(x+8*p,by+8*p-Math.sin(t*3)*p,4*p,8*p,C(dk));
   rect(x-4*p,by+3*p,3*p,3*p,C('#000000'));rect(x+p,by+3*p,3*p,3*p,C('#000000'));rect(x-3*p,by+4*p,p,p,C(ec));rect(x+2*p,by+4*p,p,p,C(ec));
   CX.globalAlpha=ga;if(!sil)for(let i=0;i<4;i++)rect(x+(Math.sin(t+i*2)*12)*p,by+30*p-((t*15+i*9)%30),p,p,'rgba(220,220,240,.35)');break;}
  case 'worm':{for(let i=8;i>=0;i--){const sx=x-10*p+i*3*p,sy=y-6*p-Math.abs(Math.sin(t*3-i*.6))*5*p-(i<2?6*p:0);rect(sx,sy,4*p,5*p,C(i%2?col:dk));if(!sil)rect(sx,sy,4*p,p,lt);}
   const hx=x-13*p,hy=y-17*p-Math.abs(Math.sin(t*3))*5*p;rect(hx,hy,6*p,6*p,C(col));rect(hx-p,hy+2*p,2*p,3*p,C('#220000'));
   if(!sil){rect(hx+p,hy+p,p,p,ec);rect(hx+3*p,hy+p,p,p,ec);rect(hx-p,hy+3*p,p,p,'#60ffd0');}break;}
 }
}
// ======================= ART: battle backdrops =======================
function sky(a,b,c){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(.6,b);g.addColorStop(1,c);X.fillStyle=g;X.fillRect(0,0,W,H);}
function sceneDraw(){
 if(MODE!=='battle'||SCENE==='street')return false;
 if(SCENE==='marsh'){sky('#2e3a38','#6a7470','#3a403a');
  for(const [L,c,hh] of [[0,'#4a5650',150],[1,'#2a332e',200]])for(let i=0;i<15;i++){const x=i*84+L*40-((t*3*(L+1))%84),h=hh-(i*37%5)*14;X.fillStyle=c;X.fillRect(x+30,GY-h,10,h);for(let j=0;j<4;j++)X.fillRect(x+12+j*6,GY-h+j*22,46-j*12,22);}
  rect(0,GY,W,H-GY,'#262c22');rect(0,GY,W,5,'#323a2c');
  for(let i=0;i<7;i++){X.fillStyle='#161c18';X.beginPath();X.ellipse(80+i*150,GY+40+(i%3)*30,60,9,0,0,7);X.fill();X.fillStyle='rgba(150,170,160,.12)';X.fillRect(60+i*150,GY+38+(i%3)*30,40,2);}
  for(let i=0;i<40;i++){const x=(i*53)%W,h=14+(i*7)%20;rect(x+Math.sin(t+i)*2,GY+4-h+(i%4)*30,3,h,'#3a4430');}
 }else if(SCENE==='deck'){sky('#1a2030','#4a5668','#2a3040');
  rect(0,GY-120,W,90,'#1c2a38');for(let i=0;i<W+48;i+=48)rect(i+((t*20)%48)-48,GY-110+Math.sin(t*2+i)*4,30,3,'#3a5068');
  rect(0,GY-30,W,30,'#3a2a1e');rect(0,GY-34,W,6,'#5a4030');for(let i=0;i<W;i+=70)rect(i,GY-30,8,30,'#2a1e14');
  rect(520,0,16,GY-30,'#2a1e14');rect(380,70,300,8,'#2a1e14');X.strokeStyle='#1a140e';X.lineWidth=2;X.beginPath();X.moveTo(528,20);X.lineTo(60,GY-34);X.moveTo(528,20);X.lineTo(1000,GY-34);X.stroke();
  rect(0,GY,W,H-GY,'#4a3626');for(let r=0;r<5;r++)rect(0,GY+14+r*24,W,2,'#3a2a1c');for(let i=0;i<W;i+=110)rect(i+(Math.floor(i/110)%2)*40,GY,2,H-GY,'#3a2a1c');
 }else if(SCENE==='reef'){sky('#101a28','#2a4a5a','#1a2a34');
  rect(0,GY-80,W,80,'#18303e');for(let i=0;i<W+40;i+=40)rect(i+((t*14)%40)-40,GY-60+Math.sin(t*1.6+i)*5,22,2,'#3a6070');
  for(const [x,w,h] of [[60,140,120],[300,90,70],[780,170,140],[1000,80,60]]){rect(x,GY-h,w,h,'#22262c');rect(x+10,GY-h-20,w-40,22,'#2a2e34');rect(x,GY-h,w,4,'#3a4048');}
  rect(0,GY,W,H-GY,'#2a2e30');for(let i=0;i<8;i++){X.fillStyle='rgba(60,110,130,.35)';X.beginPath();X.ellipse(70+i*140,GY+30+(i%3)*34,55,8,0,0,7);X.fill();}
  for(let i=0;i<20;i++)rect((i*97)%W,GY+10+(i*31)%100,6,4,i%3?'#c86a5a':'#d8a060');
 }else if(SCENE==='chapel'){sky('#16121a','#221c26','#120e14');
  for(let i=0;i<5;i++){const x=60+i*230;rect(x,60,90,260,'#0e0a10');rect(x+6,66,78,248,'#2a2440');for(let j=0;j<4;j++)rect(x+10+(j%2)*38,80+j*56,32,46,['#5a2a4a','#2a3a6a','#6a5a2a','#2a5a4a'][(i+j)%4]);rect(x+10,66,70,10,'#0e0a10');}
  for(let i=0;i<6;i++)rect(i*200-20,0,40,GY,'#1c1820');
  rect(0,GY,W,H-GY,'#2a2630');for(let r=0;r<4;r++)for(let i=0;i<W;i+=64)rect(i+(r%2)*32,GY+r*30,62,28,(r+i/64)%2?'#26222c':'#2e2a34');
  for(let i=0;i<8;i++){const cx=70+i*130;rect(cx,GY-20,6,20,'#e8dcc0');rect(cx,GY-26+Math.sin(t*8+i),6,6,'#ffb040');X.fillStyle='rgba(255,180,80,.06)';X.beginPath();X.arc(cx+3,GY-24,50,0,7);X.fill();}
 }else if(SCENE==='sewer'){sky('#141614','#262a26','#141614');
  for(let r=0;r<12;r++)for(let i=0;i<W;i+=48)rect(i+(r%2)*24,r*36,46,34,(r*3+i/48)%5?'#2a2e2a':'#323630');
  X.fillStyle='#0a0c0a';X.beginPath();X.ellipse(528,GY,260,200,0,Math.PI,0);X.fill();
  rect(0,GY,W,H-GY,'#2e322c');rect(300,GY+30,456,H-GY-30,'#1a2a22');for(let i=0;i<10;i++)rect(310+((i*45+t*30)%440),GY+40+(i%3)*20,24,2,'#3a5a48');
  for(let i=0;i<6;i++)rect(100+i*170,0,6,40+(i%3)*20,'#1c201c');for(let i=0;i<6;i++)rect(103+i*170,40+(i%3)*20+((t*60+i*30)%80),2,4,'rgba(120,160,140,.6)');
 }else return false;
 if(dim){X.fillStyle=`rgba(5,4,12,${dim})`;X.fillRect(0,0,W,H);}
 return true;
}
// ======================= ART: venue scenes =======================
function drawVenue(k){const c=$('vscene');if(!c)return;const v=VENUES[k];onCanvas(c,x=>{const w=c.width,h=c.height;
 if(v.kind==='gather'){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0e0a12');g.addColorStop(1,'#1e1622');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<6;i++){x.fillStyle='rgba(255,170,80,.08)';x.beginPath();x.arc(140+i*170,150,90,0,7);x.fill();}
  const cols=[['#2a2a3a','#9a9ab8'],['#3a1a2a','#c07090'],['#1a2a2a','#70a0a0'],['#2a2418','#c9a24a'],['#202020','#888888'],['#2a1a3a','#a080c0']];
  cols.forEach(([co,tr],i)=>{const u={x:170+i*160,y:200,coat:co,trim:tr,pants:'#111111',hat:i%2?'hood':'top',hair:'#000000',skin:'#d8d0c0',eye:'#000000',acc:tr,long:1,robe:i%2,flip:i>=3?1:0};person(u,false);
   x.fillStyle='#e8e2d4';x.fillRect(u.x-12,u.y-128,24,7);});
  x.fillStyle='#2a1a14';x.fillRect(100,150,w-200,16);x.fillStyle='#1a100c';x.fillRect(120,166,w-240,34);
  for(let i=0;i<5;i++){const cx=240+i*170;x.fillStyle='#e8dcc0';x.fillRect(cx,128,6,22);x.fillStyle='#ffb040';x.fillRect(cx,121,6,7);}
 }else{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#16141a');g.addColorStop(1,'#0c0a0e');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<4;i++){x.fillStyle='#24202a';x.fillRect(80+i*260,30,200,8);x.fillRect(80+i*260,80,200,8);for(let j=0;j<6;j++){x.fillStyle=['#5a3a2a','#3a4a5a','#6a5a3a','#4a2a4a'][(i+j)%4];x.fillRect(90+i*260+j*30,(j%2)?62:12,18,18);}}
  x.fillStyle='rgba(255,200,100,.12)';x.beginPath();x.arc(w/2+60,90,140,0,7);x.fill();x.fillStyle='#0a0a0e';x.fillRect(w/2+58,30,4,40);x.fillStyle='#ffd27a';x.fillRect(w/2+52,70,16,18);
  const host={x:w/2-80,y:200,coat:'#2a2420',trim:'#8a7a5a',pants:'#111111',hat:k==='market_sea'?'wide':'hood',hair:'#888888',skin:'#c8a888',eye:'#e8e2d4',acc:'#8a7a5a',long:1};person(host,false);
  x.fillStyle='#3a2a1e';x.fillRect(w/2-300,150,600,50);x.fillStyle='#4a3626';x.fillRect(w/2-300,146,600,6);
  for(let i=0;i<8;i++){x.fillStyle=['#c9a24a','#8a6ad8','#c04050','#70a0a0'][i%4];x.fillRect(w/2-260+i*68,132,14,14);}
 }});}
// ----- canvas overlay -----
const baseStep=step;
step=function(){
 baseStep();
 for(const k in U){const u=U[k];if(u.dying&&(u.gone||0)<1)u.gone=Math.min(1,(u.gone||0)+.03);}
 X.save();X.textAlign='center';
 if(weather==='crimson'){X.fillStyle='rgba(140,0,20,.16)';X.fillRect(0,0,W,H);X.fillStyle='#d0303c';X.beginPath();X.arc(900,80,22,0,7);X.fill();}
 if(weather==='storm'){X.fillStyle='rgba(20,40,60,.22)';X.fillRect(0,0,W,H);if(Math.random()<.006){flash=.5;flashCol='200,220,255';}
  X.strokeStyle='rgba(200,215,235,.25)';X.lineWidth=1;X.beginPath();for(const r of rain){r.y+=r.v*1.2;r.x-=4;if(r.y>H){r.y=-10;r.x=Math.random()*W+200;}X.moveTo(r.x,r.y);X.lineTo(r.x-8,r.y-12);}X.stroke();}
 if(B&&MODE==='battle'){
  const selK=B.sel?B.sel.list[B.sel.i]:null;
  for(const k in U){const u=U[k],st=ST(k);if(!st||st.gone||st.hp<=0)continue;const h=head(u),y=h.y-(u.hound?36:60)-(u.model==='bird'?80:u.model==='squid'?70:u.model==='wraith'?30:u.model==='fish'?20:0),x=u.x;
   X.fillStyle='#000';X.fillRect(x-36,y-1,72,9);X.fillStyle='#c8483c';X.fillRect(x-35,y,70*st.hp/st.max,4);X.fillStyle='#9a6ad8';X.fillRect(x-35,y+4,70*st.mind/st.mmax,3);
   const fx=Object.keys(st.fx).filter(s=>STATUS[s]&&st.fx[s]);X.font='bold 13px monospace';
   fx.forEach((s,i)=>{const ix=x-36+i*17;X.fillStyle='#0b0a0f';X.fillRect(ix,y-17,15,15);X.strokeStyle=STATUS[s].c;X.lineWidth=1;X.strokeRect(ix+.5,y-16.5,14,14);X.fillStyle=STATUS[s].c;X.fillText(STATUS[s].g,ix+7.5,y-5);});
   if(isFoe(k)&&st.fx.revealed){X.fillStyle='#c9a24a';X.fillText(MOVES[st.q[0]].g+' '+MOVES[st.q[0]].n,x,y-(fx.length?22:6));}
   const mark=selK===k||(!selK&&isFoe(k)&&B.target===k&&B.actor);
   if(mark){const b=Math.sin(t*6)*3,my=y-(fx.length?26:10)-(isFoe(k)&&st.fx.revealed?16:0);X.fillStyle=selK===k?(isFoe(k)?'#ff6a50':'#8ff0a0'):'#c9a24a';X.beginPath();X.moveTo(x-10,my-14+b);X.lineTo(x+10,my-14+b);X.lineTo(x,my+b);X.fill();}}
  if(B.actor&&U[B.actor]){const u=U[B.actor],y=u.y+12+Math.sin(t*5)*2;X.fillStyle='#c9a24a';X.fillRect(u.x-34,y,68,4);}
  for(const n of B.nums){n.life--;n.y-=n.life>50?1.4:.3;X.globalAlpha=Math.min(1,n.life/20);
   X.font=`bold ${n.big?30:18}px monospace`;X.fillStyle='#000';X.fillText(n.txt,n.x+2,n.y+2);X.fillStyle=n.col;X.fillText(n.txt,n.x,n.y);
   if(n.sub){X.font='12px monospace';X.fillStyle='#000';X.fillText(n.sub,n.x+1,n.y+17);X.fillStyle='#9a96a4';X.fillText(n.sub,n.x,n.y+16);}}
  X.globalAlpha=1;B.nums=B.nums.filter(n=>n.life>0);
 }
 if(BAN){const b=BAN;b.f++;X.globalAlpha=b.f<20?b.f/20:b.f>130?Math.max(0,(160-b.f)/30):1;const g=X.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=g;X.fillRect(0,150,W,56);
  X.fillStyle=b.col;X.font='26px Georgia';X.fillText(b.t,W/2,186);if(b.f>160)BAN=null;}
 X.restore();
};
var BAN=null;function banner(t,col){BAN={t,f:0,col:col||'#c9a24a'};}
titleScreen();requestAnimationFrame(frame);
