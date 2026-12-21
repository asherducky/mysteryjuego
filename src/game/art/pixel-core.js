// ======================= PIXEL ART CORE (Ashen Reach method) =======================
// Shapes are capsules. Each cell is shaded from the upper left with a 5-step ramp and checker dither, then outlined.
const OUT='#0b0a0f';
let ERRS=0;function artErr(e){if(ERRS++<5)console.error('[art]',e);}
const rampOf=c=>[shade(c,-.62),shade(c,-.34),c,shade(c,.2),shade(c,.42)];
function nz(x,y){const v=Math.sin(x*12.9898+y*78.233)*43758.5453;return v-Math.floor(v);}
function paintGrid(W,H,caps,o={}){
 const g=Array.from({length:H},()=>Array(W).fill(null)),N=o.noise||0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let best=null;const cx=x+.5,cy=y+.5;
  for(const q of caps){const ax=q.a[0],ay=q.a[1],dx=q.b[0]-ax,dy=q.b[1]-ay,l2=dx*dx+dy*dy||1,tt=Math.max(0,Math.min(1,((cx-ax)*dx+(cy-ay)*dy)/l2)),px=ax+dx*tt,py=ay+dy*tt,r=q.r0+(q.r1-q.r0)*tt;
   const d=Math.hypot(cx-px,cy-py)-r+(N?(nz(x*.7+(q.s||0),y*.7)-.5)*N:0),z=q.z||0;
   if(d<0&&(!best||z>best.z||(z===best.z&&d<best.d)))best={z,d,q,nx:(cx-px)/Math.max(r,.5),ny:(cy-py)/Math.max(r,.5)};}
  if(!best||best.q.erase)continue;const q=best.q;if(q.flat){g[y][x]=q.col;continue;}
  const R=rampOf(q.col),l=(-best.nx*.6-best.ny*.8)*.5+.52+(q.lit||0),i=Math.max(0,Math.min(4,Math.floor(l*5+((x+y)%2?.22:-.22))));g[y][x]=R[i];}
 const put=(x,y,c,free)=>{x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<W&&y<H&&(free||g[y][x]))g[y][x]=c;};
 for(const L of o.lines||[]){const [x0,y0,x1,y1,c,free]=L,n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)put(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,free);}
 for(const D of o.dots||[])put(D[0],D[1],D[2],1);
 if(o.outline){const s=g.map(r=>r.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!s[y][x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(s[y+b]||[])[x+a]))g[y][x]=OUT;}
 return g;}
function gridCanvas(g,mode){const H=g.length,W=g[0].length,c=document.createElement('canvas');c.g=g;c.width=W;c.height=H;const x=c.getContext('2d');
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const v=g[j][i];if(!v)continue;x.fillStyle=mode==='white'?'#f4efe4':mode==='sil'?'#07060a':v;x.fillRect(i,j,1,1);}return c;}
const Cp=(a,b,r0,r1,col,ex)=>Object.assign({a,b,r0,r1:r1==null?r0:r1,col},ex||{});
const ring=(cx,cy,r,col,n=16)=>Array.from({length:n},(_,i)=>[cx+Math.cos(i/n*6.283)*r,cy+Math.sin(i/n*6.283)*r,col]);
