// ======================= PARTY =======================
function pParty(){
 AFTER.push(()=>G.party.forEach((m,i)=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('pv'+i,u);}));
 return `<h2>Party</h2><p class="small">Up to 3 members. Beyonder allies come from deals at gatherings; mercenaries are hired through contacts (Mags at the Tingen docks).</p>
 <div class="grid3" style="margin-top:12px">${G.party.map((m,i)=>{const d=derived(m);return `<div class="box"><canvas id="pv${i}" width="160" height="230" style="width:120px;display:block;margin:0 auto 8px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}${m.ally?' · Ally':''}</div>
  <p class="small">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}${d.sp?` &nbsp; ${IC('sp',13)} ${d.sp}`:''}</p>${m.merc?'':statBlock(m)}
  <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">${m.merc||m.ally?`<button onclick="dismiss('${m.id}')">${m.merc?'Dismiss':'Part ways'}</button>`:`<button onclick="editLook()">Edit looks</button>`}
  ${m.merc?'':`<button onclick="AB='${m.id}';page('abil')">Abilities</button><button class="${m.seq<=6?'':'gold'}" onclick="PM='${m.id}';page('potion')">Potions</button><button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button>`}</div></div>`;}).join('')}</div>`;
}
let AB='me';
function skillTile(id,on,click){const s=SKILLS[id];return `<div class="tile ${on?'r2':''} ${s.art?'r3':''}" style="width:150px;height:auto;padding:8px;align-items:flex-start" ${click?`onclick="${click}"`:''} data-tip="${esc(`<b>${s.n}</b><div class=small style='color:#c9a24a'>${s.tag}</div><div class=small>${s.d}</div>`)}"><span style="color:#e8e2d4;font-size:13px">${s.n}</span><span class="small">${s.tag}</span><span class="small" style="color:#7ab4e8">${s.sp?s.sp+' SP':'free'}</span></div>`;}
function pAbil(){const m=G.party.find(x=>x.id===AB)||me();AB=m.id;const known=knownSkills(m),sl=slotsOf(m);
 const art=m.art&&ITEMS[m.art].move;
 return `<h2>Abilities · ${m.name}</h2><p class="small">Your weapon attack and Guard are always available. Fill up to ${nSlots(m)} ability slots from what your Sequences know (5 from Sequence 7). A mystical item with a move adds its own slot. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div class="box" style="margin-top:12px"><b>Equipped</b><div class="inv" style="grid-template-columns:repeat(auto-fill,150px)">
  <div class="tile" style="width:150px;height:auto;padding:8px;align-items:flex-start">${itemIcon(m.weapon,20)}<span style="color:#e8e2d4;font-size:13px">${ITEMS[m.weapon].n}</span><span class="small">Weapon · fixed</span></div>
  <div class="tile" style="width:150px;height:auto;padding:8px;align-items:flex-start"><span style="color:#e8e2d4;font-size:13px">Guard</span><span class="small">Built in · fixed</span></div>
  ${[0,1,2,3,4].slice(0,nSlots(m)).map(i=>sl[i]?skillTile(sl[i],1,`unslot('${sl[i]}')`):'<div class="tile dis" style="width:150px;height:76px"><span class="n">empty slot</span></div>').join('')}
  ${art?skillTile(art,0,''):'<div class="tile dis" style="width:150px;height:76px"><span class="n">artifact slot</span></div>'}</div><p class="small" style="margin-top:6px">Click an equipped ability to remove it.</p></div>
 <div class="box" style="margin-top:12px"><b>Known</b> <span class="small">· click to slot</span><div class="inv" style="grid-template-columns:repeat(auto-fill,150px)">${known.length?known.map(s=>skillTile(s,sl.includes(s),sl.includes(s)?'':`doSlot('${s}')`)).join(''):'<p class="small">Drink a potion to learn abilities.</p>'}</div></div>`;}
function doSlot(s){const m=G.party.find(x=>x.id===AB);slotsOf(m);if(m.slots.length>=4){toast('All 4 slots are full. Remove one first.');return;}m.slots.push(s);save();page();}
function unslot(s){const m=G.party.find(x=>x.id===AB);m.slots=m.slots.filter(x=>x!==s);save();page();}
function gearVis(m){const o={},b=ITEMS[m.body],a=m.acc&&ITEMS[m.acc],w=ITEMS[m.weapon];
 if(b&&b.vis)Object.assign(o,b.vis);if(a&&a.vis)Object.assign(o,a.vis);
 if(w){o.wpn=m.weapon;if(m.weapon==='swordcane')o.blade=1;if(m.weapon==='silverdagger')o.silver=1;}
 if(m.art)o.artGlow=ITEMS[m.art].glow;return o;}
function partyUnit(m,i){
 const pos=[[130,512],[250,500],[370,518]][i];
 const L=m.merc?{...MERCS[m.cls].look,hair:m.look.hair,skin:m.look.skin,long:0}:m.look;
 const u=lookUnit(L,m.weapon,pos[0],pos[1]);u.eye='#e8e2d4';u.key=m.id;
 if(m.path){u.eye=PATHS[m.path].eye;u.acc=u.eye;}
 Object.assign(u,gearVis(m));
 return u;
}
function hire(k){const c=MERCS[k];if(!can(c.cost)||G.party.length>=3)return;G.money-=c.cost;G.merc++;
 G.party.push({id:'m'+G.merc,name:`${rand(NAMES)} the ${c.n}`,merc:1,cls:k,weapon:c.weapon,body:c.body,acc:null,art:null,look:{hair:rand(HAIRS),skin:rand(SKINS)}});save();toast(`${c.n} hired.`);page();}
function dismiss(id){const m=G.party.find(x=>x.id===id);if(!m.merc){for(const s of ['weapon','body','acc','art'])if(m[s]&&m[s]!=='wool')G.items.push(m[s]);}G.party=G.party.filter(x=>x.id!==id);save();page();}
