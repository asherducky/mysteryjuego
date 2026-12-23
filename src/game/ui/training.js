// ======================= TRAINING: one hall per town, each with its own pass, pace, mentors and styles =======================
let TM='me';
// lv: how good the hall is · cd: seconds a mentor rests between sessions · by: who vouches for you · q: their errand
const HALLS={
 tingen:{lv:1,cd:45,by:'mags',q:'tp1',say:'"No pass, no floor. Mags from the docks vouches for most of the lads here."'},
 sea:{lv:2,cd:40,by:'mercer',q:'tp2',say:'"Crew only. If Captain Mercer says you\'re crew, you\'re crew."'},
 pritz:{lv:2,cd:38,by:'hollis',q:'tp3',say:'"This is a navy yard. Miss Hollis at the shipping office writes the passes."'},
 backlund:{lv:3,cd:34,by:'hale',q:'tp4',say:'"Members and their guests, sir. Mr. Hale, the barrister, handles applications."'},
 bayam:{lv:4,cd:30,by:'cortez',q:'tp5',say:'"You fight here when Cortez says you fight here."'},
 amantha:{lv:5,cd:24,by:'ingrid',q:'tp6',say:'"The yard is for those who keep the Hermitage. Speak with Sister Ingrid."'}};
const hallOf=()=>HALLS[G.region]||{lv:1,cd:45};
const hallCd=()=>hallOf().cd*1000;
// saves from before passes keep every hall in a town where they have fought or trained
function passCheck(){if(G.flags.tpv)return;G.flags.tpv=1;for(const r in HALLS)if((G.wr[r]||0)>0||(MENTORS[r]||[]).some(t=>Object.keys(G.cd).some(k=>k.startsWith(t.id+':'))))G.flags['tp_'+r]=1;}
const hasPass=(r=G.region)=>{passCheck();return !HALLS[r]||!!G.flags['tp_'+r];};
function passAsk(){const H=hallOf();if(!H.by||hasPass())return;if(!G.met[H.by]){G.met[H.by]=1;save();toast(`You met ${CONTACTS[H.by].n}. ${CONTACTS[H.by].meet}`);}if(!G.q[H.q])acceptQ(H.q);else page();}
const hallPips=n=>`<span class="hpips" title="Hall quality ${n} of 5">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
const hallStyles=()=>Object.entries(STYLES).filter(([k,s])=>s.where===G.region);
function pTrain(){
 const H=hallOf(),R=REGIONS[G.region];AFTER.push(()=>drawRoom('vscene','train'));
 const head=`<h2>${bldName('train')}</h2><p class="small">${hallPips(H.lv)} Mentors rest ${H.cd}s between sessions${H.lv<5?'. Better halls teach more each time and rest less':', the shortest rest anywhere'}. ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas>`;
 if(!hasPass()){const c=CONTACTS[H.by],q=QUESTS[H.q],s=G.q[H.q],done=s&&qDone(H.q),kn=G.met[H.by];if(kn)AFTER.push(()=>drawPortrait('hpp',H.by));
  return head+`<div class="say"><span style="color:#c9a24a;font-style:normal">Doorman:</span> ${H.say}</div>
  <div class="grid2" style="margin-top:12px"><div class="box" style="display:flex;gap:14px">${kn?'<canvas id="hpp" width="72" height="96" style="width:72px;height:96px;flex:none;image-rendering:pixelated"></canvas>':''}<div><b>You need a pass</b><p class="small">${c.n} · ${c.role}</p>
   ${!s?`<p>${q.d}</p><p class="small" style="color:var(--gold)">${qNeedT(q)}</p><button class="gold" onclick="passAsk()">Ask ${c.n.split(' ').slice(0,/^(Mr|Mrs|Miss|Captain|Sister|Old)/.test(c.n)?9:1).join(' ')} for a pass</button>`
   :done?`<p>${q.n}: done.</p><button class="gold" onclick="turnIn('${H.q}')">Collect your pass</button>`
   :`<p>${q.d}</p><p class="small" style="color:var(--gold)">${qNeedT(q)} (${Math.min(qCount(H.q),q.need.n)}/${q.need.n})</p>${q.need.kind==='job'?`<button onclick="TTAB='time';page('town')">Go and find work</button>`:`<button onclick="page('explore')">Go out</button>`}`}</div></div>
  <div class="box"><b>Behind the door</b>${MENTORS[G.region].map(t=>`<div class="item"><span>${IC(t.stat)} ${t.n}</span><span class="small">${STATS[t.stat]} +${t.gain}</span></div>`).join('')}${hallStyles().map(([k,s])=>`<div class="item"><span>${s.n}</span><span class="small">fighting style</span></div>`).join('')}</div></div>`;}
 const list=G.party.filter(m=>!m.merc);const m=list.find(x=>x.id===TM)||me();TM=m.id;const c=capsOf(m);
 return head+`<div style="margin:12px 0">${list.map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="TM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <div class="grid2"><div class="box"><b style="color:#c9a24a">${m.name}</b> <span class="small">· ${seqLabel(m)}</span>${statBlock(m)}<p class="small">Stats stop at your current cap. Digesting your potion raises it. Mercenaries don't train.</p></div>
 <div class="box"><b>Mentors in ${R.n}</b>${MENTORS[G.region].filter(t=>t.stat!=='spi'||c.spi>0).map(t=>{const key=t.id+':'+m.id,cd=cdLeft(key),capped=m.st[t.stat]>=c[t.stat],lock=t.req&&!t.req(),cant=t.cost>0&&!can(t.cost);
  return `<div class="item"><span>${IC(t.stat)} ${t.n} <span class="small">· ${STATS[t.stat]} +${t.gain}</span><br><span class="small">${lock?t.reqd:capped?`${STATS[t.stat]} is at its cap (${c[t.stat]})`:t.d||(t.cost?`${cash(t.cost,12)} a session`:'Free')}</span></span>
  <button ${cd||capped||lock||cant?'disabled':''} onclick="train('${t.id}')">${cd?cdSpan(key):'Train'}</button></div>`;}).join('')}</div></div>`;
}
function train(id){const t=MENTORS[G.region].find(x=>x.id===id),m=G.party.find(x=>x.id===TM),key=id+':'+m.id;if(cdLeft(key)||!hasPass())return;
 G.money-=t.cost;G.cd[key]=Date.now()+hallCd();const g=grow(m,t.stat,t.gain);save();
 toast(`${m.name}: ${STATS[t.stat]} +${g.toFixed(1)}${t.cost<0?` · earned ${cash(-t.cost)}`:''}`);page();}
function statBlock(m){const s=statsOf(m),c=capsOf(m),top=peakOf(m);
 return `<div style="margin-top:8px;display:grid;gap:5px">${Object.keys(STATS).filter(k=>c[k]>0).map(k=>`<div class="statrow" data-tip="${esc(`<b>${STATS[k]}</b><div class=small>${STATD[k]}<br>Now ${s[k].toFixed(1)} · current cap ${c[k]}${m.path?` · Seq ${m.seq} peak ${top[k]}`:''}${m.trait===k?'<br>Birth trait: +20% cap':m.trait==='all'?'<br>Birth trait: +5% cap':''}</div>`)}"><span>${IC(k,14)} ${STATS[k]}${m.trait===k?' <span style="color:#c9a24a">★</span>':''}</span><div class="bar st"><i style="width:${Math.min(100,s[k]/c[k]*100)}%"></i></div><span>${Math.floor(s[k])} / ${Math.floor(c[k])}</span></div>`).join('')}
 ${m.path?`<div class="statrow" data-tip="${esc(`<b>Digestion</b><div class=small>Fights and acting out your role digest your potion; training doesn't. Digestion raises your stat caps toward the Sequence's peak. At 100% the next potion can't fail.</div>`)}"><span>Digestion</span><div class="bar dg"><i style="width:${m.dig}%"></i></div><span>${Math.floor(m.dig)}%</span></div>`:''}</div>`;}
