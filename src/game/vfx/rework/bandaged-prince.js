// The Bandaged Prince's attacks. He stands on the right; the party are the FOES. demon(f) says where his own picture goes.
const LIN=['#fff8e0','#e4d4a8','#b8a478','#7c6a4a','#463a28','#1c1610'],PGD=['#ffffff','#fff0a0','#f4cc5c','#cc9430','#7c4c10','#2c1808'],RSE=['#ffffff','#ffb0a0','#f04858','#b01c30','#5c0c1c','#200408'],TMB=['#ffffff','#d0ffe8','#80ffc8','#2ca878','#0c4434','#04140f'];
// a band of linen along a curve: a lit edge, a dark edge, and the weave across it
function band(x0,y0,cx,cy,x1,y1,w,to=1,from=0,k=1,wob=0){const L=Math.hypot(cx-x0,cy-y0)+Math.hypot(x1-cx,y1-cy),n=Math.max(12,Math.round(L*1.15));for(let i=Math.ceil(n*from);i<=n*to;i++){const q=i/n,u=1-q,px=u*u*x0+2*q*u*cx+q*q*x1,py=u*u*y0+2*q*u*cy+q*q*y1;let dx=2*u*(cx-x0)+2*q*(x1-cx),dy=2*u*(cy-y0)+2*q*(y1-cy);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
  const tw=Math.sin(q*9+wob+VX.f*.16*(wob?1:0)),W_=w*(wob?.45+.55*Math.abs(tw):1)*(q>.95?(1-q)*12+.4:1);for(let v=-W_;v<=W_;v+=.8){const a=v/(W_||1),X_=Math.round(px-dy*v),Y=Math.round(py+dx*v);if(k<1&&!dz(X_,Y,k))continue;V.fillStyle=Math.abs(a)>.86?LIN[5]:i%9<1?LIN[4]:tw<0&&wob?(a<0?LIN[3]:LIN[4]):a<-.45?LIN[0]:a<.35?LIN[1]:LIN[2];V.fillRect(X_,Y,1.6,1.6);}}}
// a wound hand reaching along angle a. g: how closed the fist is
function lhand(x,y,a,s,g=0,k=1){const c=Math.cos(a),n=Math.sin(a),P=(u,v)=>[x+(c*u-n*v)*s,y+(n*u+c*v)*s];for(const pass of [1,0])for(let i=0;i<5;i++){const v=(i-2)*2.1,L=[5,9,10,9,6][i]*(1-g*.55),th=i===0?-4:0;for(let q=0;q<=1;q+=.12){const [X_,Y]=P(3+L*q,v*(1+q*.5*(1-g))+th*q*(1-g)),r=(1.9-q*.7)*s;disc(X_,Y,r+pass,r+pass,pass?LIN[5]:q%.36<.12?LIN[3]:LIN[1],k);}}disc(x,y,5.2*s,4.8*s,LIN[5],k);disc(x,y,4.4*s,4*s,LIN[2],k);const [a_,b_]=P(-1,-1.4);disc(a_,b_,2.6*s,1.8*s,LIN[0],k);for(const v of [-2,1]){const p=P(-3,v),q=P(3,v+1);ln(p[0],p[1],q[0],q[1],LIN[3],1,k);}}
const ankh=(x,y,s,c,k=1,w=2)=>{hoop(x,y-s*.55,s*.32,s*.42,c,w,k);ln(x,y-s*.1,x,y+s,c,w,k);ln(x-s*.55,y+s*.1,x+s*.55,y+s*.1,c,w,k);};
const scarab=(x,y,s,f,i,k=1)=>{const w=Math.abs(Math.sin(f*.9+i))*2.4*s;ln(x-1,y-1,x-1-w,y-3*s,'#c8f0ff',1,k);ln(x+1,y-1,x+1+w,y-3*s,'#c8f0ff',1,k);disc(x,y,2.6*s,1.9*s,'#0a1014',k);disc(x,y,1.9*s,1.3*s,i%3?'#1c7c6c':'#2c4ca0',k);dot(x-s*.6,y-s*.5,i%3?'#80ffd8':'#b8d0ff',1);};
const grain=(n,x,y,v)=>spray(n,()=>({x:x+rnd(-16,16),y:y+rnd(-6,6),vx:rnd(-v,v),vy:rnd(-v,-.5),g:.14,floor:1,life:rnd(20,48),cols:['#fff0b0','#e0b860','#a07830','#5c4018']}));

