// ===== v29: weapon specials & martial styles — one animation per move, hits land together, longer distinct VFX =====
const WS={};// choreographies: (c) => Promise; c has src, tg list, b(t)=body of target, hit(t), hitAll(), dir, mz()
const wsSparks=(x,y,n,col,sp=4,life=24)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp*2,vy:(Math.random()-.5)*sp*2,life:life*(.7+Math.random()*.6),col});};
const wsDust=(x,y,n=10)=>{for(let i=0;i<n;i++)fx2({k:'debris',x:x+(Math.random()-.5)*40,y,vx:(Math.random()-.5)*5,vy:-1-Math.random()*3,life:34+Math.random()*16,col:Math.random()<.5?'#6a6058':'#4a443c',s:3});};
const wsBlood=(x,y,dir,n)=>{for(let i=0;i<n;i++)fx2({k:'ember',x:x+(Math.random()-.5)*14,y:y+(Math.random()-.5)*20,vx:dir*(1+Math.random()*4),vy:.5+Math.random()*2,life:30+Math.random()*20,col:Math.random()<.5?'#c01828':'#7a0a14'});};
const wsWind=(src,col='#c8c0b0')=>{fx2({k:'speed',u:src,dir:faceOf(src),life:26});fx2({k:'halo',x:src.x,y:src.y-6,col,life:34});};
const wsLabel=(t,txt,col)=>num(t,txt,col||'#e8e2d4');
// ---- martial styles ----
WS.st_jab=async c=>{const t=c.tg[0],b=c.b(t),h=hd(U[t]);fx2({k:'offs',u:c.src,keys:[[0,0,0],[.5,-c.dir*18,0],[1,0,0]],life:22});
 at(250,()=>{fx2({k:'star',x:h.x-c.dir*10,y:h.y+10,col:'#c8c0b0',life:20});wsLabel(t,'Feint','#9a96a4');});
 at(450,()=>lungeTo(c.src,U[t],35,70));
 at(700,()=>{fx2({k:'shock',x:h.x,y:h.y+16,r0:6,r1:46,col:'#ffffff',w:6,life:22});fx2({k:'star',x:h.x,y:h.y+16,col:'#ffe080',life:26,big:1});wsSparks(h.x,h.y+16,12,'#ffffff',5);shakeT=8;c.hit(t);});
 at(800,()=>fx2({k:'cross',x:b.x,y:b.y,col:'#e8707a',life:46}));await wait(1500);};
WS.st_body=async c=>{const t=c.tg[0],b=c.b(t);wsWind(c.src,'#e8a070');at(300,()=>lungeTo(c.src,U[t],45,60));
 at(560,()=>{fx2({k:'shock',x:b.x,y:b.y+10,r0:4,r1:60,col:'#e8a070',w:6,flat:1,life:26});fx2({k:'offs',u:U[t],keys:[[0,0,0],[.2,c.dir*10,10],[.6,c.dir*8,8],[1,0,0]],life:40});shakeT=10;c.hit(t);
  wsSparks(b.x,b.y+10,10,'#ffd0a0',4);});
 at(700,()=>{for(let i=0;i<10;i++)at(i*60,()=>fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:b.y-30,vx:0,vy:1.2,life:34,col:'#a060c0'}));});await wait(1600);};
WS.st_sweep=async c=>{const t=c.tg[0],b=c.b(t);wsWind(c.src);at(250,()=>lungeTo(c.src,U[t],45,85));
 at(520,()=>{fx2({k:'line',x:b.x-c.dir*60,y:b.y+38,a:c.dir>0?0:Math.PI,d0:0,len:120,col:'#e8e2d4',life:18});fx2({k:'slash',x:b.x,y:b.y+30,a:c.dir>0?.9:Math.PI-.9,col:'#c8b898',life:30,big:1});c.hit(t);});
 at(600,()=>{fx2({k:'offs',u:U[t],keys:[[0,0,0],[.15,c.dir*18,-14],[.35,c.dir*26,22],[.85,c.dir*26,22],[1,0,0]],life:70});});
 at(780,()=>{shakeT=10;wsDust(b.x+c.dir*26,b.y+44,14);fx2({k:'crack',x:b.x+c.dir*26,y:b.y+44,life:60});});await wait(1700);};
