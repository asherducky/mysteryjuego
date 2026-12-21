// The Fool pathway, reworked. See setup() in engine.js for SX, TX, HT and the rest.
const GOLD=['#fff6cc','#fce08c','#d8a848','#8a6028'],FOG=['#e4e8f0','#aab0c0','#6c7288','#3a3e52'],FIRE=['#ffffff','#fff0a0','#ffb040','#f06020','#a02818','#401420'];
const me_=(pose,x=SX,y=FLOOR,o)=>{const s=seer(pose);body(s,x,y,o);return s;},foe=(x=TX,y=FLOOR,o={},i=0)=>{const F=FOES[i],g=LIVE&&F.u.gone||0;body(F.S,x,y+F.dy,g?{...o,keep:(a,b)=>dz(a,b,1-g)}:o);},Q_=()=>HT/60,K_=()=>WT/22;

// Seq 9. He taps his brow; colour drains out of the world, and only the target's spirit still has any.
MOVES.vision={n:'Spirit Vision',seq:9,note:'You tap your brow twice. Colour drains from the world, and the target\'s aura shows through its body.',len:140,
 step(f){if(f===16||f===28){const h=seer('brow').far;spray(6,i=>({x:SX+h[0],y:FLOOR+h[1],vx:Math.cos(i)*1.6,vy:Math.sin(i)*1.6,life:14,cols:GOLD}));}
  if(f>50&&f<115&&f%2===0)spark({x:TX+rnd(-.5,.5)*WT,y:FLOOR-rnd(.08,.85)*HT,vy:-.6,sway:rnd(6),life:30,cols:[['#ff7080','#902040'],['#ffc050','#a05020'],['#70b0ff','#3050a0'],['#c080ff','#5030a0']][Math.floor(rnd(4))]});},
 draw(f){const s=seer(f<8||f>126?'idle':'brow'),hx=SX+seer('brow').head[0],hy=FLOOR+seer('brow').head[1],r=f<30?0:f<118?outC(span(f,30,62))*330:330*(1-inC(span(f,118,134)));shadow(SX);shadow(TX);foe();
  body(s,SX,FLOOR);
  if(r>0){V.save();V.beginPath();V.arc(hx,hy,r,0,7);V.clip();V.globalCompositeOperation='saturation';V.fillStyle='#777';V.fillRect(0,0,VW,VH);V.globalCompositeOperation='multiply';V.fillStyle='#8a92ae';V.fillRect(0,0,VW,VH);V.restore();
   for(let i=0;i<3;i++)hoop(hx,hy,Math.max(1,r-i*4),Math.max(1,r-i*4),FOG[i],1,1-i*.3);
   for(let i=0;i<26;i++){const x=(i*61+f*(.3+i%4*.12))%(VW+60)-30,y=112+(i*29)%70;if(Math.hypot(x-hx,y-hy)<r)mist(x,y,30+i%5*8,3+i%4,'190,198,220',.07);}}
  const a=span(f,48,66)*(1-span(f,114,126));if(a>0){const pul=Math.sin(f*.16);
   [['#5a38b0',5],['#3a70d8',4],['#e0a040',3],['#e04860',2]].forEach(([c,w],i)=>edge(FOES[0].S,TX,FLOOR+FOES[0].dy,c,Math.max(1,Math.round((w*1.4+(i<2?pul:0))*a))));
   foe(TX,FLOOR,{sil:'#0e0c1a'});const o=(x,y,c)=>{disc(TX+x,FLOOR+y*Q_(),3+pul*.6,3+pul*.6,c[1]);disc(TX+x,FLOOR+y*Q_(),1.5,1.5,c[0]);};o(0,-49,['#ffffff','#9060ff']);o(0,-34,['#fff0c0','#ff5060']);o(0,-24,['#fff0c0','#f0a030']);
   curve(TX,FLOOR-47*Q_(),TX+3,FLOOR-40*Q_(),TX,FLOOR-34*Q_(),'#7050c0',1,1,.8);ln(TX,FLOOR-32*Q_(),TX,FLOOR-25*Q_(),'#c06040',1,.8);
   const q=outC(span(f,56,74)),R_=lp(74,Math.min(70,Math.max(HT,WT)/2+3),q);for(let i=0;i<4;i++){const an=i*1.571+.785+(1-q)*2,c=Math.cos(an)*R_,d=Math.sin(an)*R_;hoop(TX,FLOOR-HT/2,R_,R_,GOLD[1],1,a,an-.3,an+.3);ln(TX+c,FLOOR-HT/2+d,TX+c*1.14,FLOOR-HT/2+d*1.14,GOLD[0],1,a);}}
  drawParts();for(const t of [16,28])if(f>=t&&f<t+10)hoop(hx,hy-3,2+(f-t)*1.6,2+(f-t)*1.6,GOLD[1],1,1-(f-t)/10);}};

