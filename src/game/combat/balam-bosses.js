// ======================= the Bandaged Prince and the Decaying Feathered Serpent: how they fight =======================
Object.assign(STATUS,{
 chosen:{g:'☥',c:'#80ffc8',n:'Chosen',d:'The Prince has picked you. His single attacks all go for you, and hit you 25% harder, until he picks again or it wears off.',u:'rounds'},
 lamps:{g:'♨',c:'#a0ffd8',n:'Lamps',d:'Each time it falls, one lamp goes out and it gets up again: with less HP, and angrier.'},
 fallen:{g:'✝',c:'#d4c49a',n:'Fallen',d:'It will get up on its turn. Damage dealt now comes off the HP it gets up with.'}});
Object.assign(MOVES,{
 bp_hand:HNM('Dry Hand','✋','phys',1.15,'bp_hand',[34]),
 bp_wrap:HNM('Swaddling','⚔','phys',1.35,'bp_wrap',[52,62,72,92]),
 bp_choice:HNM('The Pharaoh\'s Choice','☥','mind',.8,'bp_choice',[78]),
 bp_scarabs:HNM('Scarabs','⚔⚔','phys',.75,'bp_scarabs',[58,70,82],{all:1}),
 bp_hands:HNM('Every Hand in the Tomb','⚔⚔','phys',1.05,'bp_hands',[56,66,76,96],{all:1}),
 bp_heart:HNM('The Weighing of the Heart','⚖','spirit',2,'bp_heart',[104],{low:1}),
 bp_sand:HNM('Buried With Him','⚔⚔','spirit',1.2,'bp_sand',[86,112],{all:1,mind:.3}),
 fs_bite:HNM('Rotten Bite','✋','phys',1.25,'fs_bite',[44]),
 fs_coil:HNM('Coils','⚔','phys',1.5,'fs_coil',[60,76,96],{low:1}),
 fs_feathers:HNM('Falling Feathers','⚔⚔','phys',.75,'fs_feathers',[54,64,74,86],{all:1}),
 fs_gaze:HNM('The Eye of a Dead God','☾','mind',1,'fs_gaze',[70],{fx:{weak:2,exposed:2},lab:'Seen'}),
 fs_breath:HNM('Breath of the Underworld','☠☠','spirit',1.2,'fs_breath',[72,88],{all:1,mind:.35}),
 fs_river:HNM('The River Rises','☠☠','spirit',1.45,'fs_river',[84,108],{all:1})});
MOBS.banprince.moves=['bp_choice','bp_wrap','bp_scarabs','bp_hand'];MOBS.deadserpent.moves=['fs_bite','fs_feathers','fs_gaze','fs_coil'];
const BP2=['bp_hands','bp_heart','bp_sand','bp_choice','bp_wrap'],FS2=[null,['fs_breath','fs_coil','fs_bite','fs_feathers'],['fs_river','fs_breath','fs_bite','fs_coil']],FSUP=[1,.5,.36],FSCLEAR=['weak','blind','exposed','panic','frenzy','bleed','fallen'];
const fsBoss=k=>{const e=B&&B.E&&B.E[k];return e&&e.id==='deadserpent'?e:null;};
// the signs over it only show the truth: nothing that strips a status can put out a lamp
const fsSigns=e=>{if(e.lit>0)e.fx.lamps=e.lit;else delete e.fx.lamps;if(e.down)e.fx.fallen=1;else delete e.fx.fallen;};
// it can't be killed while a lamp is lit: it lies there, and gets up
function fsFall(k,e){e.gone=0;e.mindKill=0;U[k].dying=0;e.hp=1;e.mind=Math.max(1,e.mind);e.fallen=(e.fallen||0)+1;e.lit--;e.down=1;fsSigns(e);for(const s of ['panic','charging','frenzy'])delete e.fx[s];
 e._up=Math.round(e.max0*FSUP[e.fallen]);shakeT=14;banner(e.lit?'It falls. A lamp goes out.':'It falls. The last lamp goes out.','#a0ffd8');const b=bodyOf(U[k]);for(let i=0;i<40;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*200,y:b.y+(Math.random()-.5)*160,vx:(Math.random()-.5)*4,vy:-1-Math.random()*3,life:40,col:i%3?'#38c898':'#e0ffe0'});}
FOERULE.deadserpent={hit(k,e,v){fsSigns(e);if(!e.down)return false;const n=Math.round((v.h||0)+(v.m||0)*.5);if(n>0){e._up=Math.max(Math.round(e.max0*FSUP[e.fallen]*.5),e._up-n);U[k].hurt=10;num(k,String(n),'#a0ffd8','off what gets up');render();}return true;},
 fall(k,e){if(!(e.lit>0)||e.down)return false;fsFall(k,e);return true;}};
