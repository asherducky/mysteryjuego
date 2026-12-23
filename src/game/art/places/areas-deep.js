// ======================= the Shuttered Gate, and one picture for each expedition =======================
// a hall seen from inside: the side walls run back to a small far wall around (cx,cy)
const hallway=(p,o)=>{const cx=o.cx||132,cy=o.cy||66,W=o.w||44,H=o.h||44;
 for(let y=0;y<112;y++)for(let x=0;x<264;x++){const dx=Math.abs(x-cx)/132,dy=y<cy?(cy-y)/cy:(y-cy)/(112-cy)*.8,d=Math.max(dx,dy);if(Math.abs(x-cx)<W/2&&Math.abs(y-cy)<H/2)continue;
  const z=1/Math.max(d,.12),side=dx>=dy,u=side?(y-cy)/d:(x-cx)/d,row=Math.floor((u+400)/(o.bh||13)),seam=((u+400)%(o.bh||13))<1.4||((z*9+(row%2)*2)%4)<.22,c=side?o.left:y<cy?o.top:o.low;
  p.px(x,y,shade(c,(seam?-.3:0)-(side&&x>cx?.1:0)-(1-Math.min(1,d*1.15))*.5));}};
AREA.agate=p=>{p.grad(0,112,['#070a14','#121c30','#22344e','#34506c']);
 for(let i=0;i<9;i++){const x=i*31+p.ri(-5,5);p.rc(x,0,p.ri(9,16),112,i%2?'#16243a':'#1b2c44');p.rc(x,0,1,112,'#3a5a7c');}
 for(let i=0;i<24;i++){const x=i*11.5+p.ri(-3,3),L=p.ri(6,30),w=p.ri(3,6);for(let k=0;k<L;k++)p.rc(x-w/2*(1-k/L),k,w*(1-k/L)+1,1,k>L-4?'#c8e8f8':'#3c6484');}
 const cx=172,b=113;p.glow(cx,62,86,'#8a84e0',.32);
 const A=(r,c)=>{for(let y=8;y<b;y++)for(let x=cx-r;x<=cx+r;x++){const d=x-cx,top=60-Math.sqrt(Math.max(0,r*r-d*d));if(y>=top)p.px(x,y,typeof c==='function'?c(x,y,d,top):c);}};
 A(52,(x,y,d)=>{const s=y>60?Math.floor(y/9):Math.floor(Math.atan2(60-y,d)*6);return y>60?(y%9===0?'#2a3048':d<0?'#6c7494':'#4c5474'):s%2?'#626a8c':'#525a7c';});A(43,'#0a0c18');
 A(40,(x,y,d)=>{const q=Math.abs(d);if(q<1)return '#b8b0ff';if(q<3)return '#0a0c18';const pan=(q%19<3)||((y+4)%26<3);return pan?(d<0?'#5a5c86':'#484a72'):((x*3+y*5)%23===0?'#3a3c62':d<0?'#30325a':'#282a4c');});
 for(const y of [38,64,90])for(const s of [-1,1]){p.rc(s<0?cx-39:cx+22,y,18,3,'#8a8cb0');for(let k=0;k<3;k++)p.px((s<0?cx-36:cx+25)+k*6,y+1,'#e0e0f8');}
 p.disc(cx,70,9,'#3a3448');p.disc(cx,70,7,'#b89850');p.disc(cx,70,5,'#6a5428');p.disc(cx,69,2,'#0a0810');p.rc(cx-1,70,2,4,'#0a0810');p.glow(cx,70,22,'#e8c870',.25);
 for(const s of [-1,1])for(let k=0;k<44;k++)if(k%3<2)p.rc(cx+s*k,62-Math.sin(k/44*3.14)*-10-k*.35,2,1,'#9a9cba');
 for(let k=0;k<4;k++){p.rc(cx-58-k*7,b-4+k*3,116+k*14,3,k%2?'#465070':'#566084');p.rc(cx-58-k*7,b-4+k*3,116+k*14,1,'#8a98b8');}
 for(const [x,H] of [[18,70],[72,52]]){p.col_(x,113,17,H,'#40506c',{broke:1});p.rc(x-2,111,21,3,'#cfe0f0');}
 for(const x of [38,96,238]){const y=p.ri(24,44);p.chain(x,0,y,'#4a5470');p.rc(x-1,y,3,2,'#c0a468');p.rc(x,y+2,1,6,'#c0a468');p.rc(x+1,y+6,2,1,'#c0a468');}
 for(let y=123;y<140;y++)p.rc(0,y,264,1,(y%5)?'#2c3c56':'#3a4c68');p.rc(0,112,cx-60,11,'#334660');p.rc(cx+60,112,60,11,'#2c3c54');for(let i=0;i<12;i++)p.dz(p.ri(-10,240),p.ri(113,136),36,3,'#dce8f8',.55);
 for(let k=0;k<24;k++)p.dz(cx-3-k*.8,123+k*.7,6+k*1.6,1,'#b8b0ff',.3-k*.01);p.vig(.5);p.an.mote='star';p.an.fog=.16;p.an.fc='150,150,210';p.an.la.push([cx,70,'#c8b8ff',1.3]);};