// Seq 8. Three slips of paper, each harder than the last.
const slip=(x,y,a,glow)=>{const c=Math.cos(a),s=Math.sin(a);for(let i=-5;i<=5;i++)for(let j=-1;j<=1;j++)dot(x+c*i-s*j,y+s*i+c*j,j===-1?'#ffffff':j?'#a8a498':'#ece6d4');if(glow)ln(x-c*5,y-s*5,x+c*5,y+s*5,'#ffffff');};
MOVES.cards={n:'Paper Daggers',seq:8,note:'Paper fans out over your hand and snaps rigid. Two quick throws, then a heavy third that cuts straight through.',len:118,T:[[30,37,-9],[44,51,7],[66,72,0]],
 step(f){this.T.forEach(([a,b,dy],i)=>{const y=FLOOR-MID+dy*Q_();if(f===b){hit(i===2?9:3,i===2?6:2.5);spray(i===2?30:9,()=>({kind:'scrap',x:TX,y,vx:rnd(-1,i===2?5:3),vy:rnd(-3,1),g:.06,drag:.95,sway:rnd(6),life:rnd(30,54),floor:1,cols:['#ffffff','#e8e0cc','#b0a890']}));spray(i===2?16:6,()=>({kind:'streak',x:TX,y,vx:rnd(1,6),vy:rnd(-2.5,2.5),life:12,cols:['#ffffff','#fce08c','#a03038']}));}});},
 draw(f){const T=this.T,p=f<6?'idle':f<24?'fan':f<30?'wind':f<40?'throwA':f<44?'wind':f<54?'throwB':f<66?'wind':f<84?'throwB':'idle',s=seer(p),kb=T.reduce((v,[,b],i)=>v+(f>=b?Math.max(0,1-(f-b)/16)*(i===2?13:4):0),0),w=T.some(([,b],i)=>f>=b&&f<b+(i===2?5:3));
  shadow(SX);shadow(TX+kb);if(f>54&&f<72)shade2(.35*span(f,54,62));foe(TX+kb,FLOOR,{sil:w?'#fff6e8':null,skew:h=>kb*h*.012});body(s,SX,FLOOR);
  if(f>=6&&f<30){const h=seer('fan').far,k=back(span(f,6,18));for(let i=0;i<5;i++){const a=-1.57+(i-2)*.36*k;slip(SX+h[0]+Math.cos(a)*11,FLOOR+h[1]+Math.sin(a)*11,a,f>=18+i&&f<21+i);}}
  if(f>=54&&f<66){const h=s.near;for(let i=0;i<3;i++){const a=i*2.094+f*.5,r=lp(12,1,span(f,54,64));slip(SX+h[0]+Math.cos(a)*r,FLOOR+h[1]+Math.sin(a)*r,a);}light(SX+h[0],FLOOR+h[1],14,'255,220,130',.4);}
  T.forEach(([a,b,dy],i)=>{const y1=FLOOR-MID+dy*Q_(),h=seer(i?'throwB':'throwA')[i?'near':'far'],x0=SX+h[0],y0=FLOOR+h[1];
   if(f>=a&&f<=b+(i===2?6:0)){const k=(f-a)/(b-a),x=lp(x0,TX,k),y=lp(y0,y1,Math.min(1,k));for(let d=0;d<(i===2?70:34);d++)if(x-d>x0){dot(x-d,y,d<12?'#ffffff':d<26?'#fce08c':'#8a7a68',i===2&&d<30?2:1);if(i===2&&d%3===0)dot(x-d,y+(d%2?3:-3),'#d8a848');}slip(x,y,i===2?0:k*9,1);}
   if(f>=b&&f<b+12){const q=(f-b)/12;if(i<2)crescent(TX-4,y1,17,i?2.4:-2.6,i?.4:-.5,4*(1-q),['#ffffff','#fce08c'],1-q*q);else{const L=lp(20,74,outC(q)),th=Math.round(5*(1-q));for(let d=-th;d<=th;d++)ln(TX-L*(1-Math.abs(d)/(th+1)),y1+d,TX+L*(1-Math.abs(d)/(th+1)),y1+d,Math.abs(d)<2?'#ffffff':'#fce08c');}}
   if(f>=b+2&&f<b+40)LIVE||num3(TX+(i-1)*17,FLOOR-60-(i%2)*8,['4','5','11'][i],i===2?'#fce08c':'#ffffff',f-b);});
  drawParts();}};

