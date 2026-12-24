// ===== v35: abilities as draggable cards =====
(function(){const s=document.createElement('style');s.textContent=`
.akc{box-sizing:border-box;width:150px;min-height:84px;padding:8px;background:linear-gradient(#22202a,#18161e);border:1px solid #3a3540;position:relative;cursor:grab;user-select:none;display:flex;flex-direction:column;gap:2px;
 transition:transform .16s ease,box-shadow .16s ease,border-color .16s,opacity .16s;animation:akIn .28s ease-out both}
.akc:hover{transform:translateY(-3px);border-color:#c9a24a;box-shadow:0 6px 16px #000a}
.akc.art{border-color:#8a5ad0}.akc .n{color:#e8e2d4;font-size:13px}.akc .t{font-size:11px;color:#c9a24a}.akc .c{font-size:11px;color:#7ab4e8}.akc .l{font-size:10px;color:#6a6474;margin-top:auto}
.akc.lift{opacity:.25;transform:scale(.96)}
.akc.fixed{cursor:default;animation:none}.akc.fixed:hover{transform:none;border-color:#3a3540;box-shadow:none}
@keyframes akIn{from{opacity:0;transform:translateY(8px) scale(.96)}}
.aks{box-sizing:border-box;width:150px;min-height:84px;border:1px dashed #3a3640;display:flex;align-items:center;justify-content:center;position:relative;transition:border-color .15s,background .15s,transform .15s}
.aks>.akc{margin:-1px}.aks .e{font-size:11px;color:#4a4652}
.aks.lock{opacity:.5}.aks.hot{border-color:#c9a24a;background:#c9a24a14;transform:scale(1.04);box-shadow:0 0 18px #c9a24a33 inset}
.akpool{min-height:96px;transition:background .15s,outline-color .15s;outline:1px dashed transparent;outline-offset:4px}.akpool.hot{background:#7ab4e80c;outline-color:#7ab4e866}
.akghost{position:fixed;z-index:200;pointer-events:none;margin:0;box-shadow:0 18px 40px #000d,0 0 0 1px #c9a24a;border-color:#c9a24a;animation:none;transition:none}
.akdrop{animation:akDrop .32s ease-out}@keyframes akDrop{0%{box-shadow:0 0 0 0 #c9a24acc}60%{box-shadow:0 0 0 10px #c9a24a00;transform:scale(1.05)}100%{transform:none}}
.akgrid{display:grid;grid-template-columns:repeat(auto-fill,150px);gap:8px;margin-top:4px}
`;document.head.appendChild(s);})();
let AKDROP=null;
function akCard(id,from,lab,fixed){const s=SKILLS[id];if(!s)return '';
 return `<div class="akc ${s.art?'art':''} ${fixed?'fixed':''} ${AKDROP===id?'akdrop':''}" ${fixed?'':`data-sk="${id}" data-from="${from}"`} data-tip="${esc(`<b>${s.n}</b><div class=small style='color:#c9a24a'>${s.tag}</div><div class=small>${s.d}</div>${s.cd?`<div class=small style='color:#8fb4d8'>Cooldown ${s.cd} rounds</div>`:''}`)}">
 <span class="gl">${skGlyph(id)}</span><span class="n">${s.n}</span><span class="t">${s.tag}</span><span class="c">${s.sp?s.sp+' SP':'free'}${s.cd?' · '+s.cd+' rd':''}</span>${lab?`<span class="l">${lab}</span>`:''}</div>`;}
// slot 6 belongs to the Mythical form; the move it brings is listed with it
const formSlot=m=>{const F=m.path&&m.seq<=4&&FORM4[m.path];if(!F)return '<div class="aks lock"><span class="e">slot 6 · form · Seq 4</span></div>';const s=SKILLS.mythform,v=SKILLS[F.mv];
 return `<div class="aks"><div class="akc art fixed" data-tip="${esc(`<b>${F.n}</b><div class=small style='color:#c9a24a'>${s.tag}</div><div class=small>${F.d} ${s.d}.</div><div class=small style='margin-top:5px'><b>${v.n}</b> · ${v.sp} SP<br>${v.d}</div>`)}"><span class="gl">${skGlyph('mythform')}</span><span class="n">${F.n}</span><span class="t">Mythical form</span><span class="c">half your SP</span></div></div>`;};
