// Plays the big enemy effects. Three layers: the scene behind him, his own picture at its own sharpness, and what passes in front.
Object.assign(FXPLAY,{bestowal:{},grandshow:{all:1,at:[112,138,176]},wormtide:{all:1,at:[106]},wormlash:{at:[28]},mythform:{}});
const HNK={};
// a frame of him with only part of it there yet (k from 0 to 1)
function hnPart(form,fr,k){const S=hnSprite(form,fr);if(k>=1)return S.n;const q=Math.max(0,Math.round(k*12)),id=form+q;if(HNK[id])return HNK[id];const g=hnFrame(form,0),w=g[0].length,h=(i,j)=>{const v=Math.sin(i*12.9+j*78.2)*43758.5;return v-Math.floor(v);};return HNK[id]=gridCanvas(g.map((r,j)=>r.map((c,i)=>c&&q/12*1.7-i/w*.7>h(i>>1,j>>1)?c:null)));}
function hnPut(u,o,f){if(o.hide)return;const form=o.form||hnForm(u),z=form==='man'?3:2,fr=Math.floor(t*(form==='man'?6:9))%HNF,S=hnSprite(form,fr),c=o.white?S.wh:o.k!=null?hnPart(form,fr,o.k):S.n,x=u.x+(o.dx||0)*3,y=u.y+(o.dy||0)*3,at=(c,X_,a)=>{X.globalAlpha=a;X.drawImage(c,Math.round((X_-c.width*z/2)/z)*z,Math.round((y-c.height*z)/z)*z,c.width*z,c.height*z);X.globalAlpha=1;};
 if(o.ghost)for(let i=4;i>0;i--)at(S.sl,x+i*34,.34/i);at(c,x,1);if(o.dark)at(S.sl,x,Math.min(1,o.dark*.85));}
let playFoe=function(id,k,tks){const src=U[k],m=FXR.MOVES[id];if(!src||!m||!B||MODE!=='battle')return {ms:600,impact:[300]};
 try{const T=tks.map(x=>U[x]).filter(u=>u&&!(u.gone>=1));FXR.setup({live:1,sx:src.x/3,floor:src.y/3,caster:()=>null,foes:T.map(u=>({x:u.x/3,y:u.y/3,S:grabUnit(u),u,face:0}))});
  const ms=FXR.timing(id,m.len).map(n=>n/60/RATE*1000);FXR.begin(id);FXRUN={src,T,len:m.len,t0:performance.now(),end:performance.now()+ms[m.len]-40,n:0,m,foe:1};return {ms:ms[m.len],at:f=>ms[f]};}
 catch(e){artErr(e);FXRUN=null;return {ms:600,at:()=>300};}};
const _drawCastFoe=drawCast;drawCast=function(){const r=FXRUN;if(!r||!r.foe)return _drawCastFoe();
 if(MODE!=='battle'||!B||U[r.src.key]!==r.src||FXR.VX.f>=r.len){FXRUN=null;return _drawCastFoe();}
 const hide=[r.src,...r.T],g=hide.map(u=>u.gone);FXRUN=null;hide.forEach(u=>u.gone=1);try{_drawCastFoe();}finally{hide.forEach((u,i)=>u.gone=g[i]);FXRUN=r;}
 try{const due=(performance.now()-r.t0)*.06*RATE;while(r.n<due&&FXR.VX.f<r.len){r.n++;FXR.advance();}const f=FXR.VX.f;
  const b=FXR.VB.getContext('2d');b.imageSmoothingEnabled=false;b.drawImage(X.canvas,0,0,W,H,0,0,352,H/3);FXR.stage();const put=()=>X.drawImage(FXR.VC,0,0,1056,561);
  X.save();X.setTransform(1,0,0,1,0,0);X.imageSmoothingEnabled=false;put();hnPut(r.src,r.m.demon?r.m.demon(f):{},f);FXR.stage(1);put();X.restore();}
 catch(e){artErr(e);FXRUN=null;}};
// ---- things that stay on the stage between moves: the Understudy, and the worms around a Saint of the Fool pathway ----
const PUPC={};
function pupPic(u,pose){const S=grabPlayer(u,pose),id=pose+u.coat+u.hat+S.g.length+'_'+u.key;if(!PUPC[id])PUPC[id]={c:gridCanvas(S.g.map((r,j)=>r.map((c,i)=>c&&((i+j)%9===0&&j%3===0?'#c8a068':c)))),ax:S.ax,sink:S.sink||0};return PUPC[id];}
const wormR=(x,y,z,c,a)=>{X.globalAlpha=a;X.fillStyle=c;X.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,z,z);};
function wormRing(u,front){const C=['#ffffff','#d8f2ff','#94ccf4','#6480dc','#40409c'],hh=i=>{const v=Math.sin(i*127.1)*43758.5;return v-Math.floor(v);};for(let i=0;i<26;i++){const lv=(i*.618)%1,w=1.6+hh(i)*1.3;for(let j=9;j>=0;j--){const a=t*w+i*2.4-j*.085,z=Math.sin(a);if((z>0)!==front)continue;const r=26+lv*46;wormR(u.x+Math.cos(a)*r,u.y-lv*165+z*r*.24+Math.sin(j*.9-t*9+i)*4,j<3?6:3,C[Math.min(4,j>>1)],(front?.95:.6)*(1-j*.06));}}X.globalAlpha=1;}
const _drawCastStay=drawCast;drawCast=function(){if(MODE!=='battle'||!B||FXRUN||B.over)return _drawCastStay();const L=Object.entries(B.P).filter(([k,p])=>p.hp>0&&U[k]&&!U[k].gone&&(p.fx.understudy||p.fx.mythic&&p.m.path==='fool'));if(!L.length)return _drawCastStay();
 try{X.save();X.imageSmoothingEnabled=false;for(const [k,p] of L){const u=U[k];if(p.fx.understudy&&u.coat){const act=(performance.now()-(p._us||0))<420,q=pupPic(u,act?'throwB':'idle'),x=Math.max(54,u.x-72)+(act?30:0),y=u.y-27+q.sink*3;X.globalAlpha=.55;X.fillStyle='#d8c08a';for(const o of [-18,0,18])X.fillRect(Math.round(x+o),0,1.5,y-120);X.globalAlpha=.9;X.drawImage(q.c,Math.round((x-q.ax*3)/3)*3,Math.round((y-q.c.height*3)/3)*3,q.c.width*3,q.c.height*3);X.globalAlpha=1;}
   if(p.fx.mythic&&p.m.path==='fool')wormRing(u,false);}X.restore();}catch(e){artErr(e);}
 _drawCastStay();try{X.save();for(const [k,p] of L)if(p.fx.mythic&&p.m.path==='fool')wormRing(U[k],true);X.restore();}catch(e){artErr(e);}};
