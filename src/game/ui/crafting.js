// ======================= CRAFTING: potions, supplies and armour in one place =======================
// ---- supplies you can only make yourself ----
Object.assign(MATS,{
 tonic:{n:'Spirit Tonic',price:9,cons:1,craft:1,ic:['tonic','#60a0ff'],d:'Battle item: +40% Spirit'},
 draught:{n:'Clearing Draught',price:9,cons:1,craft:1,ic:['draught','#80d0a0'],d:'Battle item: ends bad statuses on you, +15% HP'},
 fireoil:{n:'Fire Oil',price:12,cons:1,craft:1,ic:['fireoil','#ff7030'],d:'Battle item: burns every foe'},
 silverdust:{n:'Silver Dust',price:12,cons:1,craft:1,ic:['silverdust','#d8dce8'],d:'Battle item: a foe is Revealed and Exposed for 2 rounds'}});
CONS.push('tonic','draught','fireoil','silverdust');
Object.assign(SKILLS,{
 use_tonic:{n:'Spirit Tonic',sp:0,tg:'self',tag:'Item · Spirit',d:'+40% Spirit',custom:'item',it:'tonic'},
 use_draught:{n:'Clearing Draught',sp:0,tg:'self',tag:'Item · Cleanse',d:'Ends Bleeding, Blind, Unlucky, Weak and Exposed on you. +15% HP',custom:'item',it:'draught'},
 use_fireoil:{n:'Fire Oil',sp:0,tg:'foes',tag:'Item · Fire · All',d:'Light Spirit damage to every foe',custom:'item',it:'fireoil'},
 use_silverdust:{n:'Silver Dust',sp:0,tg:'foe',tag:'Item · Reveal',d:'Revealed and Exposed for 2 rounds',custom:'item',it:'silverdust'}});
const CRNEW={tonic:1,draught:1,fireoil:1,silverdust:1};
const _customCr=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(a.custom!=='item'||!CRNEW[a.it])return _customCr(a,k,tg,src,dst,tgs);
 const p=B.P[k],it=a.it,bs=bodyOf(src);if(!(G.mats[it]>0)){num(k,'None left','#9a96a4');return 'done';}G.mats[it]--;save();
 if(it==='tonic'){const g=Math.max(3,Math.round(p.msp*.4));p.sp=Math.min(p.msp,p.sp+g);num(k,'+'+g+' Spirit',EL.spirit);fx2({k:'halo',x:bs.x,y:bs.y,col:'#80b8ff',life:34});}
 else if(it==='draught'){const bad=['bleed','blind','unlucky','weak','exposed'].filter(s=>p.fx[s]);bad.forEach(s=>delete p.fx[s]);const g=Math.max(2,Math.round(p.max*.15));p.hp=Math.min(p.max,p.hp+g);num(k,'+'+g,EL.heal,bad.length?'cleared '+bad.length:'');fx2({k:'halo',x:bs.x,y:bs.y,col:'#80e0a0',life:34});}
 else if(it==='silverdust'){const E=B.E[tg];for(let i=0;i<14;i++)fx2({k:'ember',x:bodyOf(dst).x+(Math.random()-.5)*60,y:bodyOf(dst).y-30,vx:(Math.random()-.5)*2,vy:1+Math.random(),life:34,col:i%2?'#ffffff':'#a8b0c8'});await wait(350);E.fx.revealed=Math.max(E.fx.revealed||0,2);E.fx.exposed=Math.max(E.fx.exposed||0,2);num(tg,'Exposed',STATUS.exposed.c);}
 else{for(const e of aliveE()){const b=bodyOf(U[e]);fx2({k:'fire',x0:bs.x,y0:bs.y-20,x1:b.x,y1:b.y,life:26});}await wait(430);for(const e of aliveE()){const c=calc(8,'spirit','',e,k);applyHit(e,{h:c.v,el:'spirit',sub:'fire'});impactFire(bodyOf(U[e]).x,bodyOf(U[e]).y);}}
 await wait(600);return 'done';};
// ---- recipes: need = materials, cash = soli for the plain things (linen, buckles, a tailor who asks nothing) ----
const CARRY=5;
const SUPPLY={bandage:{n:2,need:{water:1},cash:1},salts:{n:2,need:{water:1,ash:1}},candle:{n:1,need:{ash:1,fang:1}},holywater:{n:2,need:{water:2,ash:1}},flash:{n:2,need:{ash:1,scale:1}},charmpaper:{n:1,need:{ink:1,soil:1}},
 tonic:{n:2,need:{water:1,soil:1}},draught:{n:2,need:{water:1,scale:1}},fireoil:{n:2,need:{ink:1,ash:1}},silverdust:{n:2,need:{fang:1,sapphire:1}}};
