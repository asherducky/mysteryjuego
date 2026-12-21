// ---- v15 softlock fix: end the fight whenever a side is gone, whatever killed it ----
const _nextTurnV15=nextTurn;nextTurn=async function(){if(!B||B.over)return;if(checkEnd())return;return _nextTurnV15();};
const _endRoundV15=endRound;endRound=function(){if(B&&!B.over&&checkEnd())return;v9RoundGuard=1;return _endRoundV15();};
let v9RoundGuard=0;
const _v9RoundFix=v9Round;v9Round=function(){_v9RoundFix();if(B&&!B.over)checkEnd();};
// watchdog: late hits (bleed ticks, turrets, delayed impacts) can kill the last foe after every check ran
setInterval(()=>{if(typeof B==='undefined'||!B||B.over||B.busy)return;if(!aliveE().length||!aliveP().length){B.wd=(B.wd||0)+1;if(B.wd>=2){B.wd=0;checkEnd();}}else B.wd=0;},400);
const _applyHitSafe=applyHit;applyHit=function(k,v){if(!B||!U[k]||!ST(k))return;return _applyHitSafe(k,v);};
const _playVfxSafe=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src||!dst)return {ms:300,impact:[]};return _playVfxSafe(kind,src,dst,a,tgs);};
