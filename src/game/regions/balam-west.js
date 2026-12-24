// ======================= Balam in two: the East keeps the dead, the West gets the wild country and its war =======================
// The Sulphur Stair goes to Hanth, beside the Goat Wood and the Black Chapel. Area ids, flags and quests keep their names, so old saves carry on.
REGIONS.balam.d='A Loen colony on land that still worships Death. Your money works here, the soldiers speak your language, and people are carried past you in coffins and nod politely. Sequence 5 and 4 dangers.';
REGIONS.wbalam={n:'West Balam',d:'Jungle, burnt hills and too many generals. Everyone here is fighting over the land, and the land has started to join in. Sequence 4 dangers.',x:76,y:113,weather:{rain:40,storm:15},locs:[],contacts:['matlal'],town:{sky:'#5a5a3a',bld:['#8a6a48','#7a7048','#94785a','#6a6a4a']}};
{const mv=(id,to)=>{const L=REGIONS.balam.locs,i=L.findIndex(l=>l.id===id);REGIONS[to].locs.push(L.splice(i,1)[0]);};
 for(const id of ['smokehills','canopy','terraces','starlake'])mv(id,'wbalam');mv('sulfurstair','berserk');
 const at=(r,id,pool,o)=>Object.assign(REGIONS[r].locs.find(l=>l.id===id),{pool:pool.split(' ')},o||{});
 // the East: the dead, the drowned, and what was built over them
 at('balam','underriver','darkbrain shadowknight gravepuppet');
 at('balam','swallowed','sacredmummy ankhgate soulsnatcher');
 at('balam','feverquarter','plaguemother sanguineearl soulsnatcher');
 // the West: fire and war in the hills, giants on the terraces, great beasts in the trees and by the water
 at('wbalam','smokehills','magmagiant catastrophe crimsongiant dragoneat oldbrass',{open:undefined,rumor:undefined,d:'Black ground, red cracks, and two armies dug in on either side of them. Neither will say what is winning.'});
 at('wbalam','canopy','fourape silverunicorn silverhunter woodspirit treementor');
 at('wbalam','terraces','desolateservant giantpriest witchspirit puppetinsect');
 at('wbalam','starlake','goldphoenix threenaga moonguardian eldermind brillspirit');
 // the stair under Hanth
 at('berserk','sulfurstair','archdemon desiredemon',{rumor:'Mother Consuelo hears people going downstairs at night. Her church is all on one floor. (Her trust.)'});}
MENTORS.wbalam=MENTORS.balam;
DIRECT['balam-wbalam']=ROUTES['balam-wbalam']={cost:40,n:'Coast steamer west, to Behrens Harbour'};rebuildRoutes();
MAPWAY.push(['balam','wbalam',[[92,117]]]);
const _townWb=townBuildings;townBuildings=function(){const b=_townWb();if(G.region!=='wbalam')return b;const N={bar:'The Neutral Table',shop:'Army Surplus, Both Armies',apoth:'The Jungle Stall',train:'The Parade Ground'};return b.map(x=>N[x.id]?{...x,n:N[x.id]}:x);};
VENUES.dock_wbalam={n:'The Spoils Market',region:'wbalam',kind:'market',host:'A quartermaster with two different uniforms',say:['"It fell off a cart. The cart fell off a cliff."','"Which side are you on? No, don\'t tell me. The price is better."'],
 pool:{magmaheart:1100,warsoil:800,starwater:900,oldember:900,goldorange:900,camelliaoil:800,mistletoe:700,moonfloweroil:800,balmoil:700,water:4}};
const _pageWb=page;page=function(t){if(G&&G.region==='wbalam'&&G.unlocked&&!G.unlocked.dock_wbalam)G.unlocked.dock_wbalam=1;return _pageWb(t);};
CONTACTS.matlal={n:'General Matlal',role:'Commands one of the armies, Behrens Harbour',meet:'"There are four generals in this town and one good chair," says the person sitting in it. "Matlal. What are you selling, or who are you shooting?"',req:()=>G.region==='wbalam'||!!G.met.matlal,hint:'Someone in West Balam always has the good chair.',offers:[]};
PEOPLE.matlal={at:'bar',look:{coat:'#4a5a2a',trim:'#d8a840',hat:'cap',hair:'#1c1418',skin:'#a87048'},likes:['warsoil','magmaheart','goldorange'],
 bio:['Matlal has won eleven battles for the same hill. It is not a good hill.','Every general here says the others started it. Matlal says so too, but kindly.','The medals are real. Matlal awarded most of them to the mule.'],svc:[]};
Object.assign(QUESTS,{
 bm1:{by:'matlal',t:0,n:'Both sides of the hill',d:'"My men won\'t go up. Theirs won\'t either. We have started playing cards. Go and clear it, twice, before somebody makes peace."',need:{kind:'win',loc:'smokehills',n:2},rw:{money:2400,tp:4,flags:['canopy']},note:'Opens the Silver Canopy.'},
 bm2:{by:'matlal',t:1,after:'bm1',n:'A company, missing',d:'"I sent sixty men into the silver wood to cut it down. The wood is still there."',need:{kind:'win',loc:'canopy',n:2},rw:{money:3000,tp:5,flags:['terraces','starlake']},note:'Opens the Hungry Terraces and the Lake of Held Stars.'},
 bm3:{by:'matlal',t:2,after:'bm2',n:'An army marches on maize',d:'"Ninety years of harvest, and nobody guarding it. I would like it to be ours. See who disagrees."',need:{kind:'win',loc:'terraces',n:2},rw:{money:3600,tp:8}}});
QUESTS.bh1.note='';QUESTS.bh1.rw.flags=[];
QUESTS.bh2.d='"There is a hill in West Balam. I lost a battle on it, and it isn\'t even ours. I want to know what beat us. I want it to be something large."';
QUESTS.bk1.note='Opens the Lake of Held Stars, in West Balam.';QUESTS.bc1.note='Opens the Hungry Terraces, in West Balam.';QUESTS.bq1.note='Opens the Silver Canopy, in West Balam.';
Object.assign(QUESTS.bi9,{by:'consuelo',after:'bs1',d:'"There is no cellar under my church. I hear people going down to it anyway. Clear the wood twice for me, and I\'ll show you where the steps start."',need:{kind:'win',loc:'goatwood',n:2}});