// Seq 7. The room's air folds into one fingertip.
MOVES.airbullet={n:'Air Bullet',seq:7,note:'You make a gun of your hand. Air is dragged in from the whole street, goes silent, then punches a hole through the target.',len:118,
 step(f){const h=seer('aim').far,x=SX+h[0]+5,y=FLOOR+h[1];if(f>10&&f<40)spray(3,()=>{const a=rnd(6.28),r=rnd(36,85);return {kind:'streak',x:x+Math.cos(a)*r,y:y+Math.sin(a)*r*.7,vx:-Math.cos(a)*r/11,vy:-Math.sin(a)*r*.7/11,drag:1,life:11,len:1.6,cols:[FOG[2],FOG[1],FOG[0],'#ffffff']};});
  if(f===50){VX.shake=4;spray(14,()=>({kind:'smoke',x,y:FLOOR,vx:rnd(-4,1),vy:rnd(-.5,0),size:5,life:28,back:1,cols:['#b0b4be','#70747e']}));}
  if(f===54){hit(11,9);const y2=FLOOR-Math.min(HT*.62,-h[1]);spray(34,()=>({kind:'streak',x:TX+6,y:y2,vx:rnd(3,10),vy:rnd(-2.6,2.6),drag:.92,life:rnd(12,24),cols:['#ffffff','#dfe8f4','#8c98b0']}));spray(16,()=>({x:TX,y:FLOOR,vx:rnd(-3,5),vy:rnd(-4,-1),g:.2,floor:1,life:36,cols:['#8a8c96','#4a4c56']}));spray(10,()=>({kind:'smoke',x:TX+rnd(0,30),y:FLOOR,vx:rnd(1,4),size:6,life:34,cols:['#c0c4cc','#70747e']}));}},
 draw(f){const p=f<6?'idle':f<50?'aim':f<66?'recoil':f<84?'aim':'idle',s=seer(p),h=seer('aim').far,x=SX+h[0]+5,y=FLOOR+h[1],y2=FLOOR-Math.min(HT*.62,-h[1]),yy=X_=>lp(y,y2,cl((X_-x)/(TX-x))),kb=f>=54?26*outC(span(f,54,66))*(1-sm(span(f,82,106))):0;
  shadow(SX);shadow(TX+kb);drawParts(1);foe(TX+kb,FLOOR,{sil:f>=54&&f<57?'#ffffff':null,skew:q=>f<54?0:-Math.sin(span(f,54,80)*3.14)*q*.22});body(s,SX,FLOOR);
  const c=span(f,10,40);if(f>=10&&f<50){if(f<42)for(let i=0;i<4;i++){const q=(f*.045+i/4)%1;hoop(x,y,lp(38,2,q),lp(28,2,q),FOG[q>.6?0:2],1,q*.8);}
   warp(x-44,y-32,88,64,(i,j)=>{const a=i-44,b=j-32,d=Math.hypot(a,b*1.3);return d<42?a*(1-d/42)*c*.55:0;});const R_=f<42?1+c*3:lp(4,1,span(f,42,48));disc(x,y,R_+1,R_+1,'#8c98b0');disc(x,y,R_,R_,'#ffffff');if(f>=42)shade2(.3*span(f,42,46));}
  if(f>=50&&f<62){const k=span(f,50,54),X1=lp(x,TX+6,k),d=1-span(f,54,62);warp(x,y-9,Math.max(3,X1-x+(f>=54?50:0)),18,(i,j)=>Math.sin(i*.35+f)*4*d*(1-Math.abs(j-9)/9));
   for(let i=0;i<6;i++){const X_=x+i*(TX-x)/6+4;if(X_<X1+4){const R_=(4+i*1.4)*(1+span(f,50+i*.6,62)*1.5);hoop(X_,yy(X_),R_*.34,R_,i%2?'#ffffff':'#c4d0e0',1,d);}}ln(x,y,X1,yy(X1),'#ffffff',f<56?2:1,d);ln(x,y-3,X1,yy(X1)-2,'#a8b4c8',1,d*.6);ln(x,y+4,X1,yy(X1)+3,'#a8b4c8',1,d*.6);
   if(f<54){disc(X1,yy(X1),6,4,'#ffffff');}}
  if(f>=54&&f<76){const k=span(f,54,76),e=outC(k);hoop(TX,y2,e*20,e*46,'#ffffff',k<.4?2:1,1-k);hoop(TX+e*30,y2,e*14,e*34,'#c4d0e0',1,1-k);hoop(TX,FLOOR,e*70,e*9,'#c4c8d2',1,1-k);warp(TX-e*60,y2-46,e*120,80,(i,j,w)=>{const d=Math.hypot(i-w/2,j-46);return Math.abs(d-e*52)<7?5*(1-k):0;});}
  drawParts();if(f===54)flashAll(.45,'225,235,250');if(f>=56&&f<98)!LIVE&&num3(TX+kb,FLOOR-62,'27','#ffffff',f-56);}};

