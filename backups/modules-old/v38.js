// ===== v38: bestiary sprites fitted by measuring, the whole known world on the map =====
// ---------- bestiary: draw once offscreen, measure, then fit cleanly ----------
const MOBPV={};
function mobSprite(k){if(MOBPV[k])return MOBPV[k];const M=MOBS[k];if(!M||!M.look)return null;
 const S=640,o=document.createElement('canvas');o.width=S;o.height=S;const u={...M.look,flip:1,x:S/2,y:S-40};try{sizeUnit(u);}catch(e){}
 onCanvas(o,x=>{x.setTransform(1,0,0,1,0,0);try{if(u.hound&&!u.model)hound(u,false);else person(u,false);}catch(e){}});
 const d=o.getContext('2d').getImageData(0,0,S,S).data;let x0=S,y0=S,x1=-1,y1=-1;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++)if(d[(y*S+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 if(x1<0)return null;return MOBPV[k]={o,x0,y0,w:x1-x0+1,h:y1-y0+1};}
mobPrev=function(cid,k){const c=$(cid);if(!c)return;const s=mobSprite(k);const W=c.width,H=c.height,x=c.getContext('2d');x.imageSmoothingEnabled=false;
 x.fillStyle='#22242c';x.fillRect(0,0,W,H);x.fillStyle='#1a1b22';x.fillRect(0,H-6,W,6);if(!s)return;
 const fit=Math.min((H-10)/s.h,(W-10)/s.w);const sc=fit>=1?Math.min(3,Math.floor(fit)):1/Math.ceil(1/fit);
 const dw=Math.round(s.w*sc),dh=Math.round(s.h*sc);x.drawImage(s.o,s.x0,s.y0,s.w,s.h,Math.round((W-dw)/2),H-6-dh,dw,dh);};
(function(){const s=document.createElement('style');s.textContent=`.v33t .icw{height:84px;display:flex;align-items:center;justify-content:center}`;document.head.appendChild(s);})();

// ---------- the world map ----------
// shapes traced from the fan world map (reference px, 1200 wide); the game shows y 280..1240
const WX=(X)=>X/8,WY=(Y)=>(Y-280)/8;          // reference px -> map units (MW x MH = 150 x 120)
const WLAND=[
 {n:'main',p:[[150,470],[185,430],[215,415],[245,440],[270,425],[285,370],[300,330],[350,305],[400,300],[440,315],[470,290],[500,300],[520,330],[560,330],[600,345],[640,335],[680,360],[690,400],[675,440],[660,480],[690,520],[690,560],[665,600],[680,640],[692,680],[680,700],[686,730],[662,760],[640,790],[600,805],[570,820],[545,840],[520,880],[505,910],[470,920],[430,915],[390,905],[340,895],[300,880],[270,860],[255,830],[240,800],[225,770],[200,750],[170,720],[160,680],[165,620],[155,560]]},
 {n:'sonia',p:[[740,480],[770,462],[810,465],[845,485],[852,520],[830,555],[790,575],[755,565],[742,530]]},
 {n:'balam',p:[[495,1300],[512,1200],[540,1160],[600,1150],[650,1130],[690,1145],[720,1175],[750,1130],[790,1115],[830,1125],[880,1150],[920,1165],[960,1195],[990,1240],[1000,1300]]}];
const WWATER=[[[430,622],[455,590],[480,560],[520,540],[560,532],[600,548],[588,576],[555,600],[520,616],[490,630],[460,642]]];
const WISLE=[[1050,715,10],[1075,735,12],[1100,746,8],[1130,756,9],[1058,690,6],[820,895,10],[865,905,14],[905,890,9],[835,925,6],[870,925,8],[815,955,9],[968,860,9],[740,885,8],[1095,852,10],
 [790,745,6],[960,780,6],[705,835,8],[665,830,7],[650,768,5],[680,1015,9],[515,990,6],[445,985,7],[325,960,7],[552,905,6],[60,800,14],[90,830,12],[45,830,9],[80,775,8],[110,852,8],[190,425,9]];
const WCOL={feysac:['#3c6656','#42705e','#5a8a72'],intis:['#66662e','#6e6e34','#8a8a4a'],loen:['#5e5036','#665a3c','#8a7a56'],feyna:['#80461f','#8a4e24','#a86a3c'],
 lenburg:['#5e3846','#66404e','#82586a'],masin:['#56562c','#5e5e32','#7a7a48'],segar:['#566632','#5e6e38','#7a8a50'],balam:['#4c662c','#527032','#6e8a48'],sonia:['#3c6646','#42704c','#5a8a64'],isle:['#7a5e3c','#846640','#a8845a']};
function wNation(X,Y,land){if(land==='sonia')return 'sonia';if(land==='balam')return 'balam';if(land==='isle')return 'isle';
 if(Y<540||(X>620&&Y<575))return 'feysac';if(X>=330&&X<390&&Y>=725&&Y<785)return 'lenburg';if(X>=390&&X<455&&Y>=690&&Y<790)return 'masin';
 if(X<300&&Y>=770)return 'segar';if(Y>=785&&X<570)return 'feyna';if(X<455)return 'intis';return 'loen';}
function inPoly(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [xi,yi]=p[i],[xj,yj]=p[j];if(((yi>y)!==(yj>y))&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c;}return c;}
const GW=300,GH=240;let WGRID=null;   // 2 cells per map unit
function worldGrid(){if(WGRID)return WGRID;const g=new Array(GW*GH);
 for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){const h=((gx*73856093)^(gy*19349663))>>>0;const jx=(h%7)-3,jy=((h>>>3)%7)-3;
  const X=gx*4+2+jx,Y=280+gy*4+2+jy;let land=null;
  for(const L of WLAND)if(inPoly(X,Y,L.p)){land=L.n;break;}
  if(land==='main'&&WWATER.some(p=>inPoly(X,Y,p)))land=null;
  if(!land)for(const [ix,iy,r] of WISLE)if((X-ix)*(X-ix)+(Y-iy)*(Y-iy)<=r*r){land='isle';break;}
  g[gy*GW+gx]=land?wNation(X,Y,land):null;}
 return WGRID=g;}
// the regions where they really are
Object.assign(REGIONS.tingen,{x:WX(612),y:WY(683)});Object.assign(REGIONS.backlund,{x:WX(617),y:WY(733)});Object.assign(REGIONS.pritz,{x:WX(643),y:WY(756)});
Object.assign(REGIONS.hornacis,{x:WX(505),y:WY(668)});Object.assign(REGIONS.sea,{x:WX(1000),y:WY(650)});Object.assign(REGIONS.bayam,{x:WX(865),y:WY(905)});
MAPTOWNS.splice(0,MAPTOWNS.length,...[['Constant',505,656],['Enmat Harbor',657,681],['Stoen',632,664],['Winter County',556,600],['Desi County',562,800],['Awwa County',590,662],
 ['St. Millom',430,465],['Trier',335,695],['Feynapotter City',435,828],['Indaw Harbor',505,515],['Rolls Harbor',660,555],['Conant City',565,815],['Seville City',500,865],['Sonia Island',800,520],['Gargas Archipelago',1080,710]].map(([n,X,Y])=>[n,WX(X),WY(Y)]));
MAPWAY.splice(0,MAPWAY.length,['tingen','backlund',[[WX(614),WY(700)],[WX(615),WY(718)]]],['backlund','pritz',[[WX(630),WY(746)]]],
 ['tingen','hornacis',[[WX(585),WY(676)],[WX(545),WY(670)]]],['backlund','hornacis',[[WX(585),WY(722)],[WX(540),WY(690)]]]);
drawMap=function(id){const c=$(id);if(!c)return;const d=devicePixelRatio||1,cp=Math.max(2,Math.round(3*d));c.width=GW*cp;c.height=GH*cp;c.style.width='100%';c.style.height='auto';
 const x=c.getContext('2d'),g=worldGrid(),at=(X,Y)=>X<0||Y<0||X>=GW||Y>=GH?null:g[Y*GW+X],P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 // sea: plain blue, a little lighter by the coast
 P(0,0,'#2f4e6e',GW,GH);
 for(let Y=0;Y<GH;Y++)for(let X=0;X<GW;X++){if(at(X,Y))continue;let near=0;for(let r=1;r<=4&&!near;r++)if(at(X-r,Y)||at(X+r,Y)||at(X,Y-r)||at(X,Y+r))near=r;
  if(near===1)P(X,Y,'#4a6e92');else if(near===2)P(X,Y,'#426688');else if(near>=3)P(X,Y,'#385a7c');}
 // faint chart grid, like the old map
 for(let X=0;X<GW;X+=30)for(let Y=0;Y<GH;Y++)if(!at(X,Y))P(X,Y,'#35557a');
 for(let Y=0;Y<GH;Y+=30)for(let X=0;X<GW;X++)if(!at(X,Y))P(X,Y,'#35557a');
 // land by nation, borders darker, coast lighter
 for(let Y=0;Y<GH;Y++)for(let X=0;X<GW;X++){const v=at(X,Y);if(!v)continue;const C=WCOL[v];
  const coast=!at(X-1,Y)||!at(X+1,Y)||!at(X,Y-1)||!at(X,Y+1);
  const bord=[at(X-1,Y),at(X+1,Y),at(X,Y-1),at(X,Y+1)].some(o=>o&&o!==v);
  const n=(X*7+Y*13)%17;P(X,Y,coast?C[2]:bord?'#2a2620':n<2?C[1]:C[0]);}
 // mountains
 const peak=(X,Y)=>{const gx=Math.round(X/4),gy=Math.round((Y-280)/4);P(gx,gy,'#e8e4d8');P(gx-1,gy+1,'#a8a498');P(gx,gy+1,'#8a867a');P(gx+1,gy+1,'#5a564c');};

 // Tussock river

 // routes and sea lanes
 const line=(pts,col)=>{let k=0;for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2;for(let j=0;j<n;j++)if((k++)%4<3)P(Math.round((x0+(x1-x0)*j/n)*2),Math.round((y0+(y1-y0)*j/n)*2),col);}};
 for(const [a,b,pts] of MAPWAY){if(!REGIONS[a]||!REGIONS[b]||hiddenR(a)||hiddenR(b))continue;line([[REGIONS[a].x,REGIONS[a].y],...pts,[REGIONS[b].x,REGIONS[b].y]],'#e0d4b4');}
 const R=k=>[REGIONS[k].x,REGIONS[k].y];
 if(0)line([R('pritz'),[WX(690),WY(790)],[WX(770),WY(850)],R('bayam')],'#a8d0f0');
 if(0)line([R('bayam'),[WX(930),WY(850)],[WX(1000),WY(760)],R('sea')],'#a8d0f0');
 for(const [n,X,Y] of MAPTOWNS)P(Math.round(X*2),Math.round(Y*2),'#f0e6cc');
 // names
 const T=(t,X,Y,size,col,it)=>{x.font=`${it?'italic ':''}${Math.round(cp*size)}px Georgia,serif`;x.fillStyle=col;x.textAlign='center';x.fillText(t,X/4*cp,(Y-280)/4*cp);};
 T('North Sea',880,320,7,'#7a9cc0',1);T('Fog Sea',80,640,7,'#7a9cc0',1);T('Sonia Sea',1080,560,7,'#7a9cc0',1);T('Berserk Sea',640,1075,8,'#7a9cc0',1);T('Abyss Maelstrom',790,405,3.6,'#8ab0d4',1);
 T('Sea of Beluga Whales',1100,800,3.4,'#8ab0d4',1);T('Midseashire',520,585,3.4,'#8ab0d4',1);T('Rorsted Archipelago',860,870,3.4,'#e0d0b0',1);
 T('FEYSAC',520,440,6,'#cfe0d0');T('INTIS',300,640,6,'#e8e6b0');T('LOEN',560,760,5,'#f0e0c0');T('FEYNAPOTTER',420,870,4.4,'#f8d0a8');T('BALAM',760,1215,6,'#d8e8b0');
 T('Lenburg',360,760,2.6,'#e8c8d8');T('Masin',422,745,2.6,'#e0e0b0');T('Segar',265,815,2.6,'#e0e8c0');
 // compass and frame
 const cx=GW-20,cy=GH-26;P(cx,cy-8,'#c9a24a',1,17);P(cx-8,cy,'#c9a24a',17,1);P(cx,cy-9,'#f0e6cc');T('N',(cx+.5)*4,280+(cy-11)*4,3,'#c9a24a');
 x.strokeStyle='#c9a24a66';x.lineWidth=Math.max(1,cp/2);x.strokeRect(cp,cp,(GW-2)*cp,(GH-2)*cp);};
