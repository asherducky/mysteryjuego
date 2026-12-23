// The Demon of Hanth's attacks. The caster stands on the right and faces left; the party are the FOES.
// draw(f) paints behind him, front(f) in front of him, demon(f) says where his own picture goes. He is never redrawn.
const HF=['#ffffff','#ffd8c0','#ff5a58','#c01c3c','#5c0c28','#1c0612'],SF=['#ffffff','#d4fff8','#70e4ff','#2c84f0','#2c34a0','#140c40'],CRN=['#ffffff','#fff0c8','#e0b078','#a07048','#4a2c28'],CLK=['#8c6cc0','#5a3c88','#38245c','#1c1234','#0c0818'];
// tongues of fire in any colours
function flameC(x,y,w,h,f,C,k=1){for(let i=-w;i<=w;i++){const e=1-(i/w)**2,n=Math.sin(i*.55+f*.42)*.16+Math.sin(i*1.3-f*.61)*.13+Math.sin(i*.21+f*.2)*.1,H_=h*k*(.35+.65*e)*(1+n);for(let j=0;j<H_;j++){const q=j/H_,v=q*.75+Math.abs(i/w)*.6+Math.sin(j*.33+f*.5+i*.3)*.07;if(q>.78&&!dz(Math.round(x+i),Math.round(y-j),(1-q)*4))continue;V.fillStyle=C[Math.min(5,Math.floor(v*5.2))];V.fillRect(Math.round(x+i),Math.round(y-j),1,1);}}}
// a strip of his cloak: thick in the middle, a lit edge along the top
function strip(x0,y0,cx,cy,x1,y1,w,to=1,from=0,trim=CRN[2]){const L=Math.hypot(cx-x0,cy-y0)+Math.hypot(x1-cx,y1-cy),n=Math.max(30,Math.round(L*1.1)),sd=Math.round(y1*3+x1),R_=w*1.25;
 for(let i=Math.ceil(n*from);i<=n*to;i++){const q=i/n,u=1-q,px=u*u*x0+2*q*u*cx+q*q*x1,py=u*u*y0+2*q*u*cy+q*q*y1;let dx=2*u*(cx-x0)+2*q*(x1-cx),dy=2*u*(cy-y0)+2*q*(y1-cy);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
  const wv=Math.sin(q*9-VX.f*.22+sd)*R_*.22*q,W_=R_*(.42+.85*Math.sin(Math.min(1,q*.92+.08)*3.14))*(q>.86?(1-q)/.14*.8+.2:1),tat=q>.25&&((i+sd)%11<3)?h01(i,sd)*W_*.7:h01(i>>1,sd)*W_*.22;   // folds, and a hem in rags
  for(let v=-W_;v<=W_-tat;v+=.8){const a=v/W_,fold=Math.sin(a*5.5+q*6+Math.sin(q*13+sd)*1.2),X_=px-dy*(v+wv),Y=py+dx*(v+wv);V.fillStyle=a<-.86?trim:a>.8?HF[4]:fold>.93?CLK[0]:fold>.55?CLK[1]:fold>-.1?CLK[2]:CLK[3];V.fillRect(Math.round(X_),Math.round(Y),1.5,1.5);}
  if(i%2)dot(px-dy*(-W_-1.2+wv),py+dx*(-W_-1.2+wv),CLK[4]);if(i%17===0&&q>.3){const e=W_-tat+1;for(let k=0;k<4;k++)dot(px-dy*(e+wv+k)-dx*k,py+dx*(e+wv+k)-dy*k,CLK[2]);}}}
// the floating eye-diamonds of his second form
function gem(x,y,r,c=CRN,core='#ff3060',sp=1.9){for(let j=-r;j<=r;j++){const w=(r-Math.abs(j))*.72;V.fillStyle=c[4];V.fillRect(Math.round(x-w-1),Math.round(y+j),Math.round(w*2+2),1);}for(let j=-r;j<=r;j++){const w=(r-Math.abs(j))*.72;V.fillStyle=c[Math.abs(j)<r*.4?1:2];V.fillRect(Math.round(x-w),Math.round(y+j),2,1);V.fillRect(Math.round(x+w-1),Math.round(y+j),2,1);}disc(x,y,r*.3,r*.45,core);dot(x,y,'#ffffff');ln(x,y-r*sp,x,y-r,c[1]);ln(x,y+r,x,y+r*sp,c[1]);}
const hand_=()=>[SX-23,FLOOR-52],crown_=()=>[SX-58,FLOOR-82],avg=()=>FOES.reduce((a,F)=>a+F.x,0)/Math.max(1,FOES.length);
const party=(fn)=>FOES.forEach((F,i)=>{const o=fn?fn(F,i)||{}:{};shadow(F.x+(o.dx||0));foe(F.x+(o.dx||0),FLOOR-(o.up||0),o,i);});

