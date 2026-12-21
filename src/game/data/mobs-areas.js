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
