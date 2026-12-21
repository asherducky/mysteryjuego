// The rest of the Fool pathway. Moves on yourself have no target: FOES is empty, or holds the ally being helped.
// a sprite turned by any angle around its middle
function spin(S,x,y,a,o={}){const {g,z}=S,h=g.length*z,w=g[0].length*z,ax=(S.ax==null?w/z/2:S.ax)*z,cy=y-h/2+(S.sink||0),R_=Math.ceil(Math.hypot(w,h)/2)+4,c=Math.cos(a),s=Math.sin(a);for(let j=-R_;j<=R_;j++)for(let i=-R_;i<=R_;i++){const u=Math.floor((c*i+s*j+ax)/z),v=Math.floor((-s*i+c*j+h/2)/z),q=(g[v]||[])[u];if(!q||o.k&&!dz(Math.round(x+i),Math.round(cy+j),o.k))continue;V.fillStyle=o.sil||q;V.fillRect(Math.round(x+i),Math.round(cy+j),1,1);}}
const blank=(s,x,y,k=1,o={})=>{const h=s.head;if(k>0)disc(x+(o.flip?-1:1)*h[0],y+h[1],5.6*k,5.8*k,'#e8ddd0');},PAPER=['#ffffff','#ece6d4','#b0a890','#6c6654'];

// Seq 9. The blow is seen before it is thrown.
MOVES.sense={n:'Danger Sense',seq:9,note:'A prick between the brows. The blow plays out in red before it is ever thrown, and by the time it could land there is nobody standing there.',len:112,
 step(f){if(f===50){VX.shake=4;}if(f===84){const x=FOES[0]?TX:SX;spray(18,i=>({x,y:FLOOR-34,vx:Math.cos(i*.35)*2.6,vy:Math.sin(i*.35)*2.6,life:20,cols:GOLD}));}},
 draw(f){const A=!!FOES[0],x=A?TX:SX,k=span(f,10,22)*(1-span(f,76,88)),s=seer(f>=6&&f<92?'brow':'idle'),who=(X_,o)=>A?foe(X_,FLOOR,o):body(s,X_,FLOOR,o),dodge=-17*outC(span(f,40,50))*(1-sm(span(f,70,84)));
  if(k>0){V.save();V.globalCompositeOperation='saturation';V.fillStyle=`rgba(110,110,110,${k})`;V.fillRect(0,0,VW,VH);V.restore();shade2(.36*k,'20,4,14');}
  if(A){shadow(SX);body(s,SX,FLOOR);}shadow(x+dodge);
  const y=FLOOR-34,back_=f>=62?1-span(f,62,78):1;
  if(f>=20&&f<78){for(const [dy,ex,t] of [[-26,110,0],[0,130,5],[22,112,10]]){const q=outC(span(f,20+t,46+t*.3))*back_,X1=x+ex*(1-q);for(let i=0;i<ex*q;i+=1)if((i+f)%6<4)dot(X1+i*(1-0),y+dy*(1-(ex-i)/ex*0)-Math.sin((X1+i-x)/ex*3)*4,i<8?'#ffffff':i<22?'#ff6070':'#a01830',i<14?2:1);}
   who(x,{sil:f<50?'#5c1024':'#d02840',keep:(i,j)=>dz(i,j,f<50?.35:.6*back_)});if(f>=48&&f<64){const q=span(f,48,64);for(const [a,r] of [[-.9,30],[-.5,23],[-.1,16]])crescent(x+5,y,r,a+1.9,a-1.5,5*(1-q),['#ffd0d0','#ff4058','#90102c'],1-q*q);}}
  if(f>=20)for(let i=3;i>0;i--)if(dodge<-4)who(x+dodge+i*4,{sil:'#d8a848',keep:(a,b)=>dz(a,b,.32-i*.07)});
  if(f>=84&&f<106){const q=1-span(f,84,106);for(const [r,c] of [[2,GOLD[2]],[1,GOLD[0]]])if(q>r*.25)for(const [a,b] of [[r,0],[-r,0],[0,-r]])who(x+a,{sil:c,keep:(i,j)=>dz(i,j,q)});}
  who(x+dodge,{});const h=seer('brow').head;for(const t of [8,16])if(f>=t&&f<t+14)hoop(SX+h[0],FLOOR+h[1]-3,2+(f-t)*1.4,2+(f-t)*1.4,'#ff6070',1,1-(f-t)/14);
  if(f>=84&&f<104){const q=span(f,84,104);hoop(x,FLOOR-30,14+outC(q)*32,20+outC(q)*34,GOLD[1],1,1-q);}drawParts();}};