const akFix=(t,sub,ic='')=>`<div class="akc fixed">${ic}<span class="n">${t}</span><span class="t" style="color:#8d8697">${sub}</span></div>`;
pAbil=function(){const m=G.party.find(x=>x.id===AB)||me();AB=m.id;const known=knownSkills(m),sl=slotsOf(m),n=nSlots(m),SP=m.slotPos||sl;const art=m.art&&ITEMS[m.art]&&ITEMS[m.art].move;
 const spec=specOf(m);
 const labOf=s=>{const k=skKind(s,m);if(k==='seq'&&m.path){const i=PATHS[m.path].sk.findIndex(x=>x.includes(s));return `Seq ${9-i}`;}return SKILLS[s].style&&STYLES[SKILLS[s].style]?STYLES[SKILLS[s].style].n:'';};
 const slot=i=>i>=n?`<div class="aks lock"><span class="e">${i===4?'slot 5 · Seq 7':'locked'}</span></div>`:`<div class="aks" data-slot="${i}">${SP[i]?akCard(SP[i],i,labOf(SP[i])):`<span class="e">drag here</span>`}</div>`;
 const pool=known.filter(s=>!sl.includes(s));
 const secs=[['seq','Sequence abilities'],['melee','Melee skills'],['ranged','Ranged skills'],['other','Other']];
 const by={};for(const s of pool){const k=skKind(s,m);(by[k]=by[k]||[]).push(s);}
 const cnt={};for(const s of known){const k=skKind(s,m);cnt[k]=(cnt[k]||0)+1;}
 {const KO=m.kOrder||[];const oi=s=>{const i=KO.indexOf(s);return i<0?1e3:i;};for(const k in by)by[k].sort((a,b)=>oi(a)-oi(b)||labOf(a).localeCompare(labOf(b))||SKILLS[a].n.localeCompare(SKILLS[b].n));}
 const secHTML=secs.filter(([k])=>by[k]&&(ABF==='all'||ABF===k)).map(([k,t])=>`<div style="margin-top:10px"><b style="color:#c9a24a">${t}</b>${k==='seq'&&m.path?`<span class="small"> · ${PATHS[m.path].n} Pathway</span>`:''}<div class="akgrid">${by[k].map(s=>akCard(s,'pool',labOf(s))).join('')}</div></div>`).join('');
 const F=(k,t)=>cnt[k]||k==='all'?`<span class="opt ${ABF===k?'on':''}" onclick="ABF='${k}';page()">${t}${k!=='all'?` <span class="small">${cnt[k]}</span>`:''}</span>`:'';
 AFTER.push(akBind);setTimeout(()=>{AKDROP=null;},400);
 return `<h2>Abilities · ${m.name}</h2><p class="small">${mPhone()?'Tap a card to equip it or take it off. Hold one to read it.':'Drag a card into a slot to equip it, or drag it back down to remove it. Clicking works too.'} <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:8px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="AB='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div>
 <div class="box"><b>Equipped</b> <span class="small">· ${sl.length}/${n} slots</span><div class="akgrid" style="grid-template-columns:repeat(4,150px);margin-top:6px">
  ${akFix(ITEMS[m.weapon].n,'Weapon attack',itemIcon(m.weapon,18))}${spec&&SKILLS[spec]?akFix(SKILLS[spec].n,'Weapon special'):akFix(SKILLS[SPEC[m.weapon]]?SKILLS[SPEC[m.weapon]].n:'—',`Locked · ${wmOf(m)}/${WMAST[0]} hits`)}${akFix('Guard','Built in')}${akFix('Flee','Built in')}
  ${[0,1,2,3,4].map(slot).join('')}${formSlot(m)}${art&&SKILLS[art]?`<div class="aks">${akCard(art,'art','Mystical item',1)}</div>`:`<div class="aks lock"><span class="e">mystical item</span></div>`}</div></div>
 <div class="box akpool" data-pool="1" style="margin-top:12px"><div class="v33bar" style="margin-top:0"><b>Known</b> <span class="small">· ${pool.length} not equipped</span><span style="margin-left:10px"></span>${F('all','All')}${F('seq','Sequence')}${F('melee','Melee')}${F('ranged','Ranged')}${F('other','Other')}</div>
 ${known.length?(secHTML||'<p class="small">Everything you know is equipped.</p>'):'<p class="small">Drink a potion or learn a fighting style to get abilities.</p>'}</div>`;};
