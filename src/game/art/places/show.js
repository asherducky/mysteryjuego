// ======================= showing the paintings: fights, Explore cards =======================
const ACACHE={},AFALL={street:'east',marsh:'marsh',deck:'waters',reef:'reef',chapel:'chapel',sewer:'sewer',snow:'afoot',ice:'aglacier'};
const areaSeed=id=>[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))%99991,17)+3;
function areaPic(id){if(ACACHE[id])return ACACHE[id];const p=PlacePainter(264,140,110,areaSeed(id));AREA[id](p);return ACACHE[id]=p.out();}
const areaOf=loc=>loc&&(loc.ex&&G&&G.ex?EXPIC(G.ex.r):AREA[loc.bg]?loc.bg:AREA[loc.id]?loc.id:loc.scene==='gate'?null:AFALL[loc.scene]);
// the moving parts, in screen pixels (one art pixel is k)
function areaLive(x,a,k,T,W){const hash=i=>{const v=Math.sin(i*127.1)*43758.5;return v-Math.floor(v);},R=(X,Y,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(X)*k,Math.round(Y)*k,Math.round(w)*k,Math.round(h)*k);};
 for(const [y0,y1] of a.wa)for(let i=0;i<26;i++){const f=hash(i+3),y=y0+f*(y1-y0),l=3+f*9,X0=a.waX?a.waX[0]:0,X1=a.waX?a.waX[1]:264,q=(hash(i)*264+T*(4+f*9))%(X1-X0+l)+X0-l;if(Math.sin(T*1.6+i*2.1)>-.2&&q>=X0&&q+l<=X1)R(q,y,l,1,'rgba(220,235,240,.22)');}
 for(const [lx,ly,c,s] of a.la){const r=(s||1)*(15+Math.sin(T*7+lx)*1.6+Math.sin(T*13+lx*2))*k,g=x.createRadialGradient(lx*k,ly*k,0,lx*k,ly*k,r);const q=rgbOf(c);g.addColorStop(0,`rgba(${q},.2)`);g.addColorStop(1,`rgba(${q},0)`);x.fillStyle=g;x.fillRect(lx*k-r,ly*k-r,r*2,r*2);}
 const M=a.mote;if(M)for(let i=0;i<(M==='snow'?46:M==='gull'?3:M==='drip'?7:18);i++){const h1=hash(i+11),h2=hash(i+57);
  if(M==='snow')R((h1*280+T*(4+h2*8)+Math.sin(T+i)*4)%270-3,(h2*140+T*(9+h1*12))%140,1,1,`rgba(244,248,255,${.5+h1*.4})`);
  else if(M==='dust')R((h1*264+T*2)%264,(h2*110+Math.sin(T*.4+i)*8),1,1,`rgba(240,226,190,${.12+.18*(1+Math.sin(T+i*3))})`);
  else if(M==='soul'){const y=112-((T*(5+h1*7)+h2*112)%112);R(h1*264+Math.sin(T+i)*4,y,1,2,a.mc?a.mc+'90':'#c0a0ff90');}
  else if(M==='ember'){const y=112-((T*(12+h1*14)+h2*112)%112);R(h1*264+Math.sin(T*2+i)*3,y,1,1,i%2?'#ff8a40':'#ffc060');}
  else if(M==='drip'){const y=(T*70+h2*400)%400;if(y<110)R(h1*250+6,y,1,2,'#9ac0b0');}
  else if(M==='bubble'){const y=112-((T*(8+h1*10)+h2*112)%112);R(h1*264+Math.sin(T*1.5+i)*2,y,h2>.7?2:1,h2>.7?2:1,'rgba(200,240,250,.5)');}
  else if(M==='star'){if(Math.sin(T*1.8+i*5)>.55)R(h1*264,h2*60,1,1,'#ffffff');}
  else if(M==='firefly'){const v=Math.sin(T*2+i*4);if(v>0)R(h1*264+Math.sin(T*.7+i)*9,50+h2*70+Math.cos(T*.9+i)*5,1,1,`rgba(230,255,130,${v})`);}
  else if(M==='spray'){const c=(T*.5+h1)%1;R(h2*264+c*6,104-Math.sin(c*3.14)*16,1,1,`rgba(220,236,244,${.7-c*.6})`);}
  else if(M==='gull'){const X=(h1*300+T*(7+h2*6))%300-18,Y=16+h2*30+Math.sin(T+i)*3,f=Math.sin(T*5+i)>0?1:0;R(X,Y,1,1,'#e8ecec');R(X-2,Y-f,2,1,'#e8ecec');R(X+1,Y-f,2,1,'#e8ecec');}}
 if(a.bolt&&(T*.21)%1<.03){x.fillStyle='rgba(200,215,255,.28)';x.fillRect(0,0,264*k,140*k);}
 if(a.fog)for(let i=0;i<3;i++){const y=(86+i*12)*k,g=x.createLinearGradient(0,y-18*k,0,y+16*k);const c=a.fc||'190,196,204';g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(.5,`rgba(${c},${a.fog*(.55+.2*Math.sin(T*.35+i*2))})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(0,y-18*k,264*k,34*k);}}
const _sceneDrawAr=sceneDraw;sceneDraw=function(){if(MODE!=='battle')return _sceneDrawAr();const id=areaOf(B&&B.loc||{scene:SCENE});if(!id)return _sceneDrawAr();const c=areaPic(id);
 X.save();X.imageSmoothingEnabled=false;X.drawImage(c,0,0,264,140,0,0,1056,560);areaLive(X,c.an,4,t,W);X.restore();
 if(weather==='crimson'){X.fillStyle='rgba(120,10,24,.2)';X.fillRect(0,0,W,H);}if(weather==='storm'||weather==='rain'){X.fillStyle='rgba(14,18,30,.22)';X.fillRect(0,0,W,H);}
 if(weather==='veil')veilSky();
 if(dim){X.fillStyle=`rgba(5,4,12,${dim})`;X.fillRect(0,0,W,H);}return true;};
// a still, cropped picture for a card
function areaCard(id,cv,y0=26,hh=84){const c=$(cv);if(!c||!AREA[id]||typeof ImageData==="undefined")return;c.width=264;c.height=hh;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(areaPic(id),0,y0,264,hh,0,0,264,hh);}
// Torn Veil: the sky has a slit in it, and pale things drift out
function veilSky(){X.fillStyle='rgba(40,14,70,.2)';X.fillRect(0,0,W,H);for(const [x0,y0,h] of [[690,30,150],[300,18,84]])for(let j=0;j<h;j+=4){const q=j/h,w=Math.sin(q*3.14)*(13+Math.sin(t*1.3+q*9+x0)*5),x=x0+Math.sin(q*6+x0)*18+Math.sin(t*.7+q*4)*4,r=(d,c)=>{X.fillStyle=c;X.fillRect(Math.round((x-w*d)/4)*4,y0+j,Math.max(4,Math.round(w*d/2)*4),4);};r(1.7,'rgba(120,60,200,.3)');r(1,'#a878f0');r(.45,'#fbf0ff');}
 for(let i=0;i<22;i++){const h=k=>{const v=Math.sin(i*91.7+k*47.3)*43758.5;return v-Math.floor(v);},q=(t*(.03+h(1)*.05)+h(2))%1;X.fillStyle=`rgba(200,165,255,${.75*Math.sin(q*3.14)})`;X.fillRect(Math.round((h(3)*W+Math.sin(t+i)*18)/4)*4,Math.round((60+q*400)/4)*4,i%4?4:8,4);}}
