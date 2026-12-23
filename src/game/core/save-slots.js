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
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.download=`mystery-juego-${nm}-slot${n}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
function importSave(n){if(localStorage.getItem(slotKey(n))&&!confirm(`Slot ${n} already has a save. Replace it?`))return;const i=document.createElement('input');i.type='file';i.accept='.json,application/json';
 i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{let d=null;try{d=JSON.parse(r.result);}catch(e){}
  if(!d||!Array.isArray(d.party)||!d.party[0]||!d.region){alert('That file is not a Mystery Juego save.');return;}
  localStorage.setItem(slotKey(n),JSON.stringify(d));titleScreen();};r.readAsText(f);};i.click();}
titleScreen=function(){setMode('title');for(const k in U)delete U[k];weather='clear';SCENE='street';
 const slot=n=>{const s=load(n);if(!s)return `<div class="svs">${tarot(null,{})}<div class="sh">Slot ${n}</div><div class="sd">Empty</div><div class="sb"><button class="gold" onclick="newSlot(${n})">New game</button><button onclick="importSave(${n})">Import</button></div></div>`;
  const m=s.party[0],lab=m.path?`Seq ${m.seq} · ${PATHS[m.path]?PATHS[m.path].seq[seqIdx(m.seq)]:''}`:'Mundane',when=s.saved?new Date(s.saved).toLocaleString([], {dateStyle:'medium',timeStyle:'short'}):'';
  return `<div class="svs">${tarot(m.path,{seq:m.path?m.seq:null})}<div class="sh">Slot ${n}${n===SLOT?' · last played':''}</div><div class="sn">${m.name}</div><div class="sd">${lab} · ${(REGIONS[s.region]||{}).n||''} · ${s.party.length} in party${when?`<br>${when}`:''}</div>
  <div class="sb"><button class="gold" onclick="playSlot(${n})">Continue</button><button onclick="exportSave(${n})">Export</button><button onclick="importSave(${n})">Import</button><button onclick="delSlot(${n})" style="${DELS===n?'border-color:#e8707a;color:#e8707a':''}">${DELS===n?'Really delete?':'Delete'}</button></div></div>`;};
 $('title').innerHTML=`<h1>MYSTERY JUEGO</h1><div class="svw">${[1,2,3].map(slot).join('')}</div>`;};
// settings page: export the current game
const _pSettingsV10=pSettings;pSettings=function(){return _pSettingsV10()+`<div class="box" style="margin-top:12px"><b>Save file</b><p class="small">You are playing in slot ${SLOT}. Export makes a file you can keep or move to another computer; import it from the title screen.</p><div style="margin-top:8px;display:flex;gap:6px"><button onclick="save();exportSave(SLOT)">Export this save</button></div></div><p class="small" style="margin-top:12px">Mystery Juego v${GAMEVER}</p>`;};

