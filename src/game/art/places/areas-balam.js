// ======================= East Balam, painted =======================
const palmB=(p,x,y,h,c,l)=>{for(let j=0;j<h;j++)p.rc(x+Math.sin(j/h*1.4)*h*.12-1,y-j,3,1,j%5?c:shade(c,.2));const X_=x+Math.sin(1.4)*h*.12,Y=y-h;for(let i=0;i<9;i++){const a=-3.2+i*.42;for(let q=0;q<1;q+=.05){const r=q*h*.42;p.rc(X_+Math.cos(a)*r,Y+Math.sin(a)*r*.6+q*q*h*.2,2,3-q*2,i%2?l:shade(l,-.25));}}};
AREA.coffinroad=p=>{p.grad(0,112,['#2a3a34','#4c6250','#8a9470','#c8b884']);p.disc(190,36,15,'#e8d8a0');p.glow(190,36,46,'#ffe8a0',.4);p.ridge(84,18,'#4c6254',{f:.03});p.haze(60,112,'#a8b088',.4);
 for(let i=0;i<8;i++)palmB(p,i*36+p.ri(-6,8),112,p.ri(52,78),'#2c3a2c','#30503a');
 // graves on both sides, all the way down, and lanterns for the bearers
 for(const [y,k] of [[98,.6],[106,.8],[116,1.1]])for(const m of [-1,1])for(let i=0;i<4;i++){const x=132+m*(26*k+i*26*k+18),h=13*k;p.rc(x-4*k,y-h,8*k,h,'#6c7468');p.rc(x-4*k,y-h,8*k,1,'#a0a890');p.rc(x-1,y-h+3,2,h*.4,'#3c443c');}
 palmB(p,10,114,104,'#182018','#1c3426');palmB(p,250,114,98,'#182018','#1c3426');p.floor('dirt','#5c4a34');p.dz(100,112,64,28,'#7c6644',.7);for(const x of [52,212]){p.rc(x,82,2,34,'#2a2018');p.rc(x-3,76,8,8,'#c04030');p.glow(x+1,80,20,'#ff7040',.5);p.an.la.push([x+1,80,'#ff9060',1]);}
 for(let i=0;i<16;i++){const x=p.ri(0,262),y=p.ri(116,136);p.rc(x,y-4,1,4,'#3c5c34');p.rc(x-1,y-6,3,2,'#d03040');}p.vig(.42);p.an.mote='star';p.an.fog=.18;p.an.fc='150,160,110';};
AREA.featherwood=p=>{p.grad(0,112,['#08140e','#12281c','#24482e','#487048']);for(let i=0;i<5;i++)for(let k=0;k<100;k++)p.dz(40+i*48+k*.3,k,10,1,'#d8e890',.13);p.haze(50,112,'#507850',.35);for(let i=0;i<9;i++){const x=i*31+p.ri(-6,6);p.rc(x,0,p.ri(5,9),112,'#14261a');}
 for(const [x,w] of [[4,22],[82,15],[176,16],[236,26]]){p.rc(x,0,w,112,'#0c1810');p.rc(x+2,0,2,112,'#1e3824');for(let k=0;k<4;k++)p.rc(x-k*3,104+k*3,w+k*6,3,'#0c1810');}
 // an old stair in the green, with the serpent's head at the foot of it
 for(let k=0;k<8;k++){p.rc(116-k*3,58+k*6,34+k*6,6,shade('#4c5848',-.03*k));p.rc(116-k*3,58+k*6,34+k*6,1,'#84947c');}p.rc(120,40,26,18,'#38443a');p.rc(127,45,12,13,'#060c08');p.glow(133,52,20,'#70ffb0',.35);p.an.la.push([133,52,'#80ffb8',1]);
 for(let i=0;i<14;i++){const x=p.ri(0,262),L=p.ri(14,58);for(let k=0;k<L;k++)p.rc(x+Math.sin(k*.2+i)*2,k,1,1,k%6?'#2c5034':'#5a8848');}p.floor('dirt','#1e2e1e');for(let i=0;i<24;i++){const x=p.ri(0,260),y=p.ri(112,138);for(let a=-2;a<3;a++)p.line(x,y,x+a*3,y-7+Math.abs(a)*2,a%2?'#3c6838':'#2a4c2c',1);}
 for(const [x,y,c] of [[60,124,'#58b888'],[150,130,'#c84038'],[206,121,'#ffd050']]){p.line(x,y,x+14,y-4,c,2);p.line(x,y+1,x+12,y-1,shade(c,-.3),1);}p.vig(.55);p.an.mote='star';p.an.fog=.24;p.an.fc='70,120,80';};
AREA.smokehills=p=>{p.grad(0,112,['#140c10','#38181a','#743022','#c8683a']);for(let i=0;i<9;i++)p.cloud(i*33-12,p.ri(0,24),p.ri(48,84),i%2?'#1c1216':'#2c1a1c');p.ridge(82,30,'#38201e',{f:.024,jag:1});
 // the hill that did it
 for(let j=0;j<62;j++){const w=16+j*1.25;p.rc(176-w,50+j,w*2,1,j%7?'#241618':'#301e1e');}for(const [x,d] of [[170,-1],[180,1],[176,0]]){let X_=x;for(let y=50;y<112;y+=2){X_+=d*.7+p.ri(-1,1);p.rc(X_-1,y,3,2,'#e04810');p.rc(X_,y,1,2,'#ffd060');}}p.glow(176,50,40,'#ff6020',.6);p.an.la.push([176,50,'#ff8040',1.6]);for(let i=0;i<6;i++)p.cloud(168+i*7,34-i*7,28+i*6,'#3a2a2c');p.haze(80,112,'#a04828',.3);
 for(const [x,h] of [[22,40],[58,30],[238,44]])p.dead(x,112,h,'#120a0c');p.floor('rock','#2a1c1e');for(let i=0;i<7;i++){let x=p.ri(0,250),y=p.ri(114,136);for(let k=0;k<9;k++){const n=x+p.ri(3,7),m=y+p.ri(-2,2);p.line(x,y,n,m,'#c83c10',2);p.line(x,y,n,m,'#ffb040',1);x=n;y=m;}}
 // what the garrison left
 for(const [x,m] of [[44,1],[96,-1]]){p.line(x,116,x+m*8,96,'#4a3428',2);p.line(x+m*8,96,x+m*9,90,'#a0a8b0',1);}p.rc(120,92,2,24,'#4a3428');p.poly?p.poly([[122,93],[140,96],[122,102]],'#8c2c28'):p.rc(122,93,14,8,'#8c2c28');p.vig(.5);p.an.mote='ember';p.an.fog=.24;p.an.fc='130,70,50';};
