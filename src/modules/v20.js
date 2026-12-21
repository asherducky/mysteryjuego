// ======================= v20: map panel and routes, the seas, balance, sprites, text cleanup, contacts =======================
// ---------- new sprite models: dragon, treant/tree, flower ----------
Object.assign(MODELS,{
 dragon:(u,f)=>{const col=u.col,dk=shade(col,-.22),lt=shade(col,.25),v=u.v||'',nw=v.includes('nowing');
  const c=[Cp([18,24],[34,24],7,6,col),Cp([34,24],[44,19+(f?1:0)],4,1.2,col,{z:-1}),Cp([44,19+(f?1:0)],[49,15],1.2,.6,dk,{z:-1}),
   Cp([18,22],[10,12],3.6,2.6,col,{z:1}),Cp([9,11],[3,12],3.2,2.2,col,{z:2}),Cp([10,8],[13,3],1,.5,'#d8ccb0',{z:3}),Cp([7,8],[8,3],1,.5,'#d8ccb0',{z:3}),
   Cp([20,28],[18+f,36],2.2,1.6,dk,{z:-1}),Cp([24,28],[24-f,36],2.4,1.8,col,{z:2}),Cp([31,28],[31+f,36],2.2,1.6,dk,{z:-1}),Cp([35,27],[35-f,36],2.4,1.8,col,{z:2}),
   Cp([20,28],[33,28],3,2.5,lt,{z:1})];
  if(!nw){const wy=f?3:1;c.push(Cp([24,18],[30,wy],1.4,.8,dk,{z:-2}),Cp([30,wy],[44,8],1.2,.6,dk,{z:-2}),Cp([27,13],[37,9],4.5,2,shade(col,-.38),{z:-3}),Cp([26,17],[36,14],4.5,2,shade(col,-.38),{z:-3}));}
  return {w:51,h:38,lift:0,c,dots:[[5,10,u.eyec],[6,10,u.eyec],[1,13,'#e8e2d4'],[3,14,'#e8e2d4']]};},
 treant:(u,f)=>{const col=u.col,v=u.v||'',bark=v.includes('pale')?'#8a8a90':'#4a3424',root=v.includes('rooted'),sw=root?0:f;
  const c=[Cp([18,22],[18,44],6,7,bark),Cp([18,10],[18,10],9,9,col,{z:-2}),Cp([10,14],[10,14],6,6,shade(col,-.1),{z:-1}),Cp([26,14],[26,14],6,6,shade(col,-.15),{z:-3}),Cp([18,3],[18,3],5,5,shade(col,.15),{z:-1})];
  if(root)c.push(Cp([12,47],[6,51],2.4,1,bark,{z:1}),Cp([24,47],[30,51],2.4,1,bark,{z:1}),Cp([18,47],[18,51],3,2,shade(bark,-.2),{z:-1}));
  else c.push(Cp([14,44],[8+sw,51],2.4,1.4,bark,{z:1}),Cp([22,44],[28-sw,51],2.4,1.4,bark,{z:1}),Cp([13,24],[5,33+sw],2.2,1.2,bark,{z:2}),Cp([5,33+sw],[2,38+sw],1,.6,bark,{z:2}),Cp([23,24],[31,31-sw],2.2,1.2,shade(bark,-.15),{z:-1}));
  if(v.includes('priest'))c.push(Cp([18,30],[18,44],3,5,'#d8d0c0',{z:1}),Cp([16,34],[20,34],.8,.8,'#c9a24a',{z:2}));
  const dots=[[15,26,u.eyec],[21,26,u.eyec],[16,30,OUT],[17,30,OUT],[18,30,OUT],[19,30,OUT]];
  if(v.includes('chime'))for(const [x,y] of [[9,18],[13,20],[23,20],[27,18],[18,17]])dots.push([x,y,'#e8f0ff'],[x,y+1,'#a8b8d0']);
  if(v.includes('fruit'))for(const [x,y] of [[10,10],[22,6],[26,15],[14,15]])dots.push([x,y,'#ffd040'],[x+1,y,'#c89020']);
  return {w:36,h:52,lift:0,c,dots};},
 flower:(u,f)=>{const col=u.col,st='#2e4a26',c=[Cp([15,38],[15+(f?1:0),20],1.6,1.2,st),Cp([15,31],[7,26],2,.5,st,{z:1}),Cp([15,33],[23,28],2,.5,st,{z:-1}),Cp([15,15],[15,15],4,4,shade(col,-.35),{z:2})];
  for(let i=0;i<6;i++){const a=i*Math.PI/3+(f?.15:0);c.push(Cp([15,15],[15+Math.cos(a)*9,15+Math.sin(a)*9],3.2,2,i%2?col:shade(col,-.12),{z:1}));}
  return {w:30,h:40,lift:0,c,dots:[[14,14,u.eyec],[16,14,u.eyec],[15,17,OUT]]};}});
