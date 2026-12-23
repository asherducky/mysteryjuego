// Fool, Sequence 4. The soul has come apart into Worms of Spirit: pale, see-through, never still.
// a flash that fades while the picture is held still, so it never hangs on the screen
let FLs=0;const flare=(a,c)=>{FLs=VX.stop>0?FLs+1:0;const k=Math.min(.7,a)*Math.max(0,1-FLs/6);if(k>.02)flashAll(k,c);};
const WRM=['#ffffff','#e4f6ff','#a4dcf8','#6c94e4','#4c4cb0','#2a2460'],VELV=['#2a0612','#4c0a1c','#7a1228','#a82038','#d04850'],h01=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v);};
// one worm: head at x,y, facing a, L long
function worm(x,y,a,L,f,sd=0,k=1,z=2){const c=Math.cos(a),s=Math.sin(a),at=i=>{const w=Math.sin(i*.36-f*.36+sd)*(1.6+z*.6)*Math.min(1,i/3);return [x-c*i-s*w,y-s*i+c*w];};
 for(let p=0;p<2;p++)for(let i=L;i>=0;i--){const q=i/L,[X_,Y]=at(i);if(k<1&&!dz(Math.round(X_),Math.round(Y),k))continue;const w=q<.3?z:q<.72?Math.max(1,z-1):1;if(!p)dot(X_-.6,Y+.8,WRM[5],w+1);else dot(X_,Y,WRM[Math.min(4,1+Math.floor(q*4))],w);}dot(x,y,WRM[0],z);if(z>2)dot(x+1,y+1,'#1c1a48');}
// a funnel of worms, with the water they stir up. side 1: the near half, -1: the far half
function vortex(x,y,r,h,f,n,side,k=1,sp=1){const m=Math.round(h/7);for(let i=0;i<m;i++){const lv=i/m,rr=r*(.36+.64*lv)*(1+Math.sin(f*.1+i)*.05),a0=f*.09*sp+i*1.9,Y=y-lv*h;for(let j=0;j<34;j++){const a=a0+j*.075,z=Math.sin(a);if(z*side<0)continue;const X_=x+Math.cos(a)*rr,Y_=Y+z*rr*.22;if(dz(Math.round(X_),Math.round(Y_),k*(1-j/36)))dot(X_,Y_,WRM[j<4?1:j<12?3:4],j<14?2:1);}}
 for(let i=0;i<n;i++){const lv=(i*.618)%1,a=f*(.07+h01(i)*.06)*sp+i*2.4,z=Math.sin(a);if(z*side<0)continue;const rr=r*(.34+.66*lv)*(.85+h01(i,2)*.3);worm(x+Math.cos(a)*rr,y-lv*h+z*rr*.24,Math.atan2(Math.cos(a)*.24,-Math.sin(a)),12+Math.floor(h01(i,3)*15),f,i,k*(side<0?.75:1),i%4?2:3);}}
const mean=()=>FOES.length?FOES.reduce((a,F)=>a+F.x,0)/FOES.length:TX;

