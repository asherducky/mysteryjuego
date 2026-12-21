// ======================= v9: pages, trust, quests, learned-only index, inventory =======================
function v9fix(){if(!G)return;
 for(const k of ['tp','q','kills','km','ki','kp','flags','log'])if(!G[k])G[k]=k==='log'?[]:{};
 G.items=G.items.filter(i=>ITEMS[i]);for(const m of G.party)for(const s of ['weapon','body','acc','art'])if(m[s]&&!ITEMS[m[s]])m[s]=s==='body'?'wool':s==='weapon'?'cane':null;
 for(const m of G.party){if(m.path)G.kp[m.path]=1;for(const s of ['weapon','body','acc','art'])if(m[s])G.ki[m[s]]=1;if(m.slots)m.slots=m.slots.filter(s=>SKILLS[s]);}
 for(const i of G.items)G.ki[i]=1;for(const k in G.mats)if(G.mats[k]>0)G.km[k]=1;for(const f in G.formulas)G.kp[f.replace(/\d/g,'')]=1;
 if(G.met.rook&&G.q.r1&&G.q.r1.st)G.flags.woods=1;}
const knowPath=p=>{if(G&&p&&!G.kp[p]){G.kp[p]=1;}};
const _addMat=addMat;addMat=(k,n=1)=>{_addMat(k,n);if(G.km)G.km[k]=1;};
const trustOf=c=>Math.min(5,Math.floor(((G.tp&&G.tp[c])||0)/3));
function addTrust(c,n){G.tp[c]=Math.min(15,Math.max(0,(G.tp[c]||0)+n));}
const partySeq=()=>Math.min(...G.party.map(m=>m.merc?10:seqOf(m)));
function locState(l){if(!l.open&&!l.rev)return 'open';if(l.open&&l.open())return 'open';if(l.rev&&partySeq()<=l.rev)return 'open';return l.rumor?'rumor':'hidden';}
const showMap=()=>isBeyonder()||G.flags.map||G.region!=='tingen';
// ---------- navigation ----------
function page(tab){if(tab)TAB=tab;if(B&&!B.over)B.over='left';setMode('page');for(const k in U)delete U[k];v9fix();
 const tabs=[['explore','Explore'],...(showMap()?[['map','Map']]:[]),['party','Party'],['equip','Inventory'],['people','Connections'],['quests','Quests'],['index','Index']];
 const qReady=Object.keys(G.q).filter(id=>G.q[id].st==='active'&&qDone(id)).length;
 $('nav').innerHTML=TAB==='create'?`<span class="brand">BEYOND THE FOG</span>`:`<span class="brand">BEYOND THE FOG</span>${tabs.map(([k,n])=>`<span class="tab ${TAB===k||(k==='people'&&TAB==='contact')?'on':''}" onclick="page('${k}')">${n}${k==='quests'&&qReady?` <span style="color:#8ff0a0">●</span>`:''}</span>`).join('')}
 <span class="right"><span>${REGIONS[G.region].n}</span><span class="money">${cash(G.money)}</span><button onclick="toggleDebug()" title="Debug panel (\`)">⚙</button><button onclick="save();titleScreen()">Menu</button></span>`;
 const F={explore:pExplore,town:pTown,map:pMap,party:pParty,abil:pAbil,equip:pEquip,people:pPeople,contact:pContact,quests:pQuests,index:pIndex,venue:pVenue,shop:pShop,apoth:pApoth,potion:pPotion,create:pCreate,train:pTrain,bar:pBar,alley:pAlley,case:pCase}[TAB]||pExplore;
 AFTER.length=0;$('page').innerHTML=F();AFTER.forEach(f=>f());if(DBG)drawDebug();}
// ---------- explore ----------
let WARN=null;
const dzT=dz=>dz>=10?'Mundane':`Seq ${dz}`;
function pExplore(){
 const R=REGIONS[G.region],ps=partySeq();
 const Wt=Object.entries(R.weather).map(([w,c])=>`${WEATHER[w].n} ${c}%`).join(' · ');AFTER.push(()=>drawTown('tprev',true));
 const locs=R.locs.map(l=>[l,locState(l)]).filter(([l,s])=>s!=='hidden');
 const card=([l,s])=>{const hard=l.dz!=null&&l.dz<ps-0;const col=l.dz==null?'#9a96a4':l.dz<ps?'#e8707a':l.dz===ps?'#e0c870':'#8ff0a0';
  if(s==='rumor')return `<div class="box lock"><b style="color:#5a5262">${l.n}</b> <span class="small">· ${dzT(l.dz)}</span><p class="small">${l.rumor}</p></div>`;
  return `<div class="box click" onclick="goOut('${l.id}')"><b>${l.n}</b> <span class="small" style="color:${col}">· ${dzT(l.dz)}${hard?' · dangerous':''}</span><p class="small">${l.d}</p>
  ${l.wmob?`<p class="small">${Object.entries(l.wmob).map(([w,m])=>`${WEATHER[w].n}: ${G.seen[m]?MOBS[m].n:'???'}`).join(' · ')}</p>`:''}</div>`;};
 const w=WARN&&R.locs.find(l=>l.id===WARN);
 const jd=cdLeft('job'),cd=cdLeft('case'),rd=cdLeft('read');
 return `<h2>${R.n}</h2><p class="small">${R.d}</p>
 <div class="box click" style="margin-top:12px;padding:0;overflow:hidden" onclick="page('town')"><canvas id="tprev" width="1128" height="150" style="width:100%;display:block;image-rendering:pixelated"></canvas>
  <div style="padding:10px 14px"><b>Go into town</b> <span class="small">· shops, the apothecary, training, the bar${Object.values(VENUES).some(v=>v.region===G.region)?' and places only some people know about':''}</span></div></div>
 ${w?`<div class="box" style="margin-top:12px;border-color:#e8707a"><b style="color:#e8707a">Too dangerous?</b><p class="small">${w.n} has ${dzT(w.dz)} foes. Your strongest member is ${dzT(ps)}.</p><button onclick="WARN=null;page()">Stay</button> <button class="gold" onclick="WARN=null;startFight('${w.id}')">Go anyway</button></div>`:''}
 <h3>Go out</h3><div class="grid3">${locs.map(card).join('')}</div>
 <p class="small" style="margin-top:6px">Weather when you go out: usually calm · ${Wt}</p>
 <h3>Other things to do</h3><div class="grid3">
  <div class="box"><b>Day job</b><p class="small">${G.region==='sea'?'Deck work':G.region==='backlund'?'Factory shifts':'Dock work for Mags\'s crew'}: a little money, sometimes a rumour.</p><button ${jd?'disabled':''} onclick="dayJob()">${jd?cdSpan('job'):'Work'}</button></div>
  <div class="box"><b>Investigate</b><p class="small">Follow up on something odd in town. Your stats decide how it goes.</p><button ${cd?'disabled':''} onclick="startCase()">${cd?cdSpan('case'):'Look around'}</button></div>
  <div class="box"><b>Read the papers</b><p class="small">News, gossip and the odd clue. Small Mind gain.</p><button ${rd?'disabled':''} onclick="readPapers()">${rd?cdSpan('read'):'Read'}</button></div></div>`;}
