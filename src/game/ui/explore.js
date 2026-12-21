// ======================= EXPLORE =======================
function pExplore(){
 const R=REGIONS[G.region];
 const Wt=Object.entries(R.weather).map(([w,c])=>`${WEATHER[w].n} ${c}%`).join(' · ');
 AFTER.push(()=>drawTown('tprev',true));
 return `<h2>${R.n}</h2><p class="small">${R.d}</p>
 <div class="box click" style="margin-top:12px;padding:0;overflow:hidden;position:relative" onclick="page('town')"><canvas id="tprev" width="1128" height="360" style="width:100%;display:block;aspect-ratio:1128/360"></canvas>
  <div style="position:absolute;left:0;right:0;bottom:0;padding:12px 16px;background:linear-gradient(#0b0a0f00,#0b0a0fe8 60%);display:flex;align-items:center;gap:12px"><b style="font-size:17px">Go into town</b><span class="small">${townBuildings().map(b=>b.n).join(' · ')}${alleyVenues().length?' · a side alley':''}</span><button class="gold" style="margin-left:auto">Enter</button></div></div>
 <h3>Go out</h3><div class="grid3">${R.locs.map(l=>`<div class="box click" onclick="startFight('${l.id}')"><b>${l.n}</b><p class="small">${l.d}</p>
  ${l.wmob?`<p class="small">${Object.entries(l.wmob).map(([w,m])=>`${WEATHER[w].n}: ${G.seen[m]?MOBS[m].n:'???'}`).join(' · ')}</p>`:''}</div>`).join('')}</div>
 <p class="small" style="margin-top:6px">Weather when you go out: usually calm · ${Wt}</p>`;
}
