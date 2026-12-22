// ===== v34: wiki-scale Beyonder economy, formula listings, selling ingredients =====
// money is kept in soli: £1 = 20 soli
const PND=20;
const FPRICE={9:215,8:425,7:850,6:2500,5:5750};          // formulas, pounds
const IPRICE={9:175,8:340,7:600,6:2000,5:4000};          // main ingredients, pounds
const CPRICE={9:350,8:650,7:1350,6:4000,5:7500};         // characteristics, pounds
const APRICE={1:150,2:400,3:1100,4:3000};                // mystical items by rarity, pounds
const hvar=(k,sp=.12)=>1+((hashS(k)%1000)/1000-.5)*2*sp;  // stable ±spread per thing
// v20's multipliers are replaced by flat tables
for(const k in FMUL)FMUL[k]=1;for(const k in MMUL)MMUL[k]=1;
const isMyst=id=>{const it=ITEMS[id];return it&&(it.slot==='art'||(it.r||0)>=2);};
const charSeq=k=>{const m=/^c_[a-z]+(\d)$/.exec(k);return m?+m[1]:null;};
// Until someone in the party is a Beyonder, sellers ask far less for a first formula and its ingredients.
const firstCut=s=>G&&G.party&&s===9&&G.party.every(m=>m.merc||!m.path)?.18:1;
function priceOf(id){
 if(ITEMS[id]){if(isMyst(id))return Math.round(APRICE[Math.max(1,ITEMS[id].r||1)]*PND*hvar(id));return null;}
 const cs=charSeq(id);if(cs)return Math.round((CPRICE[cs]||CPRICE[5])*PND*hvar(id,.08));
 if(MATS[id]&&!MATS[id].cons&&MATSEQ[id]&&id!=='water')return Math.round((IPRICE[MATSEQ[id]]||IPRICE[5])*firstCut(MATSEQ[id])*PND*hvar(id));
 return null;}
for(const id in ITEMS)if(isMyst(id))ITEMS[id].price=priceOf(id);
for(const k in MATS){const cs=charSeq(k);if(cs)MATS[k].sell=Math.round(priceOf(k)*.8);}
const _buyTile34=buyTile;buyTile=function(id,p,...a){const q=priceOf(id);return _buyTile34(id,q!=null?q:p,...a);};
// formulas: the wiki table, a little different per seller
const _formulaRow34=formulaRow;formulaRow=function(f,p){const s=+f.slice(-1);return _formulaRow34(f,Math.round((FPRICE[s]||FPRICE[5])*firstCut(s)*PND*hvar(f+(VEN||CON||''),.07)));};
// a formula you effectively have (you or an ally drank it) counts as known
function syncFormulas(){if(!G||!G.party)return;G.formulas=G.formulas||{};for(const m of G.party)if(!m.merc&&m.path&&m.seq<10)for(let s=9;s>=m.seq;s--)if(RECIPE[m.path+s])G.formulas[m.path+s]=1;}

// ---------- income at the same scale ----------
const GOLDX={9:10,8:15,7:20,6:25,5:30,4:30};
for(const k in MOBS){const m=MOBS[k];if(m.seq<10&&!m._g34){m.gold=Math.round(m.gold*(GOLDX[m.seq]||10));m._g34=1;}}
for(const r of Object.values(RAIDS))if(r.rw&&r.rw.money)r.rw.money*=20;
for(const q of Object.values(QUESTS)){if(!q.rw||!q.rw.money)continue;const n=q.need||{};let by=false;
 if(n.mob&&MOBS[n.mob]&&MOBS[n.mob].seq<10)by=true;
 if(n.loc){for(const R of Object.values(REGIONS)){const l=R.locs.find(x=>x.id===n.loc);if(l&&(l.dz||10)<10)by=true;}}
 if(n.mat&&MATSEQ[n.mat])by=true;
 if(by)q.rw.money*=10;}
// Beyonder partners at gatherings cost pounds, not soli
const _allyOffers34=allyOffers;allyOffers=function(k){return _allyOffers34(k).map(o=>({...o,price:o.price*20}));};

// ---------- selling Beyonder ingredients: cheap if easy to find, better if rare ----------
function dropBest(k){let best=0;for(const m of Object.values(MOBS))for(const [d,c] of (m.drop||[]))if(d===k)best=Math.max(best,c);return best;}
function ingSell(k){const p=priceOf(k);if(!p)return 0;const b=dropBest(k);const div=b>=.5?10:b>=.25?7:b>0?4.5:3.5;return Math.max(1,Math.round(p/div));}
function sellIng(k){if(!(G.mats[k]>0))return;const v=ingSell(k);G.mats[k]--;G.money+=v;save();toast(`Sold ${MATS[k].n} for ${cashT(v)}.`);page();}
function ingSellBox(){const list=Object.entries(G.mats).filter(([k,n])=>n>0&&!MATS[k].char&&!MATS[k].cons&&MATSEQ[k]&&k!=='water').sort((a,b)=>ingSell(b[0])-ingSell(a[0]));
 return `<div class="box" style="margin-top:12px"><b>Sell ingredients</b><p class="small">Buyers pay far below market for what turns up every other fight. Rare ingredients fetch more.</p>
 ${list.map(([k,n])=>{const b=dropBest(k);return `<div class="item"><span>${matIcon(k,20)} ${MATS[k].n} ×${n} <span class="small">· ${b>=.5?'common':b>=.25?'uncommon':'rare'} · market ${cashT(priceOf(k))}</span></span><button onclick="sellIng('${k}')">Sell ${cash(ingSell(k),12)}</button></div>`;}).join('')||'<p class="small">You carry no Beyonder ingredients.</p>'}</div>`;}

// formulas can't be sold: it paid for everything else in the game
const _pVenue34=pVenue;pVenue=function(){syncFormulas();let h=_pVenue34();const v=VENUES[VEN];if(!v)return h;
 // drop v33's instant formula sale box
 const i=h.indexOf('<div class="box" style="margin-top:12px"><b>Sell formulas</b>');if(i>=0)h=h.slice(0,i);
 delete G.flist;
 return h+ingSellBox();};
const _page34=page;page=function(...a){syncFormulas();return _page34.apply(this,a);};

