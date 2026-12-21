// ======================= v10b: Pritz Harbor, Loen-first map, every Seq 9 open to mundanes, churches and secret societies =======================
// ---------- Pritz Harbor: Loen's eastern port, the gate to the Sonia Sea ----------
REGIONS.pritz={n:'Pritz Harbor',d:'Loen\'s eastern port at the mouth of the Tussock. Smugglers, sea creatures in the shallows, and ships out to the Sonia Sea.',x:77,y:95,weather:{rain:12,fog:10,storm:4},
 locs:[{id:'pdocks',n:'Pritz Docks',d:'Pirates on shore leave, smugglers and the birds that follow them.',pool:['pirate','smuggler','parrot','squid'],cnt:[1,2],scene:'deck',dz:9,wmob:{rain:'manhalf'}},
       {id:'pflats',n:'Tide Flats',d:'Shallows north of the harbour. Murlocs, conches, and fish with horns.',pool:['murloc','conch','blackfish','squid','marlin'],cnt:[1,2],scene:'reef',dz:9,wmob:{fog:'siren',storm:'diver'}}],
 contacts:['vane'],town:{sky:'#2e3a48',bld:['#4a3a2a','#3a3428','#4a4030','#38342a','#40382c'],port:1}};
REGIONS.sea.contacts=REGIONS.sea.contacts.filter(c=>c!=='vane');
{const i=REGIONS.sea.locs.findIndex(l=>l.id==='sonia');if(i>=0)REGIONS.bayam.locs.splice(2,0,REGIONS.sea.locs.splice(i,1)[0]);}
REGIONS.sea.d='Far south, between the continents. The most violent water in the world. Storms, pirate admirals and worse below.';
REGIONS.bayam.d='The main port of the Rorsted Archipelago, east across the Sonia Sea. Pirates, jungle and the Admiral\'s fortress.';
MENTORS.pritz=MENTORS.sea;VENUES.market_sea.region='pritz';
CONTACTS.vane.role='Smuggler, Pritz Harbor';CONTACTS.vane.req=()=>((G.wr.pritz||0)+(G.wr.sea||0))>=2;CONTACTS.vane.hint='A smuggler captain hires only people who can handle the docks. (Win 2 fights in Pritz Harbor.)';
const LOEN_R=['tingen','backlund','pritz'];
const overseas=k=>!LOEN_R.includes(k);
const seaOpen=()=>G.flags.seaOpen||overseas(G.region);
for(const k in ROUTES)delete ROUTES[k];
Object.assign(ROUTES,{'tingen-backlund':{cost:8,n:'Steam train'},'backlund-pritz':{cost:3,n:'River steamer down the Tussock'},'tingen-pritz':{cost:10,n:'Train via Backlund'},
 'pritz-bayam':{cost:80,n:'Ocean liner across the Sonia Sea'},'pritz-sea':{cost:60,n:'Chartered voyage south'},'bayam-sea':{cost:40,n:'Pirate ship south'}});
travel=function(k){if(k===G.region)return;const r=route(G.region,k);if(!r){toast(`No direct way there from ${REGIONS[G.region].n}.${overseas(k)?' Ships leave from Pritz Harbor.':''}`);return;}
 if(overseas(k)&&!seaOpen())return;
 if(overseas(k)&&partySeq()>8&&TRV!==k){TRV=k;toast(`<b style="color:#e8a49a">${REGIONS[k].n} is Sequence 8 country.</b> Click again to sail anyway.`);page();return;}TRV=null;
 if(!can(r.cost)){toast('Not enough money.');return;}G.money-=r.cost;G.region=k;if(k==='pritz')G.flags.seaOpen=1;save();toast(`You arrive in ${REGIONS[k].n}.`);page('explore');};
let TRV=null;
// map: Loen first; the seas stay in fog until you reach the coast
Object.assign(REGIONS.sea,{x:58,y:132});Object.assign(REGIONS.bayam,{x:150,y:88});
MAPTOWNS.splice(0,MAPTOWNS.length,['Constant',22,35],['Enmat Harbor',87,60],['Stoen',77,52],['Winter County',55,18],['Desi County',35,104]);
MAPWAY.splice(0,MAPWAY.length,['tingen','backlund',[[66,62],[64,72],[63,80]]],['backlund','pritz',[[68,92]]],['pritz','bayam',[[100,94],[125,90]]],['pritz','sea',[[84,108],[78,124]]],['bayam','sea',[[140,110],[100,128]]]);
const MAPH2=140;
const _drawMapV10b=drawMap;drawMap=function(id){const c=$(id);if(!c)return;_drawMapV10b(id);const d=devicePixelRatio||1,cp=Math.max(1,Math.round(4*d));
 // extend south for the Berserk Sea
 const img=c.getContext('2d').getImageData(0,0,c.width,c.height);c.height=MAPH2*cp;c.style.height=c.height/d+'px';const x=c.getContext('2d');x.putImageData(img,0,0);
 const P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 P(0,MAPH,MAPW,MAPH2-MAPH,'#0c1016');for(let y=MAPH;y<MAPH2;y+=3)for(let X=(y*7)%11;X<MAPW;X+=11+(y*X)%7)P(X,y,'#152030',3,1);
 // repaint the old eastern storm band as calm Sonia Sea
 for(let y=0;y<MAPH;y++)for(let X=170;X<MAPW;X++){const h=(X*31+y*17)%71;if(h===0||h===7)P(X,y,'#0c1016',2,1);}
 x.fillStyle='#0c1016';x.fillRect(190*cp,32*cp,60*cp,10*cp);
 for(let y=124;y<MAPH2;y++)for(let X=0;X<MAPW;X++){const h=(X*31+y*17)%23;if(h===0)P(X,y,'#3a1a24',2,1);else if(h<3)P(X,y,'#1e1418');}
 x.fillStyle='#5a3040';x.font=`${Math.round(cp*3)}px Georgia,serif`;x.textAlign='center';x.fillText('BERSERK SEA',150*cp,134*cp);
 if(!seaOpen()){// sea fog over everything past the coast
  for(let y=0;y<MAPH2;y++)for(let X=0;X<MAPW;X++){const inLoen=X<103&&y<120&&(LOEN[y]||'')[X]&&LOEN[y][X]!=='.';if(inLoen)continue;if(X<112&&y<118)continue;P(X,y,(X*7+y*13)%17===0?'#15141a':'#0b0b0e');}
  x.fillStyle='#4a4652';x.font=`${Math.round(cp*3)}px Georgia,serif`;x.fillText('Uncharted. Ships leave from Pritz Harbor.',180*cp,80*cp);}};