// Seq 7. Into one flame, out of another.
function flames(x,y,w,h,f,k=1){for(let i=-w;i<=w;i++){const e=1-(i/w)**2,n=Math.sin(i*.55+f*.42)*.16+Math.sin(i*1.3-f*.61)*.13+Math.sin(i*.21+f*.2)*.1,H_=h*k*(.35+.65*e)*(1+n);for(let j=0;j<H_;j++){const q=j/H_,v=q*.75+Math.abs(i/w)*.6+Math.sin(j*.33+f*.5+i*.3)*.07;if(q>.78&&!dz(x+i|0,y-j|0,(1-q)*4))continue;V.fillStyle=FIRE[Math.min(5,Math.floor(v*5.2))];V.fillRect(Math.round(x+i),Math.round(y-j),1,1);}}}
const BX_=()=>Math.min(VW-20,TX+Math.round(WT*.36)+30);
MOVES.flamejump={n:'Flaming Jump',seq:7,note:'A snap of the fingers and you burn away. A line of fire runs along the street, and you step out of the flame behind them.',len:150,
 step(f){const h=seer('snap').far;if(f===12)spray(12,()=>({x:SX+h[0],y:FLOOR+h[1],vx:rnd(-2,2),vy:rnd(-2.5,.5),g:.08,life:18,cols:FIRE}));if(f===16)VX.shake=3;
  if(f>16&&f<44||f>112&&f<136)spray(2,()=>({x:SX+rnd(-13,13),y:FLOOR-rnd(45),vy:rnd(-2.4,-.8),sway:rnd(6),life:26,cols:FIRE}));
  if(f>=38&&f<56){const x=lp(SX,BX_(),inC(span(f,38,56))*.4+span(f,38,56)*.6);spray(4,()=>({x:x+rnd(-4,4),y:FLOOR+rnd(-2,3),vx:-1,vy:rnd(-1.8,-.3),life:rnd(16,38),cols:FIRE}));}
  if(f===56)VX.shake=6;if(f>=56&&f<84)spray(2,()=>({x:BX_()+rnd(-14,14),y:FLOOR-rnd(60),vy:rnd(-2.6,-1),sway:rnd(6),life:28,cols:FIRE}));
  if(f===76){hit(10,8);spray(40,()=>({x:TX+3,y:FLOOR-MID,vx:rnd(-6,1.5),vy:rnd(-4,2),g:.09,floor:1,size:3,life:rnd(18,42),cols:FIRE}));}
  if(f>76&&f<136&&f%2===0)spark({x:TX+rnd(-.4,.4)*WT,y:FLOOR-rnd(.08,.8)*HT,vy:-1.2,sway:rnd(6),life:22,cols:FIRE});},
 draw(f){const BX=BX_(),dim=.5*span(f,14,26)*(1-span(f,112,134));shade2(dim);const kb=f>=76?-20*outC(span(f,76,86))*(1-sm(span(f,108,128))):0;shadow(TX+kb);
  const gone=span(f,20,38),here=1-span(f,118,134),keep=k=>(i,j,h)=>dz(i,j,(j/h-k*1.35+.35)*4);
  if(f<38){shadow(SX);body(seer(f<5?'idle':'snap'),SX,FLOOR,gone>0?{keep:keep(gone)}:{});}
  if(f>=12&&f<16){const h=seer('snap').far;light(SX+h[0],FLOOR+h[1],26,'255,170,70',.7);disc(SX+h[0],FLOOR+h[1],3,3,'#fff');}
  if(f>=16&&f<46){const k=Math.sin(span(f,16,46)*3.14);light(SX,FLOOR-30,66*k,'255,120,40',.4);flames(SX,FLOOR+2,17,86,f,k**.6);}
  if(f>=38&&f<60){const q=span(f,38,56),x=lp(SX,BX,inC(q)*.4+q*.6);for(let i=0;i<60;i+=2)if(x-i>SX)flames(x-i,FLOOR+3,3,(16-i*.24)*(1-span(f,56,60)),f+i);light(x,FLOOR,30,'255,130,50',.5);}
  const inn=f>=60&&f<112;if(f>=56&&f<84){const k=Math.sin(span(f,56,84)*3.14)**.6;light(BX,FLOOR-34,84*k,'255,120,40',.45);flames(BX,FLOOR+2,19,102,f,k);}
  if(inn){const pose=f<74?'wind':f<92?'kick':'idle',x=BX-14*span(f,70,76)*(1-span(f,90,98));shadow(x);body(seer(pose),x,FLOOR,{flip:1,sil:f<68?(f<62?'#fff0a0':'#401420'):null,keep:f>100?keep(span(f,100,112)):null});if(f>=98)flames(BX,FLOOR+2,17,84,f,Math.sin(span(f,98,118)*3.14));}
  foe(TX+kb,FLOOR,{sil:f>=76&&f<80?'#fff6cc':null,skew:h=>f>=76?-Math.sin(span(f,76,104)*3.14)*h*.25:0});if(f>=80&&f<138){const k=1-span(f,122,138);for(const [a,b,c] of [[-8,8,24],[6,20,20],[-2,36,22]])flames(TX+kb+a*K_(),FLOOR-b*Q_(),5,c,f+a*7,k);light(TX+kb,FLOOR-26,34,'255,120,40',.25*k);}
  if(f>=76&&f<92){const q=span(f,76,92);crescent(BX-24,FLOOR-34,40,-.7,-3.5,13*(1-q),['#ffffff','#fff0a0','#ffb040','#f06020'],1-q*q);}
  if(f>=112){const k=Math.sin(span(f,112,140)*3.14)**.7;body(seer(f<132?'snap':'idle'),SX,FLOOR,{keep:(i,j,h)=>dz(i,j,(span(f,118,134)*1.35-j/h)*4)});if(f>124)shadow(SX);flames(SX,FLOOR+2,16,80,f,k);light(SX,FLOOR-30,60*k,'255,120,40',.35);}
  drawParts();if(f===76)flashAll(.4,'255,190,90');if(f>=78&&f<116)!LIVE&&num3(TX+kb,FLOOR-62,'19','#ffb040',f-78);}};

