// The Decaying Feathered Serpent's attacks. Its head hangs left of SX; the picture is chosen by how often it has fallen.
const GFR=['#ffffff','#d8ffec','#80ffcc','#2cb888','#0c5c48','#042018'],PLM=[['#e0ffe0','#70d0a0','#289460','#0a2c20'],['#ffe0b8','#ff8c68','#d0403c','#4a0c14'],['#fffac8','#f4cc5c','#cc9430','#4a2c08']],RVR=['#ffffff','#b8f4e4','#4cb8a4','#1c6c68','#0c3444','#040f18'],BNW=['#fffff0','#e8dcc0','#b0a080','#605440'];
const jaw=()=>[SX-55,FLOOR-84],lamp2=f=>[[151,FLOOR-54],[186,FLOOR-54]];
// one feather, flying: a quill with barbs, turning on itself. It is as sharp as it looks
function plumeS(x,y,a,L,C,w=3,k=1){const c=Math.cos(a),s=Math.sin(a);for(let i=0;i<=L;i++){const q=i/L,W_=Math.sin(Math.min(1,q*1.15)*3.0)*w+.5,X_=x-c*i,Y=y-s*i;for(let v=-W_;v<=W_;v+=.8){const px=Math.round(X_-s*v),py=Math.round(Y+c*v);if(k<1&&!dz(px,py,k))continue;V.fillStyle=Math.abs(v)<.7?C[0]:Math.abs(v)>W_-.9?C[3]:(i+(v>0?1:0))%4===0?C[2]:v<0?C[1]:C[2];V.fillRect(px,py,1.4,1.4);}}}
// jaws of green light, for the bite that arrives before the head does
function maw(x,y,s,o,k){for(const m of [-1,1])for(let i=0;i<=26;i++){const q=i/26,X_=x+(q-.35)*s*2,Y=y+m*(o*s*(1-q*.75)+3-Math.sin(q*3.14)*s*.24);disc(X_,Y,3.4*(1-q*.4),2.6,GFR[4],k);disc(X_,Y,2.2*(1-q*.4),1.6,GFR[2],k);if(i%5===1&&q<.8){const h=s*(.34-q*.2);for(let j=0;j<h;j++)ln(X_-(1-j/h)*2,Y-m*j,X_+(1-j/h)*2,Y-m*j,j>h*.7?'#ffffff':BNW[1],1,k);}}}
const wisps=(n,x,y,w,v=1)=>spray(n,()=>({x:x+rnd(-w,w),y:y+rnd(-6,6),vx:rnd(-v,v),vy:rnd(-2.6*v,-.4),sway:rnd(6),life:rnd(22,50),cols:GFR.slice(0,5)}));

MOVES.fs_bite={n:'Rotten Bite',len:104,demon(f){const k=f<20?-.12*sm(span(f,4,20)):f<44?lp(-.12,1,inC(span(f,24,44))):1-sm(span(f,60,92));return {dx:-(SX-TX-78)*k,dy:k>0?-6*Math.sin(k*3.14):0,ghost:f>28&&f<50?110:0};},
 step(f){if(f===44){hit(12,14);spray(60,i=>({kind:i%2?'streak':'',x:TX,y:FLOOR-MID,vx:rnd(-9,3),vy:rnd(-7,3),g:.12,life:rnd(16,42),cols:i%3?GFR:['#ffffff','#a0b060','#4a5c2c','#1c2410']}));}},
 draw(f){shade2(.5*span(f,2,18)*(1-span(f,76,100)),'4,14,10');const q=f>=44?1-sm(span(f,48,78)):0;drawParts(1);party(F=>F.x===TX?{dx:-15*q,up:4*q,sil:f>=44&&f<48?'#ffffff':null,skew:h=>h*.18*q}:{});},
 front(f){const o=f<44?1-inC(span(f,34,44)):0,k=f<44?span(f,20,34):1-span(f,48,64);if(k>0)maw(TX,FLOOR-MID,34,o*.9,k);if(f>=44&&f<72){const z=span(f,44,72);starHit(TX,FLOOR-MID,70,z,GFR[2]);hoop(TX,FLOOR-MID,outC(z)*86,outC(z)*54,GFR[1],2,1-z);}
  if(f>46&&f<98){const k2=1-span(f,78,98);for(let i=0;i<6;i++){const x=TX-14+i*5.5,y=FLOOR-MID-10+(i%2)*19;disc(x,y,1.8,2.4,'#4a5c2c',k2);ln(x,y,x,y+span(f,52,88)*12,'#a0b060',1,k2);}}drawParts();if(f===44||f===45)flare(.45,'190,255,220');}};

