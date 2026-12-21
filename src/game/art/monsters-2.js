// ======================= v13: boss fights are boss-only, new creature models =======================
// ---- bosses fight alone (and get more HP to make up for it) ----
const _startFightV13=startFight;startFight=function(locId){const R=REGIONS[G.region],loc=typeof locId==='object'?locId:R.locs.find(l=>l.id===locId);
 if(loc&&loc.boss&&!loc.duel){const only=loc.boss.filter(x=>MOBS[x]&&MOBS[x].boss);if(only.length){const l2={...loc,boss:only};const r=_startFightV13(l2);
  if(B)for(const e of Object.values(B.E))if(e.boss){e.hp=e.max=Math.round(e.max*1.7);e.mind=e.mmax=Math.round(e.mmax*1.4);e.atk=Math.round(e.atk*1.15*10)/10;}if(B)render();return r;}}
 return _startFightV13(locId);};
// ---- new models (same capsule shading as every other creature; they face left) ----
Object.assign(MODELS,{
 ape:(u,f)=>{const col=u.col,dk=shade(col,-.18),fc=u.face||shade(col,.35),v=u.v||'';
  const c=[Cp([25,26],[26,35],2.6,2.2,dk,{z:-1}),Cp([31,25],[33,35],2.6,2.2,dk,{z:-1}),Cp([15,17],[30,21],7,8,col),Cp([31,19],[38,f?12:13],1.2,.7,dk,{z:-2}),
   Cp([10,14],[10,15],5,4.8,col,{z:2}),Cp([7,16],[7,17],3.2,2.8,fc,{z:3}),Cp([15,15],[10,33],2.8,2.4,col,{z:3}),Cp([20,15],[17,34],2.8,2.4,dk,{z:-1}),
   Cp([10,34],[9,34],2.6,2.4,shade(col,-.08),{z:4}),Cp([17,34.5],[16,34.5],2.4,2.2,dk,{z:-1})];
  if(v.includes('arms4'))c.push(Cp([17,21],[5,f?24:25],2.3,1.9,col,{z:5}),Cp([4,f?24:25],[4,f?24:25],2.2,2.2,shade(col,-.08),{z:5}),Cp([22,21],[12,26],2.3,1.9,dk,{z:-2}));
  return {w:40,h:37,lift:0,c,dots:[[6,15,u.eyec],[8,15,u.eyec],[6,16,OUT],[8,16,OUT]],lines:[[5,18,8,18,OUT],[12,10,15,9,shade(col,-.4)]]};},
 quad:(u,f)=>{const col=u.col,dk=shade(col,-.18),v=u.v||'',lg=f?1:0;
  const c=[Cp([14,22],[13+lg,33],2.7,2.3,col,{z:1}),Cp([20,22],[21-lg,33],2.7,2.3,dk,{z:-1}),Cp([31,22],[30-lg,33],2.7,2.3,col,{z:1}),Cp([36,21],[37+lg,33],2.7,2.3,dk,{z:-1}),
   Cp([15,16],[34,17],8,7,col),Cp([9,12],[6,16],4.6,4,col,{z:2}),Cp([39,14],[45,f?8:10],1,.6,dk,{z:-2})];
  const dots=[[5,14,u.eyec],[5,15,OUT]],lines=[];
  if(v.includes('horn'))c.push(Cp([3,14],[1,6],1.8,.5,'#e0d8c0',{z:3}),Cp([7,11],[7,8],1,.5,'#c8c0a8',{z:3}));
  if(v.includes('mane'))c.push(Cp([10,10],[12,18],5,4.5,shade(col,-.28),{z:1}),Cp([5,15],[5,16],2.6,2.4,u.face||'#d8b890',{z:3}));
  if(v.includes('wings'))c.push(f?Cp([20,11],[36,1],4,1.4,shade(col,.18),{z:3}):Cp([20,11],[37,5],4,1.4,shade(col,.18),{z:3}),Cp([24,12],[33,f?4:8],2,1,shade(col,.3),{z:4}));
  if(v.includes('horn'))lines.push([4,17,7,18,OUT]);
  return {w:48,h:35,lift:0,c,dots,lines};},
 yeti:(u,f)=>{const col=u.col,dk=shade(col,-.14),fc=shade(col,-.5);
  const c=[Cp([13,34],[13,41],3.3,3,dk,{z:-1}),Cp([22,34],[23,41],3.3,3,dk,{z:-1}),Cp([18,18],[18,30],10,9,col),Cp([14,9],[14,10],5.6,5,col,{z:2}),Cp([11,10],[11,11],3.2,2.8,fc,{z:3}),
   Cp([9,17],[6,f?31:32],3.6,4.2,col,{z:3}),Cp([27,17],[30,32],3.6,4.2,dk,{z:-1})];
  const dots=[[10,10,u.eyec],[12,10,u.eyec],[10,11,OUT],[12,11,OUT],[10,13,'#e8e2d4'],[12,13,'#e8e2d4']];for(let i=0;i<14;i++)dots.push([10+((i*7)%17),16+((i*5)%15),shade(col,.3)]);
  return {w:36,h:42,lift:0,c,dots,lines:[[9,12,13,12,OUT]]};},
 therian:(u,f)=>{const col=u.col,dk=shade(col,-.18),v=u.v||'',arm=v.includes('iron')?'#8a8a96':col,ar=v.includes('iron')?3.2:2.3;
  const c=[Cp([13,34],[12,47],2.5,2.1,dk,{z:-1}),Cp([19,34],[20,47],2.5,2.1,dk,{z:-1}),Cp([16,19],[16,33],5.8,4.6,col),Cp([14,11],[14,12],3.9,3.6,col,{z:2}),
   Cp([10,19],[7,f?32:33],ar,ar*.85,arm,{z:3}),Cp([22,19],[25,33],ar,ar*.85,shade(arm,-.15),{z:-1}),Cp([7,f?33:34],[7,f?33:34],ar,ar,shade(arm,.1),{z:4})];
  const lines=[],dots=[[12,11,u.eyec],[12,12,OUT]];
  if(v.includes('deer')){c.push(Cp([11,13],[7,15],1.8,1.2,col,{z:3}));lines.push([14,8,12,2,'#c8a880',1],[12,2,9,0,'#c8a880',1],[12,4,15,1,'#c8a880',1],[16,8,18,2,'#a88860',1],[18,2,21,0,'#a88860',1]);}
  if(v.includes('iron'))lines.push([8,22,6,30,'#c8c8d0'],[24,22,26,30,'#6a6a74']);
  if(v.includes('rags'))for(let i=0;i<6;i++)c.push(Cp([11+i*2,31],[10+i*2+(i%2?1:-1),37],1,.5,shade(col,-.3),{z:1}));
  return {w:30,h:48,lift:0,c,dots,lines};},
 asmann:(u,f)=>{const col=u.col,br=u.brain||'#d8a0b8';
  const c=[Cp([15,20],[15,36],5,8,col),Cp([15,11],[15,11],8,7,br,{z:2}),Cp([10,22],[4,f?33:32],1.6,.7,shade(col,-.2),{z:3}),Cp([20,22],[26,f?32:33],1.6,.7,shade(col,-.3),{z:-1})];
  for(let i=0;i<4;i++)c.push(Cp([10+i*3,36],[9+i*3+(f?1:-1)*(i%2?1:-1),42],1.5,.5,shade(col,-.15)));
  return {w:30,h:43,lift:6,c,lines:[[9,8,13,10,shade(br,-.4)],[14,5,16,9,shade(br,-.4)],[18,7,21,11,shade(br,-.4)],[11,13,15,12,shade(br,-.4)]],dots:[[11,16,u.eyec],[15,17,u.eyec],[19,16,u.eyec],[15,18,OUT]]};},
 spider:(u,f)=>{const col=u.col,dk=shade(col,-.2),v=u.v||'';const c=[Cp([30,10],[35,11],8,7,col),Cp([17,13],[19,13],5,4.5,col,{z:1}),Cp([11,14],[11,14],3.4,3,shade(col,.08),{z:2})];
  for(let i=0;i<4;i++){const kx=8+i*6,ky=3+(i%2),fx=3+i*7+((f+i)%2?1:-1);c.push(Cp([15+i*2,13],[kx,ky],1,.8,dk,{z:-1}),Cp([kx,ky],[fx,23],.9,.6,dk,{z:-1}));}
  const dots=[[9,13,u.eyec],[10,12,u.eyec],[11,13,u.eyec],[9,14,u.eyec],[8,16,'#e8e2d4']];
  if(v.includes('widow'))dots.push([33,14,'#d01020'],[34,14,'#d01020'],[33,15,'#ff3040'],[34,16,'#d01020'],[33,17,'#d01020'],[34,17,'#d01020']);
  return {w:44,h:24,lift:0,c,dots};}});
