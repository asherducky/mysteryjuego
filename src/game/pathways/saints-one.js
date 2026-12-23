// ======================= Sequence 4, batch one: Tyrant, Death, Sun, Red Priest, Twilight Giant =======================
Object.assign(STATUS,{
 hurricane:{g:'🌀',c:'#90e0f0',n:'Hurricane',d:'At the end of each round it strikes every foe, harder every time. Tsunami spends it.',u:'rounds'},
 sealed:{g:'⛓',c:'#80c0a8',n:'Underworld Seal',d:'Its powers are behind a door: it can only use a plain Strike.',u:'turns'},
 domain:{g:'☀',c:'#ffe890',n:'Unshadowed Domain',d:'No shadows: foes keep no buffs, your party keeps no debuffs, and your party deals +15% damage.',u:'rounds'},
 command:{g:'⚑',c:'#ff8060',n:'Chain of Command',d:'Every attack is followed by a volley: 25% of its damage for each party member standing.',u:'rounds'},
 quarry:{g:'◉',c:'#90b8ff',n:'Quarry',d:'The Demon Hunter deals +30% damage to it, and takes 25% less from it.',u:'rounds'}});
const saintFoe=c=>c.b&&c.foes.some(e=>e.seq<=4);
addSeq4('tyrant',{d:'Cataclysmic Interrer: a Saint. Hurricane, tsunami and earthquake, and a temper to match.',
 sk:{hurricane4:{n:'Hurricane',sp:10,tg:'foes',tag:'Storm · 3 Rounds · Provoke',d:'It strikes every foe at the end of each round, harder every time. Provoke 3 rounds',custom:'hurricane4',vfx:'hurricane4'},
  tsunami:{n:'Tsunami',sp:12,tg:'foes',tag:'Heavy Spirit · All · Spends Hurricane',d:'The sea comes to you. +25% for each round your Hurricane has blown, and ends it',hit:{el:'spirit',base:24,acc:100,sc:'spi'},custom:'tsunami',vfx:'tsunami'}},
 acts:[['Raise 4 Hurricanes','skill:hurricane4',4],['Bring 4 Tsunamis','skill:tsunami',4],['Win 3 fights in the Berserk Sea','berserk',3]],
 main:{whalestomach:['Whale of Punishment Stomach','organ','#7088b0'],vortexblood:['Vortex Terror-Beast Blood Crystal','crystal','#40c0b0']},extra:['wreckrelic','Relic of a Shipwreck','ring','#90a8a0'],
 rit:[['On the Berserk Sea, in a fight',c=>c.b&&G.region==='berserk'],['In the middle of a Storm',c=>c.b&&weather==='storm']],
 form:{n:'Thunder Kraken',d:'Eight arms, one eye, and all the lightning in the sky.',sk:{eightarms:{n:'Eight Arms of Thunder',sp:9,tg:'foes',tag:'Heavy Spirit · All · Provoke',d:'The arms come down one after another. Provoke 2 rounds',hit:{el:'spirit',base:32,acc:100,sc:'spi'},custom:'saint1',vfx:'eightarms'}}}});
addSeq4('death',{d:'Undying: a Saint. Death has their name written down, and keeps losing the page.',
 sk:{witherwind:{n:'Withering Wind',sp:9,tg:'foes',tag:'Heavy Spirit · All · Weaken · Grave',d:'Everything it touches gets old. Weakened 2 · Grave +1 on every foe',hit:{el:'spirit',base:18,acc:100,sc:'spi'},custom:'saint1',vfx:'witherwind'},
  underseal:{n:'Underworld Seal',sp:11,tg:'foe',tag:'Heavy Spirit · Seal',d:'A door shuts on its powers: for 2 turns it can only use a plain Strike (bosses 1 turn)',hit:{el:'spirit',base:32,acc:100,sc:'spi'},custom:'saint1',vfx:'underseal'}},
 acts:[['Let the wind blow 5 times','skill:witherwind',5],['Seal 4 foes','skill:underseal',4],['Win 3 fights in East Balam','balam',3]],
 main:{serpentgall:['Feathered Serpent Gallbladder','organ','#408060'],cicadamolt:['Immortal Cicada Molt','organ','#d8c890']},extra:['spiderlily','Red Spider Lily Essential Oil','oil','#c01020'],
 rit:[['A funeral by the black water: in a fight Where Death Sank',c=>c.b&&c.loc&&c.loc.id==='bsunk'],['Nearly buried: below a quarter of your HP',c=>c.b&&c.P&&c.P.hp<c.P.max*.25]],
 form:{n:'Feathered Serpent',d:'Dark green, very long, and older than the word for it.',sk:{serpentcoil:{n:'Coils of the Pale Serpent',sp:9,tg:'foe',tag:'Huge Spirit · Drain',d:'It is held, and then it is bitten. You heal 40% of the damage',hit:{el:'spirit',base:50,acc:100,sc:'spi'},custom:'saint1',vfx:'serpentcoil'}}}});
