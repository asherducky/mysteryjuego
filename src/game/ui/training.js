// ======================= TRAINING =======================
let TM='me';
function pTrain(){
 const list=G.party.filter(m=>!m.merc);const m=list.find(x=>x.id===TM)||me();TM=m.id;const c=capsOf(m);AFTER.push(()=>drawRoom('vscene','train'));
 return `<h2>${townBuildings()[3].n}</h2><p class="small">Each mentor needs ${TRAIN_CD/1000}s between sessions. Stats can't pass your current cap; digesting your potion raises it. Mercenaries don't train. <button onclick="page('town')" style="margin-left:8px">Back to town</button></p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas>
 <div style="margin:10px 0">${list.map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="TM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <div class="grid2"><div class="box"><b style="color:#c9a24a">${m.name}</b> <span class="small">· ${seqLabel(m)}</span>${statBlock(m)}</div>
 <div class="box"><b>Mentors in ${REGIONS[G.region].n}</b>${MENTORS[G.region].filter(t=>t.stat!=='spi'||c.spi>0).map(t=>{const key=t.id+':'+m.id,cd=cdLeft(key),capped=m.st[t.stat]>=c[t.stat],lock=t.req&&!t.req(),cant=t.cost>0&&!can(t.cost);
  return `<div class="item"><span>${IC(t.stat)} ${t.n} <span class="small">· ${STATS[t.stat]} +${t.gain}</span><br><span class="small">${lock?t.reqd:capped?`${STATS[t.stat]} is at its cap (${c[t.stat]})`:t.d||(t.cost?`${cash(t.cost,12)} a session`:'Free')}${m.path?' · +3% digestion':''}</span></span>
  <button ${cd||capped||lock||cant?'disabled':''} onclick="train('${t.id}')">${cd?cdSpan(key):'Train'}</button></div>`;}).join('')}</div></div>`;
}
function train(id){const t=MENTORS[G.region].find(x=>x.id===id),m=G.party.find(x=>x.id===TM),key=id+':'+m.id;if(cdLeft(key))return;
 G.money-=t.cost;G.cd[key]=Date.now()+TRAIN_CD;const g=grow(m,t.stat,t.gain);const d=0;save();
 toast(`${m.name}: ${STATS[t.stat]} +${g.toFixed(1)}${d?` · digestion +${d}%`:''}${t.cost<0?` · earned ${cash(-t.cost)}`:''}`);page();}
function statBlock(m){const s=statsOf(m),c=capsOf(m),top=peakOf(m);
 return `<div style="margin-top:8px;display:grid;gap:5px">${Object.keys(STATS).filter(k=>c[k]>0).map(k=>`<div class="statrow" data-tip="${esc(`<b>${STATS[k]}</b><div class=small>${STATD[k]}<br>Now ${s[k].toFixed(1)} · current cap ${c[k]}${m.path?` · Seq ${m.seq} peak ${top[k]}`:''}${m.trait===k?'<br>Birth trait: +20% cap':m.trait==='all'?'<br>Birth trait: +5% cap':''}</div>`)}"><span>${IC(k,14)} ${STATS[k]}${m.trait===k?' <span style="color:#c9a24a">★</span>':''}</span><div class="bar st"><i style="width:${Math.min(100,s[k]/c[k]*100)}%"></i></div><span>${Math.floor(s[k])} / ${Math.floor(c[k])}</span></div>`).join('')}
 ${m.path?`<div class="statrow" data-tip="${esc(`<b>Digestion</b><div class=small>Fights and training digest your potion. It raises your stat caps toward the Sequence's peak. At 100% the next potion can't fail.</div>`)}"><span>Digestion</span><div class="bar dg"><i style="width:${m.dig}%"></i></div><span>${Math.floor(m.dig)}%</span></div>`:''}</div>`;}