// deeper zoom, markers keep their size, and the map opens on where you are
mapClamp=function(){const w=$('mapwrap');if(!w)return;const W=w.clientWidth,H=w.clientHeight;MAPV.ts=Math.max(1,Math.min(9,MAPV.ts));
 MAPV.tx=Math.min(0,Math.max(W-W*MAPV.ts,MAPV.tx));MAPV.ty=Math.min(0,Math.max(H-H*MAPV.ts,MAPV.ty));};
mapZoom=function(f,cx,cy){const w=$('mapwrap');if(!w)return;if(cx==null){cx=w.clientWidth/2;cy=w.clientHeight/2;}const ns=Math.max(1,Math.min(9,MAPV.ts*f)),r=ns/MAPV.ts;
 MAPV.tx=cx-(cx-MAPV.tx)*r;MAPV.ty=cy-(cy-MAPV.ty)*r;MAPV.ts=ns;mapClamp();mapGo();};
const _mapApply38=mapApply;mapApply=function(){_mapApply38();const l=$('maplayer');if(!l)return;const k=String(1/MAPV.s);for(const e of l.children)if(e.tagName!=='CANVAS')e.style.scale=k;};
let MAPINIT=false;
const _pMap38=pMap;pMap=function(){const h=_pMap38();AFTER.push(()=>{if(MAPINIT)return;const w=$('mapwrap'),r=REGIONS[G.region];if(!w||!r)return;MAPINIT=true;
 const W=w.clientWidth,H=w.clientHeight,s=2;MAPV.ts=s;MAPV.tx=W/2-r.x/MW*W*s;MAPV.ty=H/2-r.y/MH*H*s;mapClamp();MAPV.s=MAPV.ts;MAPV.x=MAPV.tx;MAPV.y=MAPV.ty;mapApply();});return h;};