// The change itself: his skin is a coat, and the coat comes off.
MOVES.mythform={n:'Mythical Form',seq:4,note:'Light runs along your seams like a coat being unpicked. The hat stays where it was. Everything under it comes apart into worms, and the worms begin to turn.',len:138,
 step(f){if(f>14&&f<52&&f%3===0)spark({x:SX+rnd(-9,9),y:FLOOR-rnd(6,56),vy:-1.2,sway:rnd(6),life:20,cols:WRM});if(f===54){hit(9,10);spray(70,i=>{const a=i*.39,v=rnd(2,7);return {kind:i%3?'streak':'',x:SX,y:FLOOR-32,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8,drag:.93,life:rnd(18,42),cols:WRM};});}
  if(f===96){VX.shake=6;spray(30,i=>({kind:'smoke',x:SX+rnd(-10,10),y:FLOOR+1,vx:rnd(-6,6),vy:rnd(-.4,0),size:6,life:36,back:1,cols:['#8c98d0','#3c3c78']}));}},
 draw(f){const d=span(f,4,30)*(1-span(f,116,136));shade2(.66*d,'6,4,22');bars(d);
  // the shape behind him, far too big, wearing the same hat
  const g=span(f,58,92)*(1-span(f,112,134));if(g>0){for(let i=0;i<11;i++){const a=-2.95+i*.275,L=(70+h01(i)*46)*outC(g),bx=SX+Math.cos(a)*14,by=FLOOR-44;curve(bx,by,bx+Math.cos(a)*L*.7+Math.sin(f*.05+i)*14,by+Math.sin(a)*L*.4,bx+Math.cos(a+Math.sin(f*.04+i*2)*.3)*L,by+Math.sin(a)*L,'#4c4cb0',i%3?4:6,1,g*.75);curve(bx+1,by,bx+1+Math.cos(a)*L*.7+Math.sin(f*.05+i)*14,by+Math.sin(a)*L*.4,bx+1+Math.cos(a+Math.sin(f*.04+i*2)*.3)*L,by+Math.sin(a)*L,'#a4dcf8',2,1,g*.5);}
   const hy=FLOOR-96;for(let j=0;j<30;j++)for(let i=-18;i<=18;i++)if(dz(SX+i,hy-j,g*.6)&&(j<4?Math.abs(i)<=18:Math.abs(i)<=10+(j>26?1:0))){V.fillStyle=j>3&&j<8?'#6c94e4':'#14103a';V.fillRect(SX+i,hy-j,1,1);}}
  light(SX,FLOOR-32,96,'130,180,255',.35*span(f,20,54)*(1-span(f,110,136)));drawParts(1);
  const vk=span(f,56,74)*(1-span(f,124,138)*.5),R_=lp(60,24,outC(span(f,56,100)));if(vk>0)vortex(SX,FLOOR+2,R_,74,f,54,-1,vk,1.8);
  if(f<54){const s=seer(f<10?'idle':f<44?'temple':'raise');shadow(SX);if(f>40)edge(s,SX,FLOOR,WRM[2],1+(f>48?1:0));body(s,SX+(f>40?rnd(-1,1):0),FLOOR);
   for(let i=0;i<7;i++){const q=span(f,14+i*4,26+i*4);if(!q)continue;const x0=SX-8+h01(i)*16,y0=FLOOR-6-h01(i,2)*48,x1=x0+(h01(i,3)-.5)*22,y1=y0-8-h01(i,4)*10;ln(x0,y0,lp(x0,x1,q),lp(y0,y1,q),WRM[0]);ln(x0+1,y0,lp(x0,x1,q)+1,lp(y0,y1,q),WRM[2],1,.6);}}
  else{const s=seer('raise'),k=1-span(f,56,78),bk=span(f,100,122);if(k>0)body(s,SX,FLOOR-10*span(f,54,78),{sil:k>.7?'#ffffff':WRM[2],keep:(i,j,h)=>j<h*.24||dz(i,j,k*1.2-(j/h)*.3)});if(bk>0)body(seer('idle'),SX,FLOOR,{keep:(i,j,h)=>dz(i,j,bk*1.3-(1-j/h)*.3)});if(k<=0&&bk<1){const e=seer('idle');body(e,SX,FLOOR-3-Math.sin(f*.14)*2,{keep:(i,j,h)=>j<h*.2});}}
  if(vk>0)vortex(SX,FLOOR+2,R_,74,f,54,1,vk,1.8);
  if(f>=54&&f<84){const q=outC(span(f,54,84));hoop(SX,FLOOR-32,q*120,q*78,WRM[1],q<.4?2:1,1-q);hoop(SX,FLOOR-32,q*92,q*58,WRM[3],1,1-q);hoop(SX,FLOOR+1,q*150,q*16,WRM[2],2,1-q);warp(SX-q*130,FLOOR-110,q*260,108,(i,j,w)=>{const D=Math.hypot(i-w/2,(j-76)*1.4);return Math.abs(D-q*118)<9?7*(1-q):0;});}
  drawParts();if(f===54||f===55)flare(.8,'225,240,255');}};

