// ---- world ----
const REGIONS={
 tingen:{n:'Tingen',d:'A quiet university city in Loen. Where your story starts.',x:30,y:38,weather:{rain:10,fog:6,crimson:2},
  locs:[{id:'east',n:'Iron Cross Street',d:'Petty cultists and stray dogs.',pool:['cultist','hound'],cnt:[1,2],scene:'street',wmob:{crimson:'moonmad'}},
        {id:'marsh',n:'Tingen Outskirts',d:'Woods and marsh. Bramble Beasts and insect swarms.',pool:['bramble','hound','mosq','larva'],cnt:[1,2],scene:'marsh',wmob:{rain:'marshm',fog:'owl'}},
        {id:'woods',n:'Misty Woods',d:'Quiet woods past the outskirts. Often foggy; strange animals in fog.',pool:['bramble','hound'],cnt:[1,2],scene:'marsh',wmob:{fog:'rabbit'},foggy:1}],
  contacts:['mags','hester','smyrin','rook'],town:{sky:'#3a4250',bld:['#4a4038','#3a3a44','#4a3a3a','#38403a','#443a48']}},
 backlund:{n:'Backlund',d:'The capital. Fog, factories and far more Beyonders.',x:58,y:30,weather:{fog:14,rain:6,crimson:3},
  locs:[{id:'east2',n:'East Borough',d:'Organised cults and rogue Beyonders.',pool:['cultist','acolyte','rogue','shadowh'],cnt:[2,3],scene:'street',wmob:{fog:'wraith',crimson:'howler'}},
        {id:'sewer',n:'Backlund Sewers',d:'Worms that eat gems. Things that eat spirits.',pool:['gemworm','spiriteater','shadowh'],cnt:[2,3],scene:'sewer'},
        {id:'chapel',n:'The Old Chapel',d:'A Folk of Rage lost control here. Boss.',boss:['candle','lostb','shadowh'],scene:'chapel'}],
  contacts:['glass'],town:{sky:'#5a5a60',bld:['#3a3436','#2e2e34','#3a3030','#30343a','#36303a'],fog:1}},
 sea:{n:'Berserk Sea',d:'Pirate waters and strange fish. Storms are common.',x:70,y:72,weather:{storm:12,rain:8},
  locs:[{id:'waters',n:'Pirate Waters',d:'Pirates, birds and sea creatures. Fought on deck.',pool:['pirate','squid','blackfish','parrot','warbird'],cnt:[2,3],scene:'deck',wmob:{rain:'manhalf',storm:'manhalf'}},
        {id:'reef',n:'Lavos Reef',d:'Squid grounds, murlocs and conches.',pool:['squid','murloc','conch','marlin'],cnt:[2,3],scene:'reef',wmob:{storm:'diver',rain:'manhalf'}}],
  contacts:['vane'],town:{sky:'#2a3a4a',bld:['#4a3a2a','#3a3428','#4a4030','#38342a','#40382c'],port:1}}
};
const ROUTES={'tingen-backlund':{cost:8,n:'Steam train'},'backlund-sea':{cost:30,n:'Ship from Pritz Harbor'},'tingen-sea':{cost:36,n:'Train and ship'}};
const route=(a,b)=>ROUTES[a+'-'+b]||ROUTES[b+'-'+a];
const MERCS={
 thug:{n:'Thug',cost:12,st:{phy:6,end:7,mnd:3,spi:0,spd:3},weapon:'cane',body:'greatcoat',skills:['guard'],look:{coat:'#4a3a2a',trim:'#8a6a4a',hat:'cap'}},
 marksman:{n:'Marksman',cost:15,st:{phy:4,end:4,mnd:4,spi:0,spd:6},weapon:'revolver',body:'wool',skills:['guard'],look:{coat:'#2a3a2a',trim:'#7a9a6a',hat:'wide'}},
 doctor:{n:'Street Doctor',cost:18,st:{phy:3,end:4,mnd:6,spi:0,spd:4},weapon:'knife',body:'wool',skills:['patch'],look:{coat:'#3a3a3a',trim:'#e8e8e8',hat:'bowler'}},
 deckhand:{n:'Deckhand',cost:16,st:{phy:7,end:6,mnd:4,spi:0,spd:5},weapon:'knife',body:'greatcoat',skills:['guard'],look:{coat:'#3a4a5a',trim:'#c8c8c8',hat:'cap'}}
};
