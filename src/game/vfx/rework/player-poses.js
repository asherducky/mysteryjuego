// The player's own character (coat, hat, hair, skin, dress) in any pose, as plain pixels for the reworked effects.
// Positions are in art pixels (6px). f, b: front and back hand from its shoulder. feet: [left edge, lift]. hip: [shift, drop].
const RIGS={
 idle:{f:[0,9.94],b:[0,9.94]},brow:{f:[-2.4,-5.2],b:[0,9.94]},fan:{f:[4.6,-4],b:[0,9.94]},
 wind:{hip:[-1,.5],lean:-.12,f:[6,2],b:[-5,-6],feet:[[-6,0],[3,0]]},throwA:{hip:[1,1],lean:.1,f:[9.4,0],b:[-4,6],feet:[[-7,0],[4,0]]},
 throwB:{hip:[1.5,1.5],lean:.18,f:[9.8,.4],b:[-6,5],feet:[[-8,0],[5,0]],near:'f'},aim:{lean:.04,f:[9.7,-.3],b:[-3,7],feet:[[-6,0],[3,0]]},
 recoil:{hip:[-1,.5],lean:-.14,f:[6,-6],b:[-5,6],feet:[[-6,0],[3,0]]},snap:{f:[3.6,-6],b:[0,9.94]},kick:{lean:-.26,f:[4,3],b:[-6,1],feet:[[-3,0],[9,8]]},
 veil:{f:[-3.6,-4],b:[0,9.94]},raise:{f:[2.6,-9],b:[-2.6,-9],feet:[[-5,0],[2,0]]},pull:{hip:[-1,1],lean:-.14,f:[2,1.4],b:[4.4,2.4],bo:1,feet:[[-6,0],[3,0]]},
 curl:{f:[4.6,-5],b:[-4,-6.4],feet:[[-5,0],[2,0]]},cock:{hip:[-1.5,1.5],lean:-.12,f:[-4,-1],b:[4.6,2],bo:1,feet:[[-8,0],[4,0]]},brace:{hip:[0,2],lean:.05,f:[4.2,-2],b:[5.6,1],bo:1,feet:[[-9,0],[5,0]]},
 roar:{hip:[0,1.5],lean:-.1,f:[5.6,6],b:[-5.6,6],feet:[[-9,0],[5,0]]},draw:{hip:[-.5,1],lean:-.05,f:[9.7,-1.4],b:[1.2,-1.6],feet:[[-8,0],[4,0]]},sing:{lean:-.05,f:[7.4,-4],b:[-1.4,5],bo:1},
 upper:{hip:[.5,0],lean:-.06,f:[2.6,-10],b:[-3.6,5],feet:[[-4,0],[3,5]]},stomp:{hip:[0,1.5],lean:.12,f:[5,3],b:[-6,3],feet:[[-7,0],[4,0]]},over:{lean:-.1,f:[-1,-9.8],b:[1.6,-9.6],bo:1,feet:[[-6,0],[4,0]]},low:{hip:[1.5,2.5],lean:.24,f:[8,5.4],b:[6.4,6.2],bo:1,feet:[[-9,0],[6,0]]},kneel:{hip:[0,4],lean:.06,f:[4.4,1],b:[3.4,2],bo:1,feet:[[-9,0],[3,0]]},heart:{f:[1.6,1.4],b:[0,9.94]},
 temple:{f:[-2.2,-4.6],b:[2.2,-4.6]},present:{lean:.03,f:[8.4,-4.6],b:[0,9.94]},bow:{lean:.3,f:[4,5],b:[5,5],bo:1}};
const _poseRig=pose;pose=function(u){const r=_poseRig(u);if(u.rig){r.rig=u.rig;r.ox=(u.rig.hip||[0])[0]*PX;r.crouch=(u.rig.hip||[0,0])[1]*PX;}return r;};
const GRABS={};
function castTint(c){let q;if(c[0]==='#'){const n=c.length===4?[...c.slice(1)].map(v=>parseInt(v+v,16)):[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));q=n;}else q=c.match(/\d+/g).map(Number);
 if(art==='noirc')q=q.slice(0,3).map((v,i)=>Math.round(v*.72+[40,50,70][i]*.28));return `rgb(${q.slice(0,3)})`;}
// runs fn and keeps every rect() it draws, on a 3px grid around 300,450
function recordRects(fn){const m=new Map(),keep=rect,t0=t;rect=(x,y,w,h,c)=>{if(!c||/^rgba/.test(c))return;const i1=Math.round((x+w)/3),j1=Math.round((y+h)/3);for(let j=Math.round(y/3);j<j1;j++)for(let i=Math.round(x/3);i<i1;i++)m.set(i-100+','+(j-150),c);};
 t=(-Math.PI/2-300)/2.2;try{fn(m);}finally{rect=keep;t=t0;}return m;}
