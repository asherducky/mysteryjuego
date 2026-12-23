// ---- the Seq 5 mechanics ----
const dz5=(k)=>B&&B.E[k]&&B.E[k].hp>0&&!B.E[k].gone;
const _calc53=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc53(base,el,kind,tg,src,scale);if(!B)return r;const T=ST(tg),S=src&&ST(src),sub=[];
 if(src&&B.P[src]&&T&&T.fx.weakpt){r.v*=1+.08*T.fx.weakpt;sub.push(`+${T.fx.weakpt*8}% weak point`);}
 if(src&&B.P[src]&&aliveP().some(x=>B.P[x].fx.songwar)){r.v*=1.2;sub.push('+20% war song');}
 if(B.P[tg]&&T.fx.songcalm){r.v*=.85;sub.push('−15% calm song');}
 if(B.rule==='double'){r.v*=1.4;sub.push('×1.4 disorder');}
 if(src&&B.P[src]&&CURSK==='boltarrow'&&S.fx.songstorm){r.v*=1.5;sub.push('×1.5 storm');}
 if(src&&B.P[src]&&CURSK==='holylight'&&isFoe(tg)&&SPIRITY(B.E[tg].id)){r.v*=2;sub.push('×2 undead');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
const _perform53=perform;perform=async function(a,tg){if(a&&B&&B.rule==='free'&&a.sp)a={...a,sp:0};return _perform53(a,tg);};
// marionettes take half the blows meant for their master; foresight counters; spirits come back from the dead
const _applyHit53=applyHit;applyHit=function(k,v){if(!B||!v)return _applyHit53(k,v);const S=ST(k);
 if(S&&B.P[k]&&CURMV&&B.E[CURMV.k]&&!v.dot&&(v.h||v.m)&&S.fx.foresight&&Math.random()<.5){const ek=CURMV.k,back=Math.max(1,Math.round((v.h||v.m)*.6));num(k,'Foreseen','#e0d0ff');
  const a=hd(U[k]),b=hd(U[ek]);fx2({k:'beam',x0:a.x,y0:a.y,x1:b.x,y1:b.y,col:'#e0d0ff',life:12});setTimeout(()=>{if(B&&!B.over&&dz5(ek))_applyHit53(ek,{h:back,el:'spirit',sub:'counter'});},250);return;}
 if(S&&B.P[k]&&v.h&&!v.dot){const pk=aliveE().find(x=>B.E[x].fx.frenzy&&B.E[x].puppetOf===k);if(pk){const half=Math.round(v.h/2);v={...v,h:v.h-half};num(pk,'Marionette','#c9a24a');
  const a=hd(U[k]),b=hd(U[pk]);fx2({k:'ribbon',x0:a.x,y0:a.y,x1:b.x,y1:b.y,col:'#e8d8a0',life:24});setTimeout(()=>{if(B&&!B.over&&dz5(pk))_applyHit53(pk,{h:half,el:'phys',sub:'for its master'});},200);}}
 const was=S&&S.hp>0;const r=_applyHit53(k,v);
 if(was&&isFoe(k)&&S.hp<=0){for(const q of aliveP()){const Q=B.P[q];if(Q.m.path==='dark'&&Q.m.seq<=5){Q.fx.spirits=Math.min(6,(Q.fx.spirits||0)+1);num(q,'+1 spirit',STATUS.spirits.c);}}}
 return r;};
// end of each round: songs, holy ground, plague, disorder
const RULES={frenzy:['Turncoat Hour','Every foe may turn on its own side.'],double:['Bloody Accounts','All damage ×1.4, theirs and yours.'],drain:['Bankrupt Minds','Foes lose 10% Mind, your party gains it.'],free:['Free of Charge','Abilities cost no Spirit.']};
function setRule(r,fav){B.rule=r;const [n,d]=RULES[r];banner(`Disorder: ${n}`,'#8ab0a0');setTimeout(()=>{if(B)toast(`<b>${n}</b>: ${d}`);},300);}
const _v9Round53=v9Round;v9Round=function(){_v9Round53();if(!B||B.over)return;for(const p of Object.values(B.P))if(p.fx.foresight&&--p.fx.foresight<=0)delete p.fx.foresight;const P=aliveP().map(k=>[k,B.P[k]]),E=aliveE().map(k=>[k,B.E[k]]);
 if(P.some(([k,p])=>p.fx.songcalm))for(const [k,p] of P){p.mind=Math.min(p.mmax,p.mind+Math.round(p.mmax*.08));}
 if(P.some(([k,p])=>p.fx.songstorm)&&E.length){const [ek,e]=rand(E),src=P.find(([k,p])=>p.fx.songstorm);const b=bodyOf(U[ek]);fx2({k:'beam',x0:b.x+(Math.random()-.5)*30,y0:0,x1:b.x,y1:b.y,col:'#e0f0ff',life:10});flash=.25;flashCol='200,220,255';
  setTimeout(()=>{if(B&&!B.over&&dz5(ek))applyHit(ek,{h:calc(9,'spirit','',ek,src[0]).v,el:'spirit',sub:'storm song',dot:1});},150);}
 const holy=P.find(([k,p])=>p.fx.holyground>0);
 if(holy){for(const [k,p] of P){const g=Math.round(p.max*.06);p.hp=Math.min(p.max,p.hp+g);num(k,'+'+g,EL.heal,'holy ground');}
  for(const [ek,e] of E){const und=SPIRITY(e.id),v=Math.max(1,Math.round(e.max*(und?.1:.03)));const b=bodyOf(U[ek]);for(let i=0;i<8;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:U[ek].y-4,vx:0,vy:-2-Math.random()*2,life:26,col:i%2?'#fff0b0':'#ffd060'});applyHit(ek,{h:v,el:'spirit',sub:und?'holy ground ×undead':'holy ground',dot:1});}
  for(const [k,p] of P)if(p.fx.holyground&&--p.fx.holyground<=0)delete p.fx.holyground;}
 for(const [ek,e] of E){if(!(e.fx.plague>0)||e.hp<=0)continue;const v=Math.max(1,Math.round(e.max*(e.boss||e.seq<=4?.01:.03)*e.fx.plague));applyHit(ek,{h:v,el:'phys',sub:`plague ×${e.fx.plague}`,dot:1});const b=bodyOf(U[ek]);
  for(let i=0;i<5;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:b.y,vx:(Math.random()-.5)*1.5,vy:-.6,life:30,col:i%2?'#80c040':'#405a20'});
  const others=E.filter(([k2,e2])=>k2!==ek&&e2.hp>0);if(others.length&&Math.random()<.5){const [k2,e2]=rand(others);e2.fx.plague=Math.min(8,(e2.fx.plague||0)+1);const a=bodyOf(U[ek]),c=bodyOf(U[k2]);fx2({k:'orb',x0:a.x,y0:a.y,x1:c.x,y1:c.y,arc:30,r:1,at:.7,pal:['#c0ff80','#80c040','#304a10'],life:22});setTimeout(()=>num(k2,'Plague spreads',STATUS.plague.c),300);}}
 if(B.rule){const dis=P.find(([k,p])=>p.fx.disorder>0);
  if(B.rule==='frenzy')for(const [ek,e] of E)if(aliveE().length>1&&Math.random()<.35){e.fx.frenzy=Math.max(e.fx.frenzy||0,1);num(ek,'Turns','#ff4060');}
  if(B.rule==='drain')for(const [ek,e] of E){const v=Math.round(e.mmax*.1);e.mind=Math.max(0,e.mind-v);num(ek,'-'+v,EL.mind,'drained');for(const [k,p] of P)p.mind=Math.min(p.mmax,p.mind+Math.round(v/P.length));}
  if(dis){if(--dis[1].fx.disorder<=0){delete dis[1].fx.disorder;B.rule=null;toast('The disorder settles. Rules are rules again.');}else setRule(rand(Object.keys(RULES)));}else B.rule=null;}};
