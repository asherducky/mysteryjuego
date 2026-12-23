// ======================= v55: the Amantha Mountains (Winter County, the Feysac border), Blizzard, two bosses, a 5th group rank =======================
// wiki: the Amantha range in Winter County borders the Feysac Empire. The Evernight Goddess's church keeps its headquarters there, the Cathedral of Serenity.
// ---- Blizzard ----
WEATHER.blizzard={n:'Blizzard',d:'Your party −15% hit · Mind drains without warm clothes · Fire +25% dmg'};
const _hitChance55=hitChance;hitChance=function(base,kind,tg,src){let c=_hitChance55(base,kind,tg,src);if(weather==='blizzard'&&src&&B&&B.P[src])c=Math.max(5,c-15);return c;};
const FIRE55=/fire|flame|burn|match|ember/i;
const _calc55=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc55(base,el,kind,tg,src,scale);if(weather==='blizzard'&&CURSK&&SKILLS[CURSK]&&FIRE55.test(SKILLS[CURSK].n+' '+(SKILLS[CURSK].vfx||''))){r.v=Math.round(r.v*1.25);r.sub=(r.sub?r.sub+' ':'')+'+25% blizzard fire';}return r;};
const SNOW=Array.from({length:140},()=>({x:Math.random()*1100,y:Math.random()*560,v:.6+Math.random()*1.6,s:Math.random()<.2?2:1}));
const _drawFX255=drawFX2;drawFX2=function(){if(weather==='blizzard'&&typeof X!=='undefined'&&MODE==='battle'){X.save();X.fillStyle='rgba(200,215,235,.10)';X.fillRect(0,0,2000,1000);X.fillStyle='rgba(240,246,255,.85)';
  for(const p of SNOW){p.y+=p.v;p.x-=p.v*2.2;if(p.y>560||p.x<-10){p.y=-6;p.x=Math.random()*1300;}X.fillRect(Math.round(p.x/3)*3,Math.round(p.y/3)*3,3*p.s,3*p.s);}X.restore();}return _drawFX255.apply(this,arguments);};
// ---- ritual items and the Hermitage's ingredients ----
Object.assign(MATS,{
 harpyfeather:NM7('Harpy Tail Feather','plant','#a08060','Harpies, the Glacier Caves. Proof of a contract.'),
 starmap:NM7('A Complete Star Map','plant','#c0c8ff','The Quiet Hermitage, Amantha.'),
 starchart:NM7('A Star Chart Drawn in Spirit Blood','plant','#a02040','The Quiet Hermitage, Amantha.')});