WS.st_bind=async c=>{const t=c.tg[0],b=c.b(t);at(100,()=>lungeTo(c.src,U[t],50,50));
 at(380,()=>{fx2({k:'wind',x:b.x,y:b.y,life:40});wsLabel(t,'Locked','#c9a24a');});
 at(820,()=>{fx2({k:'offs',u:U[t],keys:[[0,0,0],[.2,0,-26],[.4,c.dir*16,26],[.9,c.dir*16,26],[1,0,0]],life:60});});
 at(1000,()=>{shakeT=12;flash=.15;flashCol='255,240,200';fx2({k:'shock',x:b.x+c.dir*16,y:b.y+46,r0:6,r1:80,col:'#c9a24a',w:6,flat:1,life:30});fx2({k:'crack',x:b.x+c.dir*16,y:b.y+46,life:70});wsDust(b.x,b.y+46,16);c.hit(t);});
 at(1100,()=>fx2({k:'cross',x:b.x,y:b.y,col:'#e8707a',life:46}));await wait(1800);};
WS.st_vein=async c=>{const t=c.tg[0],b=c.b(t);wsWind(c.src,'#c01828');at(250,()=>lungeTo(c.src,U[t],40,65));
 at(500,()=>{fx2({k:'slash',x:b.x,y:b.y-6,a:c.dir>0?.35:Math.PI-.35,col:'#e04050',life:34,big:1});fx2({k:'line',x:b.x-c.dir*40,y:b.y-30,a:c.dir>0?.6:Math.PI-.6,d0:0,len:100,col:'#ffffff',life:14});shakeT=8;c.hit(t);wsBlood(b.x,b.y,c.dir,22);});
 at(620,()=>fx2({k:'slash',x:b.x,y:b.y+6,a:c.dir>0?.6:Math.PI-.6,col:'#801018',life:30}));
 for(let i=0;i<6;i++)at(800+i*110,()=>wsBlood(b.x,b.y+10,0,3));await wait(1700);};
WS.st_flurry=async c=>{const t=c.tg[0],b=c.b(t);wsWind(c.src,'#d8d8e4');at(200,()=>lungeTo(c.src,U[t],70,60));
 const T=[420,600,780];T.forEach((ms,i)=>at(ms,()=>{fx2({k:'slash',x:b.x-c.dir*6,y:b.y-8+(i-1)*16,a:(c.dir>0?0:Math.PI)+(i%2?.9:-.9),col:i===2?'#ffffff':'#d8d8e4',life:26,big:i===2});
   fx2({k:'line',x:b.x-c.dir*50,y:b.y-8+(i-1)*16,a:c.dir>0?(i%2?.4:-.4):Math.PI-(i%2?.4:-.4),d0:0,len:90,col:'#ffffff',life:12});wsBlood(b.x,b.y,c.dir,5);shakeT=i===2?8:4;c.hit(t);}));
 at(900,()=>fx2({k:'burst',x:b.x,y:b.y,life:16}));await wait(1600);};
WS.st_aim=async c=>{const t=c.tg[0],b=c.b(t);fx2({k:'cross',x:b.x,y:b.y,col:'#ffe080',life:60});at(300,()=>fx2({k:'cross',x:b.x,y:b.y,col:'#ff4040',life:50}));
 fx2({k:'halo',x:c.src.x,y:c.src.y-6,col:'#ffe080',life:60});anim(c.src,'shoot',60,{shots:[52]});
 at(860,()=>{const m=c.mz();flash=.35;flashCol='255,230,180';shakeT=12;fx2({k:'pellets',x0:m.x,y0:m.y,x1:b.x,y1:b.y,life:16});wsSparks(m.x,m.y,10,'#ffd060',4);});
 at(920,()=>{fx2({k:'burst',x:b.x,y:b.y,life:18});fx2({k:'shock',x:b.x,y:b.y,r0:4,r1:56,col:'#ffe080',w:6,life:24});wsSparks(b.x,b.y,16,'#ff8040',6,30);c.hit(t);});await wait(1700);};
WS.st_cover=async c=>{const T=[240,360,480,600,720,840];anim(c.src,'shoot',60,{shots:T.map(x=>Math.round(x/16))});
 T.forEach((ms,i)=>at(ms,()=>{const t=c.tg[i%c.tg.length],b=c.b(t),m=c.mz();flash=.12;flashCol='255,210,150';fx2({k:'pellets',x0:m.x,y0:m.y,x1:b.x+(Math.random()-.5)*40,y1:b.y+(Math.random()-.5)*40,life:12});wsSparks(m.x,m.y,4,'#ffd060',3);
  at(60,()=>{fx2({k:'star',x:b.x+(Math.random()-.5)*40,y:b.y+(Math.random()-.5)*40,col:'#ff9040',life:16});wsDust(b.x,b.y+40,4);});}));
 at(900,()=>{c.hitAll();shakeT=6;for(const t of c.tg){const b=c.b(t);for(let i=0;i<10;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*50,y:b.y+(Math.random()-.5)*40,vx:(Math.random()-.5),vy:-.6,life:60+Math.random()*30,col:Math.random()<.5?'#8a8690':'#5a5660'});}});
 await wait(1700);};
