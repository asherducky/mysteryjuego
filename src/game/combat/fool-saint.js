// ======================= the Fool's Sequence 4 in a fight =======================
PASV.f4={id:'f4',p:'fool',s:4,r:'summoner',n:'One of Many',d:'+15% damage while a marionette or your Understudy is on the stage.'};
const onStage=k=>!!(B&&B.P[k]&&(B.P[k].fx.understudy||aliveE().some(x=>B.E[x].fx.frenzy&&B.E[x].puppetOf===k)));
const _calcFs=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcFs(base,el,kind,tg,src,scale);if(B&&src&&B.P[src]&&isFoe(tg)&&hasPv(src,'f4')&&onStage(src)){r.v=Math.max(1,Math.round(r.v*1.15));r.sub=(r.sub?r.sub+' ':'')+'+15% one of many';}return r;};
const _customFs=customMove;customMove=async function(a,k,tg,src,dst,tgs){const c=a&&a.custom,P=B.P[k];
 if(c==='mythform'&&P.m.path==='fool'){const v=playVfx('mythform',src,src,{...a,id:'mythform',vfx:'mythform'},[k]);await wait(v.ms*.42);P.formed=1;P.fx.mythic=FORMR+1;num(k,FORM4.fool.n,'#d8f2ff');await wait(v.ms*.58);return 'done';}
 if(c==='bestowal'){const v=playVfx('bestowal',src,src,a,[k]);await wait(v.ms);P.fx.understudy=4;num(k,'Understudy',STATUS.understudy.c);return 'done';}
 if(c==='grandshow'){const v=playVfx('grandshow',src,dst,a,tgs),I=v.impact&&v.impact.length>=3?v.impact:[1,2,3],seen=aliveP().length+aliveE().length-1,mul=1+.15*seen;let was=0;
  for(let i=0;i<3;i++){await wait(Math.max(1,I[i]-was));was=I[i];for(const x of aliveE()){const q=calc(a.hit.base*mul/3,'spirit','',x,k,'spi');applyHit(x,{h:q.v,el:'spirit',sub:i===2?`crowd of ${seen}`:['act one','act two'][i]});}}await wait(Math.max(1,v.ms-was));return 'done';}
 if(c==='wormtide'){const v=playVfx('wormtide',src,dst,a,tgs),i0=v.impact?v.impact[0]:1;await wait(i0);for(const x of aliveE()){const q=calc(a.hit.base,'spirit','',x,k,'spi');applyHit(x,{h:q.v,el:'spirit',sub:q.sub});if(B.E[x]&&B.E[x].hp>0)B.E[x].fx.exposed=Math.max(B.E[x].fx.exposed||0,2);}await wait(Math.max(1,v.ms-i0));return 'done';}
 return _customFs(a,k,tg,src,dst,tgs);};
// the Understudy repeats whatever just landed
const _applyHitFs=applyHit;applyHit=function(k,v){const r=_applyHitFs(k,v),a=B&&B.actor,P=a&&B.P[a];if(P&&P.fx.understudy&&isFoe(k)&&v&&!v.dot&&!v.echo&&!v.txt&&(v.h||v.m)&&!CURMV){const h=Math.round((v.h||0)*.4),m=Math.round((v.m||0)*.4);if(h||m){P._us=performance.now();
  setTimeout(()=>{if(!B||B.over||!B.E[k]||B.E[k].hp<=0||!U[k]||!U[a])return;const b=bodyOf(U[k]),s=hd(U[a]);fx2({k:'ribbon',x0:s.x-90,y0:s.y+20,x1:b.x,y1:b.y,col:'#e0c890',life:16});fx2({k:'shock',x:b.x,y:b.y,col:'#d8f2ff',r0:8,r1:60,life:18,w:4});for(let i=0;i<10;i++)fx2({k:'ember',x:b.x,y:b.y,vx:(Math.random()-.5)*8,vy:(Math.random()-.5)*8,life:22,col:i%2?'#a4dcf8':'#fce08c'});_applyHitFs(k,{...(h?{h}:{}),...(m?{m}:{}),el:v.el||'spirit',sub:'understudy',dot:1,echo:1});},320);}}return r;};
const _v9RoundFs=v9Round;v9Round=function(){_v9RoundFs();if(!B||B.over)return;for(const p of Object.values(B.P))if(p.fx.understudy&&--p.fx.understudy<=0)delete p.fx.understudy;};
// in the form, a weapon swing is a rope of worms with the weapon in it
const _basicFs=basicAttack;basicAttack=async function(W_,src,dst,k,tg){const P=B&&B.P[k];if(!P||!P.fx.mythic||P.m.path!=='fool')return _basicFs(W_,src,dst,k,tg);const rolls={[tg]:rollW(W_,{shots:W_.shots,hf:W_.hf,pel:W_.pel,tot:W_.tot},tg,k)};if(ITEMS[P.m.weapon]===W_)wmGain(P.m);
 const v=playVfx('wormlash',src,dst,{id:'wormlash',vfx:'wormlash',tg:'foe'},[tg]),i0=v.impact?v.impact[0]:1;await wait(i0);while(B&&!B.over&&rolls[tg].length)applyHit(tg,rolls[tg].shift());await wait(Math.max(1,v.ms-i0));};
const _victoryFs=victory;victory=function(){if(B&&G.region==='berserk')for(const p of Object.values(B.P))if(!p.m.merc)actEv(p.m,'berserk');return _victoryFs.apply(this,arguments);};
