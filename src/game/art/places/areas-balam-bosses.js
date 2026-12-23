// ======================= the two arenas of East Balam =======================
AREA.btomb=p=>{p.grad(0,112,['#0c0806','#20160c','#38260f','#503618']);p.bricks(0,0,264,112,'#38281a',{});
 // painted walls: a procession that walks toward the chair, and nobody walks back
 for(const y of [26,58]){p.rc(0,y,264,24,'#6a4c28');p.rc(0,y,264,1,'#c89a48');p.rc(0,y+23,264,1,'#c89a48');for(let i=0;i<22;i++){const x=6+i*12,c=['#8c2c24','#24407c','#c89a48','#2c6048'][(i+y)%4];p.disc(x,y+6,1.6,'#3a2010');p.rc(x-1.5,y+8,4,7,c);p.line(x,y+15,x-2,y+20,'#3a2010');p.line(x+1,y+15,x+3,y+20,'#3a2010');p.line(x+2,y+9,x+5,y+(i%3?11:6),'#3a2010');if(i%4===1)p.line(x+5,y+4,x+5,y+19,'#c89a48');}}
 for(const x of [22,84,180,242]){p.rc(x-8,0,17,112,'#5a4024');p.rc(x-8,0,3,112,'#8c6a3c');p.rc(x+6,0,3,112,'#2c1c0e');for(let y=6;y<110;y+=14){p.rc(x-8,y,17,3,y%28?'#24407c':'#8c2c24');}p.rc(x-11,0,23,7,'#a07c40');p.rc(x-11,107,23,5,'#a07c40');}
 // the chair, the open coffin behind it, and the red threads going up
 p.arch(132,112,50,86,'#080506',{rim:'#c89a48'});p.rc(118,44,28,60,'#8c5a14');p.rc(121,47,22,54,'#100a08');p.rc(118,44,28,2,'#f4cc5c');p.rc(118,44,2,60,'#cc9430');for(let i=0;i<6;i++)p.rc(118,52+i*9,28,2,i%2?'#24407c':'#8c2c24');for(let i=0;i<9;i++)for(let y=0;y<44+i%3*10;y+=2)p.px(112+i*5,y,'#a02030');
 for(const x of [54,210]){p.torch(x,60,'#ffb040');p.glow(x,60,34,'#ff9030',.4);}p.floor('tile','#4a3620');for(const [x,y] of [[30,122],[70,132],[196,126],[238,134]]){p.disc(x,y,3,'#d8a840');p.px(x-1,y-1,'#fff0a0');p.rc(x-6,y+2,12,2,'#c89a48');}p.dz(108,112,50,26,'#8c2430',.75);p.vig(.55);p.an.mote='ember';p.an.fog=.12;p.an.fc='180,130,60';};
AREA.btemple=p=>{p.grad(0,112,['#04100e','#0a2420','#164038','#2c6454']);for(let i=0;i<40;i++)p.px(p.ri(0,262),p.ri(0,50),i%4?'#5ca890':'#e0fff0');
 p.disc(132,46,30,'#0c2a24');p.disc(132,46,27,'#1c5044');p.disc(132,46,20,'#0c2a24');for(let i=0;i<16;i++){const a=i*.3927;p.line(132+Math.cos(a)*30,46+Math.sin(a)*30,132+Math.cos(a)*(i%2?38:46),46+Math.sin(a)*(i%2?38:46),i%2?'#2c6454':'#c8a040',2);}p.disc(132,46,7,'#38c898');p.glow(132,46,56,'#38c898',.4);p.an.la.push([132,46,'#60ffc8',1.3]);
 for(let k=0;k<4;k++)p.rc(40+k*14,108-k*7,184-k*28,8,['#24443c','#2c5448','#346454','#407460'][k]),p.rc(40+k*14,108-k*7,184-k*28,1,'#78b098');
 // two carved serpents keep the sides
 for(const [x,m] of [[26,1],[238,-1]]){p.rc(x-13,0,26,112,'#1c3a34');p.rc(x-13,0,3,112,'#48806c');for(let y=8;y<104;y+=3){const o=Math.sin(y*.13)*7;p.rc(x+o-4,y,8,3,y%6?'#3c7864':'#5ca488');}p.disc(x+m*3,10,7,'#5ca488');p.rc(x+m*6-3,10,10,5,'#5ca488');p.px(x+m*5,8,'#ffd850');for(let i=0;i<6;i++)p.line(x-m*3,8,x-m*(9+i%2*3),2+i*4,['#c03c34','#c8a040','#289460'][i%3],1);}
 for(let i=0;i<26;i++){const x=p.ri(0,262),L=p.ri(6,30);for(let k=0;k<L;k++)p.px(x+Math.sin(k*.3+i),k,k%4?'#2c5c34':'#68a048');}
 p.floor('stone','#24443c');p.haze(96,128,'#58c0a0',.3);for(let i=0;i<28;i++){const x=p.ri(2,258),y=p.ri(114,137);p.line(x,y,x+p.ri(3,7),y-2,['#f4ecd8','#d8d0b8','#289460','#c03c34'][i%4],1);}for(let i=0;i<12;i++){const x=70+i*11,y=114+(i%2)*3;p.rc(x,y-3,2,4,'#f0e8d0');p.px(x,y-4,'#a0ffd8');}
 p.vig(.5);p.an.mote='star';p.an.fog=.24;p.an.fc='70,190,150';};
