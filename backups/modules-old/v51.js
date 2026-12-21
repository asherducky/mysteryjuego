// ===== v51: Grave Warden attack: windup, lunge, live chain lash =====
// the chain is drawn live, so it's cut out of the lunge image (the hand stays)
WARDENATK.rows=WARDENATK.rows.map(r=>r.slice(0,43));delete SPR.WPXA;
const WCH={wind:.28,lash:.6};   // seconds: windup on the idle pose, then the lunge with the lash
const wPhase=()=>{if(!CURMV)return null;const now=performance.now()/1000;if(CURMV._t0==null)CURMV._t0=now;return now-CURMV._t0;};
const _sprite51=sprite;sprite=function(u,f){if(u.model==='wardenpx'&&CURMV&&CURMV.mv!=='chainlash'){const s=CURMV;CURMV=null;try{return _sprite51(u,f);}finally{CURMV=s;}}if(u.model==='wardenpx'&&CURMV){const e=wPhase();if(e<WCH.wind){const s=CURMV;CURMV=null;try{return _sprite51(u,f);}finally{CURMV=s;}}}return _sprite51(u,f);};
function wChain(u){const e=wPhase();if(e==null||e<WCH.wind)return;const pc=(e-WCH.wind)/WCH.lash;if(pc>1)return;
 const ext=pc<.35?pc/.35:pc<.6?1:1-(pc-.6)/.4;if(ext<=0)return;
 const p=PX,ps=pose(u),R=WARDENATK.rows,w=R[0].length,h=R.length,x=Math.round((u.x+(ps.ox||0))/p)*p,X0=x-Math.floor(w/2)*p,Y0=u.y-h*p;
 const hx=X0+(w-1-35)*p,hy=Y0+37*p;
 const foes=Object.values(U).filter(v=>v&&v!==u&&typeof v.x==='number'&&v.x<u.x-60&&!v.dead);
 for(const [fi,tg] of (foes.length?foes:[null]).entries()){
 const ex=tg?tg.x+30:hx-380,ey=tg?tg.y-(tg.hh||200)*.55:hy-40,cx=(hx+ex)/2,cy=Math.min(hy,ey)-110-fi*25;
 const n=Math.max(6,Math.round(Math.hypot(ex-hx,ey-hy)/(p*2))),m=Math.round(n*ext);let lx,ly;
 for(let i=0;i<=m;i++){const s=i/n,a=(1-s)*(1-s),b=2*(1-s)*s,c=s*s,X=Math.round((a*hx+b*cx+c*ex)/p)*p,Y=Math.round((a*hy+b*cy+c*ey)/p)*p;
  if(i%2){rect(X,Y,p*2,p,'#c8c2e4');rect(X,Y+p,p*2,p,'#5a5578');}else{rect(X,Y-p,p,p*2,'#948eb0');rect(X+p,Y-p,p,p*2,'#2a2640');}lx=X;ly=Y;}
 if(lx!=null){rect(lx-p,ly-p,p*3,p*3,'#e8e4f8');rect(lx,ly,p,p,'#5a5578');
  if(ext>=.98)for(let k=0;k<8;k++){const a=k/8*6.283,r=p*(3+((performance.now()/50)|0)%2);rect(Math.round((lx+Math.cos(a)*r)/p)*p,Math.round((ly+Math.sin(a)*r)/p)*p,p,p,'#c8c2e4');}}}}
drawModel=(function(_d){return function(u,sil){const r=_d(u,sil);if(u&&u.model==='wardenpx'&&CURMV&&CURMV.mv==='chainlash'&&!sil)try{wChain(u);}catch(e){artErr(e);}return r;};})(drawModel);

// Eternal Chains: a rare lash at the whole party's Mind
MOVES.chainlash={n:'Eternal Chains',g:'⛓☾',el:'mind',m:1.5,all:1,d:'Chains of the grave lash every foe at once, tearing at the mind.'};
const _enemyAct51=enemyAct;enemyAct=async function(k){const e=B.E[k],u=U[k];
 if(e&&u&&u.model==='wardenpx'&&e.q&&e.q.length){if(e.q[0]==='chainlash'&&e._lastLash)e.q[0]='strike';
  else if(e.q[0]!=='chainlash'&&!e._lastLash&&Math.random()<.14)e.q[0]='chainlash';e._lastLash=e.q[0]==='chainlash';}
 return await _enemyAct51(k);};