// Seq 8. Handspring, somersault, bow.
MOVES.acro={n:'Acrobatics',seq:8,note:'You go over backwards, hang upside down for a moment longer than you should, land on your toes and take a bow.',len:104,
 at(f){const q=f<14?0:f<38?span(f,14,38):f<44?1:f<76?1+span(f,44,76):2,i=Math.min(1,Math.floor(q)),u=q-i;return q>=2||f<14?{x:0,y:0,a:0}:i?{x:lp(-10,0,sm(u)),y:Math.sin(u*3.14)*66,a:lp(-6.283,0,sm(u))*-1}:{x:-10*sm(u),y:Math.sin(u*3.14)*34,a:-6.283*sm(u)};},
 step(f){const p=this.at(f);if([14,44].includes(f))spray(9,()=>({kind:'smoke',x:SX+p.x,y:FLOOR,vx:rnd(-3,3),size:4,life:24,back:1,cols:['#a8acb8','#5c6070']}));if(f>16&&f<74&&f%2===0)spark({kind:'scrap',x:SX+p.x+rnd(-12,12),y:FLOOR-p.y-rnd(16,48),vx:rnd(-1.4,1.4),vy:rnd(-1.2,.4),g:.05,sway:rnd(6),floor:1,life:46,cols:[['#e04858','#80202c'],['#f0c850','#8a6028'],['#5890d8','#284878'],['#ffffff','#a0a0b0']][Math.floor(rnd(4))]});
  if(f===76){hit(3,4);spray(26,()=>({kind:'scrap',x:SX,y:FLOOR-6,vx:rnd(-4,4),vy:rnd(-5,-1.5),g:.1,sway:rnd(6),floor:1,life:rnd(26,44),cols:[['#e04858'],['#f0c850'],['#5890d8'],['#ffffff']][Math.floor(rnd(4))]}));}},
 draw(f){const p=this.at(f);light(SX,FLOOR-30,64,'255,230,170',.2*span(f,2,14)*(1-span(f,88,102)));hoop(SX-8,FLOOR+1,42,7,GOLD[2],1,.6*span(f,2,14)*(1-span(f,88,102)));shadow(SX+p.x,15-p.y*.12);drawParts(1);
  if(f>=14&&f<76&&!(f>=38&&f<44)){for(let i=4;i>0;i--){const q=this.at(Math.max(14,f-i*2.4));spin(seer('raise'),SX+q.x,FLOOR-q.y,q.a,{sil:['#f0c850','#e04858','#5890d8','#8a60c8'][i-1],k:.42-i*.07});}spin(seer('raise'),SX+p.x,FLOOR-p.y,p.a);}
  else body(seer(f<5?'idle':f<14?'wind':f<44&&f>=38?'pull':f<92?'bow':'idle'),SX+p.x,FLOOR);drawParts();
  if(f>=76&&f<98)for(let i=0;i<5;i++){const a=i*1.257+f*.05,r=26+span(f,76,98)*12,X_=SX+Math.cos(a)*r,Y=FLOOR-34+Math.sin(a)*r*.7,q=(1-span(f,86,98))*3.4;ln(X_-q,Y,X_+q,Y,GOLD[1]);ln(X_,Y-q,X_,Y+q,GOLD[0]);}}};

