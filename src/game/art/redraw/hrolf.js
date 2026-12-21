// Hrolf the Frost-Bound: a Feysac Dawn Paladin the cold got into. Plate, bear fur, ice through the right shoulder,
// and the last of the dawn still burning in the cracks of his breastplate and along the greatsword.
NEWART.hrolf={n:'Hrolf the Frost-Bound',note:'Own body instead of the shared townsperson. Plate, fur, ice, greatsword.',scene:'snow',draw(pose){
 const A=pose==='attack',p=shift(Painter(84,82),0,6),ox=A?22:20;
 const steel=['#1b2030','#343c50','#5a6478','#8a96a8','#c4ced8'],dark=['#12141f','#20253a','#343b52','#4e5870','#76839a'],fur=['#2a2026','#483a3c','#6e5c56','#988474','#c4b49c'],
  cloak=['#0f121e','#1a2034','#2a3350','#3c4a6c','#566890'],ice=['#2c5a80','#4c8cb4','#7cc0dc','#b4e6f4','#f0fcff'],gold=['#4a3018','#7a5424','#b08438','#dcb458','#fce8a0'],skin=['#4a4a60','#6e7088','#969cb0','#b8bcc8','#d8dce4'],beard=['#6a7488','#94a0b2','#bcc6d2','#dce4ec','#ffffff'],hide=['#1a1216','#2c1e20','#44302c','#5e463c','#7a604e'],blade=['#8a6a3a','#d8a848','#fce08c','#fff6cc','#ffffff'];
 const X=v=>v+ox,Q=L=>L.map(([x,y,...r])=>[x+ox,y,...r]);
 // cloak, torn at the hem
 p.poly(Q([[14,24],[34,21],[42,30],[45,46],[49,62],[45,60],[44,69],[40,63],[37,71],[33,65],[29,70],[25,64],[18,66],[13,50]]),cloak,{round:7});
 for(const [x,y,n] of [[37,36,24],[41,42,18],[33,40,22]])p.line(X(x),y,X(x+3),y+n,cloak[0],1);
 // legs: greaves planted wide
 p.limb(Q([[31,48,4.6],[34,58,4],[35,68,3.4]]),dark,{round:4});p.poly(Q([[31,68],[39,68],[40,74],[28,74],[28,71]]),dark,{round:3});
 p.limb(Q([[20,48,5],[17,58,4.4],[16,68,3.8]]),steel,{round:4});p.poly(Q([[12,68],[20,68],[21,74],[7,74],[8,71]]),steel,{round:3});
 p.ell(X(17),58,4,3.6,steel,{round:3});p.ell(X(34),58,3.6,3.2,dark,{round:3});p.px([[X(16),57],[X(17),57]],steel[4]);
 // tassets and belt
 p.poly(Q([[14,42],[24,43],[23,55],[18,58],[13,53]]),steel,{round:3});p.poly(Q([[27,43],[37,42],[38,52],[34,57],[28,54]]),dark,{round:3});p.poly(Q([[22,43],[29,43],[29,58],[26,64],[22,59]]),hide,{round:3});
 p.line(X(25),46,X(25),60,gold[2],1).line(X(23),50,X(28),50,gold[2],1);
 // cuirass
 p.poly(Q([[13,24],[36,23],[38,33],[35,43],[15,43],[12,33]]),steel,{round:7});p.poly(Q([[14,41],[36,41],[36,45],[14,45]]),hide,{round:2});p.poly(Q([[22,40],[28,40],[28,46],[22,46]]),gold,{round:2});
 p.line(X(24),25,X(24),39,steel[1],1).line(X(15),37,X(35),37,steel[1],1);
 // dawn in the cracks
 const crack=[[20,28],[21,29],[21,30],[22,31],[23,32],[22,33],[21,34],[20,35],[24,31],[25,30],[26,30],[27,29],[24,33],[25,34],[26,35],[18,36],[19,36]];
 p.px(crack.map(([x,y])=>[X(x+1),y]),'#e89838');p.px(crack.map(([x,y])=>[X(x),y]),'#ffe490');p.px([[X(22),32],[X(23),32],[X(22),31]],'#fffbe0');
 // far arm
 if(A)p.limb(Q([[36,27,4.4],[31,17,3.8],[26,9,3.2]]),dark,{round:4});else p.limb(Q([[37,28,4.6],[42,38,4],[39,46,3.4]]),dark,{round:4}),p.ell(X(38),48,3.4,3.2,hide,{round:3});
 // fur mantle
 p.poly(Q([[8,25],[12,19],[19,16],[31,16],[39,20],[43,27],[40,27],[39,31],[36,28],[34,32],[31,28],[28,31],[25,28],[22,31],[19,28],[16,32],[14,28],[11,31]]),fur,{round:5});
 p.hair([[13,22,4],[17,20,5],[22,22,4],[27,21,5],[32,20,5],[36,23,4],[39,25,3],[20,25,3],[30,25,3]],-.3,1,fur[1]);p.hair([[15,20,3],[20,19,3],[25,19,2],[34,19,3]],-.3,1,fur[4]);
 // head: helm, frozen beard, a broken sun crest
 // a half-sun crest behind the helm, one ray snapped off
 for(const P of [[[14,6],[8,0],[18,3]],[[18,4],[16,-7],[22,1]],[[22,3],[25,-9],[28,2]],[[27,4],[32,-1],[31,6]],[[29,7],[40,2],[32,12]]])p.poly(Q(P.map(([x,y])=>[x,y+2])),gold,{round:2});
 p.ell(X(22.5),14,7.4,7.6,skin,{round:5});
 p.poly(Q([[14,11],[15,7],[19,4],[26,4],[31,8],[32,21],[27,23],[26,13],[14,12.5]]),steel,{round:5});
 p.line(X(14),11,X(27),11,gold[3],1).line(X(14),12,X(27),12,gold[1],1).line(X(20),5,X(20),10,steel[4],1).line(X(27),14,X(28),21,steel[1],1);
 p.poly(Q([[15,18],[26,17],[28,21],[26,28],[23,26],[21,33],[18,28],[16,30],[14,24]]),beard,{round:4});p.line(X(19),22,X(19),27,beard[1],1).line(X(23),21,X(23),25,beard[1],1);
 p.px([[X(20),33],[X(20),34],[X(16),30],[X(25),28],[X(25),29]],ice[3]);
 p.poly(Q([[15,13],[26,13],[26,18],[14,18]]),skin[3],{seam:0});p.line(X(15),13,X(25),13,skin[1],1).line(X(15),17,X(25),17,skin[2],1);p.poly(Q([[17.5,14],[19.5,14],[19,19],[14,19]]),skin[4],{seam:0});
 p.px([[15,15],[16,15],[21,15],[22,15],[21,14],[22,14],[15,14],[16,14]].map(([x,y])=>[X(x),y]),'#000000');
 // greatsword and near arm
 const sword=(hx,hy,tx,ty)=>{const L=Math.hypot(tx-hx,ty-hy),ux=(tx-hx)/L,uy=(ty-hy)/L,nx=-uy,ny=ux,P=(d,s)=>[X(hx+ux*d+nx*s),hy+uy*d+ny*s];
  p.limb([[...P(-9,0),1.2],[...P(3,0),1.2]],hide,{round:2});p.ell(...P(-10,0),2.2,2.2,gold,{round:2});
  p.poly([P(6,-2.7),P(L-6,-2.4),P(L,0),P(L-6,2.4),P(6,2.7)],blade,{round:3,seam:'#7a4a1c'});
  const a=P(8,0),b=P(L-8,0);p.line(...a.map(Math.round),...b.map(Math.round),'#e8a83c',1);
  p.poly([P(3.4,-7),P(5.6,-7),P(6.4,0),P(5.6,7),P(3.4,7),P(2.6,0)],gold,{round:2});};
 if(A){sword(12,14,-18,38);p.limb(Q([[12,27,5],[9,20,4],[12,14,3.4]]),steel,{round:4});p.ell(X(12),14,3.4,3.2,hide,{round:3});p.ell(X(18),10,3,3,hide,{round:3});}
 else{sword(5,37,3,75);p.limb(Q([[12,27,5],[6,34,4.2],[7,39,3.6]]),steel,{round:4});p.ell(X(5),38,3.6,3.2,hide,{round:3});p.ell(X(5),33,3.2,3,hide,{round:3});}
 // near pauldron, then ice bursting out of the far shoulder
 p.poly(Q([[5,24],[9,19],[16,19],[19,24],[17,30],[11,31],[6,29]]),steel,{round:5});p.line(X(6),28,X(16),29,gold[3],1).line(X(9),23,X(16),23,steel[1],1);
 for(const P of [[[34,26],[41,28],[50,7]],[[37,27],[44,31],[56,17]],[[32,24],[37,24],[39,9]],[[38,31],[43,35],[54,31]],[[33,28],[43,29],[41,37],[36,35]]])p.poly(Q(P),ice,{round:3,seam:'#1c3c5c'});
 p.line(X(38),25,X(47),11,ice[4],1).line(X(35),22,X(38),12,ice[4],1).line(X(41),28,X(52),19,ice[4],1);
 // rime on the armour
 p.px([[13,33],[14,34],[34,35],[33,36],[35,34],[16,50],[17,51],[15,49],[32,38],[34,38]].map(([x,y])=>[X(x),y]),ice[3]);
 return p.done();}};
