// ======================= VIEW SWITCHING =======================
let MODE='title';
function setMode(m){MODE=m;$('app').style.display=m==='page'?'block':'none';$('battle').style.display=m==='page'?'none':'flex';$('title').style.display=m==='title'?'block':'none';
 $('bov').style.display=m==='battle'?'':'none';$('bbar').style.display=m==='battle'?'':'none';$('bresult').style.display='none';tipHide();fitStage();}
function fitStage(){const bar=MODE==='battle'?100:0;const lim=Math.min(innerWidth-24,(innerHeight-bar-24)*W/H);let w=Math.min(W,lim);
 // snap so one art pixel (PX canvas px) covers a whole number of screen pixels
 const d=devicePixelRatio||1,n=Math.round(PX*w*d/W),nf=Math.max(1,Math.floor(PX*lim*d/W)),k=Math.min(n,nf);w=W*k/PX/d;const s=$('stage');s.style.width=w+'px';s.style.height=(w*H/W)+'px';$('bbar').style.width=w+'px';}
addEventListener('resize',fitStage);
let TAB='explore';const AFTER=[];
function page(tab){if(tab)TAB=tab;if(B&&!B.over)B.over='left';setMode('page');for(const k in U)delete U[k];
 const tabs=[['explore','Explore'],['map','Map'],['party','Party'],['equip','Inventory'],['people','Connections'],['index','Index']];
 $('nav').innerHTML=TAB==='create'?`<span class="brand">MYSTERY JUEGO</span>`:`<span class="brand">MYSTERY JUEGO</span>${tabs.map(([k,n])=>`<span class="tab ${TAB===k?'on':''}" onclick="page('${k}')">${n}</span>`).join('')}
 <span class="right"><span>${REGIONS[G.region].n}</span><span class="money">${cash(G.money)}</span><button onclick="page('settings')">Settings</button>${canDebug()?`<button onclick="toggleDebug()" title="Debug panel (backtick key)">Debug</button>`:''}<button onclick="DBG=false;drawDebug();save();titleScreen()">Menu</button></span>`;
 const F={explore:pExplore,town:pTown,map:pMap,party:pParty,abil:pAbil,equip:pEquip,people:pPeople,index:pIndex,venue:pVenue,shop:pShop,apoth:pApoth,potion:pPotion,create:pCreate,train:pTrain,bar:pBar,alley:pAlley}[TAB];
 AFTER.length=0;$('page').innerHTML=F();AFTER.forEach(f=>f());if(DBG)drawDebug();
}
function toast(msg){const d=document.createElement('div');d.innerHTML=msg;d.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#17131c;border:1px solid #c9a24a;padding:10px 18px;z-index:30;color:#e8e2d4;max-width:640px';document.body.appendChild(d);setTimeout(()=>d.remove(),3400);}
const cdLeft=k=>Math.max(0,(G.cd[k]||0)-Date.now());
const cdSpan=k=>`<span data-until="${G.cd[k]||0}">${Math.ceil(cdLeft(k)/1000)}s</span>`;
setInterval(()=>{if(MODE!=='page')return;let refresh=false;document.querySelectorAll('[data-until]').forEach(e=>{const s=Math.ceil((+e.dataset.until-Date.now())/1000);if(s>0)e.textContent=s>=60?`${Math.floor(s/60)}m ${s%60}s`:s+'s';else if(!e.dataset.done){e.dataset.done=1;refresh=true;}});if(refresh&&document.activeElement.tagName!=='INPUT')page();},1000);
// hover tooltips for anything with data-tip (pages and battle HUD)
document.addEventListener('mouseover',ev=>{if(MODE==='title')return;const el=ev.target.closest&&ev.target.closest('[data-tip]');if(!el){if(ev.target!==cv)tipHide();return;}
 tip.innerHTML=el.dataset.tip;tipShow();const r=el.getBoundingClientRect();tip.style.left=Math.min(innerWidth-260,r.right+8)+'px';tip.style.top=Math.min(innerHeight-180,r.top)+'px';});
const esc=s=>s.replace(/"/g,'&quot;');