const RELOOK={minddragon:['dragon'],mdragon:['dragon'],salamander:['dragon','nowing'],treant:['treant','pale'],treantpriest:['treant','priest'],chimetree:['treant','rooted chime pale'],elderstree:['treant','rooted fruit'],
 shadowfl:['flower'],madgrass:['flower'],weepinfant:['flower'],corpseflower:['flower'],misfortcat:['hound']};
for(const [id,[m,v]] of Object.entries(RELOOK))if(MOBS[id]&&MOBS[id].look){MOBS[id].look.model=m==='hound'?undefined:m;if(m==='hound')MOBS[id].look.hound=1;if(v)MOBS[id].look.v=v;}
// ---------- Faceless: no longer a copy of Thousand Faces ----------
if(SKILLS.facelessstep)Object.assign(SKILLS.facelessstep,{tag:'Buff · Unseen',d:'You become nobody in particular. Unseen 2: foes can\'t pick you out, and you see their next move',st:{k:'unseen',v:2},also:{k:'sense',v:1}});
// ---------- balance ----------
if(ITEMS.knell)Object.assign(ITEMS.knell,{dmg:4,acc:80});
// thorns only bite things that touch you: guns don't
function thRanged(atk){const p=B&&B.P&&B.P[atk];if(!p||!p.m)return false;const w=ITEMS[p.m.weapon];return !!(w&&w.kind==='gun'&&CURSK&&/^(atk|sp_)/.test(CURSK));}
// Spirit cost: a share of max Spirit. Older (lower-Sequence) abilities get cheaper as you advance. 5% to 30%.
function skTier(m,id){const sk=m&&m.path&&PATHS[m.path]&&PATHS[m.path].sk;if(!sk)return null;const i=sk.findIndex(t=>t.includes(id));return i<0?null:9-i;}
function spPct(m,id,base){const t=skTier(m,id),gap=t==null?0:Math.max(0,t-m.seq);return Math.max(5,Math.min(30,base*2.5*Math.pow(.7,gap)));}
const _actorSkillsV20=actorSkills;actorSkills=function(){const r=_actorSkillsV20(),p=B.P[B.actor];if(!p)return r;
 return r.map(a=>{if(!a.sp||a.id==='atk'||/^use_/.test(a.id)||!SKILLS[a.id])return a;const pct=spPct(p.m,a.id,SKILLS[a.id].sp);return {...a,sp:Math.max(1,Math.round((p.msp||p.sp)*pct/100)),spPct:Math.round(pct)};});};
// prices climb with the Sequence: formulas and the ingredients of higher potions
const FMUL={9:1,8:2,7:4,6:8,5:16},MMUL={9:1,8:1.6,7:2.8,6:5,5:9};
const MATSEQ={};for(const [f,r] of Object.entries(RECIPE)){const s=+f.slice(-1);for(const k of [...Object.keys(r.main),r.extra])MATSEQ[k]=Math.min(MATSEQ[k]||9,s);}
for(const k in MATS){const m=/^c_[a-z]+(\d)$/.exec(k);if(m)MATSEQ[k]=+m[1];}
const _formulaRowV20=formulaRow;formulaRow=function(f,p){return _formulaRowV20(f,Math.round(p*(FMUL[+f.slice(-1)]||1)));};
const _buyTileV20=buyTile;buyTile=function(id,p,...a){if(MATS[id]&&MATSEQ[id]&&p)p=Math.round(p*(MMUL[MATSEQ[id]]||1));return _buyTileV20(id,p,...a);};
// rogue Beyonders are rare in the East Borough
{const l=LOC('backlund','east2');if(l)l.pool=['cultist','acolyte','shadowh','cultist','acolyte','shadowh','rogue'];}
// ---------- groups: harder to join, formulas only one step ahead ----------
Object.assign(FACS.night,{req:()=>(G.wr.tingen||0)>=6,rumor:'The Blackthorn Security Company hires people who have seen strange things. (Win 6 fights in Tingen.)'});
Object.assign(FACS.storm,{req:()=>(G.wr.pritz||0)>=5,rumor:'The Storm church at Pritz Harbor takes on volunteers who prove themselves. (Win 5 fights in Pritz Harbor.)'});
Object.assign(FACS.psy,{req:()=>(G.kills.larva||0)>=5&&G.wins>=20,rumor:'Khoy University\'s psychology seminar wants specimens and a steady nerve. (Defeat 5 Bewitching Larvae, win 20 fights.)'});
Object.assign(FACS.dem,{req:()=>trustOf('rouge')>=3,rumor:'Madame Rouge\'s club has a back room for her real guests. (Madame Rouge, trust 3.)'});
Object.assign(FACS.aurora,{req:()=>(G.kills.cultist||0)>=12,rumor:'The cultists you keep killing have noticed you. (Defeat 12 Cultists.)'});
FHEAR.psy=()=>G.wins>=12;FHOW.psy='Students whisper about a seminar at Khoy University that meets after midnight.';
facGift=function(f){const F=FACS[f.id];const p=F.path||(me()&&me().path);if(!p)return null;
 const m=G.party.find(x=>x.path===p&&!x.merc),s=(m?m.seq:10)-1;if(!F.path&&G.fac.mi<2)return null;
 if(s<6||!facF(p,s)||G.formulas[p+s])return null;G.formulas[p+s]=1;knowPath(p);return `the ${PATHS[p].seq[seqIdx(s)]} formula`;};
