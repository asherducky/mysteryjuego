// every Sequence's stat caps are at least 30% above the one before
for(const p of PK){const c=PATHS[p].caps;for(let i=1;i<c.length;i++)if(c[i]&&c[i-1])for(const s in STATS)c[i][s]=Math.max(c[i][s],Math.round(c[i-1][s]*1.3));}
