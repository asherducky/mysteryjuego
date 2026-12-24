// ---------- active lineup: the roster can be bigger than the 3 who fight ----------
const ROSTER=6;
function actP(){if(!G)return [];if(G.act&&!Array.isArray(G.act))G.act=null;G.act=(G.act||G.party.slice(0,3).map(m=>m.id)).filter((id,i,a)=>a.indexOf(id)===i&&G.party.some(m=>m.id===id)).slice(0,3);
 {const L=G.act.map(id=>G.party.find(m=>m.id===id));if(L.some(m=>m.beast))G.act=L.filter(m=>beastOK(m,L)).map(m=>m.id);} // beasts: only beside a Moon Beyonder, and not while hurt
 if(!G.act.length&&G.party.length)G.act=[(G.party.find(m=>!m.beast)||G.party[0]).id];return G.act.map(id=>G.party.find(m=>m.id===id));}
const inLine=m=>actP().includes(m);
function toLine(id){actP();if(G.act.includes(id)){if(G.act.length<=1){toast('Someone has to fight.');return;}G.act=G.act.filter(x=>x!==id);}else{if(G.act.length>=3){toast('The lineup is full (3). Bench someone first.');return;}G.act.push(id);}save();page();}

// ---------- mercenary contracts ----------
function hire(k,n=5){const c=MERCS[k],cost=n>5?c.cost*2:c.cost;if(!can(cost))return;if(rosterN()>=ROSTER){toast(`Your roster is full (${ROSTER}). Dismiss someone first.`);return;}
 G.money-=cost;G.merc++;const m={id:'m'+G.merc,name:`${rand(NAMES)} the ${c.n}`,merc:1,cls:k,weapon:c.weapon,body:c.body,acc:null,art:null,look:{hair:rand(HAIRS),skin:rand(SKINS)},left:n};
 G.party.push(m);actP();if(G.act.length<3)G.act.push(m.id);save();toast(`${c.n} hired for ${n} fights.`);page();}
function hireBtns(k,off){const c=MERCS[k];return `<span style="display:flex;gap:6px"><button ${off||!can(c.cost)||rosterN()>=ROSTER?'disabled':''} onclick="hire('${k}',5)" data-tip="${esc('<b>Short contract</b><div class=small>5 fights</div>')}">5 fights · ${cash(c.cost,12)}</button><button ${off||!can(c.cost*2)||rosterN()>=ROSTER?'disabled':''} onclick="hire('${k}',12)" data-tip="${esc('<b>Long contract</b><div class=small>12 fights</div>')}">12 fights · ${cash(c.cost*2,12)}</button></span>`;}
function tickContracts(){if(!B)return;const gone=[];for(const p of Object.values(B.P)){const m=p.m;if(!m.merc||m.beast)continue;m.left=(m.left==null?5:m.left)-1;if(m.left<=0)gone.push(m);}
 if(gone.length){G.party=G.party.filter(m=>!gone.includes(m));actP();save();setTimeout(()=>toast(`Contract over: ${gone.map(m=>m.name).join(', ')} ${gone.length>1?'leave':'leaves'} the party.`),1300);}}
const _victoryV10=victory;victory=function(){const r=_victoryV10.apply(this,arguments);tickContracts();duelWon();save();return r;};
const _defeatV10=defeat;defeat=function(){const r=_defeatV10.apply(this,arguments);tickContracts();duelLost();save();return r;};
const _startFightV10=startFight;startFight=function(locId){if(!G.act)actP();return _startFightV10(locId);};

// ---------- parting with an ally: peacefully, or a duel for what they carry ----------
let PW=null;
function partWays(id){const m=G.party.find(x=>x.id===id);if(!m)return;G.party=G.party.filter(x=>x!==m);actP();
 for(const s of ['weapon','body','acc','art'])if(m[s]&&m[s]!=='wool')G.items.push(m[s]);PW=null;save();toast(`${m.name} leaves on good terms and hands back the gear you lent.`);page();}