// The burning palm: he is simply in front of you.
MOVES.hn_palm={n:'Burning Palm',len:84,demon(f){const D=SX-TX-34,k=f<14?0:f<24?inC(span(f,14,24)):f<50?1:1-sm(span(f,50,76));return {dx:-D*k+(f<14?6*sm(span(f,0,12)):0),ghost:f>=14&&f<30?D:0,white:0};},
 step(f){if(f===26){hit(9,10);spray(50,()=>({kind:'streak',x:TX+4,y:FLOOR-MID,vx:rnd(-9,2),vy:rnd(-4,4),drag:.92,life:rnd(12,30),cols:HF}));}if(f>14&&f<26)spray(3,()=>({x:lp(SX,TX+30,span(f,14,24))+rnd(-8,8),y:FLOOR-rnd(60),vy:-1,life:22,cols:HF}));},
 draw(f){shade2(.4*span(f,2,12)*(1-span(f,56,80)),'20,2,10');const kb=f>=26?-16*(1-sm(span(f,34,60))):0;party(()=>({dx:kb,sil:f>=26&&f<30?'#ffffff':null,skew:h=>-kb*h*.01}));},
 front(f){const [hx,hy]=hand_();if(f<14)flameC(hx+6*sm(span(f,0,12)),hy+4,4+f*.3,14+f*1.4,f,HF);if(f>=26&&f<60){const k=span(f,26,60),x=TX,y=FLOOR-MID,e=outC(k);for(let i=0;i<5;i++){const a=[-2.5,-2,-1.57,-1.1,-.2][i],L=[9,13,14,12,9][i];for(let q=0;q<=1;q+=.08)if(dz(Math.round(x+Math.cos(a)*L*q*1.5),Math.round(y+Math.sin(a)*L*q*1.5),1-k))disc(x+Math.cos(a)*(5+L*q),y+Math.sin(a)*(5+L*q),2.4,2.4,HF[k<.3?0:k<.6?2:3]);}disc(x,y+2,7,8,HF[k<.3?1:3],1-k);hoop(x,y,e*50,e*50,HF[2],k<.3?2:1,1-k);hoop(x,y,e*74,e*30,HF[3],1,1-k);flameC(x,FLOOR+3,16,58*(1-k),f,HF);}drawParts();if(f===26)flare(.4,'255,120,100');}};