// Seq 7. A slip of paper stands up and puts your coat on.
MOVES.paperfig={n:'Paper Figurine Substitute',seq:7,note:'A paper doll drops from your sleeve, unfolds to your height and puts on your face. Then you trade places with it.',len:128,
 step(f){if(f===30)spray(8,()=>({kind:'scrap',x:SX+30,y:FLOOR-2,vx:rnd(-2,2),vy:rnd(-2,0),life:24,cols:PAPER}));if(f===88){VX.shake=3;spray(20,()=>({kind:'scrap',x:SX+rnd(0,30),y:FLOOR-rnd(50),vx:rnd(-2,2),vy:rnd(-2,1),g:.04,sway:rnd(6),floor:1,life:38,cols:PAPER}));}},
 draw(f){const D=30,cross=sm(span(f,72,90)),bk=sm(span(f,108,122)),me=SX-(cross*(1-bk))*14,dx=SX+D-cross*14,s=seer(f<6?'idle':f<34?'fan':f<72?'snap':'idle'),d=seer('idle'),n=d.g.length;shade2(.25*span(f,8,24)*(1-span(f,106,124)));shadow(me);
  body(s,me,FLOOR);const h=seer('fan').far;
  if(f>=8&&f<30){const q=span(f,12,30),x=lp(SX+h[0],SX+D,q),y=lp(FLOOR+h[1],FLOOR-4,inC(q));const w=Math.cos(f*.5)*.4;for(const [a,b,c,e] of [[0,-6,0,-3],[0,-3,0,2],[-4,-1,4,-1],[0,2,-3,6],[0,2,3,6]])ln(x+a+w*b,y+b,x+c+w*e,y+e,PAPER[0],2);}
  if(f>=30&&f<124){shadow(dx,12);const up=back(span(f,30,50)),ink=span(f,52,72),fold=f>=108?1-inC(span(f,108,122)):1,ph=Math.max(.04,up)*fold;V.save();V.translate(0,0);
   const g=d.g,rows=Math.max(1,Math.round(n*ph));for(let r=0;r<rows;r++){const j=Math.floor(r/rows*n),pl=ph<.95?Math.round(Math.abs(((j/n*4)%1)-.5)*10*(1-ph)):0;for(let i=0;i<g[j].length;i++){const c=g[j][i];if(!c)continue;const seam=j%22===0||i===Math.round(d.ax);let col=j/n<ink*1.05?c:seam?PAPER[2]:(g[j][i+1]&&g[j-1]&&g[j-1][i])?PAPER[1]:PAPER[0];if(j/n<ink*1.05&&j/n>ink*1.05-.04)col=GOLD[0];V.fillStyle=col;V.fillRect(Math.round(dx)+i-Math.round(d.ax)+pl,Math.round(FLOOR)+(d.sink||0)-rows+r,1,1);}}V.restore();
   if(f>=72&&f<108&&f%16<3)edge(d,dx,FLOOR,PAPER[0],1);if(f>=72&&f<108)body(d,dx,FLOOR,{keep:(i,j)=>1});}
  if(f>=72&&f<92){const q=span(f,72,92);for(let i=0;i<5;i++)crescent(SX+8,FLOOR-10-i*11,24,i%2?-.2:2.9,i%2?3.3:6.4,3*(1-q),[PAPER[0],PAPER[1]],1-q);}
  if(f>=118){const q=1-span(f,118,128);hoop(SX,FLOOR-30,18,34,PAPER[1],1,q);}drawParts();}};