MOVES.bp_hand={n:'Dry Hand',len:92,demon(f){return {dx:-20*sm(span(f,8,30))*(1-sm(span(f,54,80)))};},
 step(f){if(f===34){hit(8,9);grain(40,TX,FLOOR-MID,6);}},
 draw(f){shade2(.42*span(f,2,14)*(1-span(f,66,88)),'20,14,6');const q=f>=34?1-sm(span(f,38,62)):0;party(()=>({dx:-13*q,sil:f>=34&&f<37?'#ffffff':null,skew:h=>h*.13*q}));},
 front(f){const u=inC(span(f,18,34))*(1-sm(span(f,48,66))),x=lp(SX-34,TX+10,u),y=lp(FLOOR-62,FLOOR-MID,u);if(f>10&&f<68){band(SX-26,FLOOR-60,lp(SX,x,.5),y-26*(1-u)-8,x+6,y,4.4,1,0,1);lhand(x,y,3.14+.2*(1-u),1.7,f<30?1-span(f,14,30):.75,1);}if(f>=34&&f<58)starHit(TX,FLOOR-MID,46,span(f,34,58),PGD[2]);
  if(f>=36&&f<80){const k=1-span(f,60,80);for(let i=0;i<5;i++)ln(TX-9+i*4,FLOOR-MID-9,TX-11+i*5,FLOOR-MID+7,LIN[i%2?3:4],2,k);}drawParts();}};

MOVES.bp_wrap={n:'Swaddling',len:138,H:[52,62,72,92],demon(f){return {dx:f>78&&f<104?6*Math.sin(span(f,80,104)*3.14):0};},
 step(f){const i=this.H.indexOf(f);if(i>=0){hit(i===3?13:3,i===3?15:5);grain(i===3?60:14,TX,FLOOR-MID,i===3?8:4);if(i===3)spray(26,()=>({kind:'scrap',x:TX,y:FLOOR-MID,vx:rnd(-6,6),vy:rnd(-7,1),sway:rnd(6),life:rnd(30,56),cols:LIN.slice(0,4)}));}},
 draw(f){shade2(.6*span(f,4,24)*(1-span(f,112,134)),'18,12,6');light(TX,FLOOR-MID,70,'240,200,110',.3*span(f,40,70)*(1-span(f,96,112)));drawParts(1);
  const sq=f<92?span(f,52,90):0,z=f>=92?1-span(f,96,124):0;party(F=>({up:F.x===TX?sq*13+z*4:0,sil:f>=92&&f<96?'#ffffff':null,skew:h=>F.x===TX?Math.sin(h*.2+f*.5)*(sq+z)*1.2:0}));},
 front(f){const H=this.H,out=1-span(f,96,112),y0=FLOOR-13*span(f,52,90)*(f<92?1:0);if(out<=0){drawParts();return;}
  for(let i=0;i<4;i++){const t0=20+i*9,u=inC(span(f,t0,t0+24));if(u>0)band(SX-24+i*5,FLOOR-74+i*17,lp(SX,TX,.5),FLOOR-120+i*46+Math.sin(f*.14+i)*8,TX+9,y0-HT*(.8-i*.2),3.4,u,f>=92?1-out:0,out,0);}
  // each turn of it is one more thing you can't move
  const n=span(f,44,88)*9;for(let j=0;j<n;j++){const q=Math.min(1,n-j),y=y0-3-j*HT*.105,w=WT*.5+3-(f>=84&&f<92?3:0),ti=(j%2?1:-1)*2;for(let i=-w;i<=-w+2*w*q;i++){const e=Math.sqrt(Math.max(0,1-(i/w)**2)),Y=y+e*2.6+ti*i/w;for(let v=0;v<5;v++)if(out>=1||dz(Math.round(TX+i),Math.round(Y+v),out))dot(TX+i,Y+v,v===0?LIN[0]:v===4?LIN[4]:(i+j*3|0)%9===0?LIN[3]:i<0?LIN[1]:LIN[2]);}}
  if(f>=92&&f<120){const q=span(f,92,120);starHit(TX,FLOOR-MID,72,q,PGD[2]);hoop(TX,FLOOR+2,outC(q)*110,outC(q)*13,LIN[0],2,1-q);}drawParts();if(f===92||f===93)flare(.5,'255,236,190');}};

