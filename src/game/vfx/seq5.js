// ---- the pixel VFX for every Seq 5 ability ----
const _playVfx53=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src||!dst)return _playVfx53(kind,src,dst,a,tgs);
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst);
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 switch(kind){
  case 'marionette':{anim(src,'mind',90);fx2({k:'dim',v:.4,life:80});for(let i=0;i<5;i++)at(i*70,()=>fx2({k:'ribbon',x0:hs.x+(i-2)*8,y0:hs.y-60,x1:h.x+(i-2)*10,y1:h.y-20+i*14,col:i%2?'#f0e0b0':'#c9a24a',life:40}));
   at(420,()=>{fx2({k:'shock',x:bd.x,y:dst.y-2,col:'#c9a24a',r0:50,r1:8,life:24,w:3,flat:1});burst(h.x,h.y,10,['#f0e0b0','#c9a24a'],3);});return {ms:1000,impact:[460]};}
  case 'threads':{anim(src,'mind',90);each((u,i)=>{const hh=hd(u);for(let j=0;j<3;j++)at(i*60+j*60,()=>fx2({k:'ribbon',x0:hs.x,y0:hs.y-40,x1:hh.x+(j-1)*12,y1:hh.y+j*20,col:'#f0e0b0',life:34}));at(300+i*60,()=>burst(hh.x,hh.y+20,6,'#f0e0b0',2));});return {ms:950,impact:[340]};}
  case 'reap':{lungeTo(src,dst,40,70);at(260,()=>{for(let i=0;i<9;i++)fx2({k:'line',x:bd.x,y:bd.y,a:-.9+i*.05*dr,len:90,d0:10,life:12,col:i%2?'#ff6040':'#ffffff'});fx2({k:'shock',x:bd.x,y:bd.y,col:'#ff4020',r0:10,r1:80,life:18,w:5});burst(bd.x,bd.y,14,['#ff4020','#2a0a0a','#ffffff'],6);shakeT=10;});return {ms:900,impact:[280]};}
  case 'weakinv':{anim(src,'mind',70);for(let i=0;i<3;i++)at(i*120,()=>fx2({k:'cross',x:bd.x+(i-1)*18,y:bd.y-20+i*20,life:30,col:'#ff9a3c'}));at(200,()=>fx2({k:'shock',x:h.x,y:h.y,col:'#ff9a3c',r0:60,r1:10,life:24,w:2}));return {ms:800};}
  case 'dreamwalk':{anim(src,'mind',110);fx2({k:'dim',v:.65,life:150});for(let i=0;i<8;i++)at(i*60,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,arc:40+i*10,r:1,at:.6,pal:['#ffffff','#c0a0ff','#4a3a7a'],life:28}));
   at(500,()=>{fx2({k:'shock',x:h.x,y:h.y,col:'#c0a0ff',r0:10,r1:140,life:40,w:3});fx2({k:'shock',x:hs.x,y:hs.y,col:'#c0a0ff',r0:10,r1:100,life:40,w:2});});return {ms:900,impact:[500]};}
  case 'placate':{anim(src,'mind',80);each((u,i)=>{const hh=hd(u);at(i*90,()=>{fx2({k:'halo',x:hh.x,y:hh.y-30,col:'#c0d8ff',life:50});for(let j=0;j<5;j++)fx2({k:'ember',x:hh.x+(Math.random()-.5)*30,y:hh.y,vx:0,vy:-1,life:36,col:'#e0e8ff'});});});return {ms:900};}
  case 'oceansong':{anim(src,'mind',100);for(let i=0;i<4;i++)at(i*120,()=>fx2({k:'shock',x:bs.x,y:bs.y-20,col:i%2?'#80d0ff':'#2a8aa0',r0:20,r1:260,life:36,w:3}));
   for(let i=0;i<10;i++)at(i*60,()=>fx2({k:'text',x:bs.x+(Math.random()-.5)*80,y:bs.y-60,t:'♪',col:'#a0e0ff',life:50,vy:-.8,size:14+i%3*4}));return {ms:900};}
  case 'boltarrow':{anim(src,'mind',60);at(220,()=>{fx2({k:'beam',x0:hs.x+dr*20,y0:hs.y,x1:h.x,y1:h.y,col:'#e0f0ff',life:12});fx2({k:'beam',x0:hs.x+dr*20,y0:hs.y+3,x1:h.x,y1:h.y+3,col:'#6ab0ff',life:16});flash=.35;flashCol='200,220,255';});
   at(300,()=>{fx2({k:'shock',x:h.x,y:h.y,col:'#c0e0ff',r0:8,r1:90,life:20,w:4});burst(h.x,h.y,12,['#ffffff','#80c0ff'],7);shakeT=8;});return {ms:850,impact:[310]};}
  case 'bindspirit':{anim(src,'curse',90);fx2({k:'dim',v:.4,life:70});at(200,()=>{fx2({k:'ribbon',x0:h.x,y0:h.y,x1:hs.x,y1:hs.y-20,col:'#a0a8ff',life:30});burst(h.x,h.y,8,['#ffffff','#a0a8ff'],3);});
   for(let i=0;i<2;i++)at(400+i*120,()=>fx2({k:'halo',x:hs.x+(i?20:-20),y:hs.y-50,col:'#a0a8ff',life:40}));return {ms:850,impact:[260]};}
  case 'releasespirits':{anim(src,'curse',100);fx2({k:'dim',v:.5,life:100});fx2({k:'shock',x:bs.x,y:bs.y-30,col:'#a0a8ff',r0:10,r1:120,life:30,w:3});return {ms:700,impact:[200]};}
  case 'blink':{fx2({k:'fade',u:src,life:16});for(let i=0;i<4;i++)at(i*40,()=>fx2({k:'ghostcopy',u:src,x:src.x+(dst.x-src.x)*i/4,y:src.y,life:18}));
   at(200,()=>{fx2({k:'shock',x:bd.x-dr*30,y:bd.y,col:'#b0e0ff',r0:40,r1:6,life:16,w:3});for(let i=0;i<6;i++)fx2({k:'line',x:bd.x,y:bd.y,a:i*1.05,len:50,d0:10,life:12,col:'#e0f4ff'});shakeT=8;});return {ms:750,impact:[240]};}
  case 'travdoor':{anim(src,'mind',90);each((u,i)=>{const b=bodyOf(u);at(i*80,()=>{fx2({k:'shock',x:b.x,y:b.y,col:'#b0e0ff',r0:90,r1:10,life:34,w:4});fx2({k:'halo',x:b.x,y:b.y-40,col:'#e0f4ff',life:40});});});return {ms:900};}
  case 'stealpower':case 'stealintent':{anim(src,'mind',80);at(150,()=>fx2({k:'shock',x:h.x,y:h.y,col:'#e0e0a0',r0:50,r1:6,life:22,w:3}));
   for(let i=0;i<6;i++)at(220+i*50,()=>fx2({k:'orb',x0:h.x,y0:h.y,x1:hs.x,y1:hs.y-10,arc:20+i*6,r:1,at:.7,pal:['#ffffff','#e0e0a0','#6a6a30'],life:22}));return {ms:900,impact:[260]};}
  case 'stolenuse':case 'grazeduse':{const col=kind==='stolenuse'?'#e0e0a0':'#c02838';anim(src,'curse',80);each((u,i)=>{const hh=hd(u);at(200+i*60,()=>{fx2({k:'orb',x0:hs.x,y0:hs.y,x1:hh.x,y1:hh.y,arc:40,r:2,at:.7,pal:['#ffffff',col,'#2a1a1a'],life:20});});
   at(400+i*60,()=>{fx2({k:'shock',x:hh.x,y:hh.y,col,r0:8,r1:70,life:18,w:3});burst(hh.x,hh.y,8,['#ffffff',col],5);});});return {ms:850,impact:[420]};}
  case 'holylight':{anim(src,'mind',100);fx2({k:'dim',v:.5,life:90});at(250,()=>{fx2({k:'flamecol',u:dst,w:30,h:200,life:34,col:'#ffe080'});for(let i=0;i<3;i++)fx2({k:'beam',x0:bd.x+(i-1)*10,y0:0,x1:bd.x+(i-1)*10,y1:dst.y,col:i===1?'#ffffff':'#ffe080',life:26});flash=.5;flashCol='255,240,190';});
   at(330,()=>{fx2({k:'shock',x:bd.x,y:dst.y-2,col:'#ffe080',r0:10,r1:120,life:26,w:6,flat:1});burst(bd.x,bd.y,16,['#ffffff','#ffd060'],6);shakeT=12;});return {ms:1000,impact:[340]};}
  case 'purehalo':{anim(src,'mind',100);for(let i=0;i<3;i++)at(i*150,()=>fx2({k:'shock',x:540,y:500,col:'#ffe090',r0:40,r1:520,life:40,w:4,flat:1}));
   each((u,i)=>{const hh=hd(u);at(200+i*80,()=>fx2({k:'halo',x:hh.x,y:hh.y-34,col:'#ffe090',life:60}));});return {ms:950};}
  case 'spreadplague':{anim(src,'curse',90);fx2({k:'dim',v:.35,life:90});each((u,i)=>{const b=bodyOf(u);at(150+i*80,()=>{fx2({k:'orb',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,arc:50,r:2,at:.7,pal:['#c0ff80','#80c040','#304a10'],life:24});});
   at(360+i*80,()=>{for(let j=0;j<10;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:b.y+(Math.random()-.5)*40,vx:(Math.random()-.5),vy:-.5,life:40,col:j%2?'#80c040':'#3a5a1a'});});});return {ms:950,impact:[380]};}
  case 'agony':{anim(src,'curse',80);at(200,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col:'#80c040',r0:80,r1:6,life:22,w:5});});at(380,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col:'#c02040',r0:6,r1:110,life:24,w:6});burst(bd.x,bd.y,18,['#80c040','#c02040','#ffffff'],7);shakeT=12;});return {ms:900,impact:[400]};}
  case 'chartstar':{anim(src,'mind',80);const n=(B&&B.P[src.key]&&B.P[src.key].fx.stars)||1;for(let i=0;i<n;i++)at(i*90,()=>{fx2({k:'star',x:bs.x-60+i*60,y:bs.y-150,col:'#c0c8ff',life:60,big:1});fx2({k:'beam',x0:bs.x-60+i*60,y0:bs.y-150,x1:bs.x,y1:bs.y-40,col:'#8090e0',life:14});});return {ms:800};}
  case 'starpillar':{const n=Math.max(1,(a&&a._stars)||1);anim(src,'mind',110);fx2({k:'dim',v:.6,life:120});each((u,i)=>{const b=bodyOf(u);at(200+i*80,()=>{for(let j=0;j<n+1;j++)fx2({k:'beam',x0:b.x+(j-n/2)*10,y0:0,x1:b.x+(j-n/2)*10,y1:u.y,col:j%2?'#ffffff':'#a0a8ff',life:24});
   fx2({k:'shock',x:b.x,y:u.y-2,col:'#c0c8ff',r0:10,r1:60+n*20,life:26,w:5,flat:1});burst(b.x,b.y,8+n*4,['#ffffff','#a0a8ff'],6);});});at(260,()=>{shakeT=6+n*3;flash=.2+n*.1;flashCol='200,210,255';});return {ms:1000,impact:[300]};}
  case 'predict':{anim(src,'mind',90);for(let i=0;i<7;i++)at(i*50,()=>fx2({k:'star',x:200+i*120,y:60+((i*37)%50),col:'#e0d0ff',life:60}));each((u,i)=>{const hh=hd(u);at(250+i*80,()=>fx2({k:'shock',x:hh.x,y:hh.y,col:'#e0d0ff',r0:40,r1:8,life:22,w:2}));});return {ms:850};}
  case 'starcurse':{anim(src,'mind',70);at(120,()=>fx2({k:'star',x:hs.x,y:hs.y-70,col:'#c080ff',life:30,big:1}));at(260,()=>{fx2({k:'beam',x0:hs.x,y0:hs.y-70,x1:h.x,y1:h.y,col:'#c080ff',life:16});fx2({k:'beam',x0:hs.x,y0:hs.y-68,x1:h.x,y1:h.y+2,col:'#ffffff',life:10});});
   at(330,()=>{fx2({k:'shock',x:h.x,y:h.y,col:'#c080ff',r0:8,r1:80,life:20,w:4});burst(h.x,h.y,10,['#ffffff','#c080ff','#4a2a6a'],5);});return {ms:850,impact:[340]};}
  case 'graze':{anim(src,'curse',100);fx2({k:'dim',v:.5,life:100});at(250,()=>{for(let i=0;i<10;i++)fx2({k:'orb',x0:bd.x+(Math.random()-.5)*30,y0:bd.y,x1:hs.x,y1:hs.y,arc:20+i*5,r:1,at:.8,pal:['#ffffff','#e08090','#6a1020'],life:30});});return {ms:1000,impact:[300]};}
  case 'soulguide':{anim(src,'mind',100);at(200,()=>{fx2({k:'beam',x0:bd.x,y0:0,x1:bd.x,y1:dst.y,col:'#e0e8ff',life:30});fx2({k:'halo',x:h.x,y:h.y-30,col:'#ffffff',life:60});for(let i=0;i<12;i++)fx2({k:'ember',x:bd.x+(Math.random()-.5)*30,y:dst.y,vx:0,vy:-2,life:40,col:'#e0e8ff'});});return {ms:1000};}
  case 'disorder':case 'tilt':{anim(src,'curse',90);fx2({k:'dim',v:.35,life:80});for(let i=0;i<8;i++)at(i*60,()=>fx2({k:'text',x:200+Math.random()*700,y:120+Math.random()*200,t:['?','!','✺','§'][i%4],col:i%2?'#8ab0a0':'#e0e0e0',life:40,vy:-.6,size:18}));
   at(300,()=>fx2({k:'shock',x:540,y:420,col:'#8ab0a0',r0:20,r1:400,life:30,w:3}));return {ms:850};}
 }
 return _playVfx53(kind,src,dst,a,tgs);};
