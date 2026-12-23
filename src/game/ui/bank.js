// ======================= Loen Savings Bank =======================
// Money in the account is safe from defeat, fleeing and robbery. Shops take it directly: your cash first, then the account.
// The branch is in Tingen, with counters in Backlund and Pritz. Three extras stretch it further:
//   accountant (no withdrawal fee) → front company (black markets) · letter of credit (towns outside Loen)
const BANKT=[{n:'Penny book',cap:25,up:0},{n:'Tradesman',cap:50,up:5},{n:'Merchant',cap:100,up:10},{n:'Gentleman',cap:250,up:25},{n:'Banker\'s box',cap:500,up:50},{n:'Private vault',cap:1000,up:100},{n:'Twin vaults',cap:2500,up:250},{n:'Merchant house',cap:5000,up:500},{n:'Royal charter',cap:10000,up:1000}];   // pounds
const BANK_OPEN=5,BANK_FEE=.01,FRONT_CUT=.05,INT_WINS=10,INT_RATE=.01,INT_MAX=5,BANKLOEN=['tingen','backlund','pritz'],BANK_TABS=['shop','apoth','train','arms','jewel'];
const BANKX={
 acct:{n:'Accountant',c:300,t:1,d:'Mr. Pell keeps your books. Withdrawals are free.'},
 front:{n:'Front company',c:200,t:2,need:'acct',d:`Pell sets up an import firm that buys nothing. Black markets take your account, plus ${FRONT_CUT*100}% for the trouble. Gatherings stay cash only.`},
 credit:{n:'Letter of credit',c:500,t:2,flag:'bcredit',ask:'Miss Hollis in Pritz Harbor can get the papers stamped',d:'Honoured in Sonia, Bayam and the Amantha Mountains. Shops there take your account, and you can bank at the store counter.'}};
QUESTS.bk1={by:'hollis',t:1,n:'Paper that travels',d:'"A letter of credit needs a harbour stamp, and the man with the stamp needs the flats made safe."',need:{kind:'win',loc:'pflats',n:4},rw:{money:60,tp:3,flags:['bcredit'],txt:'stamped papers'},note:'Lets the bank sell you a letter of credit.'};
const bankHas=x=>!!(G&&G.bank&&G.bank[x]);
const bankIn=()=>BANKLOEN.includes(G.region)||bankHas('credit')&&!REGIONS[G.region].notown;   // the account is good in this town
const bankCounter=()=>G.region!=='tingen'&&bankIn();                                        // a desk inside another building
const bankCap=()=>G.bank?BANKT[G.bank.tier].cap*PND:0;
const bankBal=()=>G.bank?G.bank.bal:0;
const bankFee=()=>bankHas('acct')?0:BANK_FEE;
const _townB52=townBuildings;townBuildings=function(){const b=_townB52();if(G.region==='tingen')b.push({id:'bank',n:'Loen Savings Bank',sign:'BANK',col:'#4a4636',roof:'#24221a',awn:['#6a5a2a','#d8ccb0'],go:"page('bank')"});return b;};
// what a pound in the account buys on this page: 0 = not accepted here, 1 = face value, more = with a cut on top
let BANKINF=0;
const bankMode=()=>{if(!G||!G.bank||!(G.bank.bal>0)||BANKINF||!bankIn())return 0;if(BANK_TABS.includes(TAB))return 1;return TAB==='venue'&&VENUES[VEN]&&VENUES[VEN].kind==='market'&&G.bank.front?1+FRONT_CUT:0;};
const bankPay=()=>bankMode()>0;
const bankFunds=()=>{const m=bankMode();return m?G.bank.bal/m:0;};
function bankLog(t,v){const b=G.bank;b.log=[[t,v],...(b.log||[])].slice(0,6);}
function withAcct(fn){const m=bankMode(),c0=G.money,a0=G.bank.bal,av=a0/m;BANKINF=1;G.money=c0+av;G.bank.bal=0;let r;
 try{r=fn();}finally{const spent=c0+av-G.money;if(spent>1e-9){const fromCash=Math.min(c0,spent),paid=Math.min(a0,(spent-fromCash)*m);G.money=c0-fromCash;G.bank.bal=a0-paid;if(paid>0)bankLog(m>1?'Black market':'Shops in '+REGIONS[G.region].n,-paid);}else{G.bank.bal=a0;G.money-=av;}BANKINF=0;save();}
 page();return r;}
