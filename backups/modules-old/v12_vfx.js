// ======================= v12 VFX: Sequence 6 (bigger, layered) =======================
Object.assign(PIX,{
 gear:["..k.k..","kkkwkkk",".kwwwk.","kww.wwk",".kwwwk.","kkkwkkk","..k.k.."],
 web:["k...k...k",".k..k..k.","..kkkkk..","..k.k.k..","kkkk.kkkk","..k.k.k..","..kkkkk..",".k..k..k.","k...k...k"],
 bell:["...kk...","..kwwk..",".kwwwwk.",".kwwwwk.","kwwwwwwk","kkkkkkkk","...kk..."],
 qmark:[".kkkk.","kk..kk","....kk","...kk.","..kk..","......","..kk.."],
 face:[".kkkkk.","kwwwwwk","kwkwkwk","kwwwwwk","kwkkkwk","kwwwwwk",".kkkkk."],
 raven:["...kk...","..kwwk..","kkkwwkkk",".kwwwwk.","..kwwk..","...kk..."],
 scroll:["kkkkkkk","kwwwwwk",".kwkwk.",".kwwwk.",".kwkwk.","kwwwwwk","kkkkkkk"],
 seal:[".kkkkk.","kwkkkwk","kkwkwkk","kkkwkkk","kkwkwkk","kwkkkwk",".kkkkk."],
 rose:[".kk.kk.","kwwkwwk","kwwwwwk",".kwwwk.","..kgk..","...g...",".g.g...","..gg..."],
 crown:["k.k.k.k","kwkwkwk","kwwwwwk","kwwwwwk","kkkkkkk"],
 pendulum:["...k...","...k...","...k...","...k...","..kkk..",".kwwwk.",".kwwwk.","..kkk.."]
});
const _playVfxV12=playVfx;
playVfx=function(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 const kick=(u,amt=14)=>fx2({k:'offs',u,keys:[[0,0,0],[.3,dr*amt,0],[1,0,0]],life:24});
 const shake=(u)=>fx2({k:'offs',u,keys:[[0,0,0],[.2,-5,0],[.4,5,0],[.6,-5,0],[1,0,0]],life:34});
 switch(kind){
 // ---- Faceless ----
 case 'thousandfaces':{anim(src,'mind',90);fx2({k:'dim',v:.45,life:110});for(let i=0;i<6;i++)at(i*70,()=>fx2({k:'pix',r:'face',pal:{k:'#2a2a24',w:i%2?'#c8d0c0':'#e8e0d0'},x:hs.x+(Math.random()-.5)*60,y:hs.y-40-i*14,life:30,s:3,fadeIn:1}));
  at(500,()=>fx2({k:'ghostcopy',u:src,x:src.x,y:src.y,life:40}));each((u,i)=>at(700+i*110,()=>{const hh=hd(u);fx2({k:'pix',r:'face',pal:{k:OUT,w:'#c8d0c0'},x:hh.x,y:hh.y-80,life:44,s:4,fadeIn:1});fx2({k:'halo',x:hh.x,y:hh.y,col:'#c8d0c0',life:36});shake(u);}));return {ms:1700};}
 case 'facelessstep':{anim(src,'cast',80);fx2({k:'fade',u:src,life:60});for(let i=0;i<4;i++)at(i*90,()=>fx2({k:'ghostcopy',u:src,x:src.x+(i%2?1:-1)*(20+i*10),y:src.y,life:40}));
  at(520,()=>{fx2({k:'pix',r:'face',pal:{k:'#2a2a24',w:'#f4efe4'},x:hs.x,y:hs.y-70,life:40,s:4,fadeIn:1,brk:1});fx2({k:'shock',x:bs.x,y:bs.y,col:'#c8d0c0',r0:60,r1:10,life:24,w:2});});return {ms:1200};}
 // ---- Conspirer ----
 case 'fireravens':{anim(src,'cast',100);const hx=handOf(src);fx2({k:'flamecol',u:{x:hx.x,y:hx.y+10},w:16,h:50,life:40});
  each((u,i)=>{const b=bodyOf(u);for(let j=0;j<2;j++)at(250+i*120+j*80,()=>{fx2({k:'orb',x0:hx.x,y0:hx.y-20,x1:b.x,y1:b.y,arc:80+j*30,r:3,at:.75,pal:['#fff0a0','#ff6020','#801010'],life:30});fx2({k:'pix',r:'raven',pal:{k:'#401008',w:'#ff8030'},x:hx.x+dr*20,y:hx.y-40-j*20,life:20,s:3});});
   at(700+i*120,()=>{fx2({k:'flamecol',u,w:24,h:80,life:30});burst(b.x,b.y,10,['#fff0a0','#ff6020'],6);kick(u,10);});});at(700,()=>{shakeT=10;flash=.25;flashCol='255,120,40';});return {ms:1500,impact:[720]};}
 case 'conspiracy':{anim(src,'mind',80);fx2({k:'dim',v:.4,life:100});const pts=(tgs||[]).map(k=>U[k]).filter(Boolean);
  pts.forEach((u,i)=>at(i*120,()=>{const b=bodyOf(u);fx2({k:'lens',x:b.x,y:b.y-30,life:50});fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y-20,col:'#ff8040',life:50});}));
  at(600,()=>{for(let i=0;i<pts.length-1;i++){const a1=bodyOf(pts[i]),a2=bodyOf(pts[i+1]);fx2({k:'beam',x0:a1.x,y0:a1.y-40,x1:a2.x,y1:a2.y-40,col:'#ff8040',life:30});}pts.forEach(u=>{const b=bodyOf(u);fx2({k:'cross',x:b.x,y:b.y,life:36,col:'#ff7050'});});});return {ms:1400};}
 // ---- Hypnotist ----
 case 'hypnosis':{anim(src,'mind',100);fx2({k:'dim',v:.5,life:110});const hx=handOf(src);
  for(let i=0;i<6;i++)at(i*90,()=>fx2({k:'pix',r:'pendulum',pal:{k:'#4a3a6a',w:'#e0d0ff'},x:hx.x+dr*10+Math.sin(i*1.4)*24,y:hx.y-40,life:14,s:3}));
  for(let i=0;i<4;i++)at(500+i*90,()=>fx2({k:'shock',x:h.x,y:h.y,col:i%2?'#a080ff':'#e0d0ff',r0:70,r1:6,life:24,w:2}));
  at(950,()=>{fx2({k:'halo',x:h.x,y:h.y,col:'#a080ff',life:50});if(typeof fxZzz==='function')fxZzz(dst);});return {ms:1450,impact:[900]};}
 case 'masssuggest':{anim(src,'mind',100);fx2({k:'dim',v:.5,life:120});for(let i=0;i<4;i++)at(i*120,()=>fx2({k:'shock',x:hs.x,y:hs.y,col:i%2?'#a080ff':'#e0d0ff',r0:10,r1:520,life:34,w:3}));
  each((u,i)=>at(700+i*100,()=>{const hh=hd(u);fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#e0d0ff',b:'#6040a0'},x:hh.x,y:hh.y-72,life:40,s:3,fadeIn:1});fx2({k:'halo',x:hh.x,y:hh.y,col:'#a080ff',life:40});}));return {ms:1600,impact:[800]};}
 // ---- Wind-blessed ----
 case 'windblades':{anim(src,'cast',80);fx2({k:'speed',u:src,dir:dr,life:40});for(let i=0;i<4;i++)at(i*60,()=>fx2({k:'airring',x:hs.x+dr*20,y:hs.y+20,life:14}));
  each((u,i)=>{const b=bodyOf(u);for(let j=0;j<3;j++)at(300+i*60+j*70,()=>{fx2({k:'beam',x0:hs.x,y0:hs.y+10+j*16,x1:b.x,y1:b.y-20+j*20,col:'#c8e8ff',life:8});fx2({k:'slash',x:b.x,y:b.y-20+j*20,life:10,col:'#ffffff',a:j*1.3,big:1});});
   at(560+i*60,()=>{burst(b.x,b.y,10,['#ffffff','#c01020'],7);kick(u,16);});});at(560,()=>{shakeT=12;});return {ms:1300,impact:[560]};}
 case 'galestep':{anim(src,'cast',60);each((u,i)=>at(i*100,()=>{const b=bodyOf(u);for(let j=0;j<3;j++)at(j*60,()=>fx2({k:'airring',x:b.x,y:u.y-10-j*30,life:18}));fx2({k:'offs',u,keys:[[0,0,0],[.4,0,-24],[1,0,0]],life:40});}));return {ms:1100};}
 // ---- Soul Assurer ----
 case 'requiem':{anim(src,'mind',110);fx2({k:'dim',v:.55,life:130});for(let i=0;i<10;i++)at(i*80,()=>fx2({k:'pix',r:'note',pal:{k:'#8090c0',w:'#e0e8ff'},x:hs.x+(Math.random()-.5)*80,y:hs.y-40-Math.random()*40,life:40,s:3,vy:-.6}));
  each((u,i)=>at(800+i*100,()=>{const b=bodyOf(u);fx2({k:'ghostcopy',u,x:u.x,y:u.y-30,life:50});fx2({k:'halo',x:b.x,y:b.y,col:'#a0b8ff',life:50});shake(u);}));at(850,()=>{flash=.2;flashCol='160,180,255';});return {ms:1800,impact:[900]};}
 case 'soulward':{anim(src,'cast',80);each((u,i)=>at(i*120,()=>{const b=bodyOf(u);fx2({k:'shock',x:b.x,y:b.y,col:'#a0b8ff',r0:80,r1:20,life:26,w:3});for(let j=0;j<8;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:u.y-10,vx:0,vy:-1.4,life:36,col:'#e0e8ff'});fx2({k:'halo',x:b.x,y:b.y,col:'#c4ecff',life:44});}));return {ms:1200};}
 // ---- Scribe ----
 case 'record':{anim(src,'cast',60);fx2({k:'pix',r:'book',pal:{k:'#2a3a6a',w:'#e0f0ff'},x:hs.x+dr*24,y:hs.y-40,life:60,s:4,fadeIn:1});for(let i=0;i<8;i++)at(i*40,()=>fx2({k:'ember',x:hs.x+dr*24,y:hs.y-30,vx:(Math.random()-.5)*4,vy:-2-Math.random()*2,life:30,col:i%2?'#a0c8ff':'#ffffff'}));fx2({k:'glyphs',x0:hs.x,y0:hs.y-80,x1:hs.x+dr*40,y1:hs.y-20,life:30});return {ms:700};}
 case 'mirrorrec':{anim(src,'cast',90);fx2({k:'lens',x:bd.x,y:bd.y-30,life:40});fx2({k:'glyphs',x0:h.x,y0:h.y,x1:hs.x,y1:hs.y,life:34});
  at(500,()=>fx2({k:'ghostcopy',u:dst,x:src.x+dr*60,y:src.y,life:60}));at(800,()=>{fx2({k:'beam',x0:src.x+dr*60,y0:hs.y,x1:bd.x,y1:bd.y,col:'#a0c8ff',life:16});});
  at(900,()=>{shakeT=12;fx2({k:'shock',x:bd.x,y:bd.y,col:'#a0c8ff',r0:6,r1:100,life:22,w:4});burst(bd.x,bd.y,14,['#ffffff','#a0c8ff'],7);kick(dst,18);});return {ms:1350,impact:[900]};}
 // ---- Prometheus ----
 case 'stolenfire':{fx2({k:'fade',u:src,life:24});at(160,()=>fx2({k:'offs',u:src,keys:[[0,0,0],[.3,D-dr*70,0],[.7,D-dr*70,0],[1,0,0]],life:56}));
  at(420,()=>{for(let i=0;i<10;i++)fx2({k:'orb',x0:bd.x,y0:bd.y,x1:bs.x,y1:bs.y-20,arc:40,r:1,at:.8,pal:['#fff0a0','#ff8040','#802010'],life:24});});
  at(650,()=>{fx2({k:'flame2',u:dst,pal:['#fff0a0','#ff8040','#c02010'],w:34,h:110,f:1,life:34});shakeT=12;flash=.25;flashCol='255,140,60';kick(dst,18);});return {ms:1300,impact:[650]};}
 case 'theftstr':{anim(src,'curse',70);fx2({k:'ribbon',x0:hs.x,y0:hs.y+20,x1:bd.x,y1:bd.y,col:'#ff8040',life:40});
  at(500,()=>{for(let i=0;i<12;i++)at(i*25,()=>fx2({k:'orb',x0:bd.x+(Math.random()-.5)*30,y0:bd.y,x1:bs.x,y1:bs.y,arc:30,r:2,at:.75,pal:['#ffffff','#ff5040','#601010'],life:22}));fx2({k:'pix',r:'down',pal:{k:'#b0b0b8'},x:h.x,y:h.y-70,life:34,s:3,fadeIn:1});});
  at(900,()=>{fx2({k:'flamecol',u:src,w:26,h:80,life:24});});return {ms:1300};}
 // ---- Notary ----
 case 'notarize':{anim(src,'cast',90);fx2({k:'pix',r:'seal',pal:{k:'#8a6010',w:'#ffe080'},x:hs.x,y:hs.y-90,life:70,s:4,fadeIn:1});at(250,()=>{flash=.3;flashCol='255,230,150';});
  each((u,i)=>at(500+i*100,()=>{const b=bodyOf(u);fx2({k:'pix',r:'seal',pal:{k:'#8a6010',w:'#ffe080'},x:b.x,y:u.y-4,life:40,s:3});fx2({k:'flamecol',u,w:20,h:70,life:24});fx2({k:'halo',x:b.x,y:b.y,col:'#ffe080',life:40});}));return {ms:1300};}
 case 'voidseal':{anim(src,'cast',90);fx2({k:'dim',v:.35,life:90});fx2({k:'pix',r:'seal',pal:{k:'#2a2a30',w:'#ffe080'},x:h.x,y:h.y-90,life:60,s:5,fadeIn:1});
  at(600,()=>{shakeT=10;fx2({k:'shock',x:bd.x,y:bd.y,col:'#ffe080',r0:120,r1:8,life:24,w:4});fx2({k:'cross',x:bd.x,y:bd.y,life:40,col:'#ffe080'});for(let i=0;i<10;i++)fx2({k:'debris',x:bd.x,y:bd.y-30,vx:(Math.random()-.5)*5,vy:-1-Math.random()*3,life:30,col:'#ffe080',s:2});});return {ms:1250};}
 // ---- Pleasure ----
 case 'rapture':{anim(src,'mind',100);fx2({k:'dim',v:.45,life:110});for(let i=0;i<20;i++)at(i*30,()=>fx2({k:'ember',x:hs.x+(Math.random()-.5)*60,y:hs.y,vx:dr*(2+Math.random()*4),vy:-1+Math.random()*2,life:50,col:i%2?'#ff90c0':'#ffe0f0'}));
  each((u,i)=>at(650+i*100,()=>{const hh=hd(u);fx2({k:'pix',r:'heart',pal:{k:'#6a1030',w:'#ff90c0'},x:hh.x,y:hh.y-70,life:40,s:3,fadeIn:1});fx2({k:'halo',x:hh.x,y:hh.y,col:'#ff90c0',life:40});fx2({k:'offs',u,keys:[[0,0,0],[.5,0,6],[1,0,0]],life:40});}));return {ms:1600,impact:[700]};}
 case 'widowsilk':{anim(src,'cast',70);const hx=handOf(src);for(let i=0;i<5;i++)at(i*50,()=>fx2({k:'beam',x0:hx.x,y0:hx.y,x1:bd.x+(i-2)*8,y1:bd.y+(i-2)*14,col:i%2?'#e0e0e8':'#ffffff',life:30}));
  at(400,()=>{fx2({k:'pix',r:'web',pal:{k:'#d8d8e0',w:'#ffffff'},x:bd.x,y:bd.y,life:60,s:5});shake(dst);});at(650,()=>{burst(bd.x,bd.y,10,['#c01020','#ffffff'],5);});return {ms:1200,impact:[620]};}
 // ---- Scrolls Professor ----
 case 'scrollbarrage':{anim(src,'cast',110);const hx=handOf(src);for(let i=0;i<3;i++)at(i*60,()=>fx2({k:'pix',r:'scroll',pal:{k:'#5a4020',w:'#f0e0b0'},x:hx.x+dr*(10+i*16),y:hx.y-30-i*18,life:40,s:3,fadeIn:1}));
  at(400,()=>{fx2({k:'orb',x0:hx.x,y0:hx.y-30,x1:bd.x,y1:bd.y,arc:30,r:4,at:.6,pal:['#fff0a0','#ff8020','#a02010'],life:24});});at(620,()=>{fx2({k:'flamecol',u:dst,w:26,h:90,life:26});shakeT=7;});
  at(700,()=>{fx2({k:'orb',x0:hx.x,y0:hx.y-48,x1:bd.x,y1:bd.y,arc:10,r:3,at:.6,pal:['#ffffff','#a0d8ff','#4080c0'],life:24});});at(920,()=>{fx2({k:'ice',x:bd.x,y:bd.y,life:30});shakeT=7;});
  at(1000,()=>fx2({k:'beam',x0:bd.x+dr*10,y0:0,x1:bd.x,y1:bd.y,col:'#e0e8ff',life:10}));at(1050,()=>{fx2({k:'chainarc',x0:hx.x,y0:hx.y-60,x1:bd.x,y1:bd.y,life:16});flash=.35;flashCol='200,220,255';shakeT=10;burst(bd.x,bd.y,12,['#ffffff','#c8d8ff'],7);kick(dst,16);});
  return {ms:1500,impact:[620,920,1050]};}
 case 'sealedscroll':{anim(src,'cast',80);fx2({k:'pix',r:'scroll',pal:{k:'#5a4020',w:'#f0e0b0'},x:hs.x+dr*20,y:hs.y-60,life:40,s:4,fadeIn:1});at(300,()=>{for(let i=0;i<10;i++)fx2({k:'debris',x:hs.x+dr*20,y:hs.y-50,vx:(Math.random()-.5)*5,vy:-1-Math.random()*2,life:30,col:'#f0e0b0',s:2});});
  each((u,i)=>at(450+i*100,()=>{const b=bodyOf(u);fx2({k:'pix',r:'rune',pal:{k:'#4a8ac8',w:'#c4ecff'},x:b.x,y:b.y-40,life:40,s:3,fadeIn:1});fx2({k:'shock',x:b.x,y:b.y,col:'#c4ecff',r0:70,r1:20,life:22,w:2});}));return {ms:1200};}
 // ---- Artisan ----
 case 'turret':{anim(src,'cast',90);const x=src.x-faceOf(src)*50;for(let i=0;i<8;i++)at(i*50,()=>fx2({k:'debris',x,y:src.y-60,vx:(Math.random()-.5)*3,vy:1,life:20,col:i%2?'#e0a060':'#8a6a40',s:3}));
  at(450,()=>{fx2({k:'pix',r:'gear',pal:{k:'#4a3020',w:'#e0a060'},x,y:src.y-70,life:50,s:4,fadeIn:1});fx2({k:'shock',x,y:src.y-4,col:'#e0a060',r0:8,r1:60,life:20,w:3,flat:1});shakeT=5;});return {ms:1000};}
 case 'overclock':{anim(src,'cast',70);each((u,i)=>at(i*100,()=>{const b=bodyOf(u);fx2({k:'pix',r:'gear',pal:{k:'#4a3020',w:'#e0a060'},x:b.x,y:b.y-60,life:36,s:3,fadeIn:1});for(let j=0;j<8;j++)fx2({k:'ember',x:b.x,y:b.y,vx:(Math.random()-.5)*6,vy:-1-Math.random()*3,life:20,col:'#ffd080'});fx2({k:'speed',u,dir:faceOf(u),life:24});}));return {ms:1100};}
 // ---- Rose Bishop ----
 case 'bloodthorns':{anim(src,'curse',100);fx2({k:'dim',v:.4,life:100});each((u,i)=>at(300+i*110,()=>{fx2({k:'tendril',x:u.x,y:u.y,h:110,col:'#6a0a18',tip:'#ff3040',life:40});for(let j=0;j<10;j++)fx2({k:'debris',x:u.x,y:u.y-30,vx:(Math.random()-.5)*6,vy:-3-Math.random()*3,life:30,col:'#c01020',s:3});kick(u,8);}));
  at(500,()=>{shakeT=10;fx2({k:'pix',r:'rose',pal:{k:'#6a0a18',w:'#ff3040',g:'#4a8a2a'},x:hs.x,y:hs.y-80,life:50,s:4,fadeIn:1});});return {ms:1400,impact:[500]};}
 case 'fleshgraft':{anim(src,'cast',90);fx2({k:'pix',r:'rose',pal:{k:'#6a0a18',w:'#ff7080',g:'#4a8a2a'},x:hs.x,y:hs.y-80,life:60,s:4,fadeIn:1});
  each((u,i)=>at(400+i*120,()=>{const b=bodyOf(u);fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,col:'#ff7080',life:36});for(let j=0;j<10;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:u.y-10,vx:0,vy:-1.5,life:34,col:j%2?'#ff7080':'#ffe0e0'});}));return {ms:1300};}
 // ---- Baron of Corruption ----
 case 'corrupt':{anim(src,'mind',90);fx2({k:'dim',v:.45,life:100});fx2({k:'pix',r:'crown',pal:{k:'#2a1030',w:'#a050c0'},x:hs.x,y:hs.y-80,life:60,s:4,fadeIn:1});
  at(400,()=>{for(let i=0;i<14;i++)at(i*25,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:h.x+(Math.random()-.5)*30,y1:h.y+(Math.random()-.5)*30,arc:40,r:2,at:.8,pal:['#e0a0ff','#a050c0','#2a1030'],life:24}));});
  at(900,()=>{fx2({k:'flame2',u:dst,pal:['#100810','#4a1a5a','#a050c0'],w:30,h:100,f:2,life:36});fx2({k:'pix',r:'crown',pal:{k:'#2a1030',w:'#a050c0'},x:h.x,y:h.y-70,life:40,s:3});});return {ms:1450};}
 case 'decay':{anim(src,'curse',90);fx2({k:'dim',v:.4,life:100});each((u,i)=>at(250+i*110,()=>{const b=bodyOf(u);for(let j=0;j<16;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*50,y:b.y+(Math.random()-.5)*60,vx:0,vy:.8,life:40,col:j%3?'#4a4a3a':'#8ab0a0'});fx2({k:'pix',r:'down',pal:{k:'#8ab0a0'},x:b.x,y:b.y-90,life:34,s:3,fadeIn:1});shake(u);}));return {ms:1350,impact:[600]};}
 }
 return _playVfxV12(kind,src,dst,a,tgs);};