// He pulls a thread out of the fog, and there is someone on the end of it.
MOVES.bestowal={n:'Bestowal',seq:4,note:'A jointed wooden puppet comes down out of the fog on threads. You coax one worm out of your chest and let it crawl in behind the blank face. The face fills in. It is yours.',len:128,
 px(){return SX-34>14?SX-34:SX+34;},
 step(f){const P=this.px();if(f===40){VX.shake=3;spray(12,()=>({kind:'smoke',x:P,y:FLOOR,vx:rnd(-3,3),vy:rnd(-.3,0),size:5,life:28,back:1,cols:['#b0b4c4','#606478']}));}if(f===74){hit(6,6);spray(34,i=>({kind:i%2?'streak':'',x:P,y:FLOOR-48,vx:Math.cos(i*.4)*rnd(1,5),vy:Math.sin(i*.4)*rnd(1,4),life:rnd(14,30),cols:i%3?WRM:GOLD}));}
  if(f>74&&f<100&&f%2===0)spark({x:P+rnd(-8,8),y:FLOOR-56+(f-74)*2,vx:rnd(-1.5,1.5),vy:-.6,life:18,cols:WRM});},
 draw(f){const P=this.px(),d=span(f,2,18)*(1-span(f,112,126)),fall=back(span(f,16,40)),y=FLOOR-(1-fall)*130;shade2(.5*d,'8,8,22');fogBank(f,d);drawParts(1);light(P,FLOOR-34,60,'150,200,255',.4*span(f,70,78)*(1-span(f,100,120)));
  shadow(SX);if(f>16)shadow(P,15*span(f,16,40));
  const pose=f<8?'idle':f<42?'raise':f<52?'heart':f<72?'present':f<88?'curl':f<112?'bow':'idle',pp=f<40?'raise':f<76?'heart':f<88?'veil':f<112?'bow':'idle',S=seer(pp),k=span(f,74,100);
  // threads from the fog to every joint
  if(f>=12&&f<118){const cut=1-span(f,108,118);for(const [a,b] of [[-9,-34],[-4,-54],[4,-54],[9,-34],[-4,-6],[5,-6]]){const X1=P+a*1.5+Math.sin(f*.06+a)*4;curve(P+a,y+b,P+a+Math.sin(f*.09+b)*5*(1-fall*.6),y/2,X1,8,'#0b0a12',1,1,cut);curve(P+a+1,y+b,P+a+1+Math.sin(f*.09+b)*5,y/2,X1+1,8,f>74?GOLD[1]:'#8088a8',1,1,cut*.7);}}
  if(f>=14){const jig=f<40?Math.sin(f*.7)*2:0;if(k>0&&k<1)edge(S,P,y,WRM[1],1);body(S,P+jig,y,{sil:'#7a5c3c',keep:(i,j,h)=>j/h>=k});body(S,P+jig,y,{sil:'#a88458',keep:(i,j,h)=>j/h>=k&&(i+j*2)%7<2});body(S,P+jig,y,{sil:'#3a2818',keep:(i,j,h)=>j/h>=k&&[.3,.46,.62,.8].some(q=>Math.abs(j/h-q)<.012)});if(k>0)body(S,P,y,{keep:(i,j,h)=>j/h<k});
   if(k<=0){const h=S.head;disc(P+h[0]+jig,y+h[1],5,5.4,'#d8bc90');disc(P+h[0]+jig-1,y+h[1]-1,3.4,3.6,'#ecd8b0');}else if(k<1)ln(P-16,y-62+k*62,P+16,y-62+k*62,'#ffffff');}
  body(seer(pose),SX,FLOOR);
  // the worm: out of the chest, along the arm, across the gap
  if(f>=44&&f<76){const h=seer('present').far,q=span(f,44,74),A=[SX,FLOOR-36],M=[SX+h[0]*(P<SX?-1:1),FLOOR+h[1]-16],E_=[P,FLOOR-50],at=u=>[(1-u)**2*A[0]+2*u*(1-u)*M[0]+u*u*E_[0],(1-u)**2*A[1]+2*u*(1-u)*(M[1]-14)+u*u*E_[1]],[x,Y]=at(sm(q)),[x2,Y2]=at(sm(Math.max(0,q-.04)));light(x,Y,24,'170,220,255',.6);for(const o of [0,2.1,4.2])worm(x+Math.sin(o+f*.2)*2,Y+Math.cos(o+f*.2)*2,Math.atan2(Y-Y2,x-x2||.01),18,f*1.4,o);disc(A[0],A[1],2+Math.sin(f)*1,2,WRM[1]);}
  if(f>=74&&f<98){const q=outC(span(f,74,98));hoop(P,FLOOR-48,q*34,q*34,WRM[1],q<.5?2:1,1-q);for(let i=0;i<8;i++){const a=i*.785+.2;ln(P+Math.cos(a)*(8+q*18),FLOOR-48+Math.sin(a)*(8+q*18),P+Math.cos(a)*(12+q*34),FLOOR-48+Math.sin(a)*(12+q*34),GOLD[1],1,1-q);}}
  if(f>=88&&f<112){const c=(SX+P)/2;hoop(c,FLOOR+2,46,6,GOLD[2],1,Math.sin(span(f,88,112)*3.14));}
  drawParts();if(f===74)flare(.4,'225,240,255');}};