MOVES.bp_choice={n:"The Pharaoh's Choice",len:126,demon(f){return {dy:-3*span(f,6,26)*(1-span(f,104,122))};},
 step(f){if(f===78){hit(9,8);spray(44,i=>({kind:'streak',x:TX,y:FLOOR-MID,vx:Math.cos(i*.4)*rnd(2,7),vy:Math.sin(i*.4)*rnd(1,5),life:rnd(14,32),cols:TMB}));}if(f>24&&f<74&&f%2)spark({x:rnd(VW),y:FLOOR-rnd(120),vy:.4,sway:rnd(6),life:26,cols:TMB});},
 draw(f){const d=span(f,4,26)*(1-span(f,106,124));shade2(.72*d,'4,12,10');
  // an eye opens over the hall and looks along the line of you
  const o=back(span(f,16,36))*(1-span(f,96,112)),ex=VW*.42,ey=36,all=FOES[0]?FOES[0].x:TX,look=f<62?Math.sin(f*.16)*13:lp(0,cl((all-ex)*.12,-14,14),1);if(o>0){light(ex,ey,90,'110,255,190',.4*o);for(let i=0;i<18;i++){const a=i*.349+f*.008;ln(ex+Math.cos(a)*46,ey+Math.sin(a)*24,ex+Math.cos(a)*(54+i%2*7),ey+Math.sin(a)*(30+i%2*5),i%2?PGD[2]:PGD[3],2,o);}eye4(ex,ey,34,'#2ca878',Math.min(1,o),1);disc(ex+look,ey,9,Math.min(12,13*o),'#0c4434');disc(ex+look,ey,5,Math.min(8,9*o),'#04140f');dot(ex+look-3,ey-4,'#ffffff',3);ln(ex-34,ey-15,ex+30,ey-19,PGD[2],3);curve(ex+6,ey+16,ex+4,ey+32,ex+20,ey+30,PGD[2],3);ln(ex-14,ey+13,ex-16,ey+27,PGD[2],3);}
  const b=span(f,60,74)*(1-span(f,92,108));if(b>0)for(let i=-1;i<=1;i+=.03)ln(ex+look+i*4,ey+4,TX+i*17,FLOOR+3,Math.abs(i)<.35?TMB[1]:TMB[2],1,.55*b*(1-Math.abs(i)*.6));drawParts(1);const q=f>=78?1-span(f,80,104):0;party(F=>({sil:F.x===TX?(f>=78&&f<82?'#ffffff':null):d>.5&&f<104?'#0c1a18':null,skew:h=>F.x===TX?Math.sin(h*.3+f*.5)*2*q:0}));},
 front(f){if(f>=78&&f<122){const q=span(f,78,92),k=1-span(f,108,122),s=lp(38,13,outC(q));ankh(TX+1,FLOOR-HT-18+1,s,TMB[5],k,3);ankh(TX,FLOOR-HT-18,s,q<.4?'#ffffff':TMB[2],k,2);hoop(TX,FLOOR+2,lp(60,20,outC(q)),lp(9,4,outC(q)),TMB[2],2,k);}
  // his hand is out, palm up, as if it were an invitation
  const h=span(f,18,34)*(1-span(f,92,108));if(h>0)band(SX-20,FLOOR-66,SX-34,FLOOR-44,SX-44,FLOOR-52,4,h,0,h);if(h>0)lhand(SX-46,FLOOR-52,3.3,1.3,1-h,h);drawParts();if(f===78||f===79)flare(.35,'150,255,205');}};