// ---- the moves ----
const _custom53=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k],E=B.E[tg];
 const fx=async(kind,t2)=>{const v=playVfx(kind,src,t2?U[t2]:dst,a,t2?[t2]:tgs);return v;};
 if(a.custom==='marionette'){const v=await fx('marionette');await wait(v.impact?v.impact[0]:700);if(!dz5(tg))return 'done';
  if(E.boss){num(tg,'Its threads are too thick','#9a96a4');applyHit(tg,{m:calc(14,'mind','',tg,k).v,sub:'threads'});}
  else if(E.hp<E.max*.5||Math.random()<.3){E.fx.frenzy=3;E.puppetOf=k;num(tg,'Marionette',STATUS.frenzy.c);}else{num(tg,'Resisted','#9a96a4');applyHit(tg,{m:calc(10,'mind','',tg,k).v,sub:'threads'});}
  await wait(Math.max(200,v.ms-(v.impact?v.impact[0]:700)));return 'done';}
 if(a.custom==='reap'){const v=await fx('reap');await wait(v.impact[0]);if(!dz5(tg))return 'done';
  if(E.hp<E.max*.25&&!E.boss){applyHit(tg,{h:E.hp,el:'phys',sub:'reaped'});num(tg,'Reaped','#ff6040');}
  else{const c=calc(18,'phys','blade',tg,k,'phy');const mul=E.boss&&E.hp<E.max*.25?3:1;applyHit(tg,{h:c.v*mul,el:'phys',sub:mul>1?'×3 reaping':c.sub});if(dz5(tg)){E.fx.weakpt=Math.min(5,(E.fx.weakpt||0)+1);num(tg,'Weak Point',STATUS.weakpt.c);}}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='weakinv'){const v=await fx('weakinv');await wait(v.ms);if(!dz5(tg))return 'done';E.fx.weakpt=Math.min(5,(E.fx.weakpt||0)+3);E.fx.revealed=Math.max(E.fx.revealed||0,3);num(tg,`Weak Point ×${E.fx.weakpt}`,STATUS.weakpt.c);return 'done';}
 if(a.custom==='dreamwalk'){const v=await fx('dreamwalk');await wait(500);let mine=Math.round(p.mind*.4+p.spiM*20),theirs=E.mind;banner('The dream','#a080e0');
  for(let i=0;i<3&&dz5(tg);i++){const hit=calc(14,'mind','',tg,k).v,back=Math.round(E.atk*.8);theirs-=hit;mine-=back;
   applyHit(tg,{m:hit,sub:'dream'});await wait(380);p.mind=Math.max(1,p.mind-back);num(k,'-'+back,EL.mind,'dream');await wait(380);if(theirs<=0)break;}
  if(dz5(tg)&&(E.mind<=0||theirs<=0||E.mind<E.mmax*.25)){E.fx.panic=Math.max(E.fx.panic||0,2);E.fx.exposed=Math.max(E.fx.exposed||0,3);applyHit(tg,{h:Math.round(E.max*(E.boss?.08:.2)),el:'phys',sub:'woke up wrong'});num(tg,'Lost in the dream','#c0a0ff');}
  else if(dz5(tg))num(tg,'Wakes up','#9a96a4');await wait(400);return 'done';}
 if(a.custom==='cleanse'){for(const t of tgs){const S=ST(t);if(!S)continue;for(const s of ['panic','blind','weak','unlucky','frenzy','exposed'])delete S.fx[s];}return null;}
 if(a.custom==='oceansong'){const order=['songwar','songcalm','songstorm'];const cur=order.findIndex(s=>aliveP().some(x=>B.P[x].fx[s]));const nx=order[(cur+1)%3];
  for(const x of Object.keys(B.P)){for(const s of order)delete B.P[x].fx[s];B.P[x].fx[nx]=1;}const v=await fx('oceansong');num(k,STATUS[nx].n,STATUS[nx].c);await wait(v.ms);return 'done';}
 if(a.custom==='bindspirit'){const v=await fx('bindspirit');await wait(v.impact[0]);if(dz5(tg))applyHit(tg,{m:calc(11,'mind','',tg,k).v,sub:'spirit torn loose'});p.fx.spirits=Math.min(6,(p.fx.spirits||0)+2);num(k,`Spirits ×${p.fx.spirits}`,STATUS.spirits.c);await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='releasespirits'){const n=p.fx.spirits||0;delete p.fx.spirits;const v=await fx('releasespirits');const list=aliveE();if(!n){await wait(500);if(list[0])applyHit(rand(list),{m:calc(6,'mind','',list[0],k).v,sub:'no spirits'});return 'done';}
  for(let i=0;i<n;i++){await wait(150);const al=aliveE();if(!al.length)break;const t=rand(al);const b=bodyOf(U[t]),s=hd(src);fx2({k:'orb',x0:s.x,y0:s.y-30,x1:b.x,y1:b.y,arc:60,r:2,at:.7,pal:['#ffffff','#a0a8ff','#30306a'],life:18});
   setTimeout(()=>{if(B&&!B.over&&dz5(t))applyHit(t,{h:calc(10,'spirit','',t,k).v,el:'spirit',sub:'spirit'});},260);}await wait(600);return 'done';}
 if(a.custom==='blink'){const v=await fx('blink');await wait(v.impact[0]);if(dz5(tg)){delete E.fx.guard;const c=calc(17,'phys','blade',tg,k,'phy');applyHit(tg,{h:c.v,el:'phys',sub:'from behind '+c.sub});}p.fx.sense=1;num(k,'Afterimage',STATUS.sense.c);await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='travdoor'){const v=await fx('travdoor');await wait(v.ms);if(B.loc&&B.loc.boss){for(const x of aliveP())B.P[x].fx.sense=1;num(k,'Doors for everyone',STATUS.sense.c);return 'done';}
  B.over='fled';G.inFight=0;num(k,'Through the door','#b0e0ff');save();setTimeout(()=>{toast('You step out of the Spirit World somewhere quiet. No rewards, no losses.');page('explore');},900);return 'end';}
 if(a.custom==='stealpower'){const mv=E.q[0]&&MOVES[E.q[0]]&&!MOVES[E.q[0]].self?E.q[0]:E.moves.find(x=>MOVES[x]&&!MOVES[x].self)||'strike';const v=await fx('stealpower');await wait(v.impact[0]);
  if(dz5(tg)){p.stolen={mv,from:E.n};if(E.moves.length>1)E.moves=E.moves.filter(x=>x!==mv);E.q=E.q.map(x=>x===mv?(E.moves[0]||'strike'):x);applyHit(tg,{m:calc(8,'mind','',tg,k).v,sub:'stolen'});num(k,'Stole '+(MOVES[mv]||MOVES.strike).n,'#e0e0a0');}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='usestolen'||a.custom==='usegrazed'){const g=a.custom==='usestolen'?p.stolen:G.graze[p.m.id];if(!g)return 'done';const M=MOVES[g.mv]||MOVES.strike;const list=M.all?aliveE():[tg];
  const v=playVfx(a.custom==='usestolen'?'stolenuse':'grazeduse',src,dst,a,list);await wait(v.impact[0]);
  for(const t of list){if(!dz5(t))continue;const c=calc(13*(M.m||1),M.el==='mind'?'mind':'phys','',t,k,'spi');applyHit(t,M.el==='mind'?{m:c.v,sub:M.n}:{h:c.v,el:'phys',sub:M.n,...(M.mind?{m:Math.round(c.v*.4)}:{})});}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='purehalo'){for(const x of aliveP())B.P[x].fx.holyground=3;const v=await fx('purehalo');num(k,'Holy Ground',STATUS.holyground.c);await wait(v.ms);return 'done';}
 if(a.custom==='spreadplague'){const v=await fx('spreadplague');await wait(v.impact[0]);for(const t of aliveE()){const S=B.E[t];S.fx.plague=Math.min(8,(S.fx.plague||0)+2);applyHit(t,{m:calc(5,'mind','',t,k).v,sub:'fever'});num(t,`Plague ×${S.fx.plague}`,STATUS.plague.c);}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='agony'){const n=E.fx.plague||0;const v=await fx('agony');await wait(v.impact[0]);if(dz5(tg)){delete E.fx.plague;const c=calc(n?7*n:10,'spirit','',tg,k);applyHit(tg,{h:c.v,el:'spirit',m:n?Math.round(4*n*(p.pow||1)):0,sub:n?`agony ×${n}`:'agony'});}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='chartstar'){p.fx.stars=Math.min(3,(p.fx.stars||0)+1);p.fx.ward=(p.fx.ward||0)+Math.round(5*fixOf(p));const v=await fx('chartstar');num(k,`Stars ×${p.fx.stars}`,STATUS.stars.c);await wait(v.ms);return 'done';}
 if(a.custom==='starpillar'){const n=p.fx.stars||0;delete p.fx.stars;a._stars=n;const v=await fx('starpillar');await wait(v.impact[0]);
  for(const t of aliveE()){const c=calc(7*(1+n),'spirit','',t,k);applyHit(t,{h:c.v,el:'spirit',sub:n?`${n} stars`:'no stars'});if(n>=3&&dz5(t)&&Math.random()<.6){B.E[t].fx.panic=Math.max(B.E[t].fx.panic||0,1);num(t,'Starlight Cage',STATUS.panic.c);}}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='predict'){for(const x of aliveP())B.P[x].fx.foresight=2;for(const t of aliveE())B.E[t].fx.revealed=Math.max(B.E[t].fx.revealed||0,3);const v=await fx('predict');num(k,'Foresight',STATUS.foresight.c);await wait(v.ms);return 'done';}
 if(a.custom==='graze'){const v=await fx('graze');await wait(v.impact[0]);if(!dz5(tg))return 'done';
  if(E.hp<=E.max*.3&&!E.boss){const mv=E.moves.filter(x=>MOVES[x]&&!MOVES[x].self).sort((x,y)=>(MOVES[y].m||1)-(MOVES[x].m||1))[0]||'strike';G.graze=G.graze||{};G.graze[p.m.id]={mv,from:E.n};
   applyHit(tg,{h:E.hp,el:'spirit',sub:'grazed'});num(k,'Soul: '+(MOVES[mv]||MOVES.strike).n,'#c02838');p.hp=Math.min(p.max,p.hp+Math.round(p.max*.15));save();}
  else{applyHit(tg,{m:calc(14,'mind','',tg,k).v,sub:'the soul holds on'});}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='soulguide'){const down=Object.keys(B.P).find(x=>B.P[x].hp<=0);const v=await fx('soulguide',down||k);await wait(v.ms);
  if(down){const D=B.P[down];D.hp=Math.round(D.max*.3);D.mind=Math.max(D.mind,Math.round(D.mmax*.3));delete U[down].down;U[down].dying=0;U[down].gone=0;num(down,'Back on their feet','#8ff0a0');}
  else for(const x of aliveP()){const Q=B.P[x];Q.mind=Math.min(Q.mmax,Q.mind+Math.round(12*(p.pow||1)));num(x,'+Mind',EL.mind);}return 'done';}
 if(a.custom==='disorder'){p.fx.disorder=3;const v=await fx('disorder');setRule(rand(Object.keys(RULES)));await wait(v.ms);return 'done';}
 if(a.custom==='tilt'){const v=await fx('tilt');const d=aliveP().map(x=>B.P[x]).find(q=>q.fx.disorder>0);if(d)d.fx.disorder++;else p.fx.disorder=2;setRule(rand(['frenzy','drain','free']));await wait(v.ms);return 'done';}
 return _custom53(a,k,tg,src,dst,tgs);};
// potion in a fight
const _custom53b=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(a.custom!=='drinkpot')return _custom53b(a,k,tg,src,dst,tgs);const m=B.P[k].m;const i=(G.pots||[]).findIndex(p=>potFor(p.f,m));if(i<0){num(k,'No potion','#9a96a4');return 'done';}
 const f=G.pots[i].f,b=bodyOf(src);fx2({k:'pix',r:'plus',pal:{g:PATHS[f.replace(/\d/g,'')].eye},x:b.x,y:b.y-50,life:30,s:4});anim(src,'mind',80);await wait(500);
 const was=m.seq,r=drinkPot(i,m.id);if(r==='mirror'){B.over='fled';return 'end';}
 if(r==='ok'){num(k,`${seqName(m)}!`,'#ffe0a0');banner(`${m.name} becomes a ${seqName(m)}`,PATHS[m.path].eye);}else if(r==='fail'){num(k,'The potion burns','#e8a49a');}
 await wait(900);return 'done';};