// ---- the theatre ----
function curtain(k,f){const W_=Math.round(176*k);if(W_>0)for(const m of [0,1])for(let i=0;i<W_;i++){const x=m?VW-1-i:i,v=Math.sin(i*.42+Math.sin(f*.05)*.6)*.5+.5+Math.sin(i*.17)*.2,c=VELV[Math.max(0,Math.min(4,Math.floor(v*3.8+(i>W_-4?1:0))))];V.fillStyle=c;V.fillRect(x,0,1,VH);if(i>W_-3){V.fillStyle=GOLD[i%2+1];V.fillRect(x,0,1,VH);}}}
function valance(k){const y=Math.round(20*k);if(y<1)return;for(let x=0;x<VW;x++){const q=(x%44)/44,h=y-6+Math.round(Math.sin(q*3.14)*8),v=Math.sin(x*.5)*.5+.5;V.fillStyle=VELV[1+Math.floor(v*2.6)];V.fillRect(x,0,1,Math.max(0,h));V.fillStyle=x%3?GOLD[2]:GOLD[0];V.fillRect(x,h,1,2);if(x%44===22){V.fillRect(x-1,h+2,3,4);}}}
function cone(x0,x,w,k,rgb='255,240,190'){for(let y=0;y<FLOOR+4;y++){const q=y/(FLOOR+4),c=lp(x0,x,q),r=lp(3,w,q);V.fillStyle=`rgba(${rgb},${(.2*k*(1-q*.35)).toFixed(3)})`;V.fillRect(Math.round(c-r),y,Math.round(r*2),1);}V.fillStyle=`rgba(${rgb},${.28*k})`;for(let j=-5;j<=5;j++){const r=Math.sqrt(1-(j/5.5)**2)*w;V.fillRect(Math.round(x-r),FLOOR+2+j,Math.round(r*2),1);}}
function crowd(k,f){for(let i=0;i<15;i++){const x=i*25+(i%2)*7,y=VH+18-Math.round(24*k)+(i%3)*3+(Math.sin(f*.25+i*2)>.8?-2:0);disc(x,y,8,9,'#07050d');V.fillStyle='#07050d';V.fillRect(x-13,y+7,26,22);if(i%3===0){V.fillRect(x-9,y-9,18,2);V.fillRect(x-6,y-18,12,10);}else if(i%3===1)disc(x,y-5,9,6,'#07050d');if(Math.sin(f*.07+i*1.9)>-.75){dot(x-3,y,'#e8d8a0');dot(x+3,y,'#e8d8a0');}}}
// the mask that is watching: half laughing, half not
function mask(x,y,r,f,op){for(let j=-r;j<=r*1.25;j++){const w=Math.round(r*Math.sqrt(Math.max(0,1-(j/(j<0?r:r*1.25))**2)));for(let i=-w;i<=w;i++){const L=i<0,ed=Math.abs(i)>w-2;V.fillStyle=ed?(L?'#8a7e6c':'#0a0814'):L?(i<-w*.6?'#c8bca4':'#f4ecd8'):(i>w*.6?'#141026':'#241c40');V.fillRect(x+i,y+j,1,1);}}
 for(const s of [-1,1]){const c=s<0?'#1a1428':'#f4ecd8',ex=x+s*r*.42,ey=y-r*.12;for(let q=0;q<=1;q+=.02){const a=3.3+q*2.8;disc(ex+Math.cos(a)*r*.24,ey+Math.sin(a)*r*.2*s*-1+(s<0?0:-3),1.6,1.6,c);}disc(ex,ey+(s<0?4:-1),2.4,2.4,'#a4dcf8');dot(ex,ey+(s<0?4:-1),'#ffffff',2);}
 const o=Math.max(1,op*r*.5);for(let i=-r*.58;i<=r*.58;i++){const q=1-(i/(r*.58))**2,my=y+r*.55+(i<0?q*r*.16:-q*r*.1);V.fillStyle=i<0?'#701020':'#d04850';V.fillRect(Math.round(x+i),Math.round(my-1),1,Math.round(2+q*o));if(op>.3&&q>.2){V.fillStyle='#05030a';V.fillRect(Math.round(x+i),Math.round(my),1,Math.round(q*o));if(Math.round(i)%6<4){V.fillStyle='#f4ecd8';V.fillRect(Math.round(x+i),Math.round(my),1,2);}}}
 for(const [a,b,c] of [[-1,-.35,VELV[3]],[0,0,GOLD[2]],[1,.35,'#4c4cb0']]){const tx=x+a*r*1.15+Math.sin(f*.09+a)*3,ty=y-r*(a?1.35:1.9);for(let q=0;q<=1;q+=.02){const X_=lp(x+a*r*.45,tx,q)+Math.sin(q*3.14)*a*r*.25,Y=lp(y-r*.72,ty,q);disc(X_,Y,lp(r*.36,1.5,q),lp(r*.22,1.5,q),q>.94?GOLD[0]:c);}disc(tx,ty,3,3,GOLD[1]);dot(tx-1,ty-1,'#ffffff');}}
