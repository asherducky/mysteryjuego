// ======================= the Berserk Sea, painted =======================
// tears in the sky: a ragged slit with the Spirit World behind it
const tear=(p,x,y,h,w,c=['#f4e4ff','#b078f0','#4c1c98'])=>{for(let j=0;j<h;j++){const q=j/h,o=Math.sin(q*3.14)*w*(.7+p.ri(0,6)/10),X_=x+Math.sin(q*7+x)*w*.5;p.rc(X_-o-1,y+j,o*2+3,1,c[2]);p.rc(X_-o,y+j,o*2+1,1,c[1]);if(o>1.6)p.rc(X_-o*.4,y+j,o*.8+1,1,c[0]);}p.glow(x,y+h/2,h*.9,c[1],.32);};
const swell=(p,y0,n,a,b)=>{for(let k=0;k<n;k++){const y=y0+k*7,A=3+k*1.8,o=p.ri(0,60);for(let x=0;x<264;x++){const h=Math.round((Math.sin((x+o)*.05/(1+k*.12))+Math.sin((x+o)*.021)*.7)*A);p.rc(x,y-h,1,14+k*3,shade(a,-.05*k));p.px(x,y-h,b);if((x*7+k*13)%11===0)p.px(x,y-h+2,b);}}};
const boltP=(p,x,y,y1,c='#d8f0ff')=>{let X_=x;while(y<y1){const n=X_+p.ri(-7,7),m=y+p.ri(4,9);p.line(X_,y,n,m,'#5088e0',3);p.line(X_,y,n,m,c,1);if(p.ri(0,4)===0)p.line(n,m,n+p.ri(-14,14),m+9,'#80b8f8',1);X_=n;y=m;}p.glow(X_,y1,20,'#90c8ff',.5);};
// lanterns on iron buoys mark the only way through
AREA.bsafe=p=>{p.grad(0,74,['#0c0a1c','#241f42','#4c4270','#8a7490']);for(let i=0;i<9;i++)p.cloud(i*32-14,p.ri(4,30),p.ri(46,80),i%2?'#1c1834':'#2c2648');tear(p,204,6,42,4);tear(p,60,14,20,2);
 swell(p,70,5,'#28344e','#7088a8');p.ship(150,82,.8,'#15121e');p.rock(20,98,34,34,'#1c1c2c');p.rock(232,100,40,40,'#1a1a2a');
 for(const [x,y,k] of [[92,80,.7],[182,92,1],[52,104,1.2]]){p.rc(x-5*k,y,10*k,5*k,'#6a3428');p.rc(x-1,y-16*k,2,16*k,'#2a2228');p.rc(x-2*k,y-19*k,4*k,5*k,'#ffd880');p.glow(x,y-17*k,20*k,'#ffc060',.55);p.an.la.push([x,y-17*k,'#ffd890',.9]);}
 p.floor('plank','#3a2e2a');p.rc(0,109,264,3,'#5a463a');for(let x=8;x<264;x+=44){p.rc(x,96,4,16,'#241c1c');p.line(x+2,98,x+46,98+(x%3),'#6a5a48',1);}p.barrel(18,115);p.crate(228,112,14);p.vig(.5);p.an.fog=.16;p.an.bolt=1;};
AREA.goatwood=p=>{p.grad(0,112,['#0a0a12','#1a1c2a','#343648','#5a5864']);p.disc(196,30,17,'#1a1624');p.disc(196,30,15,'#c8b8a8');p.disc(189,26,15,'#1a1c28');p.glow(196,30,40,'#a89890',.25);p.ridge(96,16,'#20202c',{f:.03});
 for(let i=0;i<9;i++)p.dead(i*32+p.ri(-8,8),112,p.ri(44,66),'#22222e');p.haze(56,112,'#4c5a78',.4);
 // a rock at the back that is not quite a rock
 for(const m of [-1,1])for(let i=0;i<30;i++){const a=-1.57+m*(.3+i*.1),r=22-i*.4;p.disc(118+m*9+Math.cos(a)*r,66+Math.sin(a)*r,3-i*.08,'#0c0a14');}p.rock(96,112,44,40,'#0e0c16');
 for(const [x,H] of [[14,104],[64,92],[222,100],[254,86]])p.dead(x,112,H,'#0c0a12');
 p.floor('dirt','#1c1a20');for(const [x,w] of [[36,18],[150,26],[204,14],[96,12]])for(let i=0;i<w;i++){const h=p.ri(3,12);p.rc(x+i,116-h,1,h,i%3?'#2060c8':'#58b8ff');p.px(x+i,116-h,'#c0f0ff');}for(const x of [44,163,210]){p.glow(x,110,26,'#3080ff',.45);p.an.la.push([x,110,'#60b0ff',1]);}
 for(let i=0;i<7;i++)p.rock(p.ri(0,250),p.ri(118,138),p.ri(6,14),5,'#2c2a32');p.vig(.55);p.an.mote='ember';p.an.fog=.26;p.an.fc='70,90,140';};