function goOut(id){const l=REGIONS[G.region].locs.find(x=>x.id===id);if(l.dz!=null&&l.dz<partySeq()){WARN=id;page();return;}startFight(id);}
function dayJob(){if(cdLeft('job'))return;G.cd.job=Date.now()+60000;const pay=G.region==='tingen'?2+Math.random()*2:4+Math.random()*3;G.money+=Math.round(pay*12)/12;grow(me(),'end',.15);
 for(const id in G.q)if(G.q[id].st==='active'&&QUESTS[id].need.kind==='job')G.q[id].prog=(G.q[id].prog||0)+1;
 let msg=`A long shift. +${cash(Math.round(pay*12)/12)}, Endurance +0.15.`;const unmet=REGIONS[G.region].contacts.filter(c=>!G.met[c]);
 if(unmet.length&&Math.random()<.35)msg+=` You hear: ${CONTACTS[rand(unmet)].hint}`;save();toast(msg);page();}
function readPapers(){if(cdLeft('read'))return;G.cd.read=Date.now()+45000;const g=grow(me(),'mnd',.2);const lines=['A sailor found drowned with a smile on his face.','The Church warns against "unlicensed fortune tellers".','Strange lights reported over Raphael Cemetery.','Dock strike threatened on the Tussock.','A Backlund gentleman pays well for "curiosities".'];
 save();toast(`${rand(lines)} (Mind +${g.toFixed(1)})`);page();}
let CASE=null;
function startCase(){if(cdLeft('case'))return;G.cd.case=Date.now()+90000;CASE=rand(CASES);save();page('case');}
function pCase(){const c=CASE;if(!c)return pExplore();const s=statsOf(me());
 return `<h2>${c.n}</h2><div class="say">${c.d}</div><div class="grid2" style="margin-top:12px">${c.ch.map((o,i)=>`<div class="box click" onclick="resolveCase(${i})"><b>${o.t}</b><p class="small">${IC(o.st,13)} ${STATS[o.st]} check · you have ${Math.floor(s[o.st])} (better at ${o.dc}+)</p></div>`).join('')}</div>`;}
function resolveCase(i){const o=CASE.ch[i],s=statsOf(me())[o.st],ch=Math.max(.15,Math.min(.95,.5+(s-o.dc)*.15));const ok=Math.random()<ch;CASE=null;
 if(ok){const r=o.okR||{};if(r.money)G.money+=r.money;if(r.mat)addMat(r.mat);if(r.tp){addTrust(r.tp[0],r.tp[1]);}grow(me(),o.st,.2);save();
  toast(`${o.ok}${r.money?` +${cash(r.money)}`:''}${r.mat?` Found: ${MATS[r.mat].n}.`:''}${r.tp&&G.met[r.tp[0]]?` (${CONTACTS[r.tp[0]].n} trusts you more.)`:''}`);page('explore');}
 else{save();toast(o.bad);if(o.badF){setTimeout(()=>startFight(o.badF),800);}else page('explore');}}
// ---------- quests ----------
const qCount=id=>{const q=QUESTS[id],n=q.need;if(n.kind==='kill')return (G.kills[n.mob]||0)-(G.q[id].base||0);if(n.kind==='win')return (G.locw[n.loc]||0)-(G.q[id].base||0);if(n.kind==='mat')return G.mats[n.mat]||0;if(n.kind==='job')return G.q[id].prog||0;return 0;};
const qDone=id=>qCount(id)>=QUESTS[id].need.n;
const qNeedT=q=>{const n=q.need;return n.kind==='kill'?`Defeat ${n.n} ${MOBS[n.mob].n}${n.n>1?'s':''}`:n.kind==='win'?`Win ${n.n} fight${n.n>1?'s':''} in ${Object.values(REGIONS).flatMap(r=>r.locs).find(l=>l.id===n.loc).n}`:n.kind==='mat'?`Bring ${n.n} ${MATS[n.mat].n}`:`Do ${n.n} day job`;};
const qRwT=q=>[q.rw.money?cashT(q.rw.money):'',q.rw.item?ITEMS[q.rw.item].n:'',q.rw.tp?'trust':''].filter(Boolean).join(' · ');
const qAvail=id=>{const q=QUESTS[id];return G.met[q.by]&&!G.q[id]&&trustOf(q.by)>=q.t&&(!q.after||G.q[q.after]&&G.q[q.after].st==='done');};
function acceptQ(id){const q=QUESTS[id];if(!qAvail(id))return;const n=q.need;G.q[id]={st:'active',base:n.kind==='kill'?(G.kills[n.mob]||0):n.kind==='win'?(G.locw[n.loc]||0):0,prog:0};if(q.pre)G.flags[q.pre]=1;
 G.log.unshift(`${CONTACTS[q.by].n}: "${q.d}"`);G.log=G.log.slice(0,12);save();toast(`Quest taken: ${q.n}.${q.note?' '+q.note:''}`);page();}
function turnIn(id){const q=QUESTS[id];if(!G.q[id]||G.q[id].st!=='active'||!qDone(id))return;if(q.need.kind==='mat')G.mats[q.need.mat]-=q.need.n;
 const r=q.rw;if(r.money)G.money+=r.money;if(r.tp)addTrust(q.by,r.tp);if(r.item){G.items.push(r.item);G.ki[r.item]=1;}for(const f of r.flags||[])G.flags[f]=1;G.q[id].st='done';save();
 toast(`${q.n} done. ${qRwT(q)}.${r.flags&&r.flags.includes('map')?' The Map is open: you can travel now.':''}`);page();}
