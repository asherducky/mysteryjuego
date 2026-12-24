// ======================= who may travel where, by the best Sequence in the active party =======================
const RSEQ={sea:8,bayam:8,amantha:7,berserk:5,balam:5,wbalam:5};
const bestSeq=()=>Math.min(10,...actP().filter(m=>!m.merc).map(seqOf));
const regLock=k=>RSEQ[k]&&bestSeq()>RSEQ[k]?RSEQ[k]:0;
const RLOCKT={sea:'No captain takes ordinary people out there.',bayam:'No captain takes ordinary people out there.',amantha:'The sledge drivers look at you, look at the mountains, and shake their heads.',berserk:'The steamer office looks you over and closes the ledger.',balam:'The steamer office looks you over and closes the ledger.',wbalam:'The steamer office looks you over and closes the ledger.'};
const _travelLk=travel;travel=function(k){const s=k!==G.region&&regLock(k);if(s){toast(`${RLOCKT[k]} Someone in your party must be Sequence ${s} or better.`);return;}TRV=k;return _travelLk(k);};
const _pMapLk=pMap;pMap=function(){let h=_pMapLk();const k=MAPSEL,s=k&&k!==G.region&&regLock(k);
 h=h.replace('Captains only take Sequence 8 and up.','You need someone at Sequence 8.');
 if(s){const i=h.indexOf(`onclick="travel('${k}')"`),a=h.lastIndexOf('<button',i),b=h.indexOf('</button>',i);if(i>0)h=h.slice(0,a)+`<button disabled style="margin-top:10px;width:100%">Opens at Sequence ${s}</button>`+h.slice(b+9);}return h;};
// every Sequence 8 potion can be made without leaving Loen: creatures from the seas that also turn up on this side
for(const [id,L] of Object.entries({pdocks:['parrot','warbird'],pflats:['marlin','nagapriest'],docks2:['honeyg','prowler'],hpass:['swordflower','springelf'],hruin:['youngunicorn']}))
 for(const r of Object.values(REGIONS))for(const l of r.locs)if(l.id===id)for(const m of L)if(MOBS[m]&&!l.pool.includes(m))l.pool.push(m);
for(const l of REGIONS.pritz.locs)if(l.id==='pflats')l.wmob={...(l.wmob||{}),storm:'diver'};
// Amantha opens at Sequence 7, so the formulas needed to get there are also sold at the Backlund gathering
Object.assign(VENUES.gather_backlund.formulas,{giant8:90,giant7:210,death7:210});