AREA.bdemon=p=>{p.bricks(0,0,264,112,'#1c1620',{});for(const x of [34,132,230]){p.arch(x,112,x===132?62:44,x===132?100:80,'#0a0610',{rim:'#4a3440',goth:1});}
 p.disc(132,46,20,'#5a1020');p.disc(132,46,18,'#12060e');for(let i=0;i<8;i++){const a=i*.785;p.line(132,46,132+Math.cos(a)*18,46+Math.sin(a)*18,'#6a2030',1);}for(const m of [-1,1])for(let i=0;i<26;i++){const a=-1.57+m*(.3+i*.11),r=11-i*.22;p.disc(132+m*4+Math.cos(a)*r,46+Math.sin(a)*r,1.8-i*.05,'#ff5040');}p.glow(132,46,44,'#e02838',.42);p.an.la.push([132,46,'#ff4050',1.5]);
 p.rc(108,92,48,20,'#30242c');p.rc(104,89,56,4,'#54404a');for(const x of [110,120,144,154])p.candle(x,89);for(const x of [66,198]){p.col_(x-5,112,11,108,'#3a2c36');p.torch(x,54,'#50b0ff');}
 p.floor('tile','#241a22');p.dz(112,113,40,26,'#7a1830',.8);for(const [y,w] of [[122,60],[132,80]])for(const s of [-1,1])p.rc(132+s*(34+w/2)-w/2,y,w,4,'#140e14');p.vig(.6);p.an.mote='ember';p.an.fog=.2;p.an.fc='120,30,50';};
AREA.bthunder=p=>{p.grad(0,74,['#060814','#141c38','#2c3c64','#54688c']);for(let i=0;i<11;i++)p.cloud(i*26-14,p.ri(0,24),p.ri(50,84),i%2?'#0e1226':'#1c2444');
 for(const [x,y] of [[24,64],[70,72],[118,60],[168,74],[214,62],[246,78]])boltP(p,x+p.ri(-6,6),18,y);swell(p,72,5,'#1c3050','#88b8e0');for(const [x,y] of [[70,80],[168,84],[246,88]]){p.rc(x-14,y,28,1,'#d8f4ff');p.rc(x-7,y+2,14,1,'#a0d0ff');}
 for(let i=0;i<20;i++){const q=i/19;p.disc(128+q*44,96-Math.sin(q*3.14)*17,2.5+Math.sin(q*3.14)*3,'#0c1424');}
 p.floor('rock','#20263a');for(let i=0;i<9;i++)p.rock(p.ri(-6,250),p.ri(114,136),p.ri(12,26),8,'#2c3450');p.vig(.5);p.an.bolt=2;p.an.mote='star';p.an.fog=.12;};
AREA.bsunk=p=>{p.grad(0,112,['#02060e','#06141e','#0c2832','#123c44']);for(let i=0;i<6;i++)for(let k=0;k<96;k++)p.dz(30+i*40+k*.25,k,12,1,'#3c98a0',.1);
 for(let k=0;k<7;k++){const w=70+k*18,y=70+k*6;p.rc(132-w/2,y,w,6,shade('#182830',k*.05));p.rc(132-w/2,y,w,1,'#406068');}
 p.arch(132,71,50,60,'#04080c',{rim:'#4a6a70',goth:1});p.disc(132,30,8,'#a8b0a0');p.rc(127,34,10,6,'#a8b0a0');p.rc(128,29,3,3,'#04080c');p.rc(133,29,3,3,'#04080c');for(const x of [128,131,134])p.rc(x,37,1,3,'#04080c');p.rc(131,14,2,56,'#1c4a44');p.glow(132,56,38,'#50ffc0',.35);p.an.la.push([132,54,'#70ffd0',1.4]);p.disc(132,56,3,'#101418');p.rc(131,56,2,6,'#90ffe0');
 for(const [x,H] of [[24,96],[66,70],[198,74],[240,98]])p.col_(x-6,112,13,H,'#24404a',{broke:1});for(const x of [44,220]){p.chain(x,0,64,'#3a5a60');p.disc(x,68,5,'#54707a');p.rc(x-2,68,1,2,'#02060e');p.rc(x+1,68,1,2,'#02060e');}
 p.floor('tile','#142a32');for(let i=0;i<10;i++){const x=p.ri(0,250),y=p.ri(116,136);p.disc(x,y,3,'#8a9890');p.rc(x-1,y,1,1,'#04080c');p.rc(x+1,y,1,1,'#04080c');p.rc(x+5,y+1,8,1,'#8a9890');}for(const x of [8,92,176,256])for(let k=0;k<26;k++)p.rc(x+Math.sin(k*.35+x)*3,112-k,2,1,k%2?'#1c5a4c':'#2c7a60');p.vig(.55);p.an.mote='star';p.an.fog=.24;p.an.fc='40,130,130';};