// Seq 7. The wound walks down your arm and waits in your palm.
MOVES.dmgtransfer={n:'Damage Transfer',seq:7,note:'You take hold of the wound like a loose thread. It crawls from your chest, down the arm and into your palm, and waits there for somebody else.',len:116,
 step(f){const h=seer('aim').far;if(f===12)spray(10,()=>({x:SX+2,y:FLOOR-34,vx:rnd(-2,2),vy:rnd(-2,2),life:18,cols:['#ff8090','#c01830','#500a18']}));if(f>58&&f<96&&f%2===0){const a=rnd(6.28);spark({x:SX+h[0]+3+Math.cos(a)*18,y:FLOOR+h[1]+Math.sin(a)*18,vx:-Math.cos(a)*1.5,vy:-Math.sin(a)*1.5,drag:1,life:11,cols:['#701020','#d02840','#ffb0b0']});}if(f===96){hit(4,5);spray(22,()=>({kind:'streak',x:SX+h[0],y:FLOOR+h[1],vx:rnd(-4,6),vy:rnd(-3,3),life:16,cols:['#ffffff','#ff5060','#801020']}));}},
 draw(f){const s=seer(f<8?'idle':f<34?'veil':f<100?'aim':'idle'),a=seer('aim'),h=a.far,k=span(f,8,22)*(1-span(f,98,112));shade2(.4*k,'20,2,8');shadow(SX);body(s,SX,FLOOR);
  const sh=[6,-44],pal=[h[0]+1,h[1]],pts=[];for(let i=0;i<=20;i++){const q=i/20;pts.push(q<.35?[lp(-2,sh[0],q/.35),lp(-26,sh[1]+2,q/.35)]:[lp(sh[0],pal[0],(q-.35)/.65),lp(sh[1]+2,pal[1],(q-.35)/.65)]);}
  const head=span(f,34,60),tail=span(f,42,66);if(f>=8&&f<66){const pul=1+Math.sin(f*.5)*.4;
   if(tail<.3)for(const [u,v] of [[-7,-8],[6,-9],[8,3],[-6,7],[1,11]]){const q=outC(span(f,10,22))*(1-span(f,40,50));let px=SX+1,py=FLOOR-33;for(let i=1;i<=4;i++){const nx=SX+1+u*q*i/4+((i*7+v)%3-1),ny=FLOOR-33+v*q*i/4+((i*5+u)%3-1);ln(px,py,nx,ny,i<3?'#ff9098':'#d02840',i<3?2:1);px=nx;py=ny;}}
   light(SX+1,FLOOR-33,20*pul*(1-tail),'255,50,70',.5);for(let i=0;i<20;i++){const q=i/20;if(q>head||q<tail)continue;const [x,y]=pts[i],[u,v]=pts[i+1],j=Math.sin(i*2.3+f*.6)*2;ln(SX+x,FLOOR+y+j,SX+u,FLOOR+v-j,'#90102c',3);ln(SX+x,FLOOR+y+j,SX+u,FLOOR+v-j,q>head-.14?'#ffffff':'#ff6070',1);}}
  if(f>=58&&f<98){const x=SX+h[0]+3,y=FLOOR+h[1],q=back(span(f,58,72))*(1+Math.sin(f*.45)*.12);light(x,y,34*q,'255,40,60',.6);for(let i=0;i<9;i++){const an=i*.698+f*.12,r=(i%2?9:5)*q;ln(x,y,x+Math.cos(an)*r,y+Math.sin(an)*r,i%2?'#d02840':'#ff8090',1);}disc(x,y,4.4*q,4.4*q,'#90102c');disc(x,y,3*q,3*q,'#ff5060');disc(x-1,y-1,1.4*q,1.4*q,'#ffffff');hoop(x,y,13*q,13*q,'#ff8090',1,.7,f*.1,f*.1+4.4);hoop(x,y,16*q,16*q,'#90102c',1,.8,-f*.08,-f*.08+3.6);}
  if(f>=96&&f<112){const q=span(f,96,112);edge(seer('aim'),SX,FLOOR,'#ff5060',1,{keep:(i,j)=>dz(i,j,1-q)});body(s,SX,FLOOR);hoop(SX+h[0],FLOOR+h[1],outC(q)*30,outC(q)*30,'#ff8090',1,1-q);}drawParts();}};

// Seq 6. One of you walks into the crowd, and every face in it is blank.
MOVES.facelessstep={n:'Faceless',seq:6,note:'You wipe your face off. Five of you step out of one coat, change places, and close again. Nobody could say which was the first.',len:124,
 step(f){if(f===24||f===98){VX.shake=2;spray(18,()=>({kind:'smoke',back:1,x:SX+rnd(-14,14),y:FLOOR-rnd(40),vx:rnd(-2,2),vy:rnd(-.6,.2),size:7,life:36,cols:['#c8bcd0','#6a5c80']}));}if(f===16){const h=seer('veil').head;spray(12,()=>({x:SX+h[0],y:FLOOR+h[1],vx:rnd(-.6,.6),vy:rnd(.2,1.8),g:.05,life:26,cols:['#e2c4a6','#e8ddd0','#a89c98']}));}},
 draw(f){const k=span(f,8,24)*(1-span(f,104,120)),sp=outC(span(f,24,42))*(1-sm(span(f,82,100)));shade2(.42*k,'14,10,24');shadow(SX);drawParts(1);
  const L=[];for(let i=0;i<5;i++){const a=i*1.2566+sm(span(f,40,84))*6.283*1.6+1.57;L.push({x:SX+Math.cos(a)*44*sp,z:Math.sin(a),i});}L.sort((a,b)=>a.z-b.z);
  const face=span(f,12,22)*(1-span(f,106,118));if(sp>.02)for(const q of L){const y=FLOOR+q.z*5*sp,s=seer(['idle','snap','idle','curl','fan'][q.i]),mv=sp>.9&&f>42&&f<82;shadow(q.x,12);if(mv)body(s,q.x-3,y,{sil:'#8878a8',keep:(i,j)=>dz(i,j,.3)});body(s,q.x,y,q.z<-.3?{keep:(i,j)=>dz(i,j,.72)}:{});blank(s,q.x,y);}
  else{const s=seer(f<8?'idle':f<24?'veil':'idle');body(s,SX,FLOOR,{skew:h=>f>=100&&f<110&&h%4===0?3:0});blank(s,SX,FLOOR,face);}
  if(f>=100&&f<120){const q=span(f,100,120);edge(seer('idle'),SX,FLOOR,'#c8b8e8',1,{keep:(i,j)=>dz(i,j,1-q)});body(seer('idle'),SX,FLOOR);blank(seer('idle'),SX,FLOOR,face);}
  // the new face was never hurt: the wounds close from the boots up
  if(f>=84&&f<124){const q=span(f,84,114),g=1-span(f,112,124);light(SX,FLOOR-32,52,'110,240,160',.5*Math.sin(span(f,84,124)*3.14));if(f>=100){body(seer('idle'),SX,FLOOR,{sil:'#d8ffe4',keep:(i,j,h)=>Math.abs(1-j/h-q)<.05});edge(seer('idle'),SX,FLOOR,'#70e0a0',1,{keep:(i,j,h)=>1-j/h<q&&dz(i,j,.7*g)});body(seer('idle'),SX,FLOOR,{keep:(i,j,h)=>1-j/h<q-.05});blank(seer('idle'),SX,FLOOR,face);}for(let i=0;i<7;i++){const u=((f-84)*.03+i*.143)%1,x=SX+(i-3)*8,y=FLOOR-u*66;ln(x-2,y,x+2,y,'#8ff0a0',1,g*(1-u*.5));ln(x,y-2,x,y+2,'#8ff0a0',1,g*(1-u*.5));}}drawParts();}};

