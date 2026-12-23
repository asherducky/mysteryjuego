// ======================= East Balam: the first of it. A Loen colony on the land that still worships Death =======================
Object.assign(MATS,{
 divinefeather:NM7('Sun Divine Bird Tail Feather','feather','#ffd850',''),brillrock:NM7('Holy Brilliance Rock','crystal','#fff4c0',''),magmaheart:NM7('Magma Heart Powder','powder','#ff8040',''),
 magmacore:NM7('Magma Giant Core','orb','#ff5020',''),catastone:NM7('Stone of Catastrophe','crystal','#a03030',''),warsoil:NM7('Battlefield Soil','powder','#7a4a38',''),
 dragoneater:NM7('Dragon-Eater\'s Heart','organ','#5078b0',''),huntereye:NM7('Evil Spirit Hunter\'s Vertical Eye','eye','#90e0c0',''),holyoint:NM7('Holy Ointment','oil','#f0e0a0',''),
 serpentgall:NM7('Feathered Serpent Gallbladder','organ','#408060',''),cicadamolt:NM7('Immortal Cicada Molt','organ','#d8c890',''),
 wreckrelic:NM7('Relic of a Shipwreck','ring','#90a8a0','')});
for(const k of ['divinefeather','brillrock','magmaheart','magmacore','catastone','warsoil','dragoneater','huntereye','holyoint','serpentgall','cicadamolt','wreckrelic'])MATSEQ[k]=4;
Object.assign(MOBS,{
 // Coffin Road
 coffinbearer:H5('Coffin Bearer',440,340,26,10,['strike','drag','curse','ward'],LK('wraith',{}),[['holyoint',.35],['spiderlily',.35]],{undead:1}),
 colonyghost:H5('Fallen Colonial',360,320,27,15,['strike','curse','wail','charge'],LK('wraith',{}),[['warsoil',.45],['wraithdust',.3]],{undead:1}),
 // the Feathered Forest and the Smoking Hills: Saints, always alone
 divinebird:H4('Sun Divine Bird',1200,460,84,18,['dive','wave','shriek','pounce'],[['divinefeather',.6],['magmaheart',.35]],{hpK:1.8,atkK:1.65,dodge:10}),
 deathcicada:H4('Immortal Cicada',1300,420,80,12,['shriek','lull','curse','pounce'],[['cicadamolt',.6]],{hpK:1.9,atkK:1.6}),
 fserpent:H4('Young Feathered Serpent',1350,460,85,14,['drag','curse','bite','wave'],[['serpentgall',.6]],{hpK:1.8,atkK:1.65,undead:1}),
 spirithunter:H4('Evil Spirit Hunter',1250,440,86,17,['charge','rend','pounce','strike'],[['huntereye',.6]],{hpK:1.9,atkK:1.65}),
 magmagiant:H4('Magma Giant',1450,360,86,7,['smash','wave','strike','charge'],[['magmacore',.6],['magmaheart',.35]],{hpK:1.7,atkK:1.6}),
 catastrophe:H4('Catastrophe Golem',1450,360,84,7,['smash','ward','drag','strike'],[['catastone',.6]],{hpK:1.7,atkK:1.6}),
 brillspirit:H4('Holy Brilliance Spirit',1250,500,82,14,['wave','ward','lull','shriek'],[['brillrock',.6]],{hpK:1.9,atkK:1.65}),
 dragoneat:H4('Dragon-Eater',1400,400,88,12,['bite','smash','roar','charge'],[['dragoneater',.6]],{hpK:1.7,atkK:1.6})});
MOBS.veilsailor.drop.push(['wreckrelic',.4]);
REGIONS.balam={n:'East Balam',d:'A Loen colony on the southern continent. Your money works here, the soldiers speak your language, and people are carried past you in coffins and nod politely. Sequence 5 and 4 dangers.',x:108,y:112,
 weather:{rain:35,fog:20},
 locs:[{id:'coffinroad',n:'Coffin Road',d:'The jungle road out of the colony, with graves on both sides. The bearers walk it at all hours. Some have forgotten what they are carrying.',pool:['coffinbearer','colonyghost'],cnt:[2,3],scene:'cemetery',dz:5},
  {id:'featherwood',n:'The Feathered Forest',d:'Hot, green and much too quiet. Whatever lives here lives alone.',pool:['divinebird','deathcicada','fserpent','spirithunter'],cnt:[1,1],scene:'marsh',dz:4,open:()=>G.flags.featherwood,rumor:'Itzel buries what comes out of the forest. She knows the way in. (Her trust.)'},
  {id:'smokehills',n:'The Smoking Hills',d:'Black ground, red cracks. The garrison lost a battle up here, and never said to whom.',pool:['magmagiant','catastrophe','brillspirit','dragoneat'],cnt:[1,1],scene:'marsh',dz:4,open:()=>G.flags.smokehills,rumor:'Major Harrow has a map with one part folded under. (His trust.)'}],
 contacts:['itzel','harrow'],town:{sky:'#4a5a4a',bld:['#c8b088','#a89070','#8a9a78','#b89a80']}};
