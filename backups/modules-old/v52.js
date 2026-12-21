// ===== v52: Tingen bank =====
// account money is safe from defeat, fleeing and robbery. ordinary shops in a town with a branch take it
// directly (cash first, then the account). Beyonder dealings stay cash only.
const BANKT=[{cap:25,up:0},{cap:50,up:5},{cap:100,up:10},{cap:250,up:25},{cap:1000,up:100}];   // pounds
const BANK_OPEN=5,BANK_FEE=.01,BANK_TOWNS=['tingen'],BANK_TABS=['shop','apoth','train'];
const bankHere=()=>BANK_TOWNS.includes(G.region);
const bankCap=()=>G.bank?BANKT[G.bank.tier].cap*PND:0;
const bankBal=()=>G.bank?G.bank.bal:0;
// buildings: Tingen gets the bank
const _townB52=townBuildings;townBuildings=function(){const b=_townB52();if(bankHere())b.push({id:'bank',n:'Loen Savings Bank',sign:'BANK',col:'#4a4636',roof:'#24221a',awn:['#6a5a2a','#d8ccb0'],go:"page('bank')"});return b;};
function pBank(){const B_=G.bank,back=`<button onclick="page('town')" style="margin-left:10px">Back to town</button>`;
 const head=`<h2>Loen Savings Bank</h2><p class="small"><i>Brass rails, a ticking clock, and a clerk who counts twice.</i>${back}</p>`;
 if(!B_)return head+`<div class="box" style="max-width:560px"><p>Money in an account is safe if you lose a fight, flee, or get robbed. Ordinary shops in Tingen take it directly.</p>
  <p class="small">Beyonder gatherings, the black market and private deals are <b>cash only</b>. Withdrawals cost ${BANK_FEE*100}%.</p>
  <p>Opening an account costs ${cash(BANK_OPEN*PND)}. Starting limit ${cash(BANKT[0].cap*PND)}.</p>
  <button ${can(BANK_OPEN*PND)?'':'disabled'} onclick="bankOpen()">Open an account</button> <span class="small">You carry ${cash(G.money)}</span></div>`;
 const cap=bankCap(),room=Math.max(0,cap-B_.bal),nx=BANKT[B_.tier+1];
 const amt=(fn,lbl,max)=>`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><b style="width:86px">${lbl}</b>${[1,5,25].map(p=>`<button ${max>=p*PND?'':'disabled'} onclick="${fn}(${p*PND})">${cash(p*PND)}</button>`).join('')}<button ${max>0?'':'disabled'} onclick="${fn}(${max})">All (${cash(max)})</button></div>`;
 return head+`<div class="box" style="max-width:620px;display:grid;gap:12px">
  <div style="display:flex;gap:28px"><div><span class="small">In your account</span><br><b style="font-size:20px">${cash(B_.bal)}</b> <span class="small">of ${cash(cap)}</span></div><div><span class="small">You carry</span><br><b style="font-size:20px">${cash(G.money)}</b></div></div>
  <div style="height:6px;background:#2a2630;border-radius:3px"><div style="height:6px;width:${Math.min(100,B_.bal/cap*100)}%;background:#c9a24a;border-radius:3px"></div></div>
  ${amt('bankDep','Deposit',Math.min(G.money,room))}
  ${amt('bankWd','Withdraw',B_.bal)}
  <p class="small" style="margin:0">Withdrawals cost ${BANK_FEE*100}%. Paying at a Tingen shop straight from the account is free.</p>
  <div style="border-top:1px solid #2e2b36;padding-top:10px">${nx?`<b>Upgrade plan</b> <span class="small">· limit ${cash(cap)} → ${cash(nx.cap*PND)}</span> <button ${can(nx.up*PND)?'':'disabled'} onclick="bankUp()" style="margin-left:8px">Upgrade for ${cash(nx.up*PND)}</button>`:'<span class="small">Your plan is at the highest limit.</span>'}</div>
 </div>`;}
function bankOpen(){if(G.bank||!can(BANK_OPEN*PND))return;G.money-=BANK_OPEN*PND;G.bank={bal:0,tier:0};save();toast('Account opened.');page();}
function bankUp(){const nx=G.bank&&BANKT[G.bank.tier+1];if(!nx||!can(nx.up*PND))return;G.money-=nx.up*PND;G.bank.tier++;save();toast(`Limit raised to ${cashT(bankCap())}.`);page();}
function bankDep(v){if(!G.bank)return;v=Math.min(v,G.money,bankCap()-G.bank.bal);if(v<=0)return;G.money-=v;G.bank.bal+=v;save();toast(`Deposited ${cashT(v)}.`);page();}
function bankWd(v){if(!G.bank)return;v=Math.min(v,G.bank.bal);if(v<=0)return;const fee=Math.round(v*BANK_FEE*12)/12;G.bank.bal-=v;G.money+=v-fee;save();toast(`Withdrew ${cashT(v-fee)}${fee?` (fee ${cashT(fee)})`:''}.`);page();}
// shops: count the account while drawing and buying, then take cash first and the account second
let BANKINF=0;
const bankPay=()=>G&&G.bank&&G.bank.bal>0&&bankHere()&&BANK_TABS.includes(TAB)&&!BANKINF;
function withAcct(fn){const c0=G.money,a0=G.bank.bal;BANKINF=1;G.money=c0+a0;G.bank.bal=0;let r;
 try{r=fn();}finally{const spent=c0+a0-G.money;if(spent>0){const fromCash=Math.min(c0,spent);G.money=c0-fromCash;G.bank.bal=a0-(spent-fromCash);}else{G.bank.bal=a0;G.money-=a0;}BANKINF=0;save();}
 page();return r;}
for(const n of ['buyItem','buyMat','buyCons','train','learnStyle']){if(typeof window[n]!=='function')continue;const f=window[n];window[n]=function(...a){return bankPay()?withAcct(()=>f.apply(this,a)):f.apply(this,a);};}
// page: the bank screen, the balance in the top bar, and shop prices checked against cash + account
const plainCash=v=>{const p=Math.round(v*12),L=Math.floor(p/240),s=Math.floor(p%240/12),d=p%12;return [L?'£'+L:'',s?s+'s':'',d||(!L&&!s)?d+'d':''].filter(Boolean).join(' ');};
const _page52=page;page=function(tab){const T=tab||TAB;if(tab)TAB=tab;
 if(T==='bank'){_page52('bank');$('page').innerHTML=pBank();}
 else if(bankPay()&&BANK_TABS.includes(T)){const c0=G.money,a0=G.bank.bal;BANKINF=1;G.money=c0+a0;G.bank.bal=0;try{_page52(tab);}finally{G.money=c0;G.bank.bal=a0;BANKINF=0;}
  const p=$('page');if(p)p.insertAdjacentHTML('afterbegin',`<p class="small" style="margin:0 0 6px;color:#c9a24a">Paying from cash first, then your bank account (${cash(a0)}).</p>`);}
 else _page52(tab);
 const m=document.querySelector('#nav .money');if(m&&G&&G.bank&&TAB!=='create'){m.title=`Cash on hand. Bank account: ${plainCash(G.bank.bal)} (safe if you lose a fight).`;}};
// the town's building list has a line for each building
const _page52b=page;page=function(tab){_page52b(tab);if(TAB==='town'){const p=$('page');if(p)p.querySelectorAll('p.small').forEach(e=>{if(e.textContent==='undefined')e.textContent='Keep money safe. Limit grows with your plan.';});}};
