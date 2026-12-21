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
Object.assign(REGIONS.bayam,{d:'The City of Generosity, on the Rorsted islands south of Loen. Pirates, jungle and the Admiral\'s fortress. Sequence 7 dangers.',x:137,y:100});
REGIONS.bayam.locs.push({id:'oravi',n:'Oravi Island',d:'Reefs and sea caves. Divers go down and come up wrong.',pool:['murloc','conch','serpentb','squid','mutant'],cnt:[2,3],scene:'reef',dz:8,wmob:{storm:'diver'}},{id:'dilynius',n:'Dilynius Shoals',d:'Black water south of the islands. Sharks are the friendly ones.',pool:['shark','elderlavos','mutant','abyssfish'],cnt:[2,3],scene:'reef',dz:7});
MENTORS.bayam=MENTORS.bayam||MENTORS.sea||MENTORS.pritz;
REGIONS.hornacis.notown=1;
for(const k in ROUTES)if(/sea|bayam|rorsted/.test(k))delete ROUTES[k];
Object.assign(ROUTES,{'pritz-bayam':{cost:40,n:'Liner from Pritz Harbor'},'bayam-sea':{cost:35,n:'North-east along the pirate lanes'}});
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