// ---------- the seas: Sonia Sea, Rorsted Archipelago, Bayam ----------
{const i=REGIONS.bayam.locs.findIndex(l=>l.id==='sonia');if(i>=0)REGIONS.sea.locs.unshift(REGIONS.bayam.locs.splice(i,1)[0]);}
Object.assign(REGIONS.sea,{n:'The Sonia Sea',d:'Cold water north-east of Loen. Sonia Island, pirate lanes, and whales the size of churches. Sequence 8 and 7 dangers.',x:120,y:46});
REGIONS.sea.locs.push({id:'beluga',n:'Sea of Beluga Whales',d:'Past the Gargas islands. The water sings at night.',pool:['elderlavos','abyssfish','siren','dolphin'],cnt:[2,3],scene:'reef',dz:7});
Object.assign(REGIONS.bayam,{d:'The City of Generosity, main port of the Rorsted Archipelago. Pirates, jungle and the Admiral\'s fortress. Sequence 7 dangers.',x:137,y:100});
REGIONS.rorsted={n:'Rorsted Archipelago',d:'The Spice Archipelago: hundreds of islands between Loen and Bayam. Colonial ports, reefs and pirates. Sequence 8 dangers.',x:113,y:104,hidden:0,weather:{rain:22,storm:14,fog:8},
 locs:[{id:'tiana',n:'Tiana Port',d:'A colonial port where the pirates drink next to the navy.',pool:['pirate','pirate8','parrot','honeyg'],cnt:[1,3],scene:'deck',dz:8},
  {id:'oravi',n:'Oravi Island',d:'Reefs and sea caves. Divers go down and come up wrong.',pool:['murloc','conch','serpentb','squid','mutant'],cnt:[2,3],scene:'reef',dz:8,wmob:{storm:'diver'}},
  {id:'dilynius',n:'Dilynius Shoals',d:'Black water south of the islands. Sharks are the friendly ones.',pool:['shark','elderlavos','mutant','abyssfish'],cnt:[2,3],scene:'reef',dz:7}],
 contacts:[],town:{sky:'#344a50',bld:['#5a4a30','#4a3a2a','#5a4030','#40402a','#4a3828'],port:1}};
MENTORS.rorsted=MENTORS.sea||MENTORS.pritz;MENTORS.bayam=MENTORS.bayam||MENTORS.sea||MENTORS.pritz;
REGIONS.hornacis.notown=1;
for(const k in ROUTES)if(/sea|bayam|rorsted/.test(k))delete ROUTES[k];
Object.assign(ROUTES,{'pritz-sea':{cost:50,n:'Ship north-east to Sonia Island'},'pritz-rorsted':{cost:45,n:'Liner to Tiana Port'},'rorsted-bayam':{cost:12,n:'Island hopper'},'sea-rorsted':{cost:30,n:'Pirate lanes south'}});
// indirect routes: go through the places in between, paying each leg
const DIRECT={};for(const [k,v] of Object.entries(ROUTES))if(!v.via)DIRECT[k]=v;
function rebuildRoutes(){for(const k in ROUTES)if(ROUTES[k].via)delete ROUTES[k];const ks=Object.keys(REGIONS).filter(k=>!hiddenR(k)),D=(a,b)=>DIRECT[a+'-'+b]||DIRECT[b+'-'+a];
 for(const a of ks){const dist={[a]:0},prev={},todo=new Set(ks);while(todo.size){let u=null;for(const k of todo)if(dist[k]!=null&&(u==null||dist[k]<dist[u]))u=k;if(u==null)break;todo.delete(u);
   for(const b of ks){const r=D(u,b);if(!r||!todo.has(b))continue;const nd=dist[u]+r.cost;if(dist[b]==null||nd<dist[b]){dist[b]=nd;prev[b]=u;}}}
  for(const b of ks){if(b===a||D(a,b)||dist[b]==null)continue;const path=[b];while(prev[path[0]]&&prev[path[0]]!==a)path.unshift(prev[path[0]]);path.pop();
   if(!ROUTES[b+'-'+a])ROUTES[a+'-'+b]={cost:dist[b],n:'Via '+path.map(k=>REGIONS[k].n).join(', '),via:path};}}}
