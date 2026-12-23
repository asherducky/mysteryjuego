// ======================= East Balam, the third part: the shuttered quarter, the drowned works and the terraces =======================
Object.assign(MATS,{plaguesac:NM7('Plague Mother Serpent Venom Sac','organ','#90b040',''),silvercrystal:NM7('Silver Hunter Crystal','crystal','#d0dcec',''),mistletoe:NM7('Mistletoe','leaf','#a8c890',''),
 arcanescalp:NM7('Arcane Spirit\'s Scalp','cloth','#8878d8',''),godpupil:NM7('Eye of Evil God\'s Pupil','eye','#c04870',''),mysticrelic:NM7('A Mystical Relic','ring','#b0a0d0',''),
 soulheart:NM7('Soul Eater\'s Heart','organ','#7090a8',''),machinecore:NM7('Spirit of Machinery Core','orb','#e0a040',''),luckcharm:NM7('A Symbol of Luck','ring','#e0d060',''),
 earllegacy:NM7('Legacy of a Sanguine Earl','ring','#c02840',''),witchdust:NM7('Dark Spirit of Witchcraft Dust','powder','#6a5890',''),moonfloweroil:NM7('Moonflower Oil','oil','#e0d8f0',''),
 servantcrystal:NM7('Desolate Servant\'s Life Crystal','crystal','#80c060',''),priestheart:NM7('Harvest Giant Priest\'s Heart','organ','#c89040',''),bewilderedsoul:NM7('A Bewildered Soul','orb','#d8e8c0','')});
for(const k of ['plaguesac','silvercrystal','mistletoe','arcanescalp','godpupil','mysticrelic','soulheart','machinecore','luckcharm','earllegacy','witchdust','moonfloweroil','servantcrystal','priestheart','bewilderedsoul'])MATSEQ[k]=4;
Object.assign(MOBS,{
 // the Shuttered Quarter
 plaguemother:H4('Plague Mother Serpent',1350,460,85,12,['bite','lash','curse','drain'],[['plaguesac',.6]],{hpK:2.00,atkK:1.75}),
 silverhunter:H4('Silver Hunter',1200,460,87,19,['charge','rend','pounce','strike'],[['silvercrystal',.6],['mistletoe',.35]],{hpK:2.05,atkK:1.75,dodge:10}),
 sanguineearl:H4('Sanguine Earl',1300,500,86,16,['drain','rend','charm','bite'],[['earllegacy',.6],['moonfloweroil',.35]],{hpK:2.00,atkK:1.75,undead:1}),
 // the Drowned Works
 machinespirit:H4('Spirit of Machinery',1450,420,85,8,['smash','flamespit','ward','strike'],[['machinecore',.6],['luckcharm',.35]],{hpK:1.90,atkK:1.75}),
 souleater:H4('Soul Eater',1250,500,85,15,['drain','wail','pounce','curse'],[['soulheart',.6]],{hpK:2.05,atkK:1.75,undead:1}),
 arcanespirit:H4('Arcane Spirit',1200,540,84,15,['wave','riddle','gaze','ward'],[['arcanescalp',.6],['mysticrelic',.35]],{hpK:2.05,atkK:1.75,dodge:6}),
 evilgodeye:H4('Eye of Evil God',1350,540,83,9,['gaze','curse','wave','lull'],[['godpupil',.6]],{hpK:1.95,atkK:1.75}),
 // the Hungry Terraces
 desolateservant:H4('Desolate Servant',1400,460,84,10,['lash','drain','mend','slam'],[['servantcrystal',.6],['bewilderedsoul',.35]],{hpK:1.85,atkK:1.75}),
 giantpriest:H4('Harvest Giant Priest',1450,420,87,7,['smash','roar','strike','mend'],[['priestheart',.6]],{hpK:1.80,atkK:1.70}),
 witchspirit:H4('Dark Spirit of Witchcraft',1250,520,84,15,['curse','charm','wave','wail'],[['witchdust',.6]],{hpK:2.05,atkK:1.75,undead:1})});
