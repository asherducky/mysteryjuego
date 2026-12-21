// Effects stage for the Art Lab. Everything is drawn on a 352x187 canvas shown at 3x, so every effect lands on a real pixel grid.
// A move is a function of its frame number with seeded randomness, so any frame can be replayed exactly.
const VW=352,VH=187,FLOOR=168,VC=document.createElement('canvas');VC.width=VW;VC.height=VH;const V=VC.getContext('2d',{willReadFrequently:true}),VB=document.createElement('canvas');VB.width=VW;VB.height=VH;
const MOVES={},VX={f:0,parts:[],shake:0,stop:0,seed:1};
const rnd=(a=1,b)=>{VX.seed=(VX.seed*16807)%2147483647;const v=VX.seed/2147483647;return b==null?v*a:a+v*(b-a);};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,k)=>a+(b-a)*k,span=(f,a,b)=>cl((f-a)/(b-a)),outC=k=>1-(1-k)**3,inC=k=>k**3,sm=k=>k*k*(3-2*k),back=k=>1+2.7*(k-1)**3+1.7*(k-1)**2;
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],dz=(x,y,k)=>BAY[(y&3)*4+(x&3)]/16<k; // ordered dither: k is how much is filled
const dot=(x,y,c,s=1)=>{V.fillStyle=c;V.fillRect(Math.round(x-s/2+.5),Math.round(y-s/2+.5),s,s);};
function ln(x0,y0,x1,y1,c,w=1,k=1){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));V.fillStyle=c;for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);if(k>=1||dz(x,y,k))V.fillRect(x,y,w,w);}}
function curve(x0,y0,cx,cy,x1,y1,c,w=1,to=1,k=1){let px=x0,py=y0;const n=22;for(let i=1;i<=n*to;i++){const q=i/n,x=(1-q)**2*x0+2*q*(1-q)*cx+q*q*x1,y=(1-q)**2*y0+2*q*(1-q)*cy+q*q*y1;ln(px,py,x,y,c,w,k);px=x;py=y;}}
function hoop(x,y,rx,ry,c,w=1,k=1,a0=0,a1=6.283){const n=Math.ceil(Math.max(rx,ry)*7)+6;V.fillStyle=c;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,X_=Math.round(x+Math.cos(a)*rx),Y_=Math.round(y+Math.sin(a)*ry);if(k>=1||dz(X_,Y_,k))V.fillRect(X_,Y_,w,w);}}
function disc(x,y,rx,ry,c,k=1){V.fillStyle=c;for(let j=-Math.ceil(ry);j<=ry;j++){const r=Math.sqrt(Math.max(0,1-(j/ry)**2))*rx;if(k>=1)V.fillRect(Math.round(x-r),Math.round(y+j),Math.round(r*2),1);else for(let i=Math.round(x-r);i<x+r;i++)if(dz(i,Math.round(y+j),k))V.fillRect(i,Math.round(y+j),1,1);}}
// a pool of light added on top: brightness falls off in small dithered steps
const GLOW={};
function light(x,y,r,rgb,a=.3){r=Math.round(r/3)*3;if(r<3)return;const id=r+rgb;let c=GLOW[id];if(!c){c=GLOW[id]=document.createElement('canvas');c.width=c.height=r*2;const q=c.getContext('2d'),d=q.createImageData(r*2,r*2),[R_,G_,B_]=rgb.split(',').map(Number);
  for(let j=0;j<r*2;j++)for(let i=0;i<r*2;i++){const v=Math.max(0,1-Math.hypot(i-r+.5,j-r+.5)/r),lv=Math.floor(v*v*9+BAY[(j&3)*4+(i&3)]/16)/9,k=(j*r*2+i)*4;d.data[k]=R_;d.data[k+1]=G_;d.data[k+2]=B_;d.data[k+3]=lv*255;}q.putImageData(d,0,0);}
 V.save();V.globalCompositeOperation='lighter';V.globalAlpha=Math.min(1,a*1.7);V.drawImage(c,Math.round(x-r),Math.round(y-r));V.restore();}
