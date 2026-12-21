// ===== v38: bestiary sprites fitted by measuring, the whole known world on the map =====
// ---------- bestiary: draw once offscreen, measure, then fit cleanly ----------
const MOBPV={};
function mobSprite(k){if(MOBPV[k])return MOBPV[k];const M=MOBS[k];if(!M||!M.look)return null;
 if(M.look.redraw){const g=sprite({...M.look,flip:1},0).n;return MOBPV[k]={o:g,x0:0,y0:0,w:g.width,h:g.height,cell:6};} // already a clean picture: no measuring needed
 const S=640,o=document.createElement('canvas');o.width=S;o.height=S;const u={...M.look,flip:1,x:S/2,y:S-40};try{sizeUnit(u);}catch(e){}
 onCanvas(o,x=>{x.setTransform(1,0,0,1,0,0);try{if(u.hound&&!u.model)hound(u,false);else person(u,false);}catch(e){}});
 const d=o.getContext('2d').getImageData(0,0,S,S).data;let x0=S,y0=S,x1=-1,y1=-1;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++)if(d[(y*S+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 if(x1<0)return null;return MOBPV[k]={o,x0,y0,w:x1-x0+1,h:y1-y0+1};}
// pictures not painted yet wait until they scroll into view, a few per frame, so the page opens at once
let MOBQ=[],MOBQON=0;const mobSee=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){mobSee.unobserve(e.target);MOBQ.push(e.target);}if(MOBQ.length&&!MOBQON){MOBQON=1;requestAnimationFrame(mobWork);}},{rootMargin:'120px'});
function mobWork(){const t0=performance.now();while(MOBQ.length&&performance.now()-t0<10){const c=MOBQ.shift();if(c.isConnected)mobPaint(c,c._mob);}if(MOBQ.length)requestAnimationFrame(mobWork);else MOBQON=0;}
mobPrev=function(cid,k){const c=$(cid);if(!c)return;if(MOBPV[k]||c.width>100)return mobPaint(c,k);c._mob=k;mobPaint(c,null);mobSee.observe(c);};
function mobPaint(c,k){const s=k&&mobSprite(k),W=c.width,H=c.height,x=c.getContext('2d');x.imageSmoothingEnabled=false;
 x.fillStyle='#22242c';x.fillRect(0,0,W,H);x.fillStyle='#1a1b22';x.fillRect(0,H-6,W,6);if(!s)return;
 const fit=Math.min((H-10)/s.h,(W-10)/s.w),sc=fit>=1?Math.min(s.cell===6?8:3,Math.floor(fit)):1/Math.ceil(1/fit);
 const dw=Math.round(s.w*sc),dh=Math.round(s.h*sc);x.drawImage(s.o,s.x0,s.y0,s.w,s.h,Math.round((W-dw)/2),H-6-dh,dw,dh);}
(function(){const s=document.createElement('style');s.textContent=`.v33t .icw{height:84px;display:flex;align-items:center;justify-content:center}`;document.head.appendChild(s);})();