REGIONS.balam.locs.push({id:'feverquarter',n:'The Shuttered Quarter',d:'Six streets with boards on every window. The boards are on the outside.',pool:['plaguemother','silverhunter','sanguineearl'],cnt:[1,1],scene:'cemetery',dz:4,open:()=>G.flags.feverquarter,rumor:'Citlali carries soup to a wall with no door in it. (Her trust.)'},
 {id:'oldworks',n:'The Drowned Works',d:'A factory the first colonists built over a temple. Both of them are still running.',pool:['machinespirit','souleater','arcanespirit','evilgodeye'],cnt:[1,1],scene:'reef',dz:4,open:()=>G.flags.oldworks,rumor:'Major Harrow gets a bill for coal, every month, from a factory that sank. (His trust.)'},
 {id:'terraces',n:'The Hungry Terraces',d:'Maize as far up as the clouds, and nobody has planted any for ninety years.',pool:['desolateservant','giantpriest','witchspirit'],cnt:[1,1],scene:'marsh',dz:4,open:()=>G.flags.terraces,rumor:'Citlali\'s family used to farm the terraces. She knows which rows to walk between. (Her trust.)'});
REGIONS.balam.contacts.push('citlali');
Object.assign(VENUES.dock_balam.pool,{mistletoe:700,mysticrelic:1000,luckcharm:800,moonfloweroil:800,bewilderedsoul:1000});
CONTACTS.citlali={n:'Citlali',role:'Healer, the Colony Harbour',meet:'She looks at your tongue, your eyes and your boots, in that order. "You\'ll live," she says. She sounds surprised.',req:()=>(G.wr.balam||0)>=1||!!G.met.citlali,hint:'A healer in East Balam treats people the garrison doctor won\'t. (Win a fight in East Balam.)',offers:[]};
PEOPLE.citlali={at:'bar',look:{coat:'#8a5a30',trim:'#a8c860',hat:'none',hair:'#1c1418',skin:'#a06840',long:1,fem:1},likes:['mistletoe','whitepoppy','moonfloweroil'],
 bio:['She charges by the promise. She has never had to collect.','Her grandmother planted a garden on the terraces. It is still there. It has got bigger.','She keeps a lamp in the window facing the shuttered streets, so they know somebody is counting.'],
 svc:[{t:2,kind:'formula',f:'mother4',price:3400},{t:3,kind:'formula',f:'moon4',price:3400},{t:4,kind:'formula',f:'dem4',price:3400}]};
PEOPLE.merrow.svc.push({t:3,kind:'formula',f:'hermit4',price:3400});PEOPLE.harrow.svc.push({t:3,kind:'formula',f:'para4',price:3400});
Object.assign(QUESTS,{
 bc1:{by:'citlali',t:0,n:'Which rows to walk between',d:'"The bearers walk through my drying racks. Stop three of them, gently or not, and I will show you the way up to the fields."',need:{kind:'kill',mob:'coffinbearer',n:3},rw:{money:1500,tp:4,flags:['terraces']},note:'Opens the Hungry Terraces.'},
 bc2:{by:'citlali',t:1,after:'bc1',n:'Something is still farming',d:'"My family left ninety years ago. Someone brings the harvest in every autumn. Go up twice, and tell me it isn\'t my grandmother."',need:{kind:'win',loc:'terraces',n:2},rw:{money:3000,tp:5,flags:['feverquarter']},note:'Opens the Shuttered Quarter.'},
 bc3:{by:'citlali',t:2,after:'bc2',n:'Soup for the wall',d:'"There were forty families behind those boards. I hear three voices now, and I don\'t think they are families."',need:{kind:'win',loc:'feverquarter',n:2},rw:{money:3600,tp:8}},
 bh3:{by:'harrow',t:1,after:'bh1',n:'The coal bill',d:'"Forty tons a month, to a factory at the bottom of a lagoon. Clear me the road there and I will let you read the invoice."',need:{kind:'win',loc:'coffinroad',n:2},rw:{money:2400,tp:5,flags:['oldworks']},note:'Opens the Drowned Works.'},
 bh4:{by:'harrow',t:2,after:'bh3',n:'Close the account',d:'"Whoever is down there signs very neatly. Go and see what is holding the pen."',need:{kind:'win',loc:'oldworks',n:2},rw:{money:3600,tp:8}}});