function toGrid(m,shear){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const L=[];for(const [k,c] of m){let [i,j]=k.split(',').map(Number);i+=shear(j);L.push([i,j,castTint(c)]);x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j);}
 x0--;y0--;x1++;y1++;const g=Array.from({length:y1-y0+1},()=>Array(x1-x0+1).fill(null));for(const [i,j,c] of L)g[j-y0][i-x0]=c;
 const s=g.map(r=>r.slice());for(let j=0;j<g.length;j++)for(let i=0;i<g[0].length;i++)if(!s[j][i]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(s[j+b]||[])[i+a]))g[j][i]=OUT;
 return {g,z:1,ax:-x0,sink:y1+1};}
function grabPlayer(src,name){const R=RIGS[name],u={...src,x:300,y:450,flip:0,anim:null,hurt:0,cane:0,knife:0,_hand:null,artGlow:0,gone:0,rig:R},p=PX,id=name+JSON.stringify([u.coat,u.trim,u.hat,u.hair,u.skin,u.pants,u.long,u.fem,u.hs,u.suit,u.acc,u.plates,u.pendant,u.chain,u.wpn,art]);if(GRABS[id])return GRABS[id];
 const [hx,hd]=R.hip||[0,0],x=300+hx*p,cy=450+hd*p-20*p,sl=shade(u.coat,-.08),glove='#2a1e18',pts={};
 const block=(X_,Y,c,s=2*p)=>rect(Math.round((X_-s/2)/3)*3,Math.round((Y-s/2)/3)*3,s,s,c);
 const arm=side=>{const s=side==='f'?1:-1,sx=x+s*6*p,sy=cy+2*p,L=5*p;let [dx,dy]=R[side].map(v=>v*p),d=Math.hypot(dx,dy),mx=2*L*.995;if(d>mx){dx*=mx/d;dy*=mx/d;d=mx;}
  const h=Math.sqrt(Math.max(0,L*L-d*d/4)),bend=side==='f'?(dy<0?-1:1):(R.bo?1:-1),ex=sx+dx/2-dy/d*h*-bend*(side==='f'&&dy<0?-1:1),ey=sy+dy/2+Math.abs(dx/d)*h*(dy<-3*p?.4:1),H_=[sx+dx,sy+dy];pts[side]=H_;
  const path=[];for(const [a,b,c,e] of [[sx,sy,ex,ey],[ex,ey,...H_]]){const n=Math.ceil(Math.hypot(c-a,e-b)/3);for(let i=0;i<=n;i++)path.push([a+(c-a)*i/n,b+(e-b)*i/n]);}
  for(const [a,b] of path)block(a,b,shade(u.coat,-.6),2*p+6);for(const [a,b] of path)block(a,b,sl);for(const [a,b] of path)rect(Math.round((a-p)/3)*3,Math.round((b-p)/3)*3,3,3,shade(u.coat,.16));
  block(...H_,shade(glove,-.5),2*p+6);block(...H_,glove);};
 const leg=(i)=>{const [fx,up]=(R.feet||[[-4,0],[1,0]])[i],hx_=x+(i?1:-4)*p,top=450-9*p+hd*p,c=i?shade(u.pants,-.15):u.pants;
  if(up>4){for(let q=0;q<=1;q+=.05)rect(Math.round((hx_+(300+fx*p-hx_)*q)/3)*3,Math.round((top+(450-up*p-top)*q)/3)*3,3*p,3*p,c);rect(300+(fx+3)*p,450-(up+1)*p,2*p,4*p,'#1a1210');return;}
  for(let y=top;y<450-2*p;y+=3){const k=(y-top)/(450-2*p-top),X_=Math.round((hx_+(300+fx*p-hx_)*k)/3)*3;rect(X_,y,3*p,3,c);rect(X_+2*p,y,p,3,shade(u.pants,-.35));}
  rect(300+fx*p,450-2*p,3*p+(R.feet?3:0),2*p,'#1a1210');};
 const m=recordRects(()=>{leg(1);leg(0);if(!R.bo)arm('b');person(u,false);if(R.bo)arm('b');arm('f');});
 const T=Math.tan(R.lean||0),shear=j=>j<-18?Math.round((-18-j)*T):0,at=([X_,Y])=>{const j=Math.round((Y-450)/3);return [Math.round((X_-300)/3)+shear(j),j];};
 const S=toGrid(m,shear);S.near=at(pts[R.near||'b']);S.far=at(pts.f);S.head=at([x+p,cy-3.5*p]);return GRABS[id]=S;}
// any other unit, as it stands
function grabUnit(src){const u={...src,x:300,y:450,anim:null,hurt:0,gone:0};
 if(u.model&&u.model!=='swarm'){const q=sprite(u,0);const g=q.n.g.map(r=>r.map(c=>c&&castTint(c))),k=(u.px||PX)/3;if(k===2)return {g,z:2,sink:-(q.d.lift||0)*2};
  return {g:Array.from({length:Math.round(g.length*k)},(_,j)=>Array.from({length:Math.round(g[0].length*k)},(_,i)=>g[Math.min(g.length-1,j/k|0)][Math.min(g[0].length-1,i/k|0)])),z:1,sink:-Math.round((q.d.lift||0)*k)};}
 const m=recordRects(()=>u.model==='swarm'?drawSwarm(u,false,pose(u)):u.hound?hound(u,false):person(u,false));return toGrid(m,()=>0);}