MOVES.bp_scarabs={n:'Scarabs',len:134,H:[58,70,82],demon(f){return {dx:Math.sin(f*1.9)*1.2*span(f,8,24)*(1-span(f,50,70))};},
 step(f){const i=this.H.indexOf(f);if(i>=0){hit(i===2?9:3,i===2?11:5);for(const F of FOES)spray(i===2?22:9,()=>({x:F.x,y:FLOOR-F.h*.5,vx:rnd(-6,2),vy:rnd(-6,2),g:.18,floor:1,life:rnd(18,40),cols:['#ffffff','#80ffd8','#1c7c6c','#0a1014']}));}},
 draw(f){shade2(.56*span(f,4,24)*(1-span(f,108,130)),'8,14,12');drawParts(1);const q=span(f,56,62)*(1-span(f,88,108));party(()=>({dx:Math.sin(f*1.3)*2*q,sil:this.H.some(h=>f>=h&&f<h+2)?'#ffffff':null}));},
 front(f){const M=avg();for(let i=0;i<120;i++){const t0=12+h01(i)*30,q=span(f,t0,t0+40+h01(i,2)*12);if(q<=0)continue;const out=span(f,88+h01(i,3)*10,124),F=FOES[i%Math.max(1,FOES.length)]||{x:M,h:60},a=i*2.4+f*(.16+h01(i,4)*.1),R_=8+h01(i,5)*F.w*.55,gx=F.x+Math.cos(a)*R_,gy=FLOOR-F.h*(.1+h01(i,6)*.85)+Math.sin(a*1.4)*5,sx=SX-14+h01(i,7)*22,sy=FLOOR-30-h01(i,8)*50,e=sm(q),x=lp(lp(sx,gx,e),-30-h01(i)*60,inC(out)),y=lp(sy,gy,e)-Math.sin(e*3.14)*(18+h01(i,9)*46)+Math.sin(f*.3+i)*2-out*30;scarab(x,y,i%7===0?1.7:1.1,f,i);}drawParts();if(f===82)flare(.3,'160,255,220');}};

MOVES.bp_unwrap={n:'The linen comes off',len:216,demon(f){if(f<92)return {form:'man',dy:-10*sm(span(f,18,70)),dx:f>30?Math.sin(f*2.1)*span(f,30,84)*2.4:0,white:f>=86};if(f<100)return {hide:1};return {form:'myth',k:span(f,100,146),dy:-8*(1-sm(span(f,120,190))),white:f<104};},
 step(f){if(f===92){hit(16,17);spray(120,i=>({kind:i%3?'scrap':'streak',x:SX,y:FLOOR-54,vx:Math.cos(i*.31)*rnd(2,10),vy:Math.sin(i*.31)*rnd(1,8),drag:.94,sway:rnd(6),life:rnd(30,72),cols:i%5?LIN.slice(0,4):RSE}));}if([140,150,160,170].includes(f))hit(2,5);if(f===184)hit(8,14);if(f>20&&f<90&&f%2)spark({kind:'scrap',x:SX+rnd(-16,16),y:FLOOR-rnd(100),vx:rnd(-1,1),vy:-1.3,sway:rnd(6),life:34,cols:LIN});},
 draw(f){const d=span(f,4,30)*(1-span(f,196,214));shade2(.82*d,'14,8,4');light(SX,FLOOR-56,130,f<92?'250,210,110':'110,255,190',.42*d);
  // a sun of gold plates behind him, and then the light in the room is not gold any more
  const s=outC(span(f,26,80)),R_=58*s+(f>=92?outC(span(f,92,116))*20:0),k=1-span(f,188,212),C=f<92?PGD:TMB;if(s>0){for(let i=0;i<28;i++){const a=i*.2244+f*.01,L=R_+(i%2?20:11)+Math.sin(f*.12+i)*3;ln(SX+Math.cos(a)*R_,FLOOR-58+Math.sin(a)*R_,SX+Math.cos(a)*L,FLOOR-58+Math.sin(a)*L,i%2?C[2]:C[3],i%2?1:3,k);}disc(SX,FLOOR-58,R_+2,R_+2,C[2],k);disc(SX,FLOOR-58,R_,R_,'#0c0806',k);hoop(SX,FLOOR-58,R_*.8,R_*.8,C[4],1,k);}
  // red threads go taut, all the way up
  for(let i=0;i<9;i++){const q=span(f,30+i*4,44+i*4)*(1-span(f,190,210));if(q>0)ln(SX-40+i*10,-4,SX-24+i*6,lp(-4,FLOOR-70+(i%3)*16,q),i%2?RSE[3]:RSE[2],1,.9);}
  if(f>=34)for(let i=0;i<14;i++){const a=2.4+i*.42,u=outC(span(f,34+i*3.4,80+i*3.4)),o=span(f,130,180),L=60+h01(i)*80;if(u>0&&o<1)band(SX,FLOOR-20-i*6,SX+Math.cos(a)*L*.6,FLOOR-60+Math.sin(a)*L*.4-20,SX+Math.cos(a+f*.012)*L,FLOOR-54+Math.sin(a+f*.012)*L*.8,2.8,u,o,1,i+1);}drawParts(1);party(()=>({dx:f>=92?-7*(1-span(f,92,126)):0,skew:h=>f>=92?-h*.1*(1-span(f,92,134)):0}));},
 front(f){if(f>=92&&f<134){const q=outC(span(f,92,134));for(const [r,c,w] of [[200,'#ffffff',3],[150,PGD[2],2],[104,TMB[2],2]])hoop(SX,FLOOR-54,q*r,q*r*.66,c,w,1-q);hoop(SX,FLOOR+2,q*220,q*20,PGD[1],2,1-q);}
  [[-62,-104,3.8],[-60,-30,2.6],[52,-108,5.2],[64,-66,6]].forEach(([a,b,g],i)=>{const t0=140+i*10,q=span(f,t0,t0+14);if(q>0&&q<1){hoop(SX+a,FLOOR+b,q*26,q*26,TMB[1],2,1-q);starHit(SX+a,FLOOR+b,24,q,PGD[1]);}});
  if(f>=184&&f<212){const q=outC(span(f,184,212));for(let i=0;i<3;i++)hoop(SX-23,FLOOR-84,q*(230-i*50),q*(130-i*30),[TMB[0],TMB[2],PGD[2]][i],2,1-q);}drawParts();bars(span(f,4,24)*(1-span(f,196,214)));if(f>=86&&f<100)flare(f<92?span(f,86,92):1-span(f,92,100),'255,246,214');}};

