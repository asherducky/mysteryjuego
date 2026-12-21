// ===== v46: DEMO — creature shading pass (does not change the game yet) =====
// works on the sprite's pixel blocks: calmer colours, one light from the top-left, rim light, dark outline like the humans
function shadeSprite(s){const B=PX,W=Math.ceil(s.w/B)+2,H=Math.ceil(s.h/B)+2;const sx=s.o.getContext('2d').getImageData(s.x0,s.y0,s.w,s.h).data;
 const cell=new Array(W*H).fill(null);
 for(let by=0;by<H-2;by++)for(let bx=0;bx<W-2;bx++){let r=0,g=0,b=0,n=0,hot=null;
  for(let y=by*B;y<Math.min(s.h,(by+1)*B);y++)for(let x=bx*B;x<Math.min(s.w,(bx+1)*B);x++){const i=(y*s.w+x)*4;if(sx[i+3]<128)continue;r+=sx[i];g+=sx[i+1];b+=sx[i+2];n++;
   const mx=Math.max(sx[i],sx[i+1],sx[i+2]),mn=Math.min(sx[i],sx[i+1],sx[i+2]);if(mx>200&&mx-mn>90)hot=[sx[i],sx[i+1],sx[i+2]];}
  if(n>B*B*.4)cell[(by+1)*W+bx+1]={c:[r/n,g/n,b/n],hot};}
 const at=(x,y)=>x<0||y<0||x>=W||y>=H?null:cell[y*W+x];
 // calmer colours: blend each block toward its neighbours (kills the procedural noise)
 let sm=cell;for(let pass=0;pass<3;pass++){const src=sm,A=(x,y)=>x<0||y<0||x>=W||y>=H?null:src[y*W+x];sm=src.map((c,i)=>{if(!c||c.hot)return c;const x=i%W,y=(i/W)|0;let r=c.c[0],g=c.c[1],b=c.c[2],n=1;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const o=A(x+dx,y+dy);if(o&&!o.hot){const d=Math.abs(o.c[0]-c.c[0])+Math.abs(o.c[1]-c.c[1])+Math.abs(o.c[2]-c.c[2]);if(d<110){r+=o.c[0];g+=o.c[1];b+=o.c[2];n++;}}}
  return {c:[r/n,g/n,b/n]};});}
 // bounds for the overall gradient
 sm=sm.map(c=>c&&!c.hot?{c:c.c.map(v=>Math.round(v/10)*10)}:c);
 let y0=H,y1=0;sm.forEach((c,i)=>{if(c){const y=(i/W)|0;y0=Math.min(y0,y);y1=Math.max(y1,y);}});
 const o=document.createElement('canvas');o.width=W*B;o.height=H*B;const x=o.getContext('2d');
 const put=(bx,by,col)=>{x.fillStyle=col;x.fillRect(bx*B,by*B,B,B);};
 // flat colour bands like the humans: shadow / base / light, chosen by distance to the top-left and bottom-right edges
 const dTL=(bx,by)=>{for(let r=1;r<=3;r++)if(!at(bx-r,by)||!at(bx,by-r))return r;return 9;},dBR=(bx,by)=>{for(let r=1;r<=3;r++)if(!at(bx+r,by)||!at(bx,by+r))return r;return 9;};
 for(let by=0;by<H;by++)for(let bx=0;bx<W;bx++){const c=sm[by*W+bx];
  if(!c){const n=[at(bx-1,by),at(bx+1,by),at(bx,by-1),at(bx,by+1)].find(Boolean);if(n){const [r,g,b]=(n.hot||n.c).map(v=>Math.round(v*.28+4));put(bx,by,`rgb(${r},${g},${b+3})`);}continue;}
  if(c.hot){put(bx,by,`rgb(${c.hot})`);continue;}
  const t=(by-y0)/Math.max(1,y1-y0),br=dBR(bx,by),tl=dTL(bx,by);
  let k=1;if(br===1)k=.72;else if(br===2||t>.82)k=.86;else if(tl===1&&br>2)k=1.13;
  const [r,g,b]=c.c.map(v=>Math.max(0,Math.min(255,Math.round(v*k))));put(bx,by,`rgb(${r},${g},${b})`);}
 return o;}
function shadeDemo(list){list=list||['wraith','spiriteater','evileye','paperdemon','bellkeeper','owl','hound','shadowh','squid','treant','marshm','mdragon','gemworm','spider'].filter(k=>MOBS[k]);
 let d=$('shdemo');if(d)d.remove();d=document.createElement('div');d.id='shdemo';
 d.style.cssText='position:fixed;inset:20px;z-index:300;background:#121016;border:1px solid #c9a24a;overflow:auto;padding:16px;font-family:Georgia,serif;color:#e8e2d4';
 d.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">Shading pass demo</b><button onclick="$('shdemo').remove()">Close</button></div>
 <p class="small">Left: now. Right: with the shading pass. The human on the far left is the reference.</p>
 <div id="shgrid" style="display:grid;grid-template-columns:repeat(auto-fill,280px);gap:14px;margin-top:10px"></div>`;document.body.appendChild(d);
 const grid=$('shgrid');const cell=(title,a,b)=>{const w=document.createElement('div');w.style.cssText='background:#1a1820;border:1px solid #2e2b36;padding:8px';
  w.innerHTML=`<div style="font-size:12px;margin-bottom:6px">${title}</div><div style="display:flex;gap:8px"></div>`;const row=w.lastChild;for(const [lab,cv] of [['now',a],['shaded',b]]){if(!cv)continue;const box=document.createElement('div');box.style.cssText='text-align:center;font-size:10px;color:#8d8697';
   const c=document.createElement('canvas');c.width=128;c.height=150;c.style.cssText='width:128px;height:150px;image-rendering:pixelated;background:#2a2d35;display:block';
   const x=c.getContext('2d');x.imageSmoothingEnabled=false;const f=Math.min(1,140/cv.height,120/cv.width);const s=f>=1?1:1/Math.ceil(1/f);const dw=cv.width*s,dh=cv.height*s;x.fillStyle='#1e2026';x.fillRect(0,144,128,6);x.drawImage(cv,Math.round((128-dw)/2),Math.round(144-dh),dw,dh);
   box.appendChild(c);box.append(lab);row.appendChild(box);}grid.appendChild(w);};
 // human reference
 const hu=document.createElement('canvas');hu.width=200;hu.height=260;onCanvas(hu,x=>{x.setTransform(1,0,0,1,0,0);person({...partyUnit(me(),0),x:100,y:250,flip:1},false);});cell('Reference: your character',hu,null);
 for(const k of list){const s=mobSprite(k);if(!s)continue;const a=document.createElement('canvas');a.width=s.w;a.height=s.h;a.getContext('2d').drawImage(s.o,s.x0,s.y0,s.w,s.h,0,0,s.w,s.h);cell(MOBS[k].n,a,shadeSprite(s));}}
// open the demo from the Bestiary
const _pIndex46=pIndex;pIndex=function(){const h=_pIndex46();return IDX==='foes'?h.replace('<div class="v33bar"><span class="small">Sort</span>','<div class="v33bar"><button onclick="shadeDemo()" style="margin-right:10px">Creature art demo</button><span class="small">Sort</span>'):h;};

