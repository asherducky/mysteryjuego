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
if(SKILLS.facelessstep)Object.assign(SKILLS.facelessstep,{tag:'Heal · Unseen',d:'Wounds belong to a face, so you put on one that was never hurt. Heals you 24 HP · Unseen 2 · Evasion 1',heal:{hp:24},st:{k:'unseen',v:2},also:{k:'sense',v:1}});
