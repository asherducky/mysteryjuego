// ======================= ART: monster sprites (painted grids, face left) =======================
const BONE='#d8d0b8',NAVY='#22283a';
const MODELS={
 squid:(u,f)=>{const col=u.col,c=[Cp([15,3],[15,14],5,7,col),Cp([9,5],[6,9],2,1,col,{z:-1}),Cp([21,5],[24,9],2,1,col,{z:-1}),Cp([15,17],[15,18],6,6,col,{z:1})];
  for(let i=0;i<6;i++){const x0=10+i*2,sw=(f?1:-1)*(i%2?1:-1)*1.6;c.push(Cp([x0,21],[x0+(i-2.5)*1.3+sw,33],1.8,.8,shade(col,-.15)));}
  return {w:30,h:35,lift:1,c,dots:[[11,17,u.eyec],[12,17,u.eyec],[11,18,u.eyec],[12,18,OUT],[18,17,u.eyec],[19,17,u.eyec],[19,18,u.eyec],[18,18,OUT],[13,6,shade(col,-.4)],[17,9,shade(col,-.4)],[14,11,shade(col,-.4)]]};},
 fish:(u,f)=>{const col=u.col,s=u.big?1.25:1,o=u.bill?7:0,S=v=>v*s,P=(x,y)=>[S(x)+o,S(y)];
  const c=[Cp(P(9,11),P(29,11),S(6),S(4),col),Cp(P(8,11),P(8,11),S(6),S(6),col),Cp(P(31,11),P(37,f?5:6),S(2),S(1),shade(col,-.2)),Cp(P(31,11),P(37,f?17:16),S(2),S(1),shade(col,-.2)),
   Cp(P(14,5),P(24,4),S(1.6),S(1),shade(col,-.2),{z:-1}),Cp(P(15,14),P(19,f?18:17),S(1.5),S(.8),shade(col,-.25),{z:1}),Cp(P(10,14),P(26,13),S(3),S(2),shade(col,.22),{z:1})];
  if(u.horn)c.push(Cp(P(8,5),P(6,1),1,.5,'#c8b898',{z:2}),Cp(P(11,5),P(12,1),1,.5,'#c8b898',{z:2}));
  if(u.bill)c.push(Cp(P(3,12),[o-6,S(12)],1,.4,shade(col,.3),{z:2}));
  const e=P(6,9);return {w:Math.ceil(40*s)+o,h:Math.ceil(22*s),lift:6,c,dots:[[e[0],e[1],u.eyec],[e[0]+1,e[1],u.eyec],[e[0],e[1]+1,OUT]],lines:[[P(2,12)[0],P(2,12)[1],P(5,12)[0],P(5,12)[1],OUT]]};},
 bird:(u,f)=>{const col=u.col,n=u.legs||0,c=[Cp([12,13],[18,15],5,3.5,col),Cp([8,9],[8,9],3.6,3.6,col,{z:1}),Cp([5,9],[2,10],1.1,.4,'#d8a030',{z:2}),Cp([19,15],[26,18],2.2,1,shade(col,-.2))];
  c.push(f?Cp([13,11],[20,2],3,1.4,shade(col,-.25),{z:2}):Cp([13,12],[21,20],3,1.4,shade(col,-.25),{z:2}));
  const L=n||2;for(let i=0;i<L;i++)c.push(Cp([12+i*1.3,18],[11.5+i*1.3,24],.6,.5,'#2a2018',{z:-1,flat:1}));
  const dots=n?[[6,8,u.eyec],[9,8,u.eyec],[6,9,OUT],[9,9,OUT]]:[[7,8,u.eyec],[7,9,OUT]];
  if(n)c.push(Cp([6,6],[5,3],.9,.5,col,{z:1}),Cp([10,6],[11,3],.9,.5,col,{z:1}));
  return {w:28,h:26,lift:n?0:8,c,dots};},
 mound:(u,f)=>{const col=u.col;
  if(u.shell){const fl='#b07a60';return {w:34,h:25,lift:0,c:[Cp([3,21],[26,22],3,2.5,fl),Cp([22,19],[29,5],7,1.2,col,{z:1}),Cp([16,19],[22,11],4,2,shade(col,.15),{z:2}),Cp([6,19],[4,f?11:12],.7,.6,fl),Cp([9,19],[9,f?12:13],.7,.6,fl)],
   lines:[[18,12,26,16,shade(col,-.4)],[21,8,28,11,shade(col,-.4)],[24,4,29,7,shade(col,-.4)]],dots:[[4,f?10:11,u.eyec],[9,f?11:12,u.eyec]]};}
  if(u.candles){const c=[Cp([5,24],[27,24],4,4,col),Cp([8,19],[24,19],5,5,col),Cp([12,15],[20,15],4,4,col)],live=[];
   for(let i=0;i<4;i++){const cx=8+i*5.3,top=5+(i%2)*3;c.push(Cp([cx,top],[cx,top+7],1,1,'#e8dcc0',{z:1}));live.push({k:'flame',x:Math.floor(cx),y:top});}
   return {w:32,h:29,lift:0,c,live,dots:[[11,18,u.eyec],[12,18,u.eyec],[19,18,u.eyec],[20,18,u.eyec]],lines:[[13,22,19,22,OUT],[7,20,7,24,shade(col,-.3)],[25,19,25,23,shade(col,-.3)]]};}
  return {w:36,h:21,lift:0,c:[Cp([6,16],[30,16],4.5,4.5,col),Cp([10,11],[26,11],5,5,col),Cp([15,7],[21,7],4,4,col)],
   dots:[[12,10,u.eyec],[13,10,u.eyec],[19,10,u.eyec],[20,10,u.eyec],[9,15,shade(col,.4)],[17,6,shade(col,.4)],[25,14,shade(col,.4)]],lines:[[13,14,19,14+(f?1:0),OUT]]};},
 wraith:(u,f)=>{const col=u.col,c=[Cp([13,7],[13,7],5,5,col),Cp([13,11],[13,28],6,8,col),Cp([8,14],[3,24],2,1,shade(col,-.2),{z:1}),Cp([18,14],[23,24],2,1,shade(col,-.2),{z:-1})];
  for(let i=0;i<5;i++){const x=7+i*3;c.push(Cp([x,29],[x+(f?1:-1)*(i%2?1:-1),36+(i%2)*2],1.6,.5,shade(col,-.15)));}
  return {w:26,h:40,lift:5,c,lines:[[10,7,16,7,OUT],[10,8,16,8,OUT],[11,9,15,9,OUT]],dots:[[11,8,u.eyec],[15,8,u.eyec]]};},
 worm:(u,f)=>{const col=u.col,c=[],dots=[];let y0=0;
  for(let i=0;i<10;i++){const x=6+i*3.4,y=17-Math.abs(Math.sin(f*1.3+i*.65))*4-(i<2?3:0);if(!i)y0=y;c.push(Cp([x,y],[x,y],i?3.4-i*.1:4.5,null,i%2?col:shade(col,-.12),{z:10-i}));if(i%3===1)dots.push([Math.floor(x),Math.floor(y-3),u.eyec]);}
  dots.push([2,Math.floor(y0),OUT],[2,Math.floor(y0)+1,OUT],[3,Math.floor(y0)-1,'#e8e2d4'],[3,Math.floor(y0)+2,'#e8e2d4']);
  return {w:42,h:24,lift:0,c,dots};},
 rabbit:(u,f)=>{const col=u.col;return {w:26,h:22,lift:0,c:[Cp([11,15],[17,14],5,4,col),Cp([7,10],[7,10],3.6,3.6,col,{z:1}),Cp([6,7],[4,0.5],1.3,.8,col,{z:1}),Cp([8,7],[9,f?0.5:1],1.3,.8,col,{z:1}),
  Cp([16,17],[19,21],2.2,1.2,shade(col,-.1),{z:2}),Cp([9,18],[8,21],1,1,col,{z:2}),Cp([22,13],[22,13],1.6,1.6,'#f0f0f0',{z:-1})],
  lines:[[5,2,5,5,'#d08090'],[9,2,9,5,'#d08090']],dots:[[5,9,u.eyec],[5,10,OUT],[3,11,'#d08090']]};},
 bramble:(u,f)=>{const col=u.col,lg=shade(col,-.2),c=[Cp([11,13],[27,12],6.5,5.5,col),Cp([6,15],[6,15],4.2,4.2,col,{z:1}),Cp([2,17],[1,18],2,1.6,shade(col,.1),{z:2}),
  Cp([10,17],[9+f,25],1.8,1.3,lg,{z:-1}),Cp([15,17],[15-f,25],1.8,1.3,lg,{z:2}),Cp([22,17],[22+f,25],1.8,1.3,lg,{z:-1}),Cp([27,16],[28-f,25],1.8,1.3,lg,{z:2})];
  for(let i=0;i<7;i++){const x=10+i*3;c.push(Cp([x,8],[x-1,1+(i%2)*2],1,.3,'#2a2a14',{z:2}));}
  return {w:38,h:26,lift:0,c,dots:[[5,14,u.eyec],[14,10,'#c02020'],[20,9,'#c02020'],[24,12,'#c02020'],[2,19,'#e8e2d4']]};},
 murloc:(u,f)=>{const col=u.col;return {w:24,h:40,lift:0,c:[Cp([9,29],[8,38],1.9,1.6,col),Cp([14,29],[15,38],1.9,1.6,col),Cp([6,38.5],[10,39],1.3,1.3,shade(col,-.2),{z:1}),Cp([13,39],[17,38.5],1.3,1.3,shade(col,-.2),{z:1}),
  Cp([11,18],[12,29],4.8,3.6,col),Cp([10,20],[11,27],2.6,2,shade(col,.3),{z:1}),Cp([10,11],[12,12],5.4,5,col,{z:2}),Cp([9,5],[16,7],1.3,.7,shade(col,-.25),{z:1}),
  Cp([8,19],[4,f?26:27],1.5,1.2,col,{z:3}),Cp([15,19],[18,f?26:25],1.5,1.2,shade(col,-.15),{z:-1})],
  lines:[[4,13,8,14,OUT],[13,14,13,16,shade(col,-.4)],[15,13,15,15,shade(col,-.4)]],dots:[[6,9,u.eyec],[7,9,u.eyec],[6,10,u.eyec],[7,10,OUT],[5,14,'#e8e2d4'],[7,14,'#e8e2d4'],[3,27,'#e8e2d4']]};},
 brute:(u,f)=>{const col=u.col,dk=shade(col,-.12),v='#ffb040';return {w:44,h:48,lift:0,
  c:[Cp([14,46],[18,46.5],2.4,2,'#1a1210',{z:1}),Cp([26,46.5],[30,46],2.4,2,'#1a1210',{z:1}),Cp([16,34],[16,44],3.2,2.8,NAVY),Cp([27,34],[28,44],3.2,2.8,NAVY),
   Cp([22,20],[22,32],9,7,col),Cp([12,17],[10,33],3.2,2.4,NAVY,{z:1}),Cp([32,17],[34,33],3.2,2.4,NAVY,{z:-1}),Cp([15,33],[29,33],1.4,1.4,'#16110e',{z:2}),
   Cp([12,19],[6,34],4.5,5,col,{z:2}),Cp([32,19],[38,34],4.5,5,dk,{z:-2}),Cp([6,38+(f?1:0)],[6,38+(f?1:0)],4.6,4.6,col,{z:3}),Cp([38,38],[38,38],4.6,4.6,dk,{z:-2}),
   Cp([22,11],[22,12],5,4.6,col,{z:3}),Cp([16.5,7],[27.5,7],1.5,1.5,'#e8e2d4',{z:4}),Cp([19,4.5],[25,4.5],2,2,NAVY,{z:4})],
  lines:[[17,22,20,28,v],[27,21,25,29,v],[22,24,22,31,v],[8,24,7,31,v],[11,22,9,27,v],[20,14,24,15,'#200800']],
  dots:[[19,11,u.eyec],[20,11,u.eyec],[24,11,u.eyec],[25,11,u.eyec],[21,14,'#e8e2d4'],[23,14,'#e8e2d4']],
  live:[{k:'steam',x:12,y:15},{k:'steam',x:31,y:15},{k:'glow',x:22,y:27,c:v},{k:'glow',x:9,y:29,c:v}]};}
};
const SPR={};
function sprite(u,f){const key=[u.model,u.col,u.eyec,u.horn,u.bill,u.big,u.legs,u.shell,u.candles,f].join('|');if(SPR[key])return SPR[key];
 const d=MODELS[u.model](u,f),g=paintGrid(d.w,d.h,d.c,{noise:.7,lines:d.lines,dots:d.dots});return SPR[key]={d,n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};}
