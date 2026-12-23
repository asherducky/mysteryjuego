// How the bots think in a fight. careless: any move. sensible: the move that has worked best, heals and items when low. sharp: also focuses, guards and uses statuses.
// LEARN remembers what each move really did (share of a foe's life), so moves with odd rules are judged fairly.
const LEARN={};
process.on('unhandledRejection',e=>{module.exports.crashes.push(String(e&&e.message||e));});
async function fight(g,style='sensible',maxRounds=40){
 const {ev,until}=g;const crashes=module.exports.crashes;crashes.length=0;
 const st={rounds:0,dealt:0,taken:0,turns:0,uses:{}};
 const ready=()=>ev('!B||!!B.over||(!!B.actor&&!B.busy)');
 const life=ev('(()=>{const L=()=>{let s=0;for(const e of Object.values(B.E)){const gone=e.hp<=0||e.gone;s+=gone?0:Math.min(e.hp/e.max,e.mmax>0?e.mind/e.mmax:1);}return s;};return L;})()');
 const own=ev('(()=>()=>{let s=0;for(const p of Object.values(B.P))s+=Math.max(0,p.hp/p.max)+Math.max(0,p.mind/p.mmax)*.5;return s;})()');
 for(;;){if(!await until(ready)){st.stuck=1;break;}
  if(crashes.length){st.crash=crashes[0];break;}
  if(ev('!B||!!B.over'))break;
  const V=ev(`(()=>{const p=B.P[B.actor],m=p.m,l=actorSkills();return {r:B.round,k:B.actor,hp:p.hp/p.max,mind:p.mind/p.mmax,sp:p.sp,msp:p.msp,key:(m.path||(m.merc?m.cls:'mundane'))+(m.path?m.seq:''),fx:Object.keys(p.fx),
   low:Math.min(...aliveP().map(x=>B.P[x].hp/B.P[x].max)),n:aliveE().length,loc:B.loc.id,
   foes:aliveE().map(k=>{const e=B.E[k];return {k,s:Math.min(e.hp/e.max,e.mind/(e.mmax||1)),hp:e.hp,q:MOVES[e.q[0]]&&MOVES[e.q[0]].m||1,boss:!!e.boss};}),
   sk:l.map((a,i)=>({i,id:a.id,sp:a.sp||0,tg:a.tg,cd:!!a.cdL,h:!!a.hit,heal:!!(a.heal),s:a.st&&a.st.k,item:/^use_/.test(a.id)}))};})()`);
  if(!V.foes.length){await until(()=>ev('!B||!!B.over||(aliveE().length>0&&!!B.actor&&!B.busy)'),900);if(ev('!B||!!B.over'))break;if(++st.same>6){st.stuck=1;break;}continue;} // a slow hit just finished them: the fight is about to end
  if(V.r>maxRounds){st.long=1;break;}st.rounds=V.r;st.turns++;
  let can=V.sk.filter(a=>!a.cd&&a.sp<=V.sp&&a.id!=='flee'&&a.id!=='use_potion'&&!(st.ban&&st.ban[a.id+V.r]));if(!can.length)can=V.sk.filter(a=>a.id==='atk');
  let pick;
  const L=a=>{const x=LEARN[V.key+':'+a.id];return x?x.v:.6;};
  if(style==='careless'){const o=can.filter(a=>!a.item);pick=o[Math.random()*o.length|0];if(Math.random()<.35)pick=can.find(a=>a.id==='atk')||pick;}
  else{
   const has=id=>can.find(a=>a.id===id);
   if(V.hp<.4&&has('use_bandage'))pick=has('use_bandage');else if(V.mind<.35&&has('use_salts'))pick=has('use_salts');
   if(!pick&&V.low<.5){const h=can.filter(a=>a.heal&&!a.item);if(h.length&&Math.random()<.7)pick=h[Math.random()*h.length|0];}
   if(!pick&&style==='sharp'&&V.r===1){const b=can.filter(a=>!a.h&&!a.item&&a.id!=='guard'&&(a.tg==='self'||a.tg==='party'));if(b.length&&Math.random()<.6)pick=b[Math.random()*b.length|0];}
   if(!pick&&V.hp<.3&&style==='sharp'&&has('guard')&&V.foes.some(f=>f.q>=1.5))pick=has('guard');
   if(!pick){const o=can.filter(a=>!a.item&&a.id!=='guard');if(Math.random()<.12)pick=o[Math.random()*o.length|0];
    else{const thr=style==='sharp'?1:.9;o.sort((a,b)=>L(b)*(b.sp>V.sp*thr&&V.r<3?.9:1)-L(a)*(a.sp>V.sp*thr&&V.r<3?.9:1));pick=o[0];}}}
  if(!pick)pick=V.sk[0];
  let tg=V.k;const foe=V.foes.slice().sort((a,b)=>a.s-b.s||a.hp-b.hp);
  if(pick.tg==='foe'||pick.tg==='foes')tg=style==='careless'?V.foes[Math.random()*V.foes.length|0].k:foe[0].k;
  else if(pick.tg==='ally')tg=ev('aliveP().sort((a,b)=>B.P[a].hp/B.P[a].max-B.P[b].hp/B.P[b].max)[0]');
  const a0=life(),o0=own();let done=0;
  g.box.BOT.act=[pick.i,tg];
  const turn=ev('B.oi+":"+B.round');
  const p=ev('(()=>{const a=actorSkills()[BOT.act[0]];if(isFoe(BOT.act[1]))B.target=BOT.act[1];return Promise.resolve(perform(a,BOT.act[1]));})()');
  let a1=null;await until(()=>{if(ev('!B')||ev('!!B.over')||ev('B.oi+":"+B.round')!==turn){if(a1==null)a1=ev('!B')?0:life();return true;}return ready();});
  if(ev('!!B&&!B.over')&&ev('B.oi+":"+B.round')===turn){(st.ban=st.ban||{})[pick.id+V.r]=1;if(++st.same>6){st.stuck=1;break;}}else st.same=0;
  if(a1==null)a1=ev('!B')?0:life();const d=Math.max(0,a0-a1);st.dealt+=d;st.uses[pick.id]=(st.uses[pick.id]||0)+1;
  const K=V.key+':'+pick.id,x=LEARN[K]||(LEARN[K]={v:.35,n:0});x.n++;const val=d+(pick.s?.05:0);x.v+=(val-x.v)/Math.min(12,x.n+1);
 }
 st.win=ev("!!B&&B.over==='win'");st.res=ev("B&&B.over")||(st.stuck?'stuck':st.long?'too long':'crash');if(ev('!!B'))st.left=ev('Object.values(B.P).reduce((a,p)=>a+Math.max(0,p.hp/p.max),0)/Object.keys(B.P).length');
 await until(()=>false,400); // let the after-fight notes and rewards finish
 return st;}
module.exports={fight,LEARN,crashes:[]};