// sprite cache must know the variant
sprite=function(u,f){const key=[u.model,u.col,u.eyec,u.horn,u.bill,u.big,u.legs,u.shell,u.candles,u.v,u.face,u.brain,f].join('|');if(SPR[key])return SPR[key];
 const d=MODELS[u.model](u,f),g=paintGrid(d.w,d.h,d.c,{noise:.7,lines:d.lines,dots:d.dots});return SPR[key]={d,n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};
const ML=(id,o)=>{if(MOBS[id])MOBS[id].look={hound:1,...o};};
ML('snowman',{model:'yeti',col:'#d8e0e8',eyec:'#203040'});
ML('irontherian',{model:'therian',v:'iron',col:'#6a5a50',eyec:'#ffb040'});
ML('ruinwander',{model:'therian',v:'rags',col:'#5a4a3a',eyec:'#a0ffa0'});
ML('deertherian',{model:'therian',v:'deer',col:'#7a5a3a',eyec:'#ffffff'});
ML('landrhino',{model:'quad',v:'horn',col:'#8a8478',eyec:'#e0d0a0'});
ML('sphinx',{model:'quad',v:'mane wings',col:'#c8a870',face:'#e0c0a0',eyec:'#40a0ff'});
ML('asmann',{model:'asmann',col:'#3a2a4a',brain:'#d8a0b8',eyec:'#e0a0ff'});
ML('fourarmed',{model:'ape',v:'arms4',col:'#8a6a6a',face:'#c8a090',eyec:'#ff4040'});
ML('baboon',{model:'ape',col:'#7a5a40',face:'#e0c0a0',eyec:'#201010'});
ML('huntspider',{model:'spider',col:'#1a1418',eyec:'#ff2020'});
ML('blackwidow',{model:'spider',v:'widow',col:'#0e0c10',eyec:'#ff1030'});

// Folk of Rage: rebuilt at the same scale and shading as the other creatures (no navy limbs, no hat band, no dithered slabs)
MODELS.brute=(u,f)=>{const col=u.col,dk=shade(col,-.2),lg=shade(col,-.35),v='#ffb040';
 return {w:34,h:40,lift:0,
  c:[Cp([12,32],[11,39],2.6,2.2,lg,{z:-1}),Cp([21,32],[22,39],2.6,2.2,lg,{z:-1}),Cp([16,18],[17,30],7,5.5,col),
   Cp([9,16],[5,f?29:30],3.4,3.8,col,{z:3}),Cp([24,16],[28,30],3.4,3.8,dk,{z:-1}),Cp([5,f?31:32],[5,f?31:32],3.6,3.6,shade(col,.08),{z:4}),Cp([28,32],[28,32],3.4,3.4,dk,{z:-2}),
   Cp([14,10],[14,11],4.2,3.8,col,{z:2}),Cp([11,13],[11,13],2,1.6,shade(col,.15),{z:3})],
  lines:[[12,22,14,26,v],[19,21,18,25,v],[11,14,15,14,OUT]],
  dots:[[11,10,u.eyec],[13,10,u.eyec],[11,11,OUT],[13,11,OUT],[12,15,'#e8e2d4'],[14,15,'#e8e2d4']],
  live:[{k:'steam',x:9,y:12},{k:'steam',x:22,y:12},{k:'glow',x:16,y:24,c:v}]};};

