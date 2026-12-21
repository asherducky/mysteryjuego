// ---- v15 softlock fix: end the fight whenever a side is gone, whatever killed it ----
const _nextTurnV15=nextTurn;nextTurn=async function(){if(!B||B.over)return;if(checkEnd())return;return _nextTurnV15();};
const _endRoundV15=endRound;endRound=function(){if(B&&!B.over&&checkEnd())return;v9RoundGuard=1;return _endRoundV15();};
let v9RoundGuard=0;
const _v9RoundFix=v9Round;v9Round=function(){_v9RoundFix();if(B&&!B.over)checkEnd();};
// watchdog: late hits (bleed ticks, turrets, delayed impacts) can kill the last foe after every check ran
setInterval(()=>{if(typeof B==='undefined'||!B||B.over||B.busy)return;if(!aliveE().length||!aliveP().length){B.wd=(B.wd||0)+1;if(B.wd>=2){B.wd=0;checkEnd();}}else B.wd=0;},400);

const _applyHitSafe=applyHit;applyHit=function(k,v){if(!B||!U[k]||!ST(k))return;return _applyHitSafe(k,v);};
const _playVfxSafe=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src||!dst)return {ms:300,impact:[]};const v=_playVfxSafe(kind,src,dst,a,tgs);return v||{ms:600,impact:[300]};};
// ---- v15 exploit fixes (from the QA audit) ----
// enemies resist a stun the round right after losing a turn to one, like the player does
const _nextTurnStun=nextTurn;nextTurn=async function(){if(B&&!B.over){let i=B.oi+1;while(i<B.order.length){const st=ST(B.order[i]);if(st&&st.hp>0&&!st.gone)break;i++;}const k=B.order[i],e=B.E&&B.E[k];
 if(e&&e.hp>0&&e.fx.panic){if(e.lastStun===B.round-1&&!(e.brokeR!=null&&e.brokeR>=B.round-2)){delete e.fx.panic;num(k,'Resisted','#ffe080');e.lastStun=-9;}else e.lastStun=B.round;}}return _nextTurnStun();};

// Damage Transfer can't redirect a crushing blow
const _applyHitTr=applyHit;applyHit=function(k,v){const S=ST(k);if(S&&S.fx&&S.fx.transfer&&CURMV&&MOVES[CURMV.mv]&&MOVES[CURMV.mv].pierce){const t=S.fx.transfer;delete S.fx.transfer;const r=_applyHitTr(k,v);S.fx.transfer=t;return r;}return _applyHitTr(k,v);};
// refreshing mid-fight counts as fleeing a lost fight
const _startFightFl=startFight;startFight=function(l){const r=_startFightFl(l);if(B&&G){G.inFight=1;save();}return r;};
const _victoryFl=victory;victory=function(){if(G)G.inFight=0;return _victoryFl();};
const _defeatFl=defeat;defeat=function(){if(G)G.inFight=0;return _defeatFl();};
const _playSlotFl=playSlot;playSlot=function(n){const r=_playSlotFl(n);setTimeout(()=>{if(G&&G.inFight){G.inFight=0;const lost=Math.round(G.money*.25*12)/12;G.money-=lost;save();toast('You fled a fight by leaving. Lost '+cash(lost)+'.');page();}},300);return r;};

// ---- v15: Sequence gap (×1.06 per step down, ×0.94 per step up, max 3), mercenaries are fragile hired hands ----
const MERCHP={thug:20,deckhand:18,marksman:14,doctor:12};
const unitSeq=k=>{const S=ST(k);if(!S)return null;if(B.P[k])return S.m&&S.m.merc?null:S.seq;return S.seq==null?null:S.seq;};
const seqGap=(src,tg)=>{if(!B||!src||!tg)return 0;const a=unitSeq(src),b=unitSeq(tg);if(a==null||b==null)return 0;
 if((a===10&&b===9)||(b===10&&a===9))return 0;return Math.max(-3,Math.min(3,b-a));};
const _calcSeq=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcSeq(base,el,kind,tg,src,scale);const g=seqGap(src,tg);
 if(g&&r&&typeof r.v==='number'){r.v=Math.max(1,Math.round(r.v*(g>0?Math.pow(1.06,g):Math.pow(.94,-g))));const tag=g>0?'Outclasses +'+Math.round((Math.pow(1.06,g)-1)*100)+'%':'Outclassed −'+Math.round((1-Math.pow(.94,-g))*100)+'%';r.sub=r.sub?r.sub+' · '+tag:tag;}return r;};
const _startFightSeq=startFight;startFight=function(l){const r=_startFightSeq(l);if(B)for(const P of Object.values(B.P))if(P.m&&P.m.merc){const h=MERCHP[P.m.cls]||15;P.max=h;P.hp=Math.min(P.hp,h);}if(typeof render==='function')render();return r;};

