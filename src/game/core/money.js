// from 100 pounds up only the pounds are shown; cashFull always gives the exact sum
const BIGCASH=24000;
// ---- money: stored in soli (pence = 1/12 soli, pound = 20 soli) ----
function cash(soli,sz=14){const p=Math.round(soli*12);const L=Math.floor(p/240),s=Math.floor(p%240/12),d=p%12;const o=[];
 if(L)o.push(`${IC('pound',sz)}${L}`);if(p>=BIGCASH)return `<span class="cash">${o[0]}</span>`;if(s)o.push(`${IC('soli',sz)}${s}`);if(d||!o.length)o.push(`${IC('pence',sz)}${d}`);return `<span class="cash">${o.join(' ')}</span>`;}
function cashFull(soli){const p=Math.round(soli*12);const L=Math.floor(p/240),s=Math.floor(p%240/12),d=p%12;return [L?`£${L}`:'',s?`${s}s`:'',d||(!L&&!s)?`${d}d`:''].filter(Boolean).join(' ');}

function cashT(soli){return Math.round(soli*12)>=BIGCASH?`£${Math.floor(Math.round(soli*12)/240)}`:cashFull(soli);}
