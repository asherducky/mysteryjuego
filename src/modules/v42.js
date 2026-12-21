// ===== v42: map names as crisp text over the map, not pixels =====
drawMap=(function(_d){return function(id){const c=$(id);if(!c)return _d(id);const x=c.getContext('2d'),ft=x.fillText;x.fillText=function(){};try{_d(id);}finally{x.fillText=ft;}};})(drawMap);
function wLabels(){const L=[];const sea=(t,X,Y,sz)=>L.push({t,x:WX(X),y:WY(Y),k:'sea',sz});const land=(t,X,Y,sz)=>L.push({t,x:WX(X),y:WY(Y),k:'land',sz});
 sea('North Sea',880,320,17);sea('Fog Sea',80,640,17);sea('Sonia Sea',1080,560,17);sea('Berserk Sea',640,1075,19);sea('Abyss Maelstrom',790,405,11);
 sea('Sea of Beluga Whales',1100,800,10);sea('Midseashire',520,585,11);sea('Rorsted Archipelago',860,870,10);
 land('FEYSAC',520,440,18);land('INTIS',290,640,18);land('LOEN',560,760,16);land('FEYNAPOTTER',420,875,14);land('BALAM',760,1215,18);
 for(const [k,n] of [['lenburg','Lenburg'],['masin','Masin'],['segar','Segar']]){const c=WCEN&&WCEN[k];if(c)L.push({t:n,x:(c.x+.5)/2,y:(c.y+.5)/2,k:'land',sz:10});}
 return L.map(o=>`<div class="wlab ${o.k}" style="left:${o.x/MW*100}%;top:${o.y/MH*100}%;font-size:${o.sz}px">${o.t}</div>`).join('');}
(function(){const s=document.createElement('style');s.textContent=`#maplayer .wlab{position:absolute;transform:translate(-50%,-50%);pointer-events:none;white-space:nowrap;font-family:Georgia,serif;line-height:1;transform-origin:50% 50%}
#maplayer .wlab.sea{color:#9cc0e0;font-style:italic;text-shadow:0 1px 3px #0a1a2a}
#maplayer .wlab.land{color:#f2e8d4;letter-spacing:.08em;text-shadow:0 1px 3px #000,0 0 6px #0008}`;document.head.appendChild(s);})();
const _pMap42=pMap;pMap=function(){const h=_pMap42();return h.replace('<div id="maplayer" style="position:relative;transform-origin:0 0;will-change:transform">',m=>m+wLabels());};
// country names don't push towns around
mapDeclutter=(function(_m){return function(){const l=$('maplayer');if(!l)return;const w=[...l.querySelectorAll('.wlab')];w.forEach(e=>e.remove());try{_m();}finally{w.forEach(e=>l.appendChild(e));}};})(mapDeclutter);
