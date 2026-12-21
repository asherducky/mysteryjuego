// Sprite painter for new art. Shapes are drawn back to front on a pixel grid. Each is lit from the upper left
// as a rounded volume, in flat steps from its own 5-colour ramp (dark to light), with a dark seam where it overlaps.
function Painter(w,h){
 const g=Array.from({length:h},()=>Array(w).fill(null)),INK='#0b0a12';
 const inPoly=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[d,e]=P[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c;}return c;};
 function stamp(test,ramp,o={}){
  const m=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>test(x+.5,y+.5)?1:0)),at=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&m[y][x],R=o.round||5;
  const D=m.map(r=>r.map(v=>v?99:0));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(D[y][x])D[y][x]=Math.min(D[y][x],((D[y-1]||[])[x]||0)+1,(D[y][x-1]||0)+1,((D[y-1]||[])[x-1]||0)+1.4,((D[y-1]||[])[x+1]||0)+1.4);
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--)if(D[y][x])D[y][x]=Math.min(D[y][x],((D[y+1]||[])[x]||0)+1,(D[y][x+1]||0)+1,((D[y+1]||[])[x+1]||0)+1.4,((D[y+1]||[])[x-1]||0)+1.4);
  const H=(x,y)=>{const d=Math.min(R,(D[y]||[])[x]||0)/R;return Math.sqrt(1-(1-d)*(1-d))*R;};
  if(o.seam!==0)for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!m[y][x]&&g[y][x]&&(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1)))g[y][x]=o.seam||INK;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!m[y][x])continue;if(typeof ramp==='string'){g[y][x]=ramp;continue;}
   const nx=H(x-1,y)-H(x+1,y),ny=H(x,y-1)-H(x,y+1),n=Math.hypot(nx,ny,2),l=(nx*-.55+ny*-.7+2*.45)/n+(o.lit||0)-(o.fall?o.fall*(y-o.top)/h:0);
   g[y][x]=ramp[l<.02?0:l<.3?1:l<.62?2:l<.86?3:4];}
  return api;}
 const api={g,INK,w,h,
  poly:(P,r,o)=>stamp((x,y)=>inPoly(P,x,y),r,o),
  ell:(cx,cy,rx,ry,r,o)=>stamp((x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1,r,o),
  // a tapered limb through any number of [x,y,radius] points
  limb:(P,r,o)=>stamp((x,y)=>{for(let i=0;i<P.length-1;i++){const [ax,ay,ar]=P[i],[bx,by,br]=P[i+1],dx=bx-ax,dy=by-ay,k=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));if(Math.hypot(x-ax-dx*k,y-ay-dy*k)<=ar+(br-ar)*k)return true;}return false;},r,o),
  px:(L,c)=>{for(const [x,y] of L)if(g[y]&&x>=0&&x<w)g[y][x]=c;return api;},
  line:(x0,y0,x1,y1,c,on)=>{const n=Math.max(1,Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);if(g[y]&&x>=0&&x<w&&(!on||g[y][x]))g[y][x]=c;}return api;},
  // short strokes of fur or cloth that follow a direction
  hair:(L,dx,dy,c)=>{for(const [x,y,n] of L)for(let i=0;i<n;i++){const X=Math.round(x+dx*i),Y=Math.round(y+dy*i);if(g[Y]&&g[Y][X])g[Y][X]=c;}return api;},
  done:()=>{const s=g.map(r=>r.slice());for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!s[y][x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(s[y+b]||[])[x+a]))g[y][x]=INK;return g;}};
 return api;}
// the same painter with everything moved by dx,dy (room for a pose that reaches past the edge)
function shift(p,dx,dy){const m=L=>L.map(([x,y,...r])=>[x+dx,y+dy,...r]),s={done:p.done};
 s.poly=(P,...a)=>(p.poly(m(P),...a),s);s.limb=(P,...a)=>(p.limb(m(P),...a),s);s.ell=(x,y,...a)=>(p.ell(x+dx,y+dy,...a),s);s.px=(L,c)=>(p.px(m(L),c),s);
 s.line=(a,b,c,d,...r)=>(p.line(a+dx,b+dy,c+dx,d+dy,...r),s);s.hair=(L,...a)=>(p.hair(m(L),...a),s);return s;}
const NEWART={};
