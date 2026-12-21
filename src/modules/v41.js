// ===== v41: clean country patches, labels for the small states =====
(function(){const g=WGRID,N=[[1,0],[-1,0],[0,1],[0,-1]];
 const comps=sameFn=>{const seen=new Uint8Array(GW*GH),out=[];for(let i=0;i<g.length;i++){if(!g[i]||seen[i])continue;const st=[i],c=[],nb={};seen[i]=1;
  while(st.length){const j=st.pop();c.push(j);const x=j%GW,y=(j/GW)|0;for(const [dx,dy] of N){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=GW||Y>=GH)continue;const k=Y*GW+X;if(!g[k])continue;
   if(!sameFn(g[k],g[i])){nb[g[k]]=(nb[g[k]]||0)+1;continue;}if(!seen[k]){seen[k]=1;st.push(k);}}}out.push({v:g[i],c,nb});}return out;};
 // islands and small landmasses: one colour each
 for(const L of comps(()=>true))if(L.c.length<400){const cnt={};for(const j of L.c)cnt[g[j]]=(cnt[g[j]]||0)+1;const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0][0];
  const v=top==='feysac'||top==='sonia'?top:(L.c.length>200?top:'isle');for(const j of L.c)g[j]=v;}
 // inland patches: merge into the neighbour until nothing small is left (the named small states keep their main piece)
 for(let pass=0;pass<12;pass++){const cs=comps((a,b)=>a===b),big={};for(const C of cs)if(!big[C.v]||C.c.length>big[C.v].c.length)big[C.v]=C;let ch=0;
  for(const C of cs){const ns=Object.entries(C.nb);if(!ns.length)continue;if(C.c.length>=260)continue;if((C.v==='lenburg'||C.v==='masin'||C.v==='segar')&&big[C.v]===C)continue;
   const to=ns.sort((a,b)=>b[1]-a[1])[0][0];for(const j of C.c)g[j]=to;ch=1;}if(!ch)break;}
 const cen={};const cs=comps((a,b)=>a===b);for(const C of cs){if(!cen[C.v]||C.c.length>cen[C.v].n){let sx=0,sy=0;for(const j of C.c){sx+=j%GW;sy+=(j/GW)|0;}cen[C.v]={n:C.c.length,x:sx/C.c.length,y:sy/C.c.length};}}
 window.WCEN=cen;})();
const _wOverlay41=_wOverlay;_wOverlay=function(x,cp,at){_wOverlay41(x,cp,at);x.textAlign='center';x.font=`${Math.round(cp*2.6)}px Georgia,serif`;x.fillStyle='#f0e6d8';
 for(const [k,n] of [['lenburg','Lenburg'],['masin','Masin'],['segar','Segar']]){const c=WCEN[k];if(c)x.fillText(n,(c.x+.5)*cp,(c.y+1)*cp);}};
