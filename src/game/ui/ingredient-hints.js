// ======================= v10d: where to find each potion ingredient =======================
function matWhere(k){const out=[];if(k==='water')return 'Apothecary, any town';
 for(const [id,M] of Object.entries(MOBS)){const d=(M.drop||[]).find(x=>x[0]===k);if(!d)continue;
  const at=Object.entries(REGIONS).filter(([rk,r])=>!r.hidden).flatMap(([rk,r])=>r.locs.filter(l=>(l.pool||[]).includes(id)||(l.boss||[]).includes(id)||Object.values(l.wmob||{}).includes(id)).map(l=>{const w=Object.entries(l.wmob||{}).find(([w,m])=>m===id);return `${l.n}${w?` (${WEATHER[w[0]].n.toLowerCase()})`:''}`;}));
  if(at.length)out.push(`${G.seen[id]?MOBS[id].n:'an unknown creature'} ${Math.round(d[1]*100)}% · ${[...new Set(at)].join(', ')}`);}
 for(const [v,V] of Object.entries(VENUES))if(V.pool&&V.pool[k]!=null&&!hiddenR(V.region))out.push(`${G.unlocked[v]?V.n:'a hidden shop'} in ${REGIONS[V.region].n} · ${cashT(V.pool[k])}`);
 if(G.fac){const st=facStore(FACS[G.fac.id]).find(([m])=>m===k);if(st)out.push(`${FACS[G.fac.id].n} store · ${cashT(st[1])}`);}
 return out.length?out.join('<br>'):'Nobody you know of has it.';}