function qRow(id,showBy){const q=QUESTS[id],s=G.q[id],c=s?qCount(id):0,done=s&&qDone(id);
 return `<div class="item"><span><span style="color:#e8e2d4">${q.n}</span>${showBy?` <span class="small">· ${CONTACTS[q.by].n}</span>`:''}<br><span class="small">${q.d}</span><br><span class="small" style="color:${done?'#8ff0a0':'#c9a24a'}">${qNeedT(q)}${s&&s.st==='active'?` (${Math.min(c,q.need.n)}/${q.need.n})`:''}</span><span class="small"> · Reward: ${qRwT(q)}${q.note?` · ${q.note}`:''}</span></span>
 ${!s?`<button onclick="acceptQ('${id}')">Accept</button>`:s.st==='done'?'<span class="small">done</span>':done?`<button class="gold" onclick="turnIn('${id}')">Turn in</button>`:'<span class="small">active</span>'}</div>`;}
function pQuests(){const all=Object.keys(QUESTS);const act=all.filter(id=>G.q[id]&&G.q[id].st==='active'),av=all.filter(qAvail),dn=all.filter(id=>G.q[id]&&G.q[id].st==='done');
 const locked=all.filter(id=>G.met[QUESTS[id].by]&&!G.q[id]&&!qAvail(id)).length;
 return `<h2>Quests</h2><p class="small">People you know ask for help. Doing it earns their trust, and trust opens what they offer.</p>
 <div class="box" style="margin-top:12px"><b>Active</b>${act.map(id=>qRow(id,1)).join('')||'<p class="small">None. Take one below or from someone in Connections.</p>'}</div>
 <div class="box" style="margin-top:12px"><b>Available</b>${av.map(id=>qRow(id,1)).join('')||'<p class="small">Nothing new. Meet more people, or earn more trust.</p>'}${locked?`<p class="small">${locked} more open up as people trust you more.</p>`:''}</div>
 ${dn.length?`<div class="box" style="margin-top:12px"><b>Completed</b>${dn.map(id=>`<div class="small">✓ ${QUESTS[id].n} · ${CONTACTS[QUESTS[id].by].n}</div>`).join('')}</div>`:''}`;}