MOVES.fs_coil={n:'Coils',len:144,H:[60,76,96],demon(f){return {dx:-14*sm(span(f,8,30))*(1-sm(span(f,108,134)))};},
 step(f){const i=this.H.indexOf(f);if(i>=0){hit(i===2?14:5,i===2?16:7);spray(i===2?54:16,()=>({kind:'streak',x:TX,y:FLOOR-MID,vx:rnd(-7,7),vy:rnd(-7,3),life:rnd(14,36),cols:i%2?PLM[1]:GFR}));}},
 ring(f,front){const n=7,g=span(f,24,60)*n,sq=this.H.reduce((a,h)=>a+(f>=h-5&&f<h+7?1-Math.abs(f-h)/7:0),0),out=1-span(f,104,124),st=FOESTAGE();if(out<=0)return;
  for(let j=0;j<n;j++){const q=cl(g-j);if(q<=0)continue;const y=FLOOR+1-j*HT*.13,w=WT*.5+11-j*.7-sq*5;for(let i=0;i<=44*q;i++){const a=i/44*6.283+j*.7+2.2,z=Math.sin(a);if((z>0)!==front)continue;const x=TX+Math.cos(a)*w,Y=y+z*5-i/44*HT*.13,r=5.4;
    if(st===2){if(i%3===0){disc(x,Y,3,3,'#04201a',out);disc(x,Y,2.2,2.2,BNW[1],out);ln(x,Y-6,x+1,Y+6,BNW[z>0?0:2],1,out);dot(x,Y,GFR[2],2);}continue;}
    const C=st?['#c8cc98','#7e8a58','#4a5c3c','#28382a','#0e1410']:['#b4e8bc','#4ea878','#22704a','#103c28','#06180f'];disc(x,Y,r,r,C[4],out);disc(x,Y-.6,r-1,r-1,C[z>0?2:3],out);if(z>-.2){disc(x-1,Y-2.4,2.2,1.2,C[i%4?1:0],out);if(i%3===0)dot(x,Y+2,st?'#a8a070':'#d8c878',2);}if(i%11===4)plumeS(x+Math.cos(a)*10,Y-7,-1.57+Math.cos(a)*.7,11,PLM[(i+j)%3],2,out);}}},
 draw(f){const d=span(f,4,24)*(1-span(f,116,140));shade2(.62*d,'4,12,10');light(TX,FLOOR-MID,64,'80,255,190',.34*d);drawParts(1);
  // it goes round behind you first
  const u=span(f,12,36),o=span(f,34,60);if(u>0&&o<1)for(let i=0;i<90;i++){const q=i/90;if(q>u||q<o)continue;const x=lp(SX-30,TX+12,q),y=FLOOR+4+Math.sin(q*11+f*.2)*4;disc(x,y,6,4.4,'#06180f');disc(x,y-1,5,3.4,FOESTAGE()===2?BNW[2]:i%5?'#22704a':'#4ea878');}
  this.ring(f,false);const q=f>=60&&f<110?1:0;party(F=>F.x===TX?{up:5*span(f,50,70)*(1-span(f,98,112)),dx:q*Math.sin(f*1.7)*1.4,sil:this.H.some(h=>f>=h&&f<h+3)?'#ffffff':null}:{});},
 front(f){this.ring(f,true);if(f>=96&&f<124){const z=span(f,96,124);starHit(TX,FLOOR-MID,80,z,GFR[1]);hoop(TX,FLOOR+2,outC(z)*130,outC(z)*15,GFR[2],2,1-z);}drawParts();if(f===96||f===97)flare(.5,'200,255,226');}};
const FOESTAGE=()=>{const e=B&&B.E&&B.E.e0;return Math.min(2,e&&e.fallen||0);};

