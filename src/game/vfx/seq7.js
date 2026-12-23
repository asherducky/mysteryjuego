// ======================= v9 part 2 VFX: Seq 7, Sun, Demoness (all pixel-snapped) =======================
Object.assign(PIX,{
 note:["..kk","..kw","..k.","..k.","kkk.","kwk.","kk.."],
 paperman:["..kkk..",".kwwwk.","..kwk..","kkwwwkk","kwwwwwk","..kwk..",".kw.wk.",".kw.wk.","kk...kk"],
 crystal:["..kkkk..",".kwccck.","kwccccck","kccccbck","kcccbbck","kccbbbck",".kcbbbk.","..kkkk..",".kaaaak.","kaaaaaak"],
 dagger:["......kk",".....kwk","....kwk.","...kwk..","kkkwk...",".kak....","kak.....","kk......"],
 mask:[".kkkkkk.","kwwwwwwk","kwkwwkwk","kwwwwwwk","kwwkkwwk",".kwwwwk.","..kkkk.."],
 snow:["..k..","k.k.k",".kwk.","kwwwk",".kwk.","k.k.k","..k.."]
});
const _fx3b=fx3;
fx3=function(p,k){switch(p.k){
 // projectile with a palette and a short trail
 case 'orb':{const e=Math.min(1,k/(p.at||.6)),x=p.x0+(p.x1-p.x0)*e,y=p.y0+(p.y1-p.y0)*e-Math.sin(e*Math.PI)*(p.arc||0);if(e>=1)break;const C=p.pal,r=p.r||3;
  for(let s=1;s<6;s++){const q=Math.max(0,e-s*.04),tx=p.x0+(p.x1-p.x0)*q,ty=p.y0+(p.y1-p.y0)*q-Math.sin(q*Math.PI)*(p.arc||0);R(tx+(Math.random()-.5)*4,ty+(Math.random()-.5)*4,s<3?C[1]:C[2],s<3?2:1,s<3?2:1);}
  for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const d=Math.hypot(i,j);if(d<=r)R(x+i*PX,y+j*PX,d<r*.4?C[0]:d<r*.75?C[1]:C[2]);}break;}
 // recolourable flame column (black flames, holy fire)
 case 'flame2':{const u=p.u;if(!u)break;const C=p.pal,W_=p.w||40,H_=(p.h||110)*(k<.2?k/.2:k>.8?(1-k)/.2:1);for(let i=0;i<8;i++){const x=u.x-W_+i*(W_*2/7),hh=H_*(.5+.5*Math.abs(Math.sin(t*7+i*1.9)));
  for(let yy=0;yy<hh;yy+=PX){const q=yy/hh,c=q<.35?C[0]:q<.7?C[1]:C[2];if((yy/PX+i+p.f)%3!==0||q>.8)R(x+Math.sin(t*9+yy*.05+i)*6*q,u.y-yy,c);}}break;}
 // a wall of fire sweeping across the line
 case 'firewall':{const sx=p.x0+(p.x1-p.x0)*Math.min(1,k*1.6),fade=k>.75?(k-.75)/.25:0;for(let x=p.x0;x<=sx;x+=PX*2){const hh=(70+40*Math.abs(Math.sin(x*.05+t*8)))*(1-fade);
  for(let yy=0;yy<hh;yy+=PX){const q=yy/hh,c=q<.3?'#c02818':q<.6?'#ff6020':q<.85?'#ffb040':'#fff0a0';if((yy/PX+x/PX+p.f)%3!==0)R(x+Math.sin(t*10+yy*.06)*4*q,p.y-yy,c);}}break;}
 // ice shards bursting from a point
 case 'ice':{const n=10;for(let i=0;i<n;i++){const a=i/n*6.283+.3,L=(18+(i%3)*14)*Math.min(1,k*3),brk=k>.7?(k-.7)/.3:0;for(let s=0;s<L;s+=PX)if(keep(i*10+s,brk))R(p.x+Math.cos(a)*s,p.y+Math.sin(a)*s*.8,s>L-PX*2?'#ffffff':i%2?'#a0d8ff':'#60a0e0');}break;}
 // a lash of water
 case 'whip':{const e=k<.45?k/.45:1,rt=k>.6?(k-.6)/.4:0,n=28;for(let i=0;i<=n*e;i++){const q=i/n,x=p.x0+(p.x1-p.x0)*q,y=p.y0+(p.y1-p.y0)*q-Math.sin(q*Math.PI)*60+Math.sin(q*12-t*14)*8*(1-q);
  if(keep(i,rt)){R(x,y,i%4?'#4a90d0':'#c8e8ff',2,2);if(i%5===0)R(x,y-PX*2,'#ffffff');}}break;}
 // constellation: stars appear then lines join them
 case 'stars':{const pts=p.pts,e=Math.min(1,k*2.2),brk=k>.8?(k-.8)/.2:0;pts.forEach((s,i)=>{if(i/pts.length<=e&&keep(i,brk)){R(s[0],s[1],'#ffffff',2,2);R(s[0]-PX,s[1]+PX/2,'#c9c0ff');R(s[0]+2*PX,s[1]+PX/2,'#c9c0ff');}});
  for(let i=1;i<pts.length;i++)if(i/pts.length<e-.15)pxLine(pts[i-1][0]+PX,pts[i-1][1]+PX,pts[i][0]+PX,pts[i][1]+PX,'#8a80d0',brk);break;}
 // shadow arms rising from the ground and grabbing
 case 'limbs':{const g=k<.4?k/.4:k<.7?1:1-(k-.7)/.3;for(let a=0;a<4;a++){const bx=p.x-30+a*20,hh=(60+a%2*30)*g;for(let yy=0;yy<hh;yy+=PX){const sw=Math.sin(yy*.07+a+t*4)*10*(yy/90);R(bx+sw,p.y-yy,yy>hh-PX*3?'#8a40c0':'#1a0a24',2,1);}
  if(g>.6){const tx=bx+Math.sin(hh*.07+a+t*4)*10*(hh/90);R(tx-PX,p.y-hh-PX,'#1a0a24',1,1);R(tx+2*PX,p.y-hh-PX,'#1a0a24',1,1);}}break;}
 // music notes floating outward
 case 'notes':{for(let i=0;i<(p.n||5);i++){const q=(k+i*.17)%1,x=p.x+Math.sin(i*2.1)*40*q+(p.dir||1)*q*60,y=p.y-q*90;if(q<.95)drawPix(PIX.note,{k:OUT,w:p.col||'#ffe890'},x,y,3);}break;}
 // ring of compressed air
 case 'airring':{const r=6+k*20;for(let i=0;i<16;i++){const a=i/16*6.283;if(keep(i,k))R(p.x+Math.cos(a)*r*.4,p.y+Math.sin(a)*r,'#e8f0ff');}break;}
 default:_fx3b(p,k);}};
