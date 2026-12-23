// ======================= the map before you have heard of anywhere else: only your own city, the rest under fog =======================
const _pMapUnk=pMap;pMap=function(){if(showMap())return _pMapUnk();
 const hid=Object.keys(REGIONS).filter(k=>k!==G.region&&!REGIONS[k].hidden),towns=MAPTOWNS.splice(0),lab=wLabels,r=REGIONS[G.region];hid.forEach(k=>REGIONS[k].hidden=1);wLabels=()=>'';MAPSEL=G.region;let h;
 try{h=_pMapUnk();}finally{hid.forEach(k=>delete REGIONS[k].hidden);MAPTOWNS.push(...towns);wLabels=lab;}
 const at=`${r.x/MW*100}% ${r.y/MH*100}%`;
 return h.replace(/(<canvas id="wmap"[^>]*><\/canvas>)/,`$1<canvas aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;background:radial-gradient(circle at ${at},#0f0a0d00 3%,#0f0a0dcc 8%,#0f0a0df7 13%)"></canvas>`)
  .replace('<h2>Map</h2>',`<h2>Map</h2><p class="small">You have never been further than ${r.n}. Mags at the bar knows people further off, once she trusts you. Becoming a Beyonder opens the map too.</p>`);};
