// ======================= taming: a Moon Beyonder wins over a hurt animal, and it fights beside them =======================
// A tamed beast is a kind of hireling (merc:1), so gear, potions and Sequences leave it alone. beast: its id in MOBS. grow: 0 to 10, one for every fight won.
// The more hurt it is, the better the odds: 10% at full HP, 80% on its last legs, +10% for each Sequence it is weaker than the Moon Beyonder.
const BEASTMAX=6,BEASTLINE=2,BEASTGROW=10,BEASTREST=3;
const NOTANIMAL=new Set(['paperdemon','shapeshift','catastrophe','dreamcatcher','werewolf','pirate','puppetinsect']);  // these only sound like animals
const beasts=()=>G.party.filter(m=>m.beast),rosterN=()=>G.party.length-beasts().length;
const canTame=id=>!!MOBS[id]&&isBeast(id)&&!MOBS[id].boss&&!MOBS[id].rogue;
const moonIn=L=>L.some(m=>m&&m.path==='moon'&&m.seq<=8);

// ---- the odds ----
// [chance, why not]
function tameOdds(tg,k){const E=B&&B.E[tg],P=B&&B.P[k];if(!E||!P)return [0,''];
 if(!canTame(E.id)||E.boss||E.path||B.loc.elite||B.loc.duel)return [0,'not an animal you can tame'];
 if(E.seq<P.m.seq)return [0,'stronger than you, it won\'t listen'];
 if(beasts().length>=BEASTMAX)return [0,`you already keep ${BEASTMAX} beasts`];
 return [Math.min(.9,.1+.7*(1-Math.max(0,E.hp/E.max))+.1*(E.seq-P.m.seq)),''];}
Object.assign(SKILLS.tamebeast,{tg:'foe',cd:0,tag:'Tame an Animal · or Summon 4 Rounds',d:'You hold out a hand. The more hurt an animal is, the likelier it comes with you for good. If it won\'t, or can\'t, another beast answers and fights beside you for 4 rounds'});
const _customTame=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(!a||a.id!=='tamebeast')return _customTame(a,k,tg,src,dst,tgs);
 const [ch]=tameOdds(tg,k),E=B.E[tg];if(!(ch>0))return _customTame(a,k,k,src,src,[k]);
 const v=playVfx(a.vfx,src,src,a,[k]);await wait(v.ms);if(!B||B.over||E.hp<=0)return 'done';
 if(Math.random()<ch){tameIt(tg,k);await wait(900);return 'done';}
 num(tg,`Won't come (${Math.round(ch*100)}%)`,'#c8b090');const p=B.P[k];p.strain=null;p.fx.beast=4;p.beastD=calc(11,'phys','',tg,k,'spi').v;await wait(300);num(k,'Another beast answers',STATUS.beast.c);return 'done';};
function tameIt(tg,k){const E=B.E[tg],M=MOBS[E.id],u=U[tg],b=bodyOf(u);E.hp=0;E.gone=1;E.tamed=1;u.dying=1;E.fx={};num(tg,'Tamed!','#ffe090');
 for(let i=0;i<24;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*70,y:b.y+(Math.random()-.5)*70,vx:-2-Math.random()*3,vy:-1-Math.random()*2,life:36,col:i%3?'#ffd890':'#ff9080'});fx2({k:'halo',x:b.x,y:b.y,col:'#ffd890',life:44});
 G.merc++;const m={id:'b'+G.merc,name:M.n,merc:1,beast:E.id,cls:'bst_'+E.id,weapon:'cane',body:'wool',acc:null,art:null,look:{},grow:0,left:1};G.party.push(m);save();
 setTimeout(()=>toast(`<b style="color:#e0c870">${M.n} is yours.</b><br>Add it to your lineup and name it on the Party page.`),900);}

// ---- what it can do: its own attacks, the plain one free and the rest every other round ----
const BEASTFX={pounce:'hop',strike:'claw',rend:'claw',smash:'slam',roar:'wail',curse:'gaze',drag:'lash',wail:'wail',ink:'ink',wave:'wave',latch:'bite'};
const beastMoves=id=>{const L=[...new Set(MOBS[id].moves)].filter(m=>MOVES[m]&&MOVES[m].el&&!MOVES[m].tactic&&!MOVES[m].self);if(!L.length)L.push('bite');
 return L.sort((a,b)=>(MOVES[a].all?1:0)-(MOVES[b].all?1:0)||MOVES[a].m-MOVES[b].m).slice(0,4);};