// ---------- connections ----------
let CON=null;
const trustBar=c=>{const t=trustOf(c),p=(G.tp[c]||0)%3;return `<span class="trust">${[0,1,2,3,4].map(i=>`<i class="${i<t?'on':i===t&&t<5&&p?'part':''}"></i>`).join('')}</span>`;};
function pPeople(){
 const mine=Object.keys(CONTACTS).filter(k=>G.met[k]);const unmet=Object.keys(CONTACTS).filter(k=>!G.met[k]&&REGIONS[G.region].contacts.includes(k));
 AFTER.push(()=>mine.forEach(k=>drawPortrait('pp_'+k,k)));
 return `<h2>Connections</h2><p class="small">People you know. Trust grows from their quests, visits and gifts, and opens what they offer.</p>
 <div class="grid3" style="margin-top:12px">${mine.map(k=>{const c=CONTACTS[k],P=PEOPLE[k],qa=Object.keys(QUESTS).filter(id=>QUESTS[id].by===k&&(qAvail(id)||(G.q[id]&&G.q[id].st==='active'&&qDone(id)))).length;
  return `<div class="box click" onclick="CON='${k}';page('contact')" style="display:flex;gap:10px"><canvas id="pp_${k}" width="72" height="96" style="width:54px;height:72px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <div><b style="color:#c9a24a">${c.n}</b><div class="small">${c.role}</div><div style="margin-top:4px">${trustBar(k)}</div>${qa?`<div class="small" style="color:#8ff0a0">${qa} quest${qa>1?'s':''} for you</div>`:''}</div></div>`;}).join('')||'<p class="small">You know nobody yet. Ask around at the bar.</p>'}</div>
 ${unmet.length?`<h3>Heard of</h3><div class="grid3">${unmet.map(k=>`<div class="box lock"><b style="color:#5a5262">Someone in ${REGIONS[G.region].n}</b><p class="small">${CONTACTS[k].hint}</p></div>`).join('')}</div>`:''}`;}
function drawPortrait(id,k,big){const c=$(id);if(!c)return;const L=PEOPLE[k].look,sc=Math.round(PX*(big?1.1:.62))/PX;const u=lookUnit(L,'none',c.width/2/sc,c.height/sc+(big?6:70));onCanvas(c,x=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#2a2d35';x.fillRect(0,0,c.width,c.height);x.setTransform(sc,0,0,sc,0,0);x.fillStyle='#1e2026';x.fillRect(0,u.y,c.width/sc,60);person(u,false);});}
function pContact(){const k=CON,c=CONTACTS[k],P=PEOPLE[k],t=trustOf(k);if(!c||!G.met[k])return pPeople();
 AFTER.push(()=>drawPortrait('pcon',k,1));const here=Object.values(REGIONS).find(r=>r.contacts.includes(k));const vis=cdLeft('visit:'+k);
 const svcRow=s=>{const lock=t<s.t;let body='';
  if(s.kind==='formula'){knowPath(s.f.replace(/\d/g,''));body=lock?`${PATHS[s.f.replace(/\d/g,'')].seq[seqIdx(+s.f.slice(-1))]} formula`:formulaRow(s.f,s.price);}
  else if(s.kind==='unlock'){body=lock?VENUES[s.id].n:offerRow({kind:'unlock',id:s.id,req:s.req,reqd:s.reqd},k);}
  else if(s.kind==='hire')body=`Hires out fighters <span class="small">· find ${c.n.split(' ')[0]} at ${BLDN[P.at]} in ${here.n} to hire</span>`;
  else if(s.kind==='fortune')body=`Fortune reading <span class="small">· ${lock?'':fortuneLine()}</span>`;
  else if(s.kind==='train')body=`Spirit lessons <span class="small">· at the Training Hall</span>`;
  else if(s.kind==='study')body=`Study with him <span class="small">· at ${BLDN[P.at]}: Mind and Spirit</span>`;
  if(lock)return `<div class="item" style="opacity:.45"><span>${body}</span><span class="small">Trust ${s.t}</span></div>`;
  return body.startsWith('<div')?body:`<div class="item"><span>${body}</span></div>`;};
 const qs=Object.keys(QUESTS).filter(id=>QUESTS[id].by===k&&(G.q[id]||qAvail(id)));const ql=Object.keys(QUESTS).filter(id=>QUESTS[id].by===k&&!G.q[id]&&!qAvail(id)).length;
 const gifts=P.likes.filter(m=>hasMat(m));
 return `<h2>${c.n}</h2><p class="small">${c.role} <button onclick="page('people')" style="margin-left:8px">Back</button></p>
 <div class="grid2" style="grid-template-columns:260px 1fr;margin-top:12px">
 <div class="box" style="text-align:center"><canvas id="pcon" width="220" height="260" style="width:220px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <div style="margin-top:8px">${trustBar(k)}</div><div class="small">Trust ${t} / 5${t<5?` · next: ${nextUnlock(k,t+1)}`:''}</div>
  <p class="small" style="margin-top:8px">Find them at ${BLDN[P.at]} in ${here.n}.</p>
  <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px"><button ${vis||here!==REGIONS[G.region]?'disabled':''} onclick="visit('${k}')">${vis?cdSpan('visit:'+k):'Visit'}</button>
  ${here===REGIONS[G.region]?`<button onclick="${P.at==='bar'?"page('bar')":P.at==='shop'?"page('shop')":P.at==='train'?"page('train')":"page('apoth')"}">Go there</button>`:''}</div></div>
 <div><div class="box"><b>About</b>${P.bio.slice(0,1+Math.min(2,Math.floor(t/2))).map(b=>`<p class="small" style="margin-top:4px">${b}</p>`).join('')}${t<4?'<p class="small" style="opacity:.5">More as they trust you.</p>':''}
  <p class="small" style="margin-top:6px">Likes: ${P.likes.map(m=>G.km[m]?MATS[m].n:'???').join(', ')}</p>${gifts.length?`<div style="margin-top:6px">${gifts.map(m=>`<button onclick="gift('${k}','${m}')">Give ${MATS[m].n}</button>`).join(' ')}</div>`:''}</div>
 <div class="box" style="margin-top:12px"><b>What they offer</b>${P.svc.map(svcRow).join('')||'<p class="small">Nothing yet.</p>'}</div>
 <div class="box" style="margin-top:12px"><b>Quests</b>${qs.map(id=>qRow(id)).join('')||'<p class="small">Nothing right now.</p>'}${ql?`<p class="small">${ql} more as trust grows.</p>`:''}</div>
 ${G.log.some(l=>l.startsWith(c.n))?`<div class="box" style="margin-top:12px"><b>What they told you</b>${G.log.filter(l=>l.startsWith(c.n)).slice(0,4).map(l=>`<p class="small">${l.slice(c.n.length+2)}</p>`).join('')}</div>`:''}</div></div>`;}
function nextUnlock(k,lv){const s=PEOPLE[k].svc.find(x=>x.t===lv);const q=Object.keys(QUESTS).find(id=>QUESTS[id].by===k&&QUESTS[id].t===lv);
 return s?({formula:'a formula',unlock:'a place',hire:'hiring',fortune:'a reading',train:'lessons',study:'study'}[s.kind]):q?'a new quest':'more of their story';}
function fortuneLine(){const ms=Object.values(REGIONS).flatMap(r=>r.locs.filter(l=>l.wmob).map(l=>[r,l]));const [r,l]=ms[(rotation()+3)%ms.length];const [w,m]=Object.entries(l.wmob)[0];
 return `"In ${WEATHER[w].n.toLowerCase()}, look in ${l.n}. ${G.seen[m]?MOBS[m].n:'Something rare'} walks there."`;}
function visit(k){if(cdLeft('visit:'+k))return;G.cd['visit:'+k]=Date.now()+120000;addTrust(k,1);save();toast(`You spend an hour with ${CONTACTS[k].n}.${trustOf(k)>0?'':' They warm to you a little.'}`);page();}
function gift(k,m){if(!hasMat(m))return;G.mats[m]--;addTrust(k,2);save();toast(`${CONTACTS[k].n} is pleased with the ${MATS[m].n}.`);page();}
// meeting someone: ask around still works, and the meeting is recorded
const _ask=askAround;
// ---------- the bar: people who are here, hiring ----------
function pBar(){const ask=cdLeft('ask');AFTER.push(()=>drawRoom('vscene','bar'));
 const unmet=REGIONS[G.region].contacts.filter(c=>!G.met[c]);const here=REGIONS[G.region].contacts.filter(c=>G.met[c]&&PEOPLE[c].at==='bar');
 const hires=here.flatMap(c=>PEOPLE[c].svc.filter(s=>s.kind==='hire').map(s=>[c,s]));
 return `<h2>${townBuildings()[0].n}</h2><p class="small">${cash(G.money)} <button onclick="page('town')" style="margin-left:10px">Back to town</button></p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">Barkeep:</span> "${unmet.length?'Plenty of folk in tonight. Some of them even talk.':'Same faces as always.'}"</div>
 <div class="box" style="margin-top:12px"><div class="item"><span><b>Ask around</b><br><span class="small">Hear about useful people, pick up gossip, or find trouble.</span></span><button ${ask?'disabled':''} onclick="askAround()">${ask?cdSpan('ask'):'Ask around'}</button></div>
 ${here.map(c=>`<div class="item"><span><b>${CONTACTS[c].n}</b> is here <span class="small">· ${trustBar(c)}</span></span><button onclick="CON='${c}';page('contact')">Talk</button></div>`).join('')}</div>
 ${hires.length?`<div class="box" style="margin-top:12px"><b>Fighters for hire</b>${hires.map(([c,s])=>{const lock=trustOf(c)<s.t;const cls=[].concat(s.cls);
  return cls.map(k=>{const M=MERCS[k];return `<div class="item"><span>${itemIcon(M.weapon,18)} ${M.n} <span class="small">· through ${CONTACTS[c].n} · ${ITEMS[M.weapon].n} · ${M.skills.map(x=>SKILLS[x].n).join(', ')}</span></span>${lock?`<span class="small">Trust ${s.t}</span>`:`<button ${!can(M.cost)||G.party.length>=3?'disabled':''} onclick="hire('${k}')">${cash(M.cost,12)}</button>`}</div>`;}).join('');}).join('')}${G.party.length>=3?'<p class="small" style="color:#e8a49a">Your party is full.</p>':''}</div>`:''}`;}
// training hall: Hester's lessons need trust 3, Aldous's study needs trust 1
MENTORS.tingen=MENTORS.tingen.map(t=>t.id==='hspirit'?{...t,req:()=>trustOf('hester')>=3,reqd:'Madame Hester, trust 3'}:t);
MENTORS.tingen.push({id:'study',n:'Study with Professor Aldous',stat:'mnd',cost:3,gain:.6,req:()=>trustOf('aldous')>=1,reqd:'Professor Aldous, trust 1'});
// shops: the Broken Finger gets you caught now and then
const _pShop=pShop;pShop=function(){const m=G.party.find(x=>x.art==='finger');if(m&&!G.cd.fine||m&&cdLeft('fine')===0&&Math.random()<.2){G.cd.fine=Date.now()+300000;if(Math.random()<.5){const f=Math.min(G.money,2);G.money-=f;save();setTimeout(()=>toast(`The shopkeeper catches ${m.name}'s hand in a drawer. Fine: ${cash(f)}.`),50);}}return _pShop();};
// ---------- inventory: sort, filter, search, compare ----------
let ISORT='rarity',IFIL='all',IQ='';
const ITYPE={all:'All',weapon:'Weapons',body:'Body',acc:'Accessories',art:'Mystical'};
function statDelta(id,m){const it=ITEMS[id],cur=m[it.slot]?ITEMS[m[it.slot]]:null;if(!cur||cur===it)return '';const out=[];
 for(const [k,l] of [['dmg','dmg'],['acc','% hit'],['hp','HP'],['mind','Mind'],['sp','Spirit'],['spd','Speed'],['accB','% hit'],['dmgB','dmg']]){const d=(it[k]||0)-(cur[k]||0);if(d)out.push(`<span style="color:${d>0?'#8ff0a0':'#e8707a'}">${d>0?'+':''}${d} ${l}</span>`);}
 return out.length?`<div class=small>vs ${cur.n}: ${out.join(' ')}</div>`:'';}
itemTip=function(id){const i=ITEMS[id],R=RAR[i.r||0];return `<b style='color:${R.c}'>${i.n}</b><div class=small style='color:${R.c}'>${R.n} · ${i.myst?'Mystical Item'+(i.grade!=null?` · Grade ${i.grade}`:'')+(i.slot==='weapon'?' · Beyonder weapon':''):SLOTN[i.slot]}${i.path?` · ${i.path} pathway`:''}</div><div class=small>${itemDesc(id)||'No bonus.'}</div>${i.move?`<div class=small style='color:#e8e2d4'>${SKILLS[i.move].n}: ${SKILLS[i.move].tag}. ${SKILLS[i.move].d}</div>`:''}${i.draw?`<div class=small style='color:#e8a49a'>Downside: ${i.draw}</div>`:''}${i.lore?`<div class=small style='font-style:italic'>${i.lore}</div>`:''}`;};
tileItem=function(id,i,m,extra=''){const it=ITEMS[id];return `<div class="tile r${it.r||0}" ${i!==null?`onclick="equip(${i})"`:''} data-tip="${esc(itemTip(id)+(m?statDelta(id,m):'')+(i!==null?'<div class=small>Click to equip</div>':''))}">${itemIcon(id)}<span class="n" style="color:${RAR[it.r||0].c}">${it.n}</span>${extra}</div>`;};
function pEquip(){
 const m=G.party.find(x=>x.id===EQM)||me();EQM=m.id;const d=derived(m);
 AFTER.push(()=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('eqpv',u);const s=$('isearch');if(s&&IQ){s.focus();s.setSelectionRange(IQ.length,IQ.length);}});
 const T=(id,n)=>`<span class="opt ${INV===id?'on':''}" onclick="INV='${id}';page()">${n}</span>`;
 const slotT=sl=>`<div style="text-align:center"><div class="small">${SLOTN[sl]}</div>${m[sl]?tileItem(m[sl],null,null).replace('class="tile','class="tile eq'):'<div class="tile dis"><span class="n">empty</span></div>'}${!m.merc&&sl!=='weapon'&&m[sl]&&m[sl]!=='wool'?`<span class="opt" style="font-size:11px" onclick="unequip('${sl}')">remove</span>`:''}</div>`;
 let list=G.items.map((id,i)=>[id,i]).filter(([id])=>(IFIL==='all'||ITEMS[id].slot===IFIL)&&(!IQ||ITEMS[id].n.toLowerCase().includes(IQ.toLowerCase())));
 const so={rarity:(a,b)=>rarOf(b[0])-rarOf(a[0])||ITEMS[a[0]].n.localeCompare(ITEMS[b[0]].n),type:(a,b)=>Object.keys(SLOTN).indexOf(ITEMS[a[0]].slot)-Object.keys(SLOTN).indexOf(ITEMS[b[0]].slot)||rarOf(b[0])-rarOf(a[0]),name:(a,b)=>ITEMS[a[0]].n.localeCompare(ITEMS[b[0]].n),newest:(a,b)=>b[1]-a[1]}[ISORT];list.sort(so);
 const gear=`<div class="grid2" style="grid-template-columns:400px 1fr"><div class="box"><div style="margin-bottom:8px">${G.party.map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="EQM='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div>
  <div style="display:flex;gap:12px"><canvas id="eqpv" width="160" height="230" style="width:110px;height:158px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <div><b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}</div><p class="small" style="margin-top:6px">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}${d.sp?` &nbsp; ${IC('sp',13)} ${d.sp}`:''}<br>${IC('spd',13)} Turn speed ${d.spd}${d.dmgB?` · +${d.dmgB} dmg`:''}</p>
  ${m.merc?'<p class="small" style="color:#e8a49a">Mercenaries bring their own gear. It can\'t be changed.</p>':''}</div></div>
  <div class="inv" style="grid-template-columns:repeat(4,84px)">${['weapon','body','acc','art'].map(slotT).join('')}</div></div>
  <div class="box"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>Bag</b> <span class="small">${G.items.length} items</span>
   <input id="isearch" type="text" placeholder="Search" value="${esc(IQ)}" oninput="IQ=this.value;page()" style="width:130px;padding:3px 6px">
   <span class="small">Sort</span>${['rarity','type','name','newest'].map(s=>`<span class="opt ${ISORT===s?'on':''}" style="font-size:11px" onclick="ISORT='${s}';page()">${s}</span>`).join('')}</div>
   <div style="margin:6px 0">${Object.entries(ITYPE).map(([k,n])=>`<span class="opt ${IFIL===k?'on':''}" style="font-size:11px" onclick="IFIL='${k}';page()">${n}</span>`).join('')}</div>
   <div class="small">${RAR.map(r=>`<span style="color:${r.c}">■ ${r.n}</span>`).join(' &nbsp; ')}</div>
  <div class="inv" style="margin-top:6px">${list.length?list.map(([id,i])=>tileItem(id,i,m)).join(''):`<p class="small">${G.items.length?'Nothing matches.':'Empty. Buy gear at the General Store or a black market.'}</p>`}</div><p class="small" style="margin-top:6px">Hover to compare with what ${m.name.split(' ')[0]} has on. Click to equip.</p></div></div>`;
 const mats=Object.entries(G.mats).filter(([k,n])=>n>0).sort((a,b)=>(MATS[b[0]].char?1:0)-(MATS[a[0]].char?1:0)||MATS[a[0]].n.localeCompare(MATS[b[0]].n));
 const matv=`<div class="box"><b>Materials</b> <span class="small">· hover for where they come from</span><div class="inv">${mats.length?mats.map(([k,n])=>tileMat(k,n)).join(''):'<p class="small">None yet. Monsters drop ingredients.</p>'}</div></div>`;
 return `<h2>Inventory</h2><div style="margin:10px 0">${T('gear','Gear')}${T('mats','Materials')}</div>${INV==='gear'?gear:matv}`;}
