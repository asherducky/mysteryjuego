// ======================= SHOPS =======================
const backT=`<button onclick="page('town')" style="margin-left:10px">Back to town</button>`;
function buyTile(id,p){const isItem=!!ITEMS[id];const price=`<span class="p">Buy ${cashT(p)}</span>`;
 const t=isItem?tileItem(id,null,null,price):tileMat(id,G.mats[id]||null,price);
 return t.replace('<div class="tile',`<div onclick="${isItem?`buyItem('${id}',${p})`:`buyMat('${id}',${p})`}" class="tile${!can(p)?' dis':''}`);}
function pShop(){AFTER.push(()=>drawRoom('vscene','shop'));return `<h2>${bldName('shop')}</h2><p class="small">${cash(G.money)} · click an item to look at it ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">Shopkeeper:</span> "Good evening. Canes, coats, a revolver if you've the papers."</div>
 <div class="box" style="margin-top:10px"><div class="inv">${Object.entries(SHOP).map(([id,p])=>buyTile(id,p)).join('')}</div></div>`;}
function buyItem(id,p){if(!can(p))return;G.money-=p;G.items.push(id);save();toast(`Bought ${ITEMS[id].n}. It's in your Inventory.`);page();}
function buyMat(k,p){if(!can(p))return;G.money-=p;addMat(k);save();toast(`Bought ${MATS[k].n}.`);page();}
function pApoth(){AFTER.push(()=>drawRoom('vscene','apoth'));return `<h2>${bldName('apoth')}</h2><p class="small">Every potion needs Purified Water. The rest comes from monsters, gatherings and black markets. ${cash(G.money)} ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">Apothecary:</span> "Purified, twice. Whatever you're mixing, I don't want to know."</div>
 <div class="box" style="margin-top:10px"><div class="inv">${buyTile('water',MATS.water.price)}</div></div>`;}
