// ======================= v18: the Sonia Sea opens, boss phases, contacts by region =======================
// ---- moves ----
Object.assign(MOVES,{
 instigate:{n:'Instigation',g:'☾',el:'mind',m:.8,fx:'charm',pst:{k:'panic',v:1,ch:.35,lab:'Instigated'}},
 conceal:{n:'Shadow Concealment',g:'◌',tactic:1},
 scent:{n:'Catch the Scent',g:'⚠',tactic:1},
 desire:{n:'Desire Curse',g:'☾☾',el:'mind',m:1.3,all:1,fx:'drain'},
 rend:{n:'Rend',g:'⚔⚔',el:'phys',m:1.7,fx:'claw',pst:{k:'bleed',v:3}},
 latch:{n:'Latch On',g:'☾',el:'spirit',m:.9,fx:'drain',leech:.5,sap:6},
 kindword:{n:'A Kind Word',g:'✚',tactic:1}});
// phases fire as HP crosses each line
const _applyHitV18=applyHit;applyHit=function(k,v){const r=_applyHitV18(k,v);const E=B&&B.E&&B.E[k];if(!E||E.hp<=0)return r;const M=MOBS[E.id];
 if(M&&M.phases){E.ph=E.ph||0;while(E.ph<M.phases.length&&E.hp/E.max<=M.phases[E.ph].at){const P=M.phases[E.ph++];setTimeout(()=>{if(!B||B.over)return;
  num(k,P.txt,'#ffe080');shakeT=10;fxAura(U[k],'#ff6040',900);if(P.moves){E.moves=[...P.moves];E.q=[rand(P.moves),rand(P.moves)];}if(P.fx)for(const [s,n] of Object.entries(P.fx))E.fx[s]=Math.max(E.fx[s]||0,n);
  if(P.fx&&P.fx.dodge){E.dodge=(E.dodge||0)+40;E.dodgeT=B.round+P.fx.dodge;}if(P.heal)E.hp=Math.min(E.max,E.hp+Math.round(E.max*P.heal));if(P.wx){weather=P.wx;}render();},400);}}
 return r;};
const _v9RoundV18=v9Round;v9Round=function(){_v9RoundV18();if(!B)return;for(const E of Object.values(B.E))if(E.dodgeT&&B.round>=E.dodgeT){E.dodge=Math.max(0,(E.dodge||0)-40);E.dodgeT=0;}};
// what the tactic moves do
const _enemyActV18=enemyAct;enemyAct=async function(k){const e=B.E[k],mv=e.q[0];
 if(mv==='conceal'||mv==='scent'||mv==='kindword'){e.q.shift();e.q.push(rand(e.moves.filter(x=>x!==mv))||'strike');const src=U[k];
  if(mv==='conceal'){e.dodge=(e.dodge||0)+50;e.dodgeT=B.round+2;fx2({k:'fade',u:src,life:40});num(k,'Hides in the shadows','#8090a8');}
  if(mv==='scent'){const t=rand(aliveP());if(t){B.P[t].fx.exposed=Math.max(B.P[t].fx.exposed||0,3);num(t,'Hunted · Exposed','#ff6040');}fxAura(src,'#d02020',700);}
  if(mv==='kindword'){e.hp=Math.min(e.max,e.hp+Math.round(e.max*.02));for(const t of aliveP()){const P=B.P[t];P.mind=Math.min(P.mmax,P.mind+Math.round(P.mmax*.06));}num(k,'"You\'re doing so well."','#e0e0ff');}
  await wait(900);return;}
 return _enemyActV18(k);};
// ---- the Sonia Sea and Bayam open (Sequence 8+, by ship from Pritz) ----
for(const k of ['bayam','sea'])if(REGIONS[k]){REGIONS[k].hidden=0;REGIONS[k].later=null;}
REGIONS.sea.n='The Sonia Sea';
REGIONS.bayam.weather={rain:20,storm:14,fog:8,crimson:4};REGIONS.sea.weather={rain:16,storm:22,fog:10};
// ---- contacts grouped by region ----
const conRegion=k=>Object.keys(REGIONS).find(r=>REGIONS[r].contacts.includes(k))||'tingen';
let CONREG='all';
const _pPeopleV18=pPeople;pPeople=function(){let h=_pPeopleV18();if(FACV)return h;
 const regs=[...new Set(Object.keys(CONTACTS).filter(k=>G.met[k]).map(conRegion))];if(regs.length<2)return h;
 const chips=`<div style="margin-top:8px">${['all',...regs].map(r=>`<button ${CONREG===r?'class="gold"':''} onclick="CONREG='${r}';page()">${r==='all'?'All':REGIONS[r].n}</button>`).join(' ')}</div>`;
 h=h.replace('<div class="grid3" style="margin-top:12px">',chips+'<div class="grid3" style="margin-top:12px">');
 const order=Object.keys(REGIONS);
 h=h.replace(/<div class="box click" onclick="CON='([a-z0-9_]+)';page\('contact'\)" style="display:flex;gap:10px">/g,(m0,k)=>{const r=conRegion(k),hide=CONREG!=='all'&&r!==CONREG;
  return `<div class="box click" onclick="CON='${k}';page('contact')" style="display:${hide?'none':'flex'};gap:10px;order:${order.indexOf(r)}" title="${REGIONS[r].n}">`;});
 return h.replace(/<div class="small">([^<]*)<\/div><div style="margin-top:4px">/g,(m0,role)=>m0);};