const _checkEndBB=checkEnd;checkEnd=function(){if(B&&!B.over)for(const k of Object.keys(B.E)){const e=fsBoss(k);if(!e)continue;if(e.down){e.gone=0;U[k].dying=0;e.hp=Math.max(1,e.hp);e.mind=Math.max(1,e.mind);continue;}if(e.lit>0&&(e.hp<=0||e.mind<=0)){fsFall(k,e);render();}}return _checkEndBB();};
const _startFightBB=startFight;startFight=function(){const r=_startFightBB.apply(this,arguments);if(B)for(const e of Object.values(B.E))if(e.id==='deadserpent'&&!e.max0){e.max0=e.max;e.lit=2;fsSigns(e);}return r;};
// these two have been gods for a long time: anyone who isn't a Saint yet hits them softer and is hit harder
MOBS.banprince.godK=[1.3,.7];MOBS.deadserpent.godK=[1.2,.8];
const _calcBB=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcBB(base,el,kind,tg,src,scale);if(!B||!src||!tg)return r;const A=B.E[src],T=B.E[tg],K=(A||T)&&(MOBS[(A||T).id]||{}).godK;if(!K)return r;
 if(A&&B.P[tg]&&seqIn(tg)>4){r.v=Math.max(1,Math.round(r.v*K[0]));r.sub=(r.sub?r.sub+' ':'')+`+${Math.round(K[0]*100-100)}% Godhood`;}else if(T&&B.P[src]&&seqIn(src)>4){r.v=Math.max(1,Math.round(r.v*K[1]));r.sub=(r.sub||'').replace('−35% Godhood',`−${Math.round(100-65*K[1])}% Godhood`);}return r;};
const _enemyActBB=enemyAct;enemyAct=async function(k){const e=B.E[k];if(!e||e.id!=='banprince'&&e.id!=='deadserpent')return _enemyActBB(k);
 if(e.id==='banprince'){
  if(!e.shed&&e.hp<=e.max*.5){banner('The linen comes off. There is no prince in it.','#f4cc5c');const v=playFoe('bp_unwrap',k,aliveP());await wait(v.ms*.45);e.shed=1;e.moves=[...BP2];e.q=['bp_hands','bp_choice'];for(const s of ['weak','blind','exposed','panic','frenzy'])delete e.fx[s];await wait(v.ms*.55);return;}
  e.q=e.q.map(m=>/^bp_/.test(m)?m:rand(e.shed?BP2:MOBS.banprince.moves));if(!bigReady(e))return _enemyActBB(k);
  const M=MOVES[e.q[0]],pick=e.q[0]==='bp_choice',ch=aliveP().find(x=>B.P[x].fx.chosen),tn=aliveP().find(x=>B.P[x].fx.taunt);let only=null;
  if(pick){const L=aliveP().filter(x=>x!==ch);only=tn||rand(L.length?L:aliveP());}else if(!M.all)only=tn||ch||null;   // Provoke still wins
  return bigMove(k,e,{only,col:'#f4cc5c',k:t_=>!pick&&!M.all&&B.P[t_].fx.chosen?1.25:1,done:(t_,P)=>{if(pick&&P.hp>0){for(const x of Object.values(B.P))delete x.fx.chosen;P.fx.chosen=3;num(t_,'Chosen',STATUS.chosen.c);}}});}
 if(e.down){const n=e.fallen;banner(n===1?'It gets up. It is not all there.':'It gets up. There is hardly any of it left.','#a0ffd8');const v=playFoe('fs_rise',k,aliveP());await wait(v.ms*.5);e.down=0;for(const s of FSCLEAR)delete e.fx[s];e.max=Math.round(e.max0*FSUP[n]);e.hp=Math.min(e.max,e._up);e.mind=e.mmax=Math.max(1,Math.round(e.max*e.mmax/(e.max0*FSUP[n-1])));e.atk=Math.round(e.atk*11)/10;e.moves=[...FS2[n]];e.q=[FS2[n][0],rand(FS2[n].slice(1))];render();await wait(v.ms*.5);return;}
 const own=FS2[e.fallen||0]||MOBS.deadserpent.moves;e.q=e.q.map(m=>/^fs_/.test(m)?m:rand(own));e.moves=e.moves.filter(m=>/^fs_/.test(m));if(!bigReady(e))return _enemyActBB(k);return bigMove(k,e,{col:'#a0ffd8'});};
const _v9RoundBB=v9Round;v9Round=function(){_v9RoundBB();if(B&&!B.over)for(const p of Object.values(B.P))if(p.fx.chosen&&--p.fx.chosen<=0)delete p.fx.chosen;};
// what they leave behind, once each
const _victoryBB=victory;victory=function(){const ids=B?Object.values(B.E).filter(e=>e.hp<=0).map(e=>e.id):[],r=_victoryBB.apply(this,arguments);
 for(const [m,i,txt] of [['banprince','princemask','He takes off his face, and holds it out to you, very politely.'],['deadserpent','templelamp','One of the lamps is still warm. It lights when you pick it up.']])if(ids.includes(m)&&!G.flags['got_'+i]){G.flags['got_'+i]=1;G.items.push(i);save();setTimeout(()=>toast(`<b style="color:#e0b040">${ITEMS[i].n}</b><br>${txt}`),1500);}return r;};