const FORGE={jerkin:{need:{fang:2},cash:6},robe:{need:{ash:2,water:1},cash:10},vest:{need:{scale:3},cash:20},stormcoat:{need:{scale:2,ink:1},cash:35},nightcoat:{need:{soil:2,ash:2},cash:35},
 divesuit:{need:{scale:4,alveoli:1},cash:60},harness:{need:{warbird:1,fang:3},cash:400},
 mirrorcoat:{need:{hedgehog:2,star:1},cash:1200},bramblecoat:{need:{treantroot:2,chestnut:2},cash:1200},spiritsilk:{need:{insectadult:2,soil:3},cash:1200},
 gargoylehide:{need:{ironspine:2,turtleshell:2},cash:4000},shroud:{need:{tombdust:3,tombshadow:1},cash:4000},hrolfmail:{need:{snowblood:3,snowbrain:1},cash:4000},
 titanplate:{need:{stonecore:2,gargcore:1},cash:9000},vigilcoat:{need:{wraithdust:3,gargeyes:1},cash:9000},starrobe:{need:{starpus:3,starbrain:1},cash:9000}};
const hasNeed=r=>Object.entries(r.need).every(([k,n])=>hasMat(k,n))&&can(r.cash||0);
function payNeed(r){for(const [k,n] of Object.entries(r.need))G.mats[k]-=n;G.money-=r.cash||0;}
function craftSupply(k){const r=SUPPLY[k],have=G.mats[k]||0;if(!r||!hasNeed(r)||have>=CARRY)return;payNeed(r);const n=Math.min(r.n,CARRY-have);addMat(k,n);save();toast(`Made ${MATS[k].n} ×${n}.`);page();}
function craftArmour(id){const r=FORGE[id];if(!r||!hasNeed(r)||!armourOK(id))return;payNeed(r);G.items.push(id);G.ki[id]=1;save();toast(`Made the <b>${ITEMS[id].n}</b>. It's in your Inventory.`);page();}
// ---- every recipe as one kind of row ----
const potPath=f=>f.replace(/\d/g,''),potSeq=f=>+f.slice(-1),potIcon=(f,sz=18)=>IMG('potion_'+potPath(f)+potSeq(f),palOf(PATHS[potPath(f)].eye),sz);
function crRows(cat){
 if(cat==='potions'){const all=new Set(),mine={};for(const m of G.party.filter(x=>!x.merc)){const s=nextSeqOf(m);if(s===null)continue;for(const p of m.path?[m.path]:PK.filter(k=>G.kp&&G.kp[k])){const f=p+s;if(RECIPE[f]){all.add(f);(mine[f]=mine[f]||[]).push(m);}}}
  for(const f in G.formulas||{})if(G.formulas[f]&&RECIPE[f])all.add(f);
  return [...all].map(f=>{const r=RECIPE[f],ch='c_'+f,known=!!G.formulas[f],useCh=!Object.keys(r.main).every(x=>hasMat(x))&&hasMat(ch),need=[...(useCh?[[ch,1]]:Object.keys(r.main).map(x=>[x,1])),['water',1],[r.extra,1]],miss=need.filter(([x,n])=>!hasMat(x,n)).length;
   return {id:f,cat,n:potName(f),sub:`${PATHS[potPath(f)].n} · Sequence ${potSeq(f)}`,seq:potSeq(f),icon:z=>potIcon(f,z),need,miss,known,ready:known&&!miss,who:mine[f]||[],have:(G.pots||[]).filter(p=>p.f===f).length};});}
 const supply=cat==='supplies';return Object.entries(supply?SUPPLY:FORGE).filter(([k])=>supply?MATS[k]:ITEMS[k]).map(([k,r])=>{const need=Object.entries(r.need),lack=need.filter(([x,n])=>!hasMat(x,n)).length+(can(r.cash||0)?0:1),full=supply&&(G.mats[k]||0)>=CARRY,seq=supply?10:ITEMS[k].sq,locked=!supply&&!armourOK(k);
  return {id:k,cat,n:supply?MATS[k].n+(r.n>1?` ×${r.n}`:''):ITEMS[k].n,sub:supply?MATS[k].d.replace('Battle item: ',''):itemDesc(k).replace(/ · Made for Sequence \d/,''),seq,icon:z=>supply?matIcon(k,z):itemIcon(k,z),need,cash:r.cash||0,miss:lack,known:!locked,locked,full,ready:!lack&&!locked&&!full,who:[],have:supply?G.mats[k]||0:G.items.filter(x=>x===k).length};});}