MOVES.fs_feathers={n:'Falling Feathers',len:136,H:[54,64,74,86],demon(f){return {dy:-9*sm(span(f,4,28))*(1-sm(span(f,96,124)))};},
 step(f){const i=this.H.indexOf(f);if(i>=0){hit(i===3?10:3,i===3?13:5);for(const F of FOES)spray(i===3?22:8,()=>({kind:'streak',x:F.x+rnd(-10,10),y:FLOOR-rnd(F.h),vx:rnd(-5,3),vy:rnd(-5,2),life:rnd(12,30),cols:PLM[i%3]}));}},
 draw(f){const d=span(f,4,24)*(1-span(f,110,132));shade2(.58*d,'5,12,12');
  // two wings of light open behind it, wall to wall
  const w=back(span(f,8,36))*(1-span(f,92,112));if(w>0)for(const m of [-1,1])for(let i=0;i<11;i++){const a=-1.57+m*(.2+i*.15),L=(66+Math.sin(i*.7)*30)*w;plumeS(SX+Math.cos(a)*L,FLOOR-56+Math.sin(a)*L,a,L*.7,i%3===1?PLM[1]:i%3?PLM[0]:PLM[2],4.4,.6);}drawParts(1);const n=this.H.filter(h=>f>=h).pop(),q=n==null?0:1-span(f,n,n+12);party(()=>({dx:-q*4,sil:n!=null&&f<n+2?'#ffffff':null,skew:h=>q*h*.09}));},
 front(f){const M=avg();for(let i=0;i<64;i++){const h=this.H[i%4],F=FOES[i%Math.max(1,FOES.length)]||{x:M,h:60},tx=F.x+(h01(i,2)-.5)*(F.w+34),ty=FLOOR+2-(i%5===0?F.h*h01(i,3)*.7:h01(i,4)*5),t0=h-26-h01(i)*8,q=span(f,t0,h),sx=SX-40+h01(i,5)*90,sy=FLOOR-90-h01(i,6)*70;if(f<t0-14)continue;const hang=span(f,t0-14,t0);if(q<=0){plumeS(sx,sy-hang*10,2.6+Math.sin(f*.3+i)*.3,17,PLM[i%3],2.6,hang);continue;}
   if(f<=h){const e=inC(q),a=Math.atan2(ty-sy+10,tx-sx);plumeS(lp(sx,tx,e),lp(sy-10,ty,e),a,19,PLM[i%3],2.6);}else{const k=1-span(f,h+14,h+38);if(k>0){const a=Math.atan2(ty-sy+10,tx-sx);plumeS(tx,ty,a+Math.sin(f*1.6)*.1*(1-span(f,h,h+10)),17,PLM[i%3],2.4,k);}}}
  if(f>=86&&f<110){const z=span(f,86,110);hoop(M,FLOOR+2,outC(z)*150,outC(z)*17,PLM[2][0],2,1-z);}drawParts();if(f===86)flare(.35,'235,255,220');}};

MOVES.fs_gaze={n:'The Eye of a Dead God',len:122,demon(f){return {dy:-4*span(f,4,24)*(1-span(f,96,118)),dark:.55*span(f,12,34)*(1-span(f,86,106))};},
 step(f){if(f===70){hit(10,9);spray(50,i=>({kind:'streak',x:TX,y:FLOOR-MID,vx:Math.cos(i*.37)*rnd(1,7),vy:Math.sin(i*.37)*rnd(1,5),life:rnd(16,36),cols:GFR}));}},
 draw(f){const d=span(f,4,28)*(1-span(f,98,120)),[jx,jy]=jaw(),ex=SX-34,ey=FLOOR-97;if(d>0){V.save();V.globalCompositeOperation='saturation';V.globalAlpha=.85*d;V.fillStyle='#777';V.fillRect(0,0,VW,VH);V.restore();}shade2(.66*d,'4,12,12');
  // rings of a stopped sun turn behind the head
  for(let r=0;r<4;r++){const q=back(span(f,8+r*5,28+r*5))*(1-span(f,94,112)),R_=(22+r*17)*q;if(q>0){hoop(ex,ey,R_,R_,GFR[2+(r%2)],r%2?1:2,.9);for(let i=0;i<8+r*4;i++){const a=i*6.283/(8+r*4)+f*.02*(r%2?1:-1);ln(ex+Math.cos(a)*(R_-4),ey+Math.sin(a)*(R_-4),ex+Math.cos(a)*(R_+3),ey+Math.sin(a)*(R_+3),GFR[2],1,.9);}}}
  const b=span(f,46,66)*(1-span(f,84,100));if(b>0)for(let i=-1;i<=1;i+=.025){const y1=FLOOR-MID+i*HT*.62;ln(ex-4,ey,TX,y1,Math.abs(i)<.25?GFR[1]:GFR[3],1,(.5-Math.abs(i)*.3)*b);}drawParts(1);
  // you go grey, from the feet up
  const g=span(f,66,82)*(1-span(f,100,120));party(F=>F.x===TX?{sil:f>=70&&f<73?'#ffffff':null,skew:h=>Math.sin(h*.25+f*.3)*1.5*g}:{});if(g>0&&FOES[0])foe(TX,FLOOR,{sil:'#7c9088',keep:(i,j,h)=>1-j/h<g*1.1&&dz(i,j,.8)},0);},
 front(f){const ex=SX-34,ey=FLOOR-97,o=back(span(f,22,40))*(1-span(f,92,108));if(o>0){light(ex,ey,50,'90,255,200',.6*o);eye4(ex,ey,19,'#2cb888',Math.min(1,o),1);for(let j=-9*o;j<=9*o;j++)ln(ex-1.5*(1-Math.abs(j)/10),ey+j,ex+1.5*(1-Math.abs(j)/10),ey+j,'#04140f');dot(ex-5,ey-5,'#ffffff',3);}if(f>=70&&f<100){const z=span(f,70,100);for(let i=0;i<3;i++)hoop(TX,FLOOR-MID,lp(70-i*16,8,outC(z)),lp(58-i*12,8,outC(z)),GFR[1+i],i?1:2,1-z);}drawParts();if(f===70||f===71)flare(.4,'180,255,225');}};

