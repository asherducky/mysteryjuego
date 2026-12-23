// Sprite painter for new art. Shapes are drawn back to front on a pixel grid. Each is lit from the upper left
// as a rounded volume, in flat steps from its own 5-colour ramp (dark to light), with a dark seam where it overlaps.
function Painter(w,h){
 const g=Array.from({length:h},()=>Array(w).fill(null)),INK='#0b0a12';
 const inPoly=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[d,e]=P[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c;}return c;};
 function stamp(test,ramp,o={}){
  if(typeof ramp==='string'&&o.seam===0){const [x0,y0,x1,y1]=o.box||[0,0,w,h];for(let y=Math.max(0,Math.floor(y0));y<Math.min(h,y1+1);y++)for(let x=Math.max(0,Math.floor(x0));x<Math.min(w,x1+1);x++)if(test(x+.5,y+.5))g[y][x]=ramp;return api;}   // flat colour: no shading to work out
  // only the part of the grid the shape can reach is worked on
  const b=o.box||[0,0,w,h],X0=Math.max(0,Math.floor(b[0])-1),Y0=Math.max(0,Math.floor(b[1])-1),X1=Math.min(w,Math.ceil(b[2])+2),Y1=Math.min(h,Math.ceil(b[3])+2),R=o.round||5;if(X1<=X0||Y1<=Y0)return api;
  const m=[],D=[];for(let y=Y0;y<Y1;y++){const r=m[y]=[],d=D[y]=[];for(let x=X0;x<X1;x++)d[x]=(r[x]=test(x+.5,y+.5)?1:0)?99:0;}
  const at=(x,y)=>x>=X0&&y>=Y0&&x<X1&&y<Y1&&m[y][x];
  for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++)if(D[y][x])D[y][x]=Math.min(D[y][x],((D[y-1]||[])[x]||0)+1,(D[y][x-1]||0)+1,((D[y-1]||[])[x-1]||0)+1.4,((D[y-1]||[])[x+1]||0)+1.4);
  for(let y=Y1-1;y>=Y0;y--)for(let x=X1-1;x>=X0;x--)if(D[y][x])D[y][x]=Math.min(D[y][x],((D[y+1]||[])[x]||0)+1,(D[y][x+1]||0)+1,((D[y+1]||[])[x+1]||0)+1.4,((D[y+1]||[])[x-1]||0)+1.4);
  const H=(x,y)=>{const d=Math.min(R,(D[y]||[])[x]||0)/R;return Math.sqrt(1-(1-d)*(1-d))*R;};
  if(o.seam!==0)for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++)if(!m[y][x]&&g[y][x]&&(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1)))g[y][x]=o.seam||INK;
  for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){if(!m[y][x])continue;if(typeof ramp==='string'){g[y][x]=ramp;continue;}
   const nx=H(x-1,y)-H(x+1,y),ny=H(x,y-1)-H(x,y+1),n=Math.hypot(nx,ny,2),l=(nx*-.55+ny*-.7+2*.45)/n+(o.lit||0)-(o.fall?o.fall*(y-o.top)/h:0);
   g[y][x]=ramp[l<.02?0:l<.3?1:l<.62?2:l<.86?3:4];}
  return api;}
 const api={g,INK,w,h,
  poly:(P,r,o)=>{{const X=P.map(q=>q[0]),Y=P.map(q=>q[1]);o={...o,box:[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]};}return stamp((x,y)=>inPoly(P,x,y),r,o);},
  ell:(cx,cy,rx,ry,r,o)=>stamp((x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1,r,{...o,box:[cx-Math.abs(rx),cy-Math.abs(ry),cx+Math.abs(rx),cy+Math.abs(ry)]}),
  // a tapered limb through any number of [x,y,radius] points
  limb:(P,r,o)=>stamp((x,y)=>{for(let i=0;i<P.length-1;i++){const [ax,ay,ar]=P[i],[bx,by,br]=P[i+1],dx=bx-ax,dy=by-ay,k=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));if(Math.hypot(x-ax-dx*k,y-ay-dy*k)<=ar+(br-ar)*k)return true;}return false;},r,{...o,box:[Math.min(...P.map(q=>q[0]-q[2])),Math.min(...P.map(q=>q[1]-q[2])),Math.max(...P.map(q=>q[0]+q[2])),Math.max(...P.map(q=>q[1]+q[2]))]}),
  px:(L,c)=>{for(const [x,y] of L)if(g[y]&&x>=0&&x<w)g[y][x]=c;return api;},
  line:(x0,y0,x1,y1,c,on)=>{const n=Math.max(1,Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);if(g[y]&&x>=0&&x<w&&(!on||g[y][x]))g[y][x]=c;}return api;},
  // short strokes of fur or cloth that follow a direction
  hair:(L,dx,dy,c)=>{for(const [x,y,n] of L)for(let i=0;i<n;i++){const X=Math.round(x+dx*i),Y=Math.round(y+dy*i);if(g[Y]&&g[Y][X])g[Y][X]=c;}return api;},
  done:()=>{const s=g.map(r=>r.slice());for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!s[y][x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(s[y+b]||[])[x+a]))g[y][x]=INK;return g;}};
 return api;}
// the same painter with everything moved by dx,dy and drawn k times the size
function shift(p,dx,dy,k=1){const m=L=>L.map(([x,y,r,...q])=>r==null?[x*k+dx,y*k+dy]:[x*k+dx,y*k+dy,r*k,...q]),o=v=>v&&v.round?{...v,round:Math.max(2,v.round*k)}:v,s={done:p.done};
 s.poly=(P,r,v)=>(p.poly(m(P),r,o(v)),s);s.limb=(P,r,v)=>(p.limb(m(P),r,o(v)),s);s.ell=(x,y,a,b,r,v)=>(p.ell(x*k+dx,y*k+dy,a*k,b*k,r,o(v)),s);s.px=(L,c)=>(p.px(m(L).map(([x,y])=>[Math.round(x),Math.round(y)]),c),s);
 s.line=(a,b,c,d,...r)=>(p.line(a*k+dx,b*k+dy,c*k+dx,d*k+dy,...r),s);s.hair=(L,...a)=>(p.hair(L.map(([x,y,n])=>[x*k+dx,y*k+dy,Math.max(2,Math.round(n*k))]),...a),s);return s;}
const NEWART={};
