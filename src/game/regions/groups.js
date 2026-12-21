// ---------- churches and secret societies ----------
const FACS={
 night:{n:'Nighthawks',org:'Church of the Evernight Goddess',kind:'church',where:'tingen',path:'dark',front:'Blackthorn Security Company',col:'#7a8ac8',
  rumor:'The Blackthorn Security Company hires people who have seen strange things. (Win 3 fights in Tingen.)',req:()=>(G.wr.tingen||0)>=3,
  ranks:['Civilian Staff','Nighthawk','Senior Nighthawk','Captain'],d:'The Goddess\'s hunters in Tingen. They hide behind a security company and clean up what ordinary police can\'t.',
  m:[{n:'Iron Cross Street',d:'Cultists keep meeting on Iron Cross Street. Break them up.',mob:'cultist',c:4},{n:'Hounds in the dark',d:'Shadow Hounds have been seen in Backlund. Tingen\'s squad is lending a hand.',mob:'shadowh',c:3},{n:'The chapel',d:'Something lost control in the Old Chapel. Put it down.',mob:'lostb',c:1}]},
 storm:{n:'Mandated Punishers',org:'Church of the Lord of Storms',kind:'church',where:'pritz',path:'tyrant',front:'the Storm cathedral',col:'#6ab0e0',
  rumor:'The Storm church keeps armed Beyonders at Pritz Harbor and takes on volunteers. (Win 2 fights in Pritz Harbor.)',req:()=>(G.wr.pritz||0)>=2,
  ranks:['Volunteer','Punisher','Senior Punisher','Deacon'],d:'The Storm church\'s enforcers. Loud, brave and fond of fist fights. They hunt rogue Beyonders at the ports.',
  m:[{n:'Shore leave',d:'Pirates on shore leave have been robbing the docks.',mob:'pirate',c:4},{n:'The flats',d:'Murlocs are climbing the harbour walls at night.',mob:'murloc',c:4},{n:'Rogues',d:'Rogue Beyonders keep passing through. Bring them to justice.',mob:'rogue',c:3}]},
 psy:{n:'Psychology Alchemists',org:'a secret society',kind:'secret',where:'tingen',path:'vis',front:'Khoy University\'s psychology seminar',col:'#c8a0ff',
  rumor:'Some of Professor Aldous\'s colleagues meet after hours. (Professor Aldous, trust 2.)',req:()=>trustOf('aldous')>=2,
  ranks:['Subject','Associate','Analyst','Fellow'],d:'Scholars of the mind. They study Beyonders the way doctors study patients, and some of them are the patients.',
  m:[{n:'Specimens',d:'Bewitching Larvae from the outskirts, for study.',mob:'larva',c:3},{n:'What eats spirits',d:'Spirit Eaters in the sewers. They want to know how they think.',mob:'spiriteater',c:2},{n:'The fog',d:'Mist Wraiths in Backlund\'s fog. Study them up close.',mob:'wraith',c:3}]},
 dem:{n:'Demoness Sect',org:'a secret society',kind:'secret',where:'backlund',path:'dem',front:'Madame Rouge\'s club',col:'#e070a0',
  rumor:'Madame Rouge\'s club has a back room for her real guests. (Madame Rouge, trust 2.)',req:()=>trustOf('rouge')>=2,
  ranks:['Guest','Sister','Elder Sister','Mistress'],d:'A sect that worships the Primordial Demoness. Beautiful, patient and very dangerous. Men who join tend not to stay men.',
  m:[{n:'Rivals',d:'Rogue Beyonders are working the docks without paying respect.',mob:'rogue',c:2},{n:'Shadows',d:'Shadow Hounds have been sniffing around the club.',mob:'shadowh',c:4},{n:'Gang Beyonders',d:'The dock gangs have Beyonders of their own now.',mob:'rogue8',c:2}]},
 aurora:{n:'Aurora Order',org:'an evil cult',kind:'evil',where:'tingen',path:null,front:'a cultists\' meeting in a cellar',col:'#e8707a',
  rumor:'The cultists you keep killing have noticed you. They seem impressed. (Defeat 5 Cultists.)',req:()=>(G.kills.cultist||0)>=5,
  ranks:['Initiate','Believer','Herald','Saint'],d:'Worshippers of the True Creator. They give powers freely, ask for terrible things, and do not like being left.',
  m:[{n:'Offerings',d:'The Creator wants blood. Hounds will do, for now.',mob:'hound',c:4},{n:'Heretics',d:'Rogue Beyonders who refused the Creator.',mob:'rogue',c:3},{n:'Rivals',d:'Fog Acolytes serve a different master.',mob:'acolyte',c:3}]}
};
for(const f of Object.values(FACS))f.m=f.m.filter(x=>MOBS[x.mob]);
function facF(path,s){return path&&RECIPE[path+s]?path+s:null;}
function facGift(f){// a formula: their pathway's next one, or (cult) one of yours or a random Seq 9
 const F=FACS[f.id],p=F.path||me().path;const s=[9,8,7,6].find(s=>facF(p,s)&&!G.formulas[p+s]);
 if(p&&s){G.formulas[p+s]=1;knowPath(p);return `the ${PATHS[p].seq[seqIdx(s)]} formula`;}
 if(!F.path){const k=PK.find(k=>!G.formulas[k+9]);if(k){G.formulas[k+9]=1;knowPath(k);return `the ${PATHS[k].seq[0]} formula`;}}return null;}
