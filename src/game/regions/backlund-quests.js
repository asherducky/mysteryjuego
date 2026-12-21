// ===== v32: Backlund isn't empty for mundane parties; quest targets always show =====
for(const l of REGIONS.backlund.locs)if(l.id==='east2'||l.id==='sewer')delete l.rev;
const _locState32=locState;locState=function(l){const s=_locState32(l);if(s==='open'||!G||!G.q)return s;
 for(const id in G.q){const Q=QUESTS[id];if(G.q[id].st==='active'&&Q&&Q.need&&Q.need.loc===l.id)return 'open';}return s;};

// places that drop an ingredient for a formula you own show up too
function locHasNeeded(l){if(!G||!G.formulas)return false;const need=new Set();for(const f in G.formulas){const r=RECIPE[f];if(!r)continue;for(const k of Object.keys(r.main))need.add(k);if(r.extra)need.add(r.extra);}
 if(!need.size)return false;const mobs=[...(l.pool||[]),...(l.boss||[]),...Object.values(l.wmob||{})];return mobs.some(m=>MOBS[m]&&(MOBS[m].drop||[]).some(d=>need.has(d[0])));}
const _locState32b=locState;locState=function(l){const s=_locState32b(l);if(s==='open'||l.boss)return s;return locHasNeeded(l)?'open':s;};
