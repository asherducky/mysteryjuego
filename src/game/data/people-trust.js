// ---- people: trust, where to find them, likes, bios, services, quests ----
REGIONS.tingen.contacts=['mags','hester','smyrin','rook','aldous'];
CONTACTS.aldous={n:'Professor Aldous',role:'Historian, Tingen University',meet:'He is buried in old texts at the university library, and glad of a pair of hands.',req:()=>G.wins>=2,hint:'A history professor pays for help with "unusual" research. (Win 2 fights.)',offers:[]};
const PEOPLE={
 mags:{at:'bar',look:{coat:'#5a3a2a',trim:'#c8a070',hat:'cap',hair:'#7a2a1a',skin:'#c99a78',long:0,fem:1},likes:['fang','sapphire'],
  bio:['Runs the dock labourers. Loud, fair, and remembers every debt.','Lost a brother to "something in the river" years ago. She keeps a list of who hires fighters.','She suspects the smugglers are moving more than goods: sealed things, from Backlund.'],
  svc:[{t:1,kind:'hire'}]},
 hester:{at:'bar',look:{coat:'#4a2a4a',trim:'#d0a0d0',hat:'bonnet',hair:'#c8c0c8',skin:'#e2c4a6',long:1,fem:1},likes:['star','mbflower','ash'],
  bio:['A fortune teller who reads in a corner of the tea room.','Her readings are a little too accurate. She has drunk a potion, long ago.','She watches the cemetery. Something there has been waking the dead for months.'],
  svc:[{t:1,kind:'fortune'},{t:2,kind:'formula',f:'fool9',price:20},{t:2,kind:'formula',f:'dark9',price:24},{t:3,kind:'train',stat:'spi'},{t:4,kind:'unlock',id:'gather_tingen',req:'beyonder',reqd:'Once you are a Beyonder she invites you to a gathering.'}]},
 smyrin:{at:'shop',look:{coat:'#3a3a2a',trim:'#a09060',hat:'none',hair:'#d0d0d0',skin:'#e2c4a6',long:1},likes:['sapphire','illusion','goathorn'],
  bio:['An antique dealer with a good eye and a bad back.','Half his stock was never meant to be sold. The other half was never meant to exist.','He trades with Backlund dealers who sell sealed things.'],
  svc:[{t:2,kind:'unlock',id:'market_tingen'},{t:3,kind:'formula',f:'error9',price:24}]},
 rook:{at:'bar',look:{coat:'#3a4a2a',trim:'#9a8a5a',hat:'wide',hair:'#3a2418',skin:'#a87850',long:1},likes:['fang','chestnut','owleye'],
  bio:['A bounty hunter who drinks alone and tips well.','He tracks by smell. He says that is normal. It is not.','He hunts Beyonders who lost control, for whoever pays.'],
  svc:[{t:1,kind:'formula',f:'red9',price:22}]},
 aldous:{at:'train',look:{coat:'#2a2a3a',trim:'#c8c0b0',hat:'bowler',hair:'#8a8a8a',skin:'#f0d0b0',long:1},likes:['ash','illusion','star'],
  bio:['A historian of the Fourth Epoch, kind and absent-minded.','His research keeps arriving at the same forbidden names.','He knows where formulas are written down, if you know how to ask.'],
  svc:[{t:1,kind:'study'},{t:3,kind:'formula',f:'door9',price:28}]},
 glass:{at:'bar',look:{coat:'#1a1a22',trim:'#c9a24a',hat:'top',hair:'#1a1a1a',skin:'#e2c4a6',long:1},likes:['star','salamander'],bio:['A masked gentleman. Nobody has seen his face.','He collects Beyonders the way others collect stamps.','He answers to someone even he is afraid of.'],
  svc:[{t:0,kind:'formula',f:'vis9',price:30},{t:1,kind:'formula',f:'door9',price:30},{t:1,kind:'unlock',id:'gather_backlund'},{t:2,kind:'unlock',id:'market_backlund',req:'dig50',reqd:'Digest your potion to 50% first.'}]},
 vane:{at:'bar',look:{coat:'#3a2a1a',trim:'#d0a040',hat:'wide',hair:'#1a1a1a',skin:'#a87850',long:1,fem:1},likes:['lavos','manhal','sapphire'],bio:['A smuggler captain with a fast ship and no flag.','She has outrun three navies and one thing that was not a ship.','The reef took her first crew. She wants it back.'],
  svc:[{t:1,kind:'unlock',id:'market_sea'},{t:1,kind:'hire',cls:'deckhand'},{t:2,kind:'formula',f:'tyrant9',price:26}]}
};
PEOPLE.mags.svc[0].cls=['thug','marksman','doctor'];
const BLDN={bar:'the bar',shop:'the General Store',train:'the Training Hall',apoth:'the Apothecary'};
// quests: need = kill (mob, n), win (loc, n), mat (mat, n). Rewards: money (soli), tp (trust points), flags, item, mat.
const QUESTS={
 m1:{by:'mags',t:0,n:'Clear the street',d:'Cultists have been bothering her workers on Iron Cross Street.',need:{kind:'win',loc:'east',n:2},rw:{money:6,tp:3}},
 m2:{by:'mags',t:1,n:'Hound trouble',d:'Wild hounds keep raiding the dock stores. Bring proof.',need:{kind:'mat',mat:'fang',n:2},rw:{money:8,tp:3}},
 m3:{by:'mags',t:2,n:'The riverside job',d:'Smugglers are muscling in on the docks. Mags wants someone she trusts down there.',need:{kind:'kill',mob:'thug',n:2},pre:'river',rw:{money:12,tp:3,flags:['map']},note:'Opens the Riverside Docks now, and the Map when done.'},
 h1:{by:'hester',t:0,n:'A reading',d:'Hester wants ritual ash for a reading. "Cultists carry it like snuff."',need:{kind:'mat',mat:'ash',n:1},rw:{money:3,tp:3}},
 h2:{by:'hester',t:1,n:'Whispers at the grave',d:'"The dead are restless at Raphael Cemetery. Go and see. Come back alive."',need:{kind:'win',loc:'cemetery',n:1},pre:'cemetery',rw:{money:8,tp:3},note:'Opens Raphael Cemetery.'},
 h3:{by:'hester',t:2,n:'Who wakes the dead',d:'Clear the cemetery until whatever drives it shows itself.',need:{kind:'kill',mob:'corpse',n:4},rw:{money:10,tp:3,flags:['crypt']},note:'Opens the Warden\'s Crypt.'},
 h4:{by:'hester',t:3,n:'The Warden',d:'Put the Grave Warden to rest.',need:{kind:'kill',mob:'warden',n:1},rw:{money:30,tp:4,item:'moonfig'}},
 s1:{by:'smyrin',t:0,n:'A red chestnut',d:'A buyer wants a Blood Red Chestnut from the outskirts.',need:{kind:'mat',mat:'chestnut',n:1},rw:{money:9,tp:3}},
 s2:{by:'smyrin',t:2,n:'Something for the back room',d:'Bring a sapphire. Smugglers on the river carry them.',need:{kind:'mat',mat:'sapphire',n:1},rw:{money:6,tp:3,item:'fortune'}},
 r1:{by:'rook',t:0,n:'Into the mist',d:'Rook wants to know if the Misty Woods are hunting ground.',need:{kind:'win',loc:'woods',n:1},pre:'woods',rw:{money:6,tp:3},note:'Opens the Misty Woods.'},
 r2:{by:'rook',t:1,n:'Owl eyes',d:'"Six-legged owls, in the outskirts fog. Bring me eyes."',need:{kind:'mat',mat:'owleye',n:1},rw:{money:12,tp:3}},
 a1:{by:'aldous',t:0,n:'Fetch and carry',d:'Help the professor with crates of old books.',need:{kind:'job',n:1},rw:{money:4,tp:3}},
 a2:{by:'aldous',t:1,n:'Ash for analysis',d:'He wants ritual ash to compare with a Fourth Epoch text.',need:{kind:'mat',mat:'ash',n:2},rw:{money:8,tp:3}},
 v1:{by:'vane',t:0,n:'Clear the waters',d:'Pirates have been shadowing her ship.',need:{kind:'kill',mob:'pirate',n:3},rw:{money:20,tp:3}},
 v2:{by:'vane',t:1,n:'The reef',d:'"The reef took my first crew. Find out what\'s down there."',need:{kind:'win',loc:'reef',n:1},pre:'reef',rw:{money:24,tp:3},note:'Opens the Lavos Reef.'},
 g1:{by:'glass',t:0,n:'A proof of skill',d:'"Clear the sewers of what eats spirits."',need:{kind:'kill',mob:'spiriteater',n:2},rw:{money:30,tp:3}},
 g2:{by:'glass',t:1,n:'The mad sailor',d:'"Something lost control in the Old Chapel. Deal with it."',need:{kind:'win',loc:'chapel',n:1},pre:'chapel',rw:{money:40,tp:3},note:'Opens the Old Chapel.'}
};
// investigations: short text events with stat checks
const CASES=[
 {n:'A light in a shuttered shop',d:'A lamp moves inside a shop that has been closed for weeks.',ch:[
  {t:'Watch from across the street',st:'mnd',dc:4,ok:'You spot a man carrying crates out the back. One drops: a few coins roll free.',okR:{money:3},bad:'Hours pass. Nothing. Your feet are cold.'},
  {t:'Force the back door',st:'phy',dc:5,ok:'The door gives. Inside: a cultist\'s cache.',okR:{mat:'ash',money:2},bad:'Someone was waiting.',badF:'east'}]},
 {n:'A child\'s drawing',d:'A girl shows you a drawing of a "tall man with no face" who visits the cemetery.',ch:[
  {t:'Ask her where',st:'mnd',dc:3,ok:'She points at the cemetery gate. Hester would want to hear this.',okR:{tp:['hester',2]},bad:'She gets shy and runs off.'},
  {t:'Go and look yourself',st:'spd',dc:5,ok:'You glimpse a figure between the graves before it is gone. You find a scrap of strange soil.',okR:{mat:'soil'},bad:'You trip on a grave. Something laughs.'}]},
 {n:'A pickpocket',d:'A boy lifts a gentleman\'s wallet and bolts.',ch:[
  {t:'Chase him',st:'spd',dc:5,ok:'You catch him. The gentleman tips you well.',okR:{money:5},bad:'He is gone into the alleys.'},
  {t:'Follow him quietly',st:'mnd',dc:5,ok:'He leads you to a fence on the river. Mags will want to know.',okR:{tp:['mags',2]},bad:'He spots you and vanishes.'}]},
 {n:'Noises under the bridge',d:'Something growls under the river bridge at dusk.',ch:[
  {t:'Go down',st:'end',dc:4,ok:'A wild hound, wounded. You drive it off and find its old kills.',okR:{mat:'fang',money:1},bad:'It was not alone.',badF:'marsh'},
  {t:'Leave food and watch',st:'mnd',dc:4,ok:'A thin hound eats and slinks off. It leaves a fang behind.',okR:{mat:'fang'},bad:'Nothing comes but rats.'}]}
];