function joinFac(id){const F=FACS[id];if(G.fac){toast(`Leave the ${FACS[G.fac.id].n} first.`);return;}if(!F.req())return;
 G.fac={id,rank:0,mi:0,base:G.kills[F.m[0].mob]||0};const g=facGift(G.fac);G.money+=0;save();
 toast(`<b style="color:${F.col}">You join the ${F.n}.</b> ${F.ranks[0]}.${g?` They give you ${g}.`:''}`);page();}
function leaveFac(){if(!G.fac)return;const F=FACS[G.fac.id];G.flags['left_'+G.fac.id]=1;delete G.fac;save();toast(F.kind==='evil'?'They let you go. For now.':`You hand back your badge. The ${F.n} won't take you again.`);page();}
const facMis=()=>{if(!G.fac)return null;return FACS[G.fac.id].m[G.fac.mi]||null;};
const facProg=()=>{const m=facMis();return m?Math.min(m.c,(G.kills[m.mob]||0)-G.fac.base):0;};
function facTurnIn(){const F=FACS[G.fac.id],m=facMis();if(!m||facProg()<m.c)return;const pay=[12,30,60,120][G.fac.mi]||20;G.money+=pay;G.fac.mi++;G.fac.rank=Math.min(F.ranks.length-1,G.fac.rank+1);
 const g=facGift(G.fac);let extra='';if(G.fac.mi>=F.m.length&&F.path){const ch='c_'+F.path+8;if(MATS[ch]){addMat(ch);extra=` and a ${MATS[ch].n}`;}}
 const nx=facMis();if(nx)G.fac.base=G.kills[nx.mob]||0;save();
 toast(`<b style="color:${F.col}">${F.ranks[G.fac.rank]}</b> · +${cash(pay)}${g?` · ${g}`:''}${extra}`);page();}
function facStore(F){const p=F.path,rank=G.fac.rank,out={};
 if(p){for(const [s,r] of [[9,0],[8,1],[7,2]]){const R=RECIPE[p+s];if(!R||rank<r)continue;for(const k of Object.keys(R.main))out[k]=[12,26,48][r];out[R.extra]=[8,16,30][r];}if(rank>=1)out.water=4;}
 else{for(const k of PK)if(MATS['c_'+k+9])out['c_'+k+9]=rank>=1?60:90;if(rank>=2)for(const k of PK)if(MATS['c_'+k+8])out['c_'+k+8]=160;}
 return Object.entries(out).filter(([k])=>MATS[k]);}