for(const id of Object.keys(MOBS))if(canTame(id)){const M=MOBS[id],mv=beastMoves(id);
 Object.defineProperty(MERCS,'bst_'+id,{enumerable:false,value:{n:M.n,cost:0,st:{phy:5,end:5,mnd:5,spi:0,spd:5},weapon:'cane',body:'wool',skills:mv.map((m,i)=>i?'bm_'+m:'bf_'+m),look:{}}});
 mv.forEach((m,i)=>{const V=MOVES[m],sid=(i?'bm_':'bf_')+m,w=V.m>=1.5?'Heavy':'Medium',el=V.el==='phys'?'Physical':V.el==='mind'?'Mind':'Spirit';if(SKILLS[sid])return;
  SKILLS[sid]={n:V.n,sp:0,cd:i?2:0,tg:V.all?'foes':'foe',tag:`${w} ${el}${V.all?' · All':''}`,d:(V.all?'It goes for every foe at once':'It goes for one foe')+(V.pst&&STATUS[V.pst.k]?`. ${Math.round(V.pst.ch*100)}% ${V.pst.lab||STATUS[V.pst.k].n}`:'')+(V.leech?'. Heals it for half the damage':''),custom:'beastmv',mv:m};if(i)COOLS.add(sid);});}
const _skillsOfBst=skillsOf;skillsOf=function(m){return m&&m.beast?[...MERCS[m.cls].skills,'guard','flee']:_skillsOfBst(m);};
const beastBase=m=>{const s=MOBS[m.beast].seq,T=scOf(s),mid=foeMid(s,false);return T.foe*.28*(.8+.02*m.grow)*Math.max(.85,Math.min(1.15,Math.pow(MOBS[m.beast].atk/mid.atk,.6)))/T.pow;};
const _customBst=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(!a||a.custom!=='beastmv')return _customBst(a,k,tg,src,dst,tgs);
 const m=B.P[k].m,M=MOVES[a.mv],T=tgs.filter(x=>B.E[x]&&B.E[x].hp>0),phys=M.el==='phys',base=beastBase(m)*M.m;if(!T.length)return 'done';
 const vals=T.map(x=>{if(!roll(hitChance(94,phys?'blade':'mind',x,k)))return {txt:'Miss'};const c=calc(base,M.el,'',x,k);return M.el==='mind'?{m:c.v,sub:c.sub}:{h:c.v,el:M.el,sub:c.sub};});
 const fx=MOBFX[M.fx]?M.fx:MOBFX[BEASTFX[a.mv]]?BEASTFX[a.mv]:'bite';queue(T[0],[vals[0]]);MFXT=()=>aliveE();
 try{MOBFX[fx](src,U[T[0]],()=>hurtHook(U[T[0]]));await wait(1050);if(!B)return 'done';
  T.slice(1).forEach((x,i)=>applyHit(x,vals[i+1]));let sum=0;
  T.forEach((x,i)=>{const v=vals[i],E=B.E[x];if(v.txt)return;sum+=(v.h||0)+(v.m||0);if(M.pst&&E.hp>0&&Math.random()<M.pst.ch){E.fx[M.pst.k]=Math.max(E.fx[M.pst.k]||0,M.pst.v);num(x,M.pst.lab||STATUS[M.pst.k].n,STATUS[M.pst.k].c);}});
  if(M.leech&&sum){const P=B.P[k],g=Math.round(sum*M.leech);P.hp=Math.min(P.max,P.hp+g);num(k,'+'+g,EL.heal,'drained');}await wait(250);}finally{MFXT=null;}
 return 'done';};

// ---- how strong it is: a little under a person of its Sequence, who also has gear and passives ----
const _derivedBst=derived;derived=function(m){if(!m||!m.beast||!MOBS[m.beast])return _derivedBst(m);
 const M=MOBS[m.beast],T=scOf(M.seq),mid=foeMid(M.seq,false),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hp=T.hp[1]*(.85+.035*m.grow)*cl(Math.pow(M.hp/mid.hp,.6),.85,1.3);
 return {hp:Math.round(hp),mind:Math.round(hp*cl(Math.pow(M.mind/M.hp,.6),.65,1.2)),sp:0,spd:Math.round(M.spd+(10-M.seq)*4),accB:0,phyB:0,spiM:1,dmgB:0,defP:.05+.04*(10-M.seq),defM:.05+.04*(10-M.seq),pow:T.pow,hpw:T.hp[1]/45};};
const _seqLabelBst=seqLabel;seqLabel=function(m){return m&&m.beast?`${SEQN(MOBS[m.beast].seq)} · Tamed beast`:_seqLabelBst(m);};

// ---- how it looks on your side of the street ----
function beastFit(u,w,h){for(const p of [6,5,4,3,2]){u.px=p;sizeUnit(u);if(!u.ww||u.ww*2<=w&&u.hh<=h)break;}return u;}
const _partyUnitBst=partyUnit;partyUnit=function(m,i){if(!m.beast)return _partyUnitBst(m,i);const p=[[130,512],[250,500],[370,518]][i]||[130,512];
 return beastFit({...MOBS[m.beast].look,x:p[0],y:p[1],flip:0,key:m.id},210,230);};