addSeq4('sun',{d:'Unshadowed: a Saint. Nothing false stands up in front of them for long.',
 sk:{unshadowdomain:{n:'Unshadowed Domain',sp:10,tg:'party',tag:'Party · 3 Rounds · Cleanse · Strip',d:'Nowhere for a shadow to fall. Foes keep no buffs, your party keeps no debuffs and deals +15% damage',custom:'saint1',vfx:'unshadowdomain'},
  unshadowspear:{n:'Unshadowed Spear',sp:12,tg:'foe',tag:'Huge Spirit · Strip',d:'Burns off every buff it has: +20% for each. ×2 against undead · +10% per Daylight',hit:{el:'spirit',base:40,acc:100,sc:'spi'},custom:'saint1',vfx:'unshadowspear'}},
 acts:[['Open the Domain 4 times','skill:unshadowdomain',4],['Throw 5 Unshadowed Spears','skill:unshadowspear',5],['Defeat 2 foes of Sequence 4','saintkill',2]],
 main:{divinefeather:['Sun Divine Bird Tail Feather','feather','#ffd850'],brillrock:['Holy Brilliance Rock','crystal','#fff4c0']},extra:['magmaheart','Magma Heart Powder','powder','#ff8040'],
 rit:[['Put everything down: wear no armour and no accessory',c=>!c.m.body&&!c.m.acc],['And still face it: in a fight with a Sequence 4 foe',saintFoe]],
 form:{n:'Sunbird',d:'Gold all the way through. Nobody can say afterwards how big it was.',sk:{flaringsun:{n:'Flaring Sun',sp:9,tg:'foes',tag:'Heavy Spirit · All · Heals Party',d:'A sun, set down on top of them. The party heals 10% HP · ×2 against undead · +10% per Daylight',hit:{el:'spirit',base:28,acc:100,sc:'spi'},custom:'saint1',vfx:'flaringsun'}}}});
addSeq4('red',{d:'Iron-blooded Knight: a Saint. Alone, a warrior. With others, an army.',
 sk:{commandchain:{n:'Chain of Command',sp:10,tg:'party',tag:'Volley · 3 Rounds',d:'Every attack you make is followed by a volley: 25% of its damage for each party member standing, you included',custom:'saint1',vfx:'commandchain'},
  weaponize:{n:'Weaponize',sp:12,tg:'foe',tag:'Huge Fire · Breaks Guard · Burn',d:'Anything is artillery if you mean it. Breaks Guard and Ward · Burning 2 · +35% against foes already Burning or Bleeding',hit:{el:'phys',base:40,acc:100,sc:'spi'},custom:'saint1',vfx:'weaponize'}},
 acts:[['Give the order 4 times','skill:commandchain',4],['Weaponize something 5 times','skill:weaponize',5],['Defeat 2 foes of Sequence 4','saintkill',2]],
 main:{magmacore:['Magma Giant Core','orb','#ff5020'],catastone:['Stone of Catastrophe','crystal','#a03030']},extra:['warsoil','Battlefield Soil','powder','#7a4a38'],
 rit:[['Your team beside you: 3 of you standing, in a fight with a Sequence 4 foe',c=>saintFoe(c)&&aliveP().length>=3],['Nobody left behind: everyone above half HP',c=>c.b&&aliveP().every(k=>B.P[k].hp>B.P[k].max*.5)]],
 form:{n:'Giant of Flame',d:'The uniform burned off. The discipline did not.',sk:{culling:{n:'Culling',sp:9,tg:'foes',tag:'Heavy Fire · All · Burn',d:'One swing, the whole line. Burning 2 · +35% against foes already Burning or Bleeding',hit:{el:'phys',base:28,acc:100,sc:'spi'},custom:'saint1',vfx:'culling'}}}});
addSeq4('giant',{d:'Demon Hunter: a Saint. One look, and they know what you are and what kills it.',
 sk:{huntersight:{n:'Demon Hunter\'s Eye',sp:7,tg:'foe',tag:'Mark · 3 Rounds · Reveal',d:'You know what it is, and which oil it hates. You deal +30% to it and take 25% less from it',custom:'saint1',vfx:'huntersight'},
  dragonslay:{n:'Dragon-Slaying Blow',sp:12,tg:'foe',tag:'Huge Physical · ×1.5 vs Quarry',d:'For things that need more than one name on the headstone. ×1.5 against your Quarry',hit:{el:'phys',base:36,acc:100,sc:'phy'},custom:'saint1',vfx:'dragonslay'}},
 acts:[['Mark 5 foes','skill:huntersight',5],['Land 5 Dragon-Slaying Blows','skill:dragonslay',5],['Defeat 2 foes of Sequence 4','saintkill',2]],
 main:{dragoneater:['Dragon-Eater\'s Heart','organ','#5078b0'],huntereye:['Evil Spirit Hunter\'s Vertical Eye','eye','#90e0c0']},extra:['holyoint','Holy Ointment','oil','#f0e0a0'],
 rit:[['End something with godhood: defeat the Demon of Hanth',c=>(G.kills.hanth||0)>=1]],
 form:{n:'Blue-Black Cyclops',d:'Four metres tall, one eye, no hurry.',sk:{skyfist:{n:'Falling Sky',sp:9,tg:'foes',tag:'Heavy Physical · All · Daze',d:'The fist is wider than the street. 40% each foe loses its turn',hit:{el:'phys',base:30,acc:100,sc:'phy'},custom:'saint1',vfx:'skyfist'}}}});