// Hellfire: the flame opens its eye, drifts over, and the ground under you agrees with it.
MOVES.hn_hellfire={n:'Hellfire',len:134,demon(f){return {dy:-3*span(f,6,26)*(1-span(f,110,128))};},
 orb(f){const [hx,hy]=hand_(),q=sm(span(f,40,66));return [lp(hx,TX,q),lp(hy-14,FLOOR-HT-22,q)-Math.sin(q*3.14)*26];},
 step(f){const [x,y]=this.orb(f);if(f>8&&f<66)spray(2,()=>{const a=rnd(6.28);return {x:x+Math.cos(a)*24,y:y+Math.sin(a)*24,vx:-Math.cos(a)*1.5,vy:-Math.sin(a)*1.5,drag:1,life:15,cols:[HF[4],HF[3],HF[2],HF[1]]};});if(f===76||f===98){hit(f===76?9:12,f===76?9:14);for(let n=0;n<(f===76?40:70);n++)spark({x:TX+rnd(-22,22),y:FLOOR,vx:rnd(-3.4,3.4),vy:rnd(-9,-2),g:.12,size:3,life:rnd(24,54),cols:HF});}if(f>76&&f<118&&f%2)spark({x:TX+rnd(-26,26),y:FLOOR-rnd(90),vy:-2,sway:rnd(6),life:26,cols:HF});},
 draw(f){const d=span(f,4,26)*(1-span(f,112,132));shade2(.62*d,'18,2,12');const [x,y]=this.orb(f);light(f<72?x:TX,f<72?y:FLOOR-40,f<72?60:110,'255,50,60',.42*d);
  // a ring of writing burns itself into the floor
  const r=span(f,44,74)*(1-span(f,112,126));if(r>0){for(const [R_,c] of [[40,HF[3]],[33,HF[2]],[22,HF[4]]])hoop(TX,FLOOR+2,R_,R_*.2,c,1,1,0,6.283*r);for(let i=0;i<16*r;i++){const a=i*.393+f*.02,X_=TX+Math.cos(a)*36.5,Y=FLOOR+2+Math.sin(a)*7.3;ln(X_-1,Y-2,X_+1,Y+1,HF[1]);dot(X_+1,Y-2,HF[2]);}for(let i=0;i<5;i++){const a=i*2.513+f*.02,b=a+2.513;ln(TX+Math.cos(a)*32,FLOOR+2+Math.sin(a)*6.4,TX+Math.cos(b)*32,FLOOR+2+Math.sin(b)*6.4,HF[3],1,r*.8);}}
  const up=f<76?0:f<98?outC(span(f,76,82))*(1-span(f,90,98)*.5):outC(span(f,98,104))*(1-inC(span(f,110,126)));if(up>0){flameC(TX-15,FLOOR+3,15,118*up,f+7,HF);flameC(TX+16,FLOOR+3,14,104*up,f+19,HF);}drawParts(1);
  party(()=>({sil:up>.2?(f===76||f===98||f===99?'#ffffff':'#2a0814'):null,up:up*8,skew:h=>Math.sin(h*.2+f*.5)*up*1.6}));},
 front(f){const up=f<76?0:f<98?outC(span(f,76,82))*(1-span(f,90,98)*.5):outC(span(f,98,104))*(1-inC(span(f,110,126)));const [x,y]=this.orb(f),g=span(f,6,34);
  if(f<74){const R_=lp(3,15,g)+Math.sin(f*.3);flameC(x,y+R_*.8,R_*1.15,R_*3.2,f,HF);disc(x,y,R_+1,R_+1,HF[4]);disc(x,y,R_,R_,HF[3]);disc(x-R_*.2,y-R_*.2,R_*.72,R_*.72,HF[2]);const o=Math.sin(span(f,30,46)*1.57)*(f%46<3?.2:1);if(o>0){disc(x,y,R_*.8,R_*.5*o,HF[1]);disc(x-R_*.18,y,R_*.16,R_*.5*o,HF[5]);}}
  if(f>=70&&f<78){const q=span(f,70,76);ln(TX,lp(y,FLOOR,q)-26,TX,lp(y,FLOOR,q),'#ffffff',3);}
  if(up>0){for(const o of [-8,9])flameC(TX+o,FLOOR+6,10,56*up,f+o*3,HF);
   if(f>=98&&f<122){const q=span(f,98,122),k=1-q,hy=FLOOR-92-q*16;   // the fire keeps a face for a moment: horns first
    for(const m of [-1,1])for(let i=0;i<=24;i++){const t_=i/24,a=(m<0?3.5:-.36)+m*t_*2.6;if(dz(Math.round(i+f),i,k*1.2))disc(TX+m*10+Math.cos(a)*(18-t_*5)*(1+t_*.3),hy+6+Math.sin(a)*(20-t_*4),3.4*(1-t_)+.6,3.4*(1-t_)+.6,t_<.4?HF[2]:HF[1]);}for(const m of [-1,1]){ln(TX+m*3,hy+16,TX+m*10,hy+12,'#ffffff',2,k*1.3);}}}
  if(f>=76&&f<122){const t0=f<98?76:98,q=outC(span(f,t0,t0+22));hoop(TX,FLOOR+2,q*90,q*14,HF[1],2,1-q);hoop(TX,FLOOR+2,q*66,q*10,HF[2],1,1-q);}
  drawParts();if(f===76||f===98||f===99)flare(f===76?.35:.6,'255,140,110');}};

// Filthy Illusion: the goat everybody describes. It was only ever a shadow.
function goat(x,y,s,k,C,f){const D=(a,b,rx,ry,c)=>disc(x+a*s,y+b*s,rx*s,ry*s,c,k);for(const m of [-1,1])for(let i=0;i<=40;i++){const t_=i/40,a=-1.57+m*(.35+t_*3.5),R_=(1.05-t_*.42);D(m*.35+Math.cos(a)*R_*.9+m*.32,-.75+Math.sin(a)*R_*.95+.2,.21*(1-t_)+.04,.21*(1-t_)+.04,i%5===0?C[1]:C[0]);}
 for(const m of [-1,1])for(let i=0;i<=8;i++)D(m*(.5+i*.07),-.3+i*.03,.2*(1-i/11),.12,C[0]);D(0,-.35,.52,.5,C[0]);D(-.1,.15,.36,.55,C[0]);D(-.16,.55,.26,.26,C[0]);D(-.14,.95,.1,.3,C[0]);
 for(const m of [-1,1]){D(m*.25-.04,-.28,.17,.09,C[2]);D(m*.25-.04,-.28,.1,.035,'#100408');}}
