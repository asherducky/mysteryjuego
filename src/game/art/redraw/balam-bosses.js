// ===== The two lords of East Balam. Each form is painted once, large, and its standing loop is that picture gently bent =====
// BIGB[id]: F frames, form(e) which picture fits the fight, art{form:{z pixel size, rate, make() the picture, bend(x,y,a) where a pixel comes from}}
const BIGB={},BBG={},BBS={},BBF=12,bbGrid=(id,k)=>BBG[id+k]||(BBG[id+k]=BIGB[id].art[k].make());
function bbFrame(id,k,f){const S=bbGrid(id,k),h=S.length,w=S[0].length,a=f/BBF*6.2832,b=BIGB[id].art[k].bend,P=5,g=[];for(let y=-P;y<h;y++){const r=[];for(let x=-P;x<w+P;x++){const [i,j]=b(x,y,a),R=S[Math.round(j)];r.push(R&&R[Math.round(i)]||null);}g.push(r);}return g;}
const bbSprite=(id,k,f)=>{const q=id+k+f;if(BBS[q])return BBS[q];const g=bbFrame(id,k,f);return BBS[q]={d:{w:g[0].length,h:g.length,lift:0,c:[]},n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};
const bbForm=u=>{const e=u.key&&B&&B.E&&B.E[u.key];return BIGB[u.redraw].form(e||{fx:{}});},bbNow=(u,k)=>Math.floor(t*BIGB[u.redraw].art[k].rate)%BBF;
const BBWARM=[];
function bigBoss(id,n,w,h,o){BIGB[id]=o;const first=Object.keys(o.art)[0];NEWART[id]={n,k:1,w,h,hi:1,scene:'chapel',draw:()=>bbGrid(id,first),pick:u=>{const k=u.key?bbForm(u):first;if(u.key){u.px=o.art[k].z;
  if(BBWARM.of!==id){BBWARM.of=id;BBWARM.length=0;for(const q of Object.keys(o.art).reverse())for(let i=0;i<BBF;i++)BBWARM.push([id,q,i]);}if(BBWARM.length)bbSprite(...BBWARM.pop());}return bbSprite(id,k,u.key?bbNow(u,k):0);}};}
// a smooth line through [x,y,radius] points
const smoothPath=(P,n=8)=>{const o=[],at=i=>P[Math.max(0,Math.min(P.length-1,i))];for(let i=0;i<P.length-1;i++)for(let j=0;j<n;j++){const u=j/n,A=at(i-1),B_=at(i),C=at(i+1),D=at(i+2);o.push([0,1,2].map(k=>.5*(2*B_[k]+(C[k]-A[k])*u+(2*A[k]-5*B_[k]+4*C[k]-D[k])*u*u+(3*B_[k]-A[k]-3*C[k]+D[k])*u*u*u)));}o.push(P[P.length-1]);return o;};
const LINEN=['#3c3428','#6e6048','#a89670','#d4c49a','#f4ead0'],PGOLD=['#4a2c08','#8c5a14','#cc9430','#f4cc5c','#fffac8'],LAPIS=['#0c1438','#1a2c68','#2c4ca0','#5c84d8','#b8d0ff'],ROSE=['#30040c','#6c0c1c','#b01c30','#e84850','#ffb0a0'],HOLLOW='#0a0710',TOMBG='#80ffc8';
// a limb wound in linen: the wraps cross it, and one end always comes loose
function wound(p,P,R=LINEN,o={}){p.limb(P,R,{round:o.round||3});const L=smoothPath(P,6);for(let i=2;i<L.length-1;i+=2){const [x,y,r]=L[i],[a,b]=L[i+1],l=Math.hypot(a-x,b-y)||1,nx=-(b-y)/l,ny=(a-x)/l,s=(i%4?.5:-.35)*r;p.line(x+nx*r*.9+(a-x)/l*s,y+ny*r*.9+(b-y)/l*s,x-nx*r*.9-(a-x)/l*s,y-ny*r*.9-(b-y)/l*s,R[i%6?1:0],1);}}
function strand(p,x,y,L,w,s,R=LINEN){let on=0;const W_=Math.max(2,Math.round(w*1.5));for(let i=0;i<=L;i++){const q=i/L,cx=x+Math.sin(q*5.5+s)*(2+q*7)+Math.sin(s*3)*q*8,tw=Math.sin(q*6+s*2),n=Math.max(1,Math.round(W_*(.45+.55*Math.abs(tw)))),X_=Math.round(cx-n/2),Y=Math.round(y+i);
  if(i>L-4&&(i+Math.round(s*5))%2){p.px([[X_+(i%3),Y]],R[1]);continue;}p.px([[X_-1,Y],[X_+n,Y]],'#0b0a12');for(let k=0;k<n;k++)p.px([[X_+k,Y]],tw>0?R[k===0?4:k===n-1?2:3]:R[k===0?2:1]);if(i%6===5)p.px([[X_+(n>>1),Y]],R[1]);}}
function palm(p,x,y,a,s,R=LINEN,open=1){for(let i=0;i<5;i++){const b=a+(i-2)*.36*open,L=[6,9,10,9,6][i]*s,b2=b+(i<2?.25:-.12);p.limb([[x,y,2.2*s],[x+Math.cos(b)*L*.6,y+Math.sin(b)*L*.6,1.7*s],[x+Math.cos(b2)*L*1.15,y+Math.sin(b2)*L*1.15,.8*s]],R,{round:2});}p.ell(x,y,3.6*s,3.4*s,R,{round:3});}
const rose=(p,x,y,r)=>{p.ell(x,y,r,r*.92,ROSE,{round:r*.8});for(let i=0;i<3;i++){const a=i*2.1;for(let j=0;j<7;j++)p.px([[Math.round(x+Math.cos(a+j*.3)*r*(.75-j*.09)),Math.round(y+Math.sin(a+j*.3)*r*(.7-j*.09))]],ROSE[j<4?1:4]);}p.px([[Math.round(x),Math.round(y)]],ROSE[0]);};
// the gold mask in its striped cloth, facing left
function pmask(p,x,y,k,o={}){const q=L=>L.map(([a,b])=>[x+a*k,y+b*k]);
 p.poly(q([[-7,-15],[3,-18],[13,-13],[18,0],[20,17],[12,19],[8,8],[-9,8],[-12,17],[-17,16],[-14,0]]),LAPIS,{round:5});for(let i=0;i<9;i++){const b=-13+i*3.6;p.line(x+(10+i*.4)*k,y+b*k,x+(16+Math.min(3,i*.5))*k,y+(b+4)*k,PGOLD[i%2?2:3],Math.max(1,Math.round(k)),1);p.line(x-(12+i*.4)*k,y+(b+5)*k,x-(15+i*.1)*k,y+(b+8)*k,PGOLD[2],1);}
 for(let i=0;i<8;i++){p.line(x+(12+i*.2)*k,y+(-8+i*3.4)*k,x+(17+i*.2)*k,y+(-7+i*3.4)*k,PGOLD[3],1);}
 p.poly(q([[-10,-11],[2,-13],[8,-8],[9,3],[4,12],[-4,14],[-9,9],[-12,0]]),PGOLD,{round:6});p.line(x-11*k,y-9*k,x+8*k,y-10*k,PGOLD[4]);p.line(x-10*k,y-11*k,x+7*k,y-12*k,LAPIS[2]);
 for(const [a,b] of [[-7,-3],[3,-3]]){p.ell(x+a*k,y+b*k,2.7*k,1.6*k,HOLLOW,{seam:0});p.line(x+(a-3)*k,y+(b-2.6)*k,x+(a+3)*k,y+(b-2.8)*k,LAPIS[0]);p.line(x+(a+2.4)*k,y+b*k,x+(a+4)*k,y+(b+1.4)*k,LAPIS[0]);p.ell(x+(a-.3)*k,y+b*k,Math.max(.8,1.1*k),Math.max(.8,1.1*k),TOMBG,{seam:0});}
 p.line(x-3.6*k,y-3*k,x-5*k,y+3*k,PGOLD[1]);p.line(x-5*k,y+3*k,x-2*k,y+3.4*k,PGOLD[1]);if(o.open){p.ell(x-3*k,y+8.4*k,3*k,2.6*k,HOLLOW,{seam:0});}else p.line(x-6*k,y+7*k,x+0*k,y+7*k,PGOLD[0]);
 p.poly(q([[-5,13],[-1,13],[-1.6,22],[-5,21]]),LAPIS,{round:2});p.limb(q([[-3,-12],[-6,-17],[-4,-21],[-9,-22]]).map(([a,b],i)=>[a,b,(2.2-i*.35)*k]),PGOLD,{round:2});p.px([[Math.round(x-9*k),Math.round(y-22*k)]],'#ff4050');
 if(o.crack){for(const L of [[[4,-12],[2,-6],[6,-1],[3,6],[5,11]],[[2,-6],[-2,-8]],[[6,-1],[9,-3]]])for(let i=1;i<L.length;i++){p.line(x+L[i-1][0]*k,y+L[i-1][1]*k,x+L[i][0]*k,y+L[i][1]*k,HOLLOW);p.line(x+L[i-1][0]*k+1,y+L[i-1][1]*k,x+L[i][0]*k+1,y+L[i][1]*k,TOMBG);}}}
bigBoss('banprince','The Bandaged Prince',80,120,{form:e=>e.shed?'myth':'man',art:{
 man:{z:3,rate:6,make(){const p=shift(Painter(80,120),0,8),c=LINEN,d=DIM(c);
  // strings go up from him, if you look
  for(const [a,b] of [[22,40],[56,42],[40,8]])for(let y=0;y<b;y+=2)p.px([[a+(y%4?0:0),y]],ROSE[2]);
  for(const [x,y,L,s] of [[58,60,40,1],[50,72,34,3],[64,48,30,5]])strand(p,x,y,L,2.2,s,d);
  wound(p,[[46,66,7],[50,86,5.4],[49,104,4.4]],d);p.poly([[43,102],[53,102],[54,109],[40,109]],d,{round:2});wound(p,[[34,66,7.4],[30,86,5.8],[30,104,4.8]]);p.poly([[22,103],[35,102],[36,109],[19,109]],c,{round:2});
  wound(p,[[54,40,6],[62,54,4.6],[56,66,3.8]],d);
  p.poly([[25,36],[40,31],[56,36],[56,50],[50,66],[30,67],[25,50]],c,{round:8});for(let i=0;i<8;i++){const y=42+i*3.4;p.line(27,y+(i%2?3:0),53,y+(i%2?0:3),c[i%3?1:0],1);}p.poly([[42,46],[47,49],[45,57],[40,54]],HOLLOW,{seam:0});
  // collar, belt and the red cloth of a house that no longer exists
  p.poly([[24,37],[40,33],[57,37],[53,46],[40,50],[27,46]],LAPIS,{round:4});for(let i=0;i<9;i++)p.ell(27+i*3.3,42+Math.sin(i/8*3.14)*5,1.4,1.6,i%2?PGOLD:ROSE,{round:1,seam:0});p.poly([[29,62],[52,61],[52,67],[29,68]],PGOLD,{round:2});p.poly([[34,67],[45,67],[47,94],[40,98],[33,93]],ROSE,{round:4});p.line(40,69,40,94,PGOLD[3]);for(let i=0;i<4;i++)p.line(35,73+i*6,45,73+i*6,ROSE[0]);
  rose(p,47,48,5);pmask(p,40,21,1.02);
  // the crook, and a hand that has not let go of it since the funeral
  p.limb([[13,108,1.6],[14,60,1.6],[14,26,1.6],[11,16,1.6],[5,15,1.5],[3,21,1.4],[6,25,1.2]],PGOLD,{round:1.6});for(let y=30;y<106;y+=7)p.line(12,y,16,y,LAPIS[2]);wound(p,[[27,40,6.4],[17,53,5],[14,50,3.6]]);for(let i=0;i<4;i++)p.limb([[17,47+i*2.6,1.5],[11.5,47.5+i*2.6,1.4]],c,{round:1});
  strand(p,21,58,26,1.8,2);return p.done();},
  bend(x,y,a){const by=y<74?.5+Math.sin(a)*.5:0,low=Math.max(0,(y-50)/60),loose=x>54||x>16&&x<24&&y>58&&y<100?1:0;return [x-Math.sin(a-y*.09)*(2.2*low*loose),y-Math.round(by)];}},
 myth:{z:2,rate:8,make(){const W=196,H=176,p=shift(Painter(W,H),4,14),c=LINEN,d=DIM(c),dd=DIM(d);
  for(const [a,b] of [[30,26],[62,8],[96,20],[128,14],[160,40]])for(let y=0;y<b+30;y+=2)p.px([[a,y]],ROSE[y%6?1:3]);
  // the back of it: linen that never ends, and hands at the ends of it
  for(const [P,h] of [[[[100,60,9],[132,40,7],[152,16,5]],[-1,1.1]],[[[104,72,9],[146,62,7],[172,44,5]],[-.5,1]],[[[104,90,10],[144,98,7],[174,88,5]],[.1,1]],[[[72,58,8],[62,26,6],[82,8,4.4]],[-1.3,1]]]){wound(p,P,dd,{round:5});const e=P[P.length-1];palm(p,e[0],e[1],h[0],h[1],dd);}
  for(let i=0;i<9;i++)strand(p,84+i*9,96+((i*5)%4)*6,38+((i*7)%5)*5,3.2,i*1.7,i%2?d:dd);
  p.poly([[62,58],[86,44],[112,52],[126,76],[122,104],[104,128],[84,146],[92,120],[72,110],[58,86]],d,{round:14});for(let i=0;i<13;i++)p.line(62+i*3,62+i*6,118-i*1.5,56+i*6,i%2?c[1]:c[0],1);
  // the chest stands open like a cupboard. There is a rose in it, and nothing else
  p.poly([[66,66],[84,58],[98,66],[100,86],[88,100],[72,94],[64,80]],HOLLOW,{seam:c[4]});for(let i=0;i<4;i++){p.limb([[66,68+i*7,2.4],[74,65+i*8,2],[79,68+i*8,.8]],IVORY,{round:2});p.limb([[100,68+i*7,2.4],[93,65+i*8,2],[89,68+i*8,.8]],IVORY,{round:2});}rose(p,84,80,9.5);for(const [a,b] of [[74,90],[92,92],[84,97]])p.limb([[84,86,1.2],[a,b,.9],[a+(a>84?4:-4),b+12,.5]],RAMP('#3c6a34'),{round:1});
  // the front arms
  wound(p,[[104,66,9],[118,92,7.4],[108,120,5.4]],c,{round:5});palm(p,106,125,1.7,1.3);
  wound(p,[[66,62,9],[42,82,7.4],[20,104,5]],c,{round:5});palm(p,16,109,2.3,1.45);wound(p,[[64,56,8],[36,54,6.6],[16,34,4.8]],c,{round:5});palm(p,13,29,-2.2,1.45);
  for(const [x,y,L,s] of [[50,76,44,1],[70,104,48,3],[60,92,34,5],[96,122,34,2]])strand(p,x,y,L,3,s);
  pmask(p,60,36,1.75,{open:1,crack:1});
  for(const [x,y,r] of [[136,132,3],[152,118,2],[40,132,2.4],[24,140,1.8]])p.poly([[x-r,y],[x,y-r*1.4],[x+r,y],[x,y+r]],PGOLD,{round:2});return p.done();},
  bend(x,y,a){const far=Math.max(0,(x-104)/80),low=Math.max(0,(y-100)/60),left=Math.max(0,(48-x)/48);return [x-Math.sin(a-y*.07)*2.6*low,y-Math.sin(a-x*.045)*3.4*far-Math.sin(a+1+x*.05)*3*left-Math.sin(a)];}}}});
// The Decaying Feathered Serpent. st 0: old and mouldering. 1: coming apart. 2: bones, and a lamp's light where the rest was
const SFLESH=[['#06180f','#103c28','#22704a','#4ea878','#b4e8bc'],['#0e1410','#28382a','#4a5c3c','#7e8a58','#c8cc98']],SFIRE=['#083828','#14785c','#38c898','#a0ffd8','#ffffff'],SFEAT=[[['#0a2c20','#14583c','#289460','#70d0a0','#e0ffe0'],['#4a0c14','#8c1c24','#d0403c','#ff8c68','#ffe0b8'],PGOLD],[['#141c18','#2c4034','#506850','#8c9c78','#d0d8b0'],['#2c1014','#5c2424','#8c4838','#b88058','#e0c8a0'],['#2c2414','#5c4a24','#8c7840','#bca868','#e8dcb0']]];
function serpentPic(st){const W=204,H=172,p=shift(Painter(W+26,H+16),0,16),c=SFLESH[Math.min(1,st)],d=DIM(c),bone=IVORY,FE=SFEAT[Math.min(1,st)],h=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5;return v-Math.floor(v);};
 const feather=(x,y,a,L,w,R,seed)=>{if(st===1&&h(seed)<.34){L*=.42;}const X_=x+Math.cos(a)*L,Y=y+Math.sin(a)*L,mx=x+Math.cos(a-.1)*L*.55,my=y+Math.sin(a-.1)*L*.55;
  if(st===2){p.limb([[x,y,w*.3],[mx,my,w*.72],[X_,Y,.7]],h(seed)>.5?SFIRE.slice(0,4).concat('#d0fff0'):['#04201a','#0c4a3a','#1c8468','#50c8a0','#b0ffe0'],{round:3});p.line(x,y,X_,Y,bone[3],1);for(let i=3;i<8;i+=2){const q=i/8;p.line(x+(X_-x)*q,y+(Y-y)*q,x+(X_-x)*q+Math.cos(a+.8)*w*.8,y+(Y-y)*q+Math.sin(a+.8)*w*.8,SFIRE[1],1);}return;}
  p.limb([[x,y,w*.55],[mx,my,w],[X_,Y,w*.25]],R,{round:Math.max(2,w*.8)});p.line(x,y,X_-Math.cos(a)*3,Y-Math.sin(a)*3,R[0],1);for(let i=4;i<9;i++){const q=i/9;p.line(x+(X_-x)*q,y+(Y-y)*q,x+(X_-x)*q+Math.cos(a+.9)*w*.8,y+(Y-y)*q+Math.sin(a+.9)*w*.8,R[i%2?1:3],1);}};
 const wing=(x,y,a0,a1,n,L,far)=>{for(let i=0;i<n;i++){const q=i/(n-1);feather(x+q*7,y+q*9,a0+(a1-a0)*q,L*(.78+.3*Math.sin(q*2.7)),5.2,far?DIM(FE[i%4===2?1:0]):FE[i%4===2?1:0],i+(far?40:0));}for(let i=0;i<n-2;i++){const q=i/(n-3);feather(x+q*6,y+q*8,a0+.12+(a1-a0-.2)*q,L*.52,4.6,far?DIM(FE[1]):FE[i%2?1:2],i+(far?70:20));}};
 const T=smoothPath([[196,96,1],[199,118,3.4],[186,140,6.4],[156,154,9],[112,158,11],[68,154,12],[42,138,12],[52,120,12],[88,116,12.6],[126,118,13],[146,104,13],[138,84,12.6],[112,74,12],[92,60,11],[88,42,10],[82,30,9]],7);
 const body=(a,b,R)=>{const L=T.slice(a,b);if(st<2){p.limb(L.filter((_,i)=>i%2===0||i===L.length-1),R,{round:9});}
  for(let i=0;i<L.length-1;i++){const [x,y,r]=L[i],n=L[i+1],l=Math.hypot(n[0]-x,n[1]-y)||1,tx=(n[0]-x)/l,ty=(n[1]-y)/l,nx=ty,ny=-tx,k=a+i;
   if(st<2){const s=nx*-.6+ny*.8>0?1:-1;   // pale plates along the belly, scales over the back
    for(let q=.42;q<.95;q+=.08)p.px([[Math.round(x+nx*s*r*q),Math.round(y+ny*s*r*q)]],k%2?(st?'#a8a070':'#d8c878'):(st?'#5c5838':'#8c7838'));
    for(let q=-.85;q<.35;q+=.3)p.px([[Math.round(x+nx*s*r*q+tx*(q*4%2)),Math.round(y+ny*s*r*q)],[Math.round(x+nx*s*r*q+tx),Math.round(y+ny*s*r*q+ty)]],R[(k+Math.round(q*10))%3?1:3]);}
   else if(i%2===0){for(const m of [-1,1])if(h(k,m+4)>.1)p.limb([[x,y,1.5],[x+nx*m*r*.8-tx*2,y+ny*m*r*.8-ty*2,1.3],[x+nx*m*r*1.12+tx*2,y+ny*m*r*1.12+ty*2,.6]],k%4?bone:DIM(bone),{round:1});p.ell(x,y,Math.max(1.6,r*.34),Math.max(1.6,r*.34),bone,{round:2});p.px([[Math.round(x+tx*2),Math.round(y+ty*2)]],SFIRE[3]);}}};
 const glowLine=(a,b)=>{const L=T.slice(a,b).filter((_,i)=>i%2===0);p.limb(L.map(([x,y,r])=>[x,y,r*.72]),'#0a2a22',{seam:'#0b0a12'});p.limb(L.map(([x,y,r])=>[x,y,r*.4]),'#125844',{seam:0});p.limb(L.map(([x,y,r])=>[x,y,r*.16]),SFIRE[2],{seam:0});};
 const wound_=(i,r)=>{const [x,y,R]=T[i];p.ell(x,y,r*1.25,r,HOLLOW,{seam:'#7c3430'});for(let q=-1;q<=1;q++)p.limb([[x+q*r*.55-1,y-r*.8,1],[x+q*r*.55+1,y+r*.8,1]],bone,{round:1,seam:0});};
 const N=T.length;wing(116,76,-2.5,-1.55,8,60,1);
 if(st===2)glowLine(0,44);body(0,44,d);for(let i=0;i<6;i++)feather(T[3+i][0],T[3+i][1],-1.9+i*.5,24-i*1.5,3.4,FE[i%2],i+90);
 if(st===2)glowLine(42,77);body(42,77,c);wing(130,84,-1.5,.12,11,74,0);if(st===2)glowLine(75,N);body(75,N,c);
 if(st>=0)for(const [i,r] of st===0?[[30,5],[58,4]]:st===1?[[24,7],[36,6],[54,7.4],[66,6],[84,6]]:[])wound_(i,r);
 // moss, and grave flowers that have taken root in it
 if(st<2)for(let i=0;i<9;i++){const q=T[Math.floor(8+i*9.6)],x=q[0]+(h(i)-.5)*8,y=q[1]-q[2]*.7;p.ell(x,y,3.4,1.8,MOSS,{round:1,seam:0});if(i%3===0){p.ell(x+1,y-2,1.8,1.6,'#e8dcf0',{seam:0});p.px([[Math.round(x+1),Math.round(y-2)]],'#e0a030');}}
 // the ruff
 for(let i=0;i<13;i++){const a=-2.35+i*.285;feather(80+Math.cos(a)*5,31+Math.sin(a)*5,a,27+(i%3)*4,3.8,FE[i%3],i+110);}
 const hd=L=>L.map(([a,b,r])=>r==null?[a,b]:[a,b,r]),R=st===2?bone:c,D2=st===2?DIM(bone):d;
 p.poly(hd([[84,40],[66,42],[46,46],[32,51],[34,57],[48,57],[70,54],[86,48]]),D2,{round:5});if(st<2){p.poly(hd([[78,42],[50,45],[36,49],[48,51],[74,48]]),'#4a0c18',{seam:0});}
 p.poly(hd([[90,22],[78,12],[62,13],[46,20],[30,29],[25,36],[30,42],[46,42],[66,41],[84,44],[93,36]]),R,{round:8});
 for(const [x,l] of [[30,5],[36,9],[43,6],[50,7],[57,5]])p.poly([[x,40.5],[x+3.4,40.5],[x+1.2,41+l]],bone,{round:1});for(const [x,l] of [[36,5],[42,6],[50,5]])p.poly([[x,51],[x+3,51],[x+1.4,50-l]],bone,{round:1});
 // brow, eye, nostril
 p.limb([[52,21,2.4],[64,16,3.2],[78,18,2.4]],st===2?bone:FE[2],{round:2});p.ell(63,25,6,4.6,st===2?HOLLOW:'#1c1008',{seam:st===2?bone[1]:'#0b0a12'});p.ell(62.5,25,st===2?2.6:4.4,st===2?2.6:3.3,st===2?SFIRE[3]:st?'#c8d880':'#ffd850',{seam:0});if(st<2)p.line(62,22,62,28,'#140808');else p.px([[62,24],[63,25]],'#ffffff');p.ell(33,33,1.8,1.2,HOLLOW,{seam:0});
 if(st===1){p.poly([[70,28],[82,26],[84,38],[72,39]],HOLLOW,{seam:'#7c3430'});for(const x of [73,77,81])p.line(x,29,x-1,37,bone[3]);p.poly([[40,30],[50,27],[52,34],[42,36]],bone,{round:2});}
 if(st===2){p.ell(78,32,5,5.6,HOLLOW,{seam:bone[1]});p.px([[77,31],[79,33],[78,34]],SFIRE[2]);zig(p,[[70,14],[72,20],[68,24]],bone[0]);}
 if(st===0){p.limb([[44,48,1.4],[26,52,1],[16,48,.7]],['#5c0818','#a01828','#f04050','#ff8080','#ffd0c0'],{round:1});p.limb([[44,48,1.4],[26,52,1],[17,56,.7]],['#5c0818','#a01828','#f04050','#ff8080','#ffd0c0'],{round:1});}
 // a gold disc hangs from its neck: it was somebody's god
 {const q=T[90];p.ell(q[0]-10,q[1]+6,6.4,6.4,st?FE[2]:PGOLD,{round:4});p.ell(q[0]-10,q[1]+6,2.6,2.6,st===2?SFIRE[2]:'#2c8c60',{seam:0});}
 return p.done();}
