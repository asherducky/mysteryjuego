// ===== v33: cleaner menus — index grid + detail, compact quests, sectioned abilities, battle grid, inventory select, party layout, formula selling =====
(function(){const s=document.createElement('style');s.textContent=`
.v33bar{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:8px 0}.v33bar .opt{font-size:11px}
.v33split{display:grid;grid-template-columns:1fr 340px;gap:12px;align-items:start}
.v33grid{display:grid;grid-template-columns:repeat(auto-fill,92px);gap:8px}
.v33t{width:92px;background:#1a1820;border:1px solid #2e2b36;cursor:pointer;text-align:center;padding:4px 2px 5px;transition:border-color .12s,background .12s}
.v33t:hover{border-color:#6a6070;background:#201e28}.v33t.on{border-color:#c9a24a;background:#24202a}
.v33t canvas{width:84px;height:84px;display:block;margin:0 auto;image-rendering:pixelated;background:#22242c}
.v33t .ic{height:84px;display:flex;align-items:center;justify-content:center}
.v33t .nm{font-size:11px;color:#e8e2d4;margin-top:3px;line-height:1.15;height:26px;overflow:hidden}
.v33t .ct{font-size:10px;color:#8d8697}
.v33d{position:sticky;top:8px;background:#16141c;border:1px solid #3a3440;padding:12px}
.v33d canvas{width:160px;height:160px;display:block;margin:0 auto 8px;image-rendering:pixelated;background:#22242c}
.v33d h3{margin:0 0 2px}.v33d .row{display:flex;justify-content:space-between;font-size:12px;border-bottom:1px solid #26232c;padding:3px 0}
.v33q{display:flex;align-items:center;gap:10px;padding:6px 8px;border-bottom:1px solid #26232c;cursor:pointer;font-size:13px}
.v33q:hover{background:#1e1c24}.v33q .nm{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#e8e2d4}
.v33q .by{font-size:11px;color:#8d8697;white-space:nowrap}.v33q .pr{font-size:11px;white-space:nowrap}
.v33qx{padding:4px 10px 10px;background:#18161e;border-bottom:1px solid #26232c}
.sk.skph{border:1px dashed #3a3640;background:transparent;color:#4a4652;font-size:11px;display:flex;align-items:center;justify-content:center;cursor:default;min-height:44px}
.v56sp b{color:#c9a24a}.v33mini{display:flex;gap:4px}.v33mini .sk{flex:1;padding:4px 3px;font-size:11px;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.v33mini .sk .tg,.v33mini .sk .k,.v33mini .sk .c{display:none}
#invsel{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:min(720px,92vw);z-index:60;display:flex;gap:18px;align-items:center;background:#14121a;border:1px solid #c9a24a;padding:14px 18px;box-shadow:0 8px 30px #000c;animation:shIn .18s ease-out}
.tile.invon{outline:2px solid #c9a24a;outline-offset:1px}
.v33btns{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.v33btns button{flex:1}
`;document.head.appendChild(s);})();