function sizeUnit(u){if(!u.model||u.model==='swarm'){if(u.model==='swarm'){u.hh=150;u.ww=60;}return;}const d=sprite(u,0).d;u.hh=(d.h+d.lift)*PX;u.ww=d.w*PX/2;}
function drawSwarm(u,sil,ps){const p=PX;for(let i=0;i<26;i++){const a=t*(1.5+i%5*.3)+i*2.3,r=(6+i%7*2)*p,sx=Math.round((u.x+(ps.ox||0)+Math.cos(a)*r)/p)*p,sy=Math.round((u.y-18*p+Math.sin(a*1.3)*r*.6)/p)*p;
 rect(sx,sy,p,p,ps.white?'#f4efe4':sil?'#07060a':i%3?u.col:shade(u.col,.3));if(i%4===0&&!sil)rect(sx+p,sy,p,p,u.eyec);}}
function drawModel(u,sil){
 const ps=pose(u),p=PX;if(u.model==='swarm')return drawSwarm(u,sil,ps);
 const f=Math.floor(t*2.4+u.x*.01)%2,S=sprite(u,f),d=S.d,bob=d.lift?Math.round(Math.sin(t*2+u.x))*p:0;
 const x=Math.round((u.x+(ps.ox||0))/p)*p,y=u.y-d.lift*p+bob,X0=x-Math.floor(d.w/2)*p,Y0=y-d.h*p,mir=!u.flip;
 CX.save();CX.imageSmoothingEnabled=false;if(u.model==='wraith'&&!sil)CX.globalAlpha*=.85;if(mir){CX.translate(x*2,0);CX.scale(-1,1);}
 CX.drawImage(ps.white?S.wh:sil?S.sl:S.n,X0,Y0,d.w*p,d.h*p);CX.restore();
 const gx=i=>mir?2*x-(X0+i*p)-p:X0+i*p,gy=j=>Y0+j*p;
 if(!sil&&!ps.white)for(const L of d.live||[]){
  if(L.k==='flame'){const fl=Math.sin(t*9+L.x)>0?p:0;rect(gx(L.x),gy(L.y-1)-fl,p,p,'#ffb040');rect(gx(L.x),gy(L.y-2)-fl,p,p,'#fff0a0');}
  else if(L.k==='steam'){for(let i=0;i<3;i++){const s=(t*12+i*8+L.x)%24;CX.save();CX.globalAlpha*=.4*(1-s/24);rect(gx(L.x+i-1),gy(L.y)-Math.floor(s)*p,p,p,'#e8d8d0');CX.restore();}}
  else if(L.k==='glow'){CX.save();CX.globalAlpha*=.5+.5*Math.sin(t*6+L.x);rect(gx(L.x),gy(L.y),p,p,L.c);CX.restore();}}
 u.hh=(d.h+d.lift)*p;u.ww=d.w*p/2;}