// soft mist: stacked see-through ovals
function mist(x,y,w,h,rgb,a){V.fillStyle=`rgba(${rgb},${a})`;for(const q of [1,.72,.45])for(let j=-Math.ceil(h*q);j<=h*q;j++){const r=Math.round(Math.sqrt(Math.max(0,1-(j/(h*q))**2))*w*q);V.fillRect(Math.round(x)-r,Math.round(y+j),r*2,1);}}
// a tapered crescent: thick in the middle, sharp at both ends
function crescent(x,y,r,a0,a1,th,cols,k=1){const n=Math.ceil(r*Math.abs(a1-a0)*2);for(let i=0;i<=n;i++){const q=i/n,a=lp(a0,a1,q),t=Math.sin(q*Math.PI)*th;for(let d=0;d<t;d++){const X_=Math.round(x+Math.cos(a)*(r-d)),Y_=Math.round(y+Math.sin(a)*(r-d));if(k>=1||dz(X_,Y_,k)){V.fillStyle=cols[Math.min(cols.length-1,Math.floor(d/t*cols.length))];V.fillRect(X_,Y_,1,1);}}}}
const spark=o=>VX.parts.push({vx:0,vy:0,g:0,drag:.96,f:0,life:24,size:2,cols:['#fff'],...o});
const spray=(n,fn)=>{for(let i=0;i<n;i++)spark(fn(i));};
function stepParts(){for(const p of VX.parts){p.f++;p.vx*=p.drag;p.vy=p.vy*p.drag+p.g;p.x+=p.vx+(p.sway?Math.sin(p.f*.22+p.sway)*.5:0);p.y+=p.vy;if(p.floor&&p.y>FLOOR+4){p.y=FLOOR+4;p.vy*=-.3;p.vx*=.6;}}VX.parts=VX.parts.filter(p=>p.f<p.life);}
function drawParts(back){for(const p of VX.parts){if(!!p.back!==!!back)continue;const k=p.f/p.life,c=p.cols[Math.min(p.cols.length-1,Math.floor(k*p.cols.length))];
 if(p.kind==='streak')ln(p.x,p.y,p.x-p.vx*(p.len||3),p.y-p.vy*(p.len||3),c);else if(p.kind==='scrap'){const w=[3,2,1,2][(p.f>>2)%4];V.fillStyle=c;V.fillRect(Math.round(p.x),Math.round(p.y),w,3-(w>>1));}
 else if(p.kind==='smoke'){const n=parseInt(c.slice(1),16);mist(p.x,p.y,p.size*(.7+k*1.3),p.size*(.4+k*.5),`${n>>16},${n>>8&255},${n&255}`,(1-k)*.24);}else dot(p.x,p.y,c,Math.max(1,Math.round(p.size*(1-k*.7))));}}
// draws a sprite standing at x,y. o: flip, sil (one flat colour), keep(x,y,h) to hide pixels, skew (lean per row), tone(colour)
function body(S,x,y,o={}){const {g,z}=S,h=g.length,w=g[0].length,ax=S.ax==null?w/2:S.ax;for(let j=0;j<h;j++){const sk=o.skew?Math.round(o.skew(h-j,h)):0;
  if(o.sil&&!o.keep){V.fillStyle=o.sil;for(let i=0;i<w;){if(!g[j][i]){i++;continue;}const a=i;while(i<w&&g[j][i])i++;V.fillRect(Math.round(x)+(o.flip?Math.round(ax*z)-i*z:a*z-Math.round(ax*z))+sk,Math.round(y)-(h-j)*z,(i-a)*z,z);}continue;}
  for(let i=0;i<w;i++){let c=g[j][i];if(!c||o.keep&&!o.keep(i,j,h,w))continue;if(o.sil)c=o.sil;
 V.fillStyle=c;V.fillRect(Math.round(x)+(o.flip?Math.round(ax*z)-(i+1)*z:i*z-Math.round(ax*z))+sk,Math.round(y)-(h-j)*z,z,z);}}}
