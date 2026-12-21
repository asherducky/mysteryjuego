// ---------- town: proper storefronts, crisp pixels ----------
function townPix(c,lw,lh){const d=devicePixelRatio||1;if(!c.dataset.cw){c.dataset.cw=c.clientWidth||lw;}const cw=+c.dataset.cw,W=Math.round(cw*d);if(c.width!==W){c.width=W;c.height=Math.round(W*lh/lw);}return W/lw;}
drawTown=function(id,small){const c=$(id);if(!c)return;const lw=1128,lh=small?150:360,s=townPix(c,lw,lh),RG=REGIONS[G.region],T=RG.town,L=townLayout(lw,lh,small);
 const q=small?2:4,qd=Math.max(1,Math.round(q*s)),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.setTransform(1,0,0,1,0,0);
 const g=v=>Math.round(v*s/qd)*qd,B=(a,b,w,h,col)=>{x.fillStyle=col;const X0=g(a),Y0=g(b);x.fillRect(X0,Y0,Math.max(qd,g(a+w)-X0),Math.max(qd,g(b+h)-Y0));};
 const glow=(cx,cy,r,col)=>{const gr=x.createRadialGradient(cx*s,cy*s,0,cx*s,cy*s,r*s);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect((cx-r)*s,(cy-r)*s,r*2*s,r*2*s);};
 const gy=L.gy,w=lw,h=lh,sc=small?.42:1;
 // sky: banded noir with a region cast, then the moon
 const sky=[shade('#0a090e',0),shade(T.sky,-.62),shade(T.sky,-.48),shade(T.sky,-.34)],bh=gy/sky.length;
 sky.forEach((col,i)=>B(0,i*bh,w,bh+q,col));for(let i=1;i<sky.length;i++)for(let xx=0;xx<w;xx+=q*2)B(xx+((xx/q/2)%2)*q,i*bh-q,q,q,sky[i-1]);
 for(let i=0;i<40;i++)B((i*137)%w,(i*53)%(gy*.45),q,q,i%5?'#3a3848':'#8a8698');
 const mx=w-46,my=small?14:30,mr=small?8:18;for(let yy=-mr;yy<=mr;yy+=q)for(let xx=-mr;xx<=mr;xx+=q)if(xx*xx+yy*yy<=mr*mr)B(mx+xx,my+yy,q,q,(xx+mr*.35)**2+(yy-mr*.2)**2<mr*mr*.5?'#c8c4b8':'#a8a498');
 glow(mx,my,mr*3,'rgba(200,196,180,.10)');
 // far skyline with a few lit windows, and chimneys
 for(let i=0;i<26;i++){const hh=(30+(i*37%5)*16)*sc+(small?12:30),bx=i*46-12,bw=40;B(bx,gy-hh,bw,hh,'#15131a');B(bx+bw*.6,gy-hh-q*4,q*2,q*4,'#15131a');
  for(let k=0;k<3;k++)if((i*7+k*3)%5===0)B(bx+6+k*10,gy-hh+10*sc+6,q,q*2,'#6a5432');}
 if(T.port){B(0,gy-(small?8:22),w,small?8:22,'#101a26');for(let i=0;i<w;i+=q*6)B(i,gy-(small?4:12)+((i/q)%3)*q,q*3,q,'#24405a');
  for(let i=0;i<4;i++){const mxp=90+i*290;B(mxp,gy-(small?60:150),q,small?54:130,'#1e1610');B(mxp-(small?16:40),gy-(small?50:120),small?32:80,q,'#1e1610');B(mxp-(small?20:56),gy-(small?16:34),small?44:120,small?6:14,'#241a12');}}
 // street
 B(0,gy,w,h-gy,'#1a191f');B(0,gy,w,q,'#34323c');B(0,gy+q,w,q,'#26242c');
 for(let r=0;r*q*3<h-gy-q*2;r++)for(let i=0;i<w;i+=q*6)B(i+(r%2)*q*3,gy+q*3+r*q*3,q*5,q*2,(i/q+r)%7===0?'#22212a':'#1e1d24');
 // buildings
 const brick=(X0,Y0,ww,hh,col)=>{B(X0,Y0,ww,hh,col);for(let r=0;r*q*2<hh;r++){B(X0,Y0+r*q*2,ww,q/2>=1?Math.max(1,q/2):1,shade(col,-.22));for(let i=(r%2)*q*3;i<ww;i+=q*6)B(X0+i,Y0+r*q*2,q/2>=1?Math.max(1,q/2):1,q*2,shade(col,-.22));}};
 const plank=(X0,Y0,ww,hh,col)=>{B(X0,Y0,ww,hh,col);for(let r=q*3;r<hh;r+=q*3)B(X0,Y0+r,ww,Math.max(1,q/2),shade(col,-.2));};
 const stone=(X0,Y0,ww,hh,col)=>{B(X0,Y0,ww,hh,col);for(let r=0;r*q*5<hh;r++){B(X0,Y0+r*q*5,ww,Math.max(1,q/2),shade(col,-.25));for(let i=(r%2)*q*6;i<ww;i+=q*12)B(X0+i,Y0+r*q*5,Math.max(1,q/2),q*5,shade(col,-.25));}};
 const win=(X0,Y0,ww,hh,lit,col='#e8b860')=>{B(X0-q,Y0-q,ww+q*2,hh+q*2,'#0c0a0c');B(X0,Y0,ww,hh,lit?col:'#1c2230');if(lit){B(X0,Y0,ww,q,shade(col,.5));glow(X0+ww/2,Y0+hh/2,Math.max(ww,hh)*1.2,'rgba(232,184,96,.10)');}B(X0+ww/2-q/2,Y0,q,hh,'#0c0a0c');B(X0,Y0+hh/2-q/2,ww,q,'#0c0a0c');B(X0-q,Y0+hh+q,ww+q*2,q,'#3a3438');};
 const door=(cx,dw,dh,fc)=>{const col=shade(fc,-.45),pn=shade(fc,-.3);B(cx-dw/2-q,gy-dh-q,dw+q*2,dh+q,'#0c0a0c');B(cx-dw/2,gy-dh,dw,dh,col);B(cx-dw/2+q,gy-dh+q,dw/2-q*1.5,dh/2-q,pn);B(cx+q,gy-dh+q,dw/2-q*1.5,dh/2-q,pn);B(cx+dw/4,gy-dh/2,q,q,GOLD);B(cx-dw/2-q*2,gy-q,dw+q*4,q,'#3a3842');};
 const sign=(cx,cy,glyph,bg,fg)=>{const S=small?10:24;B(cx-q/2,cy-S/2-q*3,q,q*3,'#2a2420');B(cx-S/2-q,cy-S/2-q,S+q*2,S+q*2,'#0c0a0c');B(cx-S/2,cy-S/2,S,S,bg);
  const G_={mug:['.###.','#..##','#..##','#..#.','.##..'],bag:['.#.#.','#####','#...#','#...#','#####'],bottle:['..#..','.###.','..#..','.###.','#####','#####'],fist:['.###.','#####','#####','.####','..##.']}[glyph];
  const u=Math.max(1,Math.round(S/8/q))*q;const gw=G_[0].length*u,gh=G_.length*u;G_.forEach((r,ry)=>[...r].forEach((ch,rx)=>{if(ch==='#')B(cx-gw/2+rx*u,cy-gh/2+ry*u,u,u,fg);}));};
 for(const b of L.out){const {L:X0,ww,by,hh}=b,cx=X0+ww/2;const rh=small?10:28,f=small?.4:1;
  const face={bar:'#4a2a20',shop:'#2e3a4a',apoth:'#22382e',train:'#3a3440'}[b.id]||b.col;
  if(b.id==='bar')brick(X0,by,ww,hh,face);else if(b.id==='train')stone(X0,by,ww,hh,face);else plank(X0,by,ww,hh,face);
  B(X0,by,q,hh,shade(face,.18));B(X0+ww-q,by,q,hh,shade(face,-.4));
  // roof / cornice
  if(b.id==='train'){for(let k=0;k<rh/q;k++)B(cx-(ww/2+q*2)+k*q*1.6,by-(k+1)*q,ww+q*4-k*q*3.2,q,k%2?shade(face,-.15):shade(face,.05));B(X0-q*2,by-q,ww+q*4,q,shade(face,.2));
   for(const px of [X0+q*3,X0+ww-q*7])B(px,by+q*2,q*4,hh-q*2,shade(face,.12));}
  else{B(X0-q*2,by-q*2,ww+q*4,q*2,shade(b.roof,.2));for(let k=0;k<rh/q;k++)B(X0-q+k*q,by-q*2-(k+1)*q,ww+q*2-k*q*2,q,k%3===0?shade(b.roof,.12):b.roof);B(X0+ww-q*8,by-rh-q*6,q*4,q*8,'#241e1c');B(X0+ww-q*9,by-rh-q*6,q*6,q,'#302824');}
  // upper windows
  const uw=small?8:20,uh=small?8:24,uy=by+(small?8:22);const nW=b.id==='train'?2:3;for(let k=0;k<nW;k++){const wx=X0+(ww/(nW+1))*(k+1)-uw/2;win(wx,uy,uw,uh,(b.id.length+k)%3!==1);}
  // ground floor
  const dw=small?12:32,dh=small?20:58,shopY=gy-(small?26:80);
  if(b.id==='shop'){B(X0-q*2,shopY-q*3,ww+q*4,q*2,'#14181e');for(let k=0;k*q*4<ww+q*4;k++)B(X0-q*2+k*q*4,shopY-q,q*4,small?q*2:q*5,k%2?'#d8ccb0':'#2a4a6a');for(let k=0;k*q*4<ww+q*4;k+=2)B(X0-q*2+k*q*4,shopY-q+(small?q*2:q*5),q*4,q,'#2a4a6a');
   for(const sx of [X0+q*3,X0+ww-q*3-(small?14:40)]){win(sx,shopY+(small?6:16),small?14:40,small?10:30,1,'#d8b070');if(!small)for(let k=0;k<4;k++)B(sx+q+k*q*2.4,shopY+16+30-q*3,q*2,q*2,['#a03030','#3a6a3a','#c9a24a','#5a6aa0'][k]);}}
  if(b.id==='bar'){win(X0+q*3,shopY+(small?4:10),small?16:44,small?14:40,1,'#f0a860');if(!small){B(X0+ww-q*14,gy-q*7,q*6,q*7,'#3a2414');B(X0+ww-q*14,gy-q*5,q*6,q,'#6a4a2a');B(X0+ww-q*7,gy-q*6,q*5,q*6,'#3a2414');B(X0+ww-q*7,gy-q*4,q*5,q,'#6a4a2a');}glow(cx,gy-dh/2,small?40:110,'rgba(240,168,96,.10)');}
  if(b.id==='apoth'){win(X0+q*3,shopY+(small?4:12),small?14:40,small?12:34,1,'#9ad8a8');win(X0+ww-q*3-(small?14:40),shopY+(small?4:12),small?14:40,small?12:34,1,'#9ad8a8');
   if(!small)for(let k=0;k<3;k++){B(X0+q*4+k*q*3,shopY+12+34-q*5,q*2,q*4,['#4ac070','#c04a8a','#4a8ac0'][k]);B(X0+q*4+k*q*3,shopY+12+34-q*6,q*2,q,'#e8e8e8');}glow(cx,shopY,small?30:80,'rgba(120,220,150,.08)');}
  if(b.id==='train'&&!small){B(cx-q*10,gy-q*2,q*20,q*2,shade(face,.15));B(cx-q*12,gy-q,q*24,q,shade(face,.2));}
  door(cx,dw,dh,face);
  // hanging sign with a pixel glyph
  const gl={bar:['mug','#2a1a12','#f0c070'],shop:['bag','#14202c','#d8ccb0'],apoth:['bottle','#10201a','#8ff0a0'],train:['fist','#1e1a24','#c9c3b4']}[b.id];
  if(gl)sign(X0+ww+q*(small?1:2),shopY-(small?6:20),gl[0],gl[1],gl[2]);}
 // side alley with a violet lantern
 if(L.alley){const a=L.alley,ah=small?60:210;B(a.L,gy-ah,a.ww,ah,'#07060a');for(let r=gy-ah;r<gy;r+=q*4)B(a.L+q,r,a.ww-q*2,Math.max(1,q/2),'#0e0c12');
  B(a.L+a.ww/2-q*2,gy-(small?30:96),q*4,q*5,'#6a4aa0');B(a.L+a.ww/2-q,gy-(small?30:96)+q,q*2,q*3,'#d0b8ff');glow(a.L+a.ww/2,gy-(small?28:92),small?24:70,'rgba(160,120,255,.16)');B(a.L+q*2,gy-q*5,q*5,q*5,'#241c14');}
 // gas lamps with light pools on the cobbles
 for(let i=0;i<6;i++){const lx=20+i*218,lh2=small?46:130;if(L.out.some(b=>lx>b.L-6&&lx<b.L+b.ww+6))continue;
  B(lx,gy-lh2,q*2,lh2,'#0a0a0e');B(lx-q,gy-q*2,q*4,q*2,'#0a0a0e');B(lx-q*2,gy-lh2-q*4,q*6,q,'#0a0a0e');B(lx-q,gy-lh2-q*3,q*4,q*3,'#ffd27a');B(lx,gy-lh2-q*3,q*2,q,'#fff4c8');
  glow(lx+q,gy-lh2-q*2,small?26:70,'rgba(255,210,122,.20)');x.fillStyle='rgba(255,210,122,.07)';x.beginPath();x.ellipse((lx+q)*s,(gy+(small?6:16))*s,(small?24:70)*s,(small?5:14)*s,0,0,7);x.fill();}
 // fog bands
 const fogA=T.fog?.16:weather==='fog'?.12:.05;for(let k=0;k<3;k++){x.fillStyle=`rgba(170,172,184,${fogA*(k===1?1.4:1)})`;x.fillRect(0,(gy-(small?20:60)+k*(small?8:22))*s,w*s,(small?8:24)*s);}
 // vignette
 const vg=x.createRadialGradient(w*s/2,h*s/2,h*s*.3,w*s/2,h*s/2,w*s*.7);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=vg;x.fillRect(0,0,w*s,h*s);};