let CR={cat:null,sel:{},by:{}};
const CRSORT={ready:['Ready first',(a,b)=>(b.ready-a.ready)||(b.known-a.known)||(!!b.who.length-!!a.who.length)||a.miss-b.miss||b.seq-a.seq],sequence:['Sequence',(a,b)=>b.seq-a.seq||a.n.localeCompare(b.n)],path:['Pathway',(a,b)=>PATHS[potPath(a.id)].n.localeCompare(PATHS[potPath(b.id)].n)||b.seq-a.seq],
 rarity:['Rarity',(a,b)=>(ITEMS[b.id].r||0)-(ITEMS[a.id].r||0)||a.n.localeCompare(b.n)],type:['Type',(a,b)=>String(ITEMS[a.id].kind).localeCompare(String(ITEMS[b.id].kind))||a.n.localeCompare(b.n)],have:['Carrying',(a,b)=>b.have-a.have||a.n.localeCompare(b.n)],name:['Name',(a,b)=>a.n.localeCompare(b.n)]};
const CRSHOW={all:['All',()=>true],ready:['Ready',r=>r.ready],party:['For my party',r=>r.who.length>0],known:['Known formulas',r=>r.known],wear:['We can wear',r=>!r.locked],fresh:['Not owned',r=>!r.have]};
// what each tab can be sorted and filtered by; the first of each is where it starts
const CROPT={potions:[['ready','sequence','path','name'],['all','ready','party','known']],supplies:[['ready','have','name'],['all','ready']],weapons:[['ready','type','rarity','name'],['all','ready','fresh']],armour:[['ready','sequence','rarity','name'],['all','ready','wear','fresh']],trinkets:[['ready','rarity','name'],['all','ready','fresh']],infuse:[['ready','sequence','name'],['all','ready']],rites:[['ready','name'],['all','ready']]};
const crBy=(c=CR.cat)=>CR.by[c]||(CR.by[c]={sort:CROPT[c][0][0],show:CROPT[c][1][0],rev:0});
const crSort=k=>{const o=crBy();if(o.sort===k)o.rev=o.rev?0:1;else{o.sort=k;o.rev=0;}page();},crShow=k=>{crBy().show=k;page();};
const crSet=(k,v)=>{CR[k]=v;page();},crPick=id=>{CR.sel[CR.cat]=id;page();};
{const s=document.createElement('style');s.textContent=`.crrow{display:grid;grid-template-columns:44px minmax(150px,1fr) auto 104px;gap:12px;align-items:center;padding:8px 10px;border:1px solid #2a2730;background:#15131a;margin-bottom:5px;cursor:pointer}
.crrow:hover{border-color:#5a5260}.crrow.on{border-color:#c9a24a;background:#1d1920}.crrow .nm{color:#e8e2d4;font-size:15px}.crrow.no .nm,.crrow.no .cri{opacity:.55}.crn{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.crn span{display:inline-flex;align-items:center;gap:3px;font-size:12px;border:1px solid #2c4a34;color:#8ff0a0;padding:2px 5px;background:#101610}.crn span.x{border-color:#4a2c2c;color:#e8a49a;background:#181010}
.crst{text-align:right;font-size:13px}.crline{display:grid;grid-template-columns:34px 1fr auto;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid #26232c}
.crwrap{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:14px;align-items:start}@media(max-width:900px){.crwrap{grid-template-columns:1fr}.crrow{grid-template-columns:44px 1fr 90px}.crrow .crn{display:none}}`;document.head.appendChild(s);}
const crState=r=>r.ready?['Ready','#8ff0a0']:r.locked?[`Sequence ${r.seq}`,'#8d8697']:r.full?[`Carrying ${CARRY}`,'#8d8697']:!r.known?['No formula','#e8a49a']:[`${r.miss} missing`,'#e8a49a'];
function crDetail(r){if(!r)return '<div class="v33d"><p class="small">Pick a recipe to see it.</p></div>';
 const line=([k,n])=>{const ok=hasMat(k,n);return `<div class="crline">${matIcon(k,32)}<div><div style="color:${ok?'#e8e2d4':'#e8a49a'}">${MATS[k].n}</div>${ok?'':`<div class="small" style="font-size:12px">${matWhere(k)}</div>`}</div><b style="color:${ok?'#8ff0a0':'#e8a49a'}">${G.mats[k]||0}/${n}</b></div>`;};
 let top='',mid='',btn='';
 if(r.cat==='potions'){const f=r.id,p=PATHS[potPath(f)],i=seqIdx(r.seq),ch='c_'+f,w=r.who[0];
  top=`<div style="margin-top:3px">${roleTag(potPath(f))}</div><p class="small" style="margin:6px 0">${p.d[i]||''}</p><p class="small">Peak: ${Object.entries(p.caps[i]).map(([s,v])=>`${IC(s,12)}${v}`).join(' ')}</p>${r.who.length?`<p class="small" style="color:#e0c870">Next step for ${r.who.map(m=>m.name.split(' ')[0]).join(', ')}</p>`:''}`;
  mid=r.known?(r.need[0][0]!==ch?`<div class="small" style="margin-top:6px">One <span style="color:#e8e2d4">${MATS[ch].n}</span> can replace the main ingredients.</div>`:'<div class="small" style="margin-top:6px">Uses your Characteristic in place of the main ingredients.</div>')+(w?ritHTML(f,w):''):'<p class="small" style="color:#e8a49a;margin-top:8px">You don\'t have this formula. Contacts and gatherings sell some; bosses, rogue Beyonders and bounties carry others.</p>';
  btn=r.known?`<button class="${r.ready?'gold':''}" ${r.ready?'':'disabled'} onclick="brewPot('${f}')">Brew</button> <button class="${G.track===f?'gold':''}" onclick="trackF('${f}')">${G.track===f?'Tracked':'Track'}</button>`:'';
  const own=(G.pots||[]).findIndex(x=>x.f===f);if(own>=0)btn+=r.who.map(m=>` <button class="gold" onclick="EQM='${m.id}';INV='gear';page('equip')">Give to ${m.name.split(' ')[0]}</button>`).join('');}
 else if(r.cat==='supplies'){top=`<p class="small" style="margin:6px 0">${MATS[r.id].d}</p><p class="small">Carrying ${G.mats[r.id]||0}/${CARRY}</p>`;btn=`<button class="${r.ready?'gold':''}" ${r.ready?'':'disabled'} onclick="craftSupply('${r.id}')">Make ×${Math.max(1,Math.min(SUPPLY[r.id].n,CARRY-(G.mats[r.id]||0)))}</button>`;}
 else{top=`<div style="margin:6px 0">${itemTip(r.id)}</div>`;btn=`<button class="${r.ready?'gold':''}" ${r.ready?'':'disabled'} onclick="craftArmour('${r.id}')">Make</button>${r.locked?`<p class="small" style="color:#e8a49a;margin-top:6px">Someone in your party must be Sequence ${r.seq} to work with this.</p>`:''}`;}
 return `<div class="v33d"><div style="text-align:center;margin-bottom:6px">${r.icon(64)}</div>${r.cat==='armour'?'':`<h3>${r.n}</h3><div class="small">${r.cat==='potions'?r.sub:'Battle item'}</div>`}${top}
 ${r.known||r.locked?`<div style="margin-top:8px">${r.need.map(line).join('')}${r.cash?`<div class="crline">${IC('soli',32)}<div>Coin</div><b style="color:${can(r.cash)?'#8ff0a0':'#e8a49a'}">${cash(r.cash,12)}</b></div>`:''}</div>`:''}${mid}<div style="margin-top:12px">${btn}</div></div>`;}