// ---- weapon specials ----
WS.sp_trip=async c=>{const t=c.tg[0],b=c.b(t);at(100,()=>lungeTo(c.src,U[t],50,85));
 at(400,()=>{fx2({k:'slash',x:b.x,y:b.y+34,a:c.dir>0?.9:Math.PI-.9,col:'#c8b898',life:30,big:1});c.hit(t);});
 at(460,()=>fx2({k:'offs',u:U[t],keys:[[0,0,0],[.2,c.dir*10,-10],[.4,c.dir*18,20],[.85,c.dir*18,20],[1,0,0]],life:60}));
 at(640,()=>{shakeT=8;wsDust(b.x+c.dir*18,b.y+42,14);});await wait(1500);};
WS.sp_draw=async c=>{const t=c.tg[0],b=c.b(t);fx2({k:'halo',x:c.src.x,y:c.src.y-6,col:'#ffffff',life:40});at(400,()=>{flash=.3;flashCol='255,255,255';lungeTo(c.src,U[t],30,60);});
 at(560,()=>{fx2({k:'line',x:b.x-c.dir*140,y:b.y-4,a:c.dir>0?0:Math.PI,d0:0,len:260,col:'#ffffff',life:16});fx2({k:'slash',x:b.x,y:b.y-4,a:c.dir>0?-.1:Math.PI+.1,col:'#ffffff',life:34,big:1});shakeT=12;c.hit(t);});
 at(660,()=>{fx2({k:'slash',x:b.x+c.dir*4,y:b.y+4,a:c.dir>0?-.1:Math.PI+.1,col:'#c9a24a',life:30});wsSparks(b.x,b.y,16,'#f0f0ff',6,30);});await wait(1500);};
WS.sp_ham=async c=>{const t=c.tg[0],b=c.b(t);at(150,()=>lungeTo(c.src,U[t],40,65));
 at(420,()=>{fx2({k:'slash',x:b.x,y:b.y+30,a:c.dir>0?.2:Math.PI-.2,col:'#e04050',life:32,big:1});c.hit(t);shakeT=6;wsBlood(b.x,b.y+30,c.dir,16);
  fx2({k:'offs',u:U[t],keys:[[0,0,0],[.3,0,12],[.8,0,12],[1,0,0]],life:50});});await wait(1500);};
WS.sp_hook=async c=>{const t=c.tg[0],b=c.b(t),h=hd(U[t]);wsWind(c.src,'#e8c090');at(300,()=>lungeTo(c.src,U[t],45,65));
 at(560,()=>{fx2({k:'line',x:h.x,y:h.y+80,a:-Math.PI/2,d0:0,len:100,col:'#ffffff',life:16});fx2({k:'shock',x:h.x,y:h.y+16,r0:4,r1:50,col:'#e8c090',w:6,life:22});c.hit(t);shakeT=10;
  fx2({k:'offs',u:U[t],keys:[[0,0,0],[.2,c.dir*6,-24],[.6,c.dir*4,-6],[1,0,0]],life:40});});
 for(let i=0;i<3;i++)at(760+i*180,()=>fx2({k:'star',x:h.x+(i-1)*16,y:h.y-20,col:'#ffe080',life:30}));await wait(1600);};
WS.sp_sweep=async c=>{wsWind(c.src,'#d8e0f0');const t0=c.tg[0];at(250,()=>lungeTo(c.src,U[t0],50,90));
 at(520,()=>{for(const t of c.tg){const b=c.b(t);fx2({k:'slash',x:b.x,y:b.y,a:c.dir>0?.2:Math.PI-.2,col:'#d8e0f0',life:32,big:1});fx2({k:'line',x:b.x-c.dir*50,y:b.y+10,a:c.dir>0?-.2:Math.PI+.2,d0:0,len:100,col:'#ffffff',life:14});wsSparks(b.x,b.y,8,'#ffffff',5);}shakeT=10;c.hitAll();});
 await wait(1500);};