// Amantha: every door along the hall is shut, under a ceiling of ice
AREA.xamantha=p=>{hallway(p,{left:'#486a72',top:'#3a7a94',low:'#38525a',w:36,h:44,cy:68});
 p.rc(114,46,36,44,'#0c1a22');p.arch(132,90,24,38,'#16303a',{rim:'#5a848c'});p.rc(131,56,1,34,'#7ae0e8');p.glow(132,72,34,'#60d8e0',.35);
 for(const s of [-1,1])for(const [d,W,H] of [[118,34,92],[74,19,62],[46,11,42]]){const x=132+s*d-W/2,b=76+H*.42;p.rc(x-2,b-H-2,W+4,H+2,'#7a9ca0');p.rc(x,b-H,W,H,'#2c2a30');for(let k=0;k<W;k+=Math.max(3,W/5|0))p.rc(x+k,b-H,1,H,'#18181e');p.rc(x,b-H*.8,W,Math.max(1,H/26),'#8a8c90');p.rc(x,b-H*.25,W,Math.max(1,H/26),'#8a8c90');p.rc(s<0?x+W-4:x+2,b-H*.5,2,2,'#d8b860');p.dz(x-1,b-4,W+2,4,'#e4f4f8',.7);}
 for(let i=0;i<26;i++){const x=p.ri(0,264),f=Math.abs(x-132)/132,L=4+f*p.ri(8,26),y=Math.max(0,40*(1-f)-6);for(let k=0;k<L;k++)p.rc(x,y+k,k<L*.4?3:1,1,k>L-3?'#e8fcff':'#7ac4d8');}
 p.floor('tile','#34545c');for(let i=0;i<8;i++)p.dz(p.ri(0,230),p.ri(113,136),38,2,'#dcf4f8',.5);p.vig(.55);p.an.mote='star';p.an.fog=.14;};
// Tingen: timber props, barrels, one lantern
AREA.xtingen=p=>{hallway(p,{left:'#5c4632',top:'#3e2e22',low:'#4a3828',w:30,h:36,cy:70,bh:9});p.rc(117,52,30,36,'#0a0706');
 for(const [q,t] of [[34,3],[62,5],[108,8]]){const top=70-q*.6;p.rc(132-q,top,t,112-top,'#7a5836');p.rc(132-q,top,1,112-top,'#a07a4c');p.rc(132+q-t,top,t,112-top,'#5a3e24');p.rc(132-q-3,top-t,q*2+6,t,'#8a643e');p.rc(132-q-3,top-t,q*2+6,1,'#b08a58');}
 p.chain(168,8,34);p.rc(164,34,9,11,'#2a2018');p.rc(166,36,5,7,'#ffd070');p.glow(168,40,58,'#ff9a40',.5);p.an.la.push([168.5,40,'#ffb050',1.7]);
 p.floor('earth','#4a3826');for(const [x,y] of [[22,114],[32,116],[27,105],[44,118]])p.barrel(x,y);p.crate(196,116,17);p.crate(215,118,21);p.crate(204,99,13);p.rc(74,120,9,3,'#3a5a3a');p.rc(83,121,4,1,'#4a7a4a');for(let k=0;k<44;k++)p.rc(92+k*1.8,128-Math.sin(k*.2)*3,2,1,'#8a7048');p.vig(.6);p.an.mote='dust';};