// Seq 7+. The street is replaced, one snap at a time.
const doorAt=(x,y,h,o)=>{const w=h*.52;V.fillStyle='#1a1020';V.fillRect(Math.round(x-w/2-2),Math.round(y-h-2),Math.round(w+4),Math.round(h+2));V.fillStyle='#ffe8a0';V.fillRect(Math.round(x-w/2),Math.round(y-h),Math.round(w),Math.round(h));const q=Math.round(w*(1-o));V.fillStyle='#7a2c3c';V.fillRect(Math.round(x-w/2),Math.round(y-h),q,Math.round(h));V.fillStyle='#a84858';V.fillRect(Math.round(x-w/2)+2,Math.round(y-h)+3,Math.max(0,q-4),Math.round(h*.36));V.fillRect(Math.round(x-w/2)+2,Math.round(y-h*.5),Math.max(0,q-4),Math.round(h*.4));if(q>4)dot(x-w/2+q-2,y-h*.48,'#f0c850',2);};
const fishAt=(x,y,s,c,f)=>{for(let i=-s;i<=s;i++){const t=(i+s)/(2*s),H_=Math.sin(Math.min(1,t*1.15)*3.14)*s*.5,b=Math.sin(f*.18+t*4)*2*t;ln(x+i,y-H_+b,x+i,y+H_+b,(i+s)%4===0?c[1]:c[0]);}const b=Math.sin(f*.18+4)*2;for(let i=0;i<s*.6;i++)ln(x+s-2+i,y-i*.8+b,x+s-2+i,y+i*.8+b,c[1]);disc(x-s*.6,y-1,1.6,1.6,'#ffffff');dot(x-s*.6,y-1,'#000000');};
MOVES.illusion2={n:'Illusion Creation',seq:7,note:'A snap, and the street is gone. There is a clock where the sky was, doors standing open on nothing, fish swimming between them. Another snap and it shatters.',len:142,
 step(f){const h=seer('snap').far;if(f===14||f===112)spray(12,()=>({x:SX+h[0],y:FLOOR+h[1],vx:rnd(-2.4,2.4),vy:rnd(-2.4,2.4),life:16,cols:['#ffffff','#f0a0e0','#7050c0']}));if(f===14)VX.shake=3;if(f===116){hit(5,7);spray(70,()=>({kind:'scrap',x:rnd(VW),y:rnd(FLOOR),vx:rnd(-3,3),vy:rnd(-2,2),g:.12,floor:1,life:rnd(18,30),cols:[['#ffffff','#a088d8'],['#f0a0e0','#5a3080'],['#80d0e8','#285878']][Math.floor(rnd(3))]}));}},
 draw(f){const h=seer('snap').far,R_=f<116?outC(span(f,14,48))*340:0,X0=SX+h[0],Y0=FLOOR+h[1];
  if(R_>0){V.save();V.beginPath();V.arc(X0,Y0,R_,0,7);V.clip();const top=FLOOR-26;for(let i=0;i<8;i++){V.fillStyle=['#160c2c','#20103c','#2e1650','#421e62','#5c2a70','#7c3c7c','#a05484','#c87088'][i];V.fillRect(0,Math.round(i*top/8),VW,Math.ceil(top/8)+1);}
   for(let i=0;i<40;i++)dot((i*83+f*.2)%VW,(i*37)%(top-20),i%3?'#a088d8':'#ffffff');
   for(let r=0;r<8;r++){const y=top+r*r*.95,y2=top+(r+1)*(r+1)*.95;for(let c=-9;c<10;c++){const w=22+r*9;V.fillStyle=(r+c)&1?'#e8dcf0':'#241438';V.fillRect(Math.round(VW/2+c*w-(f*.35*(1+r*.3))%(w*2)),Math.round(y),Math.ceil(w),Math.ceil(y2-y)+1);}}
   const cx=VW*.52,cy=46;disc(cx,cy,39,39,'#120a20');disc(cx,cy,37,37,'#f0c850');disc(cx,cy,34,34,'#f8f0dc');for(let i=0;i<12;i++){const a=i*.5236;ln(cx+Math.cos(a)*28,cy+Math.sin(a)*28,cx+Math.cos(a)*32,cy+Math.sin(a)*32,'#241438',i%3?1:2);}const a=-f*.16,b=-f*.021;ln(cx,cy,cx+Math.cos(a)*27,cy+Math.sin(a)*27,'#241438',2);ln(cx,cy,cx+Math.cos(b)*17,cy+Math.sin(b)*17,'#7a2c3c',2);disc(cx,cy,3,3,'#7a2c3c');
   [[30,34,0],[150,46,8],[206,30,16],[330,52,4]].forEach(([x,H_,t],i)=>doorAt(x,FLOOR-14-(i%2)*12+Math.sin(f*.07+i)*4,H_,sm(span(f,44+t,74+t))*.85));
   [[320,30,15,['#e8705c','#a83848']],[60,62,11,['#58b8c8','#286880']],[250,88,13,['#f0c050','#a86c28']]].forEach(([x,y,s,c],i)=>fishAt((x-f*(.7+i*.3)+VW*2)%(VW+60)-30,y+Math.sin(f*.06+i*2)*7,s,c,f+i*9));V.restore();for(let i=0;i<3;i++)hoop(X0,Y0,Math.max(1,R_-i*3),Math.max(1,R_-i*3),['#ffffff','#f0a0e0','#7050c0'][i],1,1-i*.25);}
  shadow(SX);const inn=f>=40&&f<116;FOES.forEach((F,i)=>{shadow(F.x);const on=span(f,40+i*5,54+i*5)*(1-span(f,128,140));foe(F.x,FLOOR,{skew:q=>inn?Math.sin(f*.14+q*.07+i)*3*on:0},i);
   if(on>0){const x=FX(F),y=FY(F);for(let j=0;j<26;j++){const q=j/26,a=q*11+f*.17,r=q*13*on;dot(x+Math.cos(a)*r,y+Math.sin(a)*r*.62,j%2?'#f0a0e0':'#7050c0',q>.6?2:1);}mist(x,y,11,4.5,'10,4,20',.55*on);}});
  body(seer(f<6?'idle':f<30?'snap':f<104?'curl':f<122?'snap':'idle'),SX,FLOOR);if(f>=14&&f<18||f>=112&&f<116)disc(X0,Y0,4,4,'#ffffff');
  if(f>=116&&f<136){const q=span(f,116,136);for(let i=0;i<16;i++){const x=(i*67)%VW,y=(i*41)%FLOOR+q*q*70,s=(9+i%4*4)*(1-q),a=i+q*4;for(let j=0;j<s;j++){const w=(1-j/s)*s*.7;ln(x+Math.cos(a)*j-Math.sin(a)*w,y+Math.sin(a)*j+Math.cos(a)*w,x+Math.cos(a)*j+Math.sin(a)*w,y+Math.sin(a)*j-Math.cos(a)*w,j<2?'#ffffff':['#5c2a70','#a05484','#2e1650','#58b8c8'][i%4]);}}}
  drawParts();if(f===116)flashAll(.5,'240,220,255');}};