// ---- the creatures of Amantha ----
const H5=(n,hp,mind,atk,spd,moves,look,drop,o={})=>MB(n,5,hp,mind,atk,spd,moves.filter(x=>MOVES[x]),look,{drop,gold:110,...o});
const H6=(n,hp,mind,atk,spd,moves,look,drop,o={})=>MB(n,6,hp,mind,atk,spd,moves.filter(x=>MOVES[x]),look,{drop,gold:70,...o});
Object.assign(MOBS,{
 frostpetrel:H6('Frost Petrel',170,150,21,21,['dive','shriek','bite'],LK('parrot',{col:'#c8d8e8',eyec:'#203040'}),[['snowblood',.3]],{dodge:20}),
 smugglerf:H6('Feysac Smuggler',230,200,22,15,['strike','curse','strike'],P_('#3a3a44','#a0a0b0',{hat:'cap',robe:0,hair:'#5a4030',skin:'#d8b898'}),[['traitorear',.5]],{human:1,gold:90}),
 deserter:H6('Feysac Deserter',290,180,24,13,['strike','smash','strike'],P_('#4a4a52','#e0b050',{hat:'none',robe:0,hair:'#a08060',skin:'#c8a890'}),[['c_giant8',.2],['c_giant7',.12]],{human:1,gold:90}),
 snowwolf:H6('Snow Wolf',210,120,22,19,['bite','pounce','bite'],LK('hound',{col:'#d8e0e8',eyec:'#4080ff'}),[['snowblood',.3]],{dodge:10}),
 icewraith:H6('Ice-Crusted Wraith',200,260,21,15,['drain','wail','curse'],LK('wraith',{col:'#a0c0d8',eyec:'#ffffff'}),[['ghostpowder',.6]],{undead:1,dodge:15}),
 graywolf:H5('Gray Demonic Wolf',360,240,26,18,['bite','pounce','roar'],LK('hound',{col:'#6a6a70',eyec:'#ff3030'}),[['wolfclaw',.5],['wolfblood',.6]],{dodge:10}),
 shadowlesswolf:H5('Shadowless Demonic Wolf',320,280,26,20,['bite','pounce','curse'],LK('hound',{col:'#101014',eyec:'#c0c0ff'}),[['wolfheart',.5]],{dodge:20}),
 twotailsnake:H5('Two-Tailed Black Snake',330,240,25,16,['bite','spit','drag'],LK('gemworm',{col:'#141a14',eyec:'#c0ff40'}),[['snakegall',.5]],{dodge:10}),
 herdkeeper:H5('Herd Keeper',380,300,25,15,['strike','curse','pounce'],LK('lostb',{col:'#8a6a50',eyec:'#ffe0a0'}),[['keeperbrain',.5]]),
 foresthunter:H5('Forest Hunter',340,240,26,19,['bite','pounce','claw'],LK('panther',{col:'#3a4a2a',eyec:'#ffe040'}),[['huntertongue',.5]],{dodge:15}),
 dawnrooster:H5('King of Dawn Roosters',300,280,24,17,['dive','shriek','bite'],LK('parrot',{col:'#e04030',eyec:'#ffe080'}),[['roostercomb',.5]],{dodge:15}),
 elephantman:H5('Star-Marked Elephant Man',460,320,25,10,['smash','strike','wave'],LK('lostb',{col:'#8a8aa0',eyec:'#c0b0ff'}),[['elephanteyes',.5]]),
 scarecrow:H5('Bloody Scarecrow',360,300,24,12,['lash','curse','drag'],LK('bramble',{col:'#a02030',eyec:'#ffe060'}),[['scarecrow',.5]],{undead:1}),
 forestchild:H5('Child of the Forest',340,260,25,18,['claw','shriek','pounce'],LK('lostb',{col:'#1a2a14',eyec:'#ff4040'}),[['childhead',.5]],{dodge:10}),
 gargoyle:H5('Six-Winged Gargoyle',420,260,26,15,['dive','smash','ward'],LK('parrot',{col:'#6a6a72',eyec:'#ff8040'}),[['gargcore',.5],['gargeyes',.6]],{dodge:10}),
 dreamcatcher:H5('Dream Catcher',320,420,24,14,['lull','curse','wave'],LK('wraith',{col:'#8060c0',eyec:'#ffffff'}),[['catcherheart',.5]],{dodge:15}),
 siskun:H5('Siskun Demon Worm',400,300,25,12,['bite','burrow','drag'],LK('gemworm',{col:'#5a3a7a',eyec:'#ffe0ff'}),[['siskun',.5]]),
 flowerbat:H5('Flower-Faced Bat',280,300,24,20,['bite','wail','curse'],LK('parrot',{col:'#a04060',eyec:'#ffe0f0'}),[['batface',.5]],{dodge:20}),
 starmonster:H5('Star Patterned Monster',400,400,25,13,['wave','curse','smash'],LK('lostb',{col:'#2a2a5a',eyec:'#c0c8ff'}),[['starbrain',.5],['starpus',.6]]),
 fairyspark:H5('Fairy Spark',240,360,24,22,['curse','wave','dive'],LK('wraith',{col:'#c0e060',eyec:'#ffffff'}),[['fairyspark',.5]],{dodge:25}),
 harpy:H5('Harpy',300,320,25,19,['dive','shriek','curse'],{model:'bird',hound:1,col:'#6a5a4a',eyec:'#ffe0a0'},[['harpyfeather',.5]],{dodge:20}),
 maddreams:H5('Source of Mad Dreams',340,460,25,14,['wave','lull','curse'],LK('wraith',{col:'#4a2a6a',eyec:'#ff60ff'}),[['maddream',.5],['dissspirit',.6]],{dodge:15}),
 spiritnest:H5('Spirit Nest',420,420,23,9,['wail','drain','ward'],LK('wraith',{col:'#8090c0',eyec:'#e0e8ff'}),[['spiritnest',.5]]),
 depraved:H5('Spirit of Depraved Breath',300,440,25,16,['drain','curse','wail'],LK('wraith',{col:'#4a5a3a',eyec:'#c0ff60'}),[['depravedspirit',.5]],{dodge:15}),
 blizzwraith:H5('Blizzard Wraith',360,400,26,17,['wail','drain','curse'],LK('wraith',{col:'#e8f0ff',eyec:'#4080ff'}),[['whiterock',.5]],{weather:'blizzard',dodge:15}),
 rogue5:MB('Rogue Beyonder',5,380,380,27,16,['strike','curse','strike','smash'],P_('#14141a','#707080'),{rogue:5,gold:160,human:1})});
