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
const _seqLabelV10=seqLabel;seqLabel=function(m){if(!m.merc&&!m.path&&!knowsPot())return 'Ordinary person';return _seqLabelV10(m);};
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

// ---------- active lineup: the roster can be bigger than the 3 who fight ----------
const ROSTER=6;
function actP(){if(!G)return [];if(G.act&&!Array.isArray(G.act))G.act=null;G.act=(G.act||G.party.slice(0,3).map(m=>m.id)).filter((id,i,a)=>a.indexOf(id)===i&&G.party.some(m=>m.id===id)).slice(0,3);
 if(!G.act.length&&G.party.length)G.act=[G.party[0].id];return G.act.map(id=>G.party.find(m=>m.id===id));}
const inLine=m=>actP().includes(m);
function toLine(id){actP();if(G.act.includes(id)){if(G.act.length<=1){toast('Someone has to fight.');return;}G.act=G.act.filter(x=>x!==id);}else{if(G.act.length>=3){toast('The lineup is full (3). Bench someone first.');return;}G.act.push(id);}save();page();}

// ---------- mercenary contracts ----------
function hire(k,n=5){const c=MERCS[k],cost=n>5?c.cost*2:c.cost;if(!can(cost))return;if(G.party.length>=ROSTER){toast(`Your roster is full (${ROSTER}). Dismiss someone first.`);return;}
 G.money-=cost;G.merc++;const m={id:'m'+G.merc,name:`${rand(NAMES)} the ${c.n}`,merc:1,cls:k,weapon:c.weapon,body:c.body,acc:null,art:null,look:{hair:rand(HAIRS),skin:rand(SKINS)},left:n};
 G.party.push(m);actP();if(G.act.length<3)G.act.push(m.id);save();toast(`${c.n} hired for ${n} fights.`);page();}
function hireBtns(k,off){const c=MERCS[k];return `<span style="display:flex;gap:6px"><button ${off||!can(c.cost)||G.party.length>=ROSTER?'disabled':''} onclick="hire('${k}',5)" data-tip="${esc('<b>Short contract</b><div class=small>5 fights</div>')}">5 fights · ${cash(c.cost,12)}</button><button ${off||!can(c.cost*2)||G.party.length>=ROSTER?'disabled':''} onclick="hire('${k}',12)" data-tip="${esc('<b>Long contract</b><div class=small>12 fights</div>')}">12 fights · ${cash(c.cost*2,12)}</button></span>`;}
function tickContracts(){if(!B)return;const gone=[];for(const p of Object.values(B.P)){const m=p.m;if(!m.merc)continue;m.left=(m.left==null?5:m.left)-1;if(m.left<=0)gone.push(m);}
 if(gone.length){G.party=G.party.filter(m=>!gone.includes(m));actP();save();setTimeout(()=>toast(`Contract over: ${gone.map(m=>m.name).join(', ')} ${gone.length>1?'leave':'leaves'} the party.`),1300);}}
const _victoryV10=victory;victory=function(){const r=_victoryV10.apply(this,arguments);tickContracts();duelWon();save();return r;};
const _defeatV10=defeat;defeat=function(){const r=_defeatV10.apply(this,arguments);tickContracts();duelLost();save();return r;};
const _startFightV10=startFight;startFight=function(locId){if(!G.act)actP();return _startFightV10(locId);};

// ---------- parting with an ally: peacefully, or a duel for what they carry ----------
let PW=null;
function partWays(id){const m=G.party.find(x=>x.id===id);if(!m)return;G.party=G.party.filter(x=>x!==m);actP();
 for(const s of ['weapon','body','acc','art'])if(m[s]&&m[s]!=='wool')G.items.push(m[s]);PW=null;save();toast(`${m.name} leaves on good terms and hands back the gear you lent.`);page();}
