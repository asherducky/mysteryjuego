// ======================= shop cards: icon, name, what it does, and a price you can read. Weapon shops are one sorted list =======================
let SHOPCAP=null,SHS={by:'type',can:0};
const _buyTileCard=buyTile;buyTile=function(id,p,...a){if(SHOPCAP)SHOPCAP.push([id,p]);const t=_buyTileCard(id,p,...a),isI=!!ITEMS[id],it=isI?ITEMS[id]:MATS[id];
 const tip=(t.match(/data-tip="([^"]*)"/)||[])[1]||'',m=t.match(/shopPick\('[^']+',([0-9.]+)/),v=m?+m[1]:null,poor=v!=null&&G.money+(typeof bankFunds==='function'?bankFunds():0)<v-1e-9;
 const own=isI?G.items.filter(x=>x===id).length+G.party.filter(x=>['weapon','body','acc','art'].some(s=>x[s]===id)).length:G.mats[id]||0;
 const sub=isI?itemDesc(id).split(' · ').filter(s=>!/^Made for/.test(s)).slice(0,2).join(' · '):own?`You have ${own}`:'&nbsp;';
 return `<div class="tile shc r${isI?it.r||0:0} ${poor?'poor':''} ${m?'':'shut'}" ${m?`onclick="shopPick('${id}',${v},this)"`:''} data-tip="${tip}">${isI&&own?`<span class="own">Owned${own>1?' ×'+own:''}</span>`:''}${isI?itemIcon(id,48):matIcon(id,48)}<span class="n" ${isI?`style="color:${RAR[it.r||0].c}"`:''}>${it.n}</span><span class="s">${sub}</span><span class="pr">${m?cashT(v):`Sequence ${it.sq} only`}</span></div>`;};
const SHTYPE=[['blunt','Canes and clubs'],['blade','Blades'],['gun','Guns'],['focus','Mystical focuses'],['body','Coats and armour'],['','Everything else']];
const shType=id=>{const i=ITEMS[id];if(!i)return '';return i.slot==='weapon'?i.kind:i.slot==='body'?'body':'';};
const shPrice=([id,p])=>{const q=ITEMS[id]&&priceOf(id);return q!=null&&q?q:p;};
function stockBox(list){const seen={};list=list.filter(([k])=>!seen[k]&&(seen[k]=1));const fund=G.money+(typeof bankFunds==='function'?bankFunds():0);
 if(SHS.can)list=list.filter(x=>shPrice(x)<=fund&&(!ITEMS[x[0]]||armourOK(x[0])));
 const nm=k=>(ITEMS[k]||MATS[k]).n,rr=k=>(ITEMS[k]||{}).r||0,so={type:(a,b)=>shPrice(a)-shPrice(b),price:(a,b)=>shPrice(a)-shPrice(b),rarity:(a,b)=>rr(b[0])-rr(a[0])||shPrice(a)-shPrice(b),name:(a,b)=>nm(a[0]).localeCompare(nm(b[0]))}[SHS.by];list.sort(so);
 const grid=L=>`<div class="inv">${L.map(([k,p])=>buyTile(k,p)).join('')}</div>`,known=new Set(SHTYPE.map(t=>t[0]));
 const body=!list.length?'<p class="small">Nothing you can pay for yet.</p>':SHS.by==='type'?SHTYPE.map(([t,n])=>{const L=list.filter(x=>{const y=shType(x[0]);return (known.has(y)?y:'')===t;});return L.length?`<div class="shsec">${n}</div>${grid(L)}`:'';}).join(''):`<div style="margin-top:12px">${grid(list)}</div>`;
 return `<div class="box" style="margin-top:10px"><div class="v33bar" style="margin:0"><span class="small">Sort</span>${[['type','Type'],['price','Price'],['rarity','Rarity'],['name','Name']].map(([k,n])=>`<span class="opt ${SHS.by===k?'on':''}" onclick="SHS.by='${k}';page()">${n}</span>`).join('')}<span class="opt ${SHS.can?'on':''}" style="margin-left:10px" onclick="SHS.can=SHS.can?0:1;page()">Only what I can buy</span></div>${body}</div>`;}
// the counter and the arms rack used to be two separate boxes; read what both sell and set it out once
const oneStock=f=>function(){SHOPCAP=[];let h,L;try{h=f();}finally{L=SHOPCAP;SHOPCAP=null;}const i=h.search(/<div class="box"[^>]*>(?:<b>[^<]*<\/b>)?<div class="inv">/);if(i<0||!L.length)return h;return h.slice(0,i)+stockBox(L);};
pShop=oneStock(pShop);pArms=oneStock(pArms);
{const s=document.createElement('style');s.textContent=`.tile.shc{width:138px;height:auto;min-height:150px;padding:14px 8px 0;justify-content:flex-start;gap:3px;background:linear-gradient(#212227,#121317);transition:border-color .15s}
.tile.shc .n{font-size:14px;margin-top:6px;line-height:1.2}.tile.shc .s{font-size:12px;line-height:1.3;color:var(--dim);text-align:center;margin-bottom:8px}
.tile.shc .pr{margin:auto -8px 0;align-self:stretch;padding:6px 4px;text-align:center;font-size:15px;color:#e6c672;background:#0d0e11;border-top:1px solid #3a3228;white-space:nowrap}.tile.shc.poor .pr{color:#d08a80}.tile.shc.poor>img,.tile.shc.poor>canvas{opacity:.6}
.tile.shc.shut{cursor:default;opacity:.55}.tile.shc.shut .pr{color:var(--dim);font-size:12.5px}.tile.shc .own{position:absolute;top:4px;left:6px;font-size:11px;color:#8ff0a0}
.shsec{font-size:17px;color:var(--ink);margin:16px 0 8px;padding-bottom:5px;border-bottom:1px solid #2f3034}.tile.shc.shsel{outline:2px solid var(--gold);outline-offset:1px}.inv:has(>.shc){display:flex;flex-wrap:wrap;gap:10px}`;document.head.appendChild(s);}