for(const k of ['herdkeeper','elephantman','forestchild','starmonster'])if(MOBS[k].look)MOBS[k].look.big=0;
// what drops where, for the Seq 5 ingredients
for(const [p,o] of Object.entries(S5)){for(const [id,a] of Object.entries(o.main)){if(a[3]&&MOBS[a[3]])MATS[id].d=MOBS[a[3]].n+'s.';}const x=o.extra;if(x[4]&&MOBS[x[4]])MATS[x[0]].d=MOBS[x[4]].n+'s.';}
// ---- the bosses ----
Object.assign(MOVES,{
 dawnblade:{n:'Dawn Blade',g:'⚔⚔',el:'phys',m:2},avalanche:{n:'Avalanche Roar',g:'⚔⚔',el:'phys',m:1,all:1,b5:1},dawnshield:{n:'Shield of Dawn',g:'⛨',self:1,b5:1},
 lastlight:{n:'Last Light',g:'☀',self:1,b5:1},lastlight2:{n:'Last Light',g:'☀☀☀',el:'phys',m:3.2},
 turnkey:{n:'Turn the Key',g:'⚿',self:1,b5:1},tolldead:{n:'Toll of the Dead',g:'☾☾',el:'mind',m:1.1,all:1},spirithands:{n:'Spirit Hands',g:'⚔☾',el:'phys',m:1.2,mind:.5,b5:1},
 lastrites:{n:'Last Rites',g:'☾☾☾',el:'mind',m:2.2,b5:1},closedoor:{n:'Close the Door',g:'⚿',self:1,b5:1}});
Object.assign(STATUS,{
 dawnshield:{g:'⛨',c:'#ffe0a0',n:'Shield of Dawn',d:'Blocks the next hit and sends a third of it back.'},
 slowed:{g:'≋',c:'#a0c0e0',n:'Slowed',d:'−25% turn speed for the rest of the fight.'},
 sealing:{g:'⚿',c:'#9ab8b0',n:'Closing the Door',d:'On its next turn it heals. Take 10% of its HP or Mind before then to keep the door open. The first closing heals 20%, the next 10%, and there is no third.'},
 coldwind:{g:'❄',c:'#c0e0ff',n:'Cold Wind',d:'The gate is open. Everyone loses 4% HP and 5% Mind each round.'}});
Object.assign(MOBS,{
 hrolf:MB('Hrolf the Frost-Bound',6,700,380,24,14,['dawnblade','strike','avalanche','dawnshield','dawnblade'],P_('#d8dce0','#ffd070',{hat:'none',robe:0,hair:'#c8c0b0',skin:'#c8a890',big:1,long:1,acc:'#ffd070'}),
  {boss:1,human:1,gold:400,drop:[['c_giant6',1],['silverpaw',.6],['dawnbreast',.6]]}),
 gatekeeper:MB('The Gatekeeper',5,1100,800,27,13,['turnkey','tolldead','spirithands','strike','spirithands'],P_('#4a4a52','#9ab8b0',{hat:'hood',robe:1,long:1,big:1,skin:'#a8b0a8',hair:'#2a2a2a'}),
  {boss:1,human:1,hpK:1.15,atkK:1.5,gold:700,drop:[['c_death5',1],['thousandcore',.6],['wandererskull',.6]]})});
