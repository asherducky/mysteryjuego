// ======================= East Balam, the second part: under the city, by the lake, and in the ruins =======================
Object.assign(MATS,{phoenixeye:NM7('Golden Phoenix Eye','eye','#ffc040',''),ankhstone:NM7('Foundation of an Ankh Gate','crystal','#60a8d0',''),starwater:NM7('Lake Water That Held the Stars','vial','#8090e0',''),
 soulsnatchcrystal:NM7('Soul-Snatcher\'s Postmortem Crystal','crystal','#c8d890',''),puppetbug:NM7('Puppet Evil Insect','organ','#b09040',''),prisonsoul:NM7('An Imprisoned Soul','orb','#c0e8e0',''),
 elderbrain:NM7('Elderly Mind Dragon\'s Brain','organ','#c8c0e8',''),treeheart:NM7('Tree Mentor\'s Heart','organ','#80a050',''),strongtears:NM7('Seven Tears, All Meant','vial','#90c8f0',''),
 remnantcurtain:NM7('Shadow Knight\'s Remnant Curtain','cloth','#3a2c60',''),griegel:NM7('Griegel Condensation','crystal','#c02840',''),balmoil:NM7('Lemon Balm Oil','oil','#d0e080',''),
 brassscale:NM7('Brass Dragon\'s Heart Scale','bone','#d8a040',''),nagaeye:NM7('Three-eyed Naga\'s Brass Eye','eye','#e0b850',''),prophetbook:NM7('A Book Whose First Half Came True','cloth','#c8b890',''),
 darkbrainm:NM7('Dark Brain','organ','#5a4a90',''),moonguardheart:NM7('Malignant Moon Guardian\'s Heart','organ','#c02848',''),oldember:NM7('Embers of a Ten-Year Fire','powder','#ff8030','')});
for(const k of ['phoenixeye','ankhstone','starwater','soulsnatchcrystal','puppetbug','prisonsoul','elderbrain','treeheart','strongtears','remnantcurtain','griegel','balmoil','brassscale','nagaeye','prophetbook','darkbrainm','moonguardheart','oldember'])MATSEQ[k]=4;
Object.assign(MOBS,{
 // the River Under the City
 soulsnatcher:H4('Soul-Snatcher',1200,500,84,18,['drain','pounce','wail','rend'],[['soulsnatchcrystal',.6],['prisonsoul',.35]],{hpK:1.9,atkK:1.65,undead:1,dodge:8}),
 darkbrain:H4('Dark Brain',1250,520,80,11,['gaze','lull','curse','drain'],[['darkbrainm',.6]],{hpK:1.8,atkK:1.6}),
 shadowknight:H4('Shadow Knight',1400,420,88,14,['charge','rend','strike','ward'],[['remnantcurtain',.6]],{hpK:1.7,atkK:1.6,undead:1}),
 crimsongiant:H4('Griegel, a Crimson Giant',1450,380,88,8,['smash','drag','roar','strike'],[['griegel',.6]],{hpK:1.7,atkK:1.55}),
 // the Lake of Held Stars
 goldphoenix:H4('Golden Phoenix',1250,460,86,17,['dive','flamespit','shriek','pounce'],[['phoenixeye',.6],['oldember',.35]],{hpK:1.8,atkK:1.6}),
 ankhgate:H4('Ankh Gate',1450,440,82,6,['chime','drag','ward','gaze'],[['ankhstone',.6],['starwater',.35]],{hpK:1.7,atkK:1.6}),
 threenaga:H4('Three-eyed Naga',1300,460,86,14,['gaze','tide','lash','riddle'],[['nagaeye',.6],['starwater',.35]],{hpK:1.8,atkK:1.6}),
 moonguardian:H4('Malignant Moon Guardian',1350,480,86,13,['rend','curse','pounce','lull'],[['moonguardheart',.6]],{hpK:1.8,atkK:1.6}),
 // the Swallowed City
 oldbrass:H4('Brass Dragon',1450,420,88,10,['bite','riddle','flamespit','smash'],[['brassscale',.6],['prophetbook',.35]],{hpK:1.7,atkK:1.55}),
 eldermind:H4('Elderly Mind Dragon',1300,560,84,10,['lull','wave','gaze','bite'],[['elderbrain',.6],['strongtears',.35]],{hpK:1.8,atkK:1.6}),
 treementor:H4('Tree Mentor',1450,460,80,5,['lash','riddle','mend','slam'],[['treeheart',.6],['balmoil',.35]],{hpK:1.6,atkK:1.6}),
 puppetinsect:H4('Puppet Evil Insect',1200,460,84,19,['web','sting','charm','pounce'],[['puppetbug',.6]],{hpK:1.9,atkK:1.65,dodge:8})});