function duel(id){const m=G.party.find(x=>x.id===id);if(!m)return;const d=derived(m),s=statsOf(m),sq=seqOf(m),key='duel_'+m.id;
 const w=ITEMS[m.weapon]||{};const mind=['curse','wail','ink'].filter(x=>MOVES[x]);
 MOBS[key]={n:m.name,seq:sq,raw:1,hp:Math.round(d.hp*1.6),mind:Math.round(d.mind*1.6),atk:scOf(sq).atk,spd:Math.round(d.spd/2+4),boss:1,gold:2,
  moves:['strike','strike',...(m.path&&mind.length?[mind[0]]:[])],look:(()=>{const u=partyUnit(m,0);delete u.x;delete u.y;delete u.key;return u;})(),
  drop:m.path?[['c_'+m.path+m.seq,1]]:[]};
 G.party=G.party.filter(x=>x!==m);actP();G.duel={m,key};PW=null;save();
 startFight({id:'duel',n:`Duel · ${m.name}`,boss:[key],scene:'street',duel:1});}
function duelWon(){if(!B||!B.loc||!B.loc.duel||!G.duel)return;const {m,key}=G.duel;const got=[];
 for(const s of ['weapon','body','acc','art'])if(m[s]&&m[s]!=='wool'){G.items.push(m[s]);got.push(ITEMS[m[s]].n);}
 delete G.duel;setTimeout(()=>{delete MOBS[key];if(G.seen)delete G.seen[key];},4000);
 setTimeout(()=>toast(`<b style="color:#e8a49a">${m.name} falls.</b>${m.path?` Their ${MATS['c_'+m.path+m.seq].n} is yours.`:''}${got.length?` You take: ${got.join(', ')}.`:''}`),1400);}
function duelLost(){if(!B||!B.loc||!B.loc.duel||!G.duel)return;const {m,key}=G.duel;delete G.duel;setTimeout(()=>{delete MOBS[key];},4000);
 setTimeout(()=>toast(`${m.name} spares you and walks away with everything they carried.`),1500);}

// ---------- party page: lineup + reserve, contracts, parting ----------
pParty=function(){const line=actP(),res=G.party.filter(m=>!line.includes(m)),all=[...line,...res];
 AFTER.push(()=>all.forEach((m,i)=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('pv'+i,u);}));
 const card=(m,i)=>{const d=derived(m),on=line.includes(m);
  const pw_=PW===m.id?`<div class="box" style="margin-top:8px;border-color:#e8a49a"><b>Part ways with ${m.name.split(' ')[0]}?</b><p class="small">Leave peacefully and they hand back your gear. Or fight them: win, and you take their Beyonder Characteristic and everything they wear. Lose, and they walk away with it all.</p>
   <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button onclick="partWays('${m.id}')">Part peacefully</button><button class="gold" onclick="duel('${m.id}')">Fight them</button><button onclick="PW=null;page()">Cancel</button></div></div>`:'';
  return `<div class="box" style="${on?'border-color:#c9a24a55':''}"><canvas id="pv${i}" width="160" height="230" style="width:120px;display:block;margin:0 auto 8px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}${m.ally?' · Ally':''}${m.merc?` · <span style="color:${(m.left??5)<=2?'#e8a49a':'#e0c870'}">${m.left??5} fight${(m.left??5)===1?'':'s'} left</span>`:''}</div>
  <p class="small">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}${d.sp?` &nbsp; ${IC('sp',13)} ${d.sp}`:''}</p>${m.merc?'':statBlock(m)}
  <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap"><button class="${on?'':'gold'}" onclick="toLine('${m.id}')">${on?'Bench':'Add to lineup'}</button>
  ${m.merc?`<button onclick="dismiss('${m.id}')">End contract</button>`:m.ally?`<button onclick="PW='${m.id}';page()">Part ways</button>`:`<button onclick="editLook()">Edit looks</button>`}
  ${m.merc?'':`<button onclick="AB='${m.id}';page('abil')">Abilities</button>${(G.pots||[]).some(p=>potFor(p.f,m))?`<button class="gold" onclick="EQM='${m.id}';INV='gear';page('equip')">Drink potion</button>`:''}<button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button>`}</div>${pw_}</div>`;};
 return `<h2>Party</h2><p class="small">Up to 3 fight at once; up to ${ROSTER} can travel with you. Beyonder allies come from deals at gatherings and stay for good. Mercenaries work on contracts counted in fights.</p>
 <h3>Lineup <span class="small">· ${line.length}/3</span></h3><div class="grid3">${line.map((m,i)=>card(m,i)).join('')}</div>
 ${res.length?`<h3>Reserve <span class="small">· not fighting</span></h3><div class="grid3">${res.map((m,i)=>card(m,i+line.length)).join('')}</div>`:''}`;};