rebuildRoutes();
let TRAVELLED=0;
const _travelV20=travel;travel=function(k){const r=route(G.region,k);if(r&&r.via&&r.via.includes('pritz'))G.flags.seaOpen=1;const from=G.region;TRAVELLED=1;try{_travelV20(k);}finally{TRAVELLED=0;}if(G.region!==from)MAPSEL=G.region;};
const _pageV20=page;page=function(t){if(TRAVELLED&&t==='explore')t='map';const r=_pageV20(t);try{cleanTxt();}catch(e){}return r;};
// Hornacis has no town: just the mountains
const _pExploreV20=pExplore;pExplore=function(){let h=_pExploreV20();if(REGIONS[G.region]&&REGIONS[G.region].notown)h=h.replace(/<div class="box click" style="margin-top:12px;padding:0;overflow:hidden;position:relative" onclick="page\('town'\)">[\s\S]*?<button class="gold" style="margin-left:auto">Enter<\/button><\/div><\/div>/,'');return h;};
// ---------- the map: click a place, see what you know about it ----------
let MAPSEL=null;
const _drawMapV20=drawMap;drawMap=function(id){_drawMapV20(id);const c=$(id);if(!c)return;const cp=c.width/MW,x=c.getContext('2d'),P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 const isle=(X,Y,r,seed)=>{for(let dy=-r;dy<=r;dy++)for(let dx=-r-2;dx<=r+2;dx++){const n=((X+dx)*7+(Y+dy)*13+seed)%5;if(dx*dx/((r+2)*(r+2))+dy*dy/(r*r)<=1-(n===0?.25:0))P(X+dx,Y+dy,Math.abs(dy)===r||Math.abs(dx)>=r+1?'#8aa860':'#2c4226');}};
 if(!hiddenR('sea')){isle(122,44,4,1);isle(130,40,2,3);}
 if(!hiddenR('rorsted'))for(const [a,b,r] of [[108,104,2],[114,107,1],[118,102,2],[124,108,1],[103,108,1]])isle(a,b,r,a);
 c.style.width='100%';c.style.height='auto';if(!hiddenR('bayam')){isle(137,100,3,7);isle(142,104,1,2);}
 const lane=(pts,col)=>{let k=0;for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let j=0;j<n;j++)if((k++)%3<2)P(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n),col);}};
 const R=k=>[REGIONS[k].x,REGIONS[k].y];
 if(!hiddenR('sea'))lane([R('pritz'),[90,86],[104,64],R('sea')],'#7ab0d8');if(!hiddenR('rorsted'))lane([R('pritz'),[94,102],R('rorsted')],'#7ab0d8');
 if(!hiddenR('bayam'))lane([R('rorsted'),[126,104],R('bayam')],'#7ab0d8');if(!hiddenR('sea')&&!hiddenR('rorsted'))lane([R('sea'),[118,80],R('rorsted')],'#5a90b8');};
function regStats(k){const r=REGIONS[k],ls=r.locs||[];const open=ls.filter(l=>locState(l)==='open');
 const mobs=[...new Set(ls.flatMap(l=>[...(l.pool||[]),...Object.values(l.wmob||{})]))].filter(m=>MOBS[m]&&!MOBS[m].path);
 const bossL=ls.filter(l=>l.boss&&l.boss.length),raids=Object.values(typeof RAIDS!=='undefined'?RAIDS:{}).filter(R=>R.where===k&&G.flags[R.lead]);
 const con=(r.contacts||[]).filter(c=>CONTACTS[c]);
 return {areas:[open.length,ls.length],mobs:[mobs.filter(m=>G.seen[m]).length,mobs.length],boss:[bossL.filter(l=>G.locw[l.id]).length,bossL.length],con:[con.filter(c=>G.met[c]).length,con.length],wins:G.wr[k]||0};}
