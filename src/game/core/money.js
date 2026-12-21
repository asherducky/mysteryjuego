// ---- money: stored in soli (pence = 1/12 soli, pound = 20 soli) ----
function cash(soli,sz=14){const p=Math.round(soli*12);const L=Math.floor(p/240),s=Math.floor(p%240/12),d=p%12;const o=[];
 o.push(`${IC('pound',sz)}${L}`,`${IC('soli',sz)}${s}`,`${IC('pence',sz)}${d}`);return `<span class="cash">${o.join(' ')}</span>`;}
function cashT(soli){const p=Math.round(soli*12);const L=Math.floor(p/240),s=Math.floor(p%240/12),d=p%12;return [L?`£${L}`:'',s?`${s}s`:'',d||(!L&&!s)?`${d}d`:''].filter(Boolean).join(' ');}

