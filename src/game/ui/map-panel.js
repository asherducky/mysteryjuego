// ---------- the map: click a place, see what you know about it ----------
let MAPSEL=null;
const _drawMapV20=drawMap;drawMap=function(id){_drawMapV20(id);const c=$(id);if(!c)return;const cp=c.width/MW,x=c.getContext('2d'),P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 const isle=(X,Y,r,seed)=>{for(let dy=-r;dy<=r;dy++)for(let dx=-r-2;dx<=r+2;dx++){const n=((X+dx)*7+(Y+dy)*13+seed)%5;if(dx*dx/((r+2)*(r+2))+dy*dy/(r*r)<=1-(n===0?.25:0))P(X+dx,Y+dy,Math.abs(dy)===r||Math.abs(dx)>=r+1?'#8aa860':'#2c4226');}};
 if(!hiddenR('sea')){isle(122,44,4,1);isle(130,40,2,3);}
 c.style.width='100%';c.style.height='auto';if(!hiddenR('bayam')){isle(137,100,3,7);isle(142,104,1,2);}
 const lane=(pts,col)=>{let k=0;for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let j=0;j<n;j++)if((k++)%3<2)P(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n),col);}};
 const R=k=>[REGIONS[k].x,REGIONS[k].y];
 if(!hiddenR('bayam'))lane([R('pritz'),[96,104],[124,104],R('bayam')],'#7ab0d8');
 if(!hiddenR('sea')&&!hiddenR('bayam'))lane([R('bayam'),[142,84],[132,60],R('sea')],'#7ab0d8');};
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