const card=(x,y,a,s,i)=>{const c=Math.cos(a),q=Math.sin(a),w=Math.abs(Math.cos(a*1.7+i))*s+.6;for(let u=-w;u<=w;u+=.8)for(let v=-s*1.45;v<=s*1.45;v+=.8){const X_=x+c*u-q*v,Y=y+q*u+c*v,ed=Math.abs(u)>w-1.2||Math.abs(v)>s*1.45-1.2;dot(X_,Y,ed?'#ffffff':Math.abs(u)+Math.abs(v)<s*.6?(i%2?'#c02038':'#181430'):'#efe6d0');}};
MOVES.grandshow={n:'Grand Performance',seq:4,note:'The fog becomes a theatre. Footlights, velvet, a full house of eyes. Act one is cards, act two is fire, and in act three the mask above the stage leans down and laughs.',len:236,
 step(f){const M=mean(),Y=FLOOR-MID;if(f>=88&&f<118&&f%2===0)spray(1,()=>({kind:'scrap',x:rnd(40,VW),y:rnd(20,60),vx:rnd(-1,1),vy:rnd(.4,1.4),sway:rnd(6),life:50,cols:['#ffffff','#e8e0cc']}));
  if(f===112){hit(6,8);for(const F of FOES)spray(24,()=>({kind:'streak',x:F.x,y:Y,vx:rnd(-6,6),vy:rnd(-3.4,3.4),drag:.92,life:rnd(12,24),cols:['#ffffff','#fce08c','#c02038']}));}
  if(f===138){hit(7,10);for(const F of FOES)spray(26,()=>({x:F.x+rnd(-12,12),y:FLOOR,vx:rnd(-2,2),vy:rnd(-7,-2),g:.1,size:3,life:rnd(20,44),cols:FIRE}));}if(f>138&&f<160)for(const F of FOES)spark({x:F.x+rnd(-14,14),y:FLOOR-rnd(60),vy:-2.4,sway:rnd(6),life:22,cols:FIRE});
  if(f===176){hit(14,16);spray(90,i=>({kind:i%3?'scrap':'streak',x:M+rnd(-30,30),y:Y,vx:rnd(-8,8),vy:rnd(-7,2),g:i%3?.12:0,drag:.95,sway:rnd(6),floor:1,life:rnd(34,70),cols:[['#e04858'],['#fce08c'],['#a4dcf8'],['#ffffff']][i%4]}));}},
 draw(f){const M=mean(),MM=lp(SX,Math.min(...FOES.map(F=>F.x-F.w*.5),TX),.52),on=span(f,8,30)*(1-span(f,214,234)),op=f<20?span(f,0,20):f<46?1-sm(span(f,28,46))*.84:f<206?.16:f<218?lp(.16,1,sm(span(f,206,216))):1-span(f,220,236);
  if(f>=20&&f<216){shade2(.8,'10,6,18');for(let x=0;x<VW;x+=9){V.fillStyle=(x/9)%2?'#3a2418':'#442c1c';V.fillRect(x,FLOOR-8,9,VH);V.fillStyle='#24140e';V.fillRect(x,FLOOR-8,1,VH);}V.fillStyle='#1a1026';V.fillRect(0,0,VW,FLOOR-8);for(let i=0;i<VW;i+=2)if(Math.sin(i*.12)>.1){V.fillStyle='#221432';V.fillRect(i,0,1,FLOOR-8);}V.fillStyle='#0c0814';V.fillRect(0,FLOOR-9,VW,1);
   const mk=span(f,96,120),up=f>=164?outC(span(f,164,176)):0;   // the mask comes out of the dark, then leans in
   if(mk>0&&f<204){const r=Math.round(lp(26,52,up)*(1-span(f,192,204)*.4)),my=lp(-50,46,sm(mk))+up*22;light(MM,my+10,96,'120,90,200',.4*mk);if(up>0)for(let i=0;i<14;i++){const a=i*.449+f*.02;ln(MM+Math.cos(a)*r*1.3,my+Math.sin(a)*r*1.3,MM+Math.cos(a)*190,my+Math.sin(a)*190,i%2?'#4c1a60':'#7a1228',2,up*.5);}
    for(let i=0;i<10;i++)worm(MM+Math.cos(f*.05+i*.63)*(r*1.5),my+Math.sin(f*.05+i*.63)*r*1.1,f*.05+i*.63+1.57,13,f,i,mk*.8);mask(Math.round(MM),Math.round(my),r,f,f<150?.15+.1*Math.sin(f*.3):f<164?.3:up*1.1);}
   drawParts(1);
   for(let i=0;i<16;i++){const k=span(f,30+i,36+i);if(k){const x=11+i*22;disc(x,FLOOR+9,4,2.4,'#5a4020');disc(x,FLOOR+8,2.6,1.8,k<1?'#ffffff':'#ffe8a0');light(x,FLOOR+2,20,'255,200,110',.28*k);}}
   const s2=span(f,60,74);cone(SX-40,SX,20,span(f,40,46)*(f<206?1:0));if(s2>0)for(const F of FOES)cone(F.x+50,F.x,19*Math.max(1,F.w/40),s2*(Math.sin(f*2.1)>-.95?1:.4));
   shadow(SX);
   // threads jerk them into place, and they dance whether they like it or not
   FOES.forEach((F,i)=>{const up_=outC(span(f,72,86))*(1-inC(span(f,168,176))),j=f<112?Math.sin(f*.5+i*2)*3*up_:f<138?Math.max(0,1-(f-112)/14)*12:f<164?Math.sin(f*.8+i)*2:0,x=F.x+j,y=FLOOR-up_*12,wh=[112,138,176].some(t=>f>=t&&f<t+3),sq=f>=176?Math.max(0,1-(f-176)/12):0;shadow(F.x,Math.max(12,F.w*.3));
    if(f>=66&&f<176)for(const q of [-.4,-.15,.15,.4]){curve(x+q*F.w,y-F.h*(.9-Math.abs(q)),x+q*F.w*1.6+Math.sin(f*.2+q*9)*3,40,x+q*F.w*2,0,'#0b0a12',1,span(f,66,74));curve(x+q*F.w+1,y-F.h*(.9-Math.abs(q)),x+q*F.w*1.6+1+Math.sin(f*.2+q*9)*3,40,x+q*F.w*2+1,0,GOLD[1],1,span(f,66,74),.7);}
    if(f>=138&&f<166)flames(F.x,FLOOR+3,Math.max(14,F.w*.34),F.h*1.15*outC(span(f,138,144))*(1-span(f,152,166)),f,1);
    foe(x,y,{sil:wh?'#ffffff':f>=138&&f<150?'#401420':null,skew:h=>j*h*.02+sq*Math.sin(h*.4)*3},i);
    if(f>=138&&f<162){const q=span(f,138,162);for(const o of [-1,1])flames(F.x+o*F.w*.3,FLOOR+5,6,F.h*.7*(1-q),f+o*9,1);}});
   const p=f<30?'idle':f<62?'bow':f<76?'snap':f<92?'fan':f<100?'wind':f<116?'throwB':f<128?'present':f<150?'raise':f<166?'curl':f<178?'over':f<206?'bow':'idle';body(seer(p),SX,FLOOR);
   // act one: a whole deck, all at once
   if(f>=78&&f<122)for(let i=0;i<34;i++){const t0=84+i*.5,q=span(f,t0,t0+26);if(f<t0){const a=i*.37+f*.08,r=span(f,78,86)*26;card(SX+Math.cos(a)*r,FLOOR-40+Math.sin(a)*r*.7,a,2.2,i);continue;}if(q>=1)continue;const F=FOES[i%Math.max(1,FOES.length)]||{x:TX,h:HT},X_=lp(SX,F.x+70,q),Y=lp(FLOOR-40,FLOOR-F.h*(.15+h01(i)*.8),q)-Math.sin(q*3.14)*(14+h01(i,2)*42);card(X_,Y,f*.3+i,2.8,i);for(let d=4;d<16;d+=2)dot(X_-d,Y+d*.1,d<9?'#ffffff':'#fce08c');}
   if(f>=112&&f<126)for(const F of FOES){const q=span(f,112,126);for(let i=0;i<4;i++)crescent(F.x,FLOOR-F.h*.5,F.h*.5,-2.6+i*.9,-.6+i*.9,5*(1-q),['#ffffff','#fce08c','#c02038'],1-q);}
   // act three
   if(f>=168&&f<204){const q=outC(span(f,176,204)),y=FLOOR-MID;if(f<176){const k=span(f,168,176);for(const m of [-1,1]){V.save();V.translate(Math.round(M+m*lp(120,26,inC(k))),Math.round(y-26));V.rotate(m*1.2);V.scale(2,2);HAND(0,-8,[.2,.2,.2,.2],-m);V.restore();}}
    else{for(const [r,c,w] of [[150,'#ffffff',3],[120,'#fce08c',2],[90,'#d04850',2],[176,'#a4dcf8',1]])hoop(M,y,q*r,q*r*.62,c,w,1-q);for(let i=0;i<22;i++){const a=i*.2856,r0=20+q*60,r1=30+q*(120+h01(i)*70);ln(M+Math.cos(a)*r0,y+Math.sin(a)*r0*.7,M+Math.cos(a)*r1,y+Math.sin(a)*r1*.7,i%3?'#fce08c':'#ffffff',i%3?1:2,1-q);}warp(M-q*150,20,q*300,FLOOR-20,(i,j,w)=>{const D=Math.hypot(i-w/2,(j-y+20)*1.5);return Math.abs(D-q*140)<11?9*(1-q):0;});}}
   crowd(span(f,34,56)*(1-span(f,206,214)),f);drawParts();
   if(f>=112&&f<122||f>=138&&f<148){const c=f<126?'I':'II',q=span(f,f<126?112:138,f<126?122:148);V.globalAlpha=1-q;V.font='bold 22px Georgia,serif';V.textAlign='center';V.fillStyle='#0b0a12';V.fillText(c,M+1,43);V.fillStyle='#fce08c';V.fillText(c,M,42);V.globalAlpha=1;}
   if(f>=176&&f<180)flare(.95-(f-176)*.22,'255,246,224');}
  else{shadow(SX);FOES.forEach((F,i)=>{shadow(F.x);foe(F.x,FLOOR,{},i);});body(seer(f<20?'raise':'idle'),SX,FLOOR);}
  curtain(op,f);valance(on);}};