// Pritz: looking out to sea from inside the cave, scratches above the waterline
AREA.xpritz=p=>{p.grad(0,70,['#5a7c90','#9ab4b8','#e0d8b8']);p.water(64,112,['#8ab0b0','#3e7078','#1e4650']);p.disc(150,46,7,'#fff4d0');p.glow(150,46,40,'#ffe8b0',.35);
 for(let y=0;y<112;y++)for(let x=0;x<264;x++){const dx=(x-140)/(74+Math.sin(y*.17)*5+Math.sin(y*.43)*3),dy=(y-84)/(66+Math.sin(x*.12)*6+Math.sin(x*.31)*3),d=y<84?Math.hypot(dx,dy):Math.abs(dx);if(d>1){const e=d<1.05;p.px(x,y,e?'#8aa09c':((y+(Math.sin(x*.07)*7|0))%11<2)?'#1c2a2e':(x*3+y*7)%19<3?'#3e5254':'#2c3c40');}}
 for(let y=88;y<112;y++)for(let x=0;x<264;x++)if(Math.abs(x-140)>76&&(x*5+y*3)%7<3)p.px(x,y,'#3e5c44');for(const x0 of [18,30,42,226,238])for(let k=0;k<4;k++)p.line(x0+k*3,58+k,x0+k*3-5,80+k*2,'#a8b8b0');
 p.floor('rock','#33464a');for(let i=0;i<8;i++)p.pool(p.ri(10,254),p.ri(114,134),p.ri(24,54),4,'#5a969a');for(let i=0;i<10;i++)p.disc(p.ri(0,264),p.ri(114,137),1,p.pk(['#e0906c','#e8dcc4']));p.vig(.45);p.an.mote='drip';};
// Hornacis: a noble house of the Evernight Nation, lamps still lit
AREA.xhornacis=p=>{p.rc(0,0,264,112,'#2a2444');for(let x=0;x<264;x+=12)for(let y=(x/12%2)*6;y<76;y+=12){p.px(x+6,y+3,'#4a4070');p.rc(x+5,y+4,3,1,'#4a4070');p.px(x+6,y+5,'#4a4070');}
 p.rc(0,78,264,34,'#1c1628');p.rc(0,77,264,2,'#6a5478');for(let x=6;x<264;x+=26)p.rc(x,84,18,22,'#2a2036');
 for(const x of [44,132,220]){p.arch(x,96,40,84,'#0a0e24',{rim:'#7a6490',goth:1});for(let i=0;i<18;i++)p.px(x+p.ri(-15,15),p.ri(30,90),'#c8c8e8');p.rc(x-1,14,2,82,'#4a3a5c');p.rc(x-19,54,38,1,'#4a3a5c');p.drape(x-28,8,9,92,'#5a2a50');p.drape(x+20,8,9,92,'#5a2a50');}
 p.cres(138,38,8,'#e8586a');for(const x of [88,176]){p.rc(x-10,28,20,28,'#a08048');p.rc(x-8,30,16,24,'#14101c');p.disc(x,39,4,'#b8a89c');p.rc(x-5,44,10,10,'#3a2a44');p.rc(x-2,38,4,1,'#14101c');p.candle(x-14,74,6);p.candle(x+13,74,6);}
 p.floor('plank','#3a2836');for(let j=0;j<20;j++){p.rc(76-j*2,116+j,112+j*4,1,'#5a2440');p.rc(80-j*2,116+j,2,1,'#c09a58');p.rc(182+j*2,116+j,2,1,'#c09a58');}p.vig(.5);p.an.mote='dust';};
// Bayam: jungle steps going down to an altar someone keeps clean
AREA.xbayam=p=>{p.grad(0,112,['#0c1a14','#1c3424','#3a5a38']);p.bricks(30,14,204,98,'#5a6048',{w:16,h:9});p.rc(24,8,216,9,'#747a5a');p.rc(24,8,216,2,'#98a074');p.arch(132,112,92,92,'#10160e',{rim:'#8a9068'});
 p.disc(132,46,15,'#6a7050');p.disc(132,46,12,'#4a5038');for(const s of [-1,1]){p.rc(132+s*6-2,42,4,3,'#ffb840');for(let k=0;k<16;k++)p.rc(132+s*(14+k*.6),46-k*.9,2,1,'#6a7050');}p.rc(126,52,12,2,'#1a1c12');p.glow(132,44,26,'#ffb040',.25);
 for(let k=0;k<5;k++){p.rc(108-k*7,84+k*6,48+k*14,6,k%2?'#6a7052':'#7a8060');p.rc(108-k*7,84+k*6,48+k*14,1,'#a4aa80');}p.rc(116,70,32,14,'#8a8e70');p.rc(113,68,38,3,'#c0c49c');p.rc(128,63,8,5,'#d8b050');for(const x of [118,122,142,146])p.candle(x,68,4);
 for(const x of [52,204]){p.col_(x,112,14,86,'#666c50');p.torch(x+6,50);}for(let i=0;i<22;i++){let x=p.ri(0,264);const L=p.ri(12,62);for(let k=0;k<L;k++)p.rc(x+Math.sin(k*.15)*2,8+k,1,1,k%5?'#2c5030':'#5a8a44');}p.leafs(14,18,34,26,'#2e5a34',260);p.leafs(250,20,34,28,'#2e5a34',260);p.floor('tile','#4a523a');p.grass(116,50,'#4a7a3a',7);p.vig(.5);p.an.mote='firefly';};
