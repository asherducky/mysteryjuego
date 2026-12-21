// ===== v27: bladework fixes — real 3-hit flurry, visible bleed, blade naming, new VFX =====
SKILLS.st_vein.tag='Blade · Bleed';SKILLS.st_vein.d='Dockside bladework: a deep cut. Bleeding 4';
SKILLS.st_flurry.tag='Blade · 3 hits';SKILLS.st_flurry.d='Three quick cuts';
STYLES.knife.n='Dockside Bladework';STYLES.knife.d='What the docks teach. Needs a knife, dagger, sword cane or sabre.';
let BLADEMV=null;
const _cm27=customMove;customMove=async function(a,k,...r){if(a&&a.custom==='wspec'&&(a.style==='knife'||a.id==='sp_ham'))BLADEMV=a;try{return await _cm27(a,k,...r);}finally{BLADEMV=null;}};
function bloodSpray(b,dir,n,big){for(let i=0;i<n;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*14,y:b.y-10+(Math.random()-.5)*20,vx:dir*(1+Math.random()*3)*(big?1.4:1),vy:1+Math.random()*1.5,life:20+Math.random()*12,col:Math.random()<.5?'#c01828':'#7a0a14'});}
const _wfx27=weaponFx;weaponFx=async function(Wp,src,dst,k,tg){const a=BLADEMV;if(!a||!dst)return _wfx27(Wp,src,dst,k,tg);
 const q=()=>{const v=U[tg]&&U[tg]._dmgQ;if(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
 const b=bodyOf(dst),dir=src.x<dst.x?1:-1,n=a.n2||1;lungeTo(src,dst,n>1?70:50,70);
 if(n>1){const T=[300,430,560];T.forEach((ms,i)=>at(ms,()=>{fx2({k:'slash',x:b.x-dir*6,y:b.y-8+(i-1)*14,a:(dir>0?0:Math.PI)+(i%2?.9:-.9),col:i===2?'#ffffff':'#d8d8e4',life:12,big:i===2});
   fx2({k:'star',x:b.x+(Math.random()-.5)*16,y:b.y-10+(i-1)*14,col:'#ffffff',life:8});bloodSpray(b,dir,4,0);shakeT=i===2?6:3;q();}));await wait(1250);}
 else{at(320,()=>{fx2({k:'slash',x:b.x,y:b.y-6,a:dir>0?.3:Math.PI-.3,col:'#e04050',life:16,big:1});shakeT=6;q();bloodSpray(b,dir,14,1);});
   at(380,()=>fx2({k:'slash',x:b.x,y:b.y+6,a:dir>0?.6:Math.PI-.6,col:'#801018',life:12}));await wait(1150);}
 const v=U[tg]&&U[tg]._dmgQ;while(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
// bleed: hits harder and leaves drops when it ticks
if(STATUS.bleed)STATUS.bleed.d='Loses 8% of max HP each round (at least 3).';