// head: where numbers and effects aim. Painted monsters use their real height.
head=function(u){return {x:u.x,y:u.y-(u.hh?u.hh-20:(u.hound?80:150))};};
// ---- the cast layer: sorted, crash-proof, every unit outlined in ink ----
const OLc=Object.assign(document.createElement('canvas'),{width:W,height:H}),OLX=OLc.getContext('2d');
function outlineBlit(src,dst,o){OLX.globalCompositeOperation='source-over';OLX.clearRect(0,0,OLc.width,OLc.height);OLX.drawImage(src,0,0);OLX.globalCompositeOperation='source-in';OLX.fillStyle=OUT;OLX.fillRect(0,0,OLc.width,OLc.height);OLX.globalCompositeOperation='source-over';
 for(const [a,b] of [[o,0],[-o,0],[0,o],[0,-o]])dst.drawImage(OLc,a,b);dst.drawImage(src,0,0);}
drawCast=function(){const sil=art==='noir';
 for(const k in U){const u=U[k];if(u.gone>=1)continue;X.fillStyle='rgba(0,0,0,.45)';X.beginPath();X.ellipse(u.x,u.y,u.ww?u.ww*.75:u.hound?70:42,8,0,0,7);X.fill();}
 CLX.setTransform(1,0,0,1,0,0);CLX.globalAlpha=1;CLX.globalCompositeOperation='source-over';CLX.clearRect(0,0,W,H);CX=CLX;
 for(const k of Object.keys(U).sort((a,b)=>U[a].y-U[b].y)){const u=U[k];if(u.gone>=1)continue;CLX.save();CLX.globalAlpha=u.down?.35:1-(u.gone||0);
  try{u.model?drawModel(u,sil):u.hound?hound(u,sil):person(u,sil);}catch(e){artErr(e);}CLX.restore();}
 if(art==='noirc'){CLX.globalCompositeOperation='source-atop';CLX.fillStyle='rgba(40,50,70,.28)';CLX.fillRect(0,0,W,H);CLX.globalCompositeOperation='source-over';}
 CX=X;outlineBlit(CL,X,PX/2);};