const serpBend=st=>(x,Y,a)=>{const y=Y-16,up=Math.max(0,(110-y)/110),nk=x<104?1:Math.max(0,1-(x-104)/20),wg=x>108&&y<112?Math.min(1,(x-108)/60)*Math.min(1,(112-y)/40):0;return [x-Math.sin(a-y*.025)*3.4*up*nk,Y-Math.sin(a+.8-x*.02)*5*wg-Math.sin(a-1)*1.6*up*nk-(st===2?Math.sin(a*2+x*.16)*.5:0)];};
bigBoss('deadserpent','The Decaying Feathered Serpent',230,188,{form:e=>'s'+Math.max(0,(e.fallen||0)-(e.down?1:0)),art:Object.fromEntries([0,1,2].map(st=>['s'+st,{z:2,rate:[7,6,9][st],make:()=>serpentPic(st),bend:serpBend(st)}]))});
// lying down between lives: flat on the floor, in the shape it fell in
const _drawModelBB=drawModel;drawModel=function(u,sil){const e=u&&u.redraw==='deadserpent'&&u.key&&B&&B.E&&B.E[u.key];if(!e||!e.down)return _drawModelBB(u,sil);CX.save();CX.translate(0,u.y);CX.scale(1,.42);CX.translate(0,-u.y);if(!sil)CX.globalAlpha*=.8;try{return _drawModelBB(u,sil);}finally{CX.restore();}};