// In the form: everything he is goes over them at once.
MOVES.wormtide={n:'Tide of Worms',seq:4,note:'You let go of the last of your shape. The vortex stands up as tall as the sky, falls on them like a wave, tightens, and goes quiet.',len:160,
 step(f){const M=mean();if(f===30)spray(40,i=>({kind:'streak',x:SX,y:FLOOR-30,vx:Math.cos(i*.4)*rnd(1,5),vy:-rnd(1,6),life:24,cols:WRM}));if(f>=58&&f<104&&f%2===0)spray(3,()=>{const a=rnd(6.28);return {kind:'streak',x:M+Math.cos(a)*110,y:FLOOR-40+Math.sin(a)*60,vx:-Math.cos(a)*6-Math.sin(a)*4,vy:-Math.sin(a)*3+Math.cos(a)*3,drag:1,life:15,cols:[WRM[4],WRM[3],WRM[2],'#ffffff']};});
  if(f===106){hit(16,16);spray(100,i=>{const a=i*.63,v=rnd(3,11);return {kind:i%4?'streak':'',x:M,y:FLOOR-MID,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,drag:.93,life:rnd(18,46),cols:WRM};});}},
 draw(f){const M=mean(),d=span(f,4,28)*(1-span(f,136,158)),go=sm(span(f,40,68)),X_=lp(SX,M,go),big=span(f,12,50),shut=inC(span(f,92,106)),R_=lp(16,Math.max(72,...FOES.map(F=>Math.abs(F.x-M)+F.w*.6+14)),big)*(1-shut*.94),H_=lp(56,150,big)*(1-shut*.7),k=f<106?span(f,6,18):0,n=Math.round(lp(24,110,big));shade2(.72*d,'4,3,18');bars(d);
  light(X_,FLOOR-50,120,'110,150,255',.42*k);drawParts(1);hoop(X_,FLOOR+2,R_,R_*.16,WRM[3],1,.7*k);hoop(X_,FLOOR+2,R_*.7,R_*.11,WRM[4],1,.7*k);
  if(k)vortex(X_,FLOOR+2,R_,H_,f,n,-1,k,1.5+big+shut*3);shadow(SX);
  const me=f<6?1:f<30?1-span(f,8,28):span(f,122,146);if(me>0)body(seer(f<30?'raise':'idle'),SX,FLOOR,{sil:me<.95?WRM[2]:null,keep:(i,j,h)=>dz(i,j,me*1.25-(f<30?1-j/h:j/h)*.25)});
  FOES.forEach((F,i)=>{const in_=span(f,62,76)*(f<106?1:0),pull=shut*(M-F.x)*.35,kb=f>=106?(1-sm(span(f,118,140)))*Math.sign(F.x-M||1)*10*outC(span(f,106,114)):0;shadow(F.x+pull+kb);foe(F.x+pull+kb+(in_?rnd(-1.5,1.5):0),FLOOR-in_*9*(1-shut),{sil:f>=106&&f<111?'#ffffff':in_>.4?'#1c1a48':null,skew:h=>in_*Math.sin(h*.13+f*.4)*4},i);});
  if(k)vortex(X_,FLOOR+2,R_,H_,f,n,1,k,1.5+big+shut*3);
  // eyes open in the wall of it
  if(f>=72&&f<100)for(let i=0;i<7;i++){const q=Math.sin(span(f,72+i*2,98)*3.14);if(q<=0)continue;const x=M+(h01(i,5)-.5)*R_*1.7,y=FLOOR-22-h01(i,6)*88;disc(x,y,9,5.5*q,'#0a0820');disc(x,y,7.4,4.4*q,'#e4f6ff');disc(x,y,3,4*q,'#6c94e4');disc(x,y,1.3,3.4*q,'#0a0820');}
  if(f>=100&&f<106){const q=span(f,100,106);disc(M,FLOOR-MID,lp(20,3,q),lp(20,3,q),'#ffffff');ln(M-170*(1-q),FLOOR-MID,M+170*(1-q),FLOOR-MID,'#ffffff',2);}
  if(f>=106&&f<140){const q=outC(span(f,106,140)),y=FLOOR-MID;for(const [r,c,w] of [[180,'#ffffff',3],[140,WRM[2],2],[100,WRM[3],2]])hoop(M,y,q*r,q*r*.58,c,w,1-q);hoop(M,FLOOR+2,q*190,q*20,WRM[1],2,1-q);for(let i=0;i<12;i++)ln(M+Math.cos(i*.524)*q*40,y+Math.sin(i*.524)*q*26,M+Math.cos(i*.524)*q*170,y+Math.sin(i*.524)*q*110,WRM[i%3],i%2?1:2,1-q);warp(M-q*160,16,q*320,FLOOR-16,(i,j,w)=>{const D=Math.hypot(i-w/2,(j-y+16)*1.6);return Math.abs(D-q*150)<12?10*(1-q):0;});
   for(let i=0;i<30;i++){const a=i*.21+1,r=q*(50+h01(i)*130);worm(lp(M+Math.cos(a)*r,SX,span(f,120,140)),FLOOR-MID+Math.sin(a)*r*.6,a+(f>120?3.14:0),9,f,i,1-span(f,126,140));}}
  drawParts();if(f>=106&&f<110)flare(.95-(f-106)*.22,'232,244,255');}};