MOVES.fs_breath={n:'Breath of the Underworld',len:142,demon(f){return {dx:f<54?8*sm(span(f,8,50)):8-14*outC(span(f,54,62))*(1-sm(span(f,104,130)))-8*sm(span(f,104,130)),dy:-3*span(f,10,50)*(1-span(f,54,60))};},
 step(f){const [x,y]=jaw();if(f>10&&f<52)spray(3,()=>{const a=rnd(6.28);return {x:x+Math.cos(a)*34,y:y+Math.sin(a)*30,vx:-Math.cos(a)*1.9,vy:-Math.sin(a)*1.7,drag:1,life:17,cols:[GFR[4],GFR[3],GFR[2],GFR[1]]};});if(f===72||f===88){hit(f===72?7:11,f===72?9:14);for(const F of FOES)wisps(f===72?18:34,F.x,FLOOR-F.h*.4,F.w*.6,2.4);}},
 draw(f){const d=span(f,4,28)*(1-span(f,116,138)),[x,y]=jaw();shade2(.7*d,'3,13,11');light(x,y,f<54?50:90,'70,255,190',.5*d);drawParts(1);const q=span(f,68,74)*(1-span(f,102,122));party(()=>({dx:-7*q,sil:f===72||f===88||f===89?'#ffffff':q>.3?'#0c4438':null,skew:h=>-h*.1*q+Math.sin(h*.3+f*.5)*1.6*q}));},
 front(f){const [x0,y0]=jaw(),g=span(f,14,52);if(f<56){disc(x0+2,y0,3+g*7,3+g*6,GFR[3]);disc(x0+2,y0,2+g*4.6,2+g*4,GFR[1]);}
  const b=span(f,54,64)*(1-span(f,100,116)),x=x0-6*outC(span(f,54,62));if(b>0){const reach=span(f,54,72)*1.25;for(let X_=x;X_>-2;X_--){const u=(x-X_)/x;if(u>reach)break;const w=(4+u*46)*b,cy=lp(y0,FLOOR-30,Math.min(1,u*1.25));for(let j=-w;j<=w;j++){const Y=Math.round(cy+j),e=Math.abs(j)/w,n=Math.sin(X_*.08+f*.45+j*.09)+Math.sin(j*.17-X_*.035+f*.2);if(!dz(Math.round(X_),Y,b*(1.02-e*.65)))continue;V.fillStyle=n>1.1&&e<.6?GFR[0]:n>.4?GFR[1]:n>-.3?GFR[2]:n>-1?GFR[3]:GFR[4];V.fillRect(Math.round(X_),Y,1,1);}}
   // there are faces in it. None of them are angry
   for(let i=0;i<9;i++){const u=((f*.02+i*.113)%1),X_=x-u*x*1.02;if(u<.18||u>reach)continue;const s=3+u*7,Y=lp(y0,FLOOR-30,Math.min(1,u*1.25))+Math.sin(i*2.4+f*.05)*(6+u*28);disc(X_,Y,s,s*1.25,GFR[1],b*.9);disc(X_-s*.36,Y-s*.2,s*.22,s*.3,GFR[5],b);disc(X_+s*.36,Y-s*.2,s*.22,s*.3,GFR[5],b);disc(X_,Y+s*.6,s*.2,s*.34,GFR[5],b);}}drawParts();if(f===88)flare(.45,'170,255,220');}};

