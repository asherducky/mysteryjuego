// ======================= v9 VFX: real mystical items, new skills (all pixel-snapped) =======================
Object.assign(PIX,{
 messenger:["....kkkk....","...kwwwwk...","..kwkwwkwk..","..kwwwwwwk..","...kwkkwk...","....kwwk....","..kkwwwwkk..",".kwwkwwkwwk.","kwk.kwwk.kwk","k...kwwk...k","....kwwk....","...kw..wk...","...kw..wk...","..kk....kk.."],
 bottle:["...kk...","...ck...","..kcck..",".kaaaak.","kaaaaabk","kaaaaabk","kaaaaabk","kaaaaabk",".kkkkkk."],
 bugle:["..........kk","........kkck","kkkkkkkkkaak","kccaaaaaaaak","kkkkkkkkkaak","........kkck","..........kk"],
 clover:["..k..",".kgk.","kgkgk",".kgk.","..k.."],
 sunsig:["...k...",".k.k.k.","..kkk..","kkkwkkk","..kkk..",".k.k.k.","...k..."]
});
// unit helpers
const handOf=u=>u._hand?{x:u._hand.x,y:u._hand.y}:{x:u.x+faceOf(u)*30,y:hd(u).y+70};
const _fx3=fx3;
fx3=function(p,k){switch(p.k){
 case 'lens':{const sw=Math.sin(k*Math.PI*2)*30,x=p.x+sw,y=p.y+Math.cos(k*Math.PI*2)*10,r=24,brk=k>.8?(k-.8)/.2:0;
  for(let i=0;i<24;i++){const a=i/24*6.283;if(keep(i,brk))R(x+Math.cos(a)*r,y+Math.sin(a)*r,i%6===0?'#ffffff':'#c9a24a');}
  for(let j=0;j<4;j++)if(keep(j+30,brk))R(x+r*.7+j*PX,y+r*.7+j*PX,'#6a4428',1,1);
  const sy=y-r+((p.f*3)%(r*2));pxLine(x-r*.7,sy,x+r*.7,sy,'#c4ecff',brk);R(x-r*.4,y-r*.4,'#ffffff');break;}
 case 'bricks':{const n=k<.2?k/.2:1,brk=k>.65?(k-.65)/.35:0;for(let r=0;r<10*n;r++)for(let c=0;c<4;c++){const bx=p.x-2*PX*4/2+c*PX*2+(r%2?PX:0)-PX*2,by=p.y-r*PX*2;
   if(keep(r*4+c,brk)){R(bx,by,(r+c)%3?'#6a4a3a':'#7a5a48',2,1);R(bx,by+PX,'#3a2a22',2,1);}}break;}
 case 'skyray':{const g=k<.2?k/.2:k>.75?1-(k-.75)/.25:1,w=Math.max(1,Math.round((p.w||40)*g/PX));const x0=p.x-w*PX/2;
  for(let i=0;i<w;i++){const edge=i===0||i===w-1,c=edge?'#f0c040':(i+Math.floor(p.f/3))%4===0?'#ffffff':'#fff0a0';for(let y=0;y<p.y;y+=PX*2)if(((y/PX)+i+p.f)%5!==0)R(x0+i*PX,y,c,1,edge?2:2);}
  for(let i=0;i<6;i++){const a=t*4+i;if(g>.5)R(p.x+Math.cos(a)*(p.w||40)*.9,p.y-10-((p.f*4+i*30)%140),'#ffe890');}break;}
 case 'pellets':{const e=Math.min(1,k*4);for(let i=0;i<7;i++){const ang=(i-3)*.07,dx=p.x1-p.x0,dy=p.y1-p.y0,L=Math.hypot(dx,dy),a0=Math.atan2(dy,dx)+ang,x1=p.x0+Math.cos(a0)*L*e,y1=p.y0+Math.sin(a0)*L*e;
   if(k<.5)pxLine(x1-Math.cos(a0)*30,y1-Math.sin(a0)*30,x1,y1,i%2?'#ffd060':'#ffffff');else if(keep(i,(k-.5)*2))R(x1,y1,'#ffb040',1,1);}break;}
 case 'soul':{const q=Math.min(1,k*1.4),cx=(p.x0+p.x1)/2,cy=Math.min(p.y0,p.y1)-60;for(let s=0;s<6;s++){const qq=Math.max(0,q-s*.05),x=(1-qq)*(1-qq)*p.x0+2*(1-qq)*qq*cx+qq*qq*p.x1,y=(1-qq)*(1-qq)*p.y0+2*(1-qq)*qq*cy+qq*qq*p.y1+Math.sin(t*12+s)*4;
   if(keep(s,k>.85?(k-.85)/.15:0))R(x,y,s?(s<3?'#e0a0c0':'#8a4a6a'):'#ffffff',s?1:2,s?1:2);}break;}
 case 'hand':{const e=k<.4?k/.4:k<.7?1:1-(k-.7)/.3,x=p.x0+(p.x1-p.x0)*e,y=p.y0+(p.y1-p.y0)*e,d=p.dir,brk=k>.8?(k-.8)/.2:0,c=p.col||'#c8a890',c2=shade(c,-.35);
   for(let i=0;i<8;i++)if(keep(i,brk))R(x-d*(i*PX*2+PX*6),y+Math.sin(i+t*6)*3,i%2?c2:c,2,2);
   const grip=k>.38&&k<.75;for(let f=0;f<4;f++){const fy=y-PX*3+f*PX*2;if(keep(f+20,brk)){R(x,fy,c,2,1);R(x+d*PX*2,fy,c,grip?1:2,1);if(!grip)R(x+d*PX*4,fy,c2,1,1);}}
   if(keep(40,brk))R(x-d*PX,y+PX*4,c,2,1);break;}
 case 'cloud':{const y=p.y-60,brk=k>.8?(k-.8)/.2:0,n=k<.15?k/.15:1;for(let i=-4;i<=4;i++){const hh=(4-Math.abs(i))*PX*.6+PX*2;if(keep(i+9,brk)&&Math.abs(i)<=4*n){R(p.x+i*PX*2,y-hh,'#3a3440',2,Math.round(hh/PX));R(p.x+i*PX*2,y-hh,'#5a5262',2,1);}}
   if(k>.15&&k<.85)for(let i=0;i<3;i++){const dx=((p.f*7+i*37)%60)-30,dy=((p.f*5+i*23)%60);R(p.x+dx,y+dy,'#8a7a9a');}break;}
 case 'strands':{const e=Math.min(1,k*1.5);for(let s=0;s<3;s++){const ox=p.x0+(p.x1-p.x0)*Math.max(0,e-s*.08),oy=p.y0+(p.y1-p.y0)*Math.max(0,e-s*.08)-Math.sin(e*Math.PI)*40+s*10;
   for(let i=0;i<10;i++)if(keep(i+s*10,k>.8?(k-.8)/.2:0))R(ox-i*PX*1.5,oy+Math.sin(i*.8+t*6+s)*6,i%3?'#d8d0c0':'#ffffff');}break;}
 case 'rift':{const h=(p.h||150)*(k<.3?k/.3:k>.8?(1-k)/.2:1),w=Math.max(PX,h*.18);for(let y=-h/2;y<h/2;y+=PX){const ww=w*Math.cos(y/h*Math.PI);R(p.x-ww,p.y+y,'#b0e0ff');R(p.x+ww,p.y+y,'#b0e0ff');if((y/PX+p.f)%3===0)R(p.x+(Math.random()-.5)*ww*2,p.y+y,'#5a3a9a');}
   for(let y=-h/2+PX;y<h/2;y+=PX*2){const ww=w*Math.cos(y/h*Math.PI)-PX;if(ww>0)R(p.x-ww,p.y+y,'#140e24',Math.round(ww*2/PX),2);}break;}
 case 'wind':{for(let j=0;j<3;j++){const r=24+j*16+k*20,a0=t*8+j*2;for(let i=0;i<8;i++){const a=a0+i*.18;if(keep(i+j*8,k>.7?(k-.7)/.3:0))R(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r*.45,j%2?'#c8e0ff':'#ffffff');}}break;}
 case 'wave2':{const r=20+k*(p.r||300);for(let i=0;i<40;i++){const a=-1.2+i/39*2.4;if(keep(i,k))R(p.x+Math.cos(a)*r*p.dir,p.y+Math.sin(a)*r*.5+Math.sin(i*.9+t*10)*4,i%4?p.col:'#ffffff');}break;}
 default:_fx3(p,k);}};