function duel(id){const m=G.party.find(x=>x.id===id);if(!m)return;const d=derived(m),s=statsOf(m),sq=seqOf(m),f=pw(sq),key='duel_'+m.id;
 const w=ITEMS[m.weapon]||{};const mind=['curse','wail','ink'].filter(x=>MOVES[x]);
 MOBS[key]={n:m.name,seq:sq,hp:Math.round(d.hp/f),mind:Math.round(d.mind/f),atk:Math.round((5+s.phy*.7+s.spi*.35)*10)/10,spd:Math.round(d.spd/2+4),boss:1,gold:2,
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
  ${m.merc?'':`<button onclick="AB='${m.id}';page('abil')">Abilities</button>${knowsPot()?`<button class="${m.seq===7?'':'gold'}" onclick="PM='${m.id}';page('potion')">Potions</button>`:''}<button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button>`}</div>${pw_}</div>`;};
 return `<h2>Party</h2><p class="small">Up to 3 fight at once; up to ${ROSTER} can travel with you. Beyonder allies come from deals at gatherings and stay for good. Mercenaries work on contracts counted in fights.</p>
 <h3>Lineup <span class="small">· ${line.length}/3</span></h3><div class="grid3">${line.map((m,i)=>card(m,i)).join('')}</div>
 ${res.length?`<h3>Reserve <span class="small">· not fighting</span></h3><div class="grid3">${res.map((m,i)=>card(m,i+line.length)).join('')}</div>`:''}`;};

// ---------- save slots, export and import ----------
let SLOT=+(localStorage.getItem('btf_slot')||1)||1;
const slotKey=n=>n===1?'btf_save4':'btf_save4_'+n;
save=function(){if(!G)return;try{G.saved=Date.now();localStorage.setItem(slotKey(SLOT),JSON.stringify(G));}catch(e){}};
load=function(n){try{return JSON.parse(localStorage.getItem(slotKey(n||SLOT)));}catch(e){return null;}};
function useSlot(n){SLOT=n;localStorage.setItem('btf_slot',n);}
function playSlot(n){useSlot(n);G=load(n);if(!G)return;tipHide();page('explore');}
function newSlot(n){useSlot(n);newCharacter();}
let DELS=0;
function delSlot(n){if(DELS!==n){DELS=n;titleScreen();return;}DELS=0;localStorage.removeItem(slotKey(n));titleScreen();}
function exportSave(n){const raw=localStorage.getItem(slotKey(n));if(!raw)return;const d=JSON.parse(raw),nm=(d.party&&d.party[0]&&d.party[0].name||'save').replace(/[^a-z0-9]+/gi,'-');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.download=`beyond-the-fog-${nm}-slot${n}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
function importSave(n){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';
 i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{let d=null;try{d=JSON.parse(r.result);}catch(e){}
  if(!d||!Array.isArray(d.party)||!d.party[0]||!d.region){alert('That file is not a Beyond the Fog save.');return;}
  localStorage.setItem(slotKey(n),JSON.stringify(d));titleScreen();};r.readAsText(f);};i.click();}
titleScreen=function(){setMode('title');for(const k in U)delete U[k];weather='clear';SCENE='street';
 const slot=n=>{const s=load(n);if(!s)return `<div class="svs"><div class="sh">Slot ${n}</div><div class="sd">Empty</div><div class="sb"><button class="gold" onclick="newSlot(${n})">New game</button><button onclick="importSave(${n})">Import</button></div></div>`;
  const m=s.party[0],lab=m.path?`Seq ${m.seq} · ${PATHS[m.path]?PATHS[m.path].seq[seqIdx(m.seq)]:''}`:'Ordinary person',when=s.saved?new Date(s.saved).toLocaleString([], {dateStyle:'medium',timeStyle:'short'}):'';
  return `<div class="svs"><div class="sh">Slot ${n}${n===SLOT?' · last played':''}</div><div class="sn">${m.name}</div><div class="sd">${lab} · ${(REGIONS[s.region]||{}).n||''} · ${s.party.length} in party${when?`<br>${when}`:''}</div>
  <div class="sb"><button class="gold" onclick="playSlot(${n})">Continue</button><button onclick="exportSave(${n})">Export</button><button onclick="importSave(${n})">Import</button><button onclick="delSlot(${n})" style="${DELS===n?'border-color:#e8707a;color:#e8707a':''}">${DELS===n?'Really delete?':'Delete'}</button></div></div>`;};
 $('title').innerHTML=`<h1>BEYOND THE FOG</h1><div class="sub">A LORD OF THE MYSTERIES FAN PROTOTYPE</div><div class="slots">${[1,2,3].map(slot).join('')}</div>`;};
// settings page: export the current game
const _pSettingsV10=pSettings;pSettings=function(){return _pSettingsV10()+`<div class="box" style="margin-top:12px"><b>Save file</b><p class="small">You are playing in slot ${SLOT}. Export makes a file you can keep or move to another computer; import it from the title screen.</p><div style="margin-top:8px;display:flex;gap:6px"><button onclick="save();exportSave(SLOT)">Export this save</button></div></div>`;};

// ---------- Loen map (outline traced from the kingdom map) ----------
const LOEN_RLE='f3.50f40.10|f3.50f37.f2.10|.52f.6f5.28f.10|.51f44.8|.50f45.8|.23f2.25f45.f.6|.22f4.24f47.6|.22f2.24f.f47.6|.42Lf2.2L10.2f38.6|.42L17f36.8|.41fL17f.f34.8|.42L17f4.f31.8|.42L18f34.9|.41L19f5Lf27.10|.41L20f.f2L3f25.10|.40L22.2L6f23.10|.2f2.36L32f21.10|.40L32f19.12|.39L33f17.14|.39L34f7.f8.14|.38L36f14L2.13|.37fL37f14L.13|.37L38f2.2f10L3.2fL4.4|.37L38f15L9.4|.37L38f9Lf5L9.4|.37L39f6L5f3L10.3|.37L63.3|.9fL2.25L62.4|.7L6.23fL62.4|.6fL6.11L7f.3L63.5|.5f3L90.5|.4f5L89.5|.3f7L88.5|.3f7L87.6|.2f8L86.7|f9L86f.7|f9L86.8|f8L86.9|f8L86.9|f8L86.9|f8L86f.8|f8L87.8|f8L87.8|f7L88.8|f8L84f.10|f8L84.11|f9L83.11|f10L83.10|f11L82.10|f11L82.10|f11L81.11|f11L81.11|f11L81f.10|f11Lf4L76.11|f17L75.11|f18L2f2L70.11|f25L70.8|f26L69.8|f26L69.8|f26L70.7|f25L71.7|f26L71.6|f26L71.6|f26L71.6|f26L73.4|f25L75.3|f24L73.3L.2|f23L69.11|f23L67.13|f24L65.14|f24L64.15|f24L64.15|f24L63f.15|f24L63.16|f24L63.16|f24L62f.16|f23L63.17|f22L64.17|f21L66.16|f20L68.15|f20L68f.14|f20L70.13|f19L71.13|f17L73.13|f15L71f.16|f15L68.20|f15L67.21|f16L66.21|f17L65.21|f17L65.21|f17L66.20|f17L67.19|f18L62.2f.20|f21L58.24|f21L4f3L51.24|f22L2f4L50f.24|f28L50.25|f28L50.25|f30L48.25|f30L48.25|f31L46.26|f32L43.28|f32L42.29|f31L43.29|f31L43.29|f31L43.18f2.9|f30L44.18f2.9|f30L45.17f2.9|f30L13f.8fL22.17f2.9|f30L13.11L11f.5L3f.28|f30L9f2L.12fL10.7fL.29|f31L2.22fL9.38|f32.24L10.37|f30.29L7.37|f29.31fL4.38|f29.33Lf.39|f29.74|f28.75|f28.75|f28.7f.67';
const LOEN=LOEN_RLE.split('|').map(r=>{let o='';r.replace(/([.fL])(\d*)/g,(_,c,n)=>{o+=c.repeat(n?+n:1);});return o;});
const MAPW=260,MAPH=120;
Object.assign(REGIONS.tingen,{x:68,y:55});Object.assign(REGIONS.backlund,{x:63,y:88});Object.assign(REGIONS.sea,{x:205,y:70});Object.assign(REGIONS.bayam,{x:150,y:104});
const MAPTOWNS=[['Pritz Harbor',77,96],['Constant',22,35],['Enmat Harbor',87,60],['Stoen',77,52],['Winter County',55,18],['Desi County',35,104]];
const MAPWAY=[['tingen','backlund',[[66,62],[64,72],[63,80]]],['backlund','sea',[[77,96],[110,96],[150,82],[180,74]]],['backlund','bayam',[[77,96],[100,104],[125,106]]],['bayam','sea',[[170,94],[190,82]]]];
function drawMap(id){const c=$(id);if(!c)return;const d=devicePixelRatio||1,cp=Math.max(1,Math.round(4*d));c.width=MAPW*cp;c.height=MAPH*cp;c.style.width=c.width/d+'px';c.style.height=c.height/d+'px';
 const x=c.getContext('2d'),P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 P(0,0,MAPW,MAPH,'#0c1016');
 for(let y=0;y<MAPH;y+=3)for(let X=(y*7)%11;X<MAPW;X+=11+(y*X)%7)P(X,y,'#152030',3,1);
 // Berserk Sea: storm water to the east
 for(let y=0;y<MAPH;y++)for(let X=170;X<MAPW;X++){const h=(X*31+y*17)%71;if(h===0)P(X,y,'#24161c',2,1);if(h===7&&X>195)P(X,y,'#3a2028');}
 // Rorsted Archipelago (Bayam)
 for(const [ix,iy,r] of [[150,104,6],[140,110,3],[162,100,2],[158,111,2],[145,98,2]])for(let y=-r;y<=r;y++)for(let X=-r-2;X<=r+2;X++)if((X*X)/(r+2)/(r+2)+(y*y)/r/r<=1)P(ix+X,iy+y,'#1c241c');
 const at=(X,y)=>(LOEN[y]||'')[X]||'.';
 for(let y=0;y<LOEN.length;y++)for(let X=0;X<LOEN[y].length;X++){const v=at(X,y);if(v==='.')continue;
  if(v==='f'){const fe=at(X-1,y)==='.'||at(X+1,y)==='.'||at(X,y-1)==='.'||at(X,y+1)==='.';P(X,y,fe?'#3a3640':(X*5+y*3)%13===0?'#24222a':'#201e25');continue;}
  const edge=['.','f'].includes(at(X-1,y))||['.','f'].includes(at(X+1,y))||['.','f'].includes(at(X,y-1))||['.','f'].includes(at(X,y+1));
  const coast=at(X-1,y)==='.'||at(X+1,y)==='.'||at(X,y-1)==='.'||at(X,y+1)==='.';
  P(X,y,edge?(coast?'#c9a24a':'#7a6440'):((X*7+y*13)%11===0?'#2e2a26':'#26221f'));}
 // coast foam
 for(let y=0;y<LOEN.length;y++)for(let X=0;X<103;X++)if(at(X,y)==='.'&&(at(X-1,y)==='L'||at(X+1,y)==='L'||at(X,y-1)==='L'||at(X,y+1)==='L')&&(X+y)%3===0)P(X,y,'#24303c');
 // the Tussock river from Tingen down to Backlund
 for(const [X,y] of [[67,57],[66,60],[66,63],[65,66],[65,69],[64,72],[64,75],[63,78],[63,81],[63,84],[63,86]])P(X,y,'#2a4a68');
 for(const [a,b,pts] of MAPWAY){const A=REGIONS[a],Bq=REGIONS[b];const L=[[A.x,A.y],...pts,[Bq.x,Bq.y]];let k=0;
  for(let i=0;i<L.length-1;i++){const [x0,y0]=L[i],[x1,y1]=L[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let j=0;j<n;j++){if((k++)%4<2)P(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n),a==='tingen'?'#8d8697':'#4a6a8a');}}}
 for(const [n,X,y] of MAPTOWNS)P(X,y,'#8d8697');
 // labels for the seas
 x.fillStyle='#3a4a5a';x.font=`${Math.round(cp*3)}px Georgia,serif`;x.textAlign='center';x.fillText('SONIA SEA',125*cp,62*cp);x.fillStyle='#5a3040';x.fillText('BERSERK SEA',222*cp,40*cp);
 x.fillStyle='#8a7448';x.font=`${Math.round(cp*4.5)}px Georgia,serif`;x.fillText('LOEN',45*cp,72*cp);
 x.fillStyle='#4a4652';x.font=`${Math.round(cp*2.6)}px Georgia,serif`;x.fillText('FEYSAC',72*cp,6*cp);x.fillText('INTIS',8*cp,110*cp);}