// Seq 6. Porcelain faces, each one somebody the target trusts.
const FACE=(x,y,mood,s=1,k=1)=>{const g=['..wwwww..','.wwwwwww.','wwwwwwwww','wwwwwwwws','wwwwwwwws','wwwwwwwws','.wwwwwss.','.wwwwwss.','..wwwss..','...sss...'],e=[[[1,3],[2,3],[3,3],[5,3],[6,3],[7,3],[2,6],[3,7],[4,7],[5,7],[6,6]],[[1,2],[2,3],[3,4],[5,4],[6,3],[7,2],[3,7],[4,6],[5,7]],[[2,3],[2,4],[3,3],[3,4],[5,3],[5,4],[6,3],[6,4],[4,6],[4,7],[4,8]],[[2,3],[3,3],[5,3],[6,3],[2,5],[6,5],[3,7],[4,7],[5,7]]][mood%4];
 g.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.'||k<1&&!dz(i+x|0,j+y|0,k))return;V.fillStyle=e.some(q=>q[0]===i&&q[1]===j)?'#0b0a12':c==='w'?'#f0ece4':'#a8a4b0';V.fillRect(Math.round(x+(i-4.5)*s),Math.round(y+(j-5)*s),Math.ceil(s),Math.ceil(s));}));};
// where a mask settles: on the head, which for beasts is at the front
const FY=F=>F.face?FLOOR+F.dy-F.face:F.w>F.h*1.15?FLOOR+F.dy-F.h*.66:FLOOR+F.dy-F.h*.82,FX=F=>!F.face&&F.w>F.h*1.15?F.x-F.w*.32:F.x;
MOVES.thousandfaces={n:'Thousand Faces',seq:6,note:'You wipe your own face away. A ring of masks turns around you, then each one finds a foe, and they stop recognising each other.',len:190,
 step(f){if((f===74||f===80||f===86)&&FOES[(f-74)/6]){VX.shake=2.5;const F=FOES[(f-74)/6],x=F.x;spray(14,()=>({x,y:FY(F),vx:rnd(-2.4,2.4),vy:rnd(-2.4,2.4),life:20,cols:['#ffffff','#c8b8e8','#6a4a9a']}));}if(!LIVE&&(f===130||f===146)){hit(5,5);const x=f===130?245:291;spray(18,()=>({kind:'streak',x,y:FLOOR-34,vx:rnd(-4,4),vy:rnd(-3,2),life:16,cols:['#ffffff','#ff8080','#902040']}));}
  if(f>20&&f<110&&f%3===0)spark({kind:'smoke',back:1,x:SX+rnd(-34,34),y:FLOOR+2,vy:-.35,size:6,life:50,cols:['#7a6a98','#4a3e68']});},
 draw(f){const EN=LIVE?52:0,dim=.42*span(f,8,28)*(1-span(f,162-EN,184-EN));shade2(dim,'12,8,26');shadow(SX);FOES.forEach(F=>shadow(F.x));drawParts(1);
  const p=f<8?'idle':f<30?'veil':f<62?'raise':f<78?'throwB':f<160-EN?'curl':'idle',s=seer(p),n=9,fly=i=>span(f,58+i*6,74+i*6);
  const mk=front=>{for(let i=0;i<n;i++){const ap=back(span(f,18+i*3,32+i*3));if(ap<=0)continue;const a=i/n*6.283+f*.06,z=Math.sin(a);if((z>0)!==front)continue;const k=FOES[i]?0:span(f,66+i*2,84+i*2);if(FOES[i]&&fly(i)>0||k>=1)continue;const x=SX+Math.cos(a)*42*ap,y=FLOOR-46+z*11-ap*6+Math.sin(f*.1+i)*2-k*30;FACE(x,y,Math.floor(f/11)+i,z>.3?1.5:1,1-k);}};
  mk(false);body(s,SX,FLOOR);if(f>=20&&f<160-EN){const h=s.head,w=span(f,20,30)*(1-span(f,150-EN,160-EN));disc(SX+h[0],FLOOR+h[1],5.5*w,5.5*w,'#efe6da');}mk(true);
  const conf=span(f,90,100)*(1-span(f,156-EN,168-EN));FOES.forEach((F,i)=>{const x=F.x,fy=FY(F),hitR=LIVE?0:i===1&&f>=130&&f<134||i===2&&f>=146&&f<150,L=(a,b)=>Math.sin(span(f,a,b)*3.14),ox=LIVE?0:i===0?L(122,140)*22:i===1?L(138,156)*22+(f>=130?5*(1-span(f,130,144)):0):f>=146?6*(1-span(f,146,160)):0;
   const gl=conf>0&&(Math.floor(f/4)+i*4)%12<2;if(gl){body(seer('idle'),x+ox,FLOOR,{flip:LIVE||i>0,skew:h=>h%5===0?4:0});}else foe(x+ox,FLOOR,{sil:hitR?'#fff6e8':null,flip:!LIVE&&conf>0&&(i===0||i===1&&f>136)},i);
   if(conf>0){for(let j=0;j<3;j++){const a=f*.09+j*2.09+i;dot(x+ox+Math.cos(a)*13,fy-5+Math.sin(a)*4,'#c8b8e8',2);}}
   const q=fly(i);if(q>0&&f<168-EN){const a=i/n*6.283+f*.06,x0=SX+Math.cos(a)*42,y0=FLOOR-52,X_=lp(x0,FX(F)+ox,sm(q)),Y=lp(y0,fy,sm(q))-Math.sin(q*3.14)*34;if(q<1)for(let d=1;d<5;d++){const u=Math.max(0,q-d*.05);FACE(lp(x0,x,sm(u)),lp(y0,fy,sm(u))-Math.sin(u*3.14)*34,i,1,.45-d*.09);}if(!gl)FACE(X_,Y,q<1?i:Math.floor(f/16)+i+1,1+(1-Math.abs(q-.5)*2)*.8,1-span(f,154-EN,168-EN));}});
  for(const [t,x,d] of [[130,247,1],[146,293,1]])if(!LIVE&&f>=t&&f<t+12){const q=(f-t)/12;crescent(x,FLOOR-34,24,-1.3,1.2,8*(1-q),['#ffffff','#ff9090','#a03050'],1-q*q);}
  drawParts();if(!LIVE&&f>=132&&f<166)num3(268,FLOOR-64,'14','#ff9090',f-132);if(!LIVE&&f>=148&&f<182)num3(314,FLOOR-64,'14','#ff9090',f-148);}};

// Seq 5. The threads were always there. He just takes hold of them.
const HAND=(x,y,curl,m)=>{const P=(a,b)=>[x+a*m,y+b],c='#a4aabc',d='#5a6078',e='#dce0ea',k='#14141f';
 V.fillStyle='#1c1e2e';V.fillRect(Math.round(x-12),Math.round(y-46),24,24);V.fillStyle='#d8d8e0';V.fillRect(Math.round(x-13),Math.round(y-25),26,4);
 disc(...P(0,-12),20,12,k);disc(...P(0,-12),19,11,d);disc(...P(-1,-13),17,9,c);
 const seg=(ax,ay,bx,by,r)=>{for(const [w,col] of [[r+1,k],[r,c]]){const n=Math.ceil(Math.hypot(bx-ax,by-ay));for(let i=0;i<=n;i++)disc(ax+(bx-ax)*i/n,ay+(by-ay)*i/n,w,w,col);}ln(ax-1,ay,bx-1,by,e);};
 seg(...P(17,-12),...P(23,-1+curl[1]*3),2);
 return [-16,-6,4,13].map((q,i)=>{const L=20-Math.abs(i-1.5)*3-curl[i]*8,[a,b]=P(q,-4),[u,v]=P(q*1.22+1,-4+L*.55),[s_,t_]=P(q*1.15-1,-4+L);seg(a,b,u,v,2.4);seg(u,v,s_,t_,1.8);return [s_,t_+2];});};
// the fog overhead, repainted every 4th frame
let FB=null;function fogBank(f,fog){const id=(f>>2)+','+fog.toFixed(2);if(!FB){FB=document.createElement('canvas');FB.width=VW;FB.height=50;}
 if(FB.id!==id){FB.id=id;const q=FB.getContext('2d'),d=q.createImageData(VW,50),a=new Uint32Array(d.data.buffer),g=f>>2<<2;for(let j=0;j<50;j++)for(let i=0;i<VW;i++)if(dz(i,j,fog*(1-j/50)*.85+Math.sin(i*.05+g*.03+j*.1)*.13*fog))a[j*VW+i]=j%3?0xff78625c:0xff927c76;q.putImageData(d,0,0);}V.drawImage(FB,0,0);}
MOVES.marionette={n:'Marionette',seq:5,note:'Black threads rise out of the target\'s body into the fog, and something up there takes hold. It hangs, jerks to your fingers, and lands facing its own side.',len:230,
 step(f){if(f===84){hit(8,7);spray(24,()=>({x:TX+rnd(-.4,.4)*WT,y:FLOOR-rnd(HT*.8),vx:rnd(-2,2),vy:rnd(-3,0),life:28,cols:GOLD}));}if([106,120,134].includes(f)){VX.shake=3;spray(8,()=>({x:TX,y:FLOOR-HT*.8,vx:rnd(-2,2),vy:rnd(-2,1),life:16,cols:GOLD}));}
  if(f===170){hit(6,8);spray(22,()=>({kind:'smoke',x:TX+rnd(-8,8),y:FLOOR+1,vx:rnd(-4,4),vy:rnd(-.5,0),size:5,life:34,cols:['#b0b4c4','#606478']}));}if(f>14&&f<180&&f%2===0)spark({kind:'smoke',back:1,x:rnd(150,350),y:rnd(4,24),vx:rnd(-.3,.3),vy:.1,size:9,life:60,cols:['#8a90a4','#565c74']});},
 draw(f){const fog=span(f,10,46)*(1-span(f,186,216));shade2(.42*fog,'8,8,20');fogBank(f,fog);drawParts(1);
  const LF=cl(100-HT,8,30),up=f<84?0:f<170?lp(0,LF,outC(span(f,84,96)))+Math.sin(f*.13)*1.5:LF*(1-inC(span(f,164,170))),lift=f>=170?0:up,J=f<100?0:f<114?1:f<128?-1:f<142?1:0,jk=J*Math.max(0,1-((f-100)%14)/14*.4),turned=LIVE?f>=171&&WON():f>=142,x=TX+(f>=96&&f<164?Math.sin(f*.09)*3+jk*6:0),y=FLOOR-lift;
  shadow(SX);shadow(TX,15-lift*.25);const p=f<10?'idle':f<76?'raise':f<92?'pull':f<164?(J?(J>0?'curl':'raise'):'curl'):f<204?'bow':'idle',s=seer(p);
  const hy=lp(-40,cl(FLOOR-HT-LF-28,16,36),back(span(f,40,66)))+(f>=84&&f<90?-4:0)+(f>188?-70*inC(span(f,188,206)):0),cu=[0,1,2,3].map(i=>f<84?0:cl(.5+Math.sin(f*.3+i*1.7)*.5));
  const tips=f>=40&&f<206?[...HAND(TX-32*cl(K_()*.6,1,1.25),hy,cu,1),...HAND(TX+34*cl(K_()*.6,1,1.25),hy,cu.slice().reverse(),-1)]:[];
  const pts=[[-9,-22],[-6,-38],[-3,-56],[-4,-4],[3,-56],[4,-4],[6,-38],[9,-22]].map(([a,b])=>[a*K_()*.9,b*Q_()]),gr=outC(span(f,16,50)),own=turned&&f<222;
  const lean=h=>(f>=88&&f<164?jk*h*.16+Math.sin(f*.09)*h*.03:f>=170&&f<184?Math.sin(span(f,170,184)*3.14)*h*.1:0);if(own)edge(FOES[0].S,x,y+FOES[0].dy,GOLD[2],1,{flip:1,skew:lean});
  foe(x,y,{flip:turned,sil:f>=84&&f<88?'#fff6cc':null,skew:lean});
  if(!LIVE&&own&&f>148){dot(x-1,y-47,'#ffffff',2);dot(x+4,y-47,'#ffffff',2);dot(x-1,y-47,'#fce08c');dot(x+4,y-47,'#fce08c');}
  if(f>=16&&f<196)pts.forEach(([a,b],i)=>{const t=tips[i],X0=x+a+(f>=88?jk*-b*.16:0),Y0=y+b,cut=f>184?1-span(f,184,196):1;if(!t||f<66){const Y1=lp(Y0,18,gr),X1=X0+Math.sin(f*.06+i)*9*gr;curve(X0,Y0,X0+Math.sin(f*.08+i*2)*12,(Y0+Y1)/2,X1,Y1,'#0b0a12');curve(X0+1,Y0,X0+1+Math.sin(f*.08+i*2)*12,(Y0+Y1)/2,X1+1,Y1,'#7c84a0',1,1,.5);}
   else{const tight=span(f,66,84),sl=(1-tight)*14+(f>=84?Math.sin(f*1.9+i)*Math.max(0,1-(f-84)/12)*3:0),mx=(X0+t[0])/2+Math.sin(i*2+f*.1)*sl;curve(X0,Y0,mx,(Y0+t[1])/2,t[0],t[1],'#0b0a12',1,1,cut);curve(X0+1,Y0,mx+1,(Y0+t[1])/2,t[0]+1,t[1],f>=84?GOLD[2]:'#7c84a0',1,1,cut*(f>=84?.75:.5));const g_=((f*.045+i*.37)%1);if(f>=84&&f<184)dot(lp(t[0],X0,g_),lp(t[1],Y0,g_),'#fff6cc',2);}});
  body(s,SX,FLOOR);if(f>=62&&f<190)for(const h of [s.near,s.far])for(let i=0;i<3;i++){const X1=SX+h[0]+(i-1)*7+Math.sin(f*.07+i)*2;curve(SX+h[0]+i-1,FLOOR+h[1],X1,FLOOR+h[1]-22,X1+4,16,'#d8a848',1,span(f,62,78),.55*(1-span(f,180,190)));dot(SX+h[0]+i*2-2,FLOOR+h[1]-2,'#fff6cc');}
  drawParts();if(f===84)flashAll(.3,'255,236,180');bars(fog);if(!LIVE&&f>=172&&f<214){V.font='italic 11px Georgia,serif';V.textAlign='center';V.fillStyle='#0b0a12';V.fillText('Yours for 3 rounds',TX+1,FLOOR-69);V.fillStyle='#fce08c';V.fillText('Yours for 3 rounds',TX,FLOOR-70);}}};