function edge(S,x,y,c,r=1,o={}){for(const [a,b] of [[r,0],[-r,0],[0,r],[0,-r]])body(S,x+a,y+b,{...o,sil:c});}
// shifts whole rows sideways: heat, air pressure, dizziness
function warp(x,y,w,h,fn){x=Math.round(cl(x,0,VW-1));y=Math.round(cl(y,0,VH-1));w=Math.round(Math.min(w,VW-x));h=Math.round(Math.min(h,VH-y));if(w<2||h<1)return;const d=V.getImageData(x,y,w,h),s=new Uint32Array(d.data.buffer),c=s.slice();for(let j=0;j<h;j++){for(let i=0;i<w;i++){const q=Math.round(fn(i,j,w,h));s[j*w+i]=c[j*w+cl(i+q,0,w-1)];}}V.putImageData(d,x,y);}
const shade2=(a,rgb='6,5,14')=>{if(a>0){V.fillStyle=`rgba(${rgb},${a})`;V.fillRect(0,0,VW,VH);}};
const flashAll=(a,rgb='255,250,235')=>shade2(a,rgb);
const bars=k=>{V.fillStyle='#05040a';V.fillRect(0,0,VW,Math.round(13*k));V.fillRect(0,VH-Math.round(13*k),VW,14);};
const hit=(stop,shake)=>{VX.stop=stop;VX.shake=shake;};
function num3(x,y,t,c,f){const k=span(f,0,10);V.font='bold 11px Georgia,serif';V.textAlign='center';const Y=Math.round(y-outC(k)*12);V.fillStyle='#0b0a12';for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])V.fillText(t,x+a,Y+b);V.fillStyle=c;V.fillText(t,x,Y);}

// ---- the caster: a poseable test body, facing right ----
const POSES={ // lean, near arm elbow+hand, far arm elbow+hand, legs, coat flare
 idle:[0,14,21,16,25,28,21,27,25,'stand',0],brow:[0,15,20,17,24,30,17,25,11,'stand',0],fan:[-1,13,20,16,24,29,16,32,12,'stand',1],
 wind:[-3,11,14,6,9,27,19,32,18,'back',2],throwA:[3,14,20,11,23,31,15,38,14,'lunge',3],throwB:[4,28,17,39,18,13,20,9,22,'lunge',4],
 aim:[1,13,20,15,24,30,15,38,13,'lunge',1],recoil:[-2,12,19,14,23,28,13,33,7,'lunge',3],snap:[0,14,21,16,25,30,15,32,8,'stand',0],
 kick:[2,11,17,6,13,29,14,35,10,'kick',4],veil:[0,15,17,20,13,29,17,24,12,'stand',1],raise:[0,13,12,10,5,29,12,33,5,'stand',2],
 pull:[-2,14,18,18,14,28,18,26,14,'back',2],curl:[-1,13,13,13,7,29,14,34,9,'stand',1],bow:[5,15,22,20,25,30,22,37,24,'stand',1]};
