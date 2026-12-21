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