const _playVfxB=playVfx;
playVfx=function(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 switch(kind){
 // ---- Magician ----
 case 'paperfig':{anim(src,'cast',60);const hx=handOf(src);fx2({k:'pix',r:'paperman',pal:{k:'#3a3440',w:'#f4efe4'},x:hx.x,y:hx.y-70,life:40,s:4,fadeIn:1});
  at(500,()=>{fx2({k:'ghostcopy',u:src,x:src.x-faceOf(src)*28,y:src.y,life:40});fx2({k:'shock',x:bs.x,y:bs.y,col:'#f4efe4',r0:10,r1:70,life:24,w:2});for(let i=0;i<10;i++)fx2({k:'debris',x:hx.x,y:hx.y-40,vx:(Math.random()-.5)*4,vy:-2-Math.random()*2,life:34,col:'#f4efe4',s:3});});return {ms:1200};}
 case 'airbullet':{anim(src,'shoot',40,{shots:[16]});const hx=handOf(src);fx2({k:'airring',x:hx.x+dr*10,y:hx.y,life:14});
  at(260,()=>{const L=Math.abs(bd.x-hx.x);for(let i=0;i<4;i++)at(i*30,()=>fx2({k:'airring',x:hx.x+dr*L*(i+1)/5,y:hx.y+(bd.y-hx.y)*(i+1)/5,life:12}));fx2({k:'beam',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,col:'#c8e0ff',life:10});});
  at(420,()=>{shakeT=8;fx2({k:'shock',x:bd.x,y:bd.y,col:'#ffffff',r0:4,r1:50,life:16,w:3});fx2({k:'offs',u:dst,keys:[[0,0,0],[.3,dr*16,0],[1,0,0]],life:24});burst(bd.x,bd.y,8,'#e8f0ff',6);});return {ms:1000,impact:[420]};}
 // ---- Pyromaniac ----
 case 'fireball7':{anim(src,'throw',60,{rel:18});const hx=handOf(src);fx2({k:'flamecol',u:{x:hx.x,y:hx.y+10},w:8,h:30,life:18});
  at(300,()=>fx2({k:'orb',x0:hx.x,y0:hx.y-10,x1:bd.x,y1:bd.y,arc:40,r:4,at:.7,pal:['#fff0a0','#ff8020','#a02010'],life:30}));
  at(560,()=>{impactFire(bd.x,bd.y);shakeT=10;fx2({k:'flamecol',u:dst,w:36,h:110,life:36});fx2({k:'shock',x:bd.x,y:dst.y-4,col:'#ff8020',r0:10,r1:110,life:24,w:4,flat:1});});return {ms:1250,impact:[560]};}
 case 'firewall':{anim(src,'cast',80);const e=aliveE().map(k=>U[k]);const x0=Math.min(...e.map(u=>u.x))-80,x1=Math.max(...e.map(u=>u.x))+80,y=Math.max(...e.map(u=>u.y));
  fx2({k:'dim',v:.25,life:80});at(250,()=>fx2({k:'firewall',x0,x1,y,life:80}));at(600,()=>{shakeT=10;flash=.35;flashCol='255,140,60';});return {ms:1600,impact:[650]};}
 // ---- Psychiatrist ----
 case 'frenzy':{anim(src,'mind',60);fx2({k:'glyphs',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,life:36});
  at(600,()=>{fx2({k:'shout',x:h.x,y:h.y,col:'#ff4060',life:30});fx2({k:'offs',u:dst,keys:[[0,0,0],[.25,-6,0],[.5,6,0],[.75,-6,0],[1,0,0]],life:36});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#ff8090',b:'#c00020'},x:h.x,y:h.y-70,life:30,fadeIn:1});});return {ms:1300,impact:[620]};}
 case 'cue':{anim(src,'mind',50);fx2({k:'ribbon',x0:hs.x,y0:hs.y+10,x1:h.x,y1:h.y+10,col:'#7fd0ff',life:44});
  at(700,()=>{fx2({k:'pix',r:'bang',pal:{k:'#7fd0ff'},x:h.x,y:h.y-70,life:30,fadeIn:1});fx2({k:'halo',x:h.x,y:h.y-10,col:'#7fd0ff',life:40});});return {ms:1200};}
 // ---- Seafarer ----
 case 'waterwhip':{anim(src,'throw',50,{rel:14});const hx=handOf(src);fx2({k:'whip',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,life:40});
  at(420,()=>{shakeT=8;fx2({k:'slash',x:bd.x,y:bd.y,life:14,col:'#c8e8ff',a:.6,big:1});for(let i=0;i<14;i++)fx2({k:'drop',x:bd.x,y:bd.y,vy:-3-Math.random()*3,life:30,col:i%2?'#4a90d0':'#c8e8ff'});});return {ms:1100,impact:[420]};}
 case 'callrain':{anim(src,'cast',90);fx2({k:'dim',v:.35,life:90});const hx=handOf(src);for(let i=0;i<3;i++)at(i*160,()=>fx2({k:'shock',x:hx.x,y:hx.y-60,col:'#8ab0d8',r0:10,r1:80,life:24,w:2}));
  at(400,()=>{for(let i=0;i<60;i++)at(Math.random()*500,()=>fx2({k:'drop',x:Math.random()*1056,y:Math.random()*80,vy:6,life:40,col:'#8ab0d8'}));});
  at(700,()=>{flash=.45;flashCol='200,220,255';fx2({k:'bolt',x0:src.x+dr*200,y0:0,x1:src.x+dr*220,y1:src.y,life:10});});return {ms:1400};}
 // ---- Nightmare ----
 case 'dreaminv':{anim(src,'mind',80);fx2({k:'dim',v:.5,life:90});fx2({k:'fade',u:src,life:30});
  at(300,()=>fx2({k:'rift',x:h.x,y:h.y-10,h:110,life:60}));at(500,()=>fx2({k:'ghostcopy',u:src,x:dst.x-dr*40,y:dst.y,life:40}));
  at(900,()=>{fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#e0b0ff',b:'#6a2aaa'},x:h.x,y:h.y-80,life:30,fadeIn:1});shakeT=6;fx2({k:'shock',x:h.x,y:h.y,col:'#c080ff',r0:6,r1:80,life:24,w:3});});return {ms:1500,impact:[920]};}
 case 'nightlimb':{anim(src,'curse',60);at(200,()=>fx2({k:'shock',x:dst.x,y:dst.y-4,col:'#4a2a6a',r0:10,r1:80,life:24,w:3,flat:1}));
  at(300,()=>fx2({k:'limbs',x:dst.x,y:dst.y,life:60}));at(650,()=>{shakeT=8;fx2({k:'offs',u:dst,keys:[[0,0,0],[.5,0,6],[1,0,0]],shake:[0,1],life:30});});return {ms:1350,impact:[650]};}
 // ---- Astrologer ----
 case 'astro':{anim(src,'cast',90);fx2({k:'dim',v:.5,life:90});const pts=Array.from({length:7},(_,i)=>[Math.round((200+i*90+Math.sin(i*3)*40)/PX)*PX,Math.round((60+Math.cos(i*2.3)*30+i%2*30)/PX)*PX]);
  fx2({k:'stars',pts,life:90});at(800,()=>each(u=>{const b=bodyOf(u);fx2({k:'halo',x:b.x,y:hd(u).y-16,col:'#c9c0ff',life:40});fx2({k:'shield',x:b.x,y:b.y,dir:faceOf(u),life:40});}));return {ms:1600};}
 case 'crystalball':{anim(src,'cast',90);const hx=handOf(src);fx2({k:'pix',r:'crystal',pal:{k:OUT,w:'#ffffff',c:'#a0c8ff',b:'#5a7ac8',a:'#8a6a3a'},x:hx.x,y:hx.y-70,life:70,s:4,fadeIn:1});
  for(let i=0;i<3;i++)at(300+i*150,()=>fx2({k:'shock',x:hx.x,y:hx.y-50,col:'#a0c8ff',r0:6,r1:60,life:20,w:2}));
  at(800,()=>each((u,i)=>at(i*80,()=>{const q=hd(u);fx2({k:'cross',x:bodyOf(u).x,y:bodyOf(u).y,life:36,col:'#a0c8ff'});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#ffffff',b:'#5a7ac8'},x:q.x,y:q.y-70,life:24,fadeIn:1});})));return {ms:1600};}
 // ---- Cryptologist ----
 case 'decrypt':{anim(src,'mind',60);fx2({k:'lens',x:bd.x,y:bd.y-30,life:50});
  at(300,()=>{for(let i=0;i<8;i++)at(i*50,()=>fx2({k:'glyphs',x0:bd.x+(i%3-1)*20,y0:bd.y-20,x1:bd.x+(i%3-1)*40,y1:bd.y-110,life:20}));});
  at(800,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col:'#e0e0a0',r0:40,r1:4,life:20,w:3});burst(bd.x,bd.y,10,['#e0e0a0','#ffffff']);});return {ms:1300};}
 case 'superobs':{anim(src,'mind',70);fx2({k:'dim',v:.3,life:70});each((u,i)=>at(i*120,()=>{const b=bodyOf(u);fx2({k:'lens',x:b.x,y:b.y-30,life:40});at(500,()=>fx2({k:'cross',x:b.x,y:b.y,life:36,col:'#ff7050'}));}));return {ms:1500};}
 // ---- Sun ----
 case 'courage':{anim(src,'cast',100);const hx=handOf(src);fx2({k:'notes',x:hs.x,y:hs.y,dir:dr,n:6,col:'#ffd060',life:90});
  for(let i=0;i<3;i++)at(200+i*250,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:'#ffd060',r0:10,r1:200,life:30,w:2,flat:1}));
  at(800,()=>each(u=>{fx2({k:'flame2',u,w:22,h:60,pal:['#c08020','#ffd060','#fff0c0'],life:30});}));return {ms:1500};}
 case 'hymn':{anim(src,'cast',100);fx2({k:'notes',x:hs.x,y:hs.y,dir:dr,n:5,col:'#fff0c0',life:90});fx2({k:'pix',r:'sunsig',pal:{k:'#f0c040',w:'#ffffff'},x:hs.x,y:hs.y-60,life:40,s:3,fadeIn:1});
  at(700,()=>each(u=>{const q=hd(u);fx2({k:'halo',x:q.x,y:q.y-16,col:'#ffe890',life:50});for(let i=0;i<4;i++)fx2({k:'ember',x:q.x,y:q.y+40,vx:(Math.random()-.5)*2,vy:-1.4,life:34,col:'#ffe890'});}));return {ms:1400};}
 case 'lightburst':{anim(src,'cast',80);const hx=handOf(src);fx2({k:'pix',r:'sunsig',pal:{k:'#f0c040',w:'#ffffff'},x:hx.x,y:hx.y-60,life:30,s:4,fadeIn:1});
  at(450,()=>{flash=.6;flashCol='255,235,170';each((u,i)=>at(i*70,()=>{const b=bodyOf(u);fx2({k:'orb',x0:hx.x,y0:hx.y-40,x1:b.x,y1:b.y,r:2,at:.6,pal:['#ffffff','#ffe060','#f0a020'],life:16});
   at(140,()=>{fx2({k:'flame2',u,w:28,h:80,pal:['#f0a020','#ffe060','#ffffff'],life:30});fx2({k:'star',x:b.x,y:b.y,col:'#ffe060',life:16});});}));});return {ms:1400,impact:[650]};}
 case 'holywater':{anim(src,'cast',80);const hx=handOf(src);fx2({k:'pix',r:'bottle',pal:{k:OUT,a:'#c8e8ff',b:'#80b0e0',c:'#ffffff'},x:hx.x,y:hx.y-60,life:40,s:4,fadeIn:1});
  at(500,()=>each(u=>{const q=hd(u);for(let i=0;i<10;i++)fx2({k:'drop',x:q.x+(Math.random()-.5)*40,y:q.y-60-Math.random()*30,vy:1,life:30,col:i%2?'#c8e8ff':'#ffffff'});at(300,()=>fx2({k:'halo',x:q.x,y:q.y-16,col:'#c8e8ff',life:40}));}));return {ms:1350};}
 case 'holyoath':{anim(src,'cast',80);fx2({k:'skyray',x:src.x,y:src.y,w:40,life:60});at(400,()=>{flash=.4;flashCol='255,235,170';fx2({k:'flame2',u:src,w:30,h:110,pal:['#f0a020','#ffe060','#ffffff'],life:40});fx2({k:'shield',x:bs.x,y:bs.y,dir:faceOf(src),life:50});});return {ms:1300};}
 // ---- Demoness ----
 case 'mightyblow':{fx2({k:'fade',u:src,life:16});fx2({k:'offs',u:src,keys:[[0,0,0],[.35,D-dr*70,0],[.75,D-dr*70,0],[1,0,0]],life:60});
  at(300,()=>fx2({k:'ghostcopy',u:src,x:dst.x-dr*50,y:dst.y,life:16}));
  at(420,()=>{shakeT=12;flash=.3;flashCol='255,200,230';fx2({k:'pix',r:'dagger',pal:{k:OUT,w:'#ffffff',a:'#6a2a5a'},x:bd.x-dr*10,y:bd.y-30,life:14,s:5,flip:dr<0});fx2({k:'slash',x:bd.x,y:bd.y,life:16,col:'#ff80c0',a:-.9,big:1});at(60,()=>fx2({k:'slash',x:bd.x,y:bd.y,life:14,col:'#ffffff',a:.9,big:1}));impact(bd.x,bd.y,'#ff80c0');});return {ms:1350,impact:[440]};}
 case 'shadowhide':{anim(src,'cast',40);for(let i=0;i<14;i++)fx2({k:'ember',x:bs.x+(Math.random()-.5)*40,y:src.y-Math.random()*120,vx:(Math.random()-.5),vy:-.5,life:40,col:i%2?'#2a1a3a':'#6a3a8a'});
  at(250,()=>{fx2({k:'fade',u:src,life:60});fx2({k:'shock',x:src.x,y:src.y-4,col:'#3a1a4a',r0:50,r1:10,life:24,w:3,flat:1});});return {ms:1100};}
 case 'instigate':{anim(src,'mind',50);fx2({k:'pix',r:'mask',pal:{k:OUT,w:'#f0d0e0'},x:hs.x+dr*30,y:hs.y-30,life:40,s:3,fadeIn:1});fx2({k:'ribbon',x0:hs.x+dr*20,y0:hs.y+20,x1:h.x,y1:h.y+20,col:'#c050a0',life:44});
  at(750,()=>{fx2({k:'shout',x:h.x,y:h.y,col:'#ff4060',life:30});const o=aliveE().filter(x=>U[x]!==dst)[0];if(o)fx2({k:'beam',x0:h.x,y0:h.y+20,x1:hd(U[o]).x,y1:hd(U[o]).y+20,col:'#ff4060',life:20});});return {ms:1300,impact:[760]};}
 case 'discord':{anim(src,'mind',60);fx2({k:'dim',v:.3,life:70});fx2({k:'pix',r:'mask',pal:{k:OUT,w:'#f0d0e0'},x:hs.x,y:hs.y-70,life:50,s:4,fadeIn:1});
  at(500,()=>{const e=aliveE().map(k=>U[k]);for(let i=1;i<e.length;i++)fx2({k:'chainarc',x0:hd(e[i-1]).x,y0:hd(e[i-1]).y+20,x1:hd(e[i]).x,y1:hd(e[i]).y+20,col:'#c050a0',life:40});
   each(u=>fx2({k:'shout',x:hd(u).x,y:hd(u).y,col:'#c050a0',life:24}));});return {ms:1400,impact:[700]};}
 case 'blackflame':{anim(src,'throw',60,{rel:18});const hx=handOf(src);fx2({k:'flame2',u:{x:hx.x,y:hx.y+10},w:8,h:30,pal:['#0a0610','#3a1a4a','#a040c0'],life:20});
  at(300,()=>fx2({k:'orb',x0:hx.x,y0:hx.y-10,x1:bd.x,y1:bd.y,arc:30,r:4,at:.7,pal:['#e0a0ff','#3a1a4a','#0a0610'],life:30}));
  at(560,()=>{shakeT=10;fx2({k:'flame2',u:dst,w:36,h:120,pal:['#0a0610','#3a1a4a','#c060e0'],life:44});fx2({k:'shock',x:bd.x,y:dst.y-4,col:'#6a2a8a',r0:10,r1:110,life:24,w:4,flat:1});burst(bd.x,bd.y,10,['#c060e0','#0a0610']);});return {ms:1350,impact:[560]};}
 case 'frost':{anim(src,'cast',60);const hx=handOf(src);for(let i=0;i<8;i++)at(i*30,()=>fx2({k:'pix',r:'snow',pal:{k:'#a0d8ff',w:'#ffffff'},x:hx.x+dr*i*20,y:hx.y-10-i*4,life:24,s:3}));
  at(380,()=>{fx2({k:'beam',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,col:'#a0d8ff',life:14});});at(500,()=>{shakeT=6;fx2({k:'ice',x:bd.x,y:bd.y,life:40});flash=.3;flashCol='200,230,255';fx2({k:'offs',u:dst,keys:[[0,0,0],[1,0,0]],shake:[0,1],life:30});});return {ms:1200,impact:[520]};}
 }
 return _playVfxB(kind,src,dst,a,tgs);};


// creator: group the controls (body and face, then hair, then clothes)
const _pCreate3=pCreate;
pCreate=function(){const h=_pCreate3();const re=/<h3>([^<]*)<\/h3>/g,idx=[];let m;while((m=re.exec(h)))idx.push([m.index,m[1]]);
 const want=['Body','Skin','Hair style','Hair','Hat','Coat','Dress','Trim','Outfit','Coat length'];const segs={};let first=-1,last=-1;
 for(let i=0;i<idx.length;i++){const [at,n]=idx[i];if(!want.includes(n))continue;const end=i+1<idx.length?idx[i+1][0]:h.length;if(segs[n])continue;
  if(i+1<idx.length&&!want.includes(idx[i+1][1])&&idx[i+1][1]!=='Starting weapon')continue;segs[n]=h.slice(at,end);if(first<0)first=at;last=end;}
 if(first<0)return h;const mid=h.slice(first,last);if(want.some(n=>segs[n]&&!mid.includes(segs[n])))return h;
 const labels={'Hair':'Hair colour','Coat':'Coat colour','Dress':'Dress colour','Trim':'Trim colour'};
 const body=want.filter(n=>segs[n]).map(n=>segs[n].replace(`<h3>${n}</h3>`,`<h3>${labels[n]||n}</h3>`)).join('');
 return h.slice(0,first)+body+h.slice(last);};


// Jack of All Trades card icon
ICONS.cards=p=>({c:[Cp([6,5],[6,11],3,3,'#8a8494',{flat:1}),Cp([10,5],[10,11],3,3,'#f0ece0',{lit:.15})],dots:[[10,6,'#c03040'],[9,8,'#c03040'],[11,8,'#c03040'],[10,9,'#c03040'],[10,11,'#c03040']]});
UI_IC.cards=['cards',{}];

// debug helpers
function dbgSeq(m,path,seq){seq=Math.max(seq,10-PATHS[path].sk.length);m.path=path;m.seq=seq;m.dig=0;const c=capsOf(m);for(const k in STATS)m.st[k]=Math.max(m.st[k],Math.floor(c[k]*.7*10)/10);
 if(path==='dem'&&seq<=7&&!m.look.fem){m.look.fem=1;m.look.hs='long';}m.slots=[];autoSlot(m);G.kp=G.kp||{};G.kp[path]=1;}
function dbgQuests(){for(const [id,q] of Object.entries(G.q||{}))if(q.st==='active'){const Q=QUESTS[id],n=Q.need;
 const need=n.n-qCount(id);if(need<=0)continue;if(n.kind==='kill')G.kills[n.mob]=(G.kills[n.mob]||0)+need;else if(n.kind==='win')G.locw[n.loc]=(G.locw[n.loc]||0)+need;else if(n.kind==='mat')addMat(n.mat,need);else if(n.kind==='job')q.prog=(q.prog||0)+need;}}


