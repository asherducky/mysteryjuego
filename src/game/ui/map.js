// ======================= MAP =======================
function pMap(){
 const nodes=Object.entries(REGIONS);
 const lines=Object.keys(ROUTES).map(r=>{const [a,b]=r.split('-');return `<line x1="${REGIONS[a].x}" y1="${REGIONS[a].y}" x2="${REGIONS[b].x}" y2="${REGIONS[b].y}" stroke="#4a4052" stroke-width="2" stroke-dasharray="6 6" vector-effect="non-scaling-stroke"/>`;}).join('');
 return `<h2>Map</h2><p class="small">Travel between regions. Each has its own foes, weather, people and markets.</p>
 <div class="map" style="margin-top:12px"><svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100"><rect width="100" height="100" fill="#15121a"/>
 <path d="M0,58 C20,52 35,66 50,60 S80,52 100,58 L100,100 L0,100Z" fill="#0d1822"/>${lines}</svg>
 ${nodes.map(([k,r])=>`<div class="node ${G.region===k?'here':''}" style="left:${r.x}%;top:${r.y}%" onclick="travel('${k}')"><div class="dot"></div><div class="lab">${r.n}${G.region===k?' · you are here':` · ${cashT(route(G.region,k).cost)}`}</div></div>`).join('')}</div>
 <div class="grid3" style="margin-top:12px">${nodes.map(([k,r])=>`<div class="box"><b>${r.n}</b><p class="small">${r.d}</p>${G.region===k?'<p class="small">You are here.</p>':`<button style="margin-top:6px" onclick="travel('${k}')" ${!can(route(G.region,k).cost)?'disabled':''}>${route(G.region,k).n} · ${cash(route(G.region,k).cost)}</button>`}</div>`).join('')}</div>`;
}
function travel(k){if(k===G.region)return;const r=route(G.region,k);if(!can(r.cost)){toast('Not enough money.');return;}G.money-=r.cost;G.region=k;save();toast(`You arrive in ${REGIONS[k].n}.`);page('explore');}