for(const n of ['buyItem','buyMat','buyCons','train','learnStyle','buyFormula']){if(typeof window[n]!=='function')continue;const f=window[n];window[n]=function(...a){return bankPay()?withAcct(()=>f.apply(this,a)):f.apply(this,a);};}
// interest: a little for every ten fights you win
function bankTick(){const b=G&&G.bank;if(!b||BANKINF)return;if(!b.v){if(b.tier>=4)b.tier++;b.v=2;}if(b.w==null||b.w>G.wins)b.w=G.wins;let got=0;while(G.wins-b.w>=INT_WINS){b.w+=INT_WINS;const v=Math.floor(Math.min(b.bal*INT_RATE,INT_MAX*PND,Math.max(0,bankCap()-b.bal))*12)/12;b.bal+=v;got+=v;}if(got>0)bankLog('Interest',got);}
// the bank's own charges can come from either purse
const bankCan=p=>G.money+bankBal()>=p-1e-9;
function bankSpend(p,t){const c=Math.min(G.money,p);G.money-=c;if(p-c>1e-9){G.bank.bal=Math.max(0,G.bank.bal-(p-c));bankLog(t,-(p-c));}}
function bankOpen(){if(G.bank||!can(BANK_OPEN*PND))return;G.money-=BANK_OPEN*PND;G.bank={bal:0,tier:0,w:G.wins,v:2};save();toast('Account opened.');page();}
function bankUp(){const nx=G.bank&&BANKT[G.bank.tier+1];if(!nx||!bankCan(nx.up*PND))return;bankSpend(nx.up*PND,nx.n+' plan');G.bank.tier++;save();toast(`${nx.n} plan. Your account now holds up to ${cashT(bankCap())}.`);page();}
const bankXwhy=k=>{const x=BANKX[k];return x.need&&!G.bank[x.need]?`Needs the ${BANKX[x.need].n.toLowerCase()}`:G.bank.tier<x.t?`Needs the ${BANKT[x.t].n} plan`:x.flag&&!G.flags[x.flag]?x.ask:'';};
function bankHire(k){const x=BANKX[k];if(!G.bank||G.bank[k]||bankXwhy(k)||!bankCan(x.c*PND))return;bankSpend(x.c*PND,x.n);G.bank[k]=1;save();toast(`${x.n}: done.`);page();}
function bankDep(v){if(!G.bank)return;v=Math.min(v,G.money,bankCap()-G.bank.bal);if(v<=0)return;G.money-=v;G.bank.bal+=v;bankLog('Paid in',v);save();toast(`Deposited ${cashT(v)}.`);page();}
function bankWd(v){if(!G.bank)return;v=Math.min(v,G.bank.bal);if(v<=0)return;const fee=Math.round(v*bankFee()*12)/12;G.bank.bal-=v;G.money+=v-fee;bankLog('Taken out',-v);save();toast(`Withdrew ${cashT(v-fee)}${fee?` (fee ${cashT(fee)})`:''}.`);page();}
{const st=document.createElement('style');st.textContent=`
.bkg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:14px;align-items:start;margin-top:12px}@media(max-width:900px){.bkg{grid-template-columns:1fr}}
.bktop{display:flex;gap:20px;align-items:center}.bktop svg{flex:none;width:112px;height:112px}.bktop .v{font-size:27px;color:var(--gold);line-height:1.2}
.bkrow{display:grid;grid-template-columns:74px 1fr;gap:8px;align-items:center;margin-top:12px}.bkrow div{display:flex;gap:6px;flex-wrap:wrap}
.bkx{display:grid;grid-template-columns:1fr auto;gap:4px 14px;align-items:center;padding:11px 0;border-bottom:1px solid #2c2b31}.bkx:last-child{border-bottom:0;padding-bottom:0}.bkx .ok{color:#8ff0a0;font-size:13px}
.bkp{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 0 12px}.bkp div{border:1px solid #3a3a42;padding:7px 4px;text-align:center;font-size:12.5px;color:var(--dim)}.bkp div.on{border-color:var(--gold);color:var(--ink);background:#d0a95518}.bkp div.had{color:var(--gold)}.bkp b{display:block;font-size:15px}`;document.head.appendChild(st);}
// the vault door: its rim fills as the account does
function bankDial(f){let s='';for(let i=0;i<24;i++){const a=i*Math.PI/12;s+=`M${(56+Math.cos(a)*36).toFixed(1)} ${(56+Math.sin(a)*36).toFixed(1)}L${(56+Math.cos(a)*(i%6?39:32)).toFixed(1)} ${(56+Math.sin(a)*(i%6?39:32)).toFixed(1)}`;}
 return `<svg viewBox="0 0 112 112" fill="none" role="img" aria-label="${Math.round(f*100)}% full"><circle cx="56" cy="56" r="49" stroke="#33353c" stroke-width="8"/><circle cx="56" cy="56" r="49" stroke="#d0a955" stroke-width="8" stroke-dasharray="${(f*307.9).toFixed(1)} 400" transform="rotate(-90 56 56)"/><circle cx="56" cy="56" r="42" fill="#1b1c21" stroke="#6e5836"/><path d="${s}" stroke="#8a6a3c"/><g transform="rotate(${Math.round(f*300)} 56 56)" stroke="#d0a955" stroke-width="3" stroke-linecap="round"><circle cx="56" cy="56" r="13"/><path d="M56 43V30M56 69V82M43 56H30M69 56H82"/></g><circle cx="56" cy="56" r="4" fill="#d0a955"/></svg>`;}