MOVES.hn_illusion={n:'Filthy Illusion',len:146,demon(f){return {dy:-4*span(f,10,40)*(1-span(f,120,140)),dark:span(f,14,40)*(1-span(f,112,136))};},
 step(f){if(f===92){hit(12,13);for(const F of FOES)spray(26,i=>({kind:'streak',x:F.x,y:FLOOR-F.h*.6,vx:Math.cos(i*.5)*rnd(2,6),vy:Math.sin(i*.5)*rnd(1,4),life:rnd(12,28),cols:['#ffe0f0','#e04080','#601040']}));}},
 draw(f){const d=span(f,6,36)*(1-span(f,116,142));if(d>0){V.save();V.globalCompositeOperation='saturation';V.globalAlpha=d;V.fillStyle='#777';V.fillRect(0,0,VW,VH);V.globalCompositeOperation='multiply';V.fillStyle='#a83050';V.fillRect(0,0,VW,VH);V.restore();shade2(.38*d,'20,0,14');
   warp(0,0,VW,FLOOR,(i,j)=>Math.sin(j*.09+f*.12)*3.4*d);}
  // eyes open all over the dark
  for(let i=0;i<20;i++){const o=Math.sin(span(f,30+i*1.6,64+i*2.4)*3.14);if(o<=0)continue;const x=12+h01(i)*328,y=14+h01(i,2)*96;disc(x,y,7,4*o,'#180410');disc(x,y,5.4,3*o,'#f0b8c8');disc(x+Math.sign(avg()-x)*1.6,y,1.6,3*o,'#400818');}
  const g=span(f,28,60)*(1-span(f,96,116)),lean=inC(span(f,66,92)),x=lp(SX-20,avg(),lean),s=lp(24,74,sm(span(f,28,60)))*(1+lean*.7);if(g>0){goat(x+3,FLOOR-72,s,g*.8,['#8a2048','#b83868','#ff80a0'],f);goat(x,FLOOR-70,s,g,['#2c0c22','#6c2444','#ff4060'],f);
   for(let i=0;i<9;i++)ln(x+(i-4)*s*.2,FLOOR-70+s,x+(i-4)*s*.34+Math.sin(f*.1+i)*5,FLOOR+3,'#2c0c22',5,g);}
  drawParts(1);party((F,i)=>{const q=f>=92?1-span(f,92,126):0;return {sil:f>=92&&f<96?'#ffffff':d>.5&&f<92?'#1c0814':null,dx:q*Math.sin(f*.9+i)*3,skew:h=>q*Math.sin(h*.15+f*.3)*5};});},
 front(f){if(f>=92&&f<118){const q=outC(span(f,92,118)),x=avg();for(let i=0;i<3;i++)hoop(x,FLOOR-40,q*(150-i*30),q*(80-i*16),['#ffe0f0','#e04080','#601040'][i],i?1:2,1-q);}
  if(f>=94&&f<136)for(const F of FOES)for(let i=0;i<3;i++){const a=f*.13+i*2.1;disc(F.x+Math.cos(a)*13,FLOOR-F.h-6+Math.sin(a)*4,2.6,1.8,'#f0b8c8',1-span(f,120,136));dot(F.x+Math.cos(a)*13,FLOOR-F.h-6+Math.sin(a)*4,'#400818',2);}drawParts();if(f===92||f===93)flare(.55,'255,70,110');}};