SKILLS.lockkey={n:'Turn the Key',sp:4,tg:'foe',tag:'Seal · 2 Turns',d:'Lock it where it stands: it loses its next 2 turns. Costs 12% of your Mind',st:{k:'panic',v:2,lab:'Locked'},selfMind:12,vfx:'lockkey',art:1};
ITEMS.keyring={slot:'art',n:'Ring of Iron Keys',ic:['coin',{a:'#6a6a70',b:'#2a2a30',c:'#c0c8d0',d:'#9ab8b0'}],mind:6,move:'lockkey',price:0,r:4,myst:1,draw:'Turn the Key costs 8 Mind.',lore:'Every key fits a door that is no longer there. One of them is warm.',glow:'#9ab8b0'};
const _enemyAct55=enemyAct;enemyAct=async function(k){const e=B.E[k];if(!e||e.fx.frenzy||e.fx.panic)return _enemyAct55(k);
 if(e.id==='hrolf'&&!e.usedLL&&e.hp<e.max*.3&&e.q[0]!=='lastlight2'){e.usedLL=1;e.q.unshift('lastlight');}
 if(e.fx.sealing){delete e.fx.sealing;const src=U[k],b=bodyOf(src);if((e.sealDmg||0)>=.1){num(k,'The door is held open','#e0e0e0');await wait(700);}
  else{const g=Math.round(e.max*[.2,.1][Math.min(1,(e.doors||1)-1)]);e.hp=Math.min(e.max,e.hp+g);num(k,'+'+g,EL.heal,'the door closes');fx2({k:'shock',x:b.x,y:b.y,col:'#a8a4e4',r0:120,r1:10,life:30,w:6});shakeT=8;await wait(900);}return;}
 const mv=e.q[0],M=MOVES[mv];if(!M||!M.b5)return _enemyAct55(k);
 e.q.shift();e.q.push(rand(e.moves));const prev=CURMV;CURMV={k,mv};try{await boss5(k,e,mv);}finally{CURMV=prev;}};
