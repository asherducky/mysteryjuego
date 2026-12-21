// ---- their pixel VFX ----
const _playVfx54=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src||!dst)return _playVfx54(kind,src,dst,a,tgs);
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst);
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 const slash=(x,y,col,n=7,a0=-.8)=>{for(let i=0;i<n;i++)fx2({k:'line',x,y,a:a0+i*.06*dr,len:80,d0:8,life:12,col:i%2?col:'#ffffff'});};
 switch(kind){
  case 'tgstrike':case 'wmastery':{lungeTo(src,dst,44,80);at(280,()=>{slash(bd.x,bd.y,kind==='wmastery'?'#c0c8d0':'#e0b050',kind==='wmastery'?11:7);fx2({k:'shock',x:bd.x,y:bd.y,col:'#e0b050',r0:10,r1:kind==='wmastery'?110:70,life:18,w:5});burst(bd.x,bd.y,10,['#ffffff','#e0b050','#5a4a3a'],6);shakeT=kind==='wmastery'?12:8;});return {ms:850,impact:[300]};}
  case 'pugcombo':{lungeTo(src,dst,30,60);for(let i=0;i<3;i++)at(220+i*130,()=>{fx2({k:'shock',x:bd.x+(i-1)*10,y:bd.y-10+i*10,col:'#ffffff',r0:6,r1:40+i*14,life:12,w:3});burst(bd.x,bd.y,5,['#ffffff','#e0b050'],5);shakeT=4+i*2;});return {ms:900,impact:[230,360,490]};}
  case 'tgbrace':case 'ironbody':{anim(src,'mind',60);fx2({k:'shield',x:src.x+faceOf(src)*50,y:bs.y-10,dir:faceOf(src),life:46});fx2({k:'shock',x:bs.x,y:bs.y,col:kind==='ironbody'?'#c0c0c8':'#e0b050',r0:70,r1:20,life:24,w:3});return {ms:750};}
  case 'disarm':{lungeTo(src,dst,36,70);at(260,()=>{fx2({k:'debris',x:bd.x,y:bd.y,vx:dr*4,vy:-6,life:40,col:'#c0c8d0',s:5});fx2({k:'cross',x:h.x,y:h.y+20,life:26,col:'#e0b050'});shakeT=6;});return {ms:800,impact:[280]};}
  case 'dawnsword':{fxAura(src,'#ffe0a0',700);lungeTo(src,dst,50,90);at(340,()=>{for(let i=0;i<12;i++)fx2({k:'line',x:bd.x,y:bd.y,a:-1+i*.08*dr,len:130,d0:10,life:14,col:i%3?'#ffe0a0':'#ffffff'});impact(bd.x,bd.y,'#ffe0a0',0);burst(bd.x,bd.y,14,['#ffffff','#ffe0a0'],7);});return {ms:1000,impact:[360]};}
  case 'dawnarmor':{anim(src,'mind',80);fxAura(src,'#ffe0a0',900);for(let i=0;i<3;i++)at(i*120,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:i%2?'#ffffff':'#ffe0a0',r0:90,r1:20,life:24,w:3}));burst(bs.x,bs.y,14,['#ffffff','#ffe0a0'],3);return {ms:850};}
  case 'protection':{anim(src,'mind',100);at(200,()=>{fx2({k:'beam',x0:src.x+faceOf(src)*40,y0:0,x1:src.x+faceOf(src)*40,y1:src.y,col:'#ffe0a0',life:30});fx2({k:'shock',x:src.x+faceOf(src)*40,y:src.y-2,col:'#ffe0a0',r0:10,r1:300,life:34,w:6,flat:1});shakeT=8;});
   each((u,i)=>{at(320+i*70,()=>fx2({k:'shield',x:u.x+faceOf(u)*50,y:bodyOf(u).y-10,dir:faceOf(u),life:50}));});return {ms:1000};}
  case 'giantstr':{fxAura(src,'#e0b050',800);at(400,()=>lungeTo(src,dst,44,70));at(720,()=>{impact(hd(dst).x,hd(dst).y+60,'#e0b050',1);});return {ms:1300,impact:[730]};}
  case 'undeadlore':case 'recognize':{anim(src,'mind',70);const col=kind==='undeadlore'?'#9ab8b0':'#e0d8a0';at(150,()=>{fx2({k:'shock',x:h.x,y:h.y,col,r0:60,r1:8,life:24,w:2});fx2({k:'cross',x:bd.x,y:bd.y,life:30,col});});return {ms:750};}
  case 'coldtouch':{lungeTo(src,dst,36,60);at(260,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col:'#c0e0e0',r0:8,r1:60,life:18,w:3});for(let i=0;i<10;i++)fx2({k:'ember',x:bd.x+(Math.random()-.5)*30,y:bd.y,vx:(Math.random()-.5),vy:.6,life:30,col:i%2?'#e0f0f0':'#80a0a8'});});return {ms:800,impact:[280]};}
  case 'spiritcall':case 'channel':case 'possess':{anim(src,'curse',90);fx2({k:'dim',v:.45,life:90});each((u,i)=>{const hh=hd(u);at(150+i*70,()=>fx2({k:'orb',x0:hs.x,y0:hs.y-40,x1:hh.x,y1:hh.y,arc:50,r:2,at:.7,pal:['#ffffff','#9ab8b0','#2a3a3a'],life:24}));
   at(350+i*70,()=>{fx2({k:'shock',x:hh.x,y:hh.y,col:'#9ab8b0',r0:8,r1:kind==='channel'?90:50,life:18,w:3});burst(hh.x,hh.y,8,['#ffffff','#9ab8b0'],4);});});return {ms:900,impact:[370]};}
  case 'gravespade':{lungeTo(src,dst,40,70);at(300,()=>{fx2({k:'line',x:bd.x,y:bd.y-60,a:1.57,len:90,d0:4,life:12,col:'#a08060'});for(let i=0;i<10;i++)fx2({k:'debris',x:bd.x,y:dst.y,vx:(Math.random()-.5)*6,vy:-2-Math.random()*4,life:30,col:'#4a3a2a',s:3});shakeT=9;});return {ms:850,impact:[310]};}
  case 'langdead':{anim(src,'curse',100);fx2({k:'dim',v:.6,life:110});for(let i=0;i<5;i++)at(i*80,()=>fx2({k:'text',x:hs.x+dr*(30+i*40),y:hs.y-20-((i*13)%20),t:['ᛞ','ᚦ','ᛉ','ᚨ','ᛟ'][i],col:'#9ab8b0',life:40,vy:-.3,size:18}));
   at(450,()=>{fx2({k:'ghostcopy',u:dst,x:dst.x,y:dst.y-20,life:30});fx2({k:'shock',x:h.x,y:h.y,col:'#9ab8b0',r0:10,r1:90,life:24,w:3});});return {ms:1000,impact:[460]};}
  case 'raisedead':{anim(src,'curse',100);const x0=src.x-faceOf(src)*60;fx2({k:'shock',x:x0,y:src.y-2,col:'#9ab8b0',r0:60,r1:6,life:30,w:4,flat:1});for(let i=0;i<12;i++)at(i*30,()=>fx2({k:'debris',x:x0,y:src.y,vx:(Math.random()-.5)*4,vy:-3-Math.random()*3,life:30,col:i%2?'#e8e0d0':'#3a3a2a',s:3}));
   at(380,()=>fx2({k:'pix',r:'face',pal:{k:'#2a2a24',w:'#e8e0d0'},x:x0,y:src.y-60,life:50,s:4}));return {ms:1000};}
  case 'underdoor':{anim(src,'curse',120);fx2({k:'dim',v:.7,life:140});const px=src.x+faceOf(src)*60,py=bs.y;for(let i=0;i<5;i++)at(i*100,()=>fx2({k:'shock',x:px,y:py,col:i%2?'#0a0a10':'#9ab8b0',r0:200,r1:10,life:34,w:6}));
   each((u,i)=>{const b=bodyOf(u);for(let j=0;j<6;j++)at(200+j*60+i*40,()=>fx2({k:'orb',x0:b.x+(Math.random()-.5)*40,y0:b.y+(Math.random()-.5)*40,x1:px,y1:py,arc:10,r:1,at:.9,pal:['#ffffff','#9ab8b0','#0a0a10'],life:22}));});at(560,()=>{shakeT=14;});return {ms:1200,impact:[600]};}
  case 'deathmark':case 'punish':{const col=kind==='punish'?'#ffd080':'#9ab8b0';if(kind==='punish'){fxAura(src,'#ffd080',900);lungeTo(src,dst,44,80);}else anim(src,'curse',70);
   at(300,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col,r0:70,r1:6,life:26,w:4});fx2({k:'cross',x:h.x,y:h.y+20,life:40,col});if(kind==='punish'){slash(bd.x,bd.y,'#ffd080',9);shakeT=10;}});return {ms:900,impact:[320]};}
  case 'authority':case 'order':case 'jurisdiction':{anim(src,'mind',80);const col='#e0d8a0';if(kind==='jurisdiction')fx2({k:'shock',x:540,y:500,col,r0:20,r1:520,life:40,w:4,flat:1});
   each((u,i)=>{const hh=hd(u);at(150+i*70,()=>{fx2({k:'text',x:hh.x,y:hh.y-40,t:kind==='authority'?'!':'⚖',col,life:40,vy:-.4,size:22});fx2({k:'shock',x:hh.x,y:hh.y,col,r0:50,r1:8,life:20,w:2});});});return {ms:850};}
  case 'psylash':{anim(src,'mind',60);for(let i=0;i<2;i++)at(200+i*180,()=>{fx2({k:'beam',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,col:'#a0c0ff',life:10});fx2({k:'beam',x0:hs.x,y0:hs.y+4,x1:h.x+6,y1:h.y-4,col:'#ffffff',life:8});flash=.2;flashCol='180,200,255';burst(h.x,h.y,6,['#ffffff','#a0c0ff'],4);});return {ms:850,impact:[220,400]};}
  case 'torture':{anim(src,'curse',80);at(200,()=>{fx2({k:'pix',r:'plus',pal:{g:'#ff6030'},x:h.x,y:h.y-30,life:26,s:4});fx2({k:'shock',x:h.x,y:h.y,col:'#ff6030',r0:8,r1:60,life:18,w:3});for(let i=0;i<8;i++)fx2({k:'ember',x:h.x,y:h.y,vx:(Math.random()-.5)*3,vy:-1.5,life:24,col:i%2?'#ffb040':'#ff3020'});});return {ms:850,impact:[240]};}
  case 'verdict':case 'sentence':case 'execution':{const n=(a&&a._n)||0;anim(src,'mind',80);at(150,()=>fx2({k:'text',x:h.x,y:h.y-50,t:kind==='verdict'?'⊘':'⚖',col:'#e0d8a0',life:40,vy:-.3,size:26}));
   if(kind!=='verdict'){at(200,()=>lungeTo(src,dst,40,80));at(480,()=>{slash(bd.x,bd.y,'#e0d8a0',kind==='execution'?13:7+n);fx2({k:'shock',x:bd.x,y:bd.y,col:'#ffd080',r0:10,r1:kind==='execution'?140:70+n*10,life:22,w:5});shakeT=kind==='execution'?16:8+n;});return {ms:1050,impact:[500]};}
   at(300,()=>fx2({k:'shock',x:h.x,y:h.y,col:'#e0d8a0',r0:60,r1:8,life:24,w:3}));return {ms:800};}
 }
 return _playVfx54(kind,src,dst,a,tgs);};