let FACV=null;
function pFac(){const F=FACS[FACV],mine=G.fac&&G.fac.id===FACV;
 const head=`<h2 style="color:${F.col}">${F.n}</h2><p class="small">${F.org} · ${REGIONS[F.where].n} · behind ${F.front} <button onclick="FACV=null;page()" style="margin-left:8px">Back</button></p><p style="margin-top:8px">${F.d}</p>`;
 if(!mine){const ok=F.req()&&!G.fac&&!G.flags['left_'+FACV];
  return head+`<div class="box" style="margin-top:12px"><b>Joining</b><p class="small">${F.path?`They teach the ${PATHS[F.path].n} pathway. Joining gets you the ${PATHS[F.path].seq[0]} formula; each rank brings the next.`:'They will give you a formula you are missing, and sell Beyonder Characteristics.'} You can only belong to one group at a time.</p>
  ${G.flags['left_'+FACV]?'<p class="small" style="color:#e8a49a">You left them once. They won\'t take you back.</p>':G.fac?`<p class="small" style="color:#e8a49a">You already belong to the ${FACS[G.fac.id].n}.</p>`:''}
  <button class="gold" style="margin-top:8px" ${ok?'':'disabled'} onclick="joinFac('${FACV}')">Join</button></div>`;}
 const m=facMis(),pr=facProg(),st=facStore(F);
 return head+`<div class="grid2" style="margin-top:12px"><div class="box"><b>Rank</b><p style="color:${F.col};margin-top:4px">${F.ranks[G.fac.rank]}</p><div class="small">${F.ranks.map((r,i)=>`<span style="color:${i<=G.fac.rank?F.col:'#5a5262'}">${r}</span>`).join(' → ')}</div>
  <div style="margin-top:12px"><b>${m?m.n:'No orders'}</b><p class="small">${m?`${m.d}<br>Defeat ${MOBS[m.mob].n}: ${pr} / ${m.c}`:'You have done everything they asked. For now.'}</p>${m?`<button class="${pr>=m.c?'gold':''}" style="margin-top:6px" ${pr>=m.c?'':'disabled'} onclick="facTurnIn()">Report back</button>`:''}</div>
  <button style="margin-top:14px" onclick="leaveFac()">Leave the ${F.n}</button></div>
  <div class="box"><b>${F.kind==='church'?'Church stores':'Under the counter'}</b> <span class="small">· more opens as you rank up</span><div class="inv">${st.length?st.map(([k,p])=>buyTile(k,p)).join(''):'<p class="small">Nothing for you yet.</p>'}</div></div></div>`;}
const _pPeopleV10b=pPeople;pPeople=function(){if(FACV&&FACS[FACV])return pFac();const h=_pPeopleV10b();
 const known=Object.entries(FACS).filter(([k,F])=>F.req()||(G.wr[F.where]||0)>=1||(G.fac&&G.fac.id===k));
 if(!known.length)return h;
 const box=`<h3>Churches and secret societies</h3><div class="grid3">${known.map(([k,F])=>{const mine=G.fac&&G.fac.id===k;
  return `<div class="box click" onclick="FACV='${k}';page()" style="${mine?`border-color:${F.col}`:''}"><b style="color:${F.col}">${F.n}</b> <span class="small">· ${F.kind==='church'?F.org:F.org}</span>
  <p class="small">${mine?`${F.ranks[G.fac.rank]}${facMis()&&facProg()>=facMis().c?' · <span style="color:#8ff0a0">orders done</span>':''}`:F.req()?(G.fac?'Open to you, if you leave your current group.':'They would take you.'):F.rumor}</p></div>`;}).join('')}</div>`;
 const i=h.indexOf('<h3');return i>0?h.slice(0,i)+box+h.slice(i):h+box;};