const frac=([a,b])=>`<span style="color:${b&&a>=b?'var(--gold)':'#8d8697'}">${a}/${b}</span>`;
pMap=function(){AFTER.push(()=>drawMap('wmap'));const nodes=Object.entries(REGIONS).filter(([k])=>!hiddenR(k));if(!MAPSEL||!REGIONS[MAPSEL]||hiddenR(MAPSEL))MAPSEL=G.region;
 const pos=(X,y)=>`left:${X/MW*100}%;top:${y/MH*100}%`,k=MAPSEL,r=REGIONS[k],rt=route(G.region,k),S=regStats(k);
 const wx=Object.entries(r.weather||{}).map(([w])=>WEATHER[w]?WEATHER[w].n:w).join(', ');
 const port=k==='pritz'?`<p class="small" style="margin-top:8px;color:#7ab0d8">Ships to the Sonia Sea and the Rorsted Archipelago leave from the docks here. Captains only take Sequence 8 and up.</p>`:'';
 const go=G.region===k?'<p class="small" style="margin-top:8px">You are here.</p>':rt?`<button class="gold" style="margin-top:10px;width:100%" onclick="travel('${k}')" ${!passFree(k)&&!can(rt.cost)?'disabled':''}>${rt.n} · ${passFree(k)?'Free (Loen Rail Pass)':cash(rt.cost)}</button>`:'<p class="small" style="margin-top:8px">No way there from here.</p>';
 const row=(l,v)=>`<div class="item" style="padding:5px 0"><span class="small">${l}</span><span>${v}</span></div>`;
 return `<h2>Map</h2><div style="display:flex;gap:14px;align-items:flex-start;margin-top:12px">
 <div style="position:relative;display:inline-block;border:1px solid var(--line);line-height:0;flex:1 1 0;min-width:0;max-width:750px"><canvas id="wmap" width="${MW*5}" height="${MH*5}"></canvas>
 ${MAPTOWNS.map(([n,X,y])=>`<div style="position:absolute;${pos(X,y)};transform:translate(6px,-50%);font-size:11px;line-height:1;color:#c8d0b8;opacity:.75;pointer-events:none;white-space:nowrap;text-shadow:0 1px 2px #000">${n}</div>`).join('')}
 ${nodes.map(([q,R])=>`<div class="node ${G.region===q?'here':''}" style="${pos(R.x,R.y)};line-height:1.3" onclick="MAPSEL='${q}';page()"><div class="dot" ${MAPSEL===q?'style="border-color:var(--gold);background:#c9a24a55"':''}></div><div class="lab" ${MAPSEL===q?'style="color:var(--gold)"':''}>${R.n}${G.region===q?' · here':''}</div></div>`).join('')}</div>
 <div class="box" style="flex:0 0 290px"><b style="font-size:17px;color:#c9a24a">${r.n}</b><p class="small" style="margin-top:4px">${r.d}</p>${port}
  <div style="margin-top:8px">${row('Contacts',frac(S.con))}${row('Monsters seen',frac(S.mobs))}${row('Bosses beaten',frac(S.boss))}${row('Areas found',frac(S.areas))}${row('Fights won',S.wins)}${wx?row('Weather',`<span class="small">${wx}</span>`):''}</div>${go}</div></div>`;};
// ---------- text cleanup ----------
const CUT=[/Hover to compare with what \S+ has on\. Click to equip\./,/ · next: [^<]*/,/More as they trust you\./,/\d+ more as trust grows\./,/People you know\. Trust grows from their quests, visits and gifts, and opens what they offer\./,
 /They would take you\./,/Open to you, if you leave your current group\./,/· more opens as you rank up/,/Up to 3 fight at once; up to \d+ can travel with you\. Beyonder allies come from deals at gatherings and stay for good\. Mercenaries work on contracts counted in fights\./,
 /Each potion needs its novel main ingredients \(or a matching Beyonder Characteristic\), Purified Water, and one monster drop\. You also need the formula\./,/Digest fully for a guaranteed advance\. Failing wastes the ingredients and half your digestion\./];
function cleanTxt(){const root=$('page');if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const hit=[];let n;while(n=w.nextNode())if(CUT.some(re=>re.test(n.nodeValue)))hit.push(n);
 for(const t of hit){let v=t.nodeValue;for(const re of CUT)v=v.replace(re,'');t.nodeValue=v;const el=t.parentElement;if(el&&!el.textContent.trim()&&!el.querySelector('button,img,canvas,input'))el.remove();}}
// churches and societies on the contacts page: a button with their name
const _pPeopleV20=pPeople;pPeople=function(){let h=_pPeopleV20();if(FACV)return h;
 h=h.replace(/<h3>Churches and secret societies<\/h3><div class="grid3">/,'<h3>Churches and secret societies</h3><div style="display:flex;flex-wrap:wrap;gap:6px">');
 return h.replace(/<div class="box click" onclick="FACV='(\w+)';page\(\)"[^>]*>[\s\S]*?<\/p><\/div>/g,(m0,k)=>{const F=FACS[k],mine=G.fac&&G.fac.id===k;return `<button onclick="FACV='${k}';page()" style="color:${F.col};${mine?`border-color:${F.col}`:''}">${F.n}${mine?` <span class="small">· ${F.ranks[G.fac.rank]}</span>`:''}</button>`;});};
