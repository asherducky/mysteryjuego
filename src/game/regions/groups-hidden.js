// ---------- groups: hidden until you hear of them; formulas come from their orders ----------
const FHEAR={night:()=>(G.wr.tingen||0)>=2,storm:()=>(G.wr.pritz||0)>=1||G.region==='pritz',psy:()=>!!G.met.aldous,dem:()=>!!G.met.rouge,aurora:()=>(G.kills.cultist||0)>=2};
const FHOW={night:'Townsfolk mutter that the Blackthorn Security Company handles the cases the police won\'t touch.',storm:'Sailors say the Storm church keeps armed Beyonders on the docks.',psy:'Professor Aldous mentions colleagues who study the mind after hours.',dem:'Madame Rouge\'s club, people whisper, has a back room for her real guests.',aurora:'A dying cultist gasps about the Aurora, and a Creator who rewards the strong.'};
function heardFac(){if(!G||!G.party)return;v9fix();if(!G.wr)G.wr={};G.heard=G.heard||{};for(const k in FACS)if(!G.heard[k]&&FHEAR[k]&&FHEAR[k]()){G.heard[k]=1;setTimeout(()=>toast(`<b style="color:${FACS[k].col}">${FACS[k].n}</b> · ${FHOW[k]}`),300);}}
const _pageV10c2=page;page=function(t){heardFac();return _pageV10c2(t);};
// joining gives nothing up front: each completed order earns the next formula
joinFac=function(id){const F=FACS[id];if(G.fac){toast(`Leave the ${FACS[G.fac.id].n} first.`);return;}if(!F.req())return;
 G.fac={id,rank:0,mi:0,base:G.kills[F.m[0].mob]||0};save();toast(`<b style="color:${F.col}">You join the ${F.n}.</b> ${F.ranks[0]}. Do their orders to earn their formulas.`);page();};
// group shops: their gear on top of ingredients
const FGEAR={night:{silverdagger:30,bell:65,watch:28},storm:{heavyrev:50,vest:42,shackle:75},psy:{pendant:18,watch:28,glasseye:90},dem:{mirror:65,rose:50,matchbox:90},aurora:{bonecharm:75,noose:80,doll:110}};
const _facStoreV10c=facStore;
function pFac2(){const F=FACS[FACV],mine=G.fac&&G.fac.id===FACV;let h=pFac();
 h=h.replace(/Joining gets you the [^.;]*?formula; each rank brings the next\./,`Each order you complete earns the next formula: ${PATHS[F.path]?[9,8,7,6].map(s=>PATHS[F.path].seq[seqIdx(s)]).join(', then '):''}.`).replace('They will give you a formula you are missing, and sell Beyonder Characteristics.','Each order earns a formula you are missing. They sell Beyonder Characteristics.');
 if(mine){const g=Object.entries(FGEAR[FACV]||{}).filter(([i])=>ITEMS[i]).filter((e,i)=>i<=G.fac.rank);
  if(g.length){const i=h.lastIndexOf('</div></div>');h=h.slice(0,i)+`<div style="margin-top:10px"><b>Gear</b><div class="inv">${g.map(([i,p])=>buyTile(i,p)).join('')}</div></div>`+h.slice(i);}
  const m=facMis();if(m){const p=F.path||me().path,s=[9,8,7,6].find(s=>p&&RECIPE[p+s]&&!G.formulas[p+s]);if(p&&s)h=h.replace('Report back</button>',`Report back</button><span class="small" style="margin-left:8px">Reward: the ${PATHS[p].seq[seqIdx(s)]} formula</span>`);}}
 return h;}
pPeople=function(){if(FACV&&FACS[FACV])return pFac2();FACV=null;const h=_pPeopleV10b.call(this);
 const known=Object.entries(FACS).filter(([k])=>G.heard&&G.heard[k]||(G.fac&&G.fac.id===k));if(!known.length)return h;
 const box=`<h3>Churches and secret societies</h3><div class="grid3">${known.map(([k,F])=>{const mine=G.fac&&G.fac.id===k;
  return `<div class="box click" onclick="FACV='${k}';page()" style="${mine?`border-color:${F.col}`:''}"><b style="color:${F.col}">${F.n}</b> <span class="small">· ${F.org}</span>
  <p class="small">${mine?`${F.ranks[G.fac.rank]}${facMis()&&facProg()>=facMis().c?' · <span style="color:#8ff0a0">orders done</span>':''}`:F.req()?(G.fac?'Open to you, if you leave your current group.':'They would take you.'):F.rumor}</p></div>`;}).join('')}</div>`;
 const i=h.indexOf('<h3');return i>0?h.slice(0,i)+box+h.slice(i):h+box;};