// enemy centre for area effects
const foeCentre=()=>{const e=aliveE();return {x:e.reduce((s,k)=>s+U[k].x,0)/Math.max(1,e.length),y:e.reduce((s,k)=>s+hd(U[k]).y,0)/Math.max(1,e.length)};};
const _playVfx=playVfx;
playVfx=function(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x,ids=a&&a.id;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 switch(kind){
  case 'cross':if(ids==='darkvision'){anim(src,'mind',60);fx2({k:'dim',v:.35,life:70});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#c9c0ff',b:'#5a3aaa'},x:hs.x,y:hs.y-60,life:40,fadeIn:1});
    at(350,()=>{fx2({k:'tendril',x:dst.x,y:dst.y,col:'#4a3a8a',tip:'#c0b0ff',h:150,life:56});fx2({k:'cross',x:bd.x,y:bd.y,life:50,col:'#a090ff'});});return {ms:1200};}break;
  case 'observe':{anim(src,'mind',70);fx2({k:'lens',x:bd.x,y:bd.y-30,life:60});at(700,()=>{fx2({k:'cross',x:bd.x,y:bd.y,life:40,col:'#ff7050'});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#f4efe4',b:'#7fd0ff'},x:h.x,y:h.y-74,life:36,fadeIn:1});});return {ms:1250};}
  case 'slip':{anim(src,'cast',40);fx2({k:'bricks',x:src.x-faceOf(src)*36,y:src.y,life:70});at(350,()=>{fx2({k:'fade',u:src,life:40});fx2({k:'offs',u:src,keys:[[0,0,0],[.5,-faceOf(src)*40,0],[1,0,0]],life:40});});
   at(400,()=>{for(let i=0;i<10;i++)fx2({k:'ember',x:src.x-faceOf(src)*36,y:src.y-Math.random()*110,vx:(Math.random()-.5)*2,vy:-.6,life:24,col:'#b0e0ff'});});return {ms:1250};}
  case 'messenger':{anim(src,'cast',60);const hx=handOf(src);for(let i=0;i<3;i++)at(i*140,()=>fx2({k:'shock',x:hx.x,y:hx.y,col:'#b0c8b0',r0:6,r1:60,life:20,w:2}));
   const sx=src.x+dr*70;at(300,()=>{fx2({k:'shock',x:sx,y:src.y-4,col:'#80c090',r0:10,r1:70,life:30,w:3,flat:1});for(let i=0;i<12;i++)fx2({k:'drop',x:sx+(Math.random()-.5)*40,y:src.y-6,vy:-3-Math.random()*3,life:30,col:'#5a7a5a'});});
   at(380,()=>fx2({k:'pix',r:'messenger',pal:{k:'#0e1a12',w:'#c8e0c8'},x:sx,y:src.y-90,life:40,vy:-.6,fadeIn:1,flip:dr<0}));
   at(1000,()=>{fx2({k:'pix',r:'messenger',pal:{k:'#0e1a12',w:'#c8e0c8'},x:bd.x-dr*30,y:bd.y-50,life:22,fadeIn:1,flip:dr<0});fx2({k:'slash',x:bd.x,y:bd.y,life:14,col:'#c8e0c8',a:-.7,big:1});shakeT=8;});return {ms:1500,impact:[1060]};}
  case 'travel':{anim(src,'cast',60);fx2({k:'rift',x:src.x-faceOf(src)*50,y:src.y-80,h:170,life:90});at(700,()=>{fx2({k:'fade',u:src,life:40});fx2({k:'offs',u:src,keys:[[0,0,0],[1,-faceOf(src)*50,0]],life:30});});return {ms:1500};}
  case 'wine':{anim(src,'cast',60);const hx=handOf(src);fx2({k:'pix',r:'bottle',pal:{k:OUT,a:'#7a1a2a',b:'#4a0a1a',c:'#e05060'},x:hx.x,y:hx.y-60,life:50,s:4,fadeIn:1});
   for(let i=0;i<8;i++)at(300+i*50,()=>fx2({k:'drop',x:hx.x,y:hx.y-30,vy:-3,life:20,col:'#c03050'}));at(700,()=>{fx2({k:'halo',x:hs.x,y:hs.y-20,col:'#e05060',life:40});for(let i=0;i<6;i++)fx2({k:'ember',x:bs.x,y:bs.y,vx:(Math.random()-.5)*3,vy:-2,life:30,col:'#f0d070'});});return {ms:1200};}
  case 'keyphase':{anim(src,'cast',50);const kx=handOf(src);fx2({k:'pix',r:'eye',pal:{k:'#c8b070',w:'#fff0c0',b:'#8a6a20'},x:kx.x,y:kx.y-40,life:20,s:3});fx2({k:'bricks',x:src.x,y:src.y,life:60});
   at(300,()=>fx2({k:'fade',u:src,life:36}));at(300,()=>fx2({k:'shock',x:src.x,y:src.y-60,col:'#e0d0a0',r0:10,r1:60,life:20,w:2}));return {ms:1100};}
  case 'purify':{anim(src,'cast',80);const hx=handOf(src);fx2({k:'pix',r:'sunsig',pal:{k:'#f0c040',w:'#ffffff'},x:hx.x,y:hx.y-70,life:30,s:4,fadeIn:1});
   at(450,()=>{flash=.6;flashCol='255,240,190';for(let i=0;i<3;i++)at(i*110,()=>fx2({k:'shock',x:hx.x,y:hx.y-40,col:i?'#fff0a0':'#ffffff',r0:20,r1:520,life:34,w:6,flat:1}));
    each(u=>{const b=bodyOf(u);at(300,()=>{fx2({k:'flamecol',u,w:22,h:60,life:30});for(let i=0;i<8;i++)fx2({k:'ember',x:b.x,y:b.y,vx:(Math.random()-.5)*3,vy:-2-Math.random()*2,life:28,col:'#fff0a0'});});});});return {ms:1500,impact:[780]};}
  case 'misfortune':{anim(src,'curse',60);each((u,i)=>{const q=hd(u);at(i*120,()=>fx2({k:'cloud',x:q.x,y:q.y,life:80}));at(600+i*120,()=>{fx2({k:'pix',r:'clover',pal:{k:OUT,g:'#3a5a3a'},x:q.x,y:q.y-50,life:30,vy:1.2,s:4});});});
   at(900,()=>fx2({k:'cloud',x:hs.x,y:hs.y,life:50}));return {ms:1500};}
  case 'pacify':{anim(src,'throw',50,{rel:12});fx2({k:'strands',x0:hs.x+dr*20,y0:hs.y+40,x1:h.x,y1:h.y+30,life:50});
   at(800,()=>{fx2({k:'halo',x:h.x,y:h.y-20,col:'#d8d0c0',life:50});fx2({k:'dim',v:.25,life:40});fx2({k:'offs',u:dst,keys:[[0,0,0],[.5,0,8],[1,0,0]],life:40});});return {ms:1350,impact:[820]};}
  case 'bugle':{anim(src,'cast',100);const hx=handOf(src);fx2({k:'pix',r:'bugle',pal:{k:OUT,a:'#c8a040',c:'#fff0a0'},x:hx.x+dr*20,y:hx.y-30,life:80,s:4,flip:dr<0});
   for(let i=0;i<4;i++)at(250+i*200,()=>fx2({k:'wave2',x:hx.x+dr*50,y:hx.y-10,dir:dr,col:'#b0b0ff',r:520,life:46}));
   each(u=>{const q=hd(u);at(900,()=>fx2({k:'orbit',x:q.x,y:q.y-30,col:'#b0c0ff',life:70}));});fx2({k:'dim',v:.3,life:90});return {ms:1650,impact:[1100]};}
  case 'steal':{anim(src,'throw',70,{rel:16});const col='#ff8040';fx2({k:'hand',x0:hs.x+dr*30,y0:bs.y-10,x1:bd.x-dr*20,y1:bd.y-10,dir:dr,col:'#6a3a2a',life:60});
   at(500,()=>{for(let i=0;i<10;i++)fx2({k:'ember',x:bd.x,y:bd.y,vx:-dr*(2+Math.random()*3),vy:(Math.random()-.5)*3,life:30,col});fx2({k:'soul',x0:bd.x,y0:bd.y,x1:hs.x,y1:hs.y+40,life:36});});
   at(1050,()=>{fx2({k:'flamecol',u:src,w:30,h:90,life:30});});return {ms:1500};}
  case 'holylight':{anim(src,'cast',90);fx2({k:'dim',v:.45,life:90});const hx=handOf(src);fx2({k:'pix',r:'sunsig',pal:{k:'#f0c040',w:'#ffffff'},x:hx.x,y:hx.y-60,life:30,s:3,fadeIn:1});
   at(450,()=>fx2({k:'skyray',x:dst.x,y:dst.y,w:56,life:56}));at(700,()=>{flash=.7;flashCol='255,240,190';shakeT=10;fx2({k:'shock',x:dst.x,y:dst.y-4,col:'#fff0a0',r0:20,r1:160,life:30,w:6,flat:1});for(let i=0;i<18;i++)fx2({k:'ember',x:dst.x+(Math.random()-.5)*50,y:dst.y-Math.random()*20,vx:(Math.random()-.5)*4,vy:-3-Math.random()*3,life:34,col:i%2?'#ffffff':'#ffe060'});});return {ms:1500,impact:[720]};}
  case 'graze':{anim(src,'throw',70,{rel:16});fx2({k:'hand',x0:hs.x+dr*30,y0:bs.y-10,x1:bd.x-dr*16,y1:bd.y-10,dir:dr,col:'#c8a890',life:70});
   at(560,()=>{shakeT=6;fx2({k:'offs',u:dst,keys:[[0,0,0],[.5,-dr*10,0],[1,0,0]],shake:[0,1],life:30});fx2({k:'ghostcopy',u:dst,x:dst.x-dr*12,y:dst.y,life:24});});
   at(700,()=>fx2({k:'soul',x0:bd.x,y0:bd.y-30,x1:hs.x+dr*10,y1:hs.y+50,life:40}));at(1250,()=>fx2({k:'halo',x:hs.x,y:hs.y-20,col:'#e0a0c0',life:36}));return {ms:1650,impact:[620]};}
  case 'axe':{anim(src,'lunge',46,{dist:D-dr*(dst.hound||dst.model?110:70)});fx2({k:'speed',u:src,dir:dr,life:22,delay:4});
   AXES.push({x:dst.x-dr*(dst.hound||dst.model?100:62),y:bd.y-4,dr,t0:performance.now()+120,dur:230,hold:260});
   at(330,()=>{impact(h.x-dr*10,bd.y,'#c8e0ff');fx2({k:'slash',x:bd.x,y:bd.y-10,life:14,col:'#ffffff',a:-.8,big:1});fx2({k:'wind',x:bd.x,y:bd.y,life:30});});return {ms:1150,impact:[330]};}
  case 'axebolt':{flash=.6;flashCol='200,220,255';shakeT=12;for(let i=0;i<3;i++)at(i*60,()=>fx2({k:'bolt',x0:dst.x+(Math.random()-.5)*40,y0:0,x1:bd.x,y1:bd.y,life:10}));
   at(120,()=>{for(let i=0;i<16;i++)fx2({k:'ember',x:bd.x,y:bd.y,vx:(Math.random()-.5)*8,vy:(Math.random()-.5)*8,life:20,col:'#e8f0ff'});});return {ms:600};}
  case 'knell':{anim(src,'shoot',60,{shots:[38]});const mz=()=>src._muzzle||{x:hs.x+dr*40,y:hs.y+56};at(150,()=>fx2({k:'cross',x:bd.x,y:bd.y,life:40,col:'#ff4040'}));
   at(650,()=>{const m=mz();flash=.4;flashCol='255,200,140';shakeT=10;fx2({k:'pellets',x0:m.x,y0:m.y,x1:bd.x,y1:bd.y,life:24});for(let i=0;i<10;i++)fx2({k:'ember',x:m.x,y:m.y,vx:dr*(2+Math.random()*4),vy:(Math.random()-.5)*3,life:14,col:'#ffd060'});
    at(140,()=>{fx2({k:'star',x:bd.x,y:bd.y,col:'#ff6040',life:16,big:1});for(let i=0;i<6;i++)fx2({k:'debris',x:bd.x,y:bd.y,vx:dr*(1+Math.random()*4),vy:-2-Math.random()*3,life:30,col:'#5a2a2a',s:4});});});return {ms:1300,impact:[800]};}
 }
 return _playVfx(kind,src,dst,a,tgs);};