// Words of Foulness: one word, said quietly. You will be able to feel its shape for days.
const foul=(x,y,s,i,c,k=1)=>{for(let q=0;q<5;q++){const a=h01(i,q+1)*6.28,b=h01(i,q+9)*6.28;ln(x+Math.cos(a)*s,y+Math.sin(a)*s*1.2,x+Math.cos(b)*s*.8,y+Math.sin(b)*s,c,1,k);}dot(x+(h01(i,20)-.5)*s*2,y-s,c,2);};
MOVES.hn_word={n:'Words of Foulness',len:116,demon(f){return {dx:f>=20&&f<56?rndq(f):0};},
 step(f){if(f===66){hit(11,11);spray(60,i=>({kind:i%2?'streak':'',x:TX,y:FLOOR-MID,vx:Math.cos(i*.4)*rnd(1,7),vy:Math.sin(i*.4)*rnd(1,5),life:rnd(16,36),cols:['#ffffff','#d8ff90','#78a028','#2c3c14']}));}},
 draw(f){shade2(.6*span(f,2,22)*(1-span(f,94,114)),'8,10,6');const mx=SX-3,my=FLOOR-66;for(let i=0;i<6;i++){const q=span(f,14+i*7,44+i*7);if(q>0&&q<1){hoop(mx-q*60,my+q*12,q*26,q*34,'#78a028',1,1-q,1.8,4.5);hoop(mx-q*60,my+q*12,q*22,q*30,'#d8ff90',1,(1-q)*.7,1.9,4.4);}}
  warp(TX,my-30,Math.max(4,SX-TX),80,(i,j)=>Math.sin(i*.12-f*.5)*3*span(f,14,30)*(1-span(f,62,74)));drawParts(1);const k=f>=66?1-span(f,70,104):0;party(()=>({sil:f>=66&&f<70?'#ffffff':null,dx:f>=66?-8*(1-span(f,66,92)):0,skew:h=>k*Math.sin(h*.3+f*.6)*2}));},
 front(f){const mx=SX-3,my=FLOOR-66;for(let i=0;i<9;i++){const t0=16+i*3.4,q=span(f,t0,t0+30);if(f<t0||f>=66)continue;const e=inC(q)*.5+q*.5,a=i*.698+f*.09,R_=lp(0,17,Math.sin(Math.min(1,q*1.1)*1.57)),X_=lp(mx,TX,e)+Math.cos(a)*R_,Y=lp(my,FLOOR-MID,e)+Math.sin(a)*R_;foul(X_+1,Y+1,4.5,i,'#14200a');foul(X_,Y,4.5,i,q>.8?'#ffffff':i%2?'#d8ff90':'#a8d040');}
  if(f>=66&&f<110){const q=span(f,66,110),y=FLOOR-MID,e=outC(span(f,66,84));light(TX,y,54,'170,230,70',.6*(1-q));for(let i=0;i<9;i++){const a=i*.698,R_=lp(40,15,e);foul(TX+Math.cos(a)*R_,y+Math.sin(a)*R_,4,i,q<.3?'#ffffff':'#d8ff90',1.2-q*1.2);}hoop(TX,y,lp(46,20,e),lp(46,20,e),'#d8ff90',2,1-q);hoop(TX,y,e*78,e*52,'#78a028',1,1-e);
   for(let i=0;i<7;i++){const X_=TX-16+i*5.4,L=(6+h01(i)*18)*span(f,76,104);ln(X_,y+10,X_,y+10+L,'#58781c',2,1-q);disc(X_+.5,y+10+L,1.8,2.2,'#a8d040',1-q);}}drawParts();if(f===66||f===67)flare(.45,'220,255,150');}};
const rndq=f=>Math.sin(f*2.7)*1.2;

// He sheds the man. The hat goes up, the robe comes open, and there is nobody inside it.
MOVES.hn_shed={n:'He sheds the man',len:226,demon(f){if(f<84)return {form:'man',dy:-14*sm(span(f,20,70)),dx:f>40?Math.sin(f*2.3)*span(f,40,80)*2:0,white:f>=78};if(f<92)return {hide:1};return {form:'myth',k:span(f,92,140),dy:-10*(1-sm(span(f,120,200)))-(f<150?0:Math.sin(f*.1)*2),white:f<96};},
 step(f){if(f>14&&f<84&&f%2===0)spark({x:SX+rnd(-14,14),y:FLOOR-rnd(10,86),vx:rnd(-1,1),vy:-1.4,sway:rnd(6),life:30,cols:CLK});if(f===84){hit(16,16);spray(110,i=>({kind:i%3?'streak':'scrap',x:SX,y:FLOOR-50,vx:Math.cos(i*.31)*rnd(2,10),vy:Math.sin(i*.31)*rnd(1,8),drag:.94,sway:rnd(6),life:rnd(26,66),cols:i%4?CLK:CRN}));}if([148,156,164,172,180].includes(f)){VX.shake=4;}if(f===190){hit(8,14);}},
 draw(f){const d=span(f,4,34)*(1-span(f,206,224));shade2(.8*d,'5,3,14');light(SX,FLOOR-50,150,f<84?'255,70,80':'150,80,230',.38*d);
  // a black sun rises behind him
  const s=outC(span(f,30,84)),R_=62*s+(f>=84?outC(span(f,84,110))*22:0),k=1-span(f,196,220);if(s>0){for(let i=0;i<26;i++){const a=i*.2417+f*.012,L=R_+10+Math.sin(f*.13+i*2.3)*8+(i%2)*14;ln(SX-6+Math.cos(a)*R_,FLOOR-56+Math.sin(a)*R_,SX-6+Math.cos(a)*L,FLOOR-56+Math.sin(a)*L,i%2?CRN[2]:HF[3],i%2?1:2,k);}disc(SX-6,FLOOR-56,R_+1,R_+1,CRN[2],k);disc(SX-6,FLOOR-56,R_,R_,'#080410',k);}
  if(f>=78)for(let i=0;i<13;i++){const a=2.6+i*.32,q=outC(span(f,80+i*1.4,116+i*1.4))*(1-span(f,150,190)),L=90+h01(i)*70;if(q>0)strip(SX,FLOOR-50,SX+Math.cos(a)*L*.5+Math.sin(f*.06+i)*20,FLOOR-50+Math.sin(a)*L*.2-30,SX+Math.cos(a)*L*q,FLOOR-50+Math.sin(a)*L*q*.8,5*q+.5,1,0,i%3?CLK[0]:HF[3]);}
  drawParts(1);party(()=>({dx:f>=84?-6*(1-span(f,84,120)):0,skew:h=>f>=84?-h*.1*(1-span(f,84,130)):0}));},
 front(f){if(f<84){for(let i=0;i<9;i++){const q=span(f,26+i*5,40+i*5);if(!q)continue;const x=SX-10+h01(i)*20,y=FLOOR-12-h01(i,2)*62-14*sm(span(f,20,70)),x1=x+(h01(i,3)-.5)*20,y1=y-10-h01(i,4)*12;ln(x,y,lp(x,x1,q),lp(y,y1,q),'#ffffff');ln(x-1,y,lp(x,x1,q)-1,lp(y,y1,q),HF[2]);}}
  if(f>=84&&f<130){const q=outC(span(f,84,130)),y=FLOOR-50;for(const [r,c,w] of [[210,'#ffffff',3],[160,CRN[1],2],[120,CLK[0],2],[80,HF[2],1]])hoop(SX,y,q*r,q*r*.66,c,w,1-q);hoop(SX,FLOOR+2,q*230,q*22,CLK[0],2,1-q);}
  // the crown lights, then the eyes, one at a time
  const [cx,cy]=crown_(),c=span(f,134,150)*(1-span(f,204,220));if(c>0){light(cx,cy,44,'255,220,140',.55*c);for(let i=0;i<8;i++)ln(cx+Math.cos(i*.785+f*.01)*8,cy+Math.sin(i*.785+f*.01)*8,cx+Math.cos(i*.785+f*.01)*(18+Math.sin(f*.2+i)*5),cy+Math.sin(i*.785+f*.01)*(18+Math.sin(f*.2+i)*5),CRN[1],1,c);}
  [[-34,-88],[-2,-58],[24,-84],[42,-50],[72,-62]].forEach(([a,b],i)=>{const t0=148+i*8;if(f<t0||f>214)return;const q=span(f,t0,t0+12),x=SX+a,y=FLOOR+b;gem(x,y,lp(11,5,q),CRN,'#ff3060');hoop(x,y,q*22,q*22,'#ffffff',1,1-q);});
  if(f>=190&&f<216){const q=outC(span(f,190,216));for(let i=0;i<3;i++)hoop(cx,cy+18,q*(240-i*50),q*(130-i*30),[CRN[0],CLK[0],HF[2]][i],2,1-q);}
  drawParts();bars(span(f,4,24)*(1-span(f,206,224)));if(f>=78&&f<92)flare(f<84?span(f,78,84):1-span(f,84,92),'255,236,230');}};

