// ======================= Sequence 4 in a fight: Godhood and the Mythical form =======================
const seqIn=k=>{if(!B)return 10;if(B.P[k])return seqOf(B.P[k].m);return B.E[k]?B.E[k].seq:10;};
const _calcS4=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcS4(base,el,kind,tg,src,scale);if(!B||!src||!tg||src===tg)return r;const T=ST(tg),S=ST(src),sub=[];if(!T||!S||isFoe(src)===isFoe(tg))return r;
 if(seqIn(tg)<=4&&seqIn(src)>4){r.v*=.65;sub.push('−35% Godhood');}
 if(S.fx.mythic){r.v*=1.4;sub.push('+40% form');}if(T.fx.mythic){r.v*=.75;sub.push('−25% form');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
const formCost=P=>Math.max(1,Math.round((P.msp||P.sp)*FORMSP));
const _skillsOfS4=skillsOf;skillsOf=function(m){const s=_skillsOfS4(m);if(!inFight()||!m||m.merc||m.seq>4||!FORM4[m.path])return s;const P=B.P[m.id];if(!P)return s;
 const add=P.fx.mythic?FORM4[m.path].mv:P.formed?null:'mythform';if(!add||s.includes(add))return s;const i=s.indexOf('flee');if(i>=0)s.splice(i,0,add);else s.push(add);return s;};
const _actorSkillsS4=actorSkills;actorSkills=function(){const L=_actorSkillsS4(),P=B.P[B.actor];if(!P)return L;return L.map(a=>a.id==='mythform'?{...a,n:FORM4[P.m.path].n,sp:formCost(P),spPct:FORMSP*100}:a);};
const _customS4=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(!a||a.custom!=='mythform')return _customS4(a,k,tg,src,dst,tgs);const P=B.P[k];
 P.formed=1;P.fx.mythic=FORMR+1;fxAura(src,PATHS[P.m.path].eye,1100);shakeT=8;num(k,FORM4[P.m.path].n,'#ffe0a0');await wait(1000);return 'done';};
const _v9RoundS4=v9Round;v9Round=function(){_v9RoundS4();if(!B||B.over)return;for(const S of [...Object.values(B.P),...Object.values(B.E)])if(S.fx.mythic&&--S.fx.mythic<=0)delete S.fx.mythic;};