const _buyItem=buyItem;buyItem=(id,p)=>{_buyItem(id,p);G.ki[id]=1;save();};
// ---------- index: only what you have learned ----------
function pIndex(){
 const T=(id,n,have,tot)=>`<span class="opt ${IDX===id?'on':''}" onclick="IDX='${id}';page()">${n}${tot!=null?` <span class="small">${have}/${tot}</span>`:''}</span>`;let body='';
 const kp=PK.filter(k=>G.kp[k]),km=Object.keys(MATS).filter(k=>G.km[k]),ki=Object.keys(ITEMS).filter(k=>G.ki[k]),kf=Object.keys(MOBS).filter(k=>G.seen[k]);
 const totP=PK.length+FUTURE.length;
 if(IDX==='paths')body=(kp.length?kp.map(k=>{const p=PATHS[k];const mine=G.party.some(m=>m.path===k);const deep=mine||Object.keys(G.formulas).some(f=>f.startsWith(k));
  return `<div class="box" style="margin-bottom:12px"><h3 style="margin-top:0">${p.n} Pathway <span class="small">· ${p.alias}</span></h3>
  <div class="grid2" style="margin-top:8px;grid-template-columns:260px 1fr"><div class="seqs">${p.seq.map((s,i)=>`<span class="n">${9-i}</span><span class="${i>1?'lock':''}">${i<2||(i===2&&deep)?s:'???'}</span>`).join('')}</div>
  <div class="small">${[9,8].map(s=>{const i=seqIdx(s),f=k+s;const kn=G.formulas[f]||G.party.some(m=>m.path===k&&m.seq<=s);
   return `<span style="color:#e8e2d4">Seq ${s} ${p.seq[i]}:</span> ${deep?p.d[i]:'You know the name, little else.'}${deep?`<br>Abilities: ${p.sk[i].map(x=>`${SKILLS[x].n} (${SKILLS[x].tag})`).join(', ')}<br>Peak: ${Object.entries(p.caps[i]).map(([a,v])=>`${IC(a,12)} ${v}`).join(' ')}`:''}<br>Formula: ${kn?`${Object.values(RECIPE[f].main).join(', ')} · Purified Water · ${MATS[RECIPE[f].extra].n}`:'unknown'}`;}).join('<br><br>')}</div></div></div>`;}).join(''):'<p class="small">You know no pathways. Contacts, gatherings and Beyonder foes will tell you of them.</p>')+
  `<p class="small" style="margin-top:8px">${totP-kp.length} pathways you have not heard of.</p>`;
 if(IDX==='stats')body=`<div class="grid3">${Object.keys(STATS).map(k=>`<div class="box">${IC(k,22)} <b>${STATS[k]}</b><p class="small">${STATD[k]}</p><p class="small">Human cap ${HUMAN[k]}</p></div>`).join('')}
  <div class="box"><b>Caps, digestion, birth traits</b><p class="small">Ordinary people are capped at 5 (Spirit 0). A potion lifts the caps a little at first; digesting it raises them to the Sequence's peak. At 100% digestion your next potion can't fail. Your birth trait adds 10% to one stat's cap.</p></div>
  <div class="box"><b>Money</b><p class="small">${IC('pound')} 1 pound = 20 soli ${IC('soli')} · 1 soli = 12 pence ${IC('pence')}</p></div>
  <div class="box"><b>Rarity</b><p class="small">${RAR.map(r=>`<span style="color:${r.c}">${r.n}</span>`).join(' · ')}. Mundane gear is Common or Uncommon; mystical items are Uncommon to Legendary.</p></div></div>`;
 if(IDX==='foes')body=kf.length?`<div class="grid3">${kf.map(k=>{const m=MOBS[k];const where=Object.values(REGIONS).filter(r=>r.locs.some(l=>(l.pool||[]).includes(k)||(l.boss||[]).includes(k)||Object.values(l.wmob||{}).includes(k))).map(r=>r.n).join(', ');const won=G.kills[k];
  const drops=(m.drop||[]).map(([d,c])=>`${MATS[d].n} ${Math.round(c*100)}%`).concat(m.rogue?['its pathway\'s Seq 9 Characteristic 50%']:[],m.char9?['a Seq 9 Characteristic 25%']:[],(m.art||[]).map(([a,c])=>`${ITEMS[a].n} ${Math.round(c*100)}%`));
  return `<div class="box"><b style="color:#e8a49a">${m.n}</b>${m.boss?' <span class="small">Boss</span>':''}${m.undead?' <span class="small">Undead</span>':''}<div class="small">${SEQN(m.seq)} · ${where}${m.weather?` · ${m.weather.split(' ').map(w=>WEATHER[w].n).join('/')} only`:''}</div>
  ${won?`<p class="small">HP ${m.hp} · Mind ${m.mind} · Atk ${m.atk} · Speed ${m.spd}${m.dodge?` · Dodge ${m.dodge}%`:''}</p><p class="small">Moves: ${[...new Set(m.moves)].map(x=>MOVES[x].n).join(', ')}</p><p class="small">Drops: ${drops.join(', ')||'—'} · ${cashT(m.gold)}</p><p class="small">Defeated ${won}</p>`:'<p class="small">Seen, not yet defeated. Defeat one to learn more.</p>'}</div>`;}).join('')}</div><p class="small" style="margin-top:8px">${Object.keys(MOBS).length-kf.length} creatures you have never seen.</p>`:'<p class="small">Nothing yet.</p>';
 if(IDX==='mats')body=`<div class="inv">${km.map(k=>tileMat(k,G.mats[k]||0,'',`<div class=small>Used in: ${Object.entries(RECIPE).filter(([f,r])=>(r.main[k]||r.extra===k)&&G.formulas[f]).map(([f])=>PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]).join(', ')||(k==='water'?'every potion':'a formula you don\'t know')}</div>`)).join('')||'<p class="small">Nothing yet.</p>'}</div><p class="small" style="margin-top:8px">${Object.keys(MATS).length-km.length} materials you have never held.</p>`;
 if(IDX==='items')body=`<div class="inv">${ki.map(k=>tileItem(k,null,null)).join('')||'<p class="small">Nothing yet.</p>'}</div><p class="small" style="margin-top:8px">${Object.keys(ITEMS).length-ki.length} items you have never owned.</p>`;
 if(IDX==='weather')body=`<div class="grid3">${Object.entries(WEATHER).map(([k,w])=>`<div class="box"><b>${w.n}</b><p class="small">${w.d||'No effects. The default.'}</p><p class="small">${Object.values(REGIONS).filter(r=>r.weather[k]).map(r=>`${r.n} ${r.weather[k]}%`).join(' · ')}</p></div>`).join('')}</div>`;
 if(IDX==='status')body=`<div class="grid3">${Object.values(STATUS).map(s=>`<div class="box"><span class="ic" style="border-color:${s.c};color:${s.c}">${s.g}</span> ${s.n}<p class="small">${s.d}</p></div>`).join('')}
  <div class="box"><b>Damage numbers</b><p class="small"><span style="color:${EL.phys}">Physical</span> · <span style="color:${EL.mind}">Mind</span> · <span style="color:${EL.spirit}">Spirit</span> · <span style="color:${EL.heal}">Heal</span>. The grey line lists modifiers.</p></div></div>`;
 return `<h2>Index</h2><p class="small">Only what you have learned.</p><div style="margin:10px 0">${T('paths','Pathways',kp.length,totP)}${T('stats','Stats')}${T('foes','Bestiary',kf.length,Object.keys(MOBS).length)}${T('mats','Materials',km.length,Object.keys(MATS).length)}${T('items','Equipment',ki.length,Object.keys(ITEMS).length)}${T('weather','Weather')}${T('status','Status effects')}</div>${body}`;}
