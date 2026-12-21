// ---- v15 exploit fixes (from the QA audit) ----
// enemies resist a stun the round right after losing a turn to one, like the player does
const _nextTurnStun=nextTurn;nextTurn=async function(){if(B&&!B.over){const k=B.order[B.oi+1],e=B.E&&B.E[k];if(e&&e.hp>0&&e.fx.panic)e.lastStun=B.round;}return _nextTurnStun();};
const _performStun=perform;perform=async function(a,tg){const had={};if(B)for(const [k,e] of Object.entries(B.E))had[k]=e.fx.panic||0;const r=await _performStun(a,tg);
 if(B)for(const [k,e] of Object.entries(B.E))if(e.hp>0&&(e.fx.panic||0)>had[k]&&e.lastStun!=null&&e.lastStun>=B.round-1){e.fx.panic=had[k];if(!e.fx.panic)delete e.fx.panic;num(k,'Resisted','#ffe080');}
 return r;};
// Damage Transfer can't redirect a crushing blow
const _applyHitTr=applyHit;applyHit=function(k,v){const S=ST(k);if(S&&S.fx&&S.fx.transfer&&CURMV&&MOVES[CURMV.mv]&&MOVES[CURMV.mv].pierce){const t=S.fx.transfer;delete S.fx.transfer;const r=_applyHitTr(k,v);S.fx.transfer=t;return r;}return _applyHitTr(k,v);};
// refreshing mid-fight counts as fleeing a lost fight
const _startFightFl=startFight;startFight=function(l){const r=_startFightFl(l);if(B&&G){G.inFight=1;save();}return r;};
const _victoryFl=victory;victory=function(){if(G)G.inFight=0;return _victoryFl();};
const _defeatFl=defeat;defeat=function(){if(G)G.inFight=0;return _defeatFl();};
const _playSlotFl=playSlot;playSlot=function(n){const r=_playSlotFl(n);setTimeout(()=>{if(G&&G.inFight){G.inFight=0;const lost=Math.round(G.money*.25*12)/12;G.money-=lost;save();toast('You fled a fight by leaving. Lost '+cash(lost)+'.');page();}},300);return r;};
