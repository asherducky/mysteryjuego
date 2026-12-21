// ======================= v15 VFX: lore abilities =======================
Object.assign(PIX,{
 mirror2:[".kkkkk.","kwwwwck","kwwwcck","kwwccck","kwcccck","kccccck",".kkkkk."],
 spear:["........kk","......kkwk",".....kwwk.","....kwwk..","...kwwk...","..kwwk....",".kwwk.....","kwwk......","kkk......."],
 leaf:["..kk..",".kwwk.","kwwwwk","kwwwwk",".kwwk.","..kk..","..k...","..k..."],
 bolt:["...kk","..kwk",".kwk.","kwwkk","kkwwk",".kwk.","kwk..","kk..."],
 scale2:["..kk..",".kwwk.","kwccwk","kwccwk",".kwwk.","..kk.."]
});
const _playVfxV15=playVfx;
playVfx=function(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 const kick=(u,amt=14)=>fx2({k:'offs',u,keys:[[0,0,0],[.3,dr*amt,0],[1,0,0]],life:24});
 const shake=u=>fx2({k:'offs',u,keys:[[0,0,0],[.2,-5,0],[.4,5,0],[.6,-5,0],[1,0,0]],life:34});
 const halo=(u,col)=>{const b=bodyOf(u);fx2({k:'halo',x:b.x,y:b.y,col,life:40});};
 switch(kind){
 case 'flamejump':{fx2({k:'flamecol',u:src,w:24,h:90,life:26});at(160,()=>fx2({k:'fade',u:src,life:30}));at(260,()=>{fx2({k:'flamecol',u:{x:dst.x-dr*40,y:dst.y},w:24,h:90,life:30});fx2({k:'offs',u:src,keys:[[0,0,0],[.05,D+dr*10,0],[.7,D+dr*10,0],[1,0,0]],life:60});});
  at(520,()=>{shakeT=8;fx2({k:'slash',x:bd.x,y:bd.y,life:12,col:'#ffb040',a:.6,big:1});burst(bd.x,bd.y,12,['#fff0a0','#ff6020'],6);kick(dst,-14);});return {ms:1250,impact:[520]};}
 case 'dmgtransfer':{anim(src,'cast',70);for(let i=0;i<3;i++)at(i*90,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:'#e0c0ff',r0:70,r1:12,life:24,w:2}));at(350,()=>{fx2({k:'pix',r:'paperman',pal:{k:'#3a3440',w:'#e0c0ff'},x:hs.x,y:hs.y-70,life:40,s:3,fadeIn:1});halo(src,'#e0c0ff');});return {ms:1000};}
 case 'illusion2':{anim(src,'cast',90);fx2({k:'dim',v:.35,life:100});each((u,i)=>at(250+i*90,()=>{for(let j=0;j<3;j++)fx2({k:'ghostcopy',u:src,x:u.x+(j-1)*50,y:u.y,life:50});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#9ab8d8',b:'#304060'},x:hd(u).x,y:hd(u).y-70,life:36,s:3,fadeIn:1});}));return {ms:1350};}
 case 'firearmor':{anim(src,'cast',70);fx2({k:'flamecol',u:src,w:36,h:120,life:40});at(300,()=>{fx2({k:'shock',x:bs.x,y:bs.y,col:'#ff8030',r0:80,r1:20,life:24,w:3});for(let i=0;i<14;i++)fx2({k:'ember',x:bs.x+(Math.random()-.5)*50,y:src.y-Math.random()*100,vx:0,vy:-1.2,life:30,col:i%2?'#ffb040':'#ff6020'});});return {ms:1000};}
 case 'blazingspear':{anim(src,'throw',70,{rel:20});const hx=handOf(src);fx2({k:'flamecol',u:{x:hx.x,y:hx.y+10},w:10,h:40,life:24});at(150,()=>fx2({k:'pix',r:'spear',pal:{k:'#a02010',w:'#ffb040'},x:hx.x,y:hx.y-30,life:16,s:3,flip:dr<0}));
  at(320,()=>{fx2({k:'beam',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,col:'#ffd080',life:12});fx2({k:'orb',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,arc:4,r:3,at:.4,pal:['#ffffff','#ffb040','#c02010'],life:18});});
  at(520,()=>{shakeT=12;flash=.25;flashCol='255,150,60';fx2({k:'flame2',u:dst,pal:['#fff0a0','#ff8020','#a02010'],w:30,h:110,f:1,life:34});kick(dst,22);});return {ms:1200,impact:[520]};}
 case 'dragonscales':{anim(src,'cast',80);for(let i=0;i<12;i++)at(i*40,()=>fx2({k:'pix',r:'scale2',pal:{k:'#2a1a4a',w:'#e0d0ff',c:'#8060c0'},x:bs.x+(Math.random()-.5)*40,y:bs.y+(Math.random()-.5)*70,life:26,s:2}));at(500,()=>{halo(src,'#a080e0');fx2({k:'shock',x:bs.x,y:bs.y,col:'#a080e0',r0:70,r1:20,life:22,w:3});});return {ms:1100};}
 case 'psyinvis':case 'invis':case 'shadowlurk':{anim(src,'cast',60);const col=kind==='shadowlurk'?'#2a1a30':kind==='invis'?'#c0d0e0':'#a080e0';
  fx2({k:'ghostcopy',u:src,x:src.x,y:src.y,life:40});at(200,()=>fx2({k:'fade',u:src,life:50}));for(let i=0;i<10;i++)at(i*40,()=>fx2({k:'ember',x:bs.x+(Math.random()-.5)*40,y:src.y-Math.random()*110,vx:0,vy:kind==='shadowlurk'?1.5:-1,life:28,col}));
  if(kind==='shadowlurk')at(150,()=>fx2({k:'shock',x:bs.x,y:src.y-4,col:'#1a0a20',r0:60,r1:10,life:26,w:5,flat:1}));return {ms:1000};}
 case 'sunhalo':{anim(src,'cast',80);fx2({k:'pix',r:'sunsig',pal:{k:'#f0c040',w:'#ffffff'},x:hs.x,y:hs.y-90,life:50,s:4,fadeIn:1});at(250,()=>{flash=.2;flashCol='255,230,150';});each((u,i)=>at(400+i*90,()=>{halo(u,'#ffe080');const b=bodyOf(u);for(let j=0;j<8;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:u.y-10,vx:0,vy:-1.4,life:30,col:'#fff0a0'});}));return {ms:1200};}
 case 'cleave':{fx2({k:'flamecol',u:src,w:20,h:80,life:24});at(200,()=>fx2({k:'offs',u:src,keys:[[0,0,0],[.35,D-dr*70,0],[.7,D-dr*70,0],[1,0,0]],life:54}));
  at(480,()=>{shakeT=12;flash=.3;flashCol='255,240,190';fx2({k:'slash',x:bd.x,y:bd.y-10,life:14,col:'#fff0a0',a:-.9,big:1});fx2({k:'slash',x:bd.x,y:bd.y+10,life:14,col:'#ffffff',a:2.2,big:1});fx2({k:'beam',x0:bd.x,y0:0,x1:bd.x,y1:dst.y,col:'#fff0a0',life:14});kick(dst,18);});return {ms:1150,impact:[480]};}
 case 'mirrorsub':{anim(src,'cast',60);fx2({k:'pix',r:'mirror2',pal:{k:'#4a3a4a',w:'#ffffff',c:'#c0c8e0'},x:hs.x+dr*30,y:hs.y-20,life:50,s:4,fadeIn:1});at(300,()=>fx2({k:'ghostcopy',u:src,x:src.x-dr*30,y:src.y,life:60}));return {ms:1000};}
 case 'bloodcurse':{anim(src,'curse',90);fx2({k:'dim',v:.35,life:90});fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:bd.x,y1:bd.y,col:'#a01020',life:44});
  at(600,()=>{for(let i=0;i<16;i++)fx2({k:'ember',x:bd.x+(Math.random()-.5)*40,y:bd.y+(Math.random()-.5)*60,vx:0,vy:1.4,life:34,col:i%2?'#c01020':'#600010'});fx2({k:'pix',r:'down',pal:{k:'#b0b0b8'},x:h.x,y:h.y-70,life:34,s:3,fadeIn:1});shake(dst);});return {ms:1250,impact:[620]};}
 case 'icespear':{anim(src,'cast',80);const hx=handOf(src);for(let i=0;i<8;i++)at(i*40,()=>fx2({k:'pix',r:'snow',pal:{k:'#a0d8ff',w:'#ffffff'},x:hx.x+(Math.random()-.5)*30,y:hx.y-20-Math.random()*30,life:20,s:2}));
  at(380,()=>{fx2({k:'pix',r:'spear',pal:{k:'#4080c0',w:'#e0f4ff'},x:hx.x,y:hx.y-30,life:14,s:3,flip:dr<0});fx2({k:'orb',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,arc:6,r:3,at:.4,pal:['#ffffff','#a0d8ff','#4080c0'],life:18});});
  at(560,()=>{shakeT=10;fx2({k:'ice',x:bd.x,y:bd.y,life:40});flash=.25;flashCol='200,230,255';kick(dst,16);});return {ms:1250,impact:[560]};}
 case 'interfere':{anim(src,'mind',80);for(let i=0;i<4;i++)at(i*80,()=>fx2({k:'beam',x0:hs.x,y0:hs.y,x1:h.x+(Math.random()-.5)*30,y1:h.y+(Math.random()-.5)*30,col:i%2?'#c8d8ff':'#8080ff',life:8}));
  at(400,()=>{fx2({k:'cross',x:bd.x,y:bd.y,life:34,col:'#c8d8ff'});for(let i=0;i<14;i++)fx2({k:'debris',x:bd.x,y:bd.y-20,vx:(Math.random()-.5)*6,vy:-1-Math.random()*3,life:26,col:i%2?'#c8d8ff':'#ffffff',s:2});shake(dst);});return {ms:1000};}
 case 'escapetrick':{fx2({k:'shock',x:bs.x,y:bs.y,col:'#c8d8ff',r0:10,r1:60,life:16,w:2});fx2({k:'fade',u:src,life:40});fx2({k:'offs',u:src,keys:[[0,0,0],[.2,-dr*50,0],[.8,-dr*50,0],[1,0,0]],life:60});at(150,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:'#e0e0e8',r0:50,r1:8,life:20,w:3}));return {ms:900};}
 case 'nightmare':{anim(src,'mind',100);fx2({k:'dim',v:.6,life:120});for(let i=0;i<6;i++)at(i*80,()=>fx2({k:'tendril',x:src.x+dr*(100+i*60),y:GY+90,h:120,col:'#1a0a20',tip:'#c080ff',life:40}));
  each((u,i)=>at(700+i*100,()=>{const hh=hd(u);fx2({k:'pix',r:'eye',pal:{k:'#100810',w:'#c080ff',b:'#ff2040'},x:hh.x,y:hh.y-72,life:36,s:3,fadeIn:1});shake(u);}));return {ms:1600,impact:[750]};}
 case 'midnightpoem':{anim(src,'mind',80);for(let i=0;i<8;i++)at(i*70,()=>fx2({k:'pix',r:'note',pal:{k:'#4a5a8a',w:'#c0d0ff'},x:hs.x+(Math.random()-.5)*60,y:hs.y-40-Math.random()*30,life:40,s:3}));each((u,i)=>at(500+i*100,()=>halo(u,'#c0d0ff')));return {ms:1200};}
 case 'plantsnare':{anim(src,'cast',70);for(let i=0;i<4;i++)at(150+i*60,()=>fx2({k:'tendril',x:dst.x+(i-1.5)*14,y:dst.y,h:70+i*10,col:'#3a6a2a',tip:'#a0d060',life:40}));
  at(400,()=>{for(let i=0;i<6;i++)fx2({k:'pix',r:'leaf',pal:{k:'#2a4a1a',w:'#80c040'},x:bd.x+(Math.random()-.5)*40,y:bd.y+(Math.random()-.5)*50,life:24,s:2});shake(dst);});return {ms:1150,impact:[450]};}
 case 'lightning':{anim(src,'cast',90);fx2({k:'dim',v:.45,life:80});const hx=handOf(src);fx2({k:'pix',r:'bolt',pal:{k:'#4060a0',w:'#ffffff'},x:hx.x,y:hx.y-50,life:40,s:3,fadeIn:1});
  at(500,()=>{for(let i=0;i<3;i++)at(i*40,()=>fx2({k:'chainarc',x0:bd.x+(i-1)*12,y0:0,x1:bd.x,y1:bd.y,life:14}));flash=.5;flashCol='220,230,255';shakeT=14;});at(620,()=>{burst(bd.x,bd.y,16,['#ffffff','#c8d8ff'],8);fx2({k:'shock',x:bd.x,y:dst.y-4,col:'#c8d8ff',r0:10,r1:110,life:22,w:4,flat:1});kick(dst,18);});return {ms:1250,impact:[560]};}
 case 'fleshbomb':{anim(src,'curse',90);fx2({k:'dim',v:.35,life:100});const hx=handOf(src);at(150,()=>fx2({k:'orb',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y-20,arc:80,r:4,at:.7,pal:['#ffb0b0','#c04050','#600010'],life:30}));
  at(650,()=>{shakeT=16;flash=.35;flashCol='220,60,80';each(u=>{const b=bodyOf(u);fx2({k:'shock',x:b.x,y:b.y,col:'#c04050',r0:6,r1:90,life:22,w:5});for(let j=0;j<12;j++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*8,vy:-3-Math.random()*3,life:34,col:j%2?'#c04050':'#801020',s:3});kick(u,14);});});return {ms:1350,impact:[650]};}
 case 'fleshcloak':{anim(src,'curse',70);for(let i=0;i<5;i++)at(i*60,()=>fx2({k:'tendril',x:src.x+(i-2)*12,y:src.y,h:100,col:'#8a2a3a',tip:'#ff7080',life:44}));at(400,()=>{halo(src,'#c04050');fx2({k:'shock',x:bs.x,y:bs.y,col:'#c04050',r0:70,r1:20,life:22,w:3});});return {ms:1100};}
 case 'distortion':{anim(src,'mind',80);fx2({k:'dim',v:.35,life:90});for(let i=0;i<5;i++)at(i*90,()=>fx2({k:'wave2',x:bd.x,y:bd.y,r:80,dir:i%2?1:-1,col:'#8ab0a0',life:24}));
  at(550,()=>{fx2({k:'ghostcopy',u:dst,x:dst.x+12,y:dst.y,life:30});fx2({k:'ghostcopy',u:dst,x:dst.x-12,y:dst.y,life:30});shake(dst);});return {ms:1200,impact:[600]};}
 case 'tidalwave':{anim(src,'cast',100);for(let i=0;i<4;i++)at(i*90,()=>fx2({k:'wave2',x:src.x,y:src.y-40,r:700,dir:dr,col:i%2?'#80c0ff':'#2a6aa0',life:36}));
  at(600,()=>{shakeT=14;each((u,i)=>{const b=bodyOf(u);for(let j=0;j<12;j++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*6,vy:-3-Math.random()*4,life:34,col:j%2?'#80c0ff':'#ffffff',s:2});kick(u,20);});});return {ms:1300,impact:[600]};}
 }
 return _playVfxV15(kind,src,dst,a,tgs);};
