// ===== v37: slots keep their position, Known cards can be reordered =====
// m.slots stays the compact list everything else reads; m.slotPos keeps where each card sits (gaps allowed)
const _slotsOf37=slotsOf;slotsOf=function(m){const r=_slotsOf37(m);if(!m||m.merc)return r;const n=nSlots(m);
 let P=(m.slotPos||r.slice()).slice(0,n).map(x=>x&&r.includes(x)?x:null);while(P.length<n)P.push(null);
 for(const s of r)if(!P.includes(s)){const e=P.indexOf(null);if(e>=0)P[e]=s;}
 m.slotPos=P;m.slots=P.filter(Boolean);return m.slots;};
function akReorder(id,before){const m=G.party.find(x=>x.id===AB);if(!m||id===before)return false;const all=knownSkills(m);
 let K=(m.kOrder||[]).filter(x=>all.includes(x));for(const s of all)if(!K.includes(s))K.push(s);
 K=K.filter(x=>x!==id);const i=K.indexOf(before);K.splice(i<0?K.length:i,0,id);m.kOrder=K;AKDROP=id;save();return true;}
(function(){const s=document.createElement('style');s.textContent=`.akc.hot{border-color:#7ab4e8;box-shadow:-6px 0 0 -2px #7ab4e8;transform:translateX(6px)}`;document.head.appendChild(s);})();
