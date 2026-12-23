// ======================= East Balam, the last part: the canopy, the sulphur stair and the valley of idols =======================
Object.assign(MATS,{apebrain:NM7('Four-eared Giant Ape\'s Brain','organ','#c8a0a8',''),unicornhorn:NM7('Silver Unicorn\'s Horn','fang','#e8ecff',''),goldorange:NM7('A Gold Orange','orb','#ffb030',''),
 puppeteyes:NM7('A Puppet\'s Eyes','eye','#c0b0d8',''),mummywrap:NM7('Wrappings of a Sacred Mummy','cloth','#d8c8a0',''),shackles:NM7('Burial Shackles','ring','#8a8078',''),
 demoncrystal:NM7('Archdemon Blood Crystal','crystal','#d02838',''),desirepart:NM7('Tongue of a Desire Demon','organ','#f04878',''),holysymbol:NM7('A Holy Symbol, Bent','ring','#d8c060',''),
 coppercrystal:NM7('Copper-faced Spirit\'s Crystal','crystal','#e09050',''),elftooth:NM7('Mask Elf\'s Stone Tooth','fang','#c8d0c0',''),legalcode:NM7('The Colony\'s Legal Code','page','#d8c890',''),
 spiriteyeball:NM7('Woodland Spirit\'s Eyeball','eye','#70a050',''),ghosttongue:NM7('Tongue of a Cat-faced Ghost','organ','#b080a0',''),camelliaoil:NM7('Camellia Oil','oil','#e8a0a8','')});
for(const k of ['apebrain','unicornhorn','goldorange','puppeteyes','mummywrap','shackles','demoncrystal','desirepart','holysymbol','coppercrystal','elftooth','legalcode','spiriteyeball','ghosttongue','camelliaoil'])MATSEQ[k]=4;
Object.assign(MOBS,{
 // the Silver Canopy
 fourape:H4('Four-eared Giant Ape',1450,460,86,9,['smash','roar','strike','slam'],[['apebrain',.6]],{hpK:1.85,atkK:1.75}),
 silverunicorn:H4('Silver Unicorn',1250,500,86,18,['charge','mend','pounce','wave'],[['unicornhorn',.6],['goldorange',.35]],{hpK:2.00,atkK:1.75,dodge:8}),
 woodspirit:H4('Gigantic Woodland Spirit',1500,440,84,6,['slam','lash','drain','mend'],[['spiriteyeball',.6]],{hpK:1.80,atkK:1.75}),
 // the Sulphur Stair
 archdemon:H4('Archdemon',1400,480,86,12,['flamespit','rend','curse','smash'],[['demoncrystal',.6]],{hpK:1.90,atkK:1.70}),
 desiredemon:H4('Desire Demon',1250,520,84,15,['charm','desire','lash','lull'],[['desirepart',.6],['holysymbol',.35]],{hpK:2.05,atkK:1.75,dodge:6}),
 gravepuppet:H4('The Puppet',1200,540,85,14,['curse','strike','drag','gaze'],[['puppeteyes',.6]],{hpK:2.05,atkK:1.75}),
 sacredmummy:H4('Sacred Mummy',1450,440,85,7,['curse','slam','drag','drain'],[['mummywrap',.6],['shackles',.35]],{hpK:1.90,atkK:1.75,undead:1}),
 // the Valley of Idols
 copperface:H4('Copper-faced Evil Spirit',1400,460,86,9,['smash','ward','gaze','strike'],[['coppercrystal',.6],['legalcode',.3]],{hpK:1.85,atkK:1.75}),
 maskelf:H4('Mask Elf',1200,500,86,18,['rend','riddle','pounce','charm'],[['elftooth',.6]],{hpK:2.05,atkK:1.75,dodge:10}),
 catghost:H4('Cat-faced Ghost Shadow',1200,520,86,19,['claw','wail','pounce','curse'],[['ghosttongue',.6],['camelliaoil',.35]],{hpK:2.05,atkK:1.75,dodge:10,undead:1})});