// a few Seq 5 creatures live outside Amantha
Object.assign(MOBS,{
 dreamrat:MB('Dream-Eating Rat',5,330,320,24,18,['bite','curse','lull'].filter(x=>MOVES[x]),LK('rabbit',{col:'#5a4a5a',eyec:'#e0a0ff'}),{drop:[['ratheart',.5]],gold:110,dodge:20}),
 danceturtle:MB('Enchanted Dancing Giant Turtle',5,460,260,22,8,['bite','ward','wave'],{model:'mound',hound:1,col:'#2a6a5a',eyec:'#80ffe0'},{drop:[['turtlecrystal',.5]],gold:110}),
 sirenqueen:MB('Siren Matriarch',5,320,380,24,15,['wail','curse','bite'],{model:'bird',hound:1,col:'#1a5a6a',eyec:'#a0ffff'},{drop:[['sirenthroat',.5]],gold:110,dodge:15}),
 jellyfish:MB('Crystal Jellyfish',5,300,340,23,12,['wave','curse','ward'],LK('wraith',{col:'#80c0e0',eyec:'#ffffff'}),{drop:[['jellycluster',.5],['tideshell',.6]],gold:110,dodge:15}),
 obninsk:MB('Obninsk',5,640,300,27,7,['bite','smash','drag'],LK(MOBS.marlin?'marlin':'squid',{col:'#1a2a3a',eyec:'#ff4020'}),{drop:[['jellycluster',.3]],gold:160})});
