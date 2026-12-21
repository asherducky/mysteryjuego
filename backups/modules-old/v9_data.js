// ======================= v9: rarities, real mystical items, skill fixes, areas, quests =======================
const RAR=[{n:'Common',c:'#9a96a4'},{n:'Uncommon',c:'#6ac06a'},{n:'Rare',c:'#5a8ae8'},{n:'Epic',c:'#b060e0'},{n:'Legendary',c:'#e0b040'}];
// ---- new 16x16 icons (same capsule painter as the rest) ----
Object.assign(ICONS,{
 whistle:p=>({c:[Cp([3,9],[11,9],2.2,2.2,p.a,{lit:.1}),Cp([12,8],[13.5,7],1.6,1.4,p.a,{z:1})],lines:[[3,7,11,7,p.c]],dots:[[5,9,OUT],[9,10,p.b],[14,5,p.c],[15,4,p.c]]}),
 paperman:p=>({c:[Cp([8,3.5],[8,3.5],2,2,p.a),Cp([8,6],[8,11],2.4,2,p.a,{z:1}),Cp([5,7],[3,10],.9,.9,p.a),Cp([11,7],[13,10],.9,.9,p.a),Cp([7,11],[6,14.5],.9,.9,p.a),Cp([9,11],[10,14.5],.9,.9,p.a)],dots:[[7,3,p.b],[9,3,p.b]]}),
 key:p=>({c:[Cp([5,5],[5,5],3,3,p.a,{lit:.1}),Cp([7,7],[13,13],.9,.9,p.a,{z:1})],lines:[[11,11,13,9,p.a],[12.5,12.5,14.5,10.5,p.a]],dots:[[5,5,OUT],[4,4,p.c]]}),
 sun:p=>({c:[Cp([8,8],[8,8],3.4,3.4,p.a,{lit:.15})],lines:[[8,1,8,3,p.c],[8,13,8,15,p.c],[1,8,3,8,p.c],[13,8,15,8,p.c],[3,3,4.5,4.5,p.c],[11.5,11.5,13,13,p.c],[13,3,11.5,4.5,p.c],[3,13,4.5,11.5,p.c]],dots:[[7,7,'#ffffff']]}),
 glove:p=>({c:[Cp([8,10],[8,13],3.4,3.2,p.a),Cp([5.5,8],[5,3],.95,.9,p.a,{z:1}),Cp([7.5,7.5],[7.5,2],.95,.9,p.a,{z:1}),Cp([9.5,7.5],[10,2.5],.95,.9,p.a,{z:1}),Cp([11.3,8.5],[12,4.5],.9,.85,p.a,{z:1}),Cp([4.5,11],[2.5,8.5],.9,.9,p.a,{z:1})],lines:[[5,14,11,14,p.b]]}),
 axe:p=>({c:[Cp([3,14],[11,3],.9,.9,p.d),Cp([10,2],[14,6],1.6,3.2,p.a,{z:1,lit:.1})],lines:[[11,3,13,7,p.c],[12,2,14,4,'#c8e0ff']],dots:[[12,5,'#ffe060'],[13,4,'#ffe060']]}),
 bugle:p=>({c:[Cp([2,10],[10,8],.8,1.2,p.a,{lit:.1}),Cp([11,7.5],[13.5,6.5],1.6,3,p.a,{z:1})],lines:[[4,12,9,11,p.b]],dots:[[13,6,OUT],[3,10,p.c]]}),
 hair:p=>({lines:[[3,2,6,8,p.a],[6,8,4,14,p.a],[6,2,9,8,p.b],[9,8,7,14,p.b],[9,2,12,8,p.a],[12,8,10,14,p.a],[12,2,14,7,p.b]],dots:[[8,4,p.c]]}),
 finger:p=>({c:[Cp([4,12],[11,5],1.4,1.1,p.a,{lit:.1}),Cp([11,5],[13,3],1.1,.9,p.a,{z:1})],lines:[[6,10,7,9,p.b],[8.5,7.5,9.5,6.5,p.b]],dots:[[13,2,p.c]]}),
 bottle:p=>({c:[Cp([8,10],[8,12],3.6,3.6,p.a,{lit:.1}),Cp([8,4],[8,7],1.2,1.4,p.a,{z:1}),Cp([8,2],[8,2.5],1.3,1.3,'#6a4428',{z:2})],dots:[[6,9,p.c],[6,10,p.c]]}),
 bracelet:p=>{const c=[];for(let i=0;i<12;i++){const a=i/12*6.283,b=(i+1)/12*6.283;c.push(Cp([8+Math.cos(a)*5,8+Math.sin(a)*4],[8+Math.cos(b)*5,8+Math.sin(b)*4],.9,.9,p.a));}return {c,dots:[[3,8,p.c],[13,8,p.c],[8,4,p.b],[8,12,p.b]]};},
 cufflink:p=>({c:[Cp([8,8],[8,8],4.6,4.6,p.a,{lit:.1}),Cp([8,8],[8,8],2.4,2.4,p.b,{z:1})],dots:[[7,7,p.c],[10,9,OUT],[6,10,OUT]]}),
 brooch:p=>({c:[Cp([8,8],[8,8],4.4,4.4,p.d,{lit:.1}),Cp([8,8],[8,8],2.6,2.6,p.a,{z:1})],lines:[[8,1,8,2.5,p.c],[8,13.5,8,15,p.c],[1,8,2.5,8,p.c],[13.5,8,15,8,p.c]],dots:[[7,7,'#ffffff']]})
});
// ---- rarities: mundane gear is Common or Uncommon ----
for(const k of ['silverdagger','heavyrev'])ITEMS[k].r=1;
// ---- out with the made-up artifacts ----
for(const k of ['mirror','bonecharm','noose','bell','doll','glasseye','shackle','matchbox'])delete ITEMS[k];
SLOTN.art='Mystical Item';
// ---- real mystical items (LotM wiki). r: 1 uncommon 2 rare 3 epic ----
const MYST={
 whistle:{n:"Azik's Copper Whistle",ic:['whistle',{a:'#b87840',b:'#7a4a20',c:'#e8b070'}],move:'messenger',r:2,path:'Death',draw:'Attracts undead: 30% chance an extra Restless Corpse joins a fight.',extraFoe:['corpse',.3],lore:'Blown, it makes no sound. Something hears it anyway.',glow:'#b0c8b0'},
 moonfig:{n:'Moon Paper Figurine',ic:['paperman',{a:'#e8e2d4',b:'#c03040'}],passive:'lastbreath',spd:-1,r:2,path:'Moon',draw:'A slight chill: −1 Speed.',lore:'Once per fight, a killing blow tears the paper instead of you.',glow:'#e0e0ff'},
 fortune:{n:'Fortune Accessory',ic:['coin',{a:'#e0c040',b:'#906a10',c:'#fff4b0'}],accB:6,passive:'lucky',r:1,path:'Wheel of Fortune',lore:'+6% hit and better drops. Luck, worn on a string.',glow:'#ffe080'},
 bracelet:{n:'Traveler Bracelet',ic:['bracelet',{a:'#8ab0d8',b:'#4a6a90',c:'#e0f0ff'}],move:'travel',r:2,path:'Door',draw:'Under a crimson moon its murmurs cost you 10 max Mind.',lore:'It knows a way out of anywhere.',glow:'#b0e0ff'},
 wine:{n:'Bottomless Wine',ic:['bottle',{a:'#7a1a2a',c:'#e05060'}],move:'wine',r:1,draw:'Drinking more than once in a fight: −40% Speed for the rest of it.',lore:'The bottle is never empty. The drinker sometimes is.',glow:'#c04050'},
 crystaleye:{n:'Eye of Crystal',grade:3,ic:['eye',{a:'#80d0f0',c:'#e8f8ff'}],passive:'revealall',r:2,draw:'Draws spirits: 25% chance an extra Restless Spirit joins a fight.',extraFoe:['restless',.25],lore:'Every foe starts the fight Revealed. Spirits see you back.',glow:'#a0e0ff'},
 cufflink:{n:'Murloc Cufflink',grade:3,ic:['cufflink',{a:'#3a8a6a',b:'#1a4a3a',c:'#a0f0c0'}],passive:'sea',r:2,path:'Tyrant',draw:'Tired away from the sea: −1 Speed outside the Berserk Sea.',lore:'At sea: +3 Speed and +15% damage. You breathe a little easier underwater.',glow:'#60e0b0'},
 essence:{n:'Green Essence',grade:3,ic:['plant',{a:'#4a9a3a',b:'#2a5a20',c:'#a0f080'}],passive:'regen',r:2,path:'Mother',draw:'Attracts mosquitoes: 1 damage at the end of every round.',lore:'Heals 3 HP at the end of every round.',glow:'#90e070'},
 finger:{n:'Broken Finger',grade:3,ic:['finger',{a:'#d8c0a0',b:'#8a6a4a',c:'#ffe0c0'}],passive:'thief',accB:4,r:2,path:'Error',draw:'Kleptomania: shopkeepers sometimes catch you and fine you.',lore:'+4% hit. Pilfer and victory money +50%.',glow:'#e0c090'},
 nemesis:{n:'Alcohol Nemesis',grade:3,ic:['vial',{a:'#c0a060',c:'#fff0c0'}],passive:'lucid',mind:12,hp:-8,r:2,path:'Chained',draw:'It wears on liver and brain: −8 max HP.',lore:'+12 Mind. Clear-headed: you never panic.',glow:'#e0d090'},
 masterkey:{n:'Master Key',grade:3,ic:['key',{a:'#c8b070',c:'#fff0c0'}],move:'keyphase',mind:-6,r:2,path:'Door',draw:'You get lost more often: −6 max Mind.',lore:'Any lock without mystical protection. Any wall, briefly.',glow:'#e0d0a0'},
 emblem:{n:'Mutated Sun Sacred Emblem',grade:3,ic:['sun',{a:'#f0c040',c:'#fff4b0'}],move:'purify',r:2,path:'Sun',draw:'Each use costs 4 Mind. Overuse makes a fanatic of you.',lore:'Purifies everything nearby. Undead burn.',glow:'#ffd860'},
 puppet:{n:'Misfortune Cloth Puppet',grade:3,ic:['doll',{c:'#8a7a6a'}],move:'misfortune',r:2,draw:'Bad luck spreads to you too: you are Unlucky for 1 round.',lore:'Nothing goes right near it. For anyone.',glow:'#8a7a9a'},
 hair:{n:'Peaceful Hair Strands',grade:3,ic:['hair',{a:'#c8b8a0',b:'#8a7a6a',c:'#ffffff'}],move:'pacify',r:2,path:'Darkness',draw:'It affects you too: 30% chance you lose your next turn.',lore:'Whoever it touches stops wanting to fight.',glow:'#d8d0c0'},
 bugle:{n:'Sleep Bugle',grade:3,ic:['bugle',{a:'#c8a040',b:'#8a6a20',c:'#fff0a0'}],move:'bugle',r:2,path:'Darkness',lore:'A soft melody that brings calm, then sleep.',glow:'#b0b0ff'},
 tinder:{n:'Tinder',grade:2,ic:['glove',{a:'#6a3a2a',b:'#3a1a10'}],move:'steal',r:3,path:'Error',draw:'It takes one of your powers first: one ability slot is locked.',lore:'Steal what a foe is using, and use it yourself.',glow:'#ff8040'},
 brooch:{n:'Sun Brooch',grade:2,ic:['brooch',{a:'#ffd040',c:'#fff8d0',d:'#c08020'}],move:'holylight',passive:'heat',r:3,path:'Sun',draw:'Unbearable heat in your mind: −2 Mind every round.',lore:'Holy Light Summoning. Undead near you burn every round.',glow:'#ffe070'},
 hunger:{n:'Creeping Hunger',grade:2,ic:['glove',{a:'#c8a890',b:'#8a6a5a'}],move:'graze',r:3,path:'Hanged Man',draw:'It must eat: each use costs 6 HP unless a foe has already died this fight.',lore:'Graze a soul: drain a foe and heal from it.',glow:'#e0a0a0'}
};
for(const [k,v] of Object.entries(MYST))ITEMS[k]={slot:'art',myst:1,price:0,...v};
// Beyonder weapons and named mystical weapons
ITEMS.axe={slot:'weapon',myst:1,n:'Axe of Hurricane',ic:['axe',{a:'#2a2a34',c:'#8a9ab8',d:'#5a3a22'}],dmg:9,acc:85,fx:'axe',kind:'blade',tag:'Medium Physical',spd:2,r:2,path:'Tyrant',
 note:'+2 Speed · 15% numb · 5% lightning (50% in a storm)',lore:'Iron-black, runed with lightning and wind.',price:0};