REGIONS.balam.locs.push({id:'canopy',n:'The Silver Canopy',d:'The leaves are silver underneath. They only turn over when something big goes by.',pool:['fourape','silverunicorn','woodspirit'],cnt:[1,1],scene:'marsh',dz:4,open:()=>G.flags.canopy,rumor:'The Registrar has a claim on file for a forest nobody can find. (Quill\'s trust.)'},
 {id:'idolvalley',n:'The Valley of Idols',d:'Four hundred stone faces looking at the same empty chair.',pool:['copperface','maskelf','catghost'],cnt:[1,1],scene:'cemetery',dz:4,open:()=>G.flags.idolvalley,rumor:'Somebody files a complaint every week on behalf of a statue. (Quill\'s trust.)'},
 {id:'sulfurstair',n:'The Sulphur Stair',d:'It goes down. The steps are warm, and worn in the middle, and only in one direction.',pool:['archdemon','desiredemon','gravepuppet','sacredmummy'],cnt:[1,1],scene:'chapel',dz:4,open:()=>G.flags.sulfurstair,rumor:'Itzel hears people going downstairs at night. She lives on the ground floor. (Itzel\'s trust.)'});
REGIONS.balam.contacts.push('quill');
Object.assign(VENUES.dock_balam.pool,{goldorange:900,shackles:900,holysymbol:900,legalcode:1000,camelliaoil:800});
CONTACTS.quill={n:'Registrar Quill',role:'Registrar, the Colony Harbour',meet:'"Name. Occupation. Reason for still being alive." The pen waits. "Take your time. I\'m paid by the hour."',req:()=>(G.wr.balam||0)>=1||!!G.met.quill,hint:'The colony\'s Registrar writes down everyone who comes back from the jungle. (Win a fight in East Balam.)',offers:[]};
PEOPLE.quill={at:'bar',look:{coat:'#3a3a48',trim:'#d8b860',hat:'bowler',hair:'#a8a0a0',skin:'#d0a888'},likes:['legalcode','camelliaoil','opal'],
 bio:['Every deed in the colony has Quill\'s name on it, very small, at the bottom.','Quill has never broken a law. Quill has moved several.','There is a second ledger. It is much better written.'],
 svc:[{t:2,kind:'formula',f:'just4',price:3400},{t:3,kind:'formula',f:'emp4',price:3400},{t:4,kind:'formula',f:'wheel4',price:3400}]};
PEOPLE.merrow.svc.push({t:4,kind:'formula',f:'chain4',price:3400});PEOPLE.duarte.svc.push({t:4,kind:'formula',f:'abyss4',price:3400});
Object.assign(QUESTS,{
 bq1:{by:'quill',t:0,n:'Persons unknown',d:'"I have eleven ghosts on the road without papers. I can\'t register them, so I need them gone. Three will do for this quarter."',need:{kind:'kill',mob:'colonyghost',n:3},rw:{money:1500,tp:4,flags:['canopy']},note:'Opens the Silver Canopy.'},
 bq2:{by:'quill',t:1,after:'bq1',n:'Forest, one, unclaimed',d:'"Somebody has filed for ownership of the silver wood. They signed with a hoof. Go and see, twice, and bring me a description."',need:{kind:'win',loc:'canopy',n:2},rw:{money:3000,tp:5,flags:['idolvalley']},note:'Opens the Valley of Idols.'},
 bq3:{by:'quill',t:2,after:'bq2',n:'The complainant',d:'"The statue says its neighbours stare. I am obliged to investigate. You are obliged by me."',need:{kind:'win',loc:'idolvalley',n:2},rw:{money:3600,tp:8}},
 bi9:{by:'itzel',t:1,n:'Going downstairs',d:'"There is no cellar in my house. I counted the steps anyway. Clear the road twice for me, and I\'ll show you where they start."',need:{kind:'win',loc:'coffinroad',n:2},rw:{money:2400,tp:5,flags:['sulfurstair']},note:'Opens the Sulphur Stair.'}});