async function boss5(k,e,mv){const src=U[k],b=bodyOf(src),hs=hd(src),M=MOVES[mv];
 const hitOn=(tk,m,el)=>{const tp=B.P[tk];if(!tp)return null;if(tp.fx.sense&&!M.all){delete tp.fx.sense;return {txt:'Dodged!'};}const c=calc(e.atk*m,el,'',tk,k);return el==='mind'?{m:c.v,sub:c.sub}:{h:c.v,el:'phys',sub:c.sub,...(M.mind?{m:Math.round(e.atk*M.mind)}:{})};};
 if(mv==='dawnshield'){e.fx.dawnshield=1;fxAura(src,'#ffe0a0',900);fx2({k:'shield',x:src.x+faceOf(src)*50,y:b.y-10,dir:faceOf(src),life:60});num(k,'Shield of Dawn',STATUS.dawnshield.c);await wait(900);return;}
 if(mv==='lastlight'){e.fx.charging=1;e.q.unshift('lastlight2');banner('Last Light','#ffe0a0');fxAura(src,'#ffe0a0',1400);for(let i=0;i<3;i++)at(i*200,()=>fx2({k:'shock',x:b.x,y:src.y-4,col:'#ffe0a0',r0:140,r1:10,life:30,w:5,flat:1}));
  num(k,'Gathering the last light',STATUS.charging.c);await wait(1200);return;}
 if(mv==='avalanche'){anim(src,'curse',80);for(let i=0;i<4;i++)setTimeout(()=>fx2({k:'shock',x:src.x,y:src.y-90,col:'#e0f0ff',r0:20,r1:460,life:34,w:6}),i*130);shakeT=18;
  for(let i=0;i<30;i++)at(i*20,()=>fx2({k:'debris',x:200+Math.random()*500,y:0,vx:(Math.random()-.5)*2,vy:4+Math.random()*4,life:50,col:i%2?'#ffffff':'#c8d8e8',s:4}));await wait(700);
  for(const tk of aliveP()){const v=hitOn(tk,1,'phys');if(v)applyHit(tk,v);const P=B.P[tk];if(P.hp>0&&!P.fx.slowed){P.fx.slowed=1;P.spd=Math.round(P.spd*.75);}}await wait(600);return;}
 if(mv==='turnkey'){const who=aliveP().filter(x=>!B.P[x].m.merc&&(B.P[x].m.slots||[]).length);const tk=who.length?rand(who):pickTarget();if(!tk)return;const P=B.P[tk];P.cdn=P.cdn||{};
  const sl=(P.m.slots||[]).filter(s=>!(P.cdn[s]>B.round));const ht=hd(U[tk]);fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:ht.x,y1:ht.y,col:'#a8a4e4',life:30});fx2({k:'text',x:ht.x,y:ht.y-40,t:'⚿',col:'#c0c8d0',life:50,vy:-.3,size:24});
  await wait(500);if(sl.length){const s=rand(sl);P.cdn[s]=Math.max(P.cdn[s]||0,B.round+2);num(tk,'Locked: '+SKILLS[s].n,'#a8a4e4');}else{applyHit(tk,{m:Math.round(e.atk),sub:'the key turns'});}await wait(700);return;}
 if(mv==='spirithands'){const tk=pickTarget();if(!tk)return;const u=U[tk],bb=bodyOf(u);for(let i=0;i<5;i++)at(i*70,()=>fx2({k:'tendril',x:u.x-30+i*15,y:u.y+4,h:110,col:'#14122c',tip:'#d4d0ff',life:40}));await wait(450);
  const v=hitOn(tk,1.2,'phys');if(v){applyHit(tk,v);if(!v.txt&&B.P[tk].hp>0&&Math.random()<.4){B.P[tk].fx.panic=1;num(tk,'Dragged under',STATUS.panic.c);}}await wait(600);return;}
 if(mv==='lastrites'){const al=aliveP().sort((a,c)=>B.P[a].hp/B.P[a].max-B.P[c].hp/B.P[c].max);const tk=al[0];if(!tk)return;anim(src,'curse',100);fx2({k:'dim',v:.6,life:100});
  const ht=hd(U[tk]);at(300,()=>{fx2({k:'beam',x0:ht.x,y0:0,x1:ht.x,y1:U[tk].y,col:'#a8a4e4',life:30});fx2({k:'text',x:ht.x,y:ht.y-50,t:'✝',col:'#d4d0ff',life:60,vy:-.2,size:26});});await wait(600);
  const v=hitOn(tk,2.2,'mind');if(v)applyHit(tk,v);await wait(700);return;}
 if(mv==='closedoor'){e.doors=(e.doors||0)+1;if(e.doors>=2){e.moves=e.moves.filter(x=>x!=='closedoor');e.q=e.q.map(x=>x==='closedoor'?'tolldead':x);}e.fx.sealing=1;e.sealDmg=0;banner('The Gatekeeper closes the door','#a8a4e4');for(let i=0;i<3;i++)at(i*150,()=>fx2({k:'shock',x:b.x,y:b.y,col:'#a8a4e4',r0:30,r1:150,life:30,w:4}));num(k,'Closing the Door',STATUS.sealing.c);await wait(1000);return;}
 return _enemyAct55(k);}