// Storm of Cloaks.
MOVES.hn_cloaks={n:'Storm of Cloaks',len:138,H:[50,62,74,94],demon(f){return {dx:12*sm(span(f,4,34))-22*outC(span(f,46,56))*(1-sm(span(f,104,130))),dy:-8*span(f,6,34)*(1-span(f,108,130))};},
 step(f){const i=this.H.indexOf(f);if(i>=0){hit(i===3?12:4,i===3?14:7);for(const F of FOES)spray(i===3?30:12,()=>({kind:'streak',x:F.x,y:FLOOR-F.h*.5,vx:rnd(-9,-1),vy:rnd(-5,5),drag:.92,life:rnd(10,26),cols:i%2?HF:['#ffffff',CLK[0],CLK[1],CLK[2]]}));}},
 draw(f){shade2(.55*span(f,4,30)*(1-span(f,110,134)),'8,4,20');for(let i=0;i<10;i++){const y=20+i*15,x=((f*(5+h01(i)*5)+i*70)%460);ln(VW+40-x,y,VW+90-x,y,CLK[1],1,.7*span(f,20,40)*(1-span(f,104,120)));}drawParts(1);party((F,i)=>{const n=this.H.filter(t_=>f>=t_).pop();const q=n==null?0:Math.max(0,1-(f-n)/16);return {dx:-q*(n===94?14:6),up:n===94?q*7:0,sil:n!=null&&f<n+3?'#ffffff':null,skew:h=>q*h*.14};});},
 front(f){const M=avg();const S=[[SX-20,FLOOR-70,lp(SX,M,.5),-20,M-46,FLOOR-4],[SX-20,FLOOR-24,lp(SX,M,.5),FLOOR+44,M-50,FLOOR-70],[SX-30,FLOOR-86,lp(SX,M,.4),40,M-60,FLOOR-34]];S.forEach((s,i)=>{const h=this.H[i],a=outC(span(f,h-9,h+2)),b=inC(span(f,h+2,h+16));if(a>0&&b<1)strip(...s,8+i*2,a,b,i%2?HF[2]:CRN[2]);if(f>=h&&f<h+12)for(const F of FOES){const q=span(f,h,h+12);crescent(F.x+8,FLOOR-F.h*.5,F.h*.62,i%2?.6:-3,i%2?3.6:.2,6*(1-q),['#ffffff',CLK[0],HF[3]],1-q);}});
  // then all of them
  const a=outC(span(f,82,95)),b=inC(span(f,97,116));if(a>0&&b<1)for(let i=0;i<7;i++){const y1=FLOOR-92+i*16;strip(SX-20+(i%3)*12,FLOOR-80+i*8,lp(SX,M,.5),FLOOR-60+(i-3)*46+Math.sin(f*.2+i)*8,M-70+(i%2)*20,y1,5+(i%3)*2.4,a,b,i%3?CRN[2]:HF[2]);}
  if(f>=94&&f<120){const q=outC(span(f,94,120));for(let i=0;i<6;i++)ln(M+50-q*20,FLOOR-86+i*16,M-90*q-20,FLOOR-94+i*17+(i%2)*6,i%2?'#ffffff':HF[2],2,1-q);hoop(M,FLOOR-36,q*110,q*60,CLK[0],2,1-q);}
  drawParts();if(f===94||f===95)flare(.6,'230,215,255');}};