MOVES.bp_hands={n:'Every Hand in the Tomb',len:140,H:[56,66,76,96],demon(f){return {dy:-6*span(f,4,28)*(1-span(f,110,132))};},
 step(f){const i=this.H.indexOf(f);if(i>=0){hit(i===3?14:4,i===3?17:7);for(const F of FOES)grain(i===3?34:12,F.x,FLOOR-(i===3?2:F.h*.5),i===3?9:5);}},
 draw(f){const d=span(f,4,24)*(1-span(f,114,136));shade2(.7*d,'16,10,5');
  // doors in the dark, and arms in the doors
  for(let i=0;i<9;i++){const g=back(span(f,8+i*2,26+i*2))*(1-span(f,108+i,124+i));if(g>0){const x=18+i*39,h=(38+i%3*9)*g;V.fillStyle=PGD[4];V.fillRect(x-9,14+i%2*10,18,h);V.fillStyle='#0a0604';V.fillRect(x-7,16+i%2*10,14,Math.max(0,h-3));dot(x-2,14+i%2*10+h*.4,TMB[2],2);dot(x+3,14+i%2*10+h*.4,TMB[2],2);}}drawParts(1);
  const n=this.H.filter(h=>f>=h).pop(),q=n==null?0:1-span(f,n,n+16);party(()=>({up:n===96?-q*2:0,dx:n===96?0:-q*6,sil:n!=null&&f<n+3?'#ffffff':null,skew:h=>h*.12*q*(n===66?1:-1)}));},
 front(f){const M=avg();FOES.forEach((F,j)=>[0,1,2].forEach(i=>{const h=this.H[i],u=inC(span(f,h-20,h)),b=sm(span(f,h+6,h+20));if(u<=0||b>=1)return;const sx=[SX-40,40+j*50,F.x+70][i],sy=[FLOOR-70,16,20][i],x=lp(sx,F.x+[9,-4,6][i],u*(1-b)),y=lp(sy,FLOOR-F.h*[.55,.8,.6][i],u*(1-b));band(sx,sy,lp(sx,x,.5),lp(sy,y,.5)-14,x,y,3.4,1,0,1);lhand(x,y,Math.atan2(y-sy,x-sx),1.25,span(f,h-6,h));}));
  // and the big one, last, flat
  const u=inC(span(f,84,96)),b=sm(span(f,106,122)),o=span(f,74,84);if(o>0&&b<1){const y=lp(lp(-40,18,o),FLOOR-52,u)-b*170,s=5.2;disc(M,FLOOR+3,54*u,6*u,'rgba(0,0,0,.5)');band(M+30,-20,M+16,y*.3-10,M,y-14,17,1,0,1);lhand(M,y,1.57,s,.25*(1-u));}
  if(f>=96&&f<124){const q=span(f,96,124);hoop(M,FLOOR+2,outC(q)*180,outC(q)*20,LIN[0],3,1-q);cracks(M,q,LIN[3],12);}drawParts();if(f===96||f===97)flare(.6,'255,236,196');}};