const _applyHit55=applyHit;applyHit=function(k,v){if(!B||!v)return _applyHit55(k,v);const S=ST(k);
 if(S&&isFoe(k)&&S.fx.dawnshield&&v.h&&!v.dot){delete S.fx.dawnshield;const atk=B.actor,back=Math.max(1,Math.round(v.h/3));num(k,'Blocked',STATUS.dawnshield.c);const b=bodyOf(U[k]);fx2({k:'shock',x:b.x,y:b.y,col:'#ffe0a0',r0:20,r1:90,life:20,w:5});
  if(atk&&B.P[atk]&&B.P[atk].hp>0)setTimeout(()=>{if(B&&!B.over)_applyHit55(atk,{h:back,el:'phys',sub:'dawn reflects',dot:1});},250);return;}
 if(S&&isFoe(k)&&S.fx.sealing)S.sealDmg=(S.sealDmg||0)+(v.h||0)/S.max+(v.m||0)/(S.mmax||1);
 const r=_applyHit55(k,v);
 if(S&&isFoe(k)&&S.fx.charging&&S.q[0]==='lastlight2'&&v.h&&!v.dot&&v.h>=S.max*.12){delete S.fx.charging;S.q.shift();setTimeout(()=>num(k,'Staggered! The light goes out','#ffe080'),300);}
 if(S&&isFoe(k)&&S.id==='gatekeeper'&&S.fx.enraged&&!S.phase2&&S.hp>0){S.phase2=1;S.moves=['lastrites','closedoor','tolldead','spirithands','strike'];S.q=['closedoor',rand(S.moves)];setTimeout(()=>{if(B)banner('The gate opens','#a8a4e4');},400);for(const x of Object.keys(B.P))B.P[x].fx.coldwind=1;}
 return r;};
const _v9Round55=v9Round;v9Round=function(){_v9Round55();if(!B||B.over)return;
 for(const e of Object.values(B.E))if(e.hp>0&&e.q[0]==='lastlight2'){if(e.fx.panic){e.q.shift();delete e.fx.charging;}else e.fx.charging=1;}
 if(weather==='blizzard')for(const s of [...Object.values(B.P),...Object.values(B.E)])if(s.hp>0&&!(s.m&&ITEMS[s.m.body]&&ITEMS[s.m.body].warm)){s.mind=Math.max(1,s.mind-Math.max(1,Math.round(s.mmax*.03)));}
 if(Object.values(B.E).some(e=>e.id==='gatekeeper'&&e.phase2&&e.hp>0)){for(let i=0;i<20;i++)fx2({k:'line',x:1000-Math.random()*200,y:200+Math.random()*300,a:3.14,len:60+Math.random()*60,d0:0,life:20,col:'rgba(200,230,240,.6)'});
  for(const [k,p] of Object.entries(B.P))if(p.hp>0){const v=Math.max(1,Math.round(p.max*.04));applyHit(k,{h:v,m:Math.max(1,Math.round(p.mmax*.05)),el:'phys',sub:'cold wind',dot:1});}}};
const _victory55=victory;victory=function(){const ids=B?Object.values(B.E).map(e=>e.id):[];const r=_victory55();
 if(ids.includes('hrolf')&&!G.formulas.giant9){G.formulas.giant9=1;knowPath('giant');save();setTimeout(()=>toast('In Hrolf\'s pack: a Feysac field manual. Inside, the <b>Warrior</b> formula.'),1200);}
 if(ids.includes('gatekeeper')){if(!G.formulas.death9){G.formulas.death9=1;knowPath('death');}if(!G.items.includes('keyring'))G.items.push('keyring');save();setTimeout(()=>toast('The Gatekeeper leaves a <b style="color:#e0b040">Ring of Iron Keys</b>, and a page in the Corpse Collector\'s hand.'),1200);}
 return r;};
