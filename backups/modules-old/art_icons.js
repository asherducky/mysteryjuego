// ======================= PIXEL ART CORE (Ashen Reach method) =======================
// Shapes are capsules. Each cell is shaded from the upper left with a 5-step ramp and checker dither, then outlined.
const OUT='#0b0a0f';
let ERRS=0;function artErr(e){if(ERRS++<5)console.error('[art]',e);}
const rampOf=c=>[shade(c,-.62),shade(c,-.34),c,shade(c,.2),shade(c,.42)];
function nz(x,y){const v=Math.sin(x*12.9898+y*78.233)*43758.5453;return v-Math.floor(v);}
function paintGrid(W,H,caps,o={}){
 const g=Array.from({length:H},()=>Array(W).fill(null)),N=o.noise||0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let best=null;const cx=x+.5,cy=y+.5;
  for(const q of caps){const ax=q.a[0],ay=q.a[1],dx=q.b[0]-ax,dy=q.b[1]-ay,l2=dx*dx+dy*dy||1,tt=Math.max(0,Math.min(1,((cx-ax)*dx+(cy-ay)*dy)/l2)),px=ax+dx*tt,py=ay+dy*tt,r=q.r0+(q.r1-q.r0)*tt;
   const d=Math.hypot(cx-px,cy-py)-r+(N?(nz(x*.7+(q.s||0),y*.7)-.5)*N:0),z=q.z||0;
   if(d<0&&(!best||z>best.z||(z===best.z&&d<best.d)))best={z,d,q,nx:(cx-px)/Math.max(r,.5),ny:(cy-py)/Math.max(r,.5)};}
  if(!best||best.q.erase)continue;const q=best.q;if(q.flat){g[y][x]=q.col;continue;}
  const R=rampOf(q.col),l=(-best.nx*.6-best.ny*.8)*.5+.52+(q.lit||0),i=Math.max(0,Math.min(4,Math.floor(l*5+((x+y)%2?.22:-.22))));g[y][x]=R[i];}
 const put=(x,y,c,free)=>{x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<W&&y<H&&(free||g[y][x]))g[y][x]=c;};
 for(const L of o.lines||[]){const [x0,y0,x1,y1,c,free]=L,n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)put(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,free);}
 for(const D of o.dots||[])put(D[0],D[1],D[2],1);
 if(o.outline){const s=g.map(r=>r.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!s[y][x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(s[y+b]||[])[x+a]))g[y][x]=OUT;}
 return g;}
