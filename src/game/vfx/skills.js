// ======================= VFX v2: every skill shows what it does =======================
const dirTo=(a,b)=>b.x>=a.x?1:-1;
const faceOf=u=>u.flip?-1:1;
const bodyOf=u=>({x:u.x,y:hd(u).y+(u.model?Math.min(90,u.hh*.35):62)});
const neckOf=u=>({x:u.x,y:hd(u).y+(u.model?24:26)});
// small pixel sprites (k = ink outline)
const PIX={
 bell:["....kk....","...kaak...","..kaacak..","..kaacak..",".kaaacaak.",".kaaacaak.","kaaaaaaabk","kaaaaaabbk","kkkkkkkkkk","....kk....","....kk...."],
 mirror:["..kk..",".kcak.","kcaabk","kcaabk","kaaabk","kaaabk",".kabk.",".kbbk.","..kk.."],
 match:["..y..",".yoy.",".oro.","..r..","..w..","..w..","..w..","..w..","..w.."],
 bubble:["kkkkkkkkkkkk","kwwwwwwwwwwk","kwwwwwwwwwwk","kwwwwwwwwwwk","kwwwwwwwwwwk","kkkkwwkkkkkk","....kwk.....",".....k......"],
 print:["kk","kk","kk",".k"],
 eye:["..kkkkkk..",".kwwwwwwk.","kwwwbbwwwk","kwwbkkbwwk","kwwwbbwwwk",".kwwwwwwk.","..kkkkkk.."],
 eyeshut:["..........","..........","..........","kkkkkkkkkk","..........","..........",".........."],
 bang:["kk","kk","kk","kk","..","kk"],
 plus:[".g.","ggg",".g."],
 qmark:[".kkk.","k...k","...k.","..k..","..k..",".....","..k.."],
 zz:["kkkk","..k.",".k..","kkkk"],
 coinp:[".kk.","kyyk","kyok",".kk."]
};
function drawPix(rows,pal,x,y,s=PX,o={}){const w=rows[0].length,brk=o.brk||0;for(let j=0;j<rows.length;j++)for(let i=0;i<w;i++){const ch=rows[j][o.flip?w-1-i:i];if(ch==='.'||!pal[ch])continue;if(brk&&!keep(i*5+j*11,brk))continue;X.fillStyle=pal[ch];X.fillRect(Math.round(x)+i*s,Math.round(y)+j*s,s,s);}}
const pixW=(r,s=PX)=>r[0].length*s,pixH=(r,s=PX)=>r.length*s;
// move a unit along keyframes [[k,dx,dy],...]; it returns home when the effect ends
function offsAt(keys,k){for(let i=1;i<keys.length;i++)if(k<=keys[i][0]){const a=keys[i-1],b=keys[i],q=(k-a[0])/((b[0]-a[0])||1);return [a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q];}const l=keys[keys.length-1];return [l[1],l[2]];}
function fx3(p,k){
 switch(p.k){
  case 'pix':{if(p.vy)p.y+=p.vy;const sw=p.swing?Math.sin(p.f*.12)*p.swing:0,brk=k>.75?(k-.75)/.25:p.fadeIn&&k<.15?1-k/.15:0;drawPix(PIX[p.r],p.pal,p.x-pixW(PIX[p.r],p.s||PX)/2+sw,p.y,p.s||PX,{brk,flip:p.flip});
   if(p.txt){X.fillStyle=p.tc||'#2a1a2a';X.font='bold 16px monospace';X.textAlign='center';X.fillText(p.txt,p.x+sw,p.y+(p.ty||26));}break;}
  case 'offs':{const u=p.u;if(!u)break;if(p.bx==null){p.bx=u.x;p.by=u.y;}const [dx,dy]=offsAt(p.keys,k);u.x=p.bx+dx+(p.shake&&k>p.shake[0]&&k<p.shake[1]?(Math.random()-.5)*8:0);u.y=p.by+dy;if(k>=1){u.x=p.bx;u.y=p.by;}break;}
  case 'dim':{dim=Math.max(dim,p.v*(k<.15?k/.15:k>.85?(1-k)/.15:1));break;}
  case 'shield':{const n=18,r=44;for(let i=0;i<n;i++){if(p.f<i*.6)continue;const a=-1.4+i/(n-1)*2.8,x=p.x+Math.cos(a)*r*.55*p.dir,y=p.y+Math.sin(a)*r;if(keep(i,k>.7?(k-.7)/.3:0)){R(x,y,'#8ab8e8');R(x+p.dir*PX,y,'#4a78b0');}}
   const s=Math.floor(p.f*.8)%n,a=-1.4+s/(n-1)*2.8;R(p.x+Math.cos(a)*r*.55*p.dir,p.y+Math.sin(a)*r,'#ffffff');break;}
  case 'bandage':{for(let i=0;i<3;i++){if(p.f<i*8)continue;const yy=p.y-14+i*14;for(let j=0;j<8;j++)if(keep(j+i*3,k>.8?(k-.8)/.2:0))R(p.x-24+j*PX,yy+((j+i)%2?PX/2:0),j%3===2?'#c8c0b0':'#f4efe4');}break;}
  case 'speed':{const u=p.u;if(!u)break;for(let i=0;i<6;i++){const y=u.y-30-i*22,L=30+((i*37+p.f*9)%50);if(keep(i+p.f,k))pxLine(u.x-p.dir*40,y,u.x-p.dir*(40+L),y,i%2?'#ffffff':'#c8c0b0');}break;}
  case 'star':{const L=(p.big?80:50)*(k<.3?k/.3:1-(k-.3)/.7*.6);for(let i=0;i<8;i++){const a=i*Math.PI/4+(p.rot||0),l=i%2?L*.55:L;pxLine(p.x,p.y,p.x+Math.cos(a)*l,p.y+Math.sin(a)*l,i%2?p.col:'#ffffff',k*.8);}R(p.x-PX,p.y-PX,'#ffffff',3);break;}
  case 'flamecol':{const u=p.u;if(!u)break;const base=u.y,W_=p.w||50,H_=(p.h||120)*(k<.2?k/.2:k>.8?(1-k)/.2:1);for(let i=0;i<9;i++){const x=u.x-W_+i*(W_*2/8),hh=H_*(.5+.5*Math.abs(Math.sin(t*7+i*1.9)));for(let yy=0;yy<hh;yy+=PX){const q=yy/hh,c=q<.3?'#c02818':q<.6?'#ff6020':q<.85?'#ffb040':'#fff0a0';if((yy/PX+i+p.f)%3!==0||q>.85)R(x+Math.sin(t*9+yy*.05+i)*6*q,base-yy,c);}}break;}
  case 'tendril':{for(let i=0;i<6;i++){const x0=p.x-40+i*16,hh=(p.h||110)*Math.min(1,k*2)*(.6+.4*((i*7)%3)/2);for(let yy=0;yy<hh;yy+=PX){const sw=Math.sin(yy*.06+t*5+i)*10*(yy/hh);if(keep(i+yy,k>.75?(k-.75)/.25:0))R(x0+sw,p.y-yy,yy>hh-PX*2?p.tip||'#e0b0ff':p.col);}}break;}
  case 'halo':{const r=26;for(let i=0;i<14;i++){const a=i/14*6.283;if(keep(i,k>.7?(k-.7)/.3:0))R(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r*.3,(i+p.f>>2)%3?p.col:'#ffffff');}break;}
  case 'ribbon':{const e=Math.min(1,k*1.8),n=30;for(let i=0;i<=n*e;i++){const q=i/n,x=p.x0+(p.x1-p.x0)*q,y=p.y0+(p.y1-p.y0)*q+Math.sin(q*10+t*8)*12-Math.sin(q*Math.PI)*30;if(keep(i,k>.7?(k-.7)/.3:0)){R(x,y,p.col);if(i%6===3){X.fillStyle='#ffffff';X.font='bold 14px monospace';X.textAlign='center';X.fillText('~$*&?'[i%5],x,y-8);}}}break;}
  case 'orbit':{for(let i=0;i<3;i++){const a=t*3+i*2.1,x=p.x+Math.cos(a)*36,y=p.y+Math.sin(a)*12;if(keep(i+p.f,k>.8?(k-.8)/.2:0)){R(x,y,p.col,2,1);R(x+PX,y-3*PX,p.col,1,3);R(x+2*PX,y-3*PX,p.col);}}break;}
  case 'drop':{p.y+=p.vy;p.vy+=.35;if(p.y<GY+60&&keep(p.f,k))R(p.x,p.y,p.col);break;}
  case 'beam':{const e=Math.min(1,k*3);for(let w=0;w<2;w++)pxLine(p.x0+w*PX,p.y0,p.x0+(p.x1-p.x0)*e+w*PX,p.y0+(p.y1-p.y0)*e,w?'#fff8c0':p.col,k>.7?(k-.7)/.3:0);break;}
  case 'shout':{const r=20+k*90;for(let j=0;j<3;j++){const rr=r-j*14;if(rr<10)continue;for(let a=-.6;a<=.6;a+=.15)if(keep(j*7+Math.round(a*10),k))R(p.x+Math.cos(a)*rr*p.dir,p.y+Math.sin(a)*rr,j?'#ffb060':'#ff7040');}break;}
  case 'glyphs':{const q=k,x=p.x0+(p.x1-p.x0)*q,y=p.y0+(p.y1-p.y0)*q-Math.sin(q*Math.PI)*40;X.font='bold 20px monospace';X.textAlign='center';for(let i=0;i<4;i++){X.fillStyle='#000';X.fillText('#@!$'[i],x+(i-1.5)*16+2,y+Math.sin(t*12+i)*6+2);X.fillStyle='#e080ff';X.fillText('#@!$'[i],x+(i-1.5)*16,y+Math.sin(t*12+i)*6);}break;}
  case 'chainarc':{const tx=p.x1,ty=p.y1,e=k<.4?k/.4:1,rt=k>.75?(k-.75)/.25:0,L=e*(1-rt);const pt=q=>[p.x0+(tx-p.x0)*q,p.y0+(ty-p.y0)*q-Math.sin(q*Math.PI)*70*(1-k*.6)];
   const n=Math.round(Math.hypot(tx-p.x0,ty-p.y0)/PX);for(let i=0;i<=n*L;i++){const [x,y]=pt(i/n);R(x,y,i%2?'#5a3a2a':'#a07050');}
   if(k>.4&&k<.8){for(let i=0;i<14;i++){const a=i/14*6.283+k*8;R(tx+Math.cos(a)*30,ty+Math.sin(a)*14,i%2?'#5a3a2a':'#a07050');}}break;}
  case 'noose2':{const x=p.x,ny=p.ny,drop=Math.min(1,k/.35),yb=ny*drop,r=k<.35?0:k<.5?30:k<.6?30-(k-.5)/.1*18:12;
   for(let i=0;i<14;i++)R(x-90+i*14+Math.sin(t*2+i)*4,(i%3)*PX,'#0a080c',3,2);
   pxLine(x,0,x,yb-(r?r*.45:0),'#8a6a3a');pxLine(x+PX,0,x+PX,yb-(r?r*.45:0),'#5a4020');
   if(r){for(let w=0;w<2;w++)for(let i=0;i<18;i++){const a=i/18*6.283,rr=r+w*PX;R(x+Math.cos(a)*rr,yb+Math.sin(a)*rr*.45,(i+w)%2?'#a08050':'#6a4a2a');}R(x-PX,yb-r*.45-PX*2,'#5a4020',3,2);}break;}
  case 'ghostcopy':{const u=p.u;if(!u)break;X.save();X.globalAlpha=.35*(1-k);const sv=CX;CX=X;try{const o={...u,anim:null,hurt:0,x:p.x,y:p.y,fadeA:1};u.model?drawModel(o,true):u.hound?hound(o,true):person(o,true);}finally{CX=sv;X.restore();}break;}
  case 'cardfan':{const u=p.u;if(!u||!u._hand)break;for(let i=0;i<3;i++){const x=u._hand.x+(i-1)*8+6,y=u._hand.y-30+Math.abs(i-1)*4;X.fillStyle=OUT;X.fillRect(pxs(x)-3,pxs(y)-3,2*PX+6,3*PX+6);R(x,y,'#f4efe4',2,3);R(x,y+PX,'#c02030');}break;}
  case 'stuck':{if(k>.7){for(let i=0;i<6;i++){const a=i/6*6.283;R(p.x+Math.cos(a)*(k-.7)*120,p.y+Math.sin(a)*(k-.7)*120,'#ffffff');}break;}X.fillStyle=OUT;X.fillRect(pxs(p.x)-3,pxs(p.y)-3,3*PX+6,2*PX+6);R(p.x,p.y,'#f4efe4',3,2);R(p.x+PX,p.y,'#c02030');break;}
  case 'beartrap':{const shut=k>p.snap,c=shut?0:3,x=p.x,y=p.y;for(let i=-4;i<=4;i++){R(x+i*PX,y-PX-c*PX,'#6a5a4a');R(x+i*PX,y+c*PX-PX*(shut?0:0),'#6a5a4a');if(i%2===0){R(x+i*PX,y-c*PX,'#d8d0c0');R(x+i*PX,y+(c-1)*PX,'#d8d0c0');}}R(x-5*PX,y-PX,'#3a2a1a',1,2);R(x+5*PX,y-PX,'#3a2a1a',1,2);pxLine(x+5*PX,y,x+9*PX,y+PX,'#8a8a94');break;}
 }
}
function playVfx(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x,ids=a&&a.id;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 switch(kind){
  case 'ring':anim(src,'mind',40);fx2({k:'shield',x:src.x+faceOf(src)*50,y:bs.y-10,dir:faceOf(src),life:46});return {ms:800};
  case 'motes':anim(src,'mind',70);each(u=>{const b=bodyOf(u),hh=hd(u);if(a&&a.heal&&a.heal.hp)fx2({k:'bandage',x:b.x,y:b.y,life:56});else fx2({k:'halo',x:hh.x,y:hh.y-30,col:'#9ac8f0',life:60});
   for(let i=0;i<6;i++)at(300+i*90,()=>fx2({k:'pix',r:'plus',pal:{g:a&&a.heal&&a.heal.hp?'#8ff0a0':'#b8a0ff'},x:b.x+(Math.random()-.5)*50,y:b.y,vy:-1.4,life:36,s:PX}));});return {ms:1200};
  case 'divine':anim(src,'cast',140);divine(dst);return {ms:2300};
  case 'eye':anim(src,'cast',50);each(u=>{const q=hd(u);fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#f4efe4',b:'#c9a24a'},x:q.x,y:q.y-70,life:50,fadeIn:1});at(500,()=>{fx2({k:'ghostcopy',u,x:u.x,y:u.y,life:24});fx2({k:'offs',u,keys:[[0,0,0],[.3,-faceOf(u)*30,0],[1,0,0]],life:24});});});return {ms:1000};
  case 'cards':{anim(src,'throw',90,{rel:22});fx2({k:'cardfan',u:src,life:22});const T=[420,540,660];T.forEach((ms,i)=>at(ms-270,()=>fx2({k:'card',x0:hs.x+dr*20,y0:hs.y+30,x1:bd.x-dr*10+(i-1)*8,y1:bd.y-20+(i-1)*22,life:16})));
   T.forEach((ms,i)=>at(ms,()=>{fx2({k:'stuck',x:bd.x-dr*10+(i-1)*8,y:bd.y-20+(i-1)*22,life:40});shakeT=4;}));return {ms:1300,impact:T};}
  case 'flip':{fx2({k:'offs',u:src,keys:[[0,0,0],[.5,-faceOf(src)*40,-110],[1,0,0]],life:44});for(let i=0;i<5;i++)at(i*120,()=>fx2({k:'ghostcopy',u:src,x:src.x,y:src.y,life:30}));return {ms:900};}
  case 'trap':{anim(src,'lunge',40,{dist:0});fx2({k:'beartrap',x:dst.x,y:dst.y-PX,life:70,snap:.45});at(520,()=>{shakeT=8;fx2({k:'star',x:dst.x,y:dst.y-12,col:'#d8d0c0',life:16});});return {ms:1200};}
  case 'cross':{anim(src,'mind',50);
   if(ids==='track'){for(let i=0;i<8;i++){const q=(i+1)/9;at(i*80,()=>fx2({k:'pix',r:'print',pal:{k:'#5a3a2a'},x:src.x+D*q,y:src.y-PX*2+(i%2?PX*2:-PX),life:60}));}at(720,()=>fx2({k:'cross',x:bd.x,y:bd.y,life:50,col:'#ff7050'}));return {ms:1300};}
   if(ids==='spiritsight'){fx2({k:'tendril',x:dst.x,y:dst.y,col:'#4a8ab8',tip:'#c4ecff',h:140,life:60});at(300,()=>fx2({k:'cross',x:bd.x,y:bd.y,life:50,col:'#7fd0ff'}));return {ms:1100};}
   fx2({k:'crack',x:bd.x,y:bd.y,life:60});fx2({k:'cross',x:bd.x,y:bd.y,life:50,col:'#ff7050'});return {ms:900};}
  case 'provoke':{anim(src,'curse',80);shakeT=8;for(let i=0;i<3;i++)at(i*160,()=>fx2({k:'shout',x:hs.x+dr*24,y:hs.y+30,dir:faceOf(src),life:28}));
   at(420,()=>{for(const e of aliveE()){const q=hd(U[e]);fx2({k:'pix',r:'bang',pal:{k:'#ff5030'},x:q.x,y:q.y-80,life:50,vy:-.3});fx2({k:'offs',u:U[e],keys:[[0,0,0],[.2,0,-14],[.4,0,0],[1,0,0]],life:20});}});return {ms:1200};}
  case 'mock':{anim(src,'mind',110);fx2({k:'pix',r:'bubble',pal:{k:OUT,w:'#f4efe4'},x:hs.x+dr*30,y:hs.y-90,life:40,txt:'#@!',tc:'#a02040',ty:24});
   at(560,()=>fx2({k:'glyphs',x0:hs.x+dr*30,y0:hs.y-60,x1:h.x,y1:h.y+20,life:22}));at(930,()=>{fx2({k:'offs',u:dst,keys:[[0,0,0],[1,0,0]],shake:[0,.9],life:24});if(ids==='deceive')fx2({k:'pix',r:'qmark',pal:{k:'#e0c0ff'},x:h.x,y:h.y-80,life:50,vy:-.3});});return {ms:1400,impact:[930]};}
  case 'illusion':{anim(src,'mind',90);fx2({k:'ghostcopy',u:src,x:dst.x-dr*90,y:dst.y,life:60});at(200,()=>fx2({k:'ghostcopy',u:src,x:dst.x-dr*60,y:dst.y,life:50}));
   at(700,()=>{fx2({k:'pix',r:'qmark',pal:{k:'#e0c0ff'},x:h.x,y:h.y-80,life:50,vy:-.3});fx2({k:'offs',u:dst,keys:[[0,0,0],[.25,-16,0],[.5,16,0],[.75,-16,0],[1,0,0]],life:30});});return {ms:1300,impact:[700]};}
  case 'mind':{anim(src,'mind',100);fx2({k:'tendril',x:dst.x,y:dst.y,col:'#6a3a9a',tip:'#e0b0ff',life:56});at(420,()=>fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#e0c0ff',b:'#6a2a9a'},x:h.x,y:h.y-74,life:40,fadeIn:1}));
   at(820,()=>{shakeT=6;flash=.2;flashCol='120,60,180';});return {ms:1250,impact:[820]};}
  case 'ribbon':{anim(src,'mind',100);fx2({k:'ribbon',x0:hs.x+dr*20,y0:hs.y+24,x1:h.x,y1:h.y+30,col:'#d8dce8',life:50});at(560,()=>{shakeT=5;fx2({k:'star',x:h.x,y:h.y+30,col:'#d8dce8',life:16});});return {ms:1100,impact:[560]};}
  case 'eyes':{anim(src,'cast',90);if(ids==='nightwatch')fx2({k:'dim',v:.6,life:84});
   each((u,i)=>{const q=hd(u);if(ids!=='nightwatch')at(i*80,()=>mindThread(src,u));at(300+i*140,()=>fx2({k:'pix',r:'eye',pal:{k:OUT,w:ids==='nightwatch'?'#c9c0ff':'#f4efe4',b:ids==='nightwatch'?'#8a9aff':'#c9a24a'},x:q.x,y:q.y-70,life:60,fadeIn:1}));});return {ms:1500,impact:[900]};}
  case 'wave':{anim(src,'mind',50);for(let i=0;i<3;i++)at(i*120,()=>fx2({k:'shock',x:src.x,y:src.y-4,col:'#60c0e0',r0:20,r1:110,life:26,w:3,flat:1}));
   for(let i=0;i<18;i++)fx2({k:'drop',x:src.x+(Math.random()-.5)*80,y:src.y-6,vy:-5-Math.random()*4,life:40,col:i%2?'#9ad8f0':'#4a90c0'});return {ms:800};}
  case 'haymaker':{anim(src,'lunge',46,{dist:D-dr*(dst.hound||dst.model?110:70)});fx2({k:'speed',u:src,dir:dr,life:24,delay:6});
   at(330,()=>{impact(h.x-dr*10,bd.y,'#ffe8a0');fx2({k:'star',x:h.x-dr*14,y:bd.y-10,col:'#ffe8a0',life:18,big:1});fx2({k:'offs',u:dst,keys:[[0,0,0],[.3,dr*26,0],[1,0,0]],life:20});});return {ms:1050,impact:[330]};}
  case 'fury':{anim(src,'curse',80);fx2({k:'flamecol',u:src,w:44,h:150,life:70});at(250,()=>{fx2({k:'shock',x:src.x,y:src.y-80,col:'#ff4020',r0:30,r1:180,life:30,w:8});flash=.35;flashCol='255,60,40';shakeT=12;});return {ms:1200};}
  case 'raging':{const L=72,gap=dr*(dst.hound||dst.model?120:72);fx2({k:'flamecol',u:src,w:40,h:120,life:44});
   at(520,()=>fx2({k:'offs',u:src,keys:[[0,0,0],[.32,(D-gap)*.55,-150],[.5,D-gap,0],[.85,D-gap,0],[1,0,0]],life:L}));
   for(let i=0;i<4;i++)at(560+i*90,()=>fx2({k:'ghostcopy',u:src,x:src.x,y:src.y,life:20}));
   const hit=520+Math.round(.5*L*16.7);at(hit,()=>{impact(dst.x-dr*20,dst.y-30,'#ff4020',1);fx2({k:'crack',x:dst.x,y:dst.y,life:80});fx2({k:'star',x:dst.x-dr*20,y:bd.y,col:'#ff8040',life:22,big:1});});return {ms:hit+700,impact:[hit]};}
  case 'dark':{fx2({k:'fade',u:src,life:44});for(let i=0;i<16;i++)fx2({k:'ember',x:src.x+(Math.random()-.5)*40,y:src.y-Math.random()*150,vx:(Math.random()-.5)*2,vy:-1,life:30,col:'#2a1a40'});
   fx2({k:'offs',u:src,keys:[[0,0,0],[.45,0,0],[.46,D+dr*70,0],[.85,D+dr*70,0],[.86,0,0],[1,0,0]],life:60});
   at(470,()=>{fx2({k:'slash',x:bd.x,y:bd.y,life:16,col:'#8a6aff',a:-.6,big:1});fx2({k:'slash',x:bd.x,y:bd.y+10,life:16,col:'#d0c0ff',a:.9,big:1});shakeT=8;flash=.25;flashCol='60,30,120';});return {ms:1050,impact:[470]};}
  case 'song':{anim(src,'cast',100);
   if(ids==='lullaby'){fx2({k:'dim',v:.3,life:80});each(u=>{const q=hd(u);fx2({k:'orbit',x:q.x,y:q.y-30,col:'#b0c0ff',life:80});for(let i=0;i<4;i++)at(i*150,()=>fx2({k:'note',x0:hs.x+20,y0:hs.y,x1:q.x,y1:q.y-20,life:46}));});return {ms:1500,impact:[1000]};}
   each(u=>{const q=hd(u);for(let i=0;i<4;i++)at(i*130,()=>fx2({k:'note',x0:hs.x+20,y0:hs.y,x1:q.x,y1:q.y+10,life:44}));at(700,()=>fx2({k:'halo',x:q.x,y:q.y-30,col:'#b0c0ff',life:50}));});return {ms:1400};}
  case 'door':{anim(src,'cast',60);const dx=dst.x+faceOf(dst)*-70;fx2({k:'door',x:dx,y:dst.y,life:80});at(450,()=>{fx2({k:'fade',u:dst,life:40});fx2({k:'offs',u:dst,keys:[[0,0,0],[.45,0,0],[.5,-faceOf(dst)*70,0],[.6,-faceOf(dst)*70,0],[.65,0,0],[1,0,0]],life:40});});return {ms:1300};}
  case 'spark':{anim(src,'cast',70);for(let i=0;i<10;i++)at(i*25,()=>fx2({k:'ember',x:src._hand?src._hand.x:hs.x,y:(src._hand?src._hand.y:hs.y),vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,life:14,col:'#c8d8ff'}));
   at(360,()=>{for(let i=0;i<3;i++)at(i*70,()=>{fx2({k:'bolt',x0:hs.x+dr*24,y0:hs.y+20,x1:bd.x,y1:bd.y,life:9});fx2({k:'bolt',x0:bd.x,y0:bd.y,x1:bd.x+dr*40,y1:dst.y,life:7});});flash=.5;flashCol='200,220,255';shakeT=8;
    for(let i=0;i<20;i++)fx2({k:'ember',x:bd.x,y:bd.y,vx:(Math.random()-.5)*8,vy:(Math.random()-.5)*8,life:22,col:'#e8f0ff'});});return {ms:1050,impact:[400]};}
  case 'flash':{anim(src,'cast',60);fx2({k:'star',x:hs.x,y:hs.y-40,col:'#fff0a0',life:24});at(380,()=>{fx2({k:'burst',x:hs.x,y:hs.y,life:26});flash=1;flashCol='255,255,240';each(u=>{const q=hd(u);at(180,()=>fx2({k:'stars',x:q.x,y:q.y-10,life:70}));});});return {ms:1200,impact:[560]};}
  case 'pilfer':{anim(src,'lunge',40,{dist:D-dr*60});at(280,()=>{fx2({k:'slash',x:bd.x,y:bd.y+10,life:10,col:'#ffffff',a:.3});for(let i=0;i<7;i++)fx2({k:'coin',x0:bd.x,y0:bd.y,x1:bs.x+(i-3)*6,y1:bs.y-20,life:28+i*3});
    for(let i=0;i<6;i++)at(300+i*60,()=>fx2({k:'pix',r:'coinp',pal:{k:OUT,y:'#e0c060',o:'#a07020'},x:bs.x+(Math.random()-.5)*40,y:bs.y-60,vy:-.8,life:24,s:3}));});return {ms:1000,impact:[280]};}
  case 'toll':{const cx=aliveE().reduce((s,e)=>s+U[e].x,0)/Math.max(1,aliveE().length),cy=250;anim(src,'cast',90);
   fx2({k:'pix',r:'bell',pal:{k:OUT,a:'#4a8a8a',b:'#2a5a5a',c:'#8ad0d0'},x:cx,y:cy-140,life:90,swing:30,fadeIn:1,s:PX*2});
   for(let i=0;i<3;i++)at(400+i*380,()=>{fx2({k:'shock',x:cx,y:cy+10,col:'#80d0d0',r0:20,r1:460,life:40,w:6,flat:1});shakeT=8;for(let j=0;j<10;j++)fx2({k:'drop',x:cx+(Math.random()-.5)*60,y:cy+10,vy:-1-Math.random()*2,life:50,col:'#6ab0e0'});});
   for(const pk of aliveP())at(900,()=>{const q=hd(U[pk]);for(let j=0;j<5;j++)fx2({k:'ember',x:q.x,y:q.y+20,vx:(Math.random()-.5)*2,vy:-1.5,life:30,col:'#80d0d0'});});return {ms:1700,impact:[400]};}
  case 'chain':{anim(src,'throw',70,{rel:14});fx2({k:'chainarc',x0:hs.x+dr*20,y0:hs.y+60,x1:bd.x,y1:bd.y,life:56});
   at(400,()=>{shakeT=6;});at(700,()=>{fx2({k:'offs',u:dst,keys:[[0,0,0],[.5,-dr*60,0],[1,0,0]],life:30});impact(bd.x-dr*30,bd.y,'#c08050');});return {ms:1300,impact:[720]};}
  case 'noose':{const ny=neckOf(dst).y;anim(src,'cast',80);fx2({k:'dim',v:.35,life:90});fx2({k:'noose2',x:dst.x,ny,life:90});
   const tight=Math.round(.55*90*16.7);at(tight,()=>{shakeT=8;fx2({k:'offs',u:dst,keys:[[0,0,0],[.25,0,-44],[.8,0,-44],[1,0,0]],shake:[.2,.8],life:42});});return {ms:tight+900,impact:[tight]};}
  case 'fire':{anim(src,'throw',80,{rel:20});const hx=()=>src._hand?src._hand.x:hs.x,hy=()=>src._hand?src._hand.y:hs.y+50;
   for(let i=0;i<8;i++)at(i*30,()=>fx2({k:'ember',x:hx(),y:hy(),vx:(Math.random()-.5)*6,vy:-Math.random()*4,life:12,col:'#ffd040'}));
   at(200,()=>fx2({k:'pix',r:'match',pal:{y:'#fff0a0',o:'#ff9020',r:'#c03020',w:'#c8a070'},x:hx(),y:hy()-50,life:20,s:3}));
   at(520,()=>fx2({k:'fire',x0:hx(),y0:hy()-20,x1:bd.x,y1:bd.y,life:34}));const hit=520+Math.round(34*16.7);
   at(hit,()=>{impactFire(bd.x,bd.y);fx2({k:'flamecol',u:dst,w:26,h:70,life:40});});return {ms:hit+500,impact:[hit]};}
  case 'glare':{anim(src,'cast',90);const mx=hs.x+dr*10,my=hs.y-120;fx2({k:'pix',r:'mirror',pal:{k:OUT,a:'#8a9ab8',b:'#4a5a78',c:'#e0f0ff'},x:mx,y:my,life:80,swing:6,fadeIn:1});
   at(300,()=>fx2({k:'beam',x0:0,y0:0,x1:mx,y1:my+20,col:'#ffe890',life:40}));
   at(650,()=>{flash=.6;flashCol='255,250,220';each(u=>{const q=hd(u);fx2({k:'beam',x0:mx,y0:my+20,x1:q.x,y1:q.y+10,col:'#ffe890',life:30});at(200,()=>fx2({k:'stars',x:q.x,y:q.y-10,life:70}));});});return {ms:1500,impact:[850]};}
 }return {ms:600};}

// draw custom vfx (called inside the overlay step)