// In the form: the basic attack. Whatever he was holding, they are holding now.
MOVES.wormlash={n:'Worm Lash',seq:4,note:'Your sleeve empties into a rope of worms, and the rope has your weapon in its teeth.',len:66,
 step(f){if(f===28){hit(6,6);spray(26,()=>({kind:'streak',x:TX,y:FLOOR-MID,vx:rnd(-2,7),vy:rnd(-3.5,3.5),life:rnd(10,22),cols:WRM}));}},
 draw(f){const p=f<4?'idle':f<18?'wind':f<44?'throwB':'idle',s=seer(p),h=seer('throwB').near,x0=SX+h[0],y0=FLOOR+h[1],q=f<18?0:f<28?outC(span(f,18,28)):1-sm(span(f,36,54)),kb=f>=28?12*(1-span(f,28,48)):0;shade2(.3*Math.sin(span(f,2,60)*3.14),'6,4,22');shadow(SX);shadow(TX+kb);foe(TX+kb,FLOOR,{sil:f>=28&&f<31?'#ffffff':null,skew:v=>-kb*v*.012});body(s,SX,FLOOR);
  if(q>0)for(let i=0;i<9;i++){const o=(i-4)*2.2,x1=lp(x0,TX,q),y1=lp(y0,FLOOR-MID+(i-4)*4,q),m=26*Math.sin(f*.3+i*.8)*(1-q*.6);curve(x0,y0,(x0+x1)/2,(y0+y1)/2-14+m+o,x1,y1,WRM[2+i%3],i%3?1:2);worm(x1,y1,0,10,f*1.6,i);}
  if(f>=28&&f<44){const k=span(f,28,44);crescent(TX-4,FLOOR-MID,HT*.42,2.4,-.6,8*(1-k),['#ffffff','#a4dcf8','#4c4cb0'],1-k*k);hoop(TX,FLOOR-MID,outC(k)*34,outC(k)*34,WRM[1],1,1-k);}drawParts();}};