REGIONS.balam.locs.push({id:'underriver',n:'The River Under the City',d:'Black water under the streets, warm as breath. The coffins that come loose all end up here.',pool:['soulsnatcher','darkbrain','shadowknight','crimsongiant'],cnt:[1,1],scene:'cemetery',dz:4,open:()=>G.flags.underriver,rumor:'Itzel lowers a lamp through a floor once a year, and counts how long it burns. (Her trust.)'},
 {id:'starlake',n:'The Lake of Held Stars',d:'The sky in it is a few hundred years behind the one above. Things come to drink the difference.',pool:['goldphoenix','ankhgate','threenaga','moonguardian'],cnt:[1,1],scene:'reef',dz:4,open:()=>G.flags.starlake,rumor:'Dr. Merrow has a chart of a sky that isn\'t up there any more. (Their trust.)'},
 {id:'swallowed',n:'The Swallowed City',d:'The old capital. The jungle ate it politely, one street at a time, and kept the furniture.',pool:['oldbrass','eldermind','treementor','puppetinsect'],cnt:[1,1],scene:'marsh',dz:4,open:()=>G.flags.swallowed,rumor:'Dr. Merrow has been to the old capital twice. The second time they brought string. (Their trust.)'});
REGIONS.balam.contacts.push('merrow');
Object.assign(VENUES.dock_balam.pool,{starwater:900,prisonsoul:1000,strongtears:800,balmoil:700,prophetbook:1000,oldember:900});
CONTACTS.merrow={n:'Dr. Merrow',role:'Surveyor for the Royal Museum, the Colony Harbour',meet:'They have mapped the same ruin four times. All four maps are correct, and no two agree.',req:()=>(G.wr.balam||0)>=2||!!G.met.merrow,hint:'A museum surveyor in East Balam wants an escort who won\'t touch things. (Win 2 fights in East Balam.)',offers:[]};
PEOPLE.merrow={at:'bar',look:{coat:'#4a5a78',trim:'#d8c890',hat:'wide',hair:'#6a4a30',skin:'#c89878',long:1},likes:['starmap','amethyst','prophetbook'],
 bio:['The museum pays them by the crate. They have never sent a crate.','They talk to the ruins under their breath, and leave gaps for the answers.','There is a door drawn on the back of every one of their maps. They say they don\'t remember drawing it.'],
 svc:[{t:2,kind:'formula',f:'door4',price:3400},{t:3,kind:'formula',f:'tower4',price:3400},{t:4,kind:'formula',f:'vis4',price:3400}]};
PEOPLE.itzel.svc.push({t:4,kind:'formula',f:'dark4',price:3400});PEOPLE.harrow.svc.push({t:5,kind:'formula',f:'hang4',price:3400});PEOPLE.duarte.svc.push({t:3,kind:'formula',f:'error4',price:3400});
Object.assign(QUESTS,{
 bl3:{by:'itzel',t:2,after:'bl2',n:'The lamp under the floor',d:'"It used to burn for an hour. Last year, nine minutes. Bring me the skin of an old cicada, for the wick, and I will show you the stair."',need:{kind:'kill',mob:'deathcicada',n:1},rw:{money:3000,tp:5,flags:['underriver']},note:'Opens the River Under the City.'},
 bk1:{by:'merrow',t:0,n:'An escort who doesn\'t touch things',d:'"I need the road quiet for one afternoon. I am going to measure it. Again."',need:{kind:'win',loc:'coffinroad',n:2},rw:{money:1800,tp:4,flags:['starlake']},note:'Opens the Lake of Held Stars.'},
 bk2:{by:'merrow',t:1,after:'bk1',n:'The wrong sky',d:'"The lake has a star in it that went out in the Fourth Epoch. Something down there is keeping it. Go and see what else it keeps."',need:{kind:'win',loc:'starlake',n:2},rw:{money:3000,tp:5,flags:['swallowed']},note:'Opens the Swallowed City.'},
 bk3:{by:'merrow',t:2,after:'bk2',n:'Somebody still lives there',d:'"There were lights in the old capital, on the third street. I would like them to be explained, and then I would like to go home."',need:{kind:'win',loc:'swallowed',n:2},rw:{money:3600,tp:8}}});
