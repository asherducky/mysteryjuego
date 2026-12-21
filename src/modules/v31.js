// ===== v31: the betrayal is a fight — Varre walks in, takes you apart, and takes what he came for =====
const _cb31=checkBetrayal;let BETRAYING=0;
function betrayReady(){if(!G||G.flags.betrayed||BETRAYING||!G.met.varre)return false;const host=G.flags.vdeal==='host';
 if(!host&&trustOf('varre')<2)return false;return G.party.some(m=>m.path&&m.seq<=6);}
checkBetrayal=function(){if(!betrayReady())return;if(G.flags.suspect)return _cb31();if(B&&!B.over)return;
 BETRAYING=1;setTimeout(()=>{if(B&&!B.over){BETRAYING=0;return;}
  toast(G.flags.vdeal==='host'?'The quiet in your head starts to laugh. Then it steps out of you, and it is wearing Mr. Varre\'s face.':'Mr. Varre is waiting in your room. "Don\'t be alarmed, my friend. This won\'t take long."');
  startFight({id:'betrayal',n:'Mr. Varre',boss:['varre'],scene:'chapel',dz:4,betray:1});setMode('battle');
  if(B)for(const E of Object.values(B.E)){E.atk=Math.round(E.atk*3);E.mmax=E.mind=E.mind*2;}render();},400);};
const _applyHit31=applyHit;applyHit=function(k,v){if(B&&B.loc&&B.loc.betray&&v&&!isFoe(k)){const P=B.P[k];if(P){v={...v};if(v.h)v.h=Math.min(v.h,Math.max(0,P.hp-1));if(v.m)v.m=Math.min(v.m,Math.max(0,(P.mind||0)-1));}}return _applyHit31(k,v);};
const VLINES=['"Don\'t struggle. You\'ll only tire yourself."','"You were such good company, you know."','"Thank you for keeping it all warm for me."'];
const _v9Round31=v9Round;v9Round=function(){_v9Round31();if(!B||B.over||!B.loc||!B.loc.betray)return;const vk=Object.keys(B.E)[0];
 if(B.round<=3&&vk)num(vk,VLINES[B.round-1],'#c0a0ff');
 if(B.round>=4||aliveP().every(k=>B.P[k].hp<=Math.max(2,B.P[k].max*.1))){B.over='betray';if(vk){num(vk,'"There. That\'s everything."','#ffe080');fxAura(U[vk],'#8a6ac0',900);}
  setTimeout(()=>{_cb31();BETRAYING=0;G.inFight=0;FIGHT_END=Date.now();setMode('page');page('explore');},2200);}};
