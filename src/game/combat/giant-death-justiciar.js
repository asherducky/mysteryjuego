// ---- the mechanics ----
const _calc54=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc54(base,el,kind,tg,src,scale);if(!B||!src||!B.P[src])return r;const T=ST(tg),S=B.P[src],sub=[];
 if(T&&T.fx.punished&&S.m.path==='just'&&S.m.seq<=5){r.v*=1.6;sub.push('+60% punished');}
 if(CURSK==='execution'&&T&&T.fx.punished&&T.hp<T.max*.4){r.v*=2;sub.push('×2 execution');}
 if(CURSK==='gravespade'&&isFoe(tg)&&SPIRITY(B.E[tg].id)){r.v*=2;sub.push('×2 undead');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
const _enemyAct54=enemyAct;enemyAct=async function(k){const e=B.E[k],mv=e.q[0],M=MOVES[mv];
 if(M&&!M.self&&!e.fx.frenzy&&!e.fx.panic&&((M.el==='mind'&&e.fx.banmind)||(M.el!=='mind'&&e.fx.banphys))){e.q.shift();e.q.push(rand(e.moves));num(k,`${M.n}: forbidden`,'#e0d8a0');fx2({k:'cross',x:hd(U[k]).x,y:hd(U[k]).y+20,life:30,col:'#e0d8a0'});await wait(800);return;}
 return _enemyAct54(k);};
const _v9Round54=v9Round;v9Round=function(){_v9Round54();if(!B||B.over)return;
 for(const [k,e] of Object.entries(B.E)){if(e.hp<=0||e.gone)continue;
  if(e.fx.jurisd>0){const gone=['ward','guard','rage','sense'].filter(s=>e.fx[s]);gone.forEach(s=>delete e.fx[s]);const v=Math.round(e.mmax*.04);e.mind=Math.max(0,e.mind-v);num(k,gone.length?'Jurisdiction: '+gone.map(s=>STATUS[s].n).join(', '):'-'+v+' Mind','#e0d8a0');if(--e.fx.jurisd<=0)delete e.fx.jurisd;}
  for(const s of ['banmind','banphys'])if(e.fx[s]&&--e.fx[s]<=0)delete e.fx[s];}
 for(const [k,p] of Object.entries(B.P)){if(p.hp<=0||!(p.fx.thrall>0))continue;const t=aliveE();if(t.length&&U[k]){const tg=rand(t);if(!U[tg])continue;const b=bodyOf(U[tg]),x0=U[k].x-faceOf(U[k])*60;
   fx2({k:'pix',r:'face',pal:{k:'#2a2a24',w:'#e8e0d0'},x:x0,y:U[k].y-60,life:30,s:3});at(150,()=>{fx2({k:'line',x:b.x,y:b.y,a:-.7,len:60,d0:6,life:12,col:'#e8e0d0'});fx2({k:'shock',x:b.x,y:b.y,col:'#c8d0c0',r0:6,r1:40,life:14,w:3});});
   at(220,()=>{if(B&&!B.over&&B.E[tg].hp>0)applyHit(tg,{h:p.thrallD||10,el:'phys',sub:'risen dead'});});}
  if(--p.fx.thrall<=0)delete p.fx.thrall;}};
const _custom54=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k],E=B.E[tg];
 if(a.custom==='tgweapon'){const W=ITEMS[p.m.weapon]||{dmg:4,kind:'blunt'};const v=playVfx('wmastery',src,dst,a,[tg]);await wait(v.impact[0]);
  if(E&&E.hp>0){const c=calc(Math.round((W.dmg||4)*2.2+6),'phys',W.kind,tg,k,'phy');applyHit(tg,{h:c.v,el:'phys',sub:(W.n||'weapon')+' '+c.sub});}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='protection'){for(const x of aliveP()){const Q=B.P[x];Q.fx.guard=1;Q.fx.ward=(Q.fx.ward||0)+Math.round(14*fixOf(p));}p.fx.taunt=2;const v=playVfx('protection',src,dst,a,tgs);num(k,'Protection','#ffe0a0');await wait(v.ms);return 'done';}
 if(a.custom==='raisedead'){p.fx.thrall=4;p.thrallD=calc(10,'phys','',aliveE()[0]||tg,k,'spi').v;const v=playVfx('raisedead',src,src,a,[k]);await wait(v.ms);num(k,'The dead rise',STATUS.thrall.c);return 'done';}
 if(a.custom==='underdoor'){const v=playVfx('underdoor',src,dst,a,tgs);await wait(v.impact[0]);
  for(const t of aliveE()){const S=B.E[t];const c=calc(16,'spirit','',t,k);applyHit(t,{h:c.v,el:'spirit',m:Math.round(c.v*.4),sub:'the door pulls'});
   if(S.hp>0&&!S.boss&&S.hp<S.max*.2){num(t,'Pulled through','#9ab8b0');applyHit(t,{h:S.hp,el:'spirit',sub:'gone'});}}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='verdict'){const mv=E&&E.q[0],M=MOVES[mv]||MOVES.strike,s=M.el==='mind'?'banmind':'banphys';const v=playVfx('verdict',src,dst,a,[tg]);await wait(v.ms);if(E&&E.hp>0){E.fx[s]=2;num(tg,STATUS[s].n,STATUS[s].c);}return 'done';}
 if(a.custom==='sentence'){const n=E?Object.keys(E.fx).filter(s=>STATUS[s]).length:0;a._n=n;const v=playVfx('sentence',src,dst,a,[tg]);await wait(v.impact[0]);if(E&&E.hp>0){const c=calc(10+6*n,'phys','',tg,k,'phy');applyHit(tg,{h:c.v,el:'phys',sub:`${n} charges `+c.sub});}await wait(v.ms-v.impact[0]);return 'done';}
 return _custom54(a,k,tg,src,dst,tgs);};