const _buyFormula=buyFormula;buyFormula=(f,c)=>{knowPath(f.replace(/\d/g,''));_buyFormula(f,c);};
// ---------- creator: woman / man, hair, bonnet ----------
const _pCreate=pCreate;
pCreate=function(){const L=CC.look;let h=_pCreate();
 const body=`<h3>Body</h3><span class="opt ${L.fem?'on':''}" onclick="CC.look.fem=1;page()">Woman</span><span class="opt ${!L.fem?'on':''}" onclick="CC.look.fem=0;page()">Man</span>
  <h3>Hair style</h3>${['short','long','bun','braid'].map(s=>`<span class="opt ${(L.hs||'short')===s?'on':''}" onclick="CC.look.hs='${s}';page()">${s}</span>`).join('')}`;
 h=h.replace('<h3>Coat</h3>',body+'<h3>Coat</h3>');
 return h.replace(/(<h3>Hat<\/h3>)([^]*?)(<h3>Coat length)/,(_,a,b,c)=>a+[...HATS2,'bonnet'].map(x=>`<span class="opt ${L.hat===x?'on':''}" onclick="CC.look.hat='${x}';page()">${x}</span>`).join('')+c);};
const _lookUnit=lookUnit;lookUnit=function(L,w,x,y){const u=_lookUnit(L,w,x,y);u.fem=L.fem;u.hs=L.hs;u.suit=L.fem&&L.outfit==='suit';if(u.suit)u.long=1;return u;};
// draw: skirt over the legs, hair styles, bonnet
const v9Person=person;
person=function(u,sil){v9Person(u,sil);if(u.model||!u.coat||u.hound)return;
 const p=PX,ps=pose(u),f=u.flip?-1:1,x=u.x+ps.ox,bob=Math.round((Math.sin(t*2.2+u.x)+1)*.5)*p/3,top=u.y-bob+(ps.crouch||0),cy=top-20*p,hy=cy-7*p,C=c=>ps.white?'#f4efe4':sil?'#07060a':c;
 const fa=u.fadeA==null?1:u.fadeA,ga=CX.globalAlpha;if(fa<1)CX.globalAlpha=ga*fa;
 if(u.fem&&!u.robe&&!u.suit){const sy=cy+10*p,mid=u.y-6*p,bot=u.y-p;rect(x-6*p,sy,12*p,mid-sy,C(u.coat));rect(x-7*p,mid,14*p,bot-mid,C(u.coat));if(!sil){rect(x-6*p,sy,p,mid-sy,shade(u.coat,.14));rect(x-7*p,mid,p,bot-mid,shade(u.coat,.14));rect(x+5*p,sy,p,mid-sy,shade(u.coat,-.35));rect(x+6*p,mid,p,bot-mid,shade(u.coat,-.35));rect(x-2*p,sy+2*p,p,bot-sy-3*p,shade(u.coat,-.15));rect(x+2*p,mid,p,bot-mid-p,shade(u.coat,-.15));rect(x-7*p,bot-p,14*p,p,C(u.trim));}}
 const hs=u.hs||(u.fem?'long':'short'),hc=C(u.hair),back=f>0?x-4*p:x+3*p;
 if(u.hat!=='hood'&&u.hat!=='bonnet'){if(hs==='long'){rect(back,hy+p,p,8*p,hc);rect(x-3*p,hy,6*p,p,hc);}
  if(hs==='braid'){rect(back,hy+p,p,5*p,hc);rect(back,hy+6*p,p,p,C('#c9a24a'));rect(back,hy+7*p,p,4*p,hc);}
  if(hs==='bun'&&(u.hat==='none'||!u.hat)){rect(x-2*p,hy-2*p,4*p,2*p,hc);if(!sil)rect(x-p,hy-2*p,p,p,shade(u.hair,.2));}}
 if(u.hat==='bonnet'){const bc=C(shade(u.trim,-.1));rect(x-4*p,hy-2*p,8*p,3*p,bc);rect(f>0?x+3*p:x-5*p,hy-2*p,2*p,6*p,bc);rect(f>0?x-4*p:x+3*p,hy+p,p,3*p,bc);if(!sil){rect(x-4*p,hy-2*p,8*p,p,shade(u.trim,.2));rect(x-p,hy+5*p,2*p,p,C(u.acc));}
  if(hs==='long')rect(back,hy+3*p,p,6*p,hc);}
 CX.globalAlpha=ga;};