// move a skill: to slot i (number) or back to the pool (null)
function akMove(id,to){const m=G.party.find(x=>x.id===AB);if(!m)return false;slotsOf(m);const n=nSlots(m);const P=m.slotPos;const from=P.indexOf(id);
 if(to===null){if(from<0)return false;P[from]=null;}
 else{if(to>=n)return false;const o=P[to]||null;P[to]=id;if(from>=0&&from!==to)P[from]=o;}
 m.slots=P.filter(Boolean);
 AKDROP=id;save();return true;}
function akBind(){
 document.querySelectorAll('.akc[data-sk]').forEach(el=>{
  el.addEventListener('pointerdown',ev=>{if(ev.button!==0)return;ev.preventDefault();const id=el.dataset.sk,from=el.dataset.from;const r=el.getBoundingClientRect();
   const ox=ev.clientX-r.left,oy=ev.clientY-r.top;let g=null,lx=ev.clientX,rot=0,hot=null,moved=false;
   const touch=ev.pointerType==='touch';const zoneAt=(x,y)=>{const e=document.elementFromPoint(x,y);if(!e)return null;const c=from==='pool'&&e.closest('.akc[data-from="pool"]');if(c&&c!==el)return c;return e.closest('.aks[data-slot]')||e.closest('[data-pool]');};
   const move=e=>{if(!moved&&Math.hypot(e.clientX-ev.clientX,e.clientY-ev.clientY)<(touch?12:5))return;
    if(touch){cancel();return;} // a finger that moves is scrolling; a tap equips or removes
    if(!moved){moved=true;tipHide&&tipHide();g=el.cloneNode(true);g.classList.add('akghost');g.style.width=r.width+'px';document.body.appendChild(g);el.classList.add('lift');}
    rot=Math.max(-14,Math.min(14,rot*.7+(e.clientX-lx)*.9));lx=e.clientX;
    g.style.left=(e.clientX-ox)+'px';g.style.top=(e.clientY-oy)+'px';g.style.transform=`rotate(${rot}deg) scale(1.08)`;
    const z=zoneAt(e.clientX,e.clientY);if(z!==hot){hot&&hot.classList.remove('hot');hot=z;hot&&hot.classList.add('hot');}};
   const cancel=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',cancel);g&&g.remove();el.classList.remove('lift');hot&&hot.classList.remove('hot');};
   const up=e=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',cancel);if(touch&&typeof MHELD!=='undefined'&&MHELD)return;
    if(!moved){el.classList.remove('lift');if(from==='pool'&&id.startsWith('pv:')){if(akMove(id,-1))page();}else if(from==='pool'){{const mm=G.party.find(x=>x.id===AB);slotsOf(mm);const fe=mm.slotPos.findIndex((x,i)=>!x&&i<nSlots(mm));if(fe<0)toast('All slots are full.');else if(akMove(id,fe))page();}}else if(from!=='art'){if(akMove(id,null))page();}return;}
    hot&&hot.classList.remove('hot');let ok=false,tr=null;
    if(hot&&hot.dataset.from==='pool'){ok=akReorder(id,hot.dataset.sk);tr=hot.getBoundingClientRect();}
    else if(hot&&hot.dataset.slot!=null){ok=akMove(id,+hot.dataset.slot);tr=hot.getBoundingClientRect();}
    else if(hot&&hot.dataset.pool&&from!=='pool'&&from!=='art'){ok=akMove(id,null);tr=hot.getBoundingClientRect();tr={left:tr.left+20,top:tr.top+40};}
    const dest=ok?tr:r;g.style.transition='left .2s ease-out,top .2s ease-out,transform .2s ease-out,opacity .2s';
    g.style.left=dest.left+'px';g.style.top=dest.top+'px';g.style.transform='rotate(0) scale(1)';if(ok)g.style.opacity='.6';
    setTimeout(()=>{g.remove();if(ok)page();else el.classList.remove('lift');},200);};
   addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',cancel);});});}