// ---------- the parasite strikes at Sequence 6; a fellow victim wants revenge ----------
checkBetrayal=function(){if(!G||G.flags.betrayed||!G.met.varre||trustOf('varre')<2)return;if(!G.party.some(m=>m.path&&m.seq<=6))return;G.flags.betrayed=1;G.flags.raid_varre=1;
 const cands=Object.keys(G.formulas).filter(f=>{const s=+f.slice(-1);return G.party.some(m=>m.path&&f.startsWith(m.path)&&s<m.seq);});
 if(G.flags.suspect){toast('Mr. Varre smiles at you across his study, and you see the second shadow move. You were ready. He leaves with nothing.');G.stolen=null;}
 else{const f=cands.length?rand(cands):null;const money=Math.round(G.money*.4*12)/12;G.money-=money;if(f)delete G.formulas[f];G.stolen={money,f};
  toast(`Mr. Varre is gone. So is ${cash(money)}${f?` and your ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} formula`:''}. His study is empty, as if nobody ever lived there.`);}
 const T=REGIONS.tingen.contacts,i=T.indexOf('varre');if(i>=0)T.splice(i,1);save();};
if(G&&G.flags&&G.flags.betrayed){const T=REGIONS.tingen.contacts,i=T.indexOf('varre');if(i>=0)T.splice(i,1);}
// ---------- new contacts ----------
const NEWC={
 crane:{r:'backlund',c:{n:'Mrs. Lydia Crane',role:'Widow, Backlund',meet:'"A kind old gentleman with a warm study? He took my husband\'s fortune and half his mind. You too, then."',req:()=>!!G.flags.betrayed,hint:''},
  p:{at:'bar',look:{coat:'#1a1a22',trim:'#6a6a7a',hat:'none',hair:'#3a2a20',skin:'#e8ccb0',long:1,fem:1},likes:['lily','rose','sapphire'],
   bio:['A widow in black who keeps a scrapbook of newspaper cuttings about one man.','Elias Varre has had nine names in forty years. She found six of them.','She doesn\'t want him caught. She wants him gone.'],svc:[]},
  q:{cr1:{t:0,n:'Nine names',d:'Mrs. Crane has a list of the names Varre used. Someone in the East Borough sold him papers. Lean on them.',need:{kind:'win',loc:'east2',n:4},rw:{money:20,tp:4}},
   cr2:{t:1,after:'cr1',n:'His old hands',d:'Varre always leaves rogue Beyonders behind him, people he used up. Find the ones at the Backlund docks.',need:{kind:'kill',mob:'rogue8',n:3},rw:{money:35,tp:4}},
   cr3:{t:2,after:'cr2',n:'Where he sleeps',d:'The trail ends in the old catacombs under Backlund. He keeps a nest there.',need:{kind:'win',loc:'b6',n:3},rw:{money:60,tp:3,flags:['raid_revenge']},note:'Opens the revenge raid. You will need Sequence 5 to survive it.'}}},
 hoyt:{r:'tingen',c:{n:'Mr. Wendell Hoyt',role:'Apothecary, Tingen',meet:'A thin apothecary with stained fingers who notices exactly which jars you look at.',req:()=>true,hint:''},
  p:{at:'apoth',look:{coat:'#3a4a3a',trim:'#c8c0b0',hat:'none',hair:'#6a5a4a',skin:'#e8ccb0',long:1},likes:['mbflower','star','illusion'],
   bio:['He runs the apothecary and says very little.','Once he trusts you he shows you the drawer under the counter: he is a Beyonder, and he knows where ingredients come from.','Track a formula in the Potions menu, then ask him about it.'],svc:[]},
  q:{hy1:{t:0,n:'Fresh specimens',d:'He wants Bewitching Larvae from the outskirts, for tinctures.',need:{kind:'kill',mob:'larva',n:3},rw:{money:8,tp:4}},
   hy2:{t:1,after:'hy1',n:'A bad batch',d:'Someone in the Misty Woods is selling poisoned "Beyonder" herbs under his name.',need:{kind:'win',loc:'woods',n:3},rw:{money:16,tp:4}}}},
 hollis:{r:'pritz',c:{n:'Miss Ada Hollis',role:'Shipping clerk, Pritz Harbor',meet:'She books passage on every ship leaving Pritz, and knows which captains come back.',req:()=>true,hint:''},
  p:{at:'bar',look:{coat:'#2a3a4a',trim:'#d8ccb0',hat:'none',hair:'#8a5a2a',skin:'#f0d0b0',long:1,fem:1},likes:['watch','pendant','lavos'],
   bio:['Ships to the Sonia Sea and the Rorsted Archipelago sail from Pritz. Use the map.','No captain takes passengers below Sequence 8. Ordinary people don\'t come back.','She keeps a list of ships that never returned. It is long.'],svc:[]},
  q:{ah1:{t:0,n:'Rats on the docks',d:'Smugglers keep breaking into the shipping office.',need:{kind:'win',loc:'pdocks',n:3},rw:{money:15,tp:4}},
   ah2:{t:1,after:'ah1',n:'Ink in the water',d:'Lavos Squid foul the moorings. Clear them so the liners can dock.',need:{kind:'kill',mob:'squid',n:4},rw:{money:25,tp:4}}}},
 brine:{r:'pritz',c:{n:'Old Tobias Brine',role:'Pearl diver, Pritz Harbor',meet:'A diver with ruined ears and a pearl he swears talks to him.',req:()=>(G.wr.pritz||0)>=3,hint:''},
  p:{at:'bar',look:{coat:'#3a3a2a',trim:'#8a8a70',hat:'wide',hair:'#c8c8c8',skin:'#a87850',long:1},likes:['conch','lavos','manhal'],
   bio:['Forty years under the Tide Flats.','He saw a Murloc wearing a diving helmet once. He hasn\'t been down since.','The pearl talks louder near Bansy.'],svc:[]},
  q:{tb1:{t:0,n:'Down where it\'s dark',d:'Murlocs nest under his old diving spot.',need:{kind:'kill',mob:'murloc',n:4},rw:{money:18,tp:4}},
   tb2:{t:1,after:'tb1',n:'The flats at low tide',d:'Clear the Tide Flats so he can dive one last time.',need:{kind:'win',loc:'pflats',n:3},rw:{money:28,tp:4}}}},
 amaya:{r:'bayam',c:{n:'Amaya',role:'Herbalist, Bayam',meet:'She sells jungle herbs from a stall and knows which ones are Beyonder ingredients.',req:()=>(G.wr.bayam||0)>=2,hint:''},
  p:{at:'bar',look:{coat:'#4a5a2a',trim:'#e0c060',hat:'none',hair:'#1a1a1a',skin:'#8a5a3a',long:1,fem:1},likes:['salamander','eldersfruit','sunflower'],
   bio:['Born in Bayam, trained by a Loen doctor, trusts neither.','She pays well for what the jungle grows on its dead.','She has seen the Sphinx in the rain. She doesn\'t talk about it.'],svc:[]},
  q:{am1:{t:0,n:'Panther pelts',d:'Black Panthers keep killing her gatherers.',need:{kind:'kill',mob:'panther',n:3},rw:{money:30,tp:4}},
   am2:{t:1,after:'am1',n:'Into the green',d:'Escort her gatherers through the Jungle Edge.',need:{kind:'win',loc:'jungle',n:3},rw:{money:45,tp:4}}}},
 kettle:{r:'bayam',c:{n:'Kettle',role:'Informant, Bayam',meet:'A boy of maybe fourteen who sells secrets by the ounce.',req:()=>(G.wr.bayam||0)>=1,hint:''},
  p:{at:'bar',look:{coat:'#5a4a30',trim:'#a08060',hat:'cap',hair:'#2a1a10',skin:'#a87850'},likes:['coin','watch','sapphire'],
   bio:['Nobody knows his real name.','He works for every crew and none of them.','He wants a ticket to Backlund and a new name.'],svc:[]},
  q:{kt1:{t:0,n:'Loose lips',d:'Pirate Beyonders found out he talks. Deal with them first.',need:{kind:'kill',mob:'pirate8',n:3},rw:{money:35,tp:4}},
   kt2:{t:1,after:'kt1',n:'The harbour at night',d:'Keep the harbour quiet while he moves a crate.',need:{kind:'win',loc:'bayport',n:4},rw:{money:50,tp:4}}}}};
