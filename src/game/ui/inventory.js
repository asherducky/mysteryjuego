// ======================= INVENTORY (grid) =======================
let EQM='me',INV='gear';
function tileItem(id,i,m,extra=''){const it=ITEMS[id],cur=m&&m[it.slot]?ITEMS[m[it.slot]]:null;
 const cmp=cur&&cur!==it?`<div class=small style='color:#8d8697'>Equipped now: ${cur.n}</div>`:'';
 return `<div class="tile r${it.r||0}" ${i!==null?`onclick="equip(${i})"`:''} data-tip="${esc(itemTip(id)+cmp+(i!==null?'<div class=small>Click to equip</div>':''))}">${itemIcon(id)}<span class="n">${it.n}</span>${extra}</div>`;}
function tileMat(k,n,extra='',tipx=''){const m=MATS[k];return `<div class="tile ${m.char?'r3':m.price?'':'r1'}" data-tip="${esc(`<b>${m.n}</b><div class=small>${m.d||''}</div>${tipx}`)}">${matIcon(k)}<span class="n">${m.n}</span>${n!=null?`<span class="c">×${n}</span>`:''}${extra}</div>`;}
function pEquip(){
 const m=G.party.find(x=>x.id===EQM)||me();EQM=m.id;const d=derived(m);
 AFTER.push(()=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('eqpv',u);});
 const T=(id,n)=>`<span class="opt ${INV===id?'on':''}" onclick="INV='${id}';page()">${n}</span>`;
 const slotT=sl=>`<div style="text-align:center"><div class="small">${SLOTN[sl].replace('Sealed ','')}</div>${m[sl]?tileItem(m[sl],null,null).replace('class="tile','class="tile eq'):'<div class="tile dis"><span class="n">empty</span></div>'}${!m.merc&&sl!=='weapon'&&m[sl]&&m[sl]!=='wool'?`<span class="opt" style="font-size:11px" onclick="unequip('${sl}')">remove</span>`:''}</div>`;
 const gear=`<div class="grid2" style="grid-template-columns:400px 1fr"><div class="box"><div style="margin-bottom:8px">${G.party.map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="EQM='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div>
  <div style="display:flex;gap:12px"><canvas id="eqpv" width="160" height="230" style="width:110px;height:158px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <div><b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}</div><p class="small" style="margin-top:6px">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}${d.sp?` &nbsp; ${IC('sp',13)} ${d.sp}`:''}<br>${IC('spd',13)} Turn speed ${d.spd}${d.dmgB?` · +${d.dmgB} dmg`:''}</p>
  ${m.merc?'<p class="small" style="color:#e8a49a">Mercenaries bring their own gear. It can\'t be changed.</p>':''}</div></div>
  <div class="inv" style="grid-template-columns:repeat(4,84px)">${['weapon','body','acc','art'].map(slotT).join('')}</div></div>
  <div class="box"><b>Bag</b> <span class="small">· ${G.items.length} items · hover to compare, click to equip on ${m.name.split(' ')[0]}</span>
  <div class="inv">${G.items.length?G.items.map((id,i)=>tileItem(id,i,m)).join(''):'<p class="small">Empty. Buy gear at the General Store or a black market.</p>'}</div></div></div>`;
 const mats=Object.entries(G.mats).filter(([k,n])=>n>0);
 const matv=`<div class="box"><b>Materials</b> <span class="small">· hover for where they come from</span><div class="inv">${mats.length?mats.map(([k,n])=>tileMat(k,n)).join(''):'<p class="small">None yet. Monsters drop ingredients.</p>'}</div></div>`;
 return `<h2>Inventory</h2><div style="margin:10px 0">${T('gear','Gear')}${T('mats','Materials')}</div>${INV==='gear'?gear:matv}`;
}
function equip(i){const m=G.party.find(x=>x.id===EQM);if(m.merc){toast('Mercenaries use their own gear.');return;}const id=G.items[i];const sl=ITEMS[id].slot;G.items.splice(i,1);if(m[sl]&&m[sl]!=='wool')G.items.push(m[sl]);m[sl]=id;save();page();}
function unequip(sl){const m=G.party.find(x=>x.id===EQM);if(m.merc)return;if(m[sl]&&m[sl]!=='wool')G.items.push(m[sl]);m[sl]=sl==='body'?'wool':null;save();page();}
