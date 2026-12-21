// ===== v40: bigger map, flat country colours, no stray enclaves =====
(function(){const s=document.createElement('style');s.textContent=`#mapwrap{max-width:none!important;flex:1 1 auto!important}div:has(>#mapwrap){flex-wrap:nowrap}div:has(>#mapwrap)>:not(#mapwrap){flex:0 0 270px!important;width:270px!important}`;document.head.appendChild(s);})();
// merge small inland patches into the country around them; keep islands and the labelled small states
(function(){const g=WGRID,seen=new Uint8Array(GW*GH),KEEP={lenburg:1,masin:1,segar:1};
 const comps=[];for(let i=0;i<g.length;i++){if(!g[i]||seen[i])continue;const v=g[i],st=[i],c=[];seen[i]=1;let sea=0,nb={};
  while(st.length){const j=st.pop();c.push(j);const x=j%GW,y=(j/GW)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=GW||Y>=GH)continue;const k=Y*GW+X;
   if(!g[k]){sea++;continue;}if(g[k]!==v){nb[g[k]]=(nb[g[k]]||0)+1;continue;}if(!seen[k]){seen[k]=1;st.push(k);}}}
  comps.push({v,c,nb});}
 const biggest={};for(const C of comps)if(!biggest[C.v]||C.c.length>biggest[C.v].c.length)biggest[C.v]=C;
 for(const C of comps){const ns=Object.entries(C.nb);if(!ns.length)continue;          // an island on its own: keep
  const small=C.c.length<260&&!(KEEP[C.v]&&biggest[C.v]===C);if(!small)continue;
  const to=ns.sort((a,b)=>b[1]-a[1])[0][0];for(const j of C.c)g[j]=to;}})();