// Backlund: Fourth Epoch stairs, going down further than they should
AREA.xbacklund=p=>{p.bricks(0,0,264,112,'#3c3438',{w:22,h:11});p.arch(132,112,132,106,'#120c10',{rim:'#7a6a60'});
 for(let k=0;k<30;k++){const f=k/29,y=12+f*54,W=Math.min(116-f*80,2*Math.sqrt(66*66-(72-y)**2)-6);p.rc(132-W/2,y,W,2,shade(k%4?'#4a3c3e':'#2c2224',-f*.7));}for(let k=0;k<10;k++){const f=k/9,W=122-f*84,y=112-Math.sqrt(f)*26;p.rc(132-W/2,y-5+f*2,W,5-f*2,shade('#6a5a58',-f*.6));p.rc(132-W/2,y-5+f*2,W,1,shade('#a08c80',-f*.6));}p.rc(113,66,38,18,'#050305');p.glow(132,76,36,'#d02838',.35);p.rc(127,75,2,1,'#ff5a50');p.rc(135,75,2,1,'#ff5a50');
 for(const x of [38,212]){p.col_(x,112,16,100,'#5a4e50');p.torch(x+7,56);}for(const x of [4,232]){p.drape(x,14,28,62,'#6a1c28');for(let k=-8;k<=8;k++){const n=8-Math.abs(k);p.rc(x+14-n,38+k,2,1,'#d0a850');p.rc(x+13+n,38+k,2,1,'#d0a850');}p.disc(x+14,38,2,'#d0a850');p.rc(x,12,28,3,'#a08040');}
 p.floor('tile','#4a3e40');for(let j=0;j<24;j++)p.rc(104-j*1.4,114+j,56+j*2.8,1,j%6?'#5a1a24':'#6e2430');p.vig(.55);p.an.mote='dust';p.an.fog=.12;p.an.fc='120,50,60';};
// Sea: the hulk alongside, seen from your own rail
AREA.xsea=p=>{p.grad(0,74,['#0c1420','#24343e','#54686a']);p.moon(48,26,9,'#d0dcc8');p.cloud(16,40,80,'#2c3c44');p.haze(40,84,'#7a9490',.3);p.water(74,112,['#48605e','#22383c','#14262c']);
 for(let j=0;j<44;j++){const f=j/44,x=96+f*f*22,W=190-f*30;p.rc(x,54+j,W,1,j%6===0?'#141210':j%6===1?'#3e362e':'#2a2420');}for(let i=0;i<8;i++){p.rc(122+i*18,64,9,7,'#060606');p.rc(121+i*18,63,11,1,'#4a4038');}for(let k=0;k<26;k++)p.rc(96-k,54-k*.42,3,3,'#2a2420');p.rc(100,49,170,3,'#3a322a');for(let x=104;x<264;x+=8)p.rc(x,44,1,6,'#3a322a');p.rc(100,43,164,1,'#3a322a');
 for(const [x,H,t] of [[140,48,0],[192,60,1],[240,40,0]]){p.rc(x,50-H,3,H,'#1c1814');for(const y of [12,26]){p.rc(x-17,54-H+y,36,2,'#1c1814');for(let i=0;i<32;i++){const L=8+Math.sin(i*1.3+x)*5+(i*7%5);if((i*5+x)%9>2)p.rc(x-15+i,56-H+y,1,L,'#5a625c');}}p.line(x,50-H,x-28,50,'#1c1814');p.line(x,50-H,x+28,50,'#1c1814');}
 for(let i=0;i<9;i++)p.rc(120+i*16,p.ri(80,94),1,p.ri(8,18),'#3e5c48');p.haze(84,106,'#9ab0a8',.4);
 p.floor('plank','#4a3c30');p.rc(0,103,264,4,'#6a5642');p.rc(0,103,264,1,'#947a5c');for(let x=6;x<264;x+=20)p.rc(x,107,4,9,'#4a3a2c');p.vig(.5);p.an.fog=.3;p.an.fc='150,176,168';};
const EXPIC=r=>AREA['x'+r]?'x'+r:'crypt';
