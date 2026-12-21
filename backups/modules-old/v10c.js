// ======================= v10c: Loen only (overseas shelved), Hornacis Mountains, green-and-blue map, groups you have to hear about =======================
// ---------- shelve overseas: data stays, for Sequence 6 later ----------
for(const k of ['bayam','sea']){REGIONS[k].hidden=1;REGIONS[k].later='Sequence 6';}
for(const k in ROUTES)if(/bayam|sea/.test(k))delete ROUTES[k];
const hiddenR=k=>!REGIONS[k]||REGIONS[k].hidden;
// ---------- Hornacis Mountains: the Intis border ----------
REGIONS.hornacis={n:'Hornacis Mountains',d:'The range on the Intis border. Smugglers\' roads, mountain beasts, and ruins the churches would rather nobody dug up. Sequence 8 and 7 dangers.',x:13,y:40,
 weather:{fog:12,rain:6,storm:5},
 locs:[{id:'hpass',n:'Hornacis Pass',d:'A smugglers\' road over the border. Bandit Beyonders and mountain beasts.',pool:['panther','raven','rogue8','prowler'].filter(m=>MOBS[m]),cnt:[2,3],scene:'marsh',dz:8,wmob:MOBS.treant?{fog:'treant'}:undefined},
       {id:'hruin',n:'Evernight Ruins',d:'What is left of a nation that worshipped the night. Its shadows still keep watch.',pool:['nshadow','hedgehog','salamander'].filter(m=>MOBS[m]),cnt:[2,3],scene:'chapel',dz:7}],
 contacts:[],town:{sky:'#38404a',bld:['#3a3834','#34302c','#3a3430','#30342e','#38342e'],fog:1}};
for(const l of REGIONS.hornacis.locs)if(!l.wmob)delete l.wmob;
MENTORS.hornacis=MENTORS.backlund;
Object.assign(ROUTES,{'tingen-hornacis':{cost:12,n:'Coach west through Sivellaus'},'backlund-hornacis':{cost:16,n:'Coach west'}});
LOEN_R.push('hornacis');
const _travelV10c=travel;travel=function(k){if(hiddenR(k)){toast('No ship will take you there yet.');return;}return _travelV10c(k);};
const _pageV10c=page;page=function(t){if(G&&hiddenR(G.region)){G.region='pritz';save();setTimeout(()=>toast('The overseas routes are closed for now. You are back in Pritz Harbor.'),50);}return _pageV10c(t);};

