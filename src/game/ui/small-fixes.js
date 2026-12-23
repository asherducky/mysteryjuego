// ======================= v21: Iron Cross Street mostly 1 foe, long notes stay longer =======================
const _startFightV21=startFight;startFight=function(l){const loc=typeof l==='string'&&LOC(G.region,l);let keep=null;
 if(loc&&loc.id==='east'&&loc.cnt&&actP().length<3&&Math.random()<.75){keep=loc.cnt;loc.cnt=[1,1];}try{return _startFightV21(l);}finally{if(keep)loc.cnt=keep;}};
const _toastV21=toast;toast=function(msg,ms){if(!ms){const len=String(msg).replace(/<[^>]*>/g,'').length;ms=Math.max((SET.note||4)*1000,Math.min(14000,1500+len*55));}return _toastV21(msg,ms);};

