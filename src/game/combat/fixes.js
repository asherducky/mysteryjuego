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
const _playSlotFl=playSlot;playSlot=function(n){const r=_playSlotFl(n),fled=G&&G.inFight,was=G;if(fled)setTimeout(()=>{if(G===was){G.inFight=0;const lost=Math.round(G.money*.25*12)/12;G.money-=lost;save();toast('You fled a fight by leaving. Lost '+cash(lost)+'.');page();}},300);return r;};

// ---- mercenaries are fragile hired hands ----
const MERCHP={thug:12,deckhand:11,marksman:9,doctor:8};
const _startFightSeq=startFight;startFight=function(l){const r=_startFightSeq(l);if(B)for(const P of Object.values(B.P))if(P.m&&P.m.merc&&!P.m.beast){const h=MERCHP[P.m.cls]||15;P.max=h;P.hp=Math.min(P.hp,h);}if(typeof render==='function')render();return r;};