// Crown of Thorns: every eye he owns, point down.
MOVES.hn_crown={n:'Crown of Thorns',len:146,H:[62,70,78,102],demon(f){return {dy:-6*span(f,4,30)*(1-span(f,116,138))};},
 step(f){const i=this.H.indexOf(f);if(i>=0){hit(i===3?14:4,i===3?16:6);spray(i===3?60:16,()=>({kind:'streak',x:TX+(i<3?[-12,12,0][i]:0),y:FLOOR-4,vx:rnd(-6,6),vy:rnd(-9,-1),g:.14,life:rnd(14,36),cols:i===3?HF:CRN}));}},
 draw(f){const d=span(f,4,28)*(1-span(f,120,142)),[cx,cy]=crown_();shade2(.66*d,'10,4,14');light(cx,cy,60,'255,210,130',.5*span(f,6,30)*(1-span(f,56,80)));
  hoop(TX,FLOOR+2,30,5,CRN[2],1,d);hoop(TX,FLOOR+2,20,3,HF[2],1,d);if(f>=26&&f<102){const w=5+span(f,80,102)*10;for(let y=0;y<FLOOR;y++){V.fillStyle=`rgba(255,${f>80?90:220},${f>80?90:150},${.1*d})`;V.fillRect(Math.round(TX-w),y,Math.round(w*2),1);}}
  drawParts(1);party(()=>{const n=this.H.filter(t_=>f>=t_).pop(),q=n==null?0:Math.max(0,1-(f-n)/14);return {sil:n!=null&&f<n+(n===102?5:2)?'#ffffff':null,up:-q*3,skew:h=>Math.sin(h*.5)*q*2};});},
 front(f){const [cx,cy]=crown_();for(let i=0;i<8;i++){const q=span(f,2+i*2,28+i*2);if(q>0&&q<1){const a=i*.785+f*.05;dot(cx+Math.cos(a)*lp(40,4,q),cy+Math.sin(a)*lp(40,4,q),CRN[1],2);}}
  for(let i=0;i<4;i++){const h=this.H[i],B_=i===3,t0=14+i*4,q=sm(span(f,t0,t0+26)),a=i*1.571+f*.045,hx=TX+Math.cos(a)*(B_?0:32),hy=B_?22:24+Math.sin(a)*8,r=B_?lp(5,17,span(f,78,96)):9;if(f<t0)continue;const x1=TX+(B_?0:[-12,12,0][i]),dive=inC(span(f,h-7,h)),x=lp(lp(cx,hx,q),x1,dive),y=lp(lp(cy,hy,q)-Math.sin(q*3.14)*24,FLOOR-(B_?20:12),dive);
   if(f<h){if(dive>0)for(let d=0;d<(B_?90:50);d+=2)ln(x-(B_?3:1),y-d,x+(B_?3:1),y-d,d<20?'#ffffff':B_?HF[2]:CRN[2],1,1-d/(B_?95:55));gem(x,y,r,CRN,B_?'#ff2050':'#8c4cd0',dive?3:1.9);}
   else if(f<h+(B_?26:20)){const k=1-span(f,h+8,h+(B_?26:20));if(k>.05)gem(x1,FLOOR-(B_?20:12),r*k+1,CRN,'#ffffff',3);const e=outC(span(f,h,h+18));hoop(x1,FLOOR+2,e*(B_?110:40),e*(B_?16:7),B_?HF[2]:CRN[1],B_?2:1,1-e);if(B_){hoop(x1,FLOOR-30,e*90,e*66,'#ffffff',2,1-e);for(let j=0;j<11;j++){const b=-3.05+j*.29,L=(26+h01(j)*30)*outC(span(f,102,110))*(1-inC(span(f,116,128)));ln(TX+Math.cos(b)*8,FLOOR+2,TX+Math.cos(b)*L,FLOOR+2+Math.sin(b)*L*1.3,CRN[j%2?1:2],L>4?3:1);ln(TX+Math.cos(b)*L*.7,FLOOR+2+Math.sin(b)*L*.9,TX+Math.cos(b)*L*1.15,FLOOR+2+Math.sin(b)*L*1.55,'#ffffff',1);}}}}
  drawParts();if(f===102||f===103)flare(.7,'255,230,200');}};