function pBank(){const b=G.bank,tg=G.region==='tingen',P=p=>cash(p*PND);
 const head=`<h2>Loen Savings Bank</h2><p class="small"><i>${tg?'Brass rails, a ticking clock, and a clerk who counts twice.':'A brass grille at the end of the counter, and a clerk who counts twice.'}</i> ${backT}</p>`;
 if(!bankIn())return head+'<p>The bank has no counter here.</p>';
 if(!b)return head+`<div class="box" style="max-width:600px;margin-top:12px"><b>Open an account</b><p>Money in the bank is safe if you lose a fight, flee or get robbed. Shops and halls in Tingen, Backlund and Pritz take it straight from the account.</p>
  <p class="small">Holds ${P(BANKT[0].cap)} to begin with. Earns ${INT_RATE*100}% every ${INT_WINS} fights you win. Taking cash out costs ${BANK_FEE*100}%. Gatherings, black markets and private deals want cash.</p>
  <button class="gold" ${can(BANK_OPEN*PND)?'':'disabled'} onclick="bankOpen()">Open for ${P(BANK_OPEN)}</button></div>`;
 const cap=bankCap(),room=Math.max(0,cap-b.bal),nx=BANKT[b.tier+1],left=INT_WINS-(G.wins-(b.w==null?G.wins:b.w)),fee=bankFee();
 const amt=(fn,l,max)=>`<div class="bkrow"><b>${l}</b><div>${[1,5,25,100,500,1000,2500].filter(p=>p<=BANKT[b.tier].cap).slice(-4).map(p=>`<button ${max>=p*PND-1e-9?'':'disabled'} onclick="${fn}(${p*PND})">${P(p)}</button>`).join('')}<button ${max>0?'':'disabled'} onclick="${fn}(${max})">All</button></div></div>`;
 const where=[['Shops and halls in Loen',1,''],['Black markets',b.front,`+${FRONT_CUT*100}%`],['Towns outside Loen',b.credit,''],['Gatherings and private deals',0,'']];
 return head+`<div class="bkg"><div style="display:grid;gap:14px"><div class="box"><div class="bktop">${bankDial(Math.min(1,b.bal/cap))}<div><span class="small">In your account</span><div class="v" title="${cashFull(b.bal)}">${cash(b.bal)}</div><span class="small">of ${cash(cap)} · you carry ${cash(G.money)}</span></div></div>
   ${amt('bankDep','Pay in',Math.min(G.money,room))}${amt('bankWd','Take out',b.bal)}
   <p class="small" style="margin-bottom:0">${fee?`Taking cash out costs ${fee*100}%.`:'Taking cash out is free.'} Next interest in ${left} win${left===1?'':'s'}: ${INT_RATE*100}%, up to ${P(INT_MAX)}.</p></div>
  <div class="box"><b>Ledger</b>${(b.log||[]).map(([t,v])=>`<div class="item"><span>${t}</span><span style="color:${v<0?'#e8a49a':'#8ff0a0'}">${v<0?'−':'+'}${cashT(Math.abs(v))}</span></div>`).join('')||'<p class="small">Nothing written yet.</p>'}</div></div>
 <div style="display:grid;gap:14px"><div class="box"><b>Your plan</b><div class="bkp">${BANKT.map((t,i)=>`<div class="${i===b.tier?'on':i<b.tier?'had':''}"><b>£${t.cap}</b>${t.n}</div>`).join('')}</div>${nx?`<button ${bankCan(nx.up*PND)?'':'disabled'} onclick="bankUp()">Move up to ${nx.n} for ${P(nx.up)}</button>`:'<span class="small">The largest vault they have.</span>'}</div>
  <div class="box"><b>Services</b>${Object.entries(BANKX).map(([k,x])=>{const w=b[k]?'':bankXwhy(k);return `<div class="bkx"><div><span style="color:var(--gold)">${x.n}</span><div class="small">${x.d}</div>${w?`<div class="small" style="color:#e0c870">${w}.</div>`:''}</div>${b[k]?'<span class="ok">Yours</span>':`<button ${!w&&bankCan(x.c*PND)?'':'disabled'} onclick="bankHire('${k}')">${P(x.c)}</button>`}</div>`;}).join('')}</div>
  <div class="box"><b>Where it is accepted</b>${where.map(([n,y,x])=>`<div class="item"><span>${n}</span><span class="small" style="color:${y?'#8ff0a0':''}">${y?'Yes '+x:'Cash only'}</span></div>`).join('')}</div></div></div>`;}
// page: the bank screen, the balance in the top bar, and shop prices checked against cash + account
const _page52=page;page=function(tab){if(tab)TAB=tab;bankTick();const m=bankMode();
 if(TAB==='bank'){_page52('bank');$('page').innerHTML=pBank();}
 else if(m){const c0=G.money,a0=G.bank.bal;BANKINF=1;G.money=c0+a0/m;G.bank.bal=0;try{_page52(tab);}finally{G.money=c0;G.bank.bal=a0;BANKINF=0;}
  const p=$('page');if(p)p.insertAdjacentHTML('afterbegin',`<p class="small" style="margin:0 0 6px;color:#c9a24a">Paying with your cash first, then your account (${cash(a0)})${m>1?`. Account money costs ${FRONT_CUT*100}% extra here`:''}.</p>`);}
 else _page52(tab);
 const e=document.querySelector('#nav .money');if(e&&G&&G.bank&&TAB!=='create'){e.innerHTML=cash(G.money);e.title=`Cash on hand: ${cashFull(G.money)}. Bank account: ${cashFull(G.bank.bal)} (safe if you lose a fight).`;}};
