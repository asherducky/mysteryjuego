// ---- settings and bottom notifications (replace the victory window) ----
const SETK='btf_settings';let SET=Object.assign({note:4,winNotes:1,gains:1},JSON.parse(localStorage.getItem(SETK)||'{}'));
function setSet(k,v){SET[k]=v;localStorage.setItem(SETK,JSON.stringify(SET));page('settings');}
function noteBox(){let b=$('notes');if(!b){b=document.createElement('div');b.id='notes';b.style.cssText='position:fixed;bottom:16px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;gap:6px;align-items:center;z-index:40;pointer-events:none';document.body.appendChild(b);}return b;}
toast=function(msg,ms){const d=document.createElement('div');d.innerHTML=msg;d.style.cssText='background:#17131cee;border:1px solid #c9a24a;padding:8px 16px;color:#e8e2d4;max-width:640px;font-size:14px;transition:opacity .4s;pointer-events:auto;cursor:pointer';d.onclick=()=>d.remove();
 const b=noteBox();b.appendChild(d);while(b.children.length>5)b.firstChild.remove();setTimeout(()=>{d.style.opacity=0;setTimeout(()=>d.remove(),400);},ms||SET.note*1000);};
function winNote(lines){setTimeout(()=>{page('explore');if(!SET.winNotes)return;const loot=[...Object.entries(B.loot.mats).map(([m,n])=>`${matIcon(m,14)} ${MATS[m].n}${n>1?' ×'+n:''}`),...B.loot.items.map(i=>`<span style="color:${RAR[ITEMS[i].r||0].c}">${ITEMS[i].n}</span>`)];
 toast(`<b style="color:#c9a24a">Victory</b> · +${cash(B.loot.money)}${loot.length?' · '+loot.join(' · '):''}`);if(SET.gains)lines.forEach((l,i)=>setTimeout(()=>toast(l),150*(i+1)));},900);}
function lossNote(lost){setTimeout(()=>{page('explore');toast(`<b style="color:#e8a49a">Defeated</b> · You wake up somewhere safe, pockets lighter · −${cash(lost)}`);},1200);}
function pSettings(){const opt=(k,v,t)=>`<span class="opt ${SET[k]===v?'on':''}" onclick="setSet('${k}',${v})">${t}</span>`;
 return `<h2>Settings</h2><div class="box" style="max-width:560px"><h3>Notifications last</h3>${[2,3,4,6,8].map(n=>opt('note',n,n+' s')).join('')}
 <h3 style="margin-top:12px">After a won fight</h3>${opt('winNotes',1,'show loot')}${opt('winNotes',0,'hide')}
 <h3 style="margin-top:12px">Stat gains after a fight</h3>${opt('gains',1,'show')}${opt('gains',0,'hide')}
 <p class="small" style="margin-top:12px">Click a notification to close it early.</p><button style="margin-top:8px" onclick="toast('This is how long a notification stays.')">Test</button></div>`;}


// smooth tooltips
let TIPT=0;function tipShow(){clearTimeout(TIPT);if(tip.style.display!=='block'){tip.style.display='block';tip.classList.remove('show');void tip.offsetWidth;}tip.classList.add('show');}
function tipHide(){if(!tip.classList.contains('show')&&tip.style.display==='none')return;tip.classList.remove('show');clearTimeout(TIPT);TIPT=setTimeout(()=>{if(!tip.classList.contains('show'))tip.style.display='none';},160);}
addEventListener('resize',()=>fitStage());matchMedia&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener?.('change',()=>fitStage());