// ---- venues ----
let VEN=null;
function hashS(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h;}
function seeded(seed){let s=seed>>>0;return ()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
const rotation=()=>Math.floor(Date.now()/ROT);
function venueStock(k){const v=VENUES[k],r=seeded(hashS(k)+rotation()*977),keys=Object.keys(v.pool).map(x=>[x,r()]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);return keys.slice(0,6);}
function allyOffers(k){const v=VENUES[k];if(!v.allies)return [];const r=seeded(hashS(k+'a')+rotation()*131);const out=[];
 const want=Object.keys(MATS).filter(x=>!MATS[x].char&&!MATS[x].price&&!VENUES[k].pool[x]);
 const tiers=v.allyTiers||[9];for(let i=0;i<(v.allyN||2);i++){const sq=tiers[i%tiers.length];const p=sq?v.allies[Math.floor(r()*v.allies.length)]:null;const nm=NAMES[Math.floor(r()*NAMES.length)];const mat=want[Math.floor(r()*want.length)];
  out.push({id:`${k}:${rotation()}:${i}`,p,sq,name:nm,price:Math.round((40+Math.floor(r()*5)*10)*(sq===0?.4:sq===8?2.6:1)),mat,dig:20+Math.floor(r()*40),look:{coat:COATS2[Math.floor(r()*COATS2.length)],trim:TRIMS2[Math.floor(r()*TRIMS2.length)],hat:HATS2[Math.floor(r()*HATS2.length)],hair:HAIRS[Math.floor(r()*HAIRS.length)],skin:SKINS[Math.floor(r()*SKINS.length)],long:r()<.5?1:0}});}
 return out;}
function pVenue(){const v=VENUES[VEN],gather=v.kind==='gather',stock=venueStock(VEN),next=(rotation()+1)*ROT;
 const say=v.say[rotation()%v.say.length];AFTER.push(()=>drawRoom('vscene',gather?'gather':'market'));
 const forms=[...formStock(VEN),...(typeof venueRare==='function'?venueRare(VEN):[])].map(([f,p])=>formulaRow(f,p)).join('');
 const sell=gather?Object.entries(G.mats).filter(([k,n])=>n>0&&MATS[k].char).map(([k,n])=>`<div class="item"><span>${matIcon(k,20)} ${MATS[k].n} ×${n}</span><button onclick="sellChar('${k}')">Sell ${cash(MATS[k].sell,12)}</button></div>`).join(''):'';
 const allies=gather?allyOffers(VEN).map(o=>{const done=G.deals[o.id];const P=o.p&&PATHS[o.p];const ok=can(o.price)&&hasMat(o.mat)&&G.party.length<ROSTER;
  return `<div class="item"><span><span style="color:#e8e2d4">${o.name}</span>, ${P?`a Sequence ${o.sq} ${P.seq[9-o.sq]}`:'a mundane fighter'}<br><span class="small">"I'll join you for ${cash(o.price,12)} and one ${MATS[o.mat].n}."${P?` · ${o.dig}% digested`:''} · you have ${G.mats[o.mat]||0}</span></span>${done?'<span class="small">agreed</span>':`<button ${ok?'':'disabled'} onclick="makeDeal('${o.id}')">Agree</button>`}</div>`;}).join(''):'';
 return `<h2>${v.n}</h2><p class="small">${cash(G.money)} · New stock and requests in <span data-until="${next}">…</span> ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">${v.host}:</span> ${say}</div>
 <div class="grid2" style="margin-top:12px;grid-template-columns:${gather?'1fr 1fr':'1fr'}">
  <div class="box"><b>For sale</b> <span class="small">· click an item to look at it</span><div class="inv">${stock.map(id=>buyTile(id,v.pool[id])).join('')}</div>${forms?`<h3>Formulas</h3>${forms}`:''}</div>
  ${gather?`<div class="box"><b>Requests</b><p class="small">Beyonders looking for a partner. Make the deal and they join your party for good.</p>${allies}${G.party.length>=ROSTER?'<p class="small" style="color:#e8a49a">Your roster is full.</p>':''}
   <h3>Sell characteristics</h3><p class="small">Only gatherings buy Beyonder Characteristics.</p>${sell||'<p class="small">You have none.</p>'}</div>`:''}</div>`;}
function formulaRow(f,p){const path=f.replace(/\d/g,''),s=+f.slice(-1);const nm=PATHS[path].seq[seqIdx(s)];
 return `<div class="item"><span>${nm} formula <span class="small">· ${PATHS[path].n} Seq ${s}</span></span>${G.formulas[f]?'<span class="small">known</span>':`<button ${!can(p)?'disabled':''} onclick="buyFormula('${f}',${p})">${cash(p,12)}</button>`}</div>`;}
function buyFormula(f,c){if(!can(c))return;G.money-=c;G.formulas[f]=1;save();const path=f.replace(/\d/g,'');toast(`You learned the ${PATHS[path].seq[seqIdx(+f.slice(-1))]} formula.`);page();}
function sellChar(k){if(!hasMat(k))return;G.mats[k]--;G.money+=MATS[k].sell;save();page();}
function makeDeal(id){const o=allyOffers(VEN).find(x=>x.id===id);if(!o||G.party.length>=ROSTER||!can(o.price)||!hasMat(o.mat))return;
 G.money-=o.price;G.mats[o.mat]--;G.deals[id]=1;G.merc++;
 const m={id:'a'+G.merc,name:o.name,ally:1,look:o.look,weapon:rand(['cane','knife','revolver']),body:'wool',acc:null,art:null,path:o.p,seq:o.p?(o.sq||9):0,dig:o.p?o.dig:0,slots:[],trait:rollTrait(),st:{phy:3,end:3,mnd:3,spi:0,spd:3}};
 const c=capsOf(m);for(const k in STATS)m.st[k]=Math.max(0,c[k]-1-Math.random());autoSlot(m);
 G.party.push(m);save();toast(`${o.name}${o.p?' the '+PATHS[o.p].seq[9-m.seq]:''} joins your party.`);page();}
// ---- room scenes (shop interiors) ----
function drawRoom(id,kind){const c=$(id);if(!c)return;onCanvas(c,x=>{const w=c.width,h=c.height;
 const bg={gather:['#0e0a12','#1e1622'],market:['#16141a','#0c0a0e'],shop:['#2a2420','#1a1612'],apoth:['#1a2420','#0e1410'],train:['#22201e','#141210'],bar:['#2a1a12','#140c08']}[kind];
 const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,bg[0]);g.addColorStop(1,bg[1]);x.fillStyle=g;x.fillRect(0,0,w,h);
 if(kind==='gather'){
  for(let i=0;i<6;i++){x.fillStyle='rgba(255,170,80,.08)';x.beginPath();x.arc(140+i*170,150,90,0,7);x.fill();}
  const cols=[['#2a2a3a','#9a9ab8'],['#3a1a2a','#c07090'],['#1a2a2a','#70a0a0'],['#2a2418','#c9a24a'],['#202020','#888888'],['#2a1a3a','#a080c0']];
  cols.forEach(([co,tr],i)=>{const u={x:170+i*160,y:200,coat:co,trim:tr,pants:'#111111',hat:i%2?'hood':'top',hair:'#000000',skin:'#d8d0c0',eye:'#000000',acc:tr,long:1,robe:i%2,flip:i>=3?1:0};person(u,false);x.fillStyle='#e8e2d4';x.fillRect(u.x-12,u.y-128,24,7);});
  x.fillStyle='#2a1a14';x.fillRect(100,150,w-200,16);x.fillStyle='#1a100c';x.fillRect(120,166,w-240,34);
  for(let i=0;i<5;i++){const cx=240+i*170;x.fillStyle='#e8dcc0';x.fillRect(cx,128,6,22);x.fillStyle='#ffb040';x.fillRect(cx,121,6,7);}
  return;}
 // shelves
 const shelf={market:['#5a3a2a','#3a4a5a','#6a5a3a','#4a2a4a'],shop:['#6a4a2a','#4a4a5a','#7a6a4a','#5a3a2a'],apoth:['#2a6a4a','#4a8a6a','#6ab0e0','#3a5a3a'],train:['#5a4a3a','#3a3a3a','#6a5a4a','#4a4a4a'],bar:['#6a2a1a','#3a5a2a','#8a6a2a','#4a2a1a']}[kind];
 for(let i=0;i<4;i++){x.fillStyle='rgba(0,0,0,.3)';x.fillRect(80+i*260,30,200,8);x.fillRect(80+i*260,80,200,8);for(let j=0;j<7;j++){x.fillStyle=shelf[(i+j)%4];const tall=kind==='apoth'||kind==='bar';x.fillRect(88+i*260+j*27,(j%2)?(tall?58:62):(tall?8:12),tall?12:18,tall?22:18);}}
 if(kind==='train'){x.fillStyle='#5a3a2a';x.fillRect(150,40,30,110);x.fillRect(140,30,50,12);x.fillStyle='#3a2a1a';x.fillRect(900,60,12,90);x.fillRect(860,60,90,8);}
 x.fillStyle='rgba(255,200,100,.12)';x.beginPath();x.arc(w/2+60,90,140,0,7);x.fill();x.fillStyle='#0a0a0e';x.fillRect(w/2+58,30,4,40);x.fillStyle='#ffd27a';x.fillRect(w/2+52,70,16,18);
 const looks={market:{coat:'#2a2420',trim:'#8a7a5a',hat:'hood'},shop:{coat:'#4a3a2a',trim:'#e8e2d4',hat:'none'},apoth:{coat:'#e8e2d4',trim:'#4a8a6a',hat:'none'},train:{coat:'#5a2a22',trim:'#e8e2d4',hat:'cap'},bar:{coat:'#3a2a1a',trim:'#c9a24a',hat:'none'}}[kind];
 const host={x:w/2-80,y:200,pants:'#111111',hair:'#555555',skin:'#c8a888',eye:'#1a1418',acc:looks.trim,long:kind!=='train',...looks};if(kind==='market'&&VEN==='market_sea')host.hat='wide';person(host,false);
 if(kind!=='train'){x.fillStyle='#3a2a1e';x.fillRect(w/2-300,150,600,50);x.fillStyle='#4a3626';x.fillRect(w/2-300,146,600,6);
  for(let i=0;i<8;i++){x.fillStyle=shelf[i%4];x.fillRect(w/2-260+i*68,132,14,14);}}
});}