MOVES.fs_river={n:'The River Rises',len:168,demon(f){return {dy:-14*sm(span(f,8,56))*(1-sm(span(f,134,160)))-Math.sin(f*.1)*2};},
 lv(f){return outC(span(f,26,76))*(1-inC(span(f,128,158)));},
 step(f){if(f===84||f===108){hit(f===84?9:15,f===84?12:19);for(const F of FOES)spray(f===84?28:54,()=>({x:F.x+rnd(-20,20),y:FLOOR-16,vx:rnd(-4,3),vy:rnd(-9,-2),g:.22,size:3,life:rnd(24,52),cols:RVR}));}},
 draw(f){const d=span(f,4,36)*(1-span(f,142,166));shade2(.78*d,'2,8,14');for(let i=0;i<34;i++){const x=h01(i)*VW,y=h01(i,2)*70;dot(x,y,GFR[1+i%3],Math.sin(f*.1+i)>.4?2:1);}
  // boats, a long way back, with a lamp each. They have been waiting
  const L=this.lv(f);for(let i=0;i<5;i++){const x=(i*78+f*.4)%(VW+40)-20,y=FLOOR-26*L-10+Math.sin(f*.07+i)*2;if(L>.2){ln(x-13,y,x+13,y,'#0c1c1c',4,L);ln(x-15,y-2,x-11,y+2,'#0c1c1c',2,L);ln(x+11,y+2,x+16,y-4,'#0c1c1c',2,L);disc(x+3,y-7,2.4,6,'#0c1c1c',L);light(x-7,y-7,16,'110,255,200',.6*L);dot(x-7,y-6,GFR[0],2);}}drawParts(1);
  const up=f>=108?1-span(f,110,136):0;party((F,i)=>({up:L*9+up*10,dx:f>=84?-9*(1-span(f,84,104))-up*5:0,sil:f===84||f===85||f===108||f===109?'#ffffff':null,skew:h=>Math.sin(h*.16+f*.24+i)*2.4*L}));},
 front(f){const L=this.lv(f);if(L<=0){drawParts();return;}const cr=lp(SX+20,-70,sm(span(f,56,98)));for(let x=0;x<VW;x++){const w=Math.max(0,1-Math.abs(x-cr)/52),swell=f>=54&&f<104?Math.pow(w,1.5)*(x<cr?1:.8)*94:0,b2=f>=100&&f<130?FOES.reduce((a,F)=>Math.max(a,Math.exp(-(((x-F.x)/22)**2))),0)*70*Math.sin(span(f,100,130)*3.14):0,h=24*L+swell+b2+Math.sin(x*.07+f*.14)*3*L+Math.sin(x*.19-f*.2)*1.4*L;for(let y=0;y<h+18;y++){const Y=Math.round(FLOOR+18-y),e=h+18-y;if(Y<0)break;if(e>12&&!dz(x,Y,.72))continue;const n=Math.sin(x*.09+y*.16-f*.16)+Math.sin(y*.3+x*.04+f*.08);V.fillStyle=e<2?'#ffffff':e<5?RVR[1]:n>1.2?RVR[2]:n>-.2?RVR[3]:RVR[4];V.fillRect(x,Y,1,1);}}
  // hands in the water, holding lilies up out of the wet
  for(let i=0;i<13;i++){const x=(i*29+Math.sin(f*.04+i)*7)%VW,k=span(f,50+i*2,66+i*2)*(1-span(f,124,142));if(k<=0)continue;const y=FLOOR+8-20*L*k;ln(x,y+14,x,y,'#1c4c4c',3,k);for(let j=-1;j<2;j++)ln(x,y,x+j*3,y-5,'#1c4c4c',1,k);disc(x,y-7,2.6,2,'#e8dcf0',k);dot(x,y-7,'#f4cc5c');}
  for(const t0 of [84,108])if(f>=t0&&f<t0+24){const q=outC(span(f,t0,t0+24));hoop(avg(),FLOOR-14,q*170,q*(t0===108?84:30),RVR[1],2,1-q);}drawParts();if(f===108||f===109)flare(.7,'205,255,240');}};