// ---- the region ----
REGIONS.amantha={n:'Amantha Mountains',d:'Winter County\'s northern range, on the Feysac border. The Evernight Church keeps its Cathedral of Serenity up here, and everything it watches. Sequence 6 and 5 dangers.',x:WX(560),y:WY(590),
 weather:{blizzard:15,fog:4,crimson:2},
 locs:[{id:'afoot',n:'Amantha Foothills',d:'Snowfields below the passes. Smugglers cross from Feysac at night, and the animals up here are not animals.',pool:['frostpetrel','smugglerf','silverbear','dawnbird','snowwolf','dawnrooster','elephantman','scarecrow','forestchild','forestguardian','foresthunter'],cnt:[2,3],scene:'marsh',dz:6,wmob:{blizzard:'blizzwraith'}},
  {id:'apass',n:'The Frozen Border Pass',d:'The road into Feysac. Deserters hold it, and things that froze in the war still walk it.',pool:['deserter','snowwolf','icewraith','graywolf','shadowlesswolf','twotailsnake','herdkeeper','smugglerf'],cnt:[2,3],scene:'marsh',dz:6,wmob:{blizzard:'blizzwraith'}},
  {id:'ahrolf',n:'Hrolf\'s Camp',d:'A paladin\'s camp at the top of the pass. The fire is still lit. Boss.',boss:['hrolf'],scene:'marsh',dz:6,open:()=>G.flags.hrolfc,rumor:'Sister Ingrid knows who holds the high camp. (Help the Quiet Hermitage.)'},
  {id:'aglacier',n:'The Glacier Caves',d:'Blue ice older than Loen. Things live in it that should have died out in the Fourth Epoch.',pool:['gargoyle','dreamcatcher','siskun','flowerbat','starmonster','fairyspark','harpy','stonegiant','metalape','stonespirit','rogue5'],cnt:[2,3],scene:'chapel',dz:5,wmob:{blizzard:'blizzwraith'},open:()=>G.flags.aglacier,rumor:'The caves above Hrolf\'s Camp. (Defeat Hrolf.)'},
  {id:'aruins',n:'The Frozen Ruins',d:'A Fourth Epoch city under the glacier. The dead here never got to leave.',pool:['maddreams','spiritnest','depraved','underwanderer','thousandwraith','icewraith','rogue5'],cnt:[2,3],scene:'chapel',dz:5,open:()=>G.flags.aglacier,rumor:'Beneath the caves. (Defeat Hrolf.)'},
  {id:'agate',n:'The Shuttered Gate',d:'A door the dead used to pass through. Something keeps it shut now, against everyone. Boss.',boss:['gatekeeper'],scene:'chapel',dz:5,open:()=>G.flags.agate,rumor:'Sister Ingrid speaks of a gate under the ice. (Her trust, and the Frozen Ruins.)'}],
 contacts:['ingrid'],town:{sky:'#46505e',bld:['#3a3e48','#34383e','#3a3a40','#30343c','#383a42'],fog:1}};
MENTORS.amantha=MENTORS.backlund;
DIRECT['tingen-amantha']=ROUTES['tingen-amantha']={cost:24,n:'Train north to Winter County, then a sledge'};
LOEN_R.push('amantha');rebuildRoutes();
MAPWAY.push(['tingen','amantha',[[WX(590),WY(640)]]]);
// the Quiet Hermitage is Amantha's town
const _townB55=townBuildings;townBuildings=function(){const b=_townB55();if(G.region!=='amantha')return b;const N={bar:'The Hermitage Refectory',shop:'Hermitage Stores',apoth:'Hermitage Herbarium',train:'The Sparring Yard'};
 return b.map(x=>N[x.id]?{...x,n:N[x.id]}:x);};
VENUES.hermit_amantha={n:'The Quiet Hermitage',region:'amantha',kind:'market',host:'Sister Agnes',say:['"Speak softly. The snow listens."','"The Goddess keeps what the night hides. We only keep the stores."'],
 pool:{mindcrystal:900,breathgrass:220,celestine:260,citron:120,destiny:1100,starmap:600,starchart:450,opal:180,pungentoil:90,spiderlily:240,lambtail:200,water:4}};
