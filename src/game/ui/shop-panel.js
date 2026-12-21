// ===== v26: shop select-then-buy panel =====
let SHOPSEL=null;
const _buyTile26=buyTile;buyTile=function(id,p,...a){const t=_buyTile26(id,p,...a);const fn=ITEMS[id]?'buyItem':'buyMat';
 const m=t.match(new RegExp(`${fn}\\('${id}',([0-9.]+)\\)`));const pp=m?m[1]:p;
 return t.replace(/onclick="[^"]*"/,`onclick="shopPick('${id}',${pp},this)"`);};
function shopPick(id,p,el){SHOPSEL={id,p};document.querySelectorAll('.tile.shsel').forEach(e=>e.classList.remove('shsel'));if(el)el.classList.add('shsel');shopDraw();}
function shopClose(){SHOPSEL=null;document.querySelectorAll('.tile.shsel').forEach(e=>e.classList.remove('shsel'));const d=document.getElementById('shopsel');if(d)d.remove();}
function shopDraw(){let d=document.getElementById('shopsel');if(!SHOPSEL){if(d)d.remove();return;}
 if(!d){d=document.createElement('div');d.id='shopsel';document.body.appendChild(d);}
 const {id,p}=SHOPSEL,isI=!!ITEMS[id],fund=G.money+(typeof bankPay==='function'&&bankPay()?G.bank.bal:0),ok=fund>=p-1e-9;
 const info=isI?itemTip(id):`<b>${MATS[id].n}</b><div class=small>${MATS[id].d||''}</div><div class=small>Carrying ${G.mats[id]||0}</div>`;
 d.innerHTML=`<div style="flex:1;min-width:0">${info}</div><div style="text-align:center;min-width:160px"><div style="font-size:28px;color:${ok?'#e0c870':'#e8707a'}">${cashT(p)}</div><div class=small>You have ${cashT(fund)}${fund>G.money?' (with bank)':''}</div>
 <div style="margin-top:8px"><button class="gold" style="font-size:15px;padding:6px 22px" ${ok?'':'disabled'} onclick="shopBuy()">${ok?'Buy':'Can\'t afford'}</button> <button onclick="shopClose()">Close</button></div></div>`;}
function shopBuy(){if(!SHOPSEL||G.money+(typeof bankPay==='function'&&bankPay()?G.bank.bal:0)<SHOPSEL.p-1e-9)return;const {id,p}=SHOPSEL;(ITEMS[id]?buyItem:buyMat)(id,p);}
const _page26=page;page=function(...a){const prev=PG26;const r=_page26(...a);PG26=a[0]||PG26;if(a[0]&&a[0]!==prev)shopClose();else if(SHOPSEL){const el=[...document.querySelectorAll('.tile')].find(e=>(e.getAttribute('onclick')||'').includes(`shopPick('${SHOPSEL.id}'`));if(el){el.classList.add('shsel');shopDraw();}else shopClose();}return r;};let PG26=null;
(function(){const s=document.createElement('style');s.textContent=`#shopsel{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:min(720px,92vw);z-index:60;display:flex;gap:18px;align-items:center;background:#14121a;border:1px solid #c9a24a;padding:14px 18px;box-shadow:0 8px 30px #000c;animation:shIn .18s ease-out}@keyframes shIn{from{opacity:0;transform:translate(-50%,10px)}}.tile.shsel{outline:2px solid #c9a24a;outline-offset:1px}`;document.head.appendChild(s);})();