for(const [k,o] of Object.entries(NEWC)){CONTACTS[k]={offers:[],...o.c};PEOPLE[k]=o.p;if(!REGIONS[o.r].contacts.includes(k))REGIONS[o.r].contacts.push(k);for(const [q,Q] of Object.entries(o.q))QUESTS[q]={by:k,...Q};}
// meet the apothecary by visiting his shop in Tingen
const _pApothV20=pApoth;pApoth=function(){if(G.region==='tingen'&&!G.met.hoyt){G.met.hoyt=1;save();setTimeout(()=>toast(`You met ${CONTACTS.hoyt.n}. ${CONTACTS.hoyt.meet}`),200);}return _pApothV20();};
// ingredient sources: only what Mr. Hoyt has told you
const _matWhereV20=matWhere;matWhere=function(k){if(k==='water'||(G.mwk&&G.mwk[k]))return _matWhereV20(k);return '<span style="opacity:.6">Unknown. Track the formula and ask an apothecary.</span>';};
function trackF(f){G.track=G.track===f?null:f;save();page();}
const _pPotionV20=pPotion;pPotion=function(){let h=_pPotionV20();return h.replace(/onclick="drink\('([a-z]+\d)'\)">Drink<\/button>/g,(m0,f)=>`${m0} <button style="margin-top:10px" ${G.track===f?'class="gold"':''} onclick="trackF('${f}')">${G.track===f?'Tracked':'Track'}</button>`);};
function askHoyt(){const f=G.track,r=RECIPE[f];if(!r||!can(2))return;G.money-=2;G.mwk=G.mwk||{};for(const k of [...Object.keys(r.main),r.extra,'c_'+f])G.mwk[k]=1;save();
 toast(`Mr. Hoyt writes on a slip of paper: where to find each ingredient of the ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} potion. It's in your Potions menu now.`);page();}
