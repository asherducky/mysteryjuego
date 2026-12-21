// ===== v44: town dots belong to their names, no stray specks =====
// fill tiny pockets of 'sea' stranded inland
(function(){const g=WGRID,seen=new Uint8Array(GW*GH);for(let i=0;i<g.length;i++){if(g[i]||seen[i])continue;const st=[i],c=[];seen[i]=1;let edge=0;const nb={};
 while(st.length){const j=st.pop();c.push(j);const x=j%GW,y=(j/GW)|0;if(x===0||y===0||x===GW-1||y===GH-1)edge=1;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=GW||Y>=GH)continue;const k=Y*GW+X;
  if(g[k]){nb[g[k]]=(nb[g[k]]||0)+1;continue;}if(!seen[k]){seen[k]=1;st.push(k);}}}
 if(!edge&&c.length<12){const to=Object.entries(nb).sort((a,b)=>b[1]-a[1])[0];if(to)for(const j of c)g[j]=to[0];}}})();
// no town dots in the picture; each name carries its own dot
drawMap=(function(_d){return function(id){const keep=MAPTOWNS.splice(0);try{_d(id);}finally{MAPTOWNS.push(...keep);}};})(drawMap);
(function(){const s=document.createElement('style');s.textContent=`#maplayer>div:not(.node):not(.wlab){transform:translate(-4px,-50%)!important;display:flex;align-items:center;gap:5px}
#maplayer>div:not(.node):not(.wlab)::before{content:'';width:5px;height:5px;background:#f0e6cc;box-shadow:0 0 0 1px #0008;flex:none}`;document.head.appendChild(s);})();