function pCraft(){const pots=knowsPot();if(!CR.cat||(CR.cat==='potions'&&!pots))CR.cat=pots?'potions':'supplies';
 const cats=[...(pots?[['potions','Potions']]:[]),['supplies','Supplies and charms'],['weapons','Weapons'],['armour','Armour'],['trinkets','Trinkets'],['infuse','Infusing'],['rites','Ritual magic']],rows=crRows(CR.cat);
 const O=crBy(),[SO,SH]=CROPT[CR.cat],cmp=CRSORT[O.sort][1];
 const L=rows.filter(CRSHOW[O.show][1]).sort((a,b)=>O.rev?cmp(b,a):cmp(a,b)),sel=L.find(r=>r.id===CR.sel[CR.cat])||L[0];
 const need=r=>`<div class="crn">${r.known||r.locked?r.need.map(([k,n])=>`<span class="${hasMat(k,n)?'':'x'}" data-tip="${esc(MATS[k].n)}">${matIcon(k,16)}${G.mats[k]||0}/${n}</span>`).join('')+(r.cash?`<span class="${can(r.cash)?'':'x'}">${cash(r.cash,12)}</span>`:''):''}</div>`;
 return `<h2>Crafting</h2><p class="small">${cash(G.money)} · Potions are drunk from a person's Inventory, or from Items in a fight.</p>
 <div class="v33bar" style="margin-top:10px">${cats.map(([k,n])=>{const c=crRows(k).filter(r=>r.ready).length;return `<span class="opt ${CR.cat===k?'on':''}" style="font-size:15px" onclick="crSet('cat','${k}')">${n}${c?` <span style="color:#8ff0a0">${c} ready</span>`:''}</span>`;}).join('')}</div>
 <div class="v33bar"><span class="small">Sort</span>${SO.map(k=>`<span class="opt ${O.sort===k?'on':''}" title="${O.sort===k?'Click again to reverse':''}" onclick="crSort('${k}')">${CRSORT[k][0]}${O.sort===k?O.rev?' ▲':' ▼':''}</span>`).join('')}<span class="small" style="margin-left:10px">Show</span>${SH.map(k=>`<span class="opt ${O.show===k?'on':''}" onclick="crShow('${k}')">${CRSHOW[k][0]}</span>`).join('')}</div>
 <div class="crwrap"><div>${L.map(r=>{const [t,c]=crState(r);return `<div class="crrow ${sel===r?'on':''} ${r.known?'':'no'}" onclick="crPick('${r.id}')"><div class="cri">${r.icon(32)}</div><div><div class="nm">${r.n}</div><div class="small">${r.sub}${r.who.length?` · <span style="color:#e0c870">${r.who.map(m=>m.name.split(' ')[0]).join(', ')}</span>`:''}</div></div>${need(r)}<div class="crst" style="color:${c}">${t}${r.have?`<div class="small">have ${r.have}</div>`:''}</div></div>`;}).join('')||'<p class="small">Nothing here with these filters.</p>'}</div>${crDetail(sel)}</div>`;}
