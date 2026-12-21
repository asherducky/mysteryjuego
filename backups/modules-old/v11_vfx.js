// ======================= v11 VFX: Hermit, Paragon, Hanged Man, Black Emperor =======================
Object.assign(PIX,{
 rune:["..kkkkk..",".k..w..k.","k..w.w..k","k.w...w.k","kwwwwwwwk","k.w...w.k","k..w.w..k",".k..w..k.","..kkkkk.."],
 hexsig:["....k....","...kwk...","kkkwwwkkk",".kw...wk.","..kw.wk..",".kw.k.wk.","kw.k.k.wk","kkk...kkk"],
 book:["kkkkkkkkk","kwwwkwwwk","kwkwkwkwk","kwwwkwwwk","kwkwkwkwk","kwwwkwwwk","kkkkkkkkk"],
 flask:["..kkk..","..kwk..","..kwk..",".kwwwk.","kwcccwk","kccccck","kccccck",".kkkkk."],
 medkit:["kkkkkkk","kwwcwwk","kwwcwwk","kccccck","kwwcwwk","kwwcwwk","kkkkkkk"],
 skull:[".kkkkk.","kwwwwwk","kwkwkwk","kwwwwwk",".kwkwk.",".kkkkk."],
 gem:["..kkk..",".kwcck.","kwccbck","kccbbck",".kcbbk.","..kbk..","...k..."],
 idol:["..kkk..",".kcwck.",".kccck.","..kck..",".kccck.","kccccck","kkkkkkk"],
 ear:[".kkk.","kwwwk","kw.wk","kww.k",".kwwk","..kwk","..kk."],
 scale:["....k....","kkkkkkkkk","k...k...k","kw..k..wk","kkk.k.kkk","....k....","..kkkkk.."],
 coin:[".kkk.","kwcck","kcwck","kccwk",".kkk."],
 heart:[".kk.kk.","kwwkwwk","kwwwwwk",".kwwwk.","..kwk..","...k..."],
 down:["..kk..","..kk..","..kk..","kkkkkk",".kkkk.","..kk.."]
});
const _playVfxV11=playVfx;
playVfx=function(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 const lunge=(dist,life=60)=>fx2({k:'offs',u:src,keys:[[0,0,0],[.35,D-dr*dist,0],[.7,D-dr*dist,0],[1,0,0]],life});
 const kick=(u,amt=14)=>fx2({k:'offs',u,keys:[[0,0,0],[.3,dr*amt,0],[1,0,0]],life:24});
 switch(kind){
 // ---- Hermit ----
 case 'pry':{anim(src,'mind',60);fx2({k:'lens',x:bd.x,y:bd.y-30,life:46});at(300,()=>fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#e0d0ff',b:'#9a7ad8'},x:h.x,y:h.y-74,life:40,s:3,fadeIn:1}));
  at(700,()=>{fx2({k:'cross',x:bd.x,y:bd.y,life:36,col:'#c0a0ff'});fx2({k:'halo',x:h.x,y:h.y-10,col:'#9a7ad8',life:36});});return {ms:1250};}
 case 'hex':{anim(src,'curse',70);fx2({k:'glyphs',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,life:34});
  at(560,()=>{fx2({k:'pix',r:'hexsig',pal:{k:'#5a2a7a',w:'#c080ff'},x:bd.x,y:dst.y-8,life:44,s:4,fadeIn:1});fx2({k:'shock',x:bd.x,y:dst.y-4,col:'#9a50d0',r0:6,r1:60,life:22,w:2,flat:1});burst(bd.x,bd.y,8,['#c080ff','#5a2a7a']);});return {ms:1150,impact:[600]};}
 case 'combatpry':{fx2({k:'lens',x:bd.x,y:bd.y-20,life:24});at(240,()=>{fx2({k:'fade',u:src,life:12});lunge(60,56);});
  at(600,()=>{shakeT=9;fx2({k:'cross',x:bd.x,y:bd.y,life:30,col:'#ffffff'});fx2({k:'shock',x:bd.x,y:bd.y,col:'#c0a0ff',r0:6,r1:56,life:16,w:3});kick(dst,18);burst(bd.x,bd.y,10,['#ffffff','#9a7ad8'],6);});return {ms:1150,impact:[600]};}
 case 'scholarguard':{anim(src,'cast',50);fx2({k:'pix',r:'book',pal:{k:'#3a2a20',w:'#f4efe4'},x:hs.x,y:hs.y-70,life:40,s:3,fadeIn:1});
  at(380,()=>{fx2({k:'halo',x:bs.x,y:bs.y,col:'#e0c070',life:40});fx2({k:'shock',x:bs.x,y:src.y-4,col:'#e0c070',r0:50,r1:16,life:20,w:2,flat:1});});return {ms:950};}
 case 'arcanebolt':{anim(src,'cast',100);const hx=handOf(src);fx2({k:'pix',r:'rune',pal:{k:'#9a7ad8',w:'#ffffff'},x:hx.x+dr*14,y:hx.y-6,life:60,s:3,fadeIn:1});
  at(250,()=>fx2({k:'shock',x:hx.x+dr*14,y:hx.y,col:'#c0a0ff',r0:40,r1:6,life:22,w:2}));fx2({k:'dim',v:.25,life:70});
  at(650,()=>fx2({k:'orb',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,arc:10,r:4,at:.55,pal:['#ffffff','#c0a0ff','#5a2a9a'],life:26}));
  at(960,()=>{shakeT=11;flash=.25;flashCol='190,160,255';fx2({k:'shock',x:bd.x,y:bd.y,col:'#c0a0ff',r0:8,r1:100,life:24,w:4});fx2({k:'pix',r:'rune',pal:{k:'#5a2a9a',w:'#e0d0ff'},x:bd.x,y:bd.y,life:24,s:4});burst(bd.x,bd.y,14,['#ffffff','#c0a0ff','#9a7ad8'],7);kick(dst);});return {ms:1450,impact:[960]};}
 case 'wardsigil':{anim(src,'cast',80);each((u,i)=>at(i*140,()=>{const b=bodyOf(u);fx2({k:'pix',r:'rune',pal:{k:'#4a8ac8',w:'#c4ecff'},x:b.x,y:b.y-40,life:44,s:3,fadeIn:1});at(300,()=>fx2({k:'halo',x:b.x,y:b.y,col:'#c4ecff',life:40}));}));return {ms:1150};}
 // ---- Paragon ----
 case 'recall':{anim(src,'mind',60);fx2({k:'dim',v:.3,life:70});fx2({k:'pix',r:'book',pal:{k:'#4a3a20',w:'#f0e0b0'},x:hs.x,y:hs.y-74,life:60,s:3,fadeIn:1});
  each((u,i)=>at(300+i*120,()=>{const b=bodyOf(u);fx2({k:'lens',x:b.x,y:b.y-26,life:34});fx2({k:'glyphs',x0:hs.x,y0:hs.y-60,x1:b.x,y1:b.y-20,life:24});}));return {ms:1350};}
 case 'nitro':{anim(src,'throw',60,{rel:18});const hx=handOf(src),ys=(tgs||[]).map(k=>U[k]).filter(Boolean),cx=ys.length?ys.reduce((s,u)=>s+u.x,0)/ys.length:bd.x,cy=ys.length?Math.max(...ys.map(u=>u.y))-40:bd.y;
  fx2({k:'pix',r:'flask',pal:{k:OUT,w:'#e8f0ff',c:'#a0e060'},x:hx.x,y:hx.y-20,life:14,s:3});
  at(240,()=>fx2({k:'orb',x0:hx.x,y0:hx.y-10,x1:cx,y1:cy,arc:70,r:2,at:.8,pal:['#e0ffa0','#a0e060','#4a8a2a'],life:26}));
  at(700,()=>{shakeT=14;flash=.4;flashCol='255,200,120';fx2({k:'shock',x:cx,y:cy+30,col:'#ffd080',r0:10,r1:170,life:26,w:5,flat:1});
   each((u,i)=>{const b=bodyOf(u);fx2({k:'flamecol',u,w:22,h:70,life:26});burst(b.x,b.y,10,['#ffffff','#ffb040','#5a4a3a'],8);for(let j=0;j<6;j++)fx2({k:'debris',x:b.x,y:u.y-6,vx:(Math.random()-.5)*6,vy:-3-Math.random()*3,life:34,col:'#4a4038',s:3});});});return {ms:1400,impact:[700]};}
 case 'survival':{anim(src,'cast',50);fx2({k:'pix',r:'medkit',pal:{k:OUT,w:'#f4efe4',c:'#c03030'},x:hs.x+dr*20,y:hs.y-40,life:36,s:3,fadeIn:1});
  at(350,()=>{for(let i=0;i<10;i++)fx2({k:'ember',x:bs.x+(Math.random()-.5)*30,y:src.y-10,vx:0,vy:-1.4-Math.random(),life:36,col:i%2?'#8ff0a0':'#e8ffe8'});fx2({k:'halo',x:bs.x,y:bs.y,col:'#c8b888',life:34});});return {ms:1000};}
 case 'taboo':{anim(src,'curse',60);fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,col:'#c0a050',life:40});
  at(620,()=>{fx2({k:'pix',r:'skull',pal:{k:'#3a3020',w:'#e8dcb0'},x:h.x,y:h.y-72,life:36,s:4,fadeIn:1});fx2({k:'shout',x:h.x,y:h.y,col:'#c0a050',life:28});fx2({k:'offs',u:dst,keys:[[0,0,0],[.25,-5,0],[.5,5,0],[1,0,0]],life:30});});return {ms:1250,impact:[680]};}
 case 'appraise':{anim(src,'mind',50);fx2({k:'lens',x:bd.x,y:bd.y-30,life:50});at(260,()=>fx2({k:'pix',r:'gem',pal:{k:OUT,w:'#ffffff',c:'#e0a050',b:'#8a5020'},x:hs.x+dr*20,y:hs.y-60,life:40,s:3,fadeIn:1}));
  at(700,()=>{for(let i=0;i<8;i++)fx2({k:'debris',x:bd.x,y:bd.y-20,vx:(Math.random()-.5)*5,vy:-1-Math.random()*3,life:30,col:'#e0a050',s:2});fx2({k:'cross',x:bd.x,y:bd.y,life:34,col:'#e0a050'});});return {ms:1250};}
 case 'relic':{anim(src,'cast',90);const hx=handOf(src);fx2({k:'pix',r:'idol',pal:{k:OUT,c:'#d09040',w:'#fff0c0'},x:hx.x+dr*14,y:hx.y-24,life:56,s:3,fadeIn:1});
  at(200,()=>fx2({k:'halo',x:hx.x+dr*14,y:hx.y-20,col:'#ffd080',life:40}));
  at(700,()=>{fx2({k:'beam',x0:hx.x,y0:hx.y-20,x1:bd.x,y1:bd.y,col:'#ffd080',life:16});fx2({k:'beam',x0:hx.x,y0:hx.y-18,x1:bd.x,y1:bd.y+2,col:'#ffffff',life:10});});
  at(820,()=>{shakeT=10;fx2({k:'shock',x:bd.x,y:bd.y,col:'#ffd080',r0:6,r1:90,life:22,w:4});burst(bd.x,bd.y,12,['#fff0c0','#d09040'],6);kick(dst);});return {ms:1350,impact:[820]};}
 // ---- Hanged Man ----
 case 'whisper':{anim(src,'mind',70);fx2({k:'dim',v:.35,life:70});for(let i=0;i<3;i++)at(i*120,()=>fx2({k:'ribbon',x0:hs.x,y0:hs.y+i*8,x1:h.x,y1:h.y+i*8,col:i%2?'#6a1020':'#b02838',life:40}));
  at(760,()=>{fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#ffb0b0',b:'#b02838'},x:h.x,y:h.y-72,life:34,s:3,fadeIn:1});fx2({k:'offs',u:dst,keys:[[0,0,0],[.2,-4,0],[.4,4,0],[.6,-4,0],[1,0,0]],life:34});});return {ms:1350,impact:[780]};}
 case 'aurasense':{anim(src,'mind',60);fx2({k:'dim',v:.45,life:80});fx2({k:'pix',r:'eye',pal:{k:'#2a0a10',w:'#4a1018',b:'#b02838'},x:(hs.x+h.x)/2,y:Math.min(hs.y,h.y)-120,life:70,s:6,fadeIn:1});
  each((u,i)=>at(400+i*110,()=>{const b=bodyOf(u);fx2({k:'halo',x:b.x,y:b.y,col:'#b02838',life:40});}));return {ms:1400};}
 case 'listen':{anim(src,'mind',90);fx2({k:'pix',r:'ear',pal:{k:OUT,w:'#e8c8b0'},x:hs.x-dr*16,y:hs.y-40,life:70,s:3,fadeIn:1});fx2({k:'dim',v:.35,life:90});
  for(let i=0;i<5;i++)at(i*90,()=>fx2({k:'ribbon',x0:hs.x-dr*(160+i*30),y0:hs.y-120+i*40,x1:hs.x,y1:hs.y-20,col:i%2?'#6a1020':'#3a0a40',life:30}));
  at(850,()=>fx2({k:'beam',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,col:'#b02838',life:16}));
  at(980,()=>{shakeT=8;fx2({k:'shout',x:h.x,y:h.y,col:'#ff4060',life:30});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#ff8090',b:'#600010'},x:h.x,y:h.y-72,life:30,s:3});});return {ms:1500,impact:[1000]};}
 case 'madwhisper':{anim(src,'curse',80);each((u,i)=>at(i*140,()=>{const hh=hd(u);fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:hh.x,y1:hh.y,col:'#8a1830',life:36});at(520,()=>{fx2({k:'shout',x:hh.x,y:hh.y,col:'#b02838',life:26});fx2({k:'offs',u,keys:[[0,0,0],[.3,-4,0],[.6,4,0],[1,0,0]],life:26});});}));return {ms:1350,impact:[700]};}
 case 'shadowsummon':{anim(src,'curse',100);fx2({k:'dim',v:.45,life:90});fx2({k:'shock',x:bd.x,y:dst.y-2,col:'#2a0a20',r0:70,r1:10,life:30,w:6,flat:1});
  at(380,()=>{fx2({k:'flame2',u:dst,pal:['#000000','#1a0a1a','#4a1028'],w:44,h:120,f:1,life:50});for(let i=0;i<14;i++)fx2({k:'debris',x:bd.x+(Math.random()-.5)*60,y:dst.y,vx:(Math.random()-.5)*2,vy:-3-Math.random()*4,life:40,col:i%3?'#0a0a0e':'#6a1020',s:3});});
  at(800,()=>{shakeT=10;fx2({k:'shock',x:bd.x,y:bd.y,col:'#b02838',r0:6,r1:70,life:20,w:3});kick(dst,10);});return {ms:1450,impact:[800]};}
 case 'shadowcurse':{anim(src,'curse',80);fx2({k:'ghostcopy',u:dst,x:dst.x+dr*34,y:dst.y,life:60});
  at(500,()=>{fx2({k:'cross',x:dst.x+dr*34,y:bd.y,life:30,col:'#b02838'});fx2({k:'pix',r:'down',pal:{k:'#b02838'},x:h.x,y:h.y-70,life:34,s:3,fadeIn:1});});
  at(760,()=>{fx2({k:'flame2',u:dst,pal:['#2a0a30','#6a1a5a','#b02838'],w:26,h:70,f:2,life:30});kick(dst,8);});return {ms:1300,impact:[760]};}
 // ---- Black Emperor ----
 case 'eloquence':{anim(src,'mind',60);fx2({k:'pix',r:'scale',pal:{k:'#8ab0a0',w:'#e8f0e8'},x:hs.x+dr*10,y:hs.y-80,life:50,s:3,fadeIn:1});
  at(400,()=>fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,col:'#8ab0a0',life:36}));at(800,()=>{fx2({k:'pix',r:'down',pal:{k:'#b0b0b8'},x:h.x,y:h.y-70,life:34,s:3,fadeIn:1});fx2({k:'halo',x:h.x,y:h.y-10,col:'#8ab0a0',life:30});});return {ms:1250};}
 case 'loophole':{fx2({k:'lens',x:bd.x,y:bd.y-10,life:22});at(220,()=>lunge(54,46));
  at(520,()=>{shakeT=6;for(let i=0;i<3;i++)at(i*60,()=>fx2({k:'cross',x:bd.x+(i-1)*10,y:bd.y-12+i*12,life:22,col:'#e8f0e8'}));burst(bd.x,bd.y,6,'#8ab0a0',5);kick(dst,10);});return {ms:1000,impact:[540]};}
 case 'barbarian':{fx2({k:'flamecol',u:src,w:30,h:90,life:30});at(300,()=>lunge(46,50));
  at(620,()=>{shakeT=16;flash=.2;flashCol='255,120,80';fx2({k:'shock',x:bd.x,y:dst.y-4,col:'#ff8050',r0:10,r1:130,life:26,w:5,flat:1});fx2({k:'shock',x:bd.x,y:bd.y,col:'#ffffff',r0:4,r1:60,life:16,w:3});
   for(let i=0;i<10;i++)fx2({k:'debris',x:bd.x,y:dst.y-4,vx:(Math.random()-.5)*7,vy:-3-Math.random()*4,life:36,col:i%2?'#5a4a3a':'#8a7a6a',s:4});kick(dst,26);});return {ms:1300,impact:[620]};}
 case 'unbowed':{anim(src,'cast',40);fx2({k:'shock',x:bs.x,y:bs.y,col:'#8ab0a0',r0:80,r1:12,life:22,w:3});at(260,()=>{fx2({k:'halo',x:bs.x,y:bs.y,col:'#c8e0d8',life:40});fx2({k:'offs',u:src,keys:[[0,0,0],[.3,0,4],[1,0,0]],life:20});});return {ms:900};}
 case 'bribeweak':{anim(src,'throw',60,{rel:14});const hx=handOf(src);each((u,i)=>at(i*90,()=>{const b=bodyOf(u);fx2({k:'orb',x0:hx.x,y0:hx.y-10,x1:b.x,y1:b.y-20,arc:60,r:2,at:.75,pal:['#fff0a0','#e0b040','#8a6020'],life:24});
   at(560,()=>{fx2({k:'pix',r:'coin',pal:{k:'#6a4a10',w:'#fff0a0',c:'#e0b040'},x:b.x,y:b.y-40,life:30,s:3});fx2({k:'pix',r:'down',pal:{k:'#b0b0b8'},x:b.x,y:b.y-80,life:30,s:3,fadeIn:1});});}));return {ms:1350,impact:[700]};}
 case 'bribecharm':{anim(src,'throw',50,{rel:14});const hx=handOf(src);fx2({k:'orb',x0:hx.x,y0:hx.y-10,x1:bd.x,y1:bd.y-20,arc:70,r:2,at:.75,pal:['#fff0a0','#e0b040','#8a6020'],life:26});
  at(600,()=>{fx2({k:'pix',r:'coin',pal:{k:'#6a4a10',w:'#fff0a0',c:'#e0b040'},x:bd.x,y:bd.y-30,life:24,s:3});fx2({k:'pix',r:'heart',pal:{k:'#6a1030',w:'#ff90c0'},x:h.x,y:h.y-74,life:40,s:3,fadeIn:1});fx2({k:'halo',x:h.x,y:h.y-10,col:'#ff90c0',life:36});});return {ms:1250,impact:[640]};}
 }
 return _playVfxV11(kind,src,dst,a,tgs);};