pMap=function(){AFTER.push(()=>drawMap('wmap'));const nodes=Object.entries(REGIONS);
 const gate=k=>k==='sea'?partySeq()>8:k==='bayam'?partySeq()>8:false;
 const pos=r=>`left:${r.x/MAPW*100}%;top:${r.y/MAPH*100}%`;
 return `<h2>Map</h2><p class="small">Start in Loen. When you are strong enough, ships from Pritz Harbor go out to the islands and the open sea.</p>
 <div style="position:relative;margin-top:12px;display:inline-block;border:1px solid var(--line);line-height:0"><canvas id="wmap" width="${MAPW*4}" height="${MAPH*4}"></canvas>
 ${MAPTOWNS.map(([n,X,y])=>`<div style="position:absolute;left:${X/MAPW*100}%;top:${y/MAPH*100}%;transform:translate(6px,-50%);font-size:11px;line-height:1;color:#6a6474;pointer-events:none;white-space:nowrap">${n}</div>`).join('')}
 ${nodes.map(([k,r])=>`<div class="node ${G.region===k?'here':''}" style="${pos(r)};line-height:1.3" onclick="travel('${k}')"><div class="dot" style="${gate(k)?'border-color:#5a5262':''}"></div><div class="lab">${r.n}${G.region===k?' · you are here':gate(k)?' · Seq 8+':''}</div></div>`).join('')}</div>
 <div class="grid3" style="margin-top:12px"></div>`;};