const _pMapV10b=pMap;pMap=function(){const save_=MAPH;let h=_pMapV10b();
 const open=seaOpen();h=h.replace(/<div class="node [^"]*" style="left:[^"]*" onclick="travel\('(bayam|sea)'\)">[\s\S]*?<\/div><\/div>/g,m=>open?m:'');
 h=h.replace(/top:([\d.]+)%/g,(m,v)=>`top:${(+v*MAPH/MAPH2).toFixed(3)}%`);
 // rebuild the travel cards: only places you know, with direct routes
 const nodes=Object.entries(REGIONS).filter(([k])=>!overseas(k)||open);
 const cards=`<div class="grid3" style="margin-top:12px">${nodes.map(([k,r])=>{const rt=route(G.region,k),risky=overseas(k)&&partySeq()>8;
  return `<div class="box"><b>${r.n}</b> <span class="small">· ${overseas(k)?'overseas':'Loen'}</span><p class="small">${r.d}</p>${G.region===k?'<p class="small">You are here.</p>':rt?`<button style="margin-top:6px" class="${TRV===k?'gold':''}" onclick="travel('${k}')" ${!can(rt.cost)?'disabled':''}>${rt.n} · ${cash(rt.cost)}</button>${risky?'<p class="small" style="color:#e8a49a">Sequence 8 dangers.</p>':''}`:`<p class="small">${overseas(k)?'Ships leave from Pritz Harbor.':'No direct route from here.'}</p>`}</div>`;}).join('')}</div>`;
 h=h.replace(/<div class="grid3" style="margin-top:12px">[\s\S]*$/,cards);
 return h.replace('Start in Loen. When you are strong enough, ships from Pritz Harbor go out to the islands and the open sea.',open?'Loen, and the seas past Pritz Harbor. Overseas is Sequence 8 country, but nobody stops you.':'Loen. Somewhere past Pritz Harbor are the islands and the open sea.');};

// ---------- every Seq 9 can be reached by an ordinary person (some take longer) ----------
Object.assign(VENUES.market_tingen.pool,{illusion:55,candlecore:85,shadowroot:60});
Object.assign(VENUES.market_sea.pool,{sunflower:50,sirenrock:70,serpentfeather:60});
if(MOBS.wraith){MOBS.wraith.drop=MOBS.wraith.drop||[];if(!MOBS.wraith.drop.some(d=>d[0]==='illusion'))MOBS.wraith.drop.push(['illusion',.3]);}
if(PEOPLE.aldous&&!PEOPLE.aldous.svc.some(s=>s.f==='vis9'))PEOPLE.aldous.svc.push({t:2,kind:'formula',f:'vis9',price:28});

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
 const F=FACS[f.id],p=F.path||me().path;const s=[9,8,7].find(s=>facF(p,s)&&!G.formulas[p+s]);
 if(p&&s){G.formulas[p+s]=1;knowPath(p);return `the ${PATHS[p].seq[seqIdx(s)]} formula`;}
 if(!F.path){const k=PK.find(k=>!G.formulas[k+9]);if(k){G.formulas[k+9]=1;knowPath(k);return `the ${PATHS[k].seq[0]} formula`;}}return null;}
function joinFac(id){const F=FACS[id];if(G.fac){toast(`Leave the ${FACS[G.fac.id].n} first.`);return;}if(!F.req())return;
 G.fac={id,rank:0,mi:0,base:G.kills[F.m[0].mob]||0};const g=facGift(G.fac);G.money+=0;save();
 toast(`<b style="color:${F.col}">You join the ${F.n}.</b> ${F.ranks[0]}.${g?` They give you ${g}.`:''}`);page();}
function leaveFac(){if(!G.fac)return;const F=FACS[G.fac.id];G.flags['left_'+G.fac.id]=1;delete G.fac;save();toast(F.kind==='evil'?'They let you go. For now.':`You hand back your badge. The ${F.n} won't take you again.`);page();}
const facMis=()=>{if(!G.fac)return null;return FACS[G.fac.id].m[G.fac.mi]||null;};
const facProg=()=>{const m=facMis();return m?Math.min(m.c,(G.kills[m.mob]||0)-G.fac.base):0;};
function facTurnIn(){const F=FACS[G.fac.id],m=facMis();if(!m||facProg()<m.c)return;const pay=[12,30,60][G.fac.mi]||20;G.money+=pay;G.fac.mi++;G.fac.rank=Math.min(F.ranks.length-1,G.fac.rank+1);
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
