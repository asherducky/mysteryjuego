// ===== v57 balance: every Sequence's stat caps at least 30% above the one before (Seq 6 caps used to be lower than Seq 7) =====
for(const p of PK){const c=PATHS[p].caps;for(let i=1;i<c.length;i++)if(c[i]&&c[i-1])for(const s in STATS)c[i][s]=Math.max(c[i][s],Math.round(c[i-1][s]*1.3));}
// Seq 6 and 5 creatures: their base HP already doubles each Sequence, on top of the power curve; trim it so fights last as long as at Seq 7
const MOBHP={6:.6,5:.5},BOSSHP={6:.6,5:.6},MOBATK={6:1,5:1.15};
const _newRound57=newRound;newRound=function(){if(B&&B.E)for(const e of Object.values(B.E)){if(e._b57)continue;e._b57=1;const s=e.seq,rt=e.mmax/e.max,lean=()=>{e.mmax=Math.max(1,Math.round(e.max*Math.max(e.boss?.65:.35,Math.min(e.boss?1.2:1.9,Math.pow(rt,1.35)))));e.mind=e.mmax;};if(!(s in MOBHP)){lean();continue;}
 const f=(e.boss?BOSSHP:MOBHP)[s]*(e.boss?1+.75*Math.max(0,Object.keys(B.P).length-1):1);e.max=Math.max(1,Math.round(e.max*f));e.hp=Math.min(e.hp,e.max);if(e.hp<=0)e.hp=e.max;e.hp=e.max;e.atk=Math.round(e.atk*MOBATK[s]*10)/10;lean();}
 return _newRound57.apply(this,arguments);};