// It gets up.
MOVES.fs_rise={n:'It gets up',len:206,demon(f){const n=FOESTAGE(),a='s'+Math.max(0,n-1),b='s'+n;if(f<46)return {form:a,sq:.42,a:.8,dark:.4};if(f<96)return {form:a,sq:lp(.42,.75,sm(span(f,46,90))),dx:Math.sin(f*2)*2.4,white:f>=90};return {form:b,k:span(f,96,136),sq:lp(.75,1,back(span(f,96,124))),white:f<100};},
 step(f){if(f>8&&f<92&&f%2===0)spark({x:SX+rnd(-70,70),y:FLOOR-2,vy:rnd(-2.6,-.8),sway:rnd(6),life:40,cols:GFR});if(f===96){hit(15,18);spray(110,i=>({kind:i%3?'':'streak',x:SX+rnd(-40,40),y:FLOOR-44,vx:Math.cos(i*.31)*rnd(2,9),vy:Math.sin(i*.31)*rnd(1,8)-1,g:.1,floor:1,life:rnd(28,70),cols:i%4===0?GFR:i%4===1?PLM[0]:i%4===2?PLM[1]:BNW}));}if(f===150)hit(9,15);},
 draw(f){const n=FOESTAGE(),d=span(f,3,28)*(1-span(f,186,204));shade2(.82*d,'2,9,8');light(SX,FLOOR-40,130,'70,255,190',(f<96?.25+.25*span(f,20,90):.5)*d);
  // the lamp that went out, and where its light is going
  const [lx,ly]=lamp2()[n===1?1:0],q=span(f,12,30);for(let i=0;i<46;i++){const u=cl(span(f,14+i*1.3,48+i*1.3)),a=i*2.4;if(u>0&&u<1){const x=lp(lx,SX+Math.cos(a)*50,sm(u)),y=lp(ly,FLOOR-16,sm(u))-Math.sin(u*3.14)*(30+i%5*9);dot(x,y,GFR[i%3],i%3?2:3);dot(x+2,y+1,GFR[3],1);}}
  // a great stone sun turns over once behind it
  const s=back(span(f,40,92))*(1-span(f,176,200)),R_=60;if(s>0){const a0=lp(3.14,0,sm(span(f,84,124)));for(let i=0;i<20;i++){const a=i*.314+a0;ln(SX+Math.cos(a)*R_*s,FLOOR-56+Math.sin(a)*R_*s,SX+Math.cos(a)*(R_+(i%2?9:20))*s,FLOOR-56+Math.sin(a)*(R_+(i%2?9:20))*s,i%2?PLM[2][2]:GFR[3],i%2?1:3);}disc(SX,FLOOR-56,R_*s,R_*s,PLM[2][2]);disc(SX,FLOOR-56,R_*s-2,R_*s-2,'#06140f');hoop(SX,FLOOR-56,R_*s*.72,R_*s*.72,GFR[4],2);for(let i=0;i<12;i++){const a=i*.5236+a0;disc(SX+Math.cos(a)*R_*s*.86,FLOOR-56+Math.sin(a)*R_*s*.86,2.4,2.4,i%3?GFR[4]:PLM[2][2]);}}drawParts(1);party(()=>({dx:f>=96?-6*(1-span(f,96,126)):0,skew:h=>f>=96?-h*.09*(1-span(f,96,134)):0}));},
 front(f){if(f>=96&&f<136){const z=outC(span(f,96,136));for(const [r,c,w] of [[200,'#ffffff',3],[150,GFR[2],2],[100,PLM[2][1],2]])hoop(SX,FLOOR-48,z*r,z*r*.62,c,w,1-z);hoop(SX,FLOOR+2,z*230,z*21,GFR[1],2,1-z);}
  const n=FOESTAGE(),ex=SX-34,ey=FLOOR-97,k=span(f,140,150)*(1-span(f,180,196));if(k>0){light(ex,ey,40,'100,255,200',.7*k);for(let i=0;i<4;i++){const a=i*1.571,L=(i%2?26:12)*k;ln(ex,ey,ex+Math.cos(a)*L,ey+Math.sin(a)*L,'#ffffff',i%2?1:2,k);}}
  if(f>=150&&f<184){const [jx,jy]=jaw(),q=span(f,150,184);for(let i=0;i<5;i++){const z=outC(cl(q*1.4-i*.1));if(z>0&&z<1)hoop(jx,jy,z*(200-i*24),z*(120-i*16),i%2?GFR[2]:GFR[0],2,1-z,1.7,4.6);}}
  drawParts();bars(span(f,3,22)*(1-span(f,186,204)));if(f>=90&&f<104)flare(f<96?span(f,90,96):1-span(f,96,104),'214,255,236');}};
