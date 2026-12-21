// ---- the Sonia Sea ----
Object.assign(MOBS,{
 drowned:{n:'Drowned Sailor',seq:8,hp:48,mind:40,atk:10,spd:7,moves:['strike','drag','wail'],look:{model:'wraith',hound:1,col:'#2a4a5a',eyec:'#a0ffff'},gold:14,drop:[['sirenrock',0.25]],undead:1},
 icegull:{n:'Frost Petrel',seq:8,hp:32,mind:30,atk:9,spd:14,moves:['peck','dive'],look:{model:'bird',hound:1,col:'#c8d8e8',eyec:'#40a0ff'},gold:10},
 whalecalf:{n:'Singing Beluga',seq:7,hp:110,mind:90,atk:12,spd:8,moves:['charge','tide','lull'],look:{model:'fish',hound:1,col:'#e0e8f0',eyec:'#305070',big:1},gold:24,drop:[['lavoscrys',0.3]]},
 bellkeeper:{n:'The Bell-Keeper of the Grey Chorus',seq:7,hp:320,mind:140,atk:17,spd:10,moves:['chime','wail','drag','tide','lull','curse'],look:{model:'wraith',hound:1,col:'#3a5a6a',eyec:'#ffe060',big:1},gold:40,boss:1,undead:1,
  drop:[['abyssblood',1],['sirenrock',1]],art:[['knell',0.2]]}});
REGIONS.sea.locs.push(
 {id:'gargas',n:'Gargas Ice Floes',d:'',pool:['icegull','drowned','siren','elderlavos'],cnt:[2,3],scene:'reef',dz:7,wmob:{fog:'drowned',storm:'whalecalf'}},
 {id:'bellwreck',n:'The Drowned Bell',d:'Boss.',boss:['bellkeeper'],scene:'reef',dz:7,open:()=>!!G.flags.bellwreck});
{const bl=REGIONS.sea.locs.find(l=>l.id==='beluga');if(bl){bl.pool=[...bl.pool,'whalecalf'];bl.wmob={fog:'drowned'};}}
const SONIAC={
 mercer:{r:'sea',c:{n:'Captain Ines Mercer',role:'Ship captain, Sonia Island',meet:'A one-eyed captain who hires Beyonders as "deck crew" and pays them like it.',req:()=>true,hint:''},
  p:{at:'bar',look:{coat:'#1a2a3a',trim:'#c9a24a',hat:'wide',hair:'#5a3a20',skin:'#d8b090',long:1,fem:1},likes:['watch','coin','sapphire'],
   bio:['Her ship is the Patience, and it has never lost a crewman to the sea. Only to pirates.','On foggy nights her crew hears a bell under the water. Nobody rings it twice.','She wants the bell silenced before her next run past Gargas.'],svc:[]},
  q:{im1:{t:0,n:'Clear the lanes',d:'Pirates have been shadowing the Patience out of Sonia Island.',need:{kind:'win',loc:'waters',n:3},rw:{money:40,tp:4}},
   im2:{t:1,after:'im1',n:'The ones who stayed down',d:'Drowned sailors climb the anchor chains in the fog. Put them back.',need:{kind:'kill',mob:'drowned',n:4},rw:{money:55,tp:4}},
   im3:{t:2,after:'im2',n:'The bell under Gargas',d:'Follow the ringing past the Gargas floes and find where it comes from.',need:{kind:'win',loc:'gargas',n:3},rw:{money:70,tp:3,flags:['bellwreck']},note:'Opens the Drowned Bell.'}}},
 halvard:{r:'sea',c:{n:'Old Halvard',role:'Whalebone carver, Sonia Island',meet:'He carves scrimshaw from whale bone and listens to it while he works.',req:()=>(G.wr.sea||0)>=2,hint:''},
  p:{at:'bar',look:{coat:'#4a4038',trim:'#d8d0c0',hat:'cap',hair:'#d8d8d8',skin:'#e0c0a0'},likes:['lavos','sirenrock','conch'],
   bio:['Sixty winters on Sonia Island.','He says the belugas sing the names of ships before they sink.','He will not carve bone from the Sea of Beluga Whales. He says it still sings.'],svc:[]},
  q:{oh1:{t:0,n:'Petrel feathers',d:'Frost Petrels nest on the Gargas floes. Their feathers make good quills.',need:{kind:'kill',mob:'icegull',n:4},rw:{money:35,tp:4}},
   oh2:{t:1,after:'oh1',n:'What the whales sing',d:'Listen to the Singing Belugas, and quiet the ones that sing too loud.',need:{kind:'kill',mob:'whalecalf',n:2},rw:{money:60,tp:4}}}}};
for(const [k,o] of Object.entries(SONIAC)){CONTACTS[k]={offers:[],...o.c};PEOPLE[k]=o.p;if(!REGIONS[o.r].contacts.includes(k))REGIONS[o.r].contacts.push(k);for(const [q,Q] of Object.entries(o.q))QUESTS[q]={by:k,...Q};}
// old saves standing in the removed archipelago
const _page28=page;page=function(...a){if(G&&G.region==='rorsted')G.region='bayam';return _page28(...a);};

