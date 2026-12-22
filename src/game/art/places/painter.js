// ======================= place painter: small pixel paintings (264x140, ground at 110), scaled up whole =======================
// Every area is painted once into memory, then drawn as a picture; only light, water, fog and motes move.
const BAY4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16),RGBC={};
const rgbOf=c=>RGBC[c]||(RGBC[c]=(c=hexOf(c),[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]));
function PlacePainter(w,h,g,seed){const D=new Uint8ClampedArray(w*h*4);let sd=seed||7;const R=()=>{sd=(sd*16807+11)%2147483647;return sd/2147483647;},ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pk=a=>a[Math.floor(R()*a.length)];
 const px=(x,y,c,a=1)=>{x|=0;y|=0;if(x<0||y<0||x>=w||y>=h)return;const q=rgbOf(c),i=(y*w+x)*4;for(let k=0;k<3;k++)D[i+k]=D[i+k]*(1-a)+q[k]*a;D[i+3]=255;};
 const rc=(x,y,W,H,c,a=1)=>{x=Math.round(x);y=Math.round(y);for(let j=0;j<Math.round(H);j++)for(let i=0;i<Math.round(W);i++)px(x+i,y+j,c,a);};
 const by=(x,y)=>BAY4[(y&3)*4+(x&3)];
 const grad=(y0,y1,cs)=>{for(let y=y0;y<y1;y++){const f=(y-y0)/(y1-y0)*(cs.length-1),i=Math.min(cs.length-2,Math.floor(f)),fr=f-i;for(let x=0;x<w;x++)px(x,y,fr>by(x,y)?cs[i+1]:cs[i]);}};
 const dz=(x,y,W,H,c,d)=>{if(H===1&&d<.25){rc(x,y,W,1,c,d*.75);return;}for(let j=0;j<H;j++)for(let i=0;i<W;i++){const X=Math.round(x+i),Y=Math.round(y+j);if((typeof d==='function'?d(i/W,j/H):d)>((X%4+4)%4*0+by((X+400),(Y+400))))px(X,Y,c);}};
 const disc=(cx,cy,r,c,a=1)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r+.5*r)px(cx+x,cy+y,c,a);};
 const line=(x0,y0,x1,y1,c,t=1)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)rc(x0+(x1-x0)*i/n-(t>>1),y0+(y1-y0)*i/n-(t>>1),t,t,c);};
 const glow=(cx,cy,r,c,s=.5)=>{const q=rgbOf(c);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.sqrt(x*x+y*y)/r;if(d>=1)continue;const X=Math.round(cx+x),Y=Math.round(cy+y);if(X<0||Y<0||X>=w||Y>=h)continue;const st=Math.floor((1-d)*4+by(X,Y))/4*s,i=(Y*w+X)*4;for(let k=0;k<3;k++)D[i+k]=D[i+k]+q[k]*st;}};
 const haze=(y0,y1,c,a)=>{for(let y=y0;y<y1;y++){const f=Math.sin((y-y0)/(y1-y0)*Math.PI);for(let x=0;x<w;x++)px(x,y,c,a*(Math.floor(f*5+by(x,y))/5));}};
 // hills and mountains: a line of heights, lit from the left
 const ridge=(y,amp,c,o={})=>{const f=o.f||.03,p1=R()*9,p2=R()*9,p3=R()*9,H=[];for(let x=0;x<=w;x++){let v=o.jag?Math.abs(((x*f+p1)%2+2)%2-1)*.62+Math.abs(((x*f*2.3+p2)%2+2)%2-1)*.26+Math.abs(((x*f*6+p3)%2+2)%2-1)*.12:.5+.3*Math.sin(x*f+p1)+.2*Math.sin(x*f*2.7+p2)+(o.rough||0)*Math.sin(x*f*11+p3);H.push(y-v*amp);}
  for(let x=0;x<w;x++){const t=Math.round(H[x]);for(let yy=t;yy<(o.b||g);yy++)px(x,yy,c);if(o.hi&&H[x+1]>H[x])for(let k=0;k<(o.hd||6);k++)if(1-k/(o.hd||6)>by(x,t+k))px(x,t+k,o.hi);if(o.cap)for(let k=0;k<(o.cd||10)+Math.sin(x*.9)*3;k++)if(t+k<y-amp*.35)px(x,t+k,H[x+1]>H[x]?o.cap:shade(o.cap,-.25));if(o.edge)px(x,t,o.edge);}return H;};
 const stars=(n,y,c='#c8c8d8')=>{for(let i=0;i<n;i++)px(R()*w,R()*y,c,.3+R()*.7);};
 const moon=(x,y,r,c='#e0dccc')=>{glow(x,y,r*4,c,.22);disc(x,y,r,c);disc(x-r*.3,y+r*.2,Math.max(1,r*.25|0),shade(c,-.14));px(x+r*.4,y-r*.4,shade(c,-.16));disc(x+r*.35,y+r*.45,Math.max(1,r*.18|0),shade(c,-.12));};
 const cres=(x,y,r,c)=>{glow(x,y,r*4,c,.25);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&(i-r*.5)**2+(j+r*.15)**2>r*r*.8)px(x+i,y+j,c);};
 const cloud=(x,y,W,c)=>{for(let i=0;i<W;i+=2){const h=Math.round((Math.sin(i/W*3.14)*5)+R()*2);rc(x+i,y-h,3,h+1,c);}};
 // trees
 const pine=(x,y,H,c,sn)=>{rc(x,y-H*.14,Math.max(1,H/22),H*.14,shade(c,-.4));const n=Math.max(4,H/6|0);for(let k=0;k<n;k++){const ww=(1-k/n)*H*.24+1,yy=y-H*.1-k*(H*.88/n);for(let j=0;j<H/n+2;j++){const w2=ww*(j/(H/n+2))+.5;rc(x-w2,yy-H/n+j,w2,1,c);rc(x,yy-H/n+j,w2,1,shade(c,-.25));}if(sn)rc(x-ww*.7,yy-1,ww*.9,1,sn);}};
 const dead=(x,y,H,c,a=-1.57,t)=>{t=t==null?Math.max(1,H/11):t;const x1=x+Math.cos(a)*H*.42,y1=y+Math.sin(a)*H*.42;line(x,y,x1,y1,c,Math.max(1,Math.round(t)));if(H<7)return;const n=2+(R()>.6?1:0);for(let i=0;i<n;i++)dead(x1,y1,H*(.55+R()*.2),c,a+(i-(n-1)/2)*(.7+R()*.4)+(R()-.5)*.3,t*.6);};
 const trunk=(x,W,c,o={})=>{const top=o.top||0;for(let y=top;y<(o.y||g)+2;y++){const f=Math.max(0,(y-(o.y||g)+14)/14),ww=W+f*f*W*.9;rc(x-ww/2,y,ww,1,c);rc(x-ww/2,y,Math.max(1,W*.2),1,o.hi||shade(c,.18));if((y*7+x)%5<2)px(x-ww/4+((y*13)%Math.max(2,ww*.6|0)),y,shade(c,-.35));}};
 const leafs=(x,y,rx,ry,c,n)=>{for(let i=0;i<(n||rx*ry*.5);i++){const a=R()*6.28,d=Math.sqrt(R()),X=x+Math.cos(a)*rx*d,Y=y+Math.sin(a)*ry*d;rc(X,Y,2+R()*2,2,Y<y?c:shade(c,-.3));}};
 const palm=(x,y,H,c,lf,b=.2)=>{let X=x,Y=y;for(let i=0;i<H;i++){X=x+b*i*i/H;Y=y-i;rc(X-1,Y,i<H*.3?3:2,1,i%4?c:shade(c,-.3));}for(const a of [-2.9,-2.4,-1.9,-1.1,-.6,-.1,.3,3.5])for(let k=0;k<H*.42;k++){const xx=X+Math.cos(a)*k,yy=Y+Math.sin(a)*k*.6+k*k*.028;rc(xx,yy,1,k%2?3:2,k<H*.12?shade(lf,.12):lf);}};
 const grass=(y0,n,c,hh=5)=>{for(let i=0;i<n;i++){const x=R()*w,y=y0+R()*(h-y0),q=hh*(.5+R()*.8)*(1+(y-y0)/60);line(x,y,x+(R()-.5)*3,y-q,R()>.6?shade(c,.15):c);}};
 // buildings
 const win=(x,y,W,H,lit,c='#f0b858')=>{rc(x-1,y-1,W+2,H+2,'#0c0a10');rc(x,y,W,H,lit?c:'#1c2230');if(lit){rc(x,y,W,1,shade(c,.4));glow(x+W/2,y+H/2,Math.max(W,H)*2,c,.12);}if(W>2)rc(x+(W>>1),y,1,H,'#0c0a10');if(H>4)rc(x,y+(H>>1),W,1,'#0c0a10');};
 const house=(x,y,W,H,c,o={})=>{rc(x,y-H,W,H,c);if(o.brick)for(let j=0;j<H;j+=3)for(let i=(j/3%2)*3;i<W;i+=6)rc(x+i,y-H+j,1,1,shade(c,-.2));if(o.plank)for(let j=2;j<H;j+=3)rc(x,y-H+j,W,1,shade(c,-.18));
  if(o.beam){for(const i of [0,W/3|0,W*2/3|0,W-2])rc(x+i,y-H,2,H,o.beam);rc(x,y-H,W,2,o.beam);rc(x,y-H/2,W,2,o.beam);}
  rc(x,y-H,1,H,shade(c,.16));rc(x+W-2,y-H,2,H,shade(c,-.3));const rf=o.roof||shade(c,-.4),rh=o.rh==null?W*.45:o.rh;
  if(o.flat){rc(x-1,y-H-3,W+2,3,rf);rc(x-1,y-H-3,W+2,1,shade(rf,.2));}else for(let k=0;k<rh;k++){const q=o.man?Math.min(W*.2,k*.5):k*(W/2+1)/rh;rc(x-2+q,y-H-k-1,W+4-q*2,1,k%3?rf:shade(rf,.12));}
  if(o.ch!==0)rc(x+W*(o.ch||.72),y-H-rh*.8-4,3,rh*.5+5,shade(rf,.08));
  const ww=o.ww||4,wh=o.wh||6,cols=o.cols||Math.max(1,Math.floor((W-4)/(ww+5))),rows=o.rows==null?Math.max(1,Math.floor((H-(o.door?14:4))/(wh+6))):o.rows;for(let r=0;r<rows;r++)for(let k=0;k<cols;k++)win(x+Math.round((W/(cols))*(k+.5)-ww/2),y-H+4+r*(wh+6),ww,wh,o.lit==null?R()>.55:R()<o.lit,o.wc);
  if(o.door){rc(x+W/2-4,y-13,8,13,'#0c0a10');rc(x+W/2-3,y-12,6,12,shade(c,-.45));px(x+W/2+1,y-6,GOLD);}};
 const lamp=(x,y,H=34,c='#ffd27a')=>{rc(x,y-H,1,H,'#0a0a0e');rc(x-1,y-2,3,2,'#0a0a0e');rc(x-2,y-H-6,5,1,'#0a0a0e');rc(x-1,y-H-5,3,5,c);px(x,y-H-3,'#fff6d0');glow(x,y-H-3,20,c,.35);LA.push([x+.5,y-H-3,c]);};
 const candle=(x,y,H=4,c='#ffb850')=>{rc(x,y-H,2,H,'#e0d6bc');px(x,y-H-1,c);px(x,y-H-2,'#fff0b0');glow(x,y-H-1,11,c,.28);LA.push([x+.5,y-H-1.5,c,.6]);};
 const torch=(x,y,c='#ff9a40')=>{rc(x,y,2,7,'#3a2a1c');rc(x-1,y-3,4,4,c);rc(x,y-5,2,4,'#ffe080');glow(x,y-2,26,c,.4);LA.push([x+.5,y-2,c]);};
 const col_=(x,y,W,H,c,o={})=>{const t=o.broke?ri(3,H*.5):0;for(let j=t;j<H;j++){for(let i=0;i<W;i++){const f=i/W;px(x+i,y-H+j,f<.18?shade(c,.22):f>.72?shade(c,-.35):(i%3===2?shade(c,-.14):c));}}if(o.broke)for(let i=0;i<W;i++)rc(x+i,y-H+t-ri(0,4),1,4,shade(c,-.1));else{rc(x-2,y-H-3,W+4,3,shade(c,.12));rc(x-1,y-H,W+2,1,shade(c,-.3));}rc(x-2,y-3,W+4,3,shade(c,-.08));};
 const arch=(cx,y,W,H,c,o={})=>{for(let j=0;j<H;j++){const f=j<W/2?Math.sqrt(1-Math.pow(1-j/(W/2),o.goth?1.4:2)):1,ww=W*f;rc(cx-ww/2,y-H+j,ww,1,c);if(o.rim){rc(cx-ww/2-2,y-H+j,2,1,o.rim);rc(cx+ww/2,y-H+j,2,1,shade(o.rim,-.25));}}};
 const bricks=(x,y,W,H,c,o={})=>{const bw=o.w||10,bh=o.h||5;rc(x,y,W,H,shade(c,-.32));for(let j=0;j*bh<H;j++)for(let i=-1;i*bw<W+bw;i++){const X=x+i*bw+(j%2)*bw/2,q=(i*31+j*17)%7,cc=q===0?shade(c,-.14):q===3?shade(c,.08):c;for(let a=0;a<bh-1;a++)for(let b=0;b<bw-1;b++)if(X+b>=x&&X+b<x+W&&j*bh+a<H)px(X+b,y+j*bh+a,a===0?shade(cc,.1):cc);}};
 const wood=(x,y,W,H,c)=>{rc(x,y,W,H,c);rc(x,y,W,1,shade(c,.2));rc(x,y+H-1,W,1,shade(c,-.4));};
 const crate=(x,y,s,c='#5a4128')=>{rc(x,y-s,s,s,c);rc(x,y-s,s,1,shade(c,.2));rc(x,y-s,1,s,shade(c,.12));rc(x+s-1,y-s,1,s,shade(c,-.4));rc(x,y-1,s,1,shade(c,-.4));line(x+1,y-2,x+s-2,y-s+1,shade(c,-.25));};
 const barrel=(x,y,c='#5a3a22')=>{rc(x,y-10,7,10,c);rc(x-1,y-8,9,6,c);rc(x-1,y-8,2,6,shade(c,.18));rc(x+6,y-8,2,6,shade(c,-.35));rc(x-1,y-8,9,1,'#2a2a30');rc(x-1,y-3,9,1,'#2a2a30');};
 const rock=(x,y,W,H,c)=>{for(let i=0;i<W;i++){const f=i/W,t=H*Math.pow(Math.sin(f*3.14),.55)*(.86+.14*Math.sin(i*1.7+x));for(let j=0;j<t;j++)px(x+i,y-j,j>t-2?shade(c,.22):f<.3?shade(c,.08):f>.65?shade(c,-.28):c);}};
 const grave=(x,y,k,c='#6a6e78')=>{if(k===0){rc(x,y-11,8,11,c);rc(x+1,y-13,6,2,c);}else if(k===1){rc(x+3,y-15,3,15,c);rc(x,y-12,9,3,c);}else{rc(x+1,y-18,6,18,c);rc(x+2,y-21,4,3,c);rc(x,y-3,8,3,c);}rc(x+(k===1?3:1),y-11,1,9,shade(c,.2));rc(x+6,y-10,1,9,shade(c,-.35));if(k!==1){rc(x+2,y-8,4,1,shade(c,-.35));rc(x+2,y-6,3,1,shade(c,-.35));}};
 const drape=(x,y,W,H,c)=>{for(let i=0;i<W;i++)rc(x+i,y,1,H+Math.sin(i*.9)*2,i%4<2?c:shade(c,-.25));};
 const chain=(x,y0,y1,c='#3a3a44')=>{for(let y=y0;y<y1;y+=3)rc(x+(y/3|0)%2,y,1,2,c);};
 const ship=(x,y,s,c,o={})=>{for(let j=0;j<8*s;j++){const f=j/(8*s);rc(x+f*6*s,y-8*s+j,(44-f*12)*s,1,j<2?shade(c,.25):c);}for(const m of o.m||[10,24,36]){rc(x+m*s,y-44*s,Math.max(1,s*1.2),36*s,shade(c,-.25));if(o.sail)for(const q of [0,1])for(let j=0;j<12*s;j++)rc(x+(m-7)*s+Math.sin(j/(12*s)*3.1)*1.5*s,y-(42-q*15)*s+j,14*s,1,j%4?o.sail:shade(o.sail,-.12));else for(const q of [0,1])rc(x+(m-6)*s,y-(38-q*12)*s,12*s,1,shade(c,-.25));}line(x+44*s,y-8*s,x+54*s,y-14*s,shade(c,-.2));if(o.flag){rc(x+24*s,y-49*s,8*s,5*s,o.flag);}};
 // floors
 const floor=(k,c,o={})=>{rc(0,g,w,h-g,c);const n=h-g;if(k==='cobble'){for(let j=0,y=g+2;y<h;j++){const bh=3+(j>>1);for(let i=-1;i*(8+j)<w+10;i++){const X=i*(8+j)+(j%2)*4,q=(i*7+j*13+99)%6;rc(X,y,7+j,bh-1,q===0?shade(c,.14):q===1?shade(c,-.12):shade(c,.05));rc(X,y,7+j,1,shade(c,.2));}y+=bh;}}
  if(k==='tile'){for(let j=0,y=g+1;y<h;j++){const bh=4+j;for(let i=-9;i<10;i++){const s0=22+j*5,X=w/2+i*s0;rc(X,y,s0-1,bh-1,(i+j)%2?shade(c,.1):shade(c,-.12));}y+=bh;}}
  if(k==='plank'){for(let j=0,y=g;y<h;j++){const bh=4+j;rc(0,y,w,1,shade(c,.18));rc(0,y+bh-1,w,1,shade(c,-.4));for(let i=0;i<7;i++){const X=(i*43+j*27)%w;rc(X,y,1,bh,shade(c,-.4));px(X+2,y+2,shade(c,-.5));}for(let i=0;i<16;i++)rc(R()*w,y+1+R()*(bh-2),4+R()*8,1,shade(c,-.14));y+=bh;}}
  if(k==='earth'||k==='grass'||k==='snow'||k==='sand'||k==='rock'){dz(0,g,w,n,shade(c,-.2),(a,b)=>b*.7);for(let i=0;i<60;i++){const y=g+2+R()*n;rc(R()*w,y,3+R()*10*(1+(y-g)/20),1,shade(c,R()>.5?.12:-.18));}rc(0,g,w,1,shade(c,.22));if(k==='rock')for(let i=0;i<12;i++)rock(R()*w,g+4+R()*n,5+R()*9,2+R()*3,shade(c,.05));if(k==='grass')grass(g+1,o.n||150,o.c||shade(c,.2),o.h||4);if(k==='snow')for(let i=0;i<8;i++)dz(R()*w,g+4+R()*22,30+R()*30,3,'#ffffff',.35);}};
 const pool=(x,y,W,H,c)=>{for(let j=0;j<H;j++){const f=Math.sqrt(1-Math.pow((j+.5)/H*2-1,2));rc(x-W/2*f,y+j,W*f,1,j<1?shade(c,.25):c);}rc(x-W*.2,y+H*.4,W*.25,1,shade(c,.35));};
 const water=(y0,y1,cs)=>{grad(y0,y1,cs);for(let i=0;i<(y1-y0)*4;i++){const y=y0+R()*(y1-y0),f=(y-y0)/(y1-y0);rc(R()*w,y,2+f*9*R(),1,shade(cs[cs.length-1],.12+R()*.2));}WA.push([y0,y1]);};
 const LA=[],WA=[],an={la:LA,wa:WA,mote:null,fog:0};
 const vig=(a=.5)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const d=Math.max(0,Math.hypot((x-w/2)/(w/2),(y-h*.55)/(h*.75))-.62);if(d>0)px(x,y,'#05040a',Math.min(.75,Math.round(d*a*2*20+by(x,y)-.5)/20));}};
 const out=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').putImageData(new ImageData(D,w,h),0,0);c.an=an;return c;};
 return {w,h,g,R,ri,pk,px,rc,grad,dz,disc,line,glow,haze,ridge,stars,moon,cres,cloud,pine,dead,trunk,leafs,palm,grass,win,house,lamp,candle,torch,col_,arch,bricks,wood,crate,barrel,rock,grave,drape,chain,ship,floor,pool,water,vig,an,out,D};}