MENTORS.balam=MENTORS.berserk||MENTORS.bayam;
DIRECT['berserk-balam']=ROUTES['berserk-balam']={cost:60,n:'Steamer on from Hanth, to the Colony Harbour'};rebuildRoutes();
MAPWAY.push(['berserk','balam',[[98,102]]]);
const _townBl=townBuildings;townBuildings=function(){const b=_townBl();if(G.region!=='balam')return b;const N={bar:'The Officers\' Verandah',shop:'Colonial Stores',apoth:'House of Red Lilies',train:'The Drill Yard'};return b.map(x=>N[x.id]?{...x,n:N[x.id]}:x);};
VENUES.dock_balam={n:'The Quiet Market',region:'balam',kind:'market',host:'A man sitting in his own coffin',say:['"Take your time. I am."','"Everything here had an owner. They don\'t mind."'],
 pool:{spiderlily:240,holyoint:900,warsoil:800,magmaheart:1100,wreckrelic:900,whitepoppy:260,oldoakleaf:230,water:4}};
const _pageBl=page;page=function(t){if(G&&G.region==='balam'&&G.unlocked&&!G.unlocked.dock_balam)G.unlocked.dock_balam=1;return _pageBl(t);};
CONTACTS.itzel={n:'Itzel',role:'Undertaker, the Colony Harbour',meet:'She measures you with her eyes before she says hello. Nothing personal, she explains. Habit.',req:()=>G.region==='balam'||!!G.met.itzel,hint:'Someone in East Balam buries people for both sides.',offers:[]};
CONTACTS.harrow={n:'Major Harrow',role:'Garrison commander, the Colony Harbour',meet:'He has asked for a transfer nineteen times. He keeps the refusals in a drawer.',req:()=>(G.wr.balam||0)>=1||!!G.met.harrow,hint:'The garrison major is short of people who come back. (Win a fight in East Balam.)',offers:[]};
PEOPLE.itzel={at:'bar',look:{coat:'#2a4a3a',trim:'#c84030',hat:'none',hair:'#141014',skin:'#a87048',long:1,fem:1},likes:['spiderlily','whitepoppy','oldoakleaf'],
 bio:['She says nobody in Balam is afraid of dying. They are afraid of doing it badly.','Her grandmother was buried three times, and enjoyed two of them.','She keeps one coffin aside. It has your measurements.'],svc:[{t:3,kind:'formula',f:'death4',price:3400}]};
PEOPLE.harrow={at:'bar',look:{coat:'#7a2828',trim:'#d8b860',hat:'cap',hair:'#8a8078',skin:'#d8a888'},likes:['warsoil','opal','magmaheart'],
 bio:['Three hundred men on paper. A hundred and ten at breakfast.','The hills were his idea. He does not talk about the hills.','He writes to all the families himself.'],svc:[{t:3,kind:'formula',f:'red4',price:3400},{t:4,kind:'formula',f:'giant4',price:3400}]};
PEOPLE.duarte.svc.push({t:2,kind:'formula',f:'tyrant4',price:3400});
PEOPLE.clement.svc=[...(PEOPLE.clement.svc||[]),{t:5,kind:'formula',f:'sun4',price:3400}];
Object.assign(QUESTS,{
 bl1:{by:'itzel',t:0,n:'Set down the coffin',d:'"They were paid to carry it one mile. That was in my mother\'s time. Tell them they have arrived."',need:{kind:'kill',mob:'coffinbearer',n:3},rw:{money:1500,tp:4,flags:['featherwood']},note:'Opens the Feathered Forest.'},
 bl2:{by:'itzel',t:1,after:'bl1',n:'A quiet forest',d:'"It used to be loud. Go and find out who it is afraid of. You only need to meet two."',need:{kind:'win',loc:'featherwood',n:2},rw:{money:3000,tp:5}},
 bh1:{by:'harrow',t:0,n:'Old uniforms',d:'"Those are my men on the road. I signed for them. See that they stop."',need:{kind:'kill',mob:'colonyghost',n:3},rw:{money:1500,tp:4,flags:['smokehills']},note:'Opens the Smoking Hills.'},
 bh2:{by:'harrow',t:1,after:'bh1',n:'What beat us',d:'"I want to know what it was. I want it to be something large."',need:{kind:'win',loc:'smokehills',n:2},rw:{money:3000,tp:8}}});
