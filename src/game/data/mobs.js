// ---- foes. seq: 10 = mundane / not a Beyonder ----
const P_=(coat,trim,o={})=>Object.assign({coat,trim,pants:'#1a1418',hat:'hood',hair:'#000000',skin:'#2a1a1a',eye:'#ff3040',acc:trim,long:1,robe:1},o);
const MOBS={
 cultist:{n:'Cultist',seq:10,hp:26,mind:24,atk:6,spd:8,moves:['strike','curse','curse'],drop:[['ash',.6]],gold:4,look:P_('#4a1420','#a3263a')},
 hound:{n:'Wild Hound',seq:10,hp:20,mind:14,atk:5,spd:11,moves:['bite','bite','pounce'],drop:[['fang',.5]],gold:2,look:{hound:1,col:'#4a3828',eyec:'#d8b040',mundane:1}},
 shadowh:{n:'Shadow Hound',seq:9,hp:24,mind:18,atk:6,spd:12,moves:['bite','bite','pounce'],drop:[['fang',.7]],gold:4,look:{hound:1}},
 bramble:{n:'Bramble Beast',seq:10,hp:28,mind:14,atk:6,spd:9,moves:['bite','pounce'],drop:[['chestnut',.4]],gold:3,look:{model:'bramble',col:'#4a4a26',eyec:'#e04030'}},
 mosq:{n:'Mosquito Swarm',seq:10,hp:16,mind:10,atk:4,spd:14,moves:['bite','bite'],dodge:25,drop:[['mosquito',.4]],gold:2,look:{model:'swarm',hound:1,col:'#3a1018',eyec:'#ff4040'}},
 larva:{n:'Bewitching Larvae',seq:10,hp:18,mind:20,atk:4,spd:10,moves:['bite','ink'],drop:[['larvae',.4]],gold:2,look:{model:'swarm',hound:1,col:'#c8b8e0',eyec:'#ff80e0'}},
 owl:{n:'Six-Legged Owl',seq:9,hp:20,mind:20,atk:5,spd:13,moves:['bite','wail'],dodge:15,drop:[['owleye',.5]],gold:3,weather:'fog',look:{model:'bird',hound:1,col:'#4a3a2a',eyec:'#ffd040',legs:6}},
 rabbit:{n:'Farsman Rabbit',seq:9,hp:18,mind:24,atk:4,spd:14,moves:['bite','wail'],dodge:20,drop:[['rabbit',.6]],gold:3,weather:'fog',look:{model:'rabbit',col:'#a8a4b4',eyec:'#203040'}},
 marshm:{n:'Activated Marsh',seq:9,hp:44,mind:30,atk:7,spd:6,moves:['strike','drag'],drop:[['marsh',1]],gold:6,weather:'rain',look:{model:'mound',hound:1,col:'#3a4a2a',eyec:'#d0ff60'}},
 moonmad:{n:'Moon-mad Cultist',seq:9,hp:32,mind:20,atk:9,spd:10,moves:['strike','strike','curse'],drop:[['ash',1]],char9:.25,gold:8,weather:'crimson',look:P_('#8a1020','#ff5060',{eye:'#ffd040'})},
 acolyte:{n:'Fog Acolyte',seq:10,hp:34,mind:30,atk:7,spd:9,moves:['strike','curse','ward'],drop:[['ash',.7]],gold:6,look:P_('#3a3a52','#9a9ab8',{eye:'#c0c8ff',skin:'#2a2a3a'})},
 rogue:{n:'Rogue Beyonder',seq:9,hp:36,mind:32,atk:8,spd:10,moves:['strike','curse','strike'],rogue:1,gold:10,look:P_('#2a2a2a','#888888',{hat:'top',robe:0,long:1,skin:'#c8a888'})},
 wraith:{n:'Mist Wraith',seq:9,hp:24,mind:40,atk:6,spd:11,moves:['wail','strike','wail'],dodge:20,drop:[['star',1],['soil',.5]],gold:5,weather:'fog',look:{model:'wraith',col:'#b8bcc8',eyec:'#ffffff'}},
 howler:{n:'Crimson Moon Howler',seq:9,hp:34,mind:22,atk:9,spd:11,moves:['bite','pounce','wail'],drop:[['vocal',.5]],gold:7,weather:'crimson',look:{hound:1,col:'#5a1018',eyec:'#ffd040'}},
 gemworm:{n:'Gem-Devouring Worm',seq:9,hp:30,mind:14,atk:6,spd:7,moves:['bite','drag'],drop:[['gemworm',.5]],gold:6,look:{model:'worm',hound:1,col:'#6a5a4a',eyec:'#60ffd0'}},
 spiriteater:{n:'Spirit Eater',seq:9,hp:26,mind:36,atk:6,spd:10,moves:['wail','curse'],dodge:15,drop:[['spiriteater',.5],['soil',.5]],gold:6,look:{model:'wraith',col:'#5a3a7a',eyec:'#ff80ff'}},
 candle:{n:'Candle Devourer',seq:9,hp:40,mind:30,atk:8,spd:8,moves:['curse','strike','wail'],drop:[['candlecore',1]],gold:10,look:{model:'mound',hound:1,col:'#d8c8a0',eyec:'#ff6020',candles:1}},
 lostb:{n:'Lost Folk of Rage',seq:8,hp:110,mind:50,atk:10,spd:9,moves:['smash','strike','roar'],boss:1,drop:[['c_tyrant8',.6]],art:[['shackle',.3],['bell',.2]],gold:40,look:{model:'brute',col:'#8a3a2a',eyec:'#ffe060'}},
 pirate:{n:'Pirate',seq:10,hp:30,mind:22,atk:8,spd:9,moves:['strike','strike','pounce'],drop:[['sapphire',.3]],gold:9,look:{coat:'#5a2a1a',trim:'#d0a040',pants:'#2a1a10',hat:'wide',hair:'#2a1a10',skin:'#b08060',eye:'#e8e2d4',acc:'#d0a040'}},
 squid:{n:'Lavos Squid',seq:9,hp:28,mind:18,atk:7,spd:10,moves:['bite','ink'],drop:[['lavos',.5],['ink',.6]],gold:4,look:{model:'squid',hound:1,col:'#8a2a3a',eyec:'#ffd060'}},
 blackfish:{n:'Goat-Horned Blackfish',seq:9,hp:30,mind:16,atk:7,spd:8,moves:['bite','pounce'],drop:[['blackfish',.5]],gold:4,look:{model:'fish',hound:1,col:'#14182a',eyec:'#60a0ff',horn:1}},
 manhalf:{n:'Matured Manhal Fish',seq:9,hp:34,mind:36,atk:6,spd:11,moves:['ink','bite','wail'],drop:[['manhal',1]],gold:6,weather:'rain storm',look:{model:'fish',hound:1,col:'#2a6a6a',eyec:'#c0fff0',big:1}},
 parrot:{n:'Cuspids Parrot',seq:9,hp:16,mind:18,atk:5,spd:14,moves:['bite','wail'],dodge:20,drop:[['parrot',.4]],gold:3,look:{model:'bird',hound:1,col:'#2a8a3a',eyec:'#ffe040'}},
 warbird:{n:'War-Cry Bird',seq:9,hp:22,mind:16,atk:7,spd:12,moves:['bite','pounce','wail'],drop:[['warbird',.4]],gold:4,look:{model:'bird',hound:1,col:'#8a2a1a',eyec:'#fff0a0'}},
 murloc:{n:'Murloc',seq:9,hp:30,mind:18,atk:7,spd:9,moves:['strike','drag'],drop:[['bladder',.4],['scale',.7]],gold:4,look:{model:'murloc',col:'#3a7a5a',eyec:'#ffe060'}},
 conch:{n:'Man-Eating Conch',seq:9,hp:34,mind:14,atk:7,spd:5,moves:['bite','drag','ward'],drop:[['conch',.4]],gold:5,look:{model:'mound',hound:1,col:'#c89a7a',eyec:'#ff4060',shell:1}},
 diver:{n:'Deep-Diver',seq:9,hp:36,mind:24,atk:8,spd:10,moves:['bite','drag','pounce'],drop:[['alveoli',.5]],gold:6,weather:'storm',look:{model:'fish',hound:1,col:'#0a1a2a',eyec:'#40ffff',big:1}},
 marlin:{n:'Deep Sea Marlin',seq:9,hp:28,mind:16,atk:8,spd:12,moves:['bite','pounce'],drop:[['marlin',.4]],gold:5,look:{model:'fish',hound:1,col:'#2a4a8a',eyec:'#e0f0ff',bill:1}}
};
const MOVES={strike:{n:'Strike',g:'⚔',el:'phys',m:1},bite:{n:'Bite',g:'⚔',el:'phys',m:1},pounce:{n:'Pounce',g:'⚔⚔',el:'phys',m:1.7},
 curse:{n:'Curse',g:'☾',el:'mind',m:1.3},drag:{n:'Drag Under',g:'⚔☾',el:'phys',m:1.3,mind:.6},wail:{n:'Wail',g:'☾☾',el:'mind',m:.8,all:1},
 ink:{n:'Ink Cloud',g:'☾',el:'mind',m:1.1},ward:{n:'Ward',g:'◈',self:1},wave:{n:'Madness Wave',g:'☾☾',el:'mind',m:1.1,all:1},
 smash:{n:'Rage Smash',g:'⚔⚔',el:'phys',m:1.8},roar:{n:'Mad Roar',g:'☾☾',el:'mind',m:1,all:1}};
const SEQN=s=>s>=10?'Mundane':`Sequence ${s}`;
