// ======================= v22: smooth zoom and drag on the map =======================
const MAPV={s:1,x:0,y:0,ts:1,tx:0,ty:0,raf:0,drag:null,moved:0};
function mapClamp(){const w=$('mapwrap');if(!w)return;const W=w.clientWidth,H=w.clientHeight;MAPV.ts=Math.max(1,Math.min(4,MAPV.ts));
 MAPV.tx=Math.min(0,Math.max(W-W*MAPV.ts,MAPV.tx));MAPV.ty=Math.min(0,Math.max(H-H*MAPV.ts,MAPV.ty));}
function mapApply(){const l=$('maplayer');if(l)l.style.transform=`translate(${MAPV.x}px,${MAPV.y}px) scale(${MAPV.s})`;}
function mapTick(){const k=.22;MAPV.s+=(MAPV.ts-MAPV.s)*k;MAPV.x+=(MAPV.tx-MAPV.x)*k;MAPV.y+=(MAPV.ty-MAPV.y)*k;mapApply();
 if(Math.abs(MAPV.ts-MAPV.s)>.001||Math.abs(MAPV.tx-MAPV.x)>.2||Math.abs(MAPV.ty-MAPV.y)>.2)MAPV.raf=requestAnimationFrame(mapTick);else{MAPV.s=MAPV.ts;MAPV.x=MAPV.tx;MAPV.y=MAPV.ty;mapApply();MAPV.raf=0;}}
function mapGo(){if(!MAPV.raf)MAPV.raf=requestAnimationFrame(mapTick);}
function mapZoom(f,cx,cy){const w=$('mapwrap');if(!w)return;if(cx==null){cx=w.clientWidth/2;cy=w.clientHeight/2;}const ns=Math.max(1,Math.min(4,MAPV.ts*f)),r=ns/MAPV.ts;
 MAPV.tx=cx-(cx-MAPV.tx)*r;MAPV.ty=cy-(cy-MAPV.ty)*r;MAPV.ts=ns;mapClamp();mapGo();}
function mapBind(){const w=$('mapwrap');if(!w)return;MAPV.raf=0;mapApply();
 w.addEventListener('wheel',e=>{e.preventDefault();const b=w.getBoundingClientRect();mapZoom(e.deltaY<0?1.25:.8,e.clientX-b.left,e.clientY-b.top);},{passive:false});
 w.addEventListener('pointerdown',e=>{if(e.button!==0)return;MAPV.drag={x:e.clientX,y:e.clientY,tx:MAPV.tx,ty:MAPV.ty};MAPV.moved=0;});
 const mv=e=>{const d=MAPV.drag;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.abs(dx)+Math.abs(dy)>4)MAPV.moved=1;if(!MAPV.moved)return;
  w.style.cursor='grabbing';MAPV.tx=d.tx+dx;MAPV.ty=d.ty+dy;mapClamp();mapGo();};
 const up=()=>{if(!MAPV.drag)return;MAPV.drag=null;w.style.cursor='grab';};
 window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);
 w.addEventListener('click',e=>{if(MAPV.moved){e.stopPropagation();e.preventDefault();MAPV.moved=0;}},true);
 w.addEventListener('dblclick',e=>{const b=w.getBoundingClientRect();mapZoom(1.8,e.clientX-b.left,e.clientY-b.top);});}
const _pMapV22=pMap;pMap=function(){let h=_pMapV22();AFTER.push(mapBind);
 h=h.replace(/<div style="position:relative;display:inline-block;border:1px solid var\(--line\);line-height:0;([^"]*)">/,
  (m0,st)=>`<div id="mapwrap" style="position:relative;display:inline-block;border:1px solid var(--line);line-height:0;overflow:hidden;cursor:grab;touch-action:none;user-select:none;${st}"><div id="maplayer" style="position:relative;transform-origin:0 0;will-change:transform">`);
 h=h.replace(/<\/div>(\s*<div class="box" style="flex:0 0 290px">)/,`</div><div style="position:absolute;right:6px;top:6px;display:flex;gap:4px;line-height:1;z-index:3"><button onclick="mapZoom(1.4)">+</button><button onclick="mapZoom(1/1.4)">−</button><button onclick="MAPV.ts=1;MAPV.tx=0;MAPV.ty=0;mapGo()">⟲</button></div></div>$1`);
 return h.replace('<canvas id="wmap"','<canvas id="wmap" style="image-rendering:pixelated"');};