MOVES.bp_heart={n:'The Weighing of the Heart',len:150,demon(f){return {dark:.5*span(f,10,34)*(1-span(f,120,142))};},
 step(f){if(f===104){hit(15,18);spray(70,i=>({kind:i%2?'streak':'',x:TX,y:FLOOR-MID,vx:rnd(-8,8),vy:rnd(-9,3),g:.1,life:rnd(18,46),cols:i%3?RSE:PGD}));}if(f>30&&f<90&&f%3===0)spark({x:TX+rnd(-9,9),y:FLOOR-MID,vx:0,vy:-1.8,life:26,cols:RSE});},
 draw(f){const d=span(f,4,28)*(1-span(f,126,146)),cx=VW*.5,cy=26;shade2(.78*d,'10,6,8');light(cx,60,120,'240,200,110',.3*d);drawParts(1);
  // the scales. Your heart goes on the left. It does not look heavy
  const g=back(span(f,10,34))*(1-span(f,112,132)),tip=lp(Math.sin(f*.12)*.1*(1-span(f,60,74)),-.55,inC(span(f,72,98)));if(g>0){const L=64,ax=cx-Math.cos(tip)*L,ay=cy-Math.sin(tip)*L*-1*-1,bx=cx+Math.cos(tip)*L,by=cy+Math.sin(tip)*L,pan=(x,y)=>{for(const m of [-1,1])ln(x,y,x+m*17,y+36,PGD[3],1,g);for(let i=-20;i<=20;i++){const h=Math.sqrt(1-(i/20)**2)*7;V.fillStyle=i<-8?PGD[1]:i<6?PGD[2]:PGD[4];V.fillRect(Math.round(x+i),Math.round(y+36),1,Math.round(h)+1);}};
   ln(cx-2,cy-12,cx-2,cy+110,PGD[4],5,g);ln(cx-1,cy-12,cx-1,cy+110,PGD[2],2,g);ln(ax,ay-1,bx,by-1,PGD[5],5,g);ln(ax,ay,bx,by,PGD[2],3,g);disc(cx,cy,5,5,PGD[3]);disc(cx-1,cy-1,2.5,2.5,PGD[0]);const lx=ax,ly=cy+(-Math.sin(tip))*L;pan(lx,ly);pan(bx,cy+Math.sin(tip)*L);
   // a feather on the right
   const fx_=bx,fy=cy+Math.sin(tip)*L+33;for(let i=0;i<=22;i++)disc(fx_-10+i,fy-Math.sin(i/22*2.4)*7,2.4*Math.sin(i/22*3.14)+.6,2.6*Math.sin(i/22*3.14)+.6,i%4?'#f4ecd8':'#c8b890',g);
   const u=sm(span(f,34,62)),hx=lp(TX,lx,u),hy=lp(FLOOR-MID,ly+31,u)-Math.sin(u*3.14)*24,b=1+.18*Math.max(0,Math.sin(f*.5));if(f>=30&&f<104){light(hx,hy,24,'255,60,80',.6);for(const m of [-1,1])disc(hx+m*2.6*b,hy-1.6,3.6*b,3.6*b,RSE[3]);for(let j=0;j<8;j++)disc(hx,hy+j,(6-j*.75)*b,1,j%3?RSE[3]:RSE[2]);disc(hx-3,hy-3,1.3,1.3,RSE[1]);for(let q=0;q<1;q+=.05)if(f<92)dot(lp(TX,hx,q)+Math.sin(q*9+f*.3)*2,lp(FLOOR-MID,hy,q)-Math.sin(q*3.14)*10*(1-u*.4),RSE[2],1);}}
  const q=f>=104?1-span(f,106,134):0;party(F=>({sil:f>=104&&f<108?'#ffffff':f>36&&f<104&&F.x===TX?null:null,up:F.x===TX?q*-2:0,skew:h=>F.x===TX?h*-.16*q:0}));},
 front(f){// found wanting: a crook the size of a street comes down
  const u=inC(span(f,92,104)),k=1-span(f,112,132);if(u>0&&k>0){const y=lp(-90,FLOOR-6,u);for(const [w,c] of [[9,PGD[5]],[7,PGD[3]],[3,PGD[1]]])ln(TX-(w>>1),y-150,TX-(w>>1),y,c,w,k);for(let i=0;i<9;i++)ln(TX-4,y-14-i*15,TX+3,y-14-i*15,i%2?'#2c4ca0':RSE[3],4,k);disc(TX,y,6,5,PGD[2],k);disc(TX,y,3,3,PGD[0],k);}
  if(f>=104&&f<136){const q=span(f,104,136);starHit(TX,FLOOR-MID,88,q,RSE[2]);hoop(TX,FLOOR+2,outC(q)*150,outC(q)*17,PGD[1],3,1-q);cracks(TX,q,PGD[3],11);}drawParts();if(f===104||f===105)flare(.75,'255,226,190');}};