// ---------- battle hooks ----------
function v9Extra(list,loc){for(const m of G.party){const it=m.art&&ITEMS[m.art];if(it&&it.extraFoe&&list.length<3&&!loc.boss&&Math.random()<it.extraFoe[1])list.push(it.extraFoe[0]);}
 for(const id of list){const M=MOBS[id];if(M.rogue);}return list;}
function v9Round(){if(!B)return;for(const [k,p] of Object.entries(B.P)){if(p.hp<=0)continue;const pa=p.art&&p.art.passive;
 if(pa==='regen'){p.hp=Math.min(p.max,p.hp+3);num(k,'+3',EL.heal,'Green Essence');setTimeout(()=>{if(B&&!B.over&&p.hp>1){p.hp-=1;num(k,'-1',EL.phys,'mosquitoes');}},300);}
 if(pa==='heat'){p.mind=Math.max(1,p.mind-2);num(k,'-2',EL.mind,'heat');for(const e of aliveE())if(MOBS[B.E[e].id].undead){applyHit(e,{h:3,el:'spirit',sub:'holy aura'});}}}
 for(const e of Object.values(B.E))if(e.fx.unlucky&&--e.fx.unlucky<=0)delete e.fx.unlucky;for(const p of Object.values(B.P))if(p.fx.unlucky&&--p.fx.unlucky<=0)delete p.fx.unlucky;}
