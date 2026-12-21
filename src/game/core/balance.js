// ======================= v10: balance, lineup, contracts, duels, discovery, save slots, Loen map, town =======================
// ---------- sequence power: each Sequence multiplies HP, Mind and damage ----------
const PWR={10:1,9:1.2,8:1.6,7:2.3,6:3.2};
function pw(s){return PWR[Math.max(6,Math.min(10,s|0))]||1;}
const _derivedV10=derived;derived=function(m){const d=_derivedV10(m),f=m.merc?1:pw(seqOf(m));d.hp=Math.round(d.hp*f);d.mind=Math.round(d.mind*f);d.pow=f;return d;};
// hired muscle is ordinary people: no better than a fit human
Object.assign(MERCS.thug.st,{phy:5,end:4,mnd:3,spi:0,spd:3});MERCS.thug.body='wool';
Object.assign(MERCS.deckhand.st,{phy:5,end:4,mnd:4,spi:0,spd:5});
Object.assign(MERCS.marksman.st,{phy:4,end:3,mnd:4,spi:0,spd:5});
// the Berserk Sea is the most violent water in the world
REGIONS.sea.pow=1.25;REGIONS.sea.d='The most violent sea in the world. Storms, pirates and worse below. Sequence 8 and up.';
for(const l of REGIONS.sea.locs)if(l.dz!=null&&l.dz>8)l.dz=8;
REGIONS.bayam.d='A pirate port on the Rorsted Archipelago, at the edge of the jungle. Sequence 8 and up.';
const _travelV10=travel;travel=function(k){if(k==='sea'&&partySeq()>8){toast('No captain sails the Berserk Sea with ordinary people aboard. (Sequence 8 or better)');return;}_travelV10(k);};

// ---------- discovery: potions and Sequences stay hidden until you learn they exist ----------
function knowsPot(){return !!G&&(G.party.some(m=>m.path)||Object.keys(G.formulas||{}).length>0||PK.some(k=>G.kp&&G.kp[k]));}
const _seqLabelV10=seqLabel;seqLabel=function(m){if(!m.merc&&!m.path)return 'Mundane';return _seqLabelV10(m);};
const _pPotionV10=pPotion;pPotion=function(){if(!knowsPot()){TAB='party';return pParty();}return _pPotionV10();};

// ---------- encounter tracking for the Index ----------
function markSeen(){if(!G||!B)return;G.sw=G.sw||{};G.sx=G.sx||{};G.sw[weather]=1;
 for(const s of [...Object.values(B.P),...Object.values(B.E)])for(const k in s.fx||{})if(STATUS[k])G.sx[k]=1;}
const _nextTurnV10=nextTurn;nextTurn=function(){markSeen();return _nextTurnV10.apply(this,arguments);};
const _endRoundV10=endRound;endRound=function(){markSeen();return _endRoundV10.apply(this,arguments);};
const _pIndexV10=pIndex;pIndex=function(){
 if(IDX!=='weather'&&IDX!=='status'){let h=_pIndexV10();
  if(IDX==='stats'&&knowsPot())h=h.replace('<div class="box"><b>Money</b>',`<div class="box"><b>Sequence power</b><p class="small">Each Sequence multiplies HP, Mind and all damage: Mundane ×1 · Seq 9 ×${PWR[9]} · Seq 8 ×${PWR[8]} · Seq 7 ×${PWR[7]}. Strength adds more to physical hits, Spirit more to mystical ones.</p></div><div class="box"><b>Money</b>`);
  if(IDX==='stats'&&!knowsPot())h=h.replace(/<div class="box"><b>Caps, digestion, birth traits<\/b>.*?<\/div>/,'<div class="box"><b>Limits</b><p class="small">Ordinary people are capped at 5 (Spirit 0). Training raises you to that cap and no further.</p></div>');
  return h;}
 const cur=IDX;IDX='__';let h=_pIndexV10();IDX=cur;h=h.replace(`class="opt " onclick="IDX='${cur}'`,`class="opt on" onclick="IDX='${cur}'`);
 const sw=G.sw||{},sx=G.sx||{};let body;
 if(cur==='weather'){const ws=Object.entries(WEATHER).filter(([k])=>k==='clear'||sw[k]);
  body=`<div class="grid3">${ws.map(([k,w])=>`<div class="box"><b>${w.n}</b><p class="small">${w.d||'No effects. The default.'}</p><p class="small">${Object.values(REGIONS).filter(r=>r.weather[k]).map(r=>`${r.n} ${r.weather[k]}%`).join(' · ')}</p></div>`).join('')}</div><p class="small" style="margin-top:8px">${Object.keys(WEATHER).length-ws.length} kinds of weather you have never fought in.</p>`;}
 else{const ss=Object.entries(STATUS).filter(([k])=>sx[k]);
  body=`<div class="grid3">${ss.map(([k,s])=>`<div class="box"><span class="ic" style="border-color:${s.c};color:${s.c}">${s.g}</span> ${s.n}<p class="small">${s.d}</p></div>`).join('')}
  <div class="box"><b>Damage numbers</b><p class="small"><span style="color:${EL.phys}">Physical</span> · <span style="color:${EL.mind}">Mind</span> · <span style="color:${EL.spirit}">Spirit</span> · <span style="color:${EL.heal}">Heal</span>. The grey line lists modifiers.</p></div></div><p class="small" style="margin-top:8px">${Object.keys(STATUS).length-ss.length} effects you have never seen in a fight.</p>`;}
 return h+body;};

