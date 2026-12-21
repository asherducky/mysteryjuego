// ======================= CUSTOM VFX =======================
const FX2=[];
const fx2=o=>FX2.push(Object.assign({f:0},o));
const at=(ms,fn)=>setTimeout(()=>{if(B&&!B.over||B&&B.over)fn();},ms);
function hd(u){return head(u);}
function lungeTo(src,dst,dur=50,gap=80){const sgn=src.flip?-1:1;anim(src,'lunge',dur,{dist:(dst.x-src.x)-sgn*(dst.hound?130:gap)});}
function impact(x,y,col,big){shakeT=Math.max(shakeT,big?22:10);flash=big?.6:.3;flashCol=big?'255,90,60':'255,240,210';
 fx2({k:'shock',x,y,col,r0:10,r1:big?170:90,life:big?34:24,w:big?10:6});fx2({k:'shock',x,y,col:'#ffffff',r0:4,r1:big?110:60,life:big?22:16,w:3});
 for(let i=0;i<(big?16:10);i++){const a=Math.PI*2*i/(big?16:10);fx2({k:'line',x,y,a,len:big?70:40,d0:20,life:14,col:'#fff8e0'});}
 for(let i=0;i<(big?26:12);i++)fx2({k:'debris',x,y:y+60,vx:(Math.random()-.5)*(big?14:8),vy:-3-Math.random()*(big?9:5),life:40+Math.random()*20,col:big?'#5a4a3a':'#c8c0b0',s:big?6:4});}
function fxAura(u,col,ms){fx2({k:'aura',u,col,life:ms/16.7});}
function fxZzz(u){const h=hd(u);for(let i=0;i<3;i++)fx2({k:'text',x:h.x+10+i*12,y:h.y-10-i*14,t:'z',col:'#a0b0ff',life:60+i*10,vy:-.5,delay:i*10,size:16+i*4});}
