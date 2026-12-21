// ---------- every Seq 9 can be reached by an ordinary person (some take longer) ----------
Object.assign(VENUES.market_tingen.pool,{illusion:55,candlecore:85,shadowroot:60});
Object.assign(VENUES.market_sea.pool,{sunflower:50,sirenrock:70,serpentfeather:60});
if(MOBS.wraith){MOBS.wraith.drop=MOBS.wraith.drop||[];if(!MOBS.wraith.drop.some(d=>d[0]==='illusion'))MOBS.wraith.drop.push(['illusion',.3]);}
if(PEOPLE.aldous&&!PEOPLE.aldous.svc.some(s=>s.f==='vis9'))PEOPLE.aldous.svc.push({t:2,kind:'formula',f:'vis9',price:28});