// Seq 5. Ten fingers, and everything alive in the street is tied to one of them.
MOVES.threads={n:'Spirit Body Threads',seq:5,note:'Threads leave your fingertips and go straight through every one of them. You close your hands, and pluck.',len:124,
 step(f){FOES.forEach((F,i)=>{if(f===34+i*6){VX.shake=3;spray(9,()=>({kind:'streak',x:F.x,y:FLOOR+F.dy-F.h*.55,vx:rnd(1,5),vy:rnd(-2,2),life:13,cols:['#ffffff','#fce08c','#8a6028']}));}});if(f===74){hit(9,8);FOES.forEach(F=>spray(16,()=>({x:F.x+rnd(-.35,.35)*F.w,y:FLOOR+F.dy-rnd(F.h*.8),vx:rnd(-2.6,2.6),vy:rnd(-3,.5),life:26,cols:GOLD})));}},
 draw(f){const k=span(f,8,26)*(1-span(f,104,122)),p=f<8?'idle':f<24?'raise':f<54?'throwB':f<74?'pull':f<90?'curl':f<112?'raise':'idle',s=seer(p);shade2(.55*k,'6,5,18');shadow(SX);
  const pl=f<74?0:Math.exp(-(f-74)/11),tight=f<54?0:f<74?sm(span(f,54,66)):1,gone=span(f,100,116);
  FOES.forEach((F,i)=>{const ap=f>=34+i*6?1:0,jit=ap*(f>=54&&f<74?Math.sin(f*1.7+i)*1.3:0)+pl*Math.sin(f*1.3+i)*6;shadow(F.x);if(ap&&gone<1)edge(F.S,F.x+jit,FLOOR+F.dy,f>=74?GOLD[1]:GOLD[3],1,{keep:(a,b)=>dz(a,b,(1-gone)*(f>=74?1:.55))});foe(F.x+jit,FLOOR,{sil:f>=74&&f<78?'#fff6cc':null,skew:q=>f>=54&&f<74?-tight*q*.07:pl*Math.sin(f*.6)*q*.12},i);});
  body(s,SX,FLOOR);
  if(f>=24&&f<116)FOES.forEach((F,i)=>{const q=span(f,24+i*6,34+i*6),out=outC(span(f,34+i*6,50+i*6));for(let j=0;j<5;j++){const H_=j%2?s.near:s.far,x0=SX+H_[0]+(j-2)*.8,y0=FLOOR+H_[1]+(j-2),x1=F.x+Math.sin(j*2.1)*F.w*.16,y1=FLOOR+F.dy-F.h*(.2+j*.155),sag=(1-tight)*Math.sin(q*3.14*.5)*(j-2)*13+(1-tight)*-18,vib=pl*Math.sin(f*2.1+j*1.7)*13+(f>=54&&f<74?Math.sin(f*2.3+j)*1.2:0),cx=(x0+x1)/2,cy=(y0+y1)/2+sag+vib,on=1-gone;
    curve(x0,y0+1,cx,cy+1,x1,y1+1,'#0b0a12',1,q,on);curve(x0,y0,cx,cy,x1,y1,f>=74&&f<84?'#ffffff':j%2?GOLD[2]:GOLD[1],1,q,on);if(q<1){const u=q,X_=(1-u)**2*x0+2*u*(1-u)*cx+u*u*x1,Y=(1-u)**2*y0+2*u*(1-u)*cy+u*u*y1;dot(X_,Y,'#ffffff',3);}
    if(q>=1&&out>0){const X_=x1+(VW-x1+10)*out,Y=y1+(j-2)*22*out;ln(x1,y1,X_,Y,GOLD[3],1,on*.8);disc(x1,y1,1.6,1.6,'#fff6cc');}
    if(f>=74&&f<92){const u=span(f,74,86),X_=(1-u)**2*x0+2*u*(1-u)*cx+u*u*x1,Y=(1-u)**2*y0+2*u*(1-u)*cy+u*u*y1;if(u<1){dot(X_,Y,'#ffffff',3);}}}});
  if(f>=74&&f<92)FOES.forEach(F=>{const q=span(f,74,92);hoop(F.x,FLOOR+F.dy-F.h*.5,outC(q)*(F.w*.5+16),outC(q)*(F.h*.5+10),GOLD[1],q<.3?2:1,1-q);});for(const H_ of [s.near,s.far])if(k>.2)light(SX+H_[0],FLOOR+H_[1],12,'255,220,120',.4*k);
  drawParts();if(f===74)flashAll(.32,'255,236,180');}};
