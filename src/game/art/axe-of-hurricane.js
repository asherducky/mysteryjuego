// ----- the Axe of Hurricane, drawn as a pixel axe that chops -----
const AXES=[],AXEG=['..SSS.w.','.ESSSSww','EESSSSwb','EESSSSw.','EESSSSwb','.ESSSSww','..SSS.w.','......w.','......w.','......w.','......w.','......w.','......w.','......w.','......d.','......d.'],AXEC={S:'#8a9ab8',E:'#e8f0ff',w:'#5a3a22',b:'#2a2a34',d:'#3a2414'};
function drawAxes(){if(!AXES.length||typeof X==='undefined')return;const now=performance.now(),s=5;
 for(let n=AXES.length-1;n>=0;n--){const A=AXES[n],t=(now-A.t0)/A.dur;if(t<0)continue;if(t>1+A.hold/A.dur){AXES.splice(n,1);continue;}
  const e=Math.min(1,t),ease=e*e*(3-2*e),ang=-1.1+ease*2.8,fade=t>1?1-(t-1)*A.dur/A.hold:1;
  const draw=(a,al)=>{X.globalAlpha=al;const c=Math.cos(a*A.dr),sn=Math.sin(a*A.dr);
   for(let j=0;j<AXEG.length;j++)for(let i=0;i<AXEG[j].length;i++){const ch=AXEG[j][i];if(ch==='.')continue;const dx=(6-i)*A.dr,dy=j-(AXEG.length-1);
    const rx=dx*c-dy*sn,ry=dx*sn+dy*c;X.fillStyle=AXEC[ch];X.fillRect(Math.round((A.x+rx*s)/s)*s,Math.round((A.y+ry*s)/s)*s,s+1,s+1);}};
  X.save();if(e<1&&e>.15){draw(ang-.5,.18*fade);draw(ang-.25,.35*fade);}draw(ang,fade);X.restore();}}
const _drawFX2axe=drawFX2;drawFX2=function(){const r=_drawFX2axe.apply(this,arguments);try{drawAxes();}catch(e){}return r;};