function gridCanvas(g,mode){const H=g.length,W=g[0].length,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const v=g[j][i];if(!v)continue;x.fillStyle=mode==='white'?'#f4efe4':mode==='sil'?'#07060a':v;x.fillRect(i,j,1,1);}return c;}
const Cp=(a,b,r0,r1,col,ex)=>Object.assign({a,b,r0,r1:r1==null?r0:r1,col},ex||{});
const ring=(cx,cy,r,col,n=16)=>Array.from({length:n},(_,i)=>[cx+Math.cos(i/n*6.283)*r,cy+Math.sin(i/n*6.283)*r,col]);
// ---- 16x16 icons: each gets a palette {a main, b dark, c light, d accent} ----
const GOLD='#c9a24a',WOOD='#6a4428',STEEL='#a0a6b4';
const ICONS={
 cane:p=>({c:[Cp([3,14],[11,4],1,.9,p.a),Cp([11,4],[13,3],1.2,1.2,p.d,{z:1}),Cp([13,3],[14,5],1.1,1,p.d,{z:1})]}),
 swordcane:p=>({c:[Cp([2.5,14],[7,9.5],1,1,p.a),Cp([7.5,8.5],[14,2],.9,.6,p.c,{z:1,lit:.1}),Cp([5.8,7.6],[9,10.6],.9,.9,p.d,{z:2})]}),
 knife:p=>({c:[Cp([3,13.5],[6,10.5],1.4,1.3,p.d),Cp([5.3,9.3],[7.7,11.7],.8,.8,'#8a8a94',{z:2}),Cp([7.5,9],[13.5,3],1.5,.4,p.c,{z:1,lit:.1})]}),
 revolver:p=>({c:[Cp([2.5,6],[13,6],1.1,1.1,p.a,{lit:.05}),Cp([7,7.4],[7,7.4],2.2,2.2,p.a,{z:1}),Cp([5.5,9],[3.5,13.5],1.6,1.4,p.d,{z:2})],dots:[[8,10,OUT],[7,7,OUT],[13,5,OUT]]}),
 heavyrev:p=>({c:[Cp([2,6],[14,6],1.4,1.4,p.a,{lit:.05}),Cp([7,7.6],[7,7.6],2.5,2.5,p.a,{z:1}),Cp([5.5,9.5],[3.5,14],1.8,1.5,p.d,{z:2})],dots:[[8,11,OUT],[7,7,OUT],[14,5,OUT]]}),
 coat:p=>({c:[Cp([8,4],[8,13],4.3,4.6,p.a),Cp([4,5],[2.5,12],1.6,1.3,p.b,{z:-1}),Cp([12,5],[13.5,12],1.6,1.3,p.b,{z:-1})],lines:[[8,5,8,14,shade(p.a,-.5)],[5.5,3,8,7,p.c],[10.5,3,8,7,p.c]],dots:[[9,9,p.d],[9,11,p.d]]}),
 vest:p=>({c:[Cp([8,5],[8,12],4,4.3,p.a)],lines:[[4,7,12,7,p.b],[4,9.5,12,9.5,p.b],[4,12,12,12,p.b],[8,5,8,13,p.d]],dots:[[5,6,p.c],[11,6,p.c]]}),
 robe:p=>({c:[Cp([8,2.5],[8,13],2.6,5.8,p.a)],lines:[[8,4,8,15,p.d],[3,14,13,14,p.d]],dots:[[8,2,shade(p.a,-.4)]]}),
 coin:p=>({c:[Cp([8,8],[8,8],5.6,5.6,p.a,{lit:.05})],dots:[...ring(8,8,3.6,p.b),[7,6,p.c],[8,6,p.c],[7,7,p.c]]}),
 pendant:p=>({c:[Cp([8,10.5],[8,10.5],2.8,2.8,p.a,{lit:.1})],lines:[[3,1,8,7.5,'#8a8e9a',1],[13,1,8,7.5,'#8a8e9a',1]],dots:[[7,9,'#ffffff']]}),
 sachet:p=>({c:[Cp([8,10.5],[8,10.5],4.4,4.4,p.a),Cp([8,5.5],[8,6.5],1.5,1.5,p.a)],lines:[[6,7,10,7,p.d]],dots:[[7,2,'#b080e0'],[8,1,'#c8a0f0'],[9,2,'#b080e0'],[8,3,'#4a7a3a'],[8,4,'#4a7a3a']]}),
 watch:p=>({c:[Cp([8,9.5],[8,9.5],5,5,p.d),Cp([8,9.5],[8,9.5],3.6,3.6,'#e8e2d4',{z:1,flat:1}),Cp([8,3.5],[8,4],1,1,p.d)],lines:[[8,9.5,8,7,OUT],[8,9.5,10,9.5,OUT]],dots:[[8,2,p.d]]}),
 mirror:p=>({c:[Cp([6.5,3],[9.5,12.5],3,2.2,p.a,{lit:.1}),Cp([8,13.5],[8,15],1,1,'#5a3a22')],lines:[[6,4,9,8,p.c],[9,8,7,11,p.c],[9,8,11,9,OUT]],dots:[[7,10,p.d]]}),
 bone:p=>({c:[Cp([4,12],[12,4],1.3,1.3,p.a),Cp([3,12],[4,13.5],1.7,1.7,p.a),Cp([12,3],[13.5,4],1.7,1.7,p.a)],dots:[[8,8,shade(p.a,-.4)],[9,7,shade(p.a,-.4)]]}),
 rope:p=>{const c=[Cp([8,1],[8,6],.9,.9,p.d),Cp([8,7],[8,8],1.6,1.6,p.d,{z:1})];for(let i=0;i<10;i++){const a=i/10*6.283,b=(i+1)/10*6.283;c.push(Cp([8+Math.cos(a)*3.4,12+Math.sin(a)*3],[8+Math.cos(b)*3.4,12+Math.sin(b)*3],.9,.9,p.d));}return {c};},
 bell:p=>({c:[Cp([8,6],[8,11],3,5.4,p.a),Cp([2.5,12],[13.5,12],1.1,1.1,p.b,{z:1}),Cp([8,2.5],[8,4],1.2,1.2,p.d),Cp([8,13.5],[8,13.5],1.2,1.2,'#3a3a44',{z:2})],dots:[[4,14,'#6ab0e0'],[12,15,'#6ab0e0']]}),
 doll:p=>{const w=p.c;return {c:[Cp([8,3.5],[8,3.5],2.6,2.6,w),Cp([8,7],[8,11],2.4,2.8,w),Cp([6,7],[3.5,9.5],.9,.8,w),Cp([10,7],[12.5,9.5],.9,.8,w),Cp([7,12],[6,15],1,.9,w),Cp([9,12],[10,15],1,.9,w)],dots:[[7,3,OUT],[9,3,OUT],[8,5,'#a03030'],[3,11,w],[12,11,w],[12,12,w]]};},
 eye:p=>({c:[Cp([8,8],[8,8],5.6,5.6,'#e8e4dc'),Cp([8,8],[8,8],2.9,2.9,p.a,{z:1}),Cp([8,8],[8,8],1.2,1.2,'#0a0a10',{z:2,flat:1})],dots:[[6,6,'#ffffff'],[11,11,'#c05050'],[12,10,'#c05050']]}),
 chain:p=>({c:[Cp([5,11],[5,11],3.6,3.6,p.d),Cp([5,11],[5,11],1.6,1.6,null,{z:1,erase:1}),Cp([8.5,7.5],[9.5,6.5],1,1,p.d),Cp([11,5.5],[11,4.5],1,1,p.d),Cp([13,3],[14,2],1,1,p.d)]}),
 match:p=>({c:[Cp([3,11.5],[13,11.5],3.4,3.4,p.a),Cp([3,14],[13,14],.6,.6,p.b,{z:1,flat:1}),Cp([9,8],[12,3.5],.6,.6,'#c8a070',{z:2}),Cp([12.3,3],[12.3,3],1.3,1.3,'#c03020',{z:3})],dots:[[12,0,'#fff0a0'],[13,1,'#ff9020'],[11,1,'#ff9020'],[12,1,'#ffd040']]}),
 vial:p=>({c:[Cp([8,11],[8,11],4,4,'#b8c8d8',{lit:.1}),Cp([8,4],[8,7],1.6,1.6,'#b8c8d8'),Cp([8,12],[8,12.5],3.1,2.9,p.a,{z:1}),Cp([8,2.5],[8,3],1.4,1.4,'#8a6a4a',{z:1})],dots:[[6,9,'#ffffff']]}),
 crystal:p=>({c:[Cp([8,14],[8,3],3,.4,p.a,{lit:.1}),Cp([4.5,14],[3.5,7],2,.4,p.b),Cp([11.5,14],[12.5,8],2,.4,p.b)],dots:[[7,6,'#ffffff']]}),
 organ:p=>({c:[Cp([6,8],[10,10],4,3.6,p.a),Cp([11,5],[13,3],1,.7,p.b)],lines:[[5,7,9,11,shade(p.a,-.4)],[8,6,11,9,p.c]]}),
 plant:p=>({c:[Cp([8,15],[8,7],.7,.7,'#3a6a2a'),Cp([8,11],[4,9],1.4,.5,'#4a8a3a'),Cp([8,10],[12,8],1.4,.5,'#4a8a3a'),Cp([8,4.5],[8,4.5],3,3,p.a,{z:1})],dots:[[8,4,p.c],[7,3,p.b],[9,5,p.b]]}),
 insect:p=>({c:[Cp([8,4],[8,13],1.8,2.6,p.a),Cp([8,3],[8,3],1.7,1.7,p.a,{z:1}),Cp([7,7],[2.5,5],1.4,.6,'#c8d0e0',{z:-1,lit:.2}),Cp([9,7],[13.5,5],1.4,.6,'#c8d0e0',{z:-1,lit:.2})],lines:[[6,9,3,11,OUT,1],[10,9,13,11,OUT,1],[6,11,4,14,OUT,1],[10,11,12,14,OUT,1],[7,2,6,0,OUT,1],[9,2,10,0,OUT,1]],dots:[[7,3,'#ff4040'],[9,3,'#ff4040']]}),
 ash:p=>({c:[Cp([2.5,13.5],[13.5,13.5],2.2,2.2,p.a),Cp([5,11],[11,11],2.6,2.6,p.a),Cp([8,8.5],[8,8.5],2.2,2.2,p.a)],dots:[[6,12,'#ff8030'],[10,11,'#ffb040'],[8,4,'#8a8490'],[6,2,'#8a8490'],[10,3,'#8a8490']]}),
 orb:p=>({c:[Cp([8,8],[8,8],5.4,5.4,p.a,{lit:.1})],dots:[[6,6,'#ffffff'],[5,7,'#ffffff'],[9,9,p.c],[10,8,p.c],[8,10,p.c],[7,9,p.c]]}),
 heart:p=>({c:[Cp([5.5,6],[5.5,6],3.2,3.2,p.a),Cp([10.5,6],[10.5,6],3.2,3.2,p.a),Cp([5,8],[8,13.5],2.6,.6,p.a),Cp([11,8],[8,13.5],2.6,.6,p.a)],dots:[[4,5,'#ffffff']]}),
 mind:p=>({c:[Cp([5.5,7],[10.5,7],4.6,4.6,p.a),Cp([8,11],[8,13],2,1.4,p.b)],lines:[[8,3,8,11,shade(p.a,-.45)],[4,6,7,7,shade(p.a,-.35)],[9,8,12,6,shade(p.a,-.35)]]}),
 flame:p=>({c:[Cp([8,11.5],[8,2],4.2,.4,p.a),Cp([8,12],[8,7],2.4,.5,p.c,{z:1,lit:.2})],dots:[[8,11,p.d]]}),
 fist:p=>({c:[Cp([5,7],[11,7],2.6,2.6,p.a),Cp([5,10],[11,10],3,3,p.a),Cp([7,12],[9,14],2,2,p.b)],lines:[[6.5,5,6.5,8,shade(p.a,-.4)],[9,5,9,8,shade(p.a,-.4)],[11,5,11,8,shade(p.a,-.4)]]}),
 shield:p=>({c:[Cp([8,4],[8,10],5.2,.8,p.a),Cp([3,3.5],[13,3.5],1.4,1.4,p.a)],lines:[[8,3,8,13,p.c],[4,6,12,6,p.c]]}),
 bolt:p=>({c:[Cp([10.5,1],[6,8],1.5,1.3,p.a),Cp([6,8],[10,8],1.3,1.3,p.a),Cp([10,8],[5.5,15],1.4,.5,p.a)]})
};
const ICACHE={};
const palOf=c=>({a:c,b:shade(c,-.35),c:shade(c,.35),d:GOLD});
function iconURL(shape,pal){const key=shape+JSON.stringify(pal);if(ICACHE[key])return ICACHE[key];
 const P=Object.assign(palOf(pal.a||'#7a7a84'),{d:GOLD,c:STEEL},pal);if(!pal.c&&pal.a)P.c=shade(pal.a,.35);
 try{const d=(ICONS[shape]||ICONS.orb)(P);return ICACHE[key]=gridCanvas(paintGrid(16,16,d.c,{outline:1,lines:d.lines,dots:d.dots})).toDataURL();}catch(e){artErr(e);return '';}}
const IMG=(shape,pal,sz=16,cls='')=>{sz=Math.max(16,Math.round(sz/16)*16);return `<img class="ico ${cls}" src="${iconURL(shape,pal)}" style="width:${sz}px;height:${sz}px">`;};
const UI_IC={hp:['heart',palOf('#d04a40')],mind:['mind',palOf('#9a6ad8')],sp:['flame',{a:'#4a7ab8',c:'#9ac8f0',d:'#e8f4ff'}],
 phy:['fist',palOf('#c89a78')],end:['shield',palOf('#7a8aa0')],mnd:['mind',palOf('#9a6ad8')],spi:['flame',{a:'#4a7ab8',c:'#9ac8f0',d:'#e8f4ff'}],spd:['bolt',palOf('#e0c040')],
 pound:['coin',{a:'#d8b040'}],soli:['coin',{a:'#b8bcc8'}],pence:['coin',{a:'#b0683a'}]};
const IC=(k,sz=16)=>IMG(UI_IC[k][0],UI_IC[k][1],sz);
