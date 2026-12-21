// ===== v43: no route lines; everything but Loen greyed out (no content there yet) =====
drawMap=(function(_d){return function(id){const keep=MAPWAY.splice(0),xs={};for(const k in REGIONS){xs[k]=REGIONS[k].x;REGIONS[k].x=NaN;}try{_d(id);}finally{MAPWAY.push(...keep);for(const k in xs)REGIONS[k].x=xs[k];}
 const c=$(id);if(!c)return;const x=c.getContext('2d'),cp=c.width/GW,img=x.getImageData(0,0,c.width,c.height),d=img.data;
 for(let py=0;py<c.height;py++){const gy=Math.floor(py/cp);for(let px=0;px<c.width;px++){const gx=Math.floor(px/cp),v=WGRID[gy*GW+gx];if(!v||v==='loen'||wLive(gx,gy,v))continue;
  const i=(py*c.width+px)*4,l=d[i]*.3+d[i+1]*.59+d[i+2]*.11,g=l*.5+28;d[i]=g;d[i+1]=g;d[i+2]=g+4;}}
 x.putImageData(img,0,0);};})(drawMap);

// places with content keep their colour: the Rorsted islands (Bayam) and the Sonia Sea islands
function wLive(gx,gy,v){const X=gx*4,Y=280+gy*4;if(v==='sonia')return true;if(v!=='isle')return false;return (X>=700&&X<=1000&&Y>=830&&Y<=985)||(X>=1020&&X<=1185&&Y>=660&&Y<=880);}
(function(){const s=document.createElement('style');s.textContent=`#maplayer .wlab.land.grey{color:#9a96a0}`;document.head.appendChild(s);})();
wLabels=(function(_w){return function(){return _w().replace(/class="wlab land"([^>]*)>(?!LOEN<)/g,'class="wlab land grey"$1>');};})(wLabels);
