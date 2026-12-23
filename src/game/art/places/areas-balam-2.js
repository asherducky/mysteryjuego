// ======================= East Balam, the second part, painted =======================
AREA.underriver=p=>{p.grad(0,112,['#040808','#0a1614','#143028','#1c4438']);for(let k=0;k<3;k++){const x=k*96-14,w=88;for(let i=0;i<w;i++){const q=i/w*2-1,h=Math.sqrt(1-q*q)*62;p.rc(x+i,0,1,96-h,'#121c1a');if(i%9===0)p.rc(x+i,96-h-6,1,6,'#2c4038');}for(let j=0;j<112;j+=9)p.rc(x-6,j,12,8,j%18?'#1c2a26':'#22342e');p.rc(x-6,0,2,112,'#3c5448');}
 p.glow(130,72,60,'#40d0a0',.35);p.haze(56,112,'#2c6c58',.4);for(const x of [34,130,226]){for(let j=0;j<22;j+=3)p.rc(x,j,1,2,'#5a5040');p.rc(x-3,22,7,8,'#3a3020');p.rc(x-1,24,3,5,'#ffd080');p.glow(x,27,20,'#ffb050',.5);p.an.la.push([x,27,'#ffc070',1]);}
 p.floor('water','#0c2420');for(let i=0;i<44;i++){const x=p.ri(0,250),y=p.ri(100,138);p.rc(x,y,p.ri(6,20),1,i%4?'#1c5040':'#58c0a0');}
 // coffins that came loose
 for(const [x,y,s] of [[26,108,1],[92,103,.8],[176,112,1.1],[232,104,.8]]){p.rc(x,y,34*s,7*s,'#4a2e1c');p.rc(x,y,34*s,1,'#8a6038');p.rc(x+15*s,y+2,2,4*s,'#d8b050');p.rc(x-2,y+7*s,38*s,1,'#58c0a0');}for(let i=0;i<9;i++){const x=p.ri(4,256),y=p.ri(114,136);p.rc(x-1,y,3,2,'#d03040');p.rc(x,y-1,1,1,'#ff9080');}
 p.vig(.55);p.an.mote='star';p.an.fog=.26;p.an.fc='60,140,110';};
AREA.starlake=p=>{p.grad(0,74,['#060818','#101a40','#28407c','#6a78b0']);for(let i=0;i<90;i++)p.rc(p.ri(0,262),p.ri(0,66),1,1,i%5?'#a0b0e8':'#ffffff');p.ridge(66,18,'#141c38',{f:.022});for(let i=0;i<7;i++)p.dead(12+i*40+p.ri(-6,6),78,p.ri(14,24),'#0c1228');
 // the lake: older stars, much closer
 for(let y=74;y<140;y++)p.rc(0,y,264,1,y%3?'#0c1238':'#101a4c');for(let i=0;i<120;i++){const x=p.ri(0,262),y=p.ri(78,138),b=i%6===0;p.rc(x,y,b?2:1,b?2:1,['#ffffff','#ffe8b0','#a0d8ff','#c0a8ff'][i%4]);if(b){p.rc(x-2,y,6,1,'#8090e0');p.rc(x,y-2,1,6,'#8090e0');}}
 for(const L of [[[30,96],[56,88],[80,100],[104,92]],[[150,90],[178,98],[204,88],[196,112],[178,98]],[[60,122],[92,116],[120,128]]])for(let i=1;i<L.length;i++)p.line(L[i-1][0],L[i-1][1],L[i][0],L[i][1],'#5868b8',1);p.glow(132,104,70,'#6080ff',.4);p.an.la.push([132,100,'#90a8ff',1]);
 for(const [x,h] of [[14,58],[246,66]]){p.rc(x-4,112-h,9,h,'#2a3454');p.rc(x-4,112-h,2,h,'#5a6aa0');p.rc(x-8,110-h,17,5,'#3c4a74');p.rc(x-6,112,13,4,'#1c2444');}for(let i=0;i<34;i++){const x=i<17?p.ri(0,44):p.ri(214,262),h=p.ri(5,14);p.rc(x,140-h,1,h,i%2?'#182444':'#2c4470');}
 p.vig(.5);p.an.mote='star';p.an.fog=.14;p.an.fc='90,110,220';};
AREA.swallowed=p=>{p.grad(0,112,['#5a6a4a','#8a9458','#c8b868','#ecd890']);p.disc(70,34,13,'#fff4c0');p.glow(70,34,50,'#ffe890',.5);
 // the old capital, stepped and roofless
 for(const [x,w,n,c] of [[-10,110,6,'#7c8058'],[150,130,7,'#74785a'],[84,84,4,'#8c8c60']]){for(let k=0;k<n;k++){const y=100-k*9,q=w-k*(w/n)*.86;p.rc(x+(w-q)/2,y,q,10,shade(c,-.05*k));p.rc(x+(w-q)/2,y,q,1,shade(c,.25));for(let i=0;i<q/12;i++)p.rc(x+(w-q)/2+4+i*12,y+4,4,3,shade(c,-.35));}const t=100-n*9;p.rc(x+w/2-8,t-4,16,14,shade(c,-.2));p.rc(x+w/2-3,t,6,10,'#1c2014');}
 p.haze(50,112,'#b8b070',.35);for(const [x,w] of [[0,16],[244,20]]){p.rc(x,0,w,114,'#28301c');p.rc(x+2,0,2,114,'#4c5a30');}for(let i=0;i<30;i++){const x=p.ri(0,262),L=p.ri(8,40),y=i<18?0:p.ri(48,70);for(let k=0;k<L;k++)p.rc(x+Math.sin(k*.25+i)*1.6,y+k,1,1,k%5?'#3c5a28':'#7c9c40');}
 p.floor('stone','#5c5a40');for(let i=0;i<26;i++){const x=p.ri(0,260),y=p.ri(114,138);p.rc(x,y,p.ri(5,12),1,'#3c3c28');for(let a=-1;a<2;a++)p.line(x,y,x+a*3,y-5+Math.abs(a),'#6c8c38',1);}
 // furniture, kept
 p.rc(116,96,3,20,'#5a3420');p.rc(138,96,3,20,'#5a3420');p.rc(114,94,30,4,'#7c4a2c');p.rc(126,86,5,8,'#d8b050');p.rc(124,84,9,3,'#ffe8a0');p.an.la.push([128,84,'#ffd070',1]);p.glow(128,84,22,'#ffd070',.45);p.vig(.42);p.an.mote='star';p.an.fog=.16;p.an.fc='200,190,110';};