MOVES.bp_sand={n:'Buried With Him',len:166,demon(f){return {dy:-10*sm(span(f,6,44))*(1-sm(span(f,134,158)))};},
 lvl(f){return Math.max(0,outC(span(f,40,86))*.62+inC(span(f,100,112))*.5-inC(span(f,120,150))*1.2);},
 step(f){if(f>10&&f<128)spray(3,()=>({kind:'streak',x:VW+6,y:rnd(FLOOR),vx:rnd(-11,-6),vy:rnd(-.4,.8),drag:1,life:46,cols:['#fff0b0','#e0b860','#a07830']}));if(f===86||f===112){hit(f===86?9:14,f===86?11:18);for(const F of FOES)grain(f===86?28:54,F.x,FLOOR-10,f===86?6:10);}},
 draw(f){const d=span(f,4,34)*(1-span(f,140,164));shade2(.6*d,'34,20,6');V.fillStyle=`rgba(200,150,70,${.16*d})`;V.fillRect(0,0,VW,VH);
  // the lid of the sky
  const lid=sm(span(f,20,60))*(1-inC(span(f,118,140)))*44+inC(span(f,100,112))*26*(1-span(f,116,134));if(lid>0)for(let y=0;y<lid;y++){V.fillStyle=y>lid-3?PGD[1]:y>lid-6?PGD[3]:Math.floor(y/9)%2?'#2c1c0c':'#3c2814';V.fillRect(0,y,VW,1);}if(lid>16)for(let i=0;i<15;i++){ankh(14+i*24,lid-15,5,i%2?PGD[3]:'#2c4ca0',1,1);}warp(0,40,VW,FLOOR-40,(i,j)=>Math.sin(j*.13+f*.3)*2*d);drawParts(1);const L=this.lvl(f);party(F=>({up:f>=112&&f<124?6*(1-span(f,112,124)):0,sil:f===86||f===87||f===112||f===113?'#ffffff':null,skew:h=>-h*.08*d}));},
 front(f){const L=this.lvl(f);if(L>0)for(let x=0;x<VW;x++){const pile=FOES.reduce((a,F)=>Math.max(a,Math.exp(-(((x-F.x)/34)**2))),0),h=(10+pile*70)*L+Math.sin(x*.06+f*.05)*3*L+Math.sin(x*.21-f*.1)*1.2;for(let y=0;y<h+10;y++){const Y=Math.round(FLOOR+10-y),n=Math.sin(x*.12+y*.5)+h01(x,Y)*.9;V.fillStyle=y>h+8?'#fff4c0':y>h+5?'#f0cc74':n>1?'#e0b45c':n>.1?'#c08c3c':'#9a6c2c';V.fillRect(x,Y,1,1);}}
  for(const t0 of [86,112])if(f>=t0&&f<t0+22){const q=outC(span(f,t0,t0+22));hoop(avg(),FLOOR-8,q*160,q*(t0===112?70:26),'#fff0b0',2,1-q);}for(let i=0;i<22;i++){const x=(VW+60-(f*(7+h01(i)*7)+i*47)%430),y=30+h01(i,2)*130;ln(x,y,x+26,y-1,i%2?'#f0cc74':'#c08c3c',1,.75*span(f,14,40)*(1-span(f,124,146)));}drawParts();if(f===112||f===113)flare(.6,'255,226,150');}};