pPotion=pCraft;
// ---- potions live in people's inventories ----
const drinkTxt=(m,f)=>{const R=ritOf(f),ok=ritOK(f,m);return R.length&&!ok?'Drink without the ritual':'Drink';};
function potsOf(m){if(m.merc)return '';const L=(G.pots||[]).map((p,i)=>[p.f,i]).filter(([f],j,a)=>potFor(f,m)&&a.findIndex(x=>x[0]===f)===j);if(!L.length)return '';const ch=drinkCh(m);
 return `<div style="border:1px solid #c9a24a55;padding:10px;margin-bottom:12px"><b>Potions for ${m.name.split(' ')[0]}</b>${L.map(([f,i])=>{const R=ritOf(f),ok=ritOK(f,m);return `<div style="display:grid;grid-template-columns:52px 1fr auto;gap:10px;align-items:center;margin-top:8px">${potIcon(f,48)}<div><b style="color:#c9a24a">${potName(f)}</b><div class="small">${PATHS[potPath(f)].n} · Sequence ${potSeq(f)}</div>
  <div class="small" style="color:${ch>=100?'#8ff0a0':'#e8a49a'}">${m.path?ch>=100?'Fully digested: it cannot fail':`${ch}% to succeed at ${Math.floor(m.dig)}% digestion. Failing wastes it and half your digestion`:'The first potion always works. The pathway is for life'}</div>${ritHTML(f,m)}${R.length&&!ok?'<div class="small" style="color:#e8707a">Without the ritual it will most likely try to take them over.</div>':''}</div>
  <button class="${ch>=100&&(!R.length||ok)?'gold':''}" onclick="drinkPot(${i},'${m.id}')">${drinkTxt(m,f)}</button></div>`;}).join('')}</div>`;}
const _pEquipCr=pEquip;pEquip=function(){let h=_pEquipCr();if(INV==='gear'){const m=G.party.find(x=>x.id===EQM)||me();h=h.replace(/<div class="box">(?=(<div[^>]*>)?<b>Bag<\/b>)/,()=>`<div class="box">${potsOf(m)}`);}
 return h.replace('brewed at the Potions page. They don\'t stack.','brewed on the Crafting page').replace('No potions. Brew one on the Potions page.','No potions. Brew one on the Crafting page.');};
