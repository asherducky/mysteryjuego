// ---------- balance ----------
if(ITEMS.knell)Object.assign(ITEMS.knell,{dmg:4,acc:80});
// thorns only bite things that touch you: guns don't
function thRanged(atk){const p=B&&B.P&&B.P[atk];if(!p||!p.m)return false;const w=ITEMS[p.m.weapon];return !!(w&&w.kind==='gun'&&CURSK&&/^(atk|sp_)/.test(CURSK));}
// Spirit cost: a share of max Spirit. Older (lower-Sequence) abilities get cheaper as you advance. 5% to 30%.
function skTier(m,id){const sk=m&&m.path&&PATHS[m.path]&&PATHS[m.path].sk;if(!sk)return null;const i=sk.findIndex(t=>t.includes(id));return i<0?null:9-i;}
function spPct(m,id,base){const t=skTier(m,id),gap=t==null?0:Math.max(0,t-m.seq);return Math.max(5,Math.min(30,base*2.5*Math.pow(.7,gap)));}
const _actorSkillsV20=actorSkills;actorSkills=function(){const r=_actorSkillsV20(),p=B.P[B.actor];if(!p)return r;
 return r.map(a=>{if(!a.sp||a.id==='atk'||/^use_/.test(a.id)||!SKILLS[a.id])return a;const pct=spPct(p.m,a.id,SKILLS[a.id].sp);return {...a,sp:Math.max(1,Math.round((p.msp||p.sp)*pct/100)),spPct:Math.round(pct)};});};
// prices climb with the Sequence: formulas and the ingredients of higher potions
const FMUL={9:1,8:2,7:4,6:8,5:16,4:32},MMUL={9:1,8:1.6,7:2.8,6:5,5:9,4:16};
const MATSEQ={};for(const [f,r] of Object.entries(RECIPE)){const s=+f.slice(-1);for(const k of [...Object.keys(r.main),r.extra])MATSEQ[k]=Math.min(MATSEQ[k]||9,s);}
for(const k in MATS){const m=/^c_[a-z]+(\d)$/.exec(k);if(m)MATSEQ[k]=+m[1];}
const _formulaRowV20=formulaRow;formulaRow=function(f,p){return _formulaRowV20(f,Math.round(p*(FMUL[+f.slice(-1)]||1)));};
const _buyTileV20=buyTile;buyTile=function(id,p,...a){if(MATS[id]&&MATSEQ[id]&&p)p=Math.round(p*(MMUL[MATSEQ[id]]||1));return _buyTileV20(id,p,...a);};
// rogue Beyonders are rare in the East Borough
{const l=LOC('backlund','east2');if(l)l.pool=['cultist','acolyte','shadowh','cultist','acolyte','shadowh','rogue'];}