if(MOBS.ancientwraith)MOBS.ancientwraith.drop.push(['wraithdust',.4]);
REGIONS.sea.locs.push({id:'sea5',n:'The Singing Deep',d:'Far past the whale roads, where the sea gets louder than the wind. Sequence 5 waters.',pool:['sirenqueen','jellyfish','obninsk'],cnt:[2,3],scene:'reef',dz:5,open:()=>actP().some(m=>m.path&&m.seq<=6),rumor:'Sailors won\'t talk about the waters past the whales. (Reach Sequence 6.)'});
{const l=REGIONS.backlund.locs.find(x=>x.id==='b6');if(l)l.pool.push('dreamrat');}
{const l=REGIONS.pritz.locs.find(x=>x.id==='p6');if(l)l.pool.push('danceturtle');}
// formulas: the Backlund gathering's rare stock now reaches Seq 5
for(const p of PK)VENUES.gather_backlund.rare[p+5]=5750;
// groups give formulas up to Seq 5 now
facGift=function(f){const F=FACS[f.id];const p=F.path||(me()&&me().path);if(!p)return null;
 const m=G.party.find(x=>x.path===p&&!x.merc),s=(m?m.seq:10)-1;if(!F.path&&G.fac.mi<2)return null;
 if(s<5||!facF(p,s)||G.formulas[p+s])return null;G.formulas[p+s]=1;knowPath(p);return `the ${PATHS[p].seq[seqIdx(s)]} formula`;};

