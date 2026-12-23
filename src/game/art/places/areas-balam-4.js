// ======================= East Balam, the last part, painted =======================
AREA.canopy=p=>{p.grad(0,114,['#101c30','#28405c','#5c7c94','#a8c4cc']);p.disc(186,30,17,'#e8f4ff');p.glow(186,30,70,'#c0dcff',.5);p.haze(50,110,'#a0c0d0',.35);
 // far trunks, then near ones, then leaves with their backs turned
 for(let i=0;i<14;i++){const x=6+i*19,w=5+(i*7)%5;p.rc(x,20,w,96,'#3c5468');p.rc(x,20,1,96,'#6c8ca0');}const leaf=(x,y,n,c)=>{for(let i=0;i<n;i++){const a=x+p.ri(-26,26),b=y+p.ri(-9,9);p.rc(a,b,p.ri(3,7),2,i%3===0?'#f0f8ff':i%2?c:shade(c,-.25));}};
 for(const [x,w] of [[18,17],[96,12],[226,20]]){p.rc(x,0,w,122,'#1c2430');p.rc(x,0,3,122,'#48586c');for(let j=0;j<11;j++)p.rc(x+4+(j*5)%(w-6),6+j*11,2,6,'#2c3848');for(const m of [-1,1])for(let q=0;q<4;q++)p.line(x+w/2,112,x+w/2+m*(12+q*7),122+q*2,'#1c2430',3);}
 for(let i=0;i<15;i++)leaf(8+i*18,10+(i*13)%22,16,'#90a8c0');for(let i=0;i<9;i++)leaf(20+i*30,40+(i*17)%18,7,'#7890a8');for(let i=0;i<7;i++){const x=40+i*32;for(let j=0;j<26+(i*11)%22;j++)p.rc(x+Math.round(Math.sin(j*.2+i)*2),28+j,1,1,'#a8c0b8');}
 p.floor('grass','#2c4448');for(let i=0;i<70;i++)p.rc(p.ri(0,262),p.ri(114,139),p.ri(2,5),1,i%4?'#6c8c94':'#e0f0f8');for(const [x,y] of [[70,124],[142,130],[196,122]]){p.rc(x,y,7,3,'#141c24');p.rc(x+1,y,5,1,'#4c6470');}
 // hoofprints that have filled with light
 for(const [x,y] of [[118,120],[130,126],[146,120],[160,127]]){p.disc(x,y,3,'#d0ecff');p.glow(x,y,10,'#b0d8ff',.45);}p.vig(.5);p.an.mote='star';p.an.fog=.24;p.an.fc='170,200,220';};
AREA.idolvalley=p=>{p.grad(0,112,['#241c30','#584050','#a87058','#e8b078']);p.glow(132,96,110,'#ffc888',.4);for(let k=0;k<3;k++)for(let x=0;x<264;x++){const h=[56,42,28][k]+Math.sin(x*.021+k*2)*14+Math.abs(x-132)*[.12,.16,.22][k];p.rc(x,112-h,1,h,['#8c6058','#6c4850','#4c3444'][k]);}
 // the audience: stone heads in rows, every one of them facing the chair
 const head=(x,y,s,c,m)=>{const D=shade(c,-.35),L=shade(c,.25);p.rc(x-s*.8,y-s*2,s*1.6,s*2,c);p.rc(x-s*.8,y-s*2,s*.35,s*2,m>0?D:L);p.rc(x+s*.45,y-s*2,s*.35,s*2,m>0?L:D);p.rc(x-s,y-s*2.3,s*2,s*.5,D);p.rc(x-s,y-s*2.3,s*2,1,L);for(const q of [-.45,.2])p.rc(x+q*s,y-s*1.35,s*.32,s*.26,'#180c14');p.rc(x-s*.12+m*s*.1,y-s*1.25,s*.26,s*.6,L);p.rc(x-s*.35,y-s*.45,s*.75,s*.14,'#180c14');};
 for(const [y,s,n,c] of [[78,6,13,'#7c5c58'],[92,9,9,'#8c6c60'],[110,14,6,'#9c7c68']])for(let i=0;i<n;i++){const x=(i+.5)*264/n+(y%2)*3;if(Math.abs(x-132)>26+s)head(x,y,s,c,x<132?1:-1);}
 p.floor('stone','#5c4444');for(let i=0;i<26;i++)p.rc(p.ri(0,250),p.ri(114,138),p.ri(5,18),1,i%2?'#402c34':'#8c6858');head(22,142,25,'#a88870',1);head(244,142,25,'#a08068',-1);
 // the chair. It has been dusted
 p.rc(120,72,24,30,'#38242c');p.rc(122,74,20,26,'#a83040');p.rc(118,68,28,5,'#d8b058');p.rc(118,68,28,1,'#fff0b0');p.disc(132,66,4,'#d8b058');p.rc(116,98,32,8,'#38242c');p.rc(118,97,28,4,'#c84858');p.rc(117,106,4,12,'#d8b058');p.rc(143,106,4,12,'#d8b058');p.glow(132,88,44,'#ffd890',.35);p.vig(.5);p.an.mote='star';p.an.fog=.16;p.an.fc='230,180,140';};
AREA.sulfurstair=p=>{p.grad(0,140,['#080610','#140c20','#201430','#101030']);
 // brick arches, one inside another, and a stair that only goes one way
 for(let k=0;k<6;k++){const w=126-k*19,h=128-k*15,y=8+k*6,c=['#38283c','#302438','#282034','#201c34','#1c1c3c','#1c2450'][k];for(let j=0;j<h;j++){const t_=j<w*.55?Math.sqrt(Math.max(0,1-(1-j/(w*.55))**2)):1,r=w*t_;p.rc(132-r,y+j,r*2,1,c);if(j%7===0)p.rc(132-r,y+j,r*2,1,shade(c,-.25));}for(let i=0;i<13;i++){const a=3.14+i*.262,X_=132+Math.cos(a)*w,Y=y+w*.55+Math.sin(a)*w*.55;p.rc(X_-3,Y-2,6,4,shade(c,.18));}}
 for(let i=0;i<13;i++){const w=30+i*13,y=72+i*5.4;p.rc(132-w/2,y,w,6,shade('#4c4058',-.32+i*.035));p.rc(132-w/2,y,w,1,'#8c7ca0');p.rc(132-w*.12,y,w*.24,1,'#c0b0d0');}p.glow(132,66,52,'#4080ff',.7);p.glow(132,66,24,'#a0d8ff',.6);
 for(const [x,y,s] of [[70,104,1.2],[194,104,1.2],[34,122,1.7],[230,122,1.7],[98,86,.8],[166,86,.8]]){p.rc(x-3*s,y-6*s,6*s,8*s,'#28202c');p.rc(x-5*s,y-7*s,10*s,2*s,'#58485c');for(let i=0;i<9;i++){const h=(14-Math.abs(i-4)*3)*s;p.rc(x+(i-4)*s,y-7*s-h,s,h,i%3?'#3068e0':'#80c0ff');}p.rc(x-s,y-14*s,2*s,7*s,'#e0f8ff');p.glow(x,y-12*s,26*s,'#5090ff',.5);p.an.la.push([x,y-12*s,'#60a0ff',1]);}
 for(let i=0;i<22;i++)p.rc(p.ri(4,258),p.ri(110,138),p.ri(2,5),2,i%2?'#e0d050':'#a89830');p.vig(.55);p.an.mote='ember';p.an.fog=.2;p.an.fc='90,120,200';};