ROUTES['tingen-sea'].n='Train to Pritz Harbor, then ship';ROUTES['backlund-sea'].n='Ship from Pritz Harbor';ROUTES['backlund-bayam'].n='Ship from Pritz Harbor';ROUTES['tingen-bayam'].n='Train and ship from Pritz';

// ---------- town: proper storefronts, crisp pixels ----------
function townPix(c,lw,lh){const d=devicePixelRatio||1;if(!c.dataset.cw){c.dataset.cw=c.clientWidth||lw;}const cw=+c.dataset.cw,W=Math.round(cw*d);if(c.width!==W){c.width=W;c.height=Math.round(W*lh/lw);}return W/lw;}
drawTown=function(id,small){const c=$(id);if(!c)return;const lw=1128,lh=small?150:360,s=townPix(c,lw,lh),RG=REGIONS[G.region],T=RG.town,L=townLayout(lw,lh,small);
 const q=small?2:4,qd=Math.max(1,Math.round(q*s)),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.setTransform(1,0,0,1,0,0);
 const g=v=>Math.round(v*s/qd)*qd,B=(a,b,w,h,col)=>{x.fillStyle=col;const X0=g(a),Y0=g(b);x.fillRect(X0,Y0,Math.max(qd,g(a+w)-X0),Math.max(qd,g(b+h)-Y0));};
 const glow=(cx,cy,r,col)=>{const gr=x.createRadialGradient(cx*s,cy*s,0,cx*s,cy*s,r*s);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect((cx-r)*s,(cy-r)*s,r*2*s,r*2*s);};
 const gy=L.gy,w=lw,h=lh,sc=small?.42:1;
 // sky: banded noir with a region cast, then the moon
 const sky=[shade('#0a090e',0),shade(T.sky,-.62),shade(T.sky,-.48),shade(T.sky,-.34)],bh=gy/sky.length;
 sky.forEach((col,i)=>B(0,i*bh,w,bh+q,col));for(let i=1;i<sky.length;i++)for(let xx=0;xx<w;xx+=q*2)B(xx+((xx/q/2)%2)*q,i*bh-q,q,q,sky[i-1]);
 for(let i=0;i<40;i++)B((i*137)%w,(i*53)%(gy*.45),q,q,i%5?'#3a3848':'#8a8698');
 const mx=w-46,my=small?14:30,mr=small?8:18;for(let yy=-mr;yy<=mr;yy+=q)for(let xx=-mr;xx<=mr;xx+=q)if(xx*xx+yy*yy<=mr*mr)B(mx+xx,my+yy,q,q,(xx+mr*.35)**2+(yy-mr*.2)**2<mr*mr*.5?'#c8c4b8':'#a8a498');
 glow(mx,my,mr*3,'rgba(200,196,180,.10)');
 // far skyline with a few lit windows, and chimneys
 for(let i=0;i<26;i++){const hh=(30+(i*37%5)*16)*sc+(small?12:30),bx=i*46-12,bw=40;B(bx,gy-hh,bw,hh,'#15131a');B(bx+bw*.6,gy-hh-q*4,q*2,q*4,'#15131a');
  for(let k=0;k<3;k++)if((i*7+k*3)%5===0)B(bx+6+k*10,gy-hh+10*sc+6,q,q*2,'#6a5432');}
 if(T.port){B(0,gy-(small?8:22),w,small?8:22,'#101a26');for(let i=0;i<w;i+=q*6)B(i,gy-(small?4:12)+((i/q)%3)*q,q*3,q,'#24405a');
  for(let i=0;i<4;i++){const mxp=90+i*290;B(mxp,gy-(small?60:150),q,small?54:130,'#1e1610');B(mxp-(small?16:40),gy-(small?50:120),small?32:80,q,'#1e1610');B(mxp-(small?20:56),gy-(small?16:34),small?44:120,small?6:14,'#241a12');}}
 // street
 B(0,gy,w,h-gy,'#1a191f');B(0,gy,w,q,'#34323c');B(0,gy+q,w,q,'#26242c');
 for(let r=0;r*q*3<h-gy-q*2;r++)for(let i=0;i<w;i+=q*6)B(i+(r%2)*q*3,gy+q*3+r*q*3,q*5,q*2,(i/q+r)%7===0?'#22212a':'#1e1d24');
 // buildings
 const brick=(X0,Y0,ww,hh,col)=>{B(X0,Y0,ww,hh,col);for(let r=0;r*q*2<hh;r++){B(X0,Y0+r*q*2,ww,q/2>=1?Math.max(1,q/2):1,shade(col,-.22));for(let i=(r%2)*q*3;i<ww;i+=q*6)B(X0+i,Y0+r*q*2,q/2>=1?Math.max(1,q/2):1,q*2,shade(col,-.22));}};
 const plank=(X0,Y0,ww,hh,col)=>{B(X0,Y0,ww,hh,col);for(let r=q*3;r<hh;r+=q*3)B(X0,Y0+r,ww,Math.max(1,q/2),shade(col,-.2));};
 const stone=(X0,Y0,ww,hh,col)=>{B(X0,Y0,ww,hh,col);for(let r=0;r*q*5<hh;r++){B(X0,Y0+r*q*5,ww,Math.max(1,q/2),shade(col,-.25));for(let i=(r%2)*q*6;i<ww;i+=q*12)B(X0+i,Y0+r*q*5,Math.max(1,q/2),q*5,shade(col,-.25));}};
 const win=(X0,Y0,ww,hh,lit,col='#e8b860')=>{B(X0-q,Y0-q,ww+q*2,hh+q*2,'#0c0a0c');B(X0,Y0,ww,hh,lit?col:'#1c2230');if(lit){B(X0,Y0,ww,q,shade(col,.5));glow(X0+ww/2,Y0+hh/2,Math.max(ww,hh)*1.2,'rgba(232,184,96,.10)');}B(X0+ww/2-q/2,Y0,q,hh,'#0c0a0c');B(X0,Y0+hh/2-q/2,ww,q,'#0c0a0c');B(X0-q,Y0+hh+q,ww+q*2,q,'#3a3438');};
 const door=(cx,dw,dh,fc)=>{const col=shade(fc,-.45),pn=shade(fc,-.3);B(cx-dw/2-q,gy-dh-q,dw+q*2,dh+q,'#0c0a0c');B(cx-dw/2,gy-dh,dw,dh,col);B(cx-dw/2+q,gy-dh+q,dw/2-q*1.5,dh/2-q,pn);B(cx+q,gy-dh+q,dw/2-q*1.5,dh/2-q,pn);B(cx+dw/4,gy-dh/2,q,q,GOLD);B(cx-dw/2-q*2,gy-q,dw+q*4,q,'#3a3842');};
 const sign=(cx,cy,glyph,bg,fg)=>{const S=small?10:24;B(cx-q/2,cy-S/2-q*3,q,q*3,'#2a2420');B(cx-S/2-q,cy-S/2-q,S+q*2,S+q*2,'#0c0a0c');B(cx-S/2,cy-S/2,S,S,bg);
  const G_={mug:['.###.','#..##','#..##','#..#.','.##..'],bag:['.#.#.','#####','#...#','#...#','#####'],bottle:['..#..','.###.','..#..','.###.','#####','#####'],fist:['.###.','#####','#####','.####','..##.']}[glyph];
  const u=Math.max(1,Math.round(S/8/q))*q;const gw=G_[0].length*u,gh=G_.length*u;G_.forEach((r,ry)=>[...r].forEach((ch,rx)=>{if(ch==='#')B(cx-gw/2+rx*u,cy-gh/2+ry*u,u,u,fg);}));};
 for(const b of L.out){const {L:X0,ww,by,hh}=b,cx=X0+ww/2;const rh=small?10:28,f=small?.4:1;
  const face={bar:'#4a2a20',shop:'#2e3a4a',apoth:'#22382e',train:'#3a3440'}[b.id]||b.col;
  if(b.id==='bar')brick(X0,by,ww,hh,face);else if(b.id==='train')stone(X0,by,ww,hh,face);else plank(X0,by,ww,hh,face);
  B(X0,by,q,hh,shade(face,.18));B(X0+ww-q,by,q,hh,shade(face,-.4));
  // roof / cornice
  if(b.id==='train'){for(let k=0;k<rh/q;k++)B(cx-(ww/2+q*2)+k*q*1.6,by-(k+1)*q,ww+q*4-k*q*3.2,q,k%2?shade(face,-.15):shade(face,.05));B(X0-q*2,by-q,ww+q*4,q,shade(face,.2));
   for(const px of [X0+q*3,X0+ww-q*7])B(px,by+q*2,q*4,hh-q*2,shade(face,.12));}
  else{B(X0-q*2,by-q*2,ww+q*4,q*2,shade(b.roof,.2));for(let k=0;k<rh/q;k++)B(X0-q+k*q,by-q*2-(k+1)*q,ww+q*2-k*q*2,q,k%3===0?shade(b.roof,.12):b.roof);B(X0+ww-q*8,by-rh-q*6,q*4,q*8,'#241e1c');B(X0+ww-q*9,by-rh-q*6,q*6,q,'#302824');}
  // upper windows
  const uw=small?8:20,uh=small?8:24,uy=by+(small?8:22);const nW=b.id==='train'?2:3;for(let k=0;k<nW;k++){const wx=X0+(ww/(nW+1))*(k+1)-uw/2;win(wx,uy,uw,uh,(b.id.length+k)%3!==1);}
  // ground floor
  const dw=small?12:32,dh=small?20:58,shopY=gy-(small?26:80);
  if(b.id==='shop'){B(X0-q*2,shopY-q*3,ww+q*4,q*2,'#14181e');for(let k=0;k*q*4<ww+q*4;k++)B(X0-q*2+k*q*4,shopY-q,q*4,small?q*2:q*5,k%2?'#d8ccb0':'#2a4a6a');for(let k=0;k*q*4<ww+q*4;k+=2)B(X0-q*2+k*q*4,shopY-q+(small?q*2:q*5),q*4,q,'#2a4a6a');
   for(const sx of [X0+q*3,X0+ww-q*3-(small?14:40)]){win(sx,shopY+(small?6:16),small?14:40,small?10:30,1,'#d8b070');if(!small)for(let k=0;k<4;k++)B(sx+q+k*q*2.4,shopY+16+30-q*3,q*2,q*2,['#a03030','#3a6a3a','#c9a24a','#5a6aa0'][k]);}}
  if(b.id==='bar'){win(X0+q*3,shopY+(small?4:10),small?16:44,small?14:40,1,'#f0a860');if(!small){B(X0+ww-q*14,gy-q*7,q*6,q*7,'#3a2414');B(X0+ww-q*14,gy-q*5,q*6,q,'#6a4a2a');B(X0+ww-q*7,gy-q*6,q*5,q*6,'#3a2414');B(X0+ww-q*7,gy-q*4,q*5,q,'#6a4a2a');}glow(cx,gy-dh/2,small?40:110,'rgba(240,168,96,.10)');}
  if(b.id==='apoth'){win(X0+q*3,shopY+(small?4:12),small?14:40,small?12:34,1,'#9ad8a8');win(X0+ww-q*3-(small?14:40),shopY+(small?4:12),small?14:40,small?12:34,1,'#9ad8a8');
   if(!small)for(let k=0;k<3;k++){B(X0+q*4+k*q*3,shopY+12+34-q*5,q*2,q*4,['#4ac070','#c04a8a','#4a8ac0'][k]);B(X0+q*4+k*q*3,shopY+12+34-q*6,q*2,q,'#e8e8e8');}glow(cx,shopY,small?30:80,'rgba(120,220,150,.08)');}
  if(b.id==='train'&&!small){B(cx-q*10,gy-q*2,q*20,q*2,shade(face,.15));B(cx-q*12,gy-q,q*24,q,shade(face,.2));}
  door(cx,dw,dh,face);
  // hanging sign with a pixel glyph
  const gl={bar:['mug','#2a1a12','#f0c070'],shop:['bag','#14202c','#d8ccb0'],apoth:['bottle','#10201a','#8ff0a0'],train:['fist','#1e1a24','#c9c3b4']}[b.id];
  if(gl)sign(X0+ww+q*(small?1:2),shopY-(small?6:20),gl[0],gl[1],gl[2]);}
 // side alley with a violet lantern
 if(L.alley){const a=L.alley,ah=small?60:210;B(a.L,gy-ah,a.ww,ah,'#07060a');for(let r=gy-ah;r<gy;r+=q*4)B(a.L+q,r,a.ww-q*2,Math.max(1,q/2),'#0e0c12');
  B(a.L+a.ww/2-q*2,gy-(small?30:96),q*4,q*5,'#6a4aa0');B(a.L+a.ww/2-q,gy-(small?30:96)+q,q*2,q*3,'#d0b8ff');glow(a.L+a.ww/2,gy-(small?28:92),small?24:70,'rgba(160,120,255,.16)');B(a.L+q*2,gy-q*5,q*5,q*5,'#241c14');}
 // gas lamps with light pools on the cobbles
 for(let i=0;i<6;i++){const lx=20+i*218,lh2=small?46:130;if(L.out.some(b=>lx>b.L-6&&lx<b.L+b.ww+6))continue;
  B(lx,gy-lh2,q*2,lh2,'#0a0a0e');B(lx-q,gy-q*2,q*4,q*2,'#0a0a0e');B(lx-q*2,gy-lh2-q*4,q*6,q,'#0a0a0e');B(lx-q,gy-lh2-q*3,q*4,q*3,'#ffd27a');B(lx,gy-lh2-q*3,q*2,q,'#fff4c8');
  glow(lx+q,gy-lh2-q*2,small?26:70,'rgba(255,210,122,.20)');x.fillStyle='rgba(255,210,122,.07)';x.beginPath();x.ellipse((lx+q)*s,(gy+(small?6:16))*s,(small?24:70)*s,(small?5:14)*s,0,0,7);x.fill();}
 // fog bands
 const fogA=T.fog?.16:weather==='fog'?.12:.05;for(let k=0;k<3;k++){x.fillStyle=`rgba(170,172,184,${fogA*(k===1?1.4:1)})`;x.fillRect(0,(gy-(small?20:60)+k*(small?8:22))*s,w*s,(small?8:24)*s);}
 // vignette
 const vg=x.createRadialGradient(w*s/2,h*s/2,h*s*.3,w*s/2,h*s/2,w*s*.7);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=vg;x.fillRect(0,0,w*s,h*s);};