// ---------- the map: blue sea, dark green Loen ----------
const MW=150,MH=120;
MAPTOWNS.splice(0,MAPTOWNS.length,['Constant',22,35],['Enmat Harbor',87,60],['Stoen',77,52],['Winter County',55,18],['Desi County',35,104],['Awwa County',52,48]);
MAPWAY.splice(0,MAPWAY.length,['tingen','backlund',[[66,62],[64,72],[63,80]]],['backlund','pritz',[[68,92]]],['tingen','hornacis',[[54,50],[34,44],[20,41]]],['backlund','hornacis',[[50,84],[30,60],[16,46]]]);
drawMap=function(id){const c=$(id);if(!c)return;const d=devicePixelRatio||1,cp=Math.max(1,Math.round(5*d));c.width=MW*cp;c.height=MH*cp;c.style.width=c.width/d+'px';c.style.height=c.height/d+'px';
 const x=c.getContext('2d'),P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 const at=(X,y)=>(LOEN[y]||'')[X]||'.',land=(X,y)=>at(X,y)!=='.';
 // sea: deep blue, lighter near the coast, wave dashes
 P(0,0,MW,MH,'#1a3048');
 for(let y=0;y<MH;y++)for(let X=0;X<MW;X++){if(land(X,y))continue;let near=0;for(let r=1;r<=3&&!near;r++)if(land(X-r,y)||land(X+r,y)||land(X,y-r)||land(X,y+r))near=r;
  if(near===1)P(X,y,'#2a4a66');else if(near===2)P(X,y,'#234160');else if(near===3)P(X,y,'#1e3954');}
 for(let y=2;y<MH;y+=4)for(let X=(y*5)%9;X<MW;X+=9+(y*X)%5)if(!land(X,y)&&!land(X+2,y)&&!land(X,y-1))P(X,y,'#26425e',3,1);
 // land
 for(let y=0;y<MH;y++)for(let X=0;X<MW;X++){const v=at(X,y);if(v==='.')continue;
  const coast=!land(X-1,y)||!land(X+1,y)||!land(X,y-1)||!land(X,y+1);
  if(v==='f'){const fe=y<22?['#2c3a38','#30403c','#4a5a50']:['#3a3a28','#40402c','#5a5a3c'];const b=at(X-1,y)==='L'||at(X+1,y)==='L'||at(X,y-1)==='L'||at(X,y+1)==='L';
   P(X,y,coast?fe[2]:b?'#1c241a':(X*5+y*3)%13===0?fe[1]:fe[0]);continue;}
  const border=['f'].includes(at(X-1,y))||at(X+1,y)==='f'||at(X,y-1)==='f'||at(X,y+1)==='f';
  const n=(X*7+y*13)%17;P(X,y,coast?'#8aa860':border?'#c9a24a':n===0?'#3a5230':n<3?'#324a2a':'#2c4226');
  if(coast&&!land(X,y+1))P(X,y,'#6a8a48');}
 // hills and the Hornacis range
 for(const [hx,hy] of [[10,32],[14,36],[9,40],[13,44],[17,39],[18,33],[11,48],[20,45]]){for(let k=0;k<4;k++){P(hx-k,hy+k,'#5a5a4e',1,1);P(hx+k,hy+k,'#3a3a32',1,1);for(let j=-k+1;j<k;j++)P(hx+j,hy+k,'#48483e');}P(hx,hy,'#e8e4d8');P(hx-1,hy+1,'#c8c4b8');}
 for(const [hx,hy] of [[58,14],[62,16],[74,30],[78,28]]){P(hx-1,hy+1,'#46603a',3,1);P(hx,hy,'#52703e');}
 // Tussock river
 for(const [X,y] of [[69,52],[68,55],[67,58],[66,61],[66,64],[65,67],[65,70],[64,73],[64,76],[63,79],[63,82],[63,85],[64,88],[66,90],[68,92],[71,94],[74,95]])P(X,y,'#3a6a90');
 // routes
 for(const [a,b,pts] of MAPWAY){const A=REGIONS[a],Bq=REGIONS[b];if(!A||!Bq)continue;const L=[[A.x,A.y],...pts,[Bq.x,Bq.y]];let k=0;
  for(let i=0;i<L.length-1;i++){const [x0,y0]=L[i],[x1,y1]=L[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let j=0;j<n;j++)if((k++)%3<2)P(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n),b==='pritz'?'#7ab0d8':'#d8ccb0');}}
 for(const [n,X,y] of MAPTOWNS)P(X,y,'#d8ccb0');
 x.textAlign='center';x.fillStyle='#4a6a88';x.font=`italic ${Math.round(cp*3.4)}px Georgia,serif`;x.fillText('Sonia Sea',128*cp,70*cp);x.fillText('North Sea',95*cp,10*cp);
 x.fillStyle='#a8c080';x.font=`${Math.round(cp*5)}px Georgia,serif`;x.fillText('LOEN',42*cp,74*cp);
 x.fillStyle='#8a8a70';x.font=`${Math.round(cp*2.6)}px Georgia,serif`;x.fillText('FEYSAC',72*cp,5*cp);x.fillText('INTIS',8*cp,95*cp);
 // compass
 const cx=136,cy=104;P(cx,cy-5,'#c9a24a',1,11);P(cx-5,cy,'#c9a24a',11,1);P(cx,cy-6,'#e8e2d4');x.fillStyle='#c9a24a';x.font=`${Math.round(cp*2.6)}px Georgia,serif`;x.fillText('N',(cx+.5)*cp,(cy-7)*cp);
 // frame
 x.strokeStyle='#c9a24a55';x.lineWidth=Math.max(1,cp/2);x.strokeRect(cp,cp,(MW-2)*cp,(MH-2)*cp);};