function v9Win(){for(const e of Object.values(B.E))if(e.hp<=0&&!e.fled){G.kills[e.id]=(G.kills[e.id]||0)+1;if(e.path)knowPath(e.path);}
 for(const i of B.loot.items)G.ki[i]=1;
 if(Object.values(B.P).some(p=>p.art&&p.art.passive==='thief')){const x=B.loot.money*.5;B.loot.money+=x;G.money+=x;}
 if(Object.values(B.P).some(p=>p.art&&p.art.passive==='lucky')){for(const k in B.loot.mats)if(Math.random()<.25){B.loot.mats[k]++;addMat(k);}}
 const ready=Object.keys(G.q).filter(id=>G.q[id].st==='active'&&qDone(id)&&!G.q[id].told);for(const id of ready){G.q[id].told=1;setTimeout(()=>toast(`Quest ready to turn in: ${QUESTS[id].n}`),1500);}}
// derived stats: sea cufflink, crimson bracelet, Tinder locks a slot
const _derived=derived;derived=function(m){const d=_derived(m);const a=m.art&&ITEMS[m.art];if(a&&a.passive==='sea'){if(G.region==='sea')d.spd+=3;else d.spd-=1;}return d;};
const _slotsOf=slotsOf;slotsOf=function(m){const s=_slotsOf(m);if(m.art==='tinder'&&s.length>3){m.slots=s.slice(0,3);return m.slots;}return s;};
async function customMove(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='travel'){const v=playVfx('travel',src,src,a,[k]);await wait(v.ms);B.over='fled';setMode('page');toast('You step out through the spirit world.');page('explore');return 'end';}
 if(a.custom==='wine'){p.wine=(p.wine||0)+1;const v=playVfx('wine',src,src,a,[k]);await wait(v.ms);p.sp=Math.min(p.msp,p.sp+8);p.mind=Math.min(p.mmax,p.mind+10);num(k,'+8',EL.spirit,'Spirit');num(k,'+10',EL.mind,'Mind');
  if(p.wine===2){p.spd=Math.round(p.spd*.6);num(k,'Drunk: −40% Speed','#e8a49a');}return 'done';}
 if(a.custom==='steal'){const E=B.E[tg];const v=playVfx('steal',src,dst,a,[tg]);await wait(v.ms);const took=Object.keys(E.fx).filter(s=>['ward','rage','enraged','sense','guard'].includes(s));
  for(const s of took)delete E.fx[s];p.fx.rage=Math.max(p.fx.rage||0,2);num(tg,took.length?`Stolen: ${took.map(s=>STATUS[s].n).join(', ')}`:'Nothing to steal','#ff9040');num(k,'Rage','#ff5040');return 'done';}
 if(a.custom==='graze'){const fed=Object.values(B.E).some(e=>e.hp<=0);if(!fed){p.hp=Math.max(1,p.hp-6);num(k,'-6',EL.phys,'it feeds on you');}
  const hits=mkHits(a.hit,tg,k);const v=playVfx('graze',src,dst,a,[tg]);at(v.impact[0],()=>{if(!B||B.over)return;applyHit(tg,hits[0]);const g=hits[0].m||0;if(g){p.hp=Math.min(p.max,p.hp+Math.ceil(g/2));num(k,'+'+Math.ceil(g/2),EL.heal,'soul');}});await wait(v.ms);return 'done';}
 if(a.custom==='holy'){
  const v=playVfx(a.vfx,src,dst,a,tgs);const times=v.impact||[v.ms*.6];tgs.forEach((t2,i)=>{const h=mkHits(a.hit,t2,k)[0];if(h.h&&MOBS[B.E[t2].id].undead){h.h*=2;h.sub=(h.sub?h.sub+' ':'')+'×2 undead';}at(times[0]+i*80,()=>{if(B&&!B.over)applyHit(t2,h);});});await wait(v.ms);return 'done';}
 if(a.custom==='misfortune'){const v=playVfx('misfortune',src,dst,a,tgs);await wait(v.ms);for(const t2 of tgs){B.E[t2].fx.unlucky=2;num(t2,'Unlucky',STATUS.unlucky.c);}p.fx.unlucky=1;num(k,'Unlucky too',STATUS.unlucky.c);return 'done';}
 if(a.custom==='pacify'){if(Math.random()<.3){p.fx.panic=1;setTimeout(()=>num(k,'Pacified too',STATUS.panic.c),1200);}return null;}
 return null;}
async function weaponFx(Wp,src,dst,k,tg){const q=()=>{const v=U[tg]&&U[tg]._dmgQ;if(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
 if(Wp.fx==='axe'){playVfx('axe',src,dst);at(330,q);await wait(1150);const E=B.E[tg];if(!E||E.hp<=0)return;
  if(Math.random()<.15){E.fx.panic=1;num(tg,'Numbed',STATUS.panic.c);}
  if(Math.random()<(weather==='storm'?.5:.05)){playVfx('axebolt',src,dst);await wait(600);applyHit(tg,{h:calc(10,'spirit','',tg,k).v,el:'spirit',sub:'lightning'});await wait(300);}return;}
 if(Wp.fx==='knell'){playVfx('knell',src,dst);at(800,q);at(860,q);at(920,q);await wait(1300);const E=B.E[tg];if(E&&E.hp>0){E.fx.exposed=Math.max(E.fx.exposed||0,1);num(tg,'Weak point',STATUS.exposed.c);}return;}
 if(Wp.fx==='gun'){revolver(src,dst);await wait(1150);}else{melee(src,dst,Wp.fx);await wait(1000);}}
// enemies: unlucky lowers their hit