const _pContactV20=pContact;pContact=function(){let h=_pContactV20();if(CON!=='hoyt')return h;const t=trustOf('hoyt'),f=G.track,r=f&&RECIPE[f];
 const nm=f?PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]:'';const told=r&&[...Object.keys(r.main),r.extra].every(k=>G.mwk&&G.mwk[k]);
 const box=t<1?`<div class="box" style="margin-top:12px"><b>Under the counter</b><p class="small">He doesn't trust you yet.</p></div>`
  :`<div class="box" style="margin-top:12px"><b>Ask about ingredients</b>${f?`<p class="small">Tracking: ${nm}${told?' · he already told you':''}</p><button ${!told&&can(2)?'':'disabled'} onclick="askHoyt()">Ask about the ${nm} potion · ${cash(2)}</button>`:'<p class="small">Track a formula in the Potions menu first.</p>'}</div>`;
 const i=h.lastIndexOf('</div>');return h.slice(0,i)+box+h.slice(i);};
// ---------- the revenge raid: Sequence 5 only ----------
RAIDS.revenge={n:'The Parasite\'s Nest',where:'backlund',boss:'varre',scene:'chapel',lead:'raid_revenge',d:'Elias Varre, in the nest under Backlund. This time you can kill him, if you are strong enough. Sequence 5 needed.',rw:{money:400},needSeq:5};
const _raidFightV20=raidFight;raidFight=function(id,nm){const R=RAIDS[id];if(R&&R.needSeq&&!G.party.some(m=>m.path&&m.seq<=R.needSeq)){toast(`Nobody in your party would survive this yet. (Sequence ${R.needSeq})`);return;}return _raidFightV20(id,nm);};
// ---------- debug menu: everything new ----------
const _drawDebugV20=drawDebug;drawDebug=function(){_drawDebugV20();const d=$('dbg');if(!d||d.querySelector('.v20'))return;const b=(t,c)=>`<button onclick="${c};save();page()">${t}</button>`;
 d.insertAdjacentHTML('beforeend',`<div class="v20" style="margin-top:8px"><b style="color:#c9a24a">v18–v20</b><div class="dg">
 ${b('Unlock all raids',"for(const R of Object.values(RAIDS))G.flags[R.lead]=1")}${b('Reset raid week',"for(const k in (G.raid||{}))G.raid[k].wk=0")}
 ${b('Varre betrays now',"G.met.varre=1;G.tp.varre=Math.max(G.tp.varre||0,6);G.flags.betrayed=0;const m=G.party.find(x=>x.path);if(m&&m.seq>6)m.seq=6;checkBetrayal()")}${b('Set suspect',"G.flags.suspect=1")}
 ${b('Know all ingredient sources',"G.mwk={};for(const k in MATS)G.mwk[k]=1")}${b('Meet new contacts',"for(const k in NEWC)G.met[k]=1")}
 ${b('Open the seas',"G.flags.seaOpen=1")}${b('Go to Sonia Sea',"G.region='sea'")}${b('Go to Rorsted',"G.region='rorsted'")}${b('Go to Bayam',"G.region='bayam'")}
 ${b('Join any group (reqs off)',"for(const F of Object.values(FACS))F.req=()=>true")}${b('+500 soli',"G.money+=500")}</div></div>`);};