WS.sp_fan=async c=>{const t=c.tg[0],b=c.b(t),n=c.n,T=Array.from({length:n},(_,i)=>300+i*170);anim(c.src,'shoot',60,{shots:T.map(x=>Math.round(x/16))});
 T.forEach((ms,i)=>at(ms,()=>{const m=c.mz();flash=.2;flashCol='255,210,150';fx2({k:'pellets',x0:m.x,y0:m.y,x1:b.x+(Math.random()-.5)*20,y1:b.y+(Math.random()-.5)*30,life:14});wsSparks(m.x,m.y,6,'#ffd060',3);
   at(60,()=>{fx2({k:'star',x:b.x+(Math.random()-.5)*24,y:b.y+(Math.random()-.5)*30,col:'#ff9040',life:20,big:i===n-1});shakeT=5;c.hit(t);});}));
 at(T[n-1]+200,()=>{const m=c.mz();for(let i=0;i<8;i++)fx2({k:'ember',x:m.x,y:m.y,vx:(Math.random()-.5),vy:-.8,life:50,col:'#8a8690'});});await wait(T[n-1]+900);};
WS.sp_buck=async c=>{fx2({k:'halo',x:c.src.x,y:c.src.y-6,col:'#ffd060',life:30});anim(c.src,'shoot',60,{shots:[26]});
 at(420,()=>{const m=c.mz();flash=.45;flashCol='255,200,140';shakeT=14;wsSparks(m.x,m.y,18,'#ffd060',6);fx2({k:'shock',x:m.x,y:m.y,r0:4,r1:40,col:'#ffd060',w:6,life:18});
  for(const t of c.tg){const b=c.b(t);fx2({k:'pellets',x0:m.x,y0:m.y,x1:b.x,y1:b.y,life:22});}});
 at(520,()=>{for(const t of c.tg){const b=c.b(t);fx2({k:'star',x:b.x,y:b.y,col:'#ff6040',life:22,big:1});wsDust(b.x,b.y,8);}c.hitAll();});
 at(700,()=>{const m=c.mz();for(let i=0;i<10;i++)fx2({k:'ember',x:m.x,y:m.y,vx:(Math.random()-.5),vy:-.7,life:60,col:'#8a8690'});});await wait(1600);};
// ---- the move itself: roll every target first, one animation, then statuses ----
const _cm29=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(!a||a.custom!=='wspec'||!WS[a.id])return _cm29(a,k,tg,src,dst,tgs);
 const p=B.P[k],W=ITEMS[p.m.weapon];if(a.cd){p.cdn=p.cdn||{};p.cdn[a.id]=B.round+a.cd;}
 const base=a.fist?a.base:Math.max(2,Math.round(W.dmg*(a.wmul||1)));const list=(a.tg==='foes'?aliveE():[tg]).filter(t=>U[t]);const rolled={};
 for(const t of list){rolled[t]=Array.from({length:a.n2||1},()=>{if(!roll(a.acc>=999?100:hitChance(a.acc,W.kind,t,k)))return {txt:'Miss'};const cc=calc(base,'phys',W.kind,t,k);const o={h:cc.v,el:'phys',sub:cc.sub};if(W.mindHit)o.m=W.mindHit;return o;});queue(t,rolled[t]);}
 const s=U[k]||src,hs=hd(s),dir=list[0]&&U[list[0]]&&U[list[0]].x<s.x?-1:1;
 const hit=t=>{const v=U[t]&&U[t]._dmgQ;if(B&&!B.over&&v&&v.length)applyHit(t,v.shift());};
 const c={src:s,tg:list,dir,n:a.n2||1,b:t=>bodyOf(U[t]),hit,hitAll:()=>list.forEach(hit),mz:()=>s._muzzle||{x:hs.x+dir*40,y:hs.y+56}};
 if(list.length)await WS[a.id](c);
 for(const t of list){const v=U[t]&&U[t]._dmgQ;while(B&&!B.over&&v&&v.length)applyHit(t,v.shift());}
 if(a.st)for(const t of list){const S=ST(t);if(S&&S.hp>0&&!S.gone&&rolled[t].some(v=>!v.txt)){if(a.st.ch&&Math.random()>a.st.ch)num(t,'Resisted','#9a96a4');else{S.fx[a.st.k]=Math.max(S.fx[a.st.k]||0,a.st.v);num(t,a.st.lab||STATUS[a.st.k].n,STATUS[a.st.k].c);}}}
 return 'done';};

// v29b: flurry nerf (was .55×3, cd 2, 90%)
Object.assign(SKILLS.st_flurry,{wmul:.4,cd:3,acc:85});