// ---- who may stand in the lineup ----
const beastOK=(m,L)=>!m.beast||!(m.rest>0)&&moonIn(L);
const _toLineBst=toLine;toLine=function(id){const m=G.party.find(x=>x.id===id),L=actP();if(m&&m.beast&&!L.includes(m)){
  if(m.rest>0){toast(`${m.name} is hurt. It needs ${m.rest} more fight${m.rest>1?'s':''} of rest.`);return;}
  if(!moonIn(L)){toast('A beast only follows a Moon Beyonder. Put one in the lineup first.');return;}
  if(L.filter(x=>x.beast).length>=BEASTLINE){toast(`${BEASTLINE} beasts at a time.`);return;}}
 return _toLineBst(id);};

// ---- after a fight: it learns, or it needs rest ----
function beastsAfter(win){if(!B)return;for(const m of beasts()){const p=B.P[m.id];if(!p){if(m.rest>0)m.rest--;continue;}
  if(p.hp<=0){m.rest=BEASTREST;setTimeout(()=>toast(`${m.name} is hurt and needs ${BEASTREST} fights of rest.`),1500);}else if(win&&m.grow<BEASTGROW&&++m.grow===BEASTGROW)setTimeout(()=>toast(`<b>${m.name} is fully grown.</b>`),1500);}actP();}
const _victoryBst=victory;victory=function(){beastsAfter(true);return _victoryBst.apply(this,arguments);};
const _defeatBst=defeat;defeat=function(){beastsAfter(false);return _defeatBst.apply(this,arguments);};
const _startFightBst=startFight;startFight=function(){const r=_startFightBst.apply(this,arguments);if(B)for(const P of Object.values(B.P))if(P.m.beast)P.seq=MOBS[P.m.beast].seq;return r;};

// ---- the odds, shown while you choose who to hold your hand out to ----
const _renderTame=render;render=function(){const r=_renderTame.apply(this,arguments);if(B&&B.sel&&B.sel.a.id==='tamebeast'&&MODE==='battle'){const k=B.sel.list[B.sel.i],[c,why]=tameOdds(k,B.actor),h=$('hint');
  if(h)h.textContent=c>0?`Tame ${NM(k)}: ${Math.round(c*100)}% chance`:`${NM(k)}: ${why}. Calls a beast for 4 rounds`;}return r;};

// ---- the Party page ----
let BSTGO=null;
function nameBeast(id,v){const m=G.party.find(x=>x.id===id);if(!m)return;m.name=String(v||'').replace(/[<>&"'`]/g,'').trim().slice(0,18)||MOBS[m.beast].n;save();page();}
function freeBeast(id){const m=G.party.find(x=>x.id===id);if(!m||!m.beast)return;G.party=G.party.filter(x=>x!==m);BSTGO=null;actP();save();toast(`${m.name} looks back once, and goes.`);page();}
function beastCard(m,cid,on){const d=derived(m);AFTER.push(()=>{const u=beastFit({...MOBS[m.beast].look,x:80,y:205,flip:0,key:m.id},150,180);drawPreview(cid,u);});
 return `<div class="box" style="${on?'border-color:#c9a24a55':''}"><div class="ptop"><canvas id="${cid}" width="160" height="230"></canvas></div>
  <input value="${esc(m.name)}" maxlength="18" aria-label="Name" onchange="nameBeast('${m.id}',this.value)" title="Click to rename" style="width:100%;box-sizing:border-box;color:#c9a24a;font:bold 1em inherit;font-family:inherit;font-size:inherit;background:#0000;border:0;border-bottom:1px dashed #5a4a2a;padding:2px 0;margin-bottom:3px">
  <div class="small">${m.name===MOBS[m.beast].n?'':MOBS[m.beast].n+' · '}${seqLabel(m)}</div>
  <p class="small">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}</p>
  <p class="small">${m.rest>0?`<span style="color:#e8a49a">Hurt: rests for ${m.rest} more fight${m.rest>1?'s':''}</span>`:m.grow>=BEASTGROW?'Fully grown':`Growth ${m.grow}/${BEASTGROW}, one for each win`}</p>
  <p class="small">${MERCS[m.cls].skills.map(s=>SKILLS[s].n).join(' · ')}</p>
  <div class="v33btns">${BSTGO===m.id?`<button onclick="freeBeast('${m.id}')">Yes, let it go</button><button onclick="BSTGO=null;page()">Keep it</button>`:`<button class="${on?'':'gold'}" ${!on&&m.rest>0?'disabled':''} onclick="toLine('${m.id}')">${on?'Bench':'Add to lineup'}</button><button onclick="BSTGO='${m.id}';page()">Let it go</button>`}</div></div>`;}
