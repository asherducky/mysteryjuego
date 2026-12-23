// ======================= the Berserk Sea: between the continents, where Death died. The first Saints live here =======================
WEATHER.veil={n:'Torn Veil',d:'The Spirit World leaks in · Spirit damage +20%, for both sides'};
const _calcVeil=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcVeil(base,el,kind,tg,src,scale);if(weather==='veil'&&el==='spirit'){r.v=Math.max(1,Math.round(r.v*1.2));r.sub=(r.sub?r.sub+' ':'')+'+20% torn veil';}return r;};
const H4=(n,hp,mind,atk,spd,moves,drop,o={})=>MB(n,4,hp,mind,atk,spd,moves.filter(x=>MOVES[x]),LK('wraith',{}),{drop,gold:420,hpK:1.15,atkK:1.35,...o});
Object.assign(MATS,{
 birchbark:NM7('Red-Hair Birch Bark','plant','#c83c30','Red-Hair Birches, the Goat Wood on Hanth.'),
 baneeye:NM7('Bizarro Bane\'s Main Eye','eye','#e0b8ff','Bizarro Banes, Where Death Sank.'),
 plundersoul:NM7('True Soul of a Spirit World Plunderer','orb','#90e0ff','Spirit World Plunderers, Where Death Sank.'),
 whalestomach:NM7('Whale of Punishment Stomach','organ','#7088b0','Whales of Punishment, the Thunder Fields.'),
 vortexblood:NM7('Vortex Terror-Beast Blood Crystal','crystal','#40c0b0','Vortex Terror-Beasts, the Thunder Fields.')});
for(const k of ['birchbark','baneeye','plundersoul','whalestomach','vortexblood'])MATSEQ[k]=4;
Object.assign(MOBS,{
 // the Safe Route
 wreckcrab:H5('Wreck Crab',480,260,25,9,['smash','drag','ward','strike'],LK('wraith',{}),[['tideshell',.35],['jellycluster',.35]]),
 stormray:H5('Thunder Ray',330,320,26,19,['wave','dive','shriek'],LK('wraith',{}),[['sirenthroat',.3],['starpus',.35]],{dodge:15}),
 veilsailor:H5('Torn-Veil Sailor',340,400,25,14,['curse','wail','drag','strike'],LK('wraith',{}),[['wraithdust',.35],['dissspirit',.35]],{undead:1}),
 // the Goat Wood
 sulfurgoat:H5('Sulfur Goat',400,300,27,16,['charge','smash','curse'],LK('wraith',{}),[['sorroweyes',.35],['traitorear',.3]]),
 redbirch:H5('Red-Hair Birch',500,340,24,8,['drag','lull','smash'],LK('wraith',{}),[['birchbark',.5],['oldoakleaf',.3]]),
 burntpilgrim:H5('Burnt Pilgrim',360,360,26,13,['curse','wave','strike','wail'],LK('wraith',{}),[['whitepoppy',.35],['succubuskin',.3]],{undead:1}),
 // Saints: always alone
 punishwhale:H4('Whale of Punishment',1450,380,84,8,['tide','smash','lull','wave'],[['whalestomach',.6]],{hpK:1.7,atkK:1.6}),
 vortexbeast:H4('Vortex Terror-Beast',1300,420,86,12,['drag','wave','tide','smash'],[['vortexblood',.6]],{hpK:1.7,atkK:1.6}),
 bizbane:H4('Bizarro Bane',1250,520,84,15,['curse','lull','wave','drag'],[['baneeye',.6]],{hpK:2,atkK:1.8}),
 plunderer:H4('Spirit World Plunderer',1200,480,86,18,['curse','pounce','wail','strike'],[['plundersoul',.6]],{hpK:2.2,atkK:1.7,undead:1,dodge:10})});
Object.assign(MOBS.hanth,{nolist:0,hpK:.9,atkK:1});
REGIONS.berserk={n:'The Berserk Sea',d:'The storm between the continents. Death died out here, and the wall to the Spirit World never closed again. Sequence 5 and 4 dangers.',x:WX(700),y:WY(1050),
 weather:{storm:50,veil:50},
 locs:[{id:'bsafe',n:'The Safe Route',d:'Emperor Roselle\'s old lane, the only one ships come back from. "Safe" was his joke.',pool:['wreckcrab','stormray','veilsailor'],cnt:[2,3],scene:'reef',dz:5},
  {id:'goatwood',n:'The Goat Wood',d:'The forest in the middle of Hanth. The priests won\'t talk about it. Burnt trees, and a smell of sulfur.',pool:['sulfurgoat','redbirch','burntpilgrim'],cnt:[2,3],scene:'marsh',dz:5,open:()=>G.flags.goatwood,rumor:'Mother Consuelo knows the way in, and wishes she didn\'t. (Her trust.)'},
  {id:'bdemon',n:'The Black Chapel',d:'Goat horns, blue flames, and no witnesses. Whatever preaches here is a Saint. Boss.',boss:['hanth'],scene:'chapel',dz:4,open:()=>G.flags.bdemon,rumor:'Somewhere in the Goat Wood, a bell rings for a church nobody built. (Mother Consuelo.)'},
  {id:'bthunder',n:'The Thunder Fields',d:'Lightning stands in the water here like trees. The things that live in it live alone.',pool:['punishwhale','vortexbeast'],cnt:[1,1],scene:'reef',dz:4,open:()=>G.flags.bthunder,rumor:'Pilot Duarte has sailed past it. Never through it. (His trust.)'},
  {id:'bsunk',n:'Where Death Sank',d:'A stair of black stone going down into the sea. The door at the bottom wants an iron key.',pool:['bizbane','plunderer'],cnt:[1,1],scene:'chapel',dz:4,open:()=>G.flags.bsunk,rumor:'There is a lock under the sea, and the Gatekeeper of Amantha carried the ring. (Pilot Duarte.)'}],
 contacts:['consuelo','duarte'],town:{sky:'#2a2a44',bld:['#4a3c34','#54443a','#403a40','#5a4a3c'],fog:1}};
