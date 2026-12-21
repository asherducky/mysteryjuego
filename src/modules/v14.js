// ======================= v14: vaguer ingredient hints, hidden locked areas, Seq 6 zone unlocks =======================
// Seq 6 zones open through what you've done, not by being listed
const SIX={t6:()=>(G.kills.warden||0)>=1,b6:()=>(G.kills.mdragon||0)>=1,p6:()=>(G.wr.pritz||0)>=8,h6:()=>(G.locw.hdeep||0)>=4};
for(const r of Object.values(REGIONS))for(const l of r.locs)if(SIX[l.id]){l.open=SIX[l.id];delete l.rev;}
const SIXHOW={t6:'The Nighthawks seal a vault below Raphael Cemetery. You only hear of it once the Grave Warden is gone.',b6:'Past the Mirror Dragon\'s ruin, the old stairs keep going down.',p6:'Sailors in Pritz finally tell you why nobody docks at Bansy any more.',h6:'In the Sunken Temple, a stair climbs up through the mountain to the summit.'};
// locked areas are hidden outright; you get a note when one opens
locState=function(l){if(!l.open&&!l.rev)return 'open';if(l.open&&l.open())return 'open';if(l.rev&&partySeq()<=l.rev)return 'open';return 'hidden';};
function newAreas(){if(!G||!G.party)return;if(!G.locSeen){G.locSeen={};for(const r of Object.values(REGIONS))for(const l of r.locs)if(locState(l)==='open')G.locSeen[l.id]=1;return;}const fresh=[];for(const [rk,r] of Object.entries(REGIONS)){if(r.hidden)continue;for(const l of r.locs){if(locState(l)!=='open'||G.locSeen[l.id])continue;G.locSeen[l.id]=1;if(l.open||l.rev)fresh.push([l,r]);}}
 for(const [l,r] of fresh.slice(0,3))setTimeout(()=>toast(`<b>New area: ${l.n}</b> (${r.n}). ${SIXHOW[l.id]||''}`),300);if(fresh.length)save();}
const _pageV14=page;page=function(){const r=_pageV14.apply(this,arguments);try{newAreas();}catch(e){}return r;};
// ingredient hints: names only once you've seen the creature or the shop, no drop rates, no hidden places
matWhere=function(k){const out=new Set();if(k==='water')return 'Apothecary, any town';
 for(const [id,M] of Object.entries(MOBS)){if(!(M.drop||[]).some(x=>x[0]===k))continue;
  for(const [rk,r] of Object.entries(REGIONS)){if(r.hidden)continue;const ls=r.locs.filter(l=>(l.pool||[]).includes(id)||(l.boss||[]).includes(id)||Object.values(l.wmob||{}).includes(id));if(!ls.length)continue;
   const known=ls.filter(l=>locState(l)==='open');if(G.seen[id]&&known.length)out.add(`${M.n} · ${known.map(l=>l.n).join(', ')}`);else out.add(`Something in ${r.n} carries it`);}}
 for(const [v,V] of Object.entries(VENUES))if(V.pool&&V.pool[k]!=null&&!hiddenR(V.region))out.add(G.unlocked[v]?`${V.n} · ${cashT(V.pool[k])}`:`Someone in ${REGIONS[V.region].n} sells it`);
 if(G.fac){const st=facStore(FACS[G.fac.id]).find(([m])=>m===k);if(st)out.add(`${FACS[G.fac.id].n} store · ${cashT(st[1])}`);}
 return out.size?[...out].join('<br>'):'Nobody you know of has it.';};
// a venue shows at most 6 of its formulas, changing with each restock
function formStock(k){const all=Object.entries(VENUES[k].formulas||{});if(all.length<=6)return all;const r=seeded(hashS(k+'f')+rotation()*173),a=all.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,6);}
// ---- the Loen Rail Pass: a favour for Mr. Hale makes travel inside Loen free ----
const passFree=k=>!!(G&&G.flags&&G.flags.pass&&LOEN_R.includes(k)&&LOEN_R.includes(G.region));
const _travelPass=travel;travel=function(k){if(!passFree(k))return _travelPass(k);const r=route(G.region,k);if(!r)return _travelPass(k);
 const m=G.money;G.money+=r.cost;const from=G.region;_travelPass(k);if(G.region===from)G.money=m;else{G.money=m;save();toast(`You arrive in ${REGIONS[k].n}. The Rail Pass covers it.`);}};
Object.assign(QUESTS,{hl1:{by:'hale',t:1,n:'A witness who won\'t talk',d:'"A client\'s witness is hiding in the East Borough, and the cultists there are keeping him quiet. Clear them out. The Loen Rail Company owes me a favour, and you could use it."',need:{kind:'win',loc:'east2',n:4},rw:{money:10,tp:3,flags:['pass']},note:'Reward: a Loen Rail Pass. Free travel anywhere inside Loen.'}});