ITEMS.knell={slot:'weapon',myst:1,grade:2,n:'Death Knell',ic:['heavyrev',{a:'#1a1a22',c:'#6a2a2a',d:'#2a1810'}],dmg:6,acc:85,fx:'knell',kind:'gun',shots:3,tag:'Medium Physical ×3 · spread',r:3,path:'Red Priest',
 note:'Finds the weak point: hits Expose',mind:-6,spd:-2,draw:'A random phobia (−2 Speed) and constant thirst (−6 max Mind).',lore:'Its shot spreads like a shotgun and always looks for a weak point.',price:0};
const rarOf=id=>ITEMS[id]?ITEMS[id].r||0:0;
// ---- new moves ----
Object.assign(SKILLS,{
 messenger:{n:"Azik's Messenger",sp:3,tg:'foe',tag:'Medium Physical',d:'Blow the silent whistle: a messenger comes and strikes',hit:{el:'phys',base:11,acc:100},vfx:'messenger',art:1},
 travel:{n:'Travel',sp:0,tg:'self',tag:'Escape',d:'Step through the spirit world and leave the fight. No loot, no penalty',custom:'travel',vfx:'travel',art:1},
 wine:{n:'Drink Deep',sp:0,tg:'self',tag:'Restore',d:'+8 Spirit, +10 Mind. A second drink: −40% Speed',custom:'wine',vfx:'wine',art:1},
 keyphase:{n:'Through the Wall',sp:2,tg:'self',tag:'Evade',d:'Pass into the wall: dodge the next attack',st:{k:'sense',v:1},vfx:'keyphase',art:1},
 purify:{n:'Purify',sp:4,tg:'foes',tag:'Medium Spirit · All',d:'Costs 4 Mind. Double damage to undead',hit:{el:'spirit',base:9,acc:100},selfMind:4,custom:'holy',vfx:'purify',art:1},
 misfortune:{n:'Misfortune',sp:3,tg:'foes',tag:'Unlucky · All',d:'Foes −25% hit for 2 rounds. You are Unlucky for 1',st:{k:'unlucky',v:2},custom:'misfortune',vfx:'misfortune',art:1},
 pacify:{n:'Pacify',sp:3,tg:'foe',tag:'Daze',d:'70% it loses its next turn. 30% you do too',st:{k:'panic',v:1,ch:.7,lab:'Pacified'},custom:'pacify',vfx:'pacify',art:1},
 bugle:{n:'Sleep Melody',sp:4,tg:'foes',tag:'Sleep · All',d:'40% for each foe to fall asleep',st:{k:'panic',v:1,ch:.4,lab:'Asleep'},vfx:'bugle',art:1},
 steal:{n:'Steal Power',sp:3,tg:'foe',tag:'Steal',d:'Take every buff it has; you gain Rage for 2 rounds',custom:'steal',vfx:'steal',art:1},
 holylight:{n:'Holy Light Summoning',sp:5,tg:'foe',tag:'Heavy Spirit',d:'A beam of holy light from the sky. Double damage to undead',hit:{el:'spirit',base:14,acc:100},custom:'holy',vfx:'holylight',art:1},
 graze:{n:'Graze',sp:3,tg:'foe',tag:'Medium Mind · Drain',d:'Pull at its soul and heal from it. Costs 6 HP unless a foe has died',hit:{el:'mind',base:12,acc:100},custom:'graze',vfx:'graze',art:1},
 observe:{n:'Observe',sp:3,tg:'foe',tag:'Reveal · Debuff',d:'Read its body language: next moves shown, weak point exposed',st:{k:'revealed',v:2},also:{k:'exposed',v:1},vfx:'observe'},
 darkvision:{n:'Spirit Vision',sp:3,tg:'foe',tag:'Reveal',d:'High spirituality sees its spirit: revealed 3 rounds',st:{k:'revealed',v:3},vfx:'cross'},
 slip:{n:'Slip Through',sp:3,tg:'self',tag:'Evade',d:'Door Opening on yourself: dodge the next attack and Guard',st:{k:'sense',v:1},also:{k:'guard',v:1},vfx:'slip'}
});
STATUS.unlucky={g:'✕',c:'#8a7a9a',n:'Unlucky',d:'−25% hit.',u:'rounds'};
SKILLS.cards.n='Paper Daggers';SKILLS.cards.d='Slips of paper, thrown sharp as steel';
SKILLS.spark.n='Electric Shock';
PATHS.fool.d[1]='Body control, acrobatics, Danger Intuition, Paper Daggers.';
PATHS.vis.sk[0]=['observe','reassure'];PATHS.vis.d[0]='Sharper observation, inference and vision. Reads body language.';
PATHS.dark.sk[0]=['nightwatch','darkvision'];PATHS.dark.d[0]='High spirituality and Spirit Vision. Barely needs sleep, sees in the dark.';
PATHS.door.sk[0]=['opendoor','slip'];PATHS.door.d[0]='Door Opening: passes through doors and walls.';
PATHS.door.d[1]='Spells: Flash, Electric Shock, Fog, Wind, Freezing, Ignition.';
// ---- new foes ----
Object.assign(MOBS,{
 thug:{n:'Dock Thug',seq:10,hp:26,mind:18,atk:6,spd:8,moves:['strike','strike','pounce'],gold:5,look:{coat:'#3a3a2a',trim:'#8a7a5a',pants:'#1a1814',hat:'cap',hair:'#2a1a10',skin:'#c8a080',eye:'#000',acc:'#8a7a5a'}},
 smuggler:{n:'Smuggler',seq:10,hp:28,mind:22,atk:7,spd:10,moves:['strike','pounce'],drop:[['sapphire',.15]],gold:8,look:{coat:'#2a2a3a',trim:'#a0a0b0',pants:'#141418',hat:'wide',hair:'#1a1a1a',skin:'#b08868',eye:'#000',acc:'#a0a0b0',long:1}},
 corpse:{n:'Restless Corpse',seq:10,undead:1,hp:28,mind:30,atk:6,spd:6,moves:['strike','strike','curse'],drop:[['soil',.3]],gold:2,look:P_('#3a3a30','#5a5a48',{skin:'#8a9a80',hat:'none',hair:'#2a2a20',robe:0,long:0})},
 restless:{n:'Restless Spirit',seq:9,undead:1,hp:20,mind:34,atk:6,spd:11,moves:['wail','curse'],dodge:20,drop:[['soil',.5]],gold:3,look:{model:'wraith',col:'#9aa8a0',eyec:'#c0ffd0'}},
 warden:{n:'Grave Warden',seq:8,undead:1,hp:120,mind:60,atk:10,spd:8,moves:['strike','curse','wail','smash'],boss:1,drop:[['soil',1],['c_dark8',.4]],art:[['hair',.3],['bugle',.3]],gold:36,look:P_('#16161e','#5a6a7a',{hat:'wide',skin:'#9aa0a0',hair:'#1a1a1a'})}
});
for(const k of ['wraith','spiriteater'])MOBS[k].undead=1;
MOBS.lostb.art=[['cufflink',.35],['axe',.15]];
MOBS.candle.art=[['emblem',.3]];
MOBS.rogue.art=[['finger',.1],['puppet',.1],['moonfig',.08]];
// ---- markets stock the real items ----
VENUES.market_tingen.pool={coin:14,pendant:20,rose:60,mbflower:60,sachet:14,watch:32,fortune:60,puppet:90,crystaleye:110,wine:55};
VENUES.market_backlund.pool={silverdagger:34,heavyrev:60,watch:30,marsh:60,lily:65,rose:55,nemesis:95,masterkey:120,moonfig:140,bracelet:150,finger:90,knell:320,tinder:300,c_red9:120,c_vis9:120};
VENUES.market_sea.pool={manhal:50,lavos:35,heavyrev:55,vest:45,pitcher:65,conch:45,bladder:45,cufflink:90,essence:85,c_tyrant9:120};
VENUES.gather_backlund.pool={...VENUES.gather_backlund.pool,axe:560,brooch:420,hunger:480,whistle:200};
delete VENUES.gather_backlund.pool.glasseye;
// ---- areas: danger level and how each one opens ----
// dz = the Sequence of its usual foes (10 = mundane). open(): a quest or lead opens it. rev: reaching this Sequence reveals it anyway.
const TL=REGIONS.tingen.locs;
TL.splice(0,TL.length,
 {id:'east',n:'Iron Cross Street',d:'Petty cultists and stray dogs.',pool:['cultist','hound'],cnt:[1,2],scene:'street',wmob:{crimson:'moonmad'},dz:10},
 {id:'marsh',n:'Tingen Outskirts',d:'Woods and marsh. Bramble Beasts and insect swarms.',pool:['bramble','hound','mosq','larva'],cnt:[1,2],scene:'marsh',wmob:{rain:'marshm',fog:'owl'},dz:10},
 {id:'river',n:'Riverside Docks',d:'Thugs and smugglers along the Tussock.',pool:['thug','smuggler','hound'],cnt:[1,2],scene:'street',dz:10,open:()=>G.flags.river,rumor:'Mags says the riverside is no place for strangers. (A job from Mags, or Sequence 9)',rev:9},
 {id:'woods',n:'Misty Woods',d:'Quiet woods past the outskirts. Often foggy; strange animals in fog.',pool:['bramble','hound'],cnt:[1,2],scene:'marsh',wmob:{fog:'rabbit'},foggy:1,dz:9,open:()=>G.flags.woods,rumor:'Hunters talk about woods where the fog never lifts. (Rook\'s lead, or Sequence 9)',rev:9},
 {id:'cemetery',n:'Raphael Cemetery',d:'Graves that do not stay closed after dark.',pool:['corpse','corpse','restless'],cnt:[1,3],scene:'chapel',wmob:{fog:'wraith'},dz:9,open:()=>G.flags.cemetery,rumor:'Locals avoid the cemetery after dark. (Madame Hester knows why, or Sequence 8)',rev:8},
 {id:'crypt',n:'The Warden\'s Crypt',d:'Under the cemetery chapel. Boss.',boss:['corpse','warden','restless'],scene:'chapel',dz:8,open:()=>G.flags.crypt,rumor:'Something keeps the dead restless. (The end of Hester\'s trail)'}
);
for(const l of REGIONS.backlund.locs)Object.assign(l,{east2:{dz:9,rev:9},sewer:{dz:9,rev:9},chapel:{dz:8,rev:8,rumor:'People say a sailor went mad in the Old Chapel. (Sequence 8, or a lead in Backlund)',open:()=>G.flags.chapel}}[l.id]);
for(const l of REGIONS.sea.locs)Object.assign(l,{waters:{dz:9},reef:{dz:9,rev:9,rumor:'Captain Vane warns the reef eats crews. (Vane\'s trust, or Sequence 9)',open:()=>G.flags.reef}}[l.id]);
// ---- people: trust, where to find them, likes, bios, services, quests ----
REGIONS.tingen.contacts=['mags','hester','smyrin','rook','aldous'];
CONTACTS.aldous={n:'Professor Aldous',role:'Historian, Tingen University',meet:'He is buried in old texts at the university library, and glad of a pair of hands.',req:()=>G.wins>=2,hint:'A history professor pays for help with "unusual" research. (Win 2 fights.)',offers:[]};
const PEOPLE={
 mags:{at:'bar',look:{coat:'#5a3a2a',trim:'#c8a070',hat:'cap',hair:'#7a2a1a',skin:'#c99a78',long:0,fem:1},likes:['fang','sapphire'],
  bio:['Runs the dock labourers. Loud, fair, and remembers every debt.','Lost a brother to "something in the river" years ago. She keeps a list of who hires fighters.','She suspects the smugglers are moving more than goods: sealed things, from Backlund.'],
  svc:[{t:1,kind:'hire'}]},
 hester:{at:'bar',look:{coat:'#4a2a4a',trim:'#d0a0d0',hat:'bonnet',hair:'#c8c0c8',skin:'#e2c4a6',long:1,fem:1},likes:['star','mbflower','ash'],
  bio:['A fortune teller who reads in a corner of the tea room.','Her readings are a little too accurate. She has drunk a potion, long ago.','She watches the cemetery. Something there has been waking the dead for months.'],
  svc:[{t:1,kind:'fortune'},{t:2,kind:'formula',f:'fool9',price:20},{t:2,kind:'formula',f:'dark9',price:24},{t:3,kind:'train',stat:'spi'},{t:4,kind:'unlock',id:'gather_tingen',req:'beyonder',reqd:'Once you are a Beyonder she invites you to a gathering.'}]},
 smyrin:{at:'shop',look:{coat:'#3a3a2a',trim:'#a09060',hat:'none',hair:'#d0d0d0',skin:'#e2c4a6',long:1},likes:['sapphire','illusion','goathorn'],
  bio:['An antique dealer with a good eye and a bad back.','Half his stock was never meant to be sold. The other half was never meant to exist.','He trades with Backlund dealers who sell sealed things.'],
  svc:[{t:2,kind:'unlock',id:'market_tingen'},{t:3,kind:'formula',f:'error9',price:24}]},
 rook:{at:'bar',look:{coat:'#3a4a2a',trim:'#9a8a5a',hat:'wide',hair:'#3a2418',skin:'#a87850',long:1},likes:['fang','chestnut','owleye'],
  bio:['A bounty hunter who drinks alone and tips well.','He tracks by smell. He says that is normal. It is not.','He hunts Beyonders who lost control, for whoever pays.'],
  svc:[{t:1,kind:'formula',f:'red9',price:22}]},
 aldous:{at:'train',look:{coat:'#2a2a3a',trim:'#c8c0b0',hat:'bowler',hair:'#8a8a8a',skin:'#f0d0b0',long:1},likes:['ash','illusion','star'],
  bio:['A historian of the Fourth Epoch, kind and absent-minded.','His research keeps arriving at the same forbidden names.','He knows where formulas are written down, if you know how to ask.'],
  svc:[{t:1,kind:'study'},{t:3,kind:'formula',f:'door9',price:28}]},
 glass:{at:'bar',look:{coat:'#1a1a22',trim:'#c9a24a',hat:'top',hair:'#1a1a1a',skin:'#e2c4a6',long:1},likes:['star','salamander'],bio:['A masked gentleman. Nobody has seen his face.','He collects Beyonders the way others collect stamps.','He answers to someone even he is afraid of.'],
  svc:[{t:0,kind:'formula',f:'vis9',price:30},{t:1,kind:'formula',f:'door9',price:30},{t:1,kind:'unlock',id:'gather_backlund'},{t:2,kind:'unlock',id:'market_backlund',req:'dig50',reqd:'Digest your potion to 50% first.'}]},
 vane:{at:'bar',look:{coat:'#3a2a1a',trim:'#d0a040',hat:'wide',hair:'#1a1a1a',skin:'#a87850',long:1,fem:1},likes:['lavos','manhal','sapphire'],bio:['A smuggler captain with a fast ship and no flag.','She has outrun three navies and one thing that was not a ship.','The reef took her first crew. She wants it back.'],
  svc:[{t:1,kind:'unlock',id:'market_sea'},{t:1,kind:'hire',cls:'deckhand'},{t:2,kind:'formula',f:'tyrant9',price:26}]}
};
PEOPLE.mags.svc[0].cls=['thug','marksman','doctor'];
const BLDN={bar:'the bar',shop:'the General Store',train:'the Training Hall',apoth:'the Apothecary'};
// quests: need = kill (mob, n), win (loc, n), mat (mat, n). Rewards: money (soli), tp (trust points), flags, item, mat.
const QUESTS={
 m1:{by:'mags',t:0,n:'Clear the street',d:'Cultists have been bothering her workers on Iron Cross Street.',need:{kind:'win',loc:'east',n:2},rw:{money:6,tp:3}},
 m2:{by:'mags',t:1,n:'Hound trouble',d:'Wild hounds keep raiding the dock stores. Bring proof.',need:{kind:'mat',mat:'fang',n:2},rw:{money:8,tp:3}},
 m3:{by:'mags',t:2,n:'The riverside job',d:'Smugglers are muscling in on the docks. Mags wants someone she trusts down there.',need:{kind:'kill',mob:'thug',n:2},pre:'river',rw:{money:12,tp:3,flags:['map']},note:'Opens the Riverside Docks now, and the Map when done.'},
 h1:{by:'hester',t:0,n:'A reading',d:'Hester wants ritual ash for a reading. "Cultists carry it like snuff."',need:{kind:'mat',mat:'ash',n:1},rw:{money:3,tp:3}},
 h2:{by:'hester',t:1,n:'Whispers at the grave',d:'"The dead are restless at Raphael Cemetery. Go and see. Come back alive."',need:{kind:'win',loc:'cemetery',n:1},pre:'cemetery',rw:{money:8,tp:3},note:'Opens Raphael Cemetery.'},
 h3:{by:'hester',t:2,n:'Who wakes the dead',d:'Clear the cemetery until whatever drives it shows itself.',need:{kind:'kill',mob:'corpse',n:4},rw:{money:10,tp:3,flags:['crypt']},note:'Opens the Warden\'s Crypt.'},
 h4:{by:'hester',t:3,n:'The Warden',d:'Put the Grave Warden to rest.',need:{kind:'kill',mob:'warden',n:1},rw:{money:30,tp:4,item:'moonfig'}},
 s1:{by:'smyrin',t:0,n:'A red chestnut',d:'A buyer wants a Blood Red Chestnut from the outskirts.',need:{kind:'mat',mat:'chestnut',n:1},rw:{money:9,tp:3}},
 s2:{by:'smyrin',t:2,n:'Something for the back room',d:'Bring a sapphire. Smugglers on the river carry them.',need:{kind:'mat',mat:'sapphire',n:1},rw:{money:6,tp:3,item:'fortune'}},
 r1:{by:'rook',t:0,n:'Into the mist',d:'Rook wants to know if the Misty Woods are hunting ground.',need:{kind:'win',loc:'woods',n:1},pre:'woods',rw:{money:6,tp:3},note:'Opens the Misty Woods.'},
 r2:{by:'rook',t:1,n:'Owl eyes',d:'"Six-legged owls, in the outskirts fog. Bring me eyes."',need:{kind:'mat',mat:'owleye',n:1},rw:{money:12,tp:3}},
 a1:{by:'aldous',t:0,n:'Fetch and carry',d:'Help the professor with crates of old books.',need:{kind:'job',n:1},rw:{money:4,tp:3}},
 a2:{by:'aldous',t:1,n:'Ash for analysis',d:'He wants ritual ash to compare with a Fourth Epoch text.',need:{kind:'mat',mat:'ash',n:2},rw:{money:8,tp:3}},
 v1:{by:'vane',t:0,n:'Clear the waters',d:'Pirates have been shadowing her ship.',need:{kind:'kill',mob:'pirate',n:3},rw:{money:20,tp:3}},
 v2:{by:'vane',t:1,n:'The reef',d:'"The reef took my first crew. Find out what\'s down there."',need:{kind:'win',loc:'reef',n:1},pre:'reef',rw:{money:24,tp:3},note:'Opens the Lavos Reef.'},
 g1:{by:'glass',t:0,n:'A proof of skill',d:'"Clear the sewers of what eats spirits."',need:{kind:'kill',mob:'spiriteater',n:2},rw:{money:30,tp:3}},
 g2:{by:'glass',t:1,n:'The mad sailor',d:'"Something lost control in the Old Chapel. Deal with it."',need:{kind:'win',loc:'chapel',n:1},pre:'chapel',rw:{money:40,tp:3},note:'Opens the Old Chapel.'}
};
// investigations: short text events with stat checks
const CASES=[
 {n:'A light in a shuttered shop',d:'A lamp moves inside a shop that has been closed for weeks.',ch:[
  {t:'Watch from across the street',st:'mnd',dc:4,ok:'You spot a man carrying crates out the back. One drops: a few coins roll free.',okR:{money:3},bad:'Hours pass. Nothing. Your feet are cold.'},
  {t:'Force the back door',st:'phy',dc:5,ok:'The door gives. Inside: a cultist\'s cache.',okR:{mat:'ash',money:2},bad:'Someone was waiting.',badF:'east'}]},
 {n:'A child\'s drawing',d:'A girl shows you a drawing of a "tall man with no face" who visits the cemetery.',ch:[
  {t:'Ask her where',st:'mnd',dc:3,ok:'She points at the cemetery gate. Hester would want to hear this.',okR:{tp:['hester',2]},bad:'She gets shy and runs off.'},
  {t:'Go and look yourself',st:'spd',dc:5,ok:'You glimpse a figure between the graves before it is gone. You find a scrap of strange soil.',okR:{mat:'soil'},bad:'You trip on a grave. Something laughs.'}]},
 {n:'A pickpocket',d:'A boy lifts a gentleman\'s wallet and bolts.',ch:[
  {t:'Chase him',st:'spd',dc:5,ok:'You catch him. The gentleman tips you well.',okR:{money:5},bad:'He is gone into the alleys.'},
  {t:'Follow him quietly',st:'mnd',dc:5,ok:'He leads you to a fence on the river. Mags will want to know.',okR:{tp:['mags',2]},bad:'He spots you and vanishes.'}]},
 {n:'Noises under the bridge',d:'Something growls under the river bridge at dusk.',ch:[
  {t:'Go down',st:'end',dc:4,ok:'A wild hound, wounded. You drive it off and find its old kills.',okR:{mat:'fang',money:1},bad:'It was not alone.',badF:'marsh'},
  {t:'Leave food and watch',st:'mnd',dc:4,ok:'A thin hound eats and slinks off. It leaves a fang behind.',okR:{mat:'fang'},bad:'Nothing comes but rats.'}]}
];