pMap=function(){AFTER.push(()=>drawMap('wmap'));const nodes=Object.entries(REGIONS).filter(([k])=>!hiddenR(k));
 const pos=(X,y)=>`left:${X/MW*100}%;top:${y/MH*100}%`;
 return `<h2>Map</h2><p class="small">The Kingdom of Loen. Ships beyond the Sonia Sea come later.</p>
 <div style="position:relative;margin-top:12px;display:inline-block;border:1px solid var(--line);line-height:0"><canvas id="wmap" width="${MW*5}" height="${MH*5}"></canvas>
 ${MAPTOWNS.map(([n,X,y])=>`<div style="position:absolute;${pos(X,y)};transform:translate(6px,-50%);font-size:11px;line-height:1;color:#c8d0b8;opacity:.75;pointer-events:none;white-space:nowrap;text-shadow:0 1px 2px #000">${n}</div>`).join('')}
 ${nodes.map(([k,r])=>`<div class="node ${G.region===k?'here':''}" style="${pos(r.x,r.y)};line-height:1.3" onclick="travel('${k}')"><div class="dot"></div><div class="lab">${r.n}${G.region===k?' · you are here':''}</div></div>`).join('')}</div>
 <div class="grid2" style="margin-top:12px">${nodes.map(([k,r])=>{const rt=route(G.region,k);return `<div class="box"><b>${r.n}</b><p class="small">${r.d}</p>${G.region===k?'<p class="small">You are here.</p>':rt?`<button style="margin-top:6px" onclick="travel('${k}')" ${!can(rt.cost)?'disabled':''}>${rt.n} · ${cash(rt.cost)}</button>`:'<p class="small">No direct route from here.</p>'}</div>`;}).join('')}</div>`;};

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
 h=h.replace(/Joining gets you the [^.;]*?formula; each rank brings the next\./,`Each order you complete earns the next formula: ${PATHS[F.path]?[9,8,7].map(s=>PATHS[F.path].seq[seqIdx(s)]).join(', then '):''}.`).replace('They will give you a formula you are missing, and sell Beyonder Characteristics.','Each order earns a formula you are missing. They sell Beyonder Characteristics.');
 if(mine){const g=Object.entries(FGEAR[FACV]||{}).filter(([i])=>ITEMS[i]).filter((e,i)=>i<=G.fac.rank);
  if(g.length){const i=h.lastIndexOf('</div></div>');h=h.slice(0,i)+`<div style="margin-top:10px"><b>Gear</b><div class="inv">${g.map(([i,p])=>buyTile(i,p)).join('')}</div></div>`+h.slice(i);}
  const m=facMis();if(m){const p=F.path||me().path,s=[9,8,7].find(s=>p&&RECIPE[p+s]&&!G.formulas[p+s]);if(p&&s)h=h.replace('Report back</button>',`Report back</button><span class="small" style="margin-left:8px">Reward: the ${PATHS[p].seq[seqIdx(s)]} formula</span>`);}}
 return h;}
pPeople=function(){if(FACV&&FACS[FACV])return pFac2();FACV=null;const h=_pPeopleV10b.call(this);
 const known=Object.entries(FACS).filter(([k])=>G.heard&&G.heard[k]||(G.fac&&G.fac.id===k));if(!known.length)return h;
 const box=`<h3>Churches and secret societies</h3><div class="grid3">${known.map(([k,F])=>{const mine=G.fac&&G.fac.id===k;
  return `<div class="box click" onclick="FACV='${k}';page()" style="${mine?`border-color:${F.col}`:''}"><b style="color:${F.col}">${F.n}</b> <span class="small">· ${F.org}</span>
  <p class="small">${mine?`${F.ranks[G.fac.rank]}${facMis()&&facProg()>=facMis().c?' · <span style="color:#8ff0a0">orders done</span>':''}`:F.req()?(G.fac?'Open to you, if you leave your current group.':'They would take you.'):F.rumor}</p></div>`;}).join('')}</div>`;
 const i=h.indexOf('<h3');return i>0?h.slice(0,i)+box+h.slice(i):h+box;};