// The Sulfur Sea: blue fire, wall to wall.
MOVES.hn_sulfur={n:'The Sulfur Sea',len:172,demon(f){return {dy:-16*sm(span(f,6,50))*(1-sm(span(f,136,162)))-Math.sin(f*.12)*2,glow:1};},
 step(f){if(f>14&&f<140)spray(2,()=>({x:rnd(VW),y:FLOOR+6,vy:rnd(-3,-1),sway:rnd(6),life:rnd(20,50),cols:SF}));if(f===84||f===112){hit(f===84?9:14,f===84?10:17);for(const F of FOES)spray(f===84?26:46,()=>({x:F.x+rnd(-14,14),y:FLOOR,vx:rnd(-4,2),vy:rnd(-10,-2),g:.12,size:3,life:rnd(22,52),cols:SF}));}},
 crest(f){return lp(SX-10,-60,sm(span(f,56,92)));},
 draw(f){const d=span(f,4,40)*(1-span(f,144,168));shade2(.72*d,'2,6,22');light(SX-30,FLOOR-20,150,'40,130,255',.36*d);
  // veins of light run through the floor
  for(let i=0;i<9;i++){const q=outC(span(f,16+i*3,56+i*3))*(1-span(f,140,160));let x=SX-20,y=FLOOR+3;for(let j=0;j<26*q;j++){const nx=x-9-h01(i,j)*6,ny=cl(y+(h01(i,j+40)-.5)*9,FLOOR-7,VH-3);ln(x,y,nx,ny,j%3?SF[2]:SF[1],i%3?1:2);x=nx;y=ny;if(x<0)break;}}
  const h=outC(span(f,30,64))*(1-span(f,134,162));if(h>0)for(let i=0;i<12;i++)flameC(i*32+Math.sin(f*.06+i)*5,FLOOR-3,20,(26+h01(i)*26)*h,f+i*13,SF);drawParts(1);
  const X_=this.crest(f);if(f>=56&&f<100)for(let i=0;i<7;i++)flameC(X_+i*13,FLOOR+2,15,(120-i*13)*span(f,56,68),f+i*7,SF);
  const b=f>=108?outC(span(f,108,116))*(1-inC(span(f,126,144))):0;if(b>0)for(const F of FOES)flameC(F.x,FLOOR+2,24,160*b,f+F.x,SF);
  party((F)=>{const on=X_<F.x+10&&f<104||b>.2;return {sil:f===84||f===85||f===112||f===113?'#ffffff':on&&f>60?'#0c1038':null,up:b*9,dx:f>=84&&f<104?-7*(1-span(f,84,104)):0,skew:h=>on?Math.sin(h*.22+f*.5)*2:0};});},
 front(f){const X_=this.crest(f);if(f>=58&&f<98)for(let i=0;i<12;i++){const v=h01(i,f>>1);dot(X_-4-v*22,FLOOR-70-h01(i,(f>>1)+9)*50,SF[Math.floor(v*3)],2);}
  const h=outC(span(f,40,70))*(1-span(f,134,162));if(h>0)for(let i=0;i<13;i++)flameC(i*29+10+Math.sin(f*.08+i*2)*6,VH+2,17,(20+h01(i,7)*16)*h,f+i*17,SF);
  const b=f>=108?outC(span(f,108,116))*(1-inC(span(f,126,144))):0;if(b>0)for(const F of FOES){flameC(F.x-7,FLOOR+6,9,70*b,f*1.2,SF);flameC(F.x+9,FLOOR+6,8,56*b,f*1.1+30,SF);}
  for(const t0 of [84,112])if(f>=t0&&f<t0+24){const q=outC(span(f,t0,t0+24)),M=avg();hoop(M,FLOOR+2,q*170,q*20,SF[1],2,1-q);hoop(M,FLOOR-34,q*130,q*80,SF[2],t0===112?2:1,1-q);}
  drawParts();if([84,112,113].includes(f))flare(f===84?.4:.75,'190,235,255');}};