VP('market_backlund',{illblood:300,oldwhip:350});VP('market_tingen',{lenses:140});
const _page55=page;page=function(t){if(G&&G.region==='amantha'&&G.unlocked&&!G.unlocked.hermit_amantha)G.unlocked.hermit_amantha=1;return _page55(t);};
// ---- Sister Ingrid, and her work ----
CONTACTS.ingrid={n:'Sister Ingrid',role:'Hermit, the Quiet Hermitage',meet:'An Evernight hermit who keeps the Hermitage gate, and an eye on the passes.',req:()=>G.region==='amantha'||!!G.met.ingrid,hint:'Someone at the Quiet Hermitage, high in the Amantha Mountains.'};
PEOPLE.ingrid={at:'bar',look:{coat:'#1a1a2a',trim:'#7a8ac8',hat:'hood',hair:'#d8d8d8',skin:'#e0c8b0',long:1,fem:1},likes:['opal','celestine','starmap'],
 bio:['She has kept the Hermitage gate for twenty winters, and never once asked a traveller their name.','The Church sent her north after something in Tingen. She doesn\'t say what.','She knows what sleeps under the glacier, and why the Cathedral pretends not to.'],
 svc:[{t:1,kind:'formula',f:'giant8',price:80},{t:2,kind:'formula',f:'giant7',price:190},{t:2,kind:'formula',f:'death7',price:190},{t:3,kind:'formula',f:'giant6',price:480},{t:3,kind:'formula',f:'death6',price:480},
  {t:4,kind:'formula',f:'dark5',price:1400},{t:5,kind:'formula',f:'giant5',price:1400},{t:5,kind:'formula',f:'death5',price:1400}]};
Object.assign(QUESTS,{
 am1:{by:'ingrid',t:0,n:'Wolves at the wall',d:'"Snow wolves circle the Hermitage every night now. Thin them out, and I\'ll tell you who holds the high camp."',need:{kind:'kill',mob:'snowwolf',n:4},rw:{money:200,tp:3,flags:['hrolfc']},note:'Opens Hrolf\'s Camp.'},
 am2:{by:'ingrid',t:1,after:'am1',n:'The paladin in the snow',d:'"His name was Hrolf. A Feysac Dawn Paladin. He deserted in the war, came north, and the cold got into him. Whatever he is now, he guards that road."',need:{kind:'kill',mob:'hrolf',n:1},rw:{money:600,tp:3,flags:['aglacier']},note:'Opens the Glacier Caves and the Frozen Ruins.'},
 am3:{by:'ingrid',t:2,after:'am2',n:'The door under the ice',d:'"Below the caves there is a gate the dead once passed through. Walk the ruins first. Then come back, and I\'ll tell you how to find it."',need:{kind:'win',loc:'aruins',n:3},rw:{money:900,tp:3,flags:['agate']},note:'Opens the Shuttered Gate.'}});
// ---- a 5th rank for every group, and its order ----
const R5={night:['Red Glove','thousandwraith'],storm:['Bishop','sirenqueen'],psy:['Council Member','dreamcatcher'],dem:['Matriarch','flowerbat'],aurora:['Elder','herdkeeper'],know:['Keeper of Secrets','starmonster'],steam:['Archdeacon','metalape']};
for(const [f,F] of Object.entries(FACS)){const [rn,mob]=R5[f]||['Elder','graywolf'];if(F.ranks.length<5)F.ranks.push(rn);
 if(MOBS[mob])F.m.push({n:'The northern work',d:`You are one of the ${F.ranks[4]}s now. The Amantha Mountains need you: bring down two ${MOBS[mob].n}s.`,mob,c:2});}
// ---- VFX ----
const _playVfx55=playVfx;playVfx=function(kind,src,dst,a,tgs){if(kind==='lockkey'&&src&&dst){const h=hd(dst),hs=hd(src);anim(src,'mind',70);fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,col:'#9ab8b0',life:30});
  at(250,()=>{fx2({k:'text',x:h.x,y:h.y-40,t:'⚿',col:'#c0c8d0',life:50,vy:-.3,size:26});fx2({k:'shock',x:h.x,y:h.y,col:'#9ab8b0',r0:60,r1:8,life:24,w:3});});return {ms:850};}
 return _playVfx55(kind,src,dst,a,tgs);};