// ---------- shared ----------
const v33chip=(cur,val,label,set)=>`<span class="opt ${cur===val?'on':''}" onclick="${set}='${val}';page()">${label}</span>`;
function mobWhere(k){const out=[];for(const r of Object.values(REGIONS))for(const l of r.locs)if((l.pool||[]).includes(k)||(l.boss||[]).includes(k)||Object.values(l.wmob||{}).includes(k))out.push({r:r.n,l:l.n||l.id});return out;}
function mobPrev(cid,k,box){const c=$(cid);if(!c)return;const M=MOBS[k];if(!M||!M.look)return;const u={...M.look,flip:1};try{sizeUnit(u);}catch(e){}
 const Q=crisp(c),W=c.width,H=c.height,hh=u.hh||(u.model?80:78),ww=(u.ww||30)*2;
 const fit=Math.min((H*.86)/hh,(W*.9)/ww)/Q.k;const s2=Math.max(1,Math.floor(PX*fit*Q.k))/PX;
 u.x=W/2/s2;u.y=(H-H*.06)/s2;
 onCanvas(c,x=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#22242c';x.fillRect(0,0,W,H);x.fillStyle='#1a1b22';x.fillRect(0,H-H*.06,W,H);x.setTransform(s2,0,0,s2,0,0);try{person(u,false);}catch(e){}});}

// ---------- INDEX: grid of tiles, details on the right ----------
let IXSEL={},IXS={foes:'name',mats:'name',items:'rarity'},IXF={foes:'all',mats:'all',items:'all'},IXR='all';
const SEQSORT=m=>m.seq==null?10:m.seq;
function ixDetail(kind,k){
 if(kind==='foes'){const m=MOBS[k],nb=foeNums(m,null,actP().length);const w=mobWhere(k);const won=G.kills[k]||0;
  const drops=(m.drop||[]).map(([d,c])=>`${MATS[d]?MATS[d].n:d} ${Math.round(c*100)}%`).concat(m.rogue?['its pathway\'s Seq 9 Characteristic 50%']:[],m.char9?['a Seq 9 Characteristic 25%']:[],(m.art||[]).map(([a,c])=>`${ITEMS[a].n} ${Math.round(c*100)}%`));
  AFTER.push(()=>mobPrev('ixbig',k));
  const R=(a,b)=>`<div class="row"><span class="small">${a}</span><span>${b}</span></div>`;
  return `<div class="v33d"><canvas id="ixbig" width="160" height="160"></canvas><h3 style="color:#e8a49a">${m.n}</h3>
   <div class="small">${SEQN(m.seq)}${m.boss?' · Boss':''}${m.undead?' · Undead':''}${m.weather?` · ${m.weather.split(' ').map(x=>WEATHER[x].n).join('/')} only`:''}</div>
   <div style="margin-top:8px">${R('HP',nb.hp)}${R('Mind',nb.mind)}${R('Breaks first in',(q=>q<.8?'Mind':q>1.15?'Body':'Either')(Math.pow(m.mind/m.hp,1.35)))}${R('Attack',nb.atk)}${R('Speed',m.spd)}${m.dodge?R('Dodge',m.dodge+'%'):''}${R('Defeated',won)}</div>
   <p class="small" style="margin-top:8px"><span style="color:#c9a24a">Moves</span><br>${[...new Set(m.moves)].map(x=>MOVES[x]?MOVES[x].n:x).join(', ')}</p>
   <p class="small"><span style="color:#c9a24a">Drops</span><br>${drops.join('<br>')||'—'}<br>${cashT(m.gold)}</p>
   <p class="small"><span style="color:#c9a24a">Found in</span><br>${w.length?w.map(o=>`${o.l} <span style="color:#6a6474">· ${o.r}</span>`).join('<br>'):'Somewhere special'}</p></div>`;}
 if(kind==='mats'){const m=MATS[k];const used=Object.entries(RECIPE).filter(([f,r])=>(r.main[k]||r.extra===k)&&G.formulas[f]).map(([f])=>PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]).join(', ')||(k==='water'?'every potion':m.cons?'used in battle':m.char?'its own potion':'a formula you don\'t know');
  return `<div class="v33d"><div style="text-align:center;margin-bottom:6px">${matIcon(k,64)}</div><h3>${m.n}</h3><div class="small">${m.char?'Beyonder Characteristic':m.cons?'Battle item':'Ingredient'}</div>
   <p class="small" style="margin-top:8px">${m.d||''}</p><div class="row"><span class="small">Carrying</span><span>${G.mats[k]||0}</span></div>
   ${m.price?`<div class="row"><span class="small">Price</span><span>${cashT(m.price)}</span></div>`:''}${m.sell?`<div class="row"><span class="small">Sells for</span><span>${cashT(m.sell)}</span></div>`:''}
   <p class="small" style="margin-top:8px"><span style="color:#c9a24a">Used in</span><br>${used}</p>
   <p class="small"><span style="color:#c9a24a">Where</span><br>${typeof matWhere==='function'?matWhere(k):''}</p></div>`;}
 if(kind==='items'){const it=ITEMS[k];const own=G.items.filter(x=>x===k).length+G.party.filter(m=>['weapon','body','acc','art'].some(s=>m[s]===k)).length;
  return `<div class="v33d"><div style="text-align:center;margin-bottom:6px">${itemIcon(k,64)}</div>${itemTip(k)}
   <div class="row" style="margin-top:8px"><span class="small">Rarity</span><span style="color:${RAR[it.r||0].c}">${RAR[it.r||0].n}</span></div>
   <div class="row"><span class="small">Price</span><span>${cashT(it.price||0)}</span></div><div class="row"><span class="small">You own</span><span>${own}</span></div></div>`;}
 return '';}
function ixPick(kind,k){IXSEL[kind]=k;page();}
const _pIndex33=pIndex;pIndex=function(){
 if(!['foes','mats','items'].includes(IDX))return _pIndex33();
 const cur=IDX;IDX='__';let h=_pIndex33();IDX=cur;h=h.replace(`class="opt " onclick="IDX='${cur}'`,`class="opt on" onclick="IDX='${cur}'`);
 let keys,tile,bar,unseen;
 if(cur==='foes'){const all=Object.keys(MOBS).filter(k=>!k.startsWith('duel_'));keys=all.filter(k=>G.seen[k]);unseen=all.length-keys.length;
  const regs=[...new Set(keys.flatMap(k=>mobWhere(k).map(o=>o.r)))];
  keys=keys.filter(k=>{const m=MOBS[k];if(IXF.foes==='boss'&&!m.boss)return false;if(IXF.foes==='undead'&&!m.undead)return false;if(IXF.foes==='beyonder'&&!(m.seq<10))return false;if(IXR!=='all'&&!mobWhere(k).some(o=>o.r===IXR))return false;return true;});
  const so={name:(a,b)=>MOBS[a].n.localeCompare(MOBS[b].n),sequence:(a,b)=>SEQSORT(MOBS[b])-SEQSORT(MOBS[a])||MOBS[a].n.localeCompare(MOBS[b].n),defeated:(a,b)=>(G.kills[b]||0)-(G.kills[a]||0),danger:(a,b)=>foeNums(MOBS[b]).hp-foeNums(MOBS[a]).hp}[IXS.foes]||(()=>0);keys.sort(so);
  bar=`<div class="v33bar"><span class="small">Sort</span>${['name','sequence','danger','defeated'].map(s=>v33chip(IXS.foes,s,s,'IXS.foes')).join('')}<span class="small" style="margin-left:10px">Show</span>${[['all','All'],['beyonder','Beyonders'],['boss','Bosses'],['undead','Undead']].map(([v,n])=>v33chip(IXF.foes,v,n,'IXF.foes')).join('')}</div>
   <div class="v33bar"><span class="small">Region</span>${v33chip(IXR,'all','Everywhere','IXR')}${regs.map(r=>`<span class="opt ${IXR===r?'on':''}" onclick="IXR=${esc(JSON.stringify(r))};page()">${r}</span>`).join('')}</div>`;
  AFTER.push(()=>keys.forEach(k=>mobPrev('ixm_'+k,k)));
  tile=k=>`<div class="v33t ${IXSEL.foes===k?'on':''}" onclick="ixPick('foes','${k}')"><canvas id="ixm_${k}" width="84" height="84"></canvas><div class="nm" style="color:${MOBS[k].boss?'#e8a49a':'#e8e2d4'}">${MOBS[k].n}</div><div class="ct">${SEQN(MOBS[k].seq)}${G.kills[k]?` · ×${G.kills[k]}`:''}</div></div>`;}
 if(cur==='mats'){const all=Object.keys(MATS).filter(k=>!ITEMS[k]);keys=all.filter(k=>G.km[k]||(G.mats[k]||0)>0);unseen=all.length-keys.length;
  keys=keys.filter(k=>{const m=MATS[k];if(IXF.mats==='char')return m.char;if(IXF.mats==='cons')return m.cons;if(IXF.mats==='ingr')return !m.char&&!m.cons;if(IXF.mats==='have')return (G.mats[k]||0)>0;return true;});
  const so={name:(a,b)=>MATS[a].n.localeCompare(MATS[b].n),carrying:(a,b)=>(G.mats[b]||0)-(G.mats[a]||0)||MATS[a].n.localeCompare(MATS[b].n)}[IXS.mats];keys.sort(so);
  bar=`<div class="v33bar"><span class="small">Sort</span>${['name','carrying'].map(s=>v33chip(IXS.mats,s,s,'IXS.mats')).join('')}<span class="small" style="margin-left:10px">Show</span>${[['all','All'],['have','Carrying'],['ingr','Ingredients'],['char','Characteristics'],['cons','Battle items']].map(([v,n])=>v33chip(IXF.mats,v,n,'IXF.mats')).join('')}</div>`;
  tile=k=>`<div class="v33t ${IXSEL.mats===k?'on':''}" onclick="ixPick('mats','${k}')"><div class="icw">${matIcon(k,48)}</div><div class="nm">${MATS[k].n}</div><div class="ct">${G.mats[k]?'×'+G.mats[k]:'&nbsp;'}</div></div>`;}
 if(cur==='items'){const all=Object.keys(ITEMS);keys=all.filter(k=>G.ki[k]);unseen=all.length-keys.length;
  keys=keys.filter(k=>IXF.items==='all'||ITEMS[k].slot===IXF.items);
  const so={rarity:(a,b)=>(ITEMS[b].r||0)-(ITEMS[a].r||0)||ITEMS[a].n.localeCompare(ITEMS[b].n),name:(a,b)=>ITEMS[a].n.localeCompare(ITEMS[b].n),price:(a,b)=>(ITEMS[b].price||0)-(ITEMS[a].price||0)}[IXS.items];keys.sort(so);
  bar=`<div class="v33bar"><span class="small">Sort</span>${['rarity','name','price'].map(s=>v33chip(IXS.items,s,s,'IXS.items')).join('')}<span class="small" style="margin-left:10px">Show</span>${Object.entries(ITYPE).map(([v,n])=>v33chip(IXF.items,v,n,'IXF.items')).join('')}</div>`;
  tile=k=>`<div class="v33t ${IXSEL.items===k?'on':''}" onclick="ixPick('items','${k}')"><div class="icw">${itemIcon(k,48)}</div><div class="nm" style="color:${RAR[ITEMS[k].r||0].c}">${ITEMS[k].n}</div><div class="ct">${SLOTN[ITEMS[k].slot]||''}</div></div>`;}
 if(!keys.includes(IXSEL[cur]))IXSEL[cur]=keys[0];
 const word={foes:'creatures you have never seen',mats:'materials you have never held',items:'items you have never owned'}[cur];
 return h+bar+(keys.length?`<div class="v33split"><div class="v33grid">${keys.map(tile).join('')}</div>${IXSEL[cur]?ixDetail(cur,IXSEL[cur]):''}</div>`:'<p class="small">Nothing here yet.</p>')+`<p class="small" style="margin-top:8px">${unseen} ${word}.</p>`;};

// ---------- QUESTS: compact rows, tabs, click to open ----------
let QTAB='active',QOPEN=null,QREG='all';
function qRegion(id){const by=QUESTS[id].by;const r=Object.entries(REGIONS).find(([k,R])=>(R.contacts||[]).includes(by));return r?r[1].n:'Elsewhere';}
function qToggle(id){QOPEN=QOPEN===id?null:id;page();}
pQuests=function(){const all=Object.keys(QUESTS);
 const act=all.filter(id=>G.q[id]&&G.q[id].st==='active'),av=all.filter(qAvail),dn=all.filter(id=>G.q[id]&&G.q[id].st==='done');
 const locked=all.filter(id=>G.met[QUESTS[id].by]&&!G.q[id]&&!qAvail(id)).length;
 if(QTAB==='active'&&!act.length&&av.length)QTAB='available';
 let list={active:act,available:av,done:dn}[QTAB];const regs=[...new Set(list.map(qRegion))];if(QREG!=='all'&&!regs.includes(QREG))QREG='all';
 if(QREG!=='all')list=list.filter(id=>qRegion(id)===QREG);
 if(QTAB==='active')list.sort((a,b)=>(qDone(b)?1:0)-(qDone(a)?1:0));
 const ready=act.filter(qDone).length;
 const row=id=>{const q=QUESTS[id],s=G.q[id],done=s&&s.st==='active'&&qDone(id),c=s?qCount(id):0;
  const pr=s&&s.st==='active'?`<span class="pr" style="color:${done?'#8ff0a0':'#c9a24a'}">${done?'Ready':`${Math.min(c,q.need.n)}/${q.need.n}`}</span>`:s&&s.st==='done'?'<span class="pr" style="color:#6a6474">✓</span>':'';
  const btn=!s?`<button onclick="event.stopPropagation();acceptQ('${id}')">Accept</button>`:done?`<button class="gold" onclick="event.stopPropagation();turnIn('${id}')">Turn in</button>`:'';
  return `<div class="v33q" onclick="qToggle('${id}')"><span style="color:#6a6474;font-size:10px">${QOPEN===id?'▾':'▸'}</span><span class="nm">${q.n}</span><span class="by">${CONTACTS[q.by]?CONTACTS[q.by].n:''}</span>${pr}${btn}</div>
   ${QOPEN===id?`<div class="v33qx"><p class="small" style="margin:4px 0">${q.d}</p><p class="small" style="margin:2px 0;color:#c9a24a">${qNeedT(q)}</p><p class="small" style="margin:2px 0">Reward: ${qRwT(q)}${q.note?` · ${q.note}`:''}</p></div>`:''}`;};
 const T=(k,n,c)=>`<span class="opt ${QTAB===k?'on':''}" onclick="QTAB='${k}';QOPEN=null;page()">${n} <span class="small">${c}</span></span>`;
 return `<h2>Quests</h2><p class="small">Only fights after you accept a quest count toward it. Click a quest to read it.</p>
 <div class="v33bar">${T('active','Active',act.length)}${T('available','Available',av.length)}${T('done','Completed',dn.length)}${ready?`<span class="small" style="color:#8ff0a0;margin-left:8px">${ready} ready to turn in</span>`:''}</div>
 ${regs.length>1?`<div class="v33bar"><span class="small">Region</span>${v33chip(QREG,'all','All','QREG')}${regs.map(r=>`<span class="opt ${QREG===r?'on':''}" onclick="QREG=${esc(JSON.stringify(r))};page()">${r}</span>`).join('')}</div>`:''}
 <div class="box" style="padding:0">${list.map(row).join('')||`<p class="small" style="padding:10px">${QTAB==='active'?'None. Take one from Available or from someone in Connections.':QTAB==='available'?'Nothing new. Meet more people, or earn more trust.':'Nothing finished yet.'}</p>`}</div>
 ${QTAB==='available'&&locked?`<p class="small" style="margin-top:6px">${locked} more open up as people trust you more.</p>`:''}`;};

// ---------- ABILITIES: sections ----------
let ABF='all';
function skKind(id,m){const s=SKILLS[id];if(!s)return 'other';if(s.style){return s.style==='marks'||(s.wk&&s.wk.some(k=>/rev|gun|rifle|shot|bow/.test(k)))?'ranged':'melee';}
 if(m.path&&PATHS[m.path].sk.some(a=>a.includes(id)))return 'seq';return s.wk&&s.wk.some(k=>/rev|gun|rifle|shot/.test(k))?'ranged':'melee';}
pAbil=function(){const m=G.party.find(x=>x.id===AB)||me();AB=m.id;const known=knownSkills(m),sl=slotsOf(m),n=nSlots(m);const art=m.art&&ITEMS[m.art]&&ITEMS[m.art].move;
 const spec=specOf(m);
 const fixed=(t,sub,ic='')=>`<div class="tile" style="width:150px;height:auto;padding:8px;align-items:flex-start">${ic}<span style="color:#e8e2d4;font-size:13px">${t}</span><span class="small">${sub}</span></div>`;
 const empty=t=>`<div class="tile dis" style="width:150px;height:76px"><span class="n">${t}</span></div>`;
 const secs=[['seq','Sequence abilities'],['melee','Melee skills'],['ranged','Ranged skills'],['other','Other']];
 const by={};for(const s of known){const k=skKind(s,m);(by[k]=by[k]||[]).push(s);}
 for(const k in by)by[k].sort((a,b)=>{if(k==='seq'){const ia=PATHS[m.path].sk.findIndex(x=>x.includes(a)),ib=PATHS[m.path].sk.findIndex(x=>x.includes(b));if(ia!==ib)return ia-ib;}return SKILLS[a].n.localeCompare(SKILLS[b].n);});
 const secHTML=secs.filter(([k])=>by[k]&&(ABF==='all'||ABF===k)).map(([k,t])=>{let sub='';
  if(k==='seq'&&m.path)sub=`<span class="small"> · ${PATHS[m.path].n} Pathway</span>`;
  const items=k==='seq'&&m.path?by[k].map(s=>{const i=PATHS[m.path].sk.findIndex(x=>x.includes(s));return [s,`Seq ${9-i}`];}):by[k].map(s=>[s,SKILLS[s].style&&STYLES[SKILLS[s].style]?STYLES[SKILLS[s].style].n:'']);
  return `<div style="margin-top:10px"><b style="color:#c9a24a">${t}</b>${sub}<div class="inv" style="grid-template-columns:repeat(auto-fill,150px);margin-top:4px">${items.map(([s,lab])=>(t=>{const j=t.lastIndexOf('</div>');return t.slice(0,j)+(lab?`<span class="small" style="color:#6a6474">${lab}</span>`:'')+t.slice(j);})(skillTile(s,sl.includes(s),sl.includes(s)?'':`doSlot('${s}')`))).join('')}</div></div>`;}).join('');
 const F=(k,t)=>by[k]||k==='all'?`<span class="opt ${ABF===k?'on':''}" onclick="ABF='${k}';page()">${t}${k!=='all'?` <span class="small">${by[k].length}</span>`:''}</span>`:'';
 return `<h2>Abilities · ${m.name}</h2><p class="small">Weapon attack, weapon special, Guard and Flee are always there. Fill up to ${n} slots (5 from Sequence 7). A mystical item with a move adds its own slot. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:8px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="AB='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div>
 <div class="box"><b>Equipped</b> <span class="small">· click to remove</span><div class="inv" style="grid-template-columns:repeat(4,150px);margin-top:6px">
  ${fixed(ITEMS[m.weapon].n,'Weapon attack',itemIcon(m.weapon,20))}${spec&&SKILLS[spec]?fixed(SKILLS[spec].n,'Weapon special'):empty('no special')}${fixed('Guard','Built in')}${fixed('Flee','Built in')}
  ${[0,1,2,3].map(i=>i<n?(sl[i]?skillTile(sl[i],1,`unslot('${sl[i]}')`):empty('empty slot')):empty('locked')).join('')}
  ${n>=5?(sl[4]?skillTile(sl[4],1,`unslot('${sl[4]}')`):empty('empty slot')):empty('slot 5 · Seq 7')}${empty('slot 6 · form · Seq 4')}${art&&SKILLS[art]?skillTile(art,0,''):empty('mystical item')}</div></div>
 <div class="box" style="margin-top:12px"><div class="v33bar" style="margin-top:0"><b>Known</b> <span class="small">· click to slot</span><span style="margin-left:10px"></span>${F('all','All')}${F('seq','Sequence')}${F('melee','Melee')}${F('ranged','Ranged')}${F('other','Other')}</div>
 ${known.length?secHTML:'<p class="small">Drink a potion or learn a fighting style to get abilities.</p>'}</div>`;};
doSlot=function(s){const m=G.party.find(x=>x.id===AB);slotsOf(m);if(m.slots.length>=nSlots(m)){toast(`All ${nSlots(m)} slots are full. Remove one first.`);return;}m.slots.push(s);save();page();};

// ---------- BATTLE: fixed move grid ----------
// row 1: weapon atk · weapon special · guard · flee
// row 2: slot 1-4 · row 3: slot 5 · slot 6: the Mythical form · mystical item · battle items
const V56B={};let V33POS=null,V56ITEMS=false,V56ACT=null,V56F=null;
function v56Tab(on){V56ITEMS=on;V56F=on?'back':'items';tipHide&&tipHide();render();}
function v33Grid(){const SK=$('skills');V33POS=null;if(!SK||!B||B.over||!B.actor||MODE!=='battle')return;const list=actorSkills(),btn=[...SK.children];if(!btn.length||btn.length!==list.length)return;
 const P=B.P[B.actor],m=P.m,sl=m.merc?[]:(slotsOf(m),m.slotPos||m.slots),n=m.merc?0:nSlots(m),art=m.art&&ITEMS[m.art]&&ITEMS[m.art].move,spec=specOf(m);
 const used=new Set();const idx=id=>{const i=list.findIndex((a,j)=>a.id===id&&!used.has(j));if(i>=0)used.add(i);return i;};
 const ph=t=>{const d=document.createElement('div');d.className='sk skph';d.textContent=t;return d;};
 const cell=(id,t)=>{const i=id?idx(id):-1;return i>=0?i:t;};
 const merc=m.beast?[...MERCS[m.cls].skills]:m.merc?(m.slots||knownSkills(m)):[];
 const rows=[[cell(m.beast?merc.shift():'atk','—'),spec?cell(spec,'No special'):SPEC[m.weapon]&&!m.merc?`Special: Mastery ${wmOf(m)}/${WMAST[0]}`:'No special',cell('guard','—'),cell('flee','—')],
  m.merc?[0,1,2,3].map(i=>merc[i]?cell(merc[i],'—'):'—'):[0,1,2,3].map(i=>i<n?(sl[i]?cell(sl[i],'Empty slot'):'Empty slot'):'Locked'),
  [m.merc?'—':n>=5?(sl[4]?cell(sl[4],'Empty slot'):'Empty slot'):'Slot 5 · Seq 7',m.merc?'—':!(m.path&&m.seq<=4&&FORM4[m.path])?'Form · Seq 4':P.fx.mythic?cell(FORM4[m.path].mv,'Form'):P.formed?'Form spent':cell('mythform','Form'),art?cell(art,'Mystical item'):'Mystical item',{sp:'items'}]];
 const items=list.map((a,i)=>(a.custom==='item'||a.id==='use_potion')&&!used.has(i)?i:-1).filter(i=>i>=0);items.forEach(i=>used.add(i));
 let rest=list.map((a,i)=>i).filter(i=>!used.has(i));
 if(V56ACT!==B.actor){V56ACT=B.actor;V56ITEMS=false;V56F=null;}
 if(V56ITEMS){rows.length=0;const all=[...items];for(let i=0;i<Math.max(1,Math.ceil((all.length+1)/4));i++)rows.push(all.slice(i*4,i*4+4));const last=rows[rows.length-1];while(last.length<3)last.push(rows.length===1&&!all.length&&!last.length?'No battle items':'');last.push({sp:'back'});rest=[];}
 const spBtn=(sp,ri,ci)=>{const b=V56B[sp]||(V56B[sp]=document.createElement('button'));b.className='sk v56sp'+(V56F===sp?' foc':'');b.disabled=!!B.busy;
  const html=sp==='items'?`<b>Items</b> <span class="small">${items.length?'×'+items.length:'none'}</span><div class="tg">Open your battle items</div>`:`<b>← Back</b><div class="tg">Return to abilities</div>`;if(b._h!==html){b.innerHTML=html;b._h=html;}
  b.onclick=()=>v56Tab(sp==='items');SK.appendChild(b);pos.push({i:-1,sp,el:b,r:ri,c:ci});lab(b,++no);};
 SK.innerHTML='';const pos=[];const lab=(b,no)=>{const k=b.querySelector('.k');if(k)k.textContent=no<=9?no:'';};let no=0;
 rows.forEach((r,ri)=>r.forEach((c,ci)=>{
  if(c&&c.sp){spBtn(c.sp,ri,ci);return;}
  if(typeof c==='number'){if(V56F)btn[c].classList.remove('foc');SK.appendChild(btn[c]);pos.push({i:c,r:ri,c:ci});lab(btn[c],++no);}else SK.appendChild(ph(c));}));
 SK.style.minHeight=V56ITEMS&&SK._h0?SK._h0+'px':'';
 if(V56ITEMS)for(let r=rows.length;r<3;r++)for(let c=0;c<4;c++){const d=ph('');d.style.visibility='hidden';SK.appendChild(d);}
 rest.forEach((i,j)=>{SK.appendChild(btn[i]);pos.push({i,r:3+Math.floor(j/4),c:j%4});lab(btn[i],++no);});
 if(!V56ITEMS)SK._h0=SK.getBoundingClientRect().height;V33POS=pos;}
const _render33=render;render=function(){_render33.apply(this,arguments);try{v33Grid();}catch(e){console.error(e);}};
addEventListener('keydown',ev=>{if(MODE!=='battle'||!B||B.over||B.busy||!B.actor||B.sel||!V33POS||!V33POS.length)return;const K=ev.key;
 const cur=V56F?V33POS.findIndex(p=>p.sp===V56F):V33POS.findIndex(p=>p.i===B.ai);const at=cur<0?0:cur;let to=null;
 if(V56F&&(K==='Enter'||K===' ')){ev.preventDefault();ev.stopImmediatePropagation();v56Tab(V56F==='items');return;}
 if(K==='Escape'&&V56ITEMS){ev.preventDefault();ev.stopImmediatePropagation();v56Tab(false);return;}
 if(K>='1'&&K<='9'){const p=V33POS[+K-1];if(p){ev.preventDefault();ev.stopImmediatePropagation();if(p.sp)v56Tab(p.sp==='items');else pickSkill(p.i);}return;}
 if(K==='ArrowRight')to=(at+1)%V33POS.length;else if(K==='ArrowLeft')to=(at-1+V33POS.length)%V33POS.length;
 else if(K==='ArrowDown'||K==='ArrowUp'){const me_=V33POS[at],rowsN=[...new Set(V33POS.map(p=>p.r))].sort((a,b)=>a-b);const ri=rowsN.indexOf(me_.r)+(K==='ArrowDown'?1:-1);
  const tr=rowsN[(ri+rowsN.length)%rowsN.length];let best=null,bd=1e9;V33POS.forEach((p,j)=>{if(p.r!==tr)return;const d=Math.abs(p.c-me_.c);if(d<bd){bd=d;best=j;}});to=best;}
 else return;
 ev.preventDefault();ev.stopImmediatePropagation();if(to!=null){const t=V33POS[to];if(t.sp){V56F=t.sp;}else{V56F=null;B.ai=t.i;}render();}},true);

// ---------- INVENTORY: select, then equip or discard ----------
let INVSEL=null,INVDEL=0;
function invPick(i){const id=G.items[i];if(id==null)return;INVSEL={i,id,mat:0};INVDEL=0;invDraw();}
function matPick(k){INVSEL={id:k,mat:1};INVDEL=0;invDraw();}
function invClose(){INVSEL=null;INVDEL=0;const d=$('invsel');if(d)d.remove();document.querySelectorAll('.tile.invon').forEach(e=>e.classList.remove('invon'));}
function invMark(){document.querySelectorAll('.tile.invon').forEach(e=>e.classList.remove('invon'));if(!INVSEL)return;
 const el=[...document.querySelectorAll('.tile')].find(e=>(e.getAttribute('onclick')||'')===(INVSEL.mat?`matPick('${INVSEL.id}')`:`invPick(${INVSEL.i})`));if(el)el.classList.add('invon');return el;}
function invDraw(){let d=$('invsel');if(!INVSEL){if(d)d.remove();return;}
 if(!INVSEL.mat&&G.items[INVSEL.i]!==INVSEL.id){invClose();return;}if(INVSEL.mat&&!(G.mats[INVSEL.id]>0)){invClose();return;}
 if(!d){d=document.createElement('div');d.id='invsel';document.body.appendChild(d);}invMark();
 const m=G.party.find(x=>x.id===EQM)||me(),id=INVSEL.id;
 if(INVSEL.mat){const M=MATS[id];d.innerHTML=`<div style="flex:1;min-width:0"><b>${M.n}</b><div class=small>${M.d||''}</div><div class=small>Carrying ${G.mats[id]}</div></div>
  <div style="text-align:center;min-width:190px">${INVDEL?`<div class=small style="color:#e8a49a;margin-bottom:6px">Throw away one ${M.n}? It's gone for good.</div><button class="gold" onclick="matDel()">Throw away</button> <button onclick="INVDEL=0;invDraw()">Keep</button>`:`<button onclick="INVDEL=1;invDraw()">Throw one away</button> <button onclick="invClose()">Close</button>`}</div>`;return;}
 const nm=m.name.split(' ')[0];
 d.innerHTML=`<div style="flex:1;min-width:0">${itemTip(id)}${statDelta(id,m)}</div><div style="text-align:center;min-width:200px">
  ${INVDEL?`<div class=small style="color:#e8a49a;margin-bottom:6px">Throw away ${ITEMS[id].n}? It's gone for good.</div><button class="gold" onclick="invDel()">Throw away</button> <button onclick="INVDEL=0;invDraw()">Keep</button>`
  :`<button class="gold" style="font-size:15px;padding:6px 18px" ${m.merc?'disabled':''} onclick="invEquip()">${m.merc?'Mercs use own gear':`Equip on ${nm}`}</button><div style="margin-top:8px"><button onclick="INVDEL=1;invDraw()">Throw away</button> <button onclick="invClose()">Close</button></div>`}</div>`;}
function invEquip(){if(!INVSEL||INVSEL.mat)return;const i=INVSEL.i;invClose();equip(i);}
function invDel(){if(!INVSEL||INVSEL.mat)return;const {i,id}=INVSEL;if(G.items[i]!==id)return;G.items.splice(i,1);save();toast(`Threw away ${ITEMS[id].n}.`);invClose();page();}
function matDel(){if(!INVSEL||!INVSEL.mat)return;const k=INVSEL.id;if(!(G.mats[k]>0))return;G.mats[k]--;save();toast(`Threw away one ${MATS[k].n}.`);INVDEL=0;page();if(G.mats[k]>0)invDraw();else invClose();}
const _pEquip33=pEquip;pEquip=function(){let h=_pEquip33();
 h=h.replace(/onclick="equip\((\d+)\)"/g,'onclick="invPick($1)"').replace(/<div class=small>Click to equip<\/div>/g,'').replace(/Hover to compare with what ([^<]*?) has on\. Click to equip\./,'Click an item to look at it, then equip or throw it away.');
 return h;};
// materials tab: make tiles clickable (tileMat has no onclick)
const _tileMat33=tileMat;tileMat=function(k,n,extra='',tipx=''){const t=_tileMat33(k,n,extra,tipx);return (typeof TAB!=='undefined'&&TAB==='equip'&&INV==='mats'&&n>0)?t.replace('<div class="tile',`<div onclick="matPick('${k}')" class="tile`):t;};
const _page33=page;page=function(...a){const prev=TAB;const r=_page33.apply(this,a);if((a[0]&&a[0]!==prev)||TAB!=='equip')invClose();else if(INVSEL)invDraw();return r;};

// ---------- APOTHECARY: battle items as tiles, same as water ----------
const _buyMat33=buyMat;buyMat=function(k,p){if(MATS[k]&&MATS[k].cons&&(G.mats[k]||0)>=CARRY){toast('You can carry 5 of each battle item.');return;}return _buyMat33(k,p);};
const _pApoth33=pApoth;pApoth=function(){let h=_pApoth33();const i=h.indexOf('<div class="box" style="margin-top:12px"><b>For the road</b>');if(i<0)return h;
 const tail=h.slice(i);let depth=0,j=0;const re=/<div\b|<\/div>/g;let mm;while((mm=re.exec(tail))){if(mm[0]==='</div>'){depth--;if(depth===0){j=mm.index+6;break;}}else depth++;}
 h=h.slice(0,i)+h.slice(i+j);
 const tiles=CONS.filter(c=>!MATS[c].craft).map(c=>buyTile(c,MATS[c].price).replace('<span class="n">',`<span class="c" style="top:2px">${G.mats[c]||0}/${CARRY}</span><span class="n">`)).join('');
 const s0=h.indexOf('<div class="inv">');if(s0<0)return h;const t2=h.slice(s0).replace(/data-tip="[^"]*"/g,m=>'x'.repeat(m.length));let d2=0,e2=-1;const r2=/<div\b|<\/div>/g;let m2;while((m2=r2.exec(t2))){if(m2[0]==='</div>'){d2--;if(d2===0){e2=s0+m2.index;break;}}else d2++;}if(e2<0)return h;
 return h.slice(0,s0)+'<div class="small" style="margin-bottom:4px">Potion base and battle items. Battle items are used from the fight menu; carry up to 5 of each.</div>'+h.slice(s0,e2)+tiles+h.slice(e2);};

// ---------- PARTY: buttons below the stats; edit looks for allies ----------
editLook=function(id){const m=(id&&G.party.find(x=>x.id===id))||me();CC={id:m.id,name:m.name,look:{...m.look},weapon:m.weapon};page('create');};
saveLook=function(){const m=(CC&&CC.id&&G.party.find(x=>x.id===CC.id))||me();m.name=(CC.name||'').trim()||m.name;m.look=CC.look;CC=null;save();page('party');};
pParty=function(){const line=actP(),res=G.party.filter(m=>!line.includes(m)&&!m.beast),pen=beasts().filter(m=>!line.includes(m)),all=[...line,...res];
 AFTER.push(()=>all.forEach((m,i)=>{if(m.beast)return;const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('pv'+i,u);}));
 const card=(m,i)=>{if(m.beast)return beastCard(m,'pv'+i,true);const d=derived(m),on=line.includes(m);
  const pw_=PW===m.id?`<div class="box" style="margin-top:8px;border-color:#e8a49a"><b>Part ways with ${m.name.split(' ')[0]}?</b><p class="small">Leave peacefully and they hand back your gear. Or fight them: win, and you take their Beyonder Characteristic and everything they wear. Lose, and they walk away with it all.</p>
   <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button onclick="partWays('${m.id}')">Part peacefully</button><button class="gold" onclick="duel('${m.id}')">Fight them</button><button onclick="PW=null;page()">Cancel</button></div></div>`:'';
  const top=m.merc?'':`<div class="v33btns"><button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button><button onclick="AB='${m.id}';page('abil')">Abilities</button>${(G.pots||[]).some(p=>potFor(p.f,m))?`<button class="gold" onclick="EQM='${m.id}';INV='gear';page('equip')">Drink potion</button>`:''}</div>`;
  const bot=`<div class="v33btns" style="border-top:1px solid #2a2730;padding-top:8px"><button class="${on?'':'gold'}" onclick="toLine('${m.id}')">${on?'Bench':'Add to lineup'}</button>${m.merc?'':`<button onclick="editLook('${m.id}')">Edit looks</button>`}
   ${m.merc?`<button onclick="dismiss('${m.id}')">End contract</button>`:m.ally?`<button onclick="PW='${m.id}';page()">Part ways</button>`:''}</div>`;
  return `<div class="box" style="${on?'border-color:#c9a24a55':''}"><div class="ptop"><canvas id="pv${i}" width="160" height="230"></canvas>${tarot(m.path,{seq:m.path?m.seq:null})}</div>
  <b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}${m.ally?' · Ally':''}${m.merc?` · <span style="color:${(m.left??5)<=2?'#e8a49a':'#e0c870'}">${m.left??5} fight${(m.left??5)===1?'':'s'} left</span>`:''}</div>
  <p class="small">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}${d.sp?` &nbsp; ${IC('sp',13)} ${d.sp}`:''}</p>${m.merc?'':statBlock(m)}${top}${bot}${pw_}</div>`;};
 return `<h2>Party</h2><p class="small">Up to 3 fight at once; up to ${ROSTER} can travel with you. Beyonder allies come from deals at gatherings and stay for good. Mercenaries work on contracts counted in fights.</p>
 <h3>Lineup <span class="small">· ${line.length}/3</span></h3><div class="grid3">${line.map((m,i)=>card(m,i)).join('')}</div>
 ${res.length?`<h3>Reserve <span class="small">· not fighting</span></h3><div class="grid3">${res.map((m,i)=>card(m,i+line.length)).join('')}</div>`:''}
 ${pen.length||beasts().length?`<h3>Beasts <span class="small">· ${beasts().length}/${BEASTMAX} · up to ${BEASTLINE} can fight, beside a Moon Beyonder</span></h3>${pen.length?`<div class="grid3">${pen.map((m,i)=>beastCard(m,'bst'+i,false)).join('')}</div>`:''}`:''}`;};

// ---------- GATHERINGS: sell copies of formulas you know ----------
const FSELL={9:15,8:35,7:90,6:220,5:500,4:1200};
function sellFormula(f){const s=+f.slice(-1),p=FSELL[s]||10;G.fsold=G.fsold||{};const key=VEN+':'+f;if(!G.formulas[f]||G.fsold[key]===rotation())return;
 G.fsold[key]=rotation();G.money+=p;save();toast(`You copy out the ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(s)]} formula and sell it. You keep your own.`);page();}
const _pVenue33=pVenue;pVenue=function(){let h=_pVenue33();const v=VENUES[VEN];if(!v||v.kind!=='gather')return h;G.fsold=G.fsold||{};
 const fs=Object.keys(G.formulas||{}).filter(f=>G.formulas[f]&&RECIPE[f]).sort((a,b)=>+b.slice(-1)-+a.slice(-1));
 const rows=fs.map(f=>{const path=f.replace(/\d/g,''),s=+f.slice(-1),sold=G.fsold[VEN+':'+f]===rotation();
  return `<div class="item"><span>${PATHS[path].seq[seqIdx(s)]} formula <span class="small">· ${PATHS[path].n} Seq ${s}</span></span>${sold?'<span class="small">sold here this round</span>':`<button onclick="sellFormula('${f}')">Sell a copy ${cash(FSELL[s]||10,12)}</button>`}</div>`;}).join('');
 return h+`<div class="box" style="margin-top:12px"><b>Sell formulas</b><p class="small">Beyonders here pay for copies of formulas. You keep yours. Each one sells once per restock.</p>${rows||'<p class="small">You know no formulas.</p>'}</div>`;};