MENTORS.berserk=MENTORS.amantha||MENTORS.bayam;
DIRECT['pritz-berserk']=ROUTES['pritz-berserk']={cost:120,n:'Steamer south along the Safe Route, to Hanth Island'};rebuildRoutes();
MAPWAY.push(['pritz','berserk',[[WX(720),WY(860)]]]);
const _townBs=townBuildings;townBuildings=function(){const b=_townBs();if(G.region!=='berserk')return b;const N={bar:'The Last Lantern',shop:'Hanth Chandlery',apoth:'The Mother\'s Garden',train:'The Net Loft'};return b.map(x=>N[x.id]?{...x,n:N[x.id]}:x);};
VENUES.dock_berserk={n:'The Lee Side Market',region:'berserk',kind:'market',host:'A woman with a covered lantern',say:['"Pay before the thunder. I don\'t count in thunder."','"If it hums, don\'t open it on deck."'],
 pool:{opal:180,celestine:260,starpus:420,dissspirit:900,wraithdust:1100,tideshell:420,whitepoppy:260,spiderlily:240,oldoakleaf:230,water:4}};
const _pageBs=page;page=function(t){if(G&&G.region==='berserk'&&G.unlocked&&!G.unlocked.dock_berserk)G.unlocked.dock_berserk=1;return _pageBs(t);};
// ---- the people of Hanth ----
CONTACTS.consuelo={n:'Mother Consuelo',role:'Priest of the Earth Mother, Hanth Island',meet:'A broad, tired priest who blesses every boat that leaves, and writes down which ones return.',req:()=>G.region==='berserk'||!!G.met.consuelo,hint:'Someone keeps the Earth Mother\'s church on Hanth Island.',offers:[]};
CONTACTS.duarte={n:'Pilot Duarte',role:'Safe Route pilot, Hanth Island',meet:'He steers with his eyes shut. He says the sea lies less that way.',req:()=>(G.wr.berserk||0)>=1||!!G.met.duarte,hint:'The pilots of the Safe Route drink on Hanth. (Win a fight in the Berserk Sea.)',offers:[]};
PEOPLE.consuelo={at:'bar',look:{coat:'#5a4a2a',trim:'#c8b060',hat:'hood',hair:'#4a3a2a',skin:'#c89870',long:1,fem:1},likes:['whitepoppy','oldoakleaf','citron'],
 bio:['Hanth buries more empty coffins than full ones. She has a prayer for both.','Eleven people have seen the demon in the wood. She buried all eleven.','She no longer believes the horns are real. She thinks he wants to be looked at.'],
 svc:[{t:4,kind:'formula',f:'fool4',price:3400}]};
PEOPLE.duarte={at:'bar',look:{coat:'#2a3a4a',trim:'#a0b8c0',hat:'cap',hair:'#c8c8c8',skin:'#a87850'},likes:['starmap','tideshell','opal'],
 bio:['Forty crossings. No pilot living has more.','He once saw a stair going down into the water, and a light on under it.','He won\'t say what the whale said to him.'],svc:[]};
Object.assign(QUESTS,{
 bs1:{by:'consuelo',t:0,n:'Boats that come back',d:'"Something in the lane climbs the hulls at night. Clear it, and I can take three names off my list."',need:{kind:'win',loc:'bsafe',n:3},rw:{money:1200,tp:4,flags:['goatwood']},note:'Opens the Goat Wood.'},
 bs2:{by:'consuelo',t:1,after:'bs1',n:'Pilgrims to nobody',d:'"They walk in singing and come out burnt. They were my parishioners. Let them rest."',need:{kind:'kill',mob:'burntpilgrim',n:3},rw:{money:1500,tp:4,flags:['bdemon']},note:'Opens the Black Chapel.'},
 bs3:{by:'consuelo',t:2,after:'bs2',n:'The Demon of Hanth',d:'"He was a priest once. Not of mine. End it, please, and don\'t listen to the sermon."',need:{kind:'kill',mob:'hanth',n:1},rw:{money:3600,tp:6}},
 bd1:{by:'duarte',t:0,n:'Rays on the mast',d:'"Thunder Rays follow my mast like gulls. Every one you drop is a crossing I sleep through."',need:{kind:'kill',mob:'stormray',n:3},rw:{money:1200,tp:4,flags:['bthunder']},note:'Opens the Thunder Fields.'},
 bd2:{by:'duarte',t:1,after:'bd1',n:'The stair in the water',d:'"I\'ll take you to the stair. You\'ll want an iron key for what\'s at the bottom. They say something in Amantha kept a whole ring of them."',need:{kind:'own',item:'keyring',n:1},rw:{money:1500,tp:4,flags:['bsunk']},note:'Opens Where Death Sank. Needs the Gatekeeper\'s Ring of Iron Keys.'}});