const seerCache={};
function seer(name){if(seerCache[name])return seerCache[name];const [L,ex,ey,hx,hy,fx,fy,gx,gy,legs,fl]=POSES[name],p=Painter(48,42),Q=P=>P.map(([x,y,r])=>[x+3+L*(1-(y-4)/28)*.8,y+2,r]);
 const coat=['#161826','#262a3c','#3c4258','#565e78','#7c86a0'],far=['#10121c','#1c2030','#2a2e42','#3a4056','#4c546c'],pant=['#12121a','#1e1e2a','#2c2c3a','#3c3c4c','#50505f'],skin=['#8a6450','#b48a70','#dcb898','#f0d4b8','#fff0dc'],hat=['#0c0c14','#161620','#24242f','#363644','#50505f'],glove=['#8a8a96','#b4b4c0','#dcdce4','#f0f0f6','#ffffff'];
 const LEG={stand:[[18,24,17,32,16,37],[23,24,24,32,25,37]],lunge:[[17,24,13,31,9,37],[23,24,29,29,29,37]],back:[[17,24,13,30,14,37],[23,24,28,31,31,37]],kick:[[18,24,18,31,17,37],[23,23,31,23,39,21]]}[legs];
 const leg=(l,r)=>{p.limb([[l[0]+3,l[1]+2,2.6],[l[2]+3,l[3]+2,2],[l[4]+3,l[5]+1,1.6]],r,{round:2});p.poly(legs==='kick'&&l===LEG[1]?[[41,20],[45,19],[45,25],[42,25]]:[[l[4]+1,l[5]+1],[l[4]+5,l[5]+1],[l[4]+7.5,l[5]+4],[l[4]+1,l[5]+4]],hat,{round:2});};
 p.limb(Q([[24,15.5,2],[fx,fy,1.7],[gx,gy,1.4]]),far,{round:2});p.ell(...Q([[gx,gy]])[0].slice(0,2),1.7,1.7,glove,{round:2});
 leg(LEG[1],pant.map((c,i)=>far[i]));leg(LEG[0],pant);
 p.poly(Q([[15,22],[26,22],[27+fl*.3,30],[23,28],[20,31],[16-fl,32],[12-fl*1.6,31-fl*.5],[13-fl,27]]),coat,{round:3});
 p.poly(Q([[16,13],[24,13],[26.5,16],[26,25],[15,25],[14.5,16]]),coat,{round:4});p.poly(Q([[21.5,13.5],[25,14],[25.5,23],[22.5,22]]),['#5a4420','#80602c','#b08a40','#d8b460','#f0dc98'],{round:2,seam:0});p.poly(Q([[21.5,13],[24.5,13],[23.6,17]]),'#f0ece0',{seam:0});
 const J=(x,y,c)=>p.px([Q([[x,y]])[0].slice(0,2).map(Math.round)],c);J(23,16,'#8a2030');J(23,17,'#8a2030');J(24,20,'#fff0b0');
 p.ell(...Q([[21.5,9.5]])[0].slice(0,2),3.5,3.8,skin,{round:3});p.poly(Q([[17.5,6],[21,6],[20,9],[19.5,12],[18,11]]),['#120c10','#1c1418','#2a1e22','#3a2a2e','#4a363a'],{round:2,seam:0});J(22,10,'#000000');J(24,10,'#000000');
 p.poly(Q([[18,-1],[25,-1],[24.8,6],[18.2,6]]),hat,{round:3});p.poly(Q([[15.5,5.6],[27.5,5.6],[27.5,7.4],[15.5,7.4]]),hat,{round:1});for(let i=19;i<25;i++)J(i,4,'#c9a24a');
 p.limb(Q([[17,15.5,2.2],[ex,ey,1.9],[hx,hy,1.5]]),coat,{round:2});p.ell(...Q([[hx,hy]])[0].slice(0,2),1.8,1.8,glove,{round:2});
 const near=Q([[hx,hy]])[0],farH=Q([[gx,gy]])[0],hd=Q([[23,10]])[0],at=q=>[(q[0]-23)*2,(q[1]-42)*2];
 return seerCache[name]={g:p.done(),z:2,ax:23,near:at(near),far:at(farH),head:at(hd)};}
let CULT=null;const cult=()=>CULT||(CULT={g:dec(byId.cultist,byId.cultist.frames[0]),z:1});

// ---- running a move ----
const VS={id:'marionette',speed:1,loop:true,play:true,acc:0};
function begin(){VX.f=0;VX.parts=[];VX.shake=0;VX.stop=0;VX.seed=7;}
function stage(){const m=MOVES[VS.id],f=VX.f;V.setTransform(1,0,0,1,0,0);V.imageSmoothingEnabled=false;V.globalAlpha=1;V.drawImage(VB,0,0);if(VX.shake>.4)V.translate(Math.round(rnd(-1,1)*VX.shake),Math.round(rnd(-1,1)*VX.shake*.6));m.draw(f);V.setTransform(1,0,0,1,0,0);}
function advance(){if(VX.stop>0){VX.stop--;VX.shake*=.86;return;}VX.f++;stepParts();VX.shake*=.86;MOVES[VS.id].step&&MOVES[VS.id].step(VX.f);}
const shadow=(x,w=15)=>disc(x,FLOOR,w,3,'rgba(0,0,0,.45)');
