// ======================= no dead ends on the way to a first potion =======================
// Gem Worms and Darkness Bats also turn up in Tingen, so Apprentice and Secrets Suppliant don't need the Backlund Sewers.
for(const m of ['darkbat','gemworm']){const l=LOC('tingen','cemetery');if(l&&MOBS[m]&&!l.pool.includes(m))l.pool.push(m);}
// A group that teaches a Sequence 9 formula hands over its hardest ingredient, once.
const matHard=k=>{let best=99;for(const R of Object.values(REGIONS))for(const l of R.locs)if(!l.boss)for(const m of l.pool||[])if(MOBS[m])for(const d of MOBS[m].drop||[])if(d[0]===k)best=Math.min(best,(R===REGIONS.tingen?0:3)+(10-l.dz)*2+(10-MOBS[m].seq)+1/d[1]);return best;};
const _turnInFp=facTurnIn;facTurnIn=function(){const had=new Set(PK.filter(p=>G.formulas[p+9]));_turnInFp();
 for(const p of PK)if(G.formulas[p+9]&&!had.has(p)){const k=Object.keys(RECIPE[p+9].main).filter(k=>!G.mats[k]).sort((a,b)=>matHard(b)-matHard(a))[0];
  if(k){addMat(k);save();toast(`They also hand you a ${MATS[k].n}. The rest is up to you.`);}}};
// leaving a group is for good, so it takes a second click
let leaveAsk=0;const _leaveFp=leaveFac;leaveFac=function(){if(!G.fac)return;if(Date.now()-leaveAsk>6000){leaveAsk=Date.now();toast(`Leave the ${FACS[G.fac.id].n}? They won't take you back. Press Leave again to be sure.`);return;}leaveAsk=0;_leaveFp();};
// ordinary street fights pay enough to save up for a first potion
for(const M of Object.values(MOBS))if(M.seq===10&&!M.boss&&!M.raw)M.gold=Math.round(((M.gold||0)*1.6+.5)*12)/12;
