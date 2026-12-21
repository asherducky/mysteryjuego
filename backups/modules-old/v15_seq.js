// ---- v15: Sequence gap (×1.06 per step down, ×0.94 per step up, max 3), mercenaries are fragile hired hands ----
const MERCHP={thug:20,deckhand:18,marksman:14,doctor:12};
const unitSeq=k=>{const S=ST(k);if(!S)return null;if(B.P[k])return S.m&&S.m.merc?null:S.seq;return S.seq==null?null:S.seq;};
const seqGap=(src,tg)=>{if(!B||!src||!tg)return 0;const a=unitSeq(src),b=unitSeq(tg);if(a==null||b==null)return 0;
 if((a===10&&b===9)||(b===10&&a===9))return 0;return Math.max(-3,Math.min(3,b-a));};
const _calcSeq=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcSeq(base,el,kind,tg,src,scale);const g=seqGap(src,tg);
 if(g&&r&&typeof r.v==='number'){r.v=Math.max(1,Math.round(r.v*(g>0?Math.pow(1.06,g):Math.pow(.94,-g))));const tag=g>0?'Outclasses +'+Math.round((Math.pow(1.06,g)-1)*100)+'%':'Outclassed −'+Math.round((1-Math.pow(.94,-g))*100)+'%';r.sub=r.sub?r.sub+' · '+tag:tag;}return r;};
const _startFightSeq=startFight;startFight=function(l){const r=_startFightSeq(l);if(B)for(const P of Object.values(B.P))if(P.m&&P.m.merc){const h=MERCHP[P.m.cls]||15;P.max=h;P.hp=Math.min(P.hp,h);}if(typeof render==='function')render();return r;};
