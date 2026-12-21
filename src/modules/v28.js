// ===== v28: weapon special VFX, Sonia Sea content, Rorsted removed =====
// ---- weapon specials: each gets its own animation ----
let SPECMV=null;
const _cm28=customMove;customMove=async function(a,k,...r){if(a&&a.custom==='wspec'&&/^sp_(trip|draw|fan|hook|sweep|buck)$/.test(a.id||''))SPECMV=a;try{return await _cm28(a,k,...r);}finally{SPECMV=null;}};
const sparks=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp*2,vy:(Math.random()-.5)*sp*2,life:12+Math.random()*10,col});};
const _wfx28=weaponFx;weaponFx=async function(Wp,src,dst,k,tg){const a=SPECMV;if(!a||!dst)return _wfx28(Wp,src,dst,k,tg);
 const q=()=>{const v=U[tg]&&U[tg]._dmgQ;if(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
 const drain=()=>{const v=U[tg]&&U[tg]._dmgQ;while(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
 const b=bodyOf(dst),hs=hd(src),dir=src.x<dst.x?1:-1,mz=()=>src._muzzle||{x:hs.x+dir*40,y:hs.y+56};
 switch(a.id){
  case 'sp_trip':{lungeTo(src,dst,50,80);at(300,()=>{fx2({k:'slash',x:b.x,y:b.y+34,a:dir>0?.9:Math.PI-.9,col:'#c8b898',life:12});for(let i=0;i<8;i++)fx2({k:'debris',x:b.x,y:b.y+40,vx:(Math.random()-.5)*6,vy:-1-Math.random()*3,life:24,col:'#5a5048',s:3});q();});
   at(380,()=>{fx2({k:'offs',u:dst,keys:[[0,0,0],[.25,dir*14,18],[.7,dir*14,18],[1,0,0]],life:40});shakeT=7;});await wait(1150);break;}
  case 'sp_draw':{lungeTo(src,dst,35,70);at(220,()=>{flash=.25;flashCol='255,255,255';});
   at(260,()=>{fx2({k:'slash',x:b.x,y:b.y-4,a:dir>0?-.1:Math.PI+.1,col:'#ffffff',life:14,big:1});fx2({k:'star',x:b.x,y:b.y-4,col:'#ffffff',life:12,big:1});shakeT=9;q();});
   at(330,()=>fx2({k:'slash',x:b.x+dir*4,y:b.y+2,a:dir>0?-.1:Math.PI+.1,col:'#c9a24a',life:12}));at(420,()=>sparks(b.x,b.y,10,'#f0f0ff',5));await wait(1100);break;}
  case 'sp_hook':{lungeTo(src,dst,45,70);at(300,()=>{fx2({k:'slash',x:b.x,y:b.y-20,a:-Math.PI/2+(dir>0?-.4:.4),col:'#e8c090',life:12,big:1});q();shakeT=8;
    fx2({k:'offs',u:dst,keys:[[0,0,0],[.2,dir*6,-16],[1,0,0]],life:26});const h=hd(dst);for(let i=0;i<3;i++)at(200+i*160,()=>fx2({k:'star',x:h.x+(i-1)*14,y:h.y-30,col:'#ffe080',life:18}));});await wait(1150);break;}
  case 'sp_sweep':{lungeTo(src,dst,50,90);const tgs=Object.keys(B.E).filter(e=>B.E[e].hp>0&&U[e]);
   at(300,()=>{for(const e of tgs){const bb=bodyOf(U[e]);fx2({k:'slash',x:bb.x,y:bb.y,a:dir>0?.2:Math.PI-.2,col:'#d8e0f0',life:14,big:1});sparks(bb.x,bb.y,5,'#ffffff');}shakeT=7;q();});await wait(1100);break;}
  case 'sp_fan':{const n=(U[tg]._dmgQ||[]).length||4,T=Array.from({length:n},(_,i)=>260+i*150);anim(src,'shoot',60,{shots:T.map(t=>Math.round(t/16))});
   T.forEach((t,i)=>at(t,()=>{const m=mz();flash=.18;flashCol='255,210,150';fx2({k:'pellets',x0:m.x,y0:m.y,x1:b.x+(Math.random()-.5)*20,y1:b.y+(Math.random()-.5)*30,life:10});sparks(m.x,m.y,5,'#ffd060',3);
    at(60,()=>{fx2({k:'star',x:b.x+(Math.random()-.5)*24,y:b.y+(Math.random()-.5)*30,col:'#ff9040',life:10});shakeT=4;q();});}));
   await wait(T[T.length-1]+700);break;}
  case 'sp_buck':{anim(src,'shoot',60,{shots:[20]});const tgs=Object.keys(B.E).filter(e=>B.E[e].hp>0&&U[e]);
   at(320,()=>{const m=mz();flash=.4;flashCol='255,200,140';shakeT=12;sparks(m.x,m.y,14,'#ffd060',5);
    for(const e of tgs){const bb=bodyOf(U[e]);fx2({k:'pellets',x0:m.x,y0:m.y,x1:bb.x,y1:bb.y,life:20});at(100,()=>{fx2({k:'star',x:bb.x,y:bb.y,col:'#ff6040',life:14,big:1});for(let i=0;i<5;i++)fx2({k:'debris',x:bb.x,y:bb.y,vx:dir*(1+Math.random()*4),vy:-2-Math.random()*3,life:26,col:'#5a2a2a',s:3});});}q();});
   await wait(1200);break;}
  default:return _wfx28(Wp,src,dst,k,tg);}
 drain();};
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
