// Birds (batch 3). Flyers carry a lift, in art pixels, so they hover over their shadow.
const BEAK=['#5a3c10','#8a6420','#c8963c','#e8c060','#f8e0a0'];
const talon=(p,x,y,s=1)=>{p.limb([[x,y,.9],[x-3*s,y+3,.6]],BEAK,{round:1,seam:0}).limb([[x,y,.9],[x,y+4,.6]],BEAK,{round:1,seam:0}).limb([[x,y,.9],[x+3*s,y+2.6,.6]],BEAK,{round:1,seam:0});};
// birds of prey: broad fingered wings, hooked beak, talons forward to strike
function raptorBody(v,pose){const A=pose==='attack'&&v.hi,p=FRAME(66,54,v.k),c=RAMP(v.c,v.l),w=RAMP(v.w||v.c,v.l),b=RAMP(v.b||v.c,v.l),h=RAMP(v.h||v.c,v.l),y=A?3:0;
 plume(p,A?[[24,27],[19,17],[20,8]]:[[26,26],[29,17],[33,10]],A?150:225,A?250:300,11,A?14:15,7,2.2,DIM(w));
 plume(p,[[42,36],[43,39]],8,42,14,14,4,2,w);
 if(!A)for(const x of [30,35]){p.limb([[x,38,2.4],[x+3,43,1.3]],b,{round:2});talon(p,x+3,44,.8);}
 p.poly([[17,21+y],[24,20],[34,25],[43,33],[45,38],[37,41],[27,39],[19,32]],c,{round:7});p.poly([[17,25+y],[22,27],[30,33],[36,39],[28,39],[20,33]],b,{round:5,seam:0});
 for(const [a,q] of [[22,30],[25,33],[28,32],[30,36],[33,37],[26,36]])p.px([[a,q],[a+1,q+1]],b[1]);
 if(A)for(const [x,q] of [[21,34],[29,37]]){p.limb([[x+3,q,3],[x-6,q+6,1.6]],b,{round:3});p.limb([[x-6,q+6,1.4],[x-13,q+4,.8]],BEAK,{round:2}).limb([[x-6,q+6,1.4],[x-12,q+9,.8]],BEAK,{round:2}).limb([[x-6,q+6,1.3],[x-5,q+11,.7]],BEAK,{round:2});p.px([[x-14,q+5],[x-13,q+10],[x-6,q+12]],INKB);}
 p.limb([[22,25+y/2,5.4],[16,20+y,4.6]],v.ruff?RAMP(v.ruff):h,{round:4});p.ell(15,18+y,5.4,4.8,h,{round:4});
 p.poly([[11,15+y],[6,17+y],[4,22+y],[7,21+y],[12,21.5+y]],v.beak||BEAK,{round:2});if(A)p.poly([[6,22+y],[12,21+y],[10,25+y]],'#8a2030');p.px([[13,17+y],[14,17+y]],'#000000');p.line(11,15.5+y,15,15.5+y,h[0],1);p.px([[15,17+y]],v.eye||'#f8d860');
 plume(p,A?[[29,28],[38,17],[42,5]]:[[29,28],[38,19],[49,13]],A?88:80,A?-50:-6,12,A?18:17,9,2.4,w,v.top?{top:RAMP(v.top,v.l)}:{});
 if(v.mark)v.mark(p,A,y);const g=p.done();if(v.after)v.after(g);return g;}
addArt({
 bluefalcon:{n:'Blue Shadow Falcon',k:.74,hi:1,lift:9,scene:'street',c:'#28406c',w:'#1e3058',b:'#3c5c90',eye:'#a0d0ff',beak:RAMP('#4a5878'),after:g=>{const h=g.length,w=g[0].length,s=g.map(r=>r.slice());for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const e=!s[y][x+1]||!s[y-1][x];if(s[y][x]===INKB&&e)g[y][x]='#4878c0';if(s[y][x]&&x>w*.62&&(x*2+y)%4<(x-w*.62)/(w*.38)*4)g[y][x]=null;}}},
 crownfalcon:{n:'Imperial Crown Falcon',k:.6,lift:9,scene:'street',c:'#94642c',w:'#704820',b:'#e0c898',h:'#c89040',mark:p=>{for(const [x,q] of [[11,7],[14,5],[17,5],[20,8]])p.poly([[x-1.4,14],[x+(x-15)*.3,q],[x+1.6,14]],['#7a5410','#b08020','#e8b838','#f8d868','#fff4b0'],{round:2});p.px([[15,9],[18,9]],'#c02030');}},
 seacondor:{n:'Dragon-Eyed Sea Condor',k:.94,hi:1,lift:8,scene:'street',c:'#4a4436',w:'#383428',b:'#6c6248',h:'#b87c64',ruff:'#e4dccc',top:'#8a8064',mark:(p,A,y)=>{p.ell(13.5,17+y,2.3,2,'#f0b020',{seam:0});p.px([[13.4,16+y],[13.4,17+y],[13.4,18+y]],'#000000');p.px([[12,12+y],[14,12+y],[16,13+y],[18,15+y]],'#8a4a3c');}},
 icegull:{n:'Frost Petrel',k:.52,lift:10,scene:'ice',c:'#a8bed4',w:'#7c96b4',b:'#e4eef6',h:'#c8d8e8',beak:RAMP('#4a6890'),mark:p=>p.px([[8,17],[9,16]],'#d8f0ff')},
 frostpetrel:{n:'Frost Petrel',k:.7,hi:1,lift:9,scene:'ice',c:'#9ab8d4',w:'#6488b0',b:'#e4eef6',h:'#c8d8e8',beak:RAMP('#4a6890'),top:'#d0e8f8',mark:(p,A)=>{for(const [x,q,d,e] of A?[[42,8,4,-6],[46,5,6,-3],[38,16,-3,-6]]:[[44,15,1,-7],[50,13,3,-7],[38,18,-2,-6]])p.poly([[x-2,q],[x+d,q+e],[x+2,q+1]],['#3c70a0','#6ca8d0','#a4dcf4','#d4f4ff','#ffffff'],{round:2});}},
},raptorBody);

// small round flyers; v.tail and v.mark make each one its own bird
function songBody(v,pose){const A=pose==='attack'&&v.hi,p=FRAME(58,46,v.k),c=RAMP(v.c,v.l),w=RAMP(v.w||v.c,v.l),b=RAMP(v.b||v.c,v.l);
 plume(p,A?[[24,24],[22,15],[24,7]]:[[25,24],[27,16],[31,10]],A?160:225,A?255:300,8,11,6,2,DIM(w));
 if(v.tail)v.tail(p,c,A);else plume(p,[[38,31],[39,33]],6,34,v.tl||13,v.tl||13,3,1.8,w);
 for(const x of [26,30]){p.limb([[x,36,1.1],[x-(A?5:-1),41,.8]],BEAK,{round:1});p.px([[x-(A?7:1),42],[x-(A?5:-1),42],[x+(A?-3:3),42]],BEAK[2]);}
 p.ell(27,27,12,9.6,c,{round:8});p.ell(23,30,8,6.4,b,{round:5,seam:0});p.ell(16,19,7.6,7,c,{round:6});
 if(A){p.poly([[10,17],[1,14],[10,20]],BEAK,{round:2});p.poly([[10,20],[3,24],[11,23]],BEAK,{round:2});}else p.poly([[10,17],[v.bl||2,20],[10,22.5]],BEAK,{round:2});
 p.px([[13,18],[14,18],[13,17]],'#000000');p.px([[14,17]],'#ffffff');
 plume(p,A?[[28,25],[34,15],[37,5]]:[[28,25],[34,17],[41,12]],A?88:82,A?-55:-5,9,13,7,2.1,w);
 if(v.mark)v.mark(p,A,c);return p.done();}
addArt({
 warbird:{n:'War-Cry Bird',k:.6,lift:9,scene:'street',c:'#94341e',w:'#6a2014',b:'#d8a070',mark:p=>{for(const [x,q] of [[13,5],[17,3],[21,5]])p.poly([[x-1.6,13],[x+1.5,q],[x+2,13]],RAMP('#d84828'),{round:2});p.ell(17,25,4.6,3.6,RAMP('#e05030'),{round:3});p.line(11,15,18,16,'#f0e0c0',1).line(11,20,17,20,'#f0e0c0',1);}},
 graybird:{n:'Grandmother Gray Bird',k:.72,lift:7,scene:'marsh',c:'#84848e',w:'#5c5c68',b:'#c4c2c4',tl:9,mark:p=>{p.poly([[10,13],[14,10],[22,11],[25,18],[23,26],[18,27],[20,19],[16,14]],RAMP('#c8c4cc'),{round:3});p.px([[12,20],[13,21],[15,21]],'#4a4854');for(const [x,y] of [[20,31],[24,33],[17,30],[27,30]])p.hair([[x,y,3]],.3,1,'#7c7a84');}},
 pactbird:{n:'Spirit Pact Bird',k:.74,hi:1,lift:9,scene:'street',c:'#dcb850',w:'#b88830',b:'#fbf0c8',tail:(p,c)=>{for(const [a,q,e,f] of [[50,33,57,26],[50,37,56,40],[46,40,50,45]]){p.limb([[37,31,1.8],[a,q,1.4],[e,f,.8]],c,{round:2});p.ell(e-1,f,2.4,2.4,RAMP('#f8e8a0'),{round:2});p.px([[e-1,f]],'#c04028');}},mark:p=>{p.ell(24,30,3.6,3.6,'#a83020',{seam:0}).ell(24,30,2.5,2.5,'#fff4c0',{seam:0});p.px([[24,28],[24,30],[24,31],[23,30],[25,30]],'#a83020');for(const [x,y] of [[9,8],[12,5],[16,4],[20,5],[23,8]])p.px([[x,y],[x,y+1]],'#ffe890');}},
 honeyg:{n:'Demon Throat Honeyguide',k:.56,lift:9,scene:'marsh',c:'#6c4a34',w:'#4a3024',b:'#c8a484',bl:4,mark:p=>{p.ell(14,27,6.4,5.4,['#4a0a14','#7c1622','#b42434','#d84a50','#f08078'],{round:4});p.px([[11,26],[12,26],[16,26],[17,26]],'#000000');p.line(11,29,17,29,'#200408',1);p.px([[12,28],[14,28],[16,28],[13,30],[15,30]],'#fff0d8');}},
 serpentb:{n:'Serpent-Bodied Bird',k:.72,lift:6,scene:'marsh',c:'#2c2c38',w:'#20202a',b:'#5c6450',tail:p=>{const s=RAMP('#3c4438');p.limb([[34,30,6],[44,33,5],[52,39,4],[47,44,3.2],[38,43,2.6],[33,39,1.8],[36,36,1]],s,{round:5});for(const [x,y] of [[40,29],[44,31],[48,33],[51,36],[51,40],[47,42],[42,42]])p.px([[x,y],[x+1,y+1]],'#8a9468');},mark:p=>{p.line(1,21,-1,23,'#c02838');p.px([[14,24],[17,25],[20,24],[16,27],[19,28],[22,27]],'#8a9468');}},
},songBody);

function parrotBody(v){const p=FRAME(54,54,v.k),c=RAMP(v.c),w=RAMP(v.w),t=RAMP(v.t),b=RAMP(v.b);
 plume(p,[[24,24],[26,16],[30,10]],225,300,9,13,6,2.1,DIM(w));
 p.limb([[33,34,2.6],[42,43,2],[49,52,1]],t,{round:3,seam:t[0]}).limb([[31,36,2.6],[38,45,2],[42,53,1]],w,{round:3}).limb([[29,36,2.4],[33,44,1.8],[35,50,1]],c,{round:3});
 for(const x of [24,28]){p.limb([[x,36,1.6],[x-1,40,1]],BEAK,{round:1});talon(p,x-1,40,.7);}
 p.poly([[16,22],[23,18],[31,24],[36,33],[33,38],[25,38],[18,32]],c,{round:7});p.ell(22,30,5,6,b,{round:4,seam:0});p.ell(17,16,7.4,7.2,c,{round:6});p.ell(13.5,16.5,3.6,3.8,['#8a8078','#b4aaa0','#dcd4c8','#f0eade','#ffffff'],{round:3,seam:0});
 p.poly([[11,11],[6,12],[3,17],[4,23],[8,20],[12,20]],['#14121a','#26242e','#403e4a','#666472','#9a98a4'],{round:3});p.poly([[7,21],[12,20],[11,24]],['#14121a','#1c1a22','#26242e','#403e4a','#666472'],{round:2});p.px([[13,15],[14,15],[13,16]],'#000000');p.px([[11,18],[13,19]],c[2]);
 plume(p,[[26,24],[33,16],[41,12]],85,-4,10,16,8,2.2,w,{top:t});if(v.mark)v.mark(p);return p.done();}
addArt({
 parrot:{n:'Cuspids Parrot',k:.6,lift:9,scene:'street',c:'#2e9044',w:'#1c6434',t:'#e0b030',b:'#8cc850',mark:p=>{p.px([[7,19],[9,19],[6,21],[8,21],[10,21]],'#ffffff');p.poly([[18,10],[24,4],[22,11]],RAMP('#e0b030'),{round:2});}},
 mazeparrot:{n:'Maze Parrot',k:.6,lift:9,scene:'street',c:'#94306e',w:'#5a2468',t:'#4878b8',b:'#d070a0',mark:p=>{const m='#f4c8e0';p.line(18,26,26,26,m,1).line(26,26,26,34,m,1).line(26,34,19,34,m,1).line(19,34,19,29,m,1).line(19,29,23,29,m,1).line(23,29,23,31,m,1);p.line(17,11,22,11,m,1).line(22,11,22,17,m,1).line(22,17,19,17,m,1);}},
},parrotBody);

// carrion birds stand on the ground, hunched, wings half open
function ravenBody(v){const p=FRAME(56,44,v.k),c=RAMP(v.c,v.l),w=RAMP(v.w,v.l),K=['#0c0a10','#1a1820','#2e2c36','#4a4854','#74727e'];
 plume(p,[[25,19],[27,13],[31,8]],225,300,9,12,6,2,DIM(w));plume(p,[[40,27],[42,29]],2,32,13,12,4,2,w);
 for(const x of [25,31]){p.limb([[x,32,2.6],[x+1,37,1.1],[x,41,.9]],K,{round:2});p.limb([[x,42,.9],[x-4,43,.6]],K,{round:1}).limb([[x,42,.9],[x+3,43,.6]],K,{round:1});}
 p.poly([[15,17],[22,14],[32,18],[41,25],[42,30],[34,34],[25,34],[17,28]],c,{round:7});p.limb([[20,20,6],[14,14,5]],c,{round:5});for(const [x,y] of [[14,20],[16,23],[19,26],[22,28]])p.poly([[x-2,y-1],[x+2,y],[x-.5,y+4]],c,{round:2});
 p.ell(13,12,6,5.4,c,{round:5});p.poly([[9,8],[2,11],[0,15],[5,14.5],[9,14]],K,{round:2});p.poly([[3,16],[9,14],[9,17]],K,{round:2});p.px([[11,11],[12,11]],'#000000');p.px([[11,10],[12,10],[13,11]],v.eye);
 plume(p,[[26,20],[34,13],[44,10]],84,2,11,16,8,2.2,w);if(v.mark)v.mark(p);return p.done();}
addArt({
 raven:{n:'Dream-Eating Raven',k:.62,scene:'marsh',c:'#3c2c54',w:'#2a1c40',eye:'#c8a0ff',mark:p=>{for(const [x,y,r] of [[3,7,1.8],[7,4,1.4],[2,3,1]])p.ell(x,y,r,r,['#5a48a0','#8068c8','#a890f0','#d0c0ff','#ffffff'],{round:2});p.px([[36,16],[41,18],[31,24],[46,14]],'#a890f0');}},
 deathcrow:{n:'Death-Calling Crow',k:.6,scene:'marsh',c:'#24242c',w:'#17171e',eye:'#e8e4d8',mark:p=>{p.poly([[8,8],[12,6],[17,7],[16,11],[12,10],[9,12]],IVORY,{round:2});p.px([[11,11],[12,11]],'#000000');p.line(24,20,29,29,'#d8d0c0',1);p.line(23,24,29,22,'#d8d0c0',1);}},
},ravenBody);

// roosters and the dawn bird: upright, comb and sickle tail, or a trailing crown of light
function roosterBody(v,pose){const A=pose==='attack'&&v.hi,p=FRAME(56,56,v.k),c=RAMP(v.c),w=RAMP(v.w),t=RAMP(v.t),h=RAMP(v.h),r=['#5a0c14','#8e1a20','#c83028','#ec5a40','#ff9070'],y=A?-3:0;
 for(const [a,b,d,e] of [[46,12,54,24],[43,7,53,13],[39,5,49,5],[45,20,53,33]])p.limb([[34,30,2.8],[a,b,2.4],[d,e,.9]],v.dawn?h:t,{round:3,seam:t[0]});
 for(const x of [24,31]){p.limb([[x,40,3.2],[x+1,47,1.3],[x-(A&&x<30?8:0),(A&&x<30?47:52),1]],BEAK,{round:2});const X=x-(A&&x<30?8:0),Y=A&&x<30?47:52;p.limb([[X,Y,1],[X-4,Y+1.6,.7]],BEAK,{round:1}).limb([[X,Y,1],[X+3,Y+1.6,.7]],BEAK,{round:1});p.px([[x+3,48]],'#fff0c0');}
 if(A)plume(p,[[22,28],[15,20],[12,10]],150,250,9,12,6,2.1,DIM(w));
 p.poly([[15,25],[22,24],[32,28],[40,26],[40,36],[33,43],[24,43],[17,37]],c,{round:8});
 p.poly([[13,14+y],[20,12+y],[25,22],[29,32],[24,36],[19,33],[14,36],[12,27]],h,{round:6});p.hair([[15,20,6],[18,20,8],[21,22,8],[24,27,6],[14,27,6]],.3,1,h[1]);
 p.ell(15,13+y,5.4,5,h,{round:4});if(v.dawn)for(const [x,q] of [[10,3],[14,0],[18,1],[22,5]])p.limb([[15,10+y,1.4],[x,q+4+y,1.2],[x,q+1+y,1.4]],['#c88020','#e8a838','#ffd868','#fff0a8','#ffffff'],{round:2});
 else{p.poly([[10,9+y],[10,4+y],[13,6+y],[14,2+y],[17,5+y],[20,3+y],[20,9+y],[16,10+y]],r,{round:3});p.limb([[11,18+y,1.8],[11,23+y,2]],r,{round:2});}
 p.poly([[10,11+y],[4,14+y],[10,16+y]],BEAK,{round:2});if(A)p.poly([[10,16+y],[5,19+y],[11,18+y]],BEAK,{round:2});p.px([[13,12+y],[14,12+y]],'#000000');p.px([[13,11+y]],'#ffffff');
 if(A)plume(p,[[26,29],[33,19],[36,8]],85,-50,10,14,8,2.2,w);else plume(p,[[23,30],[29,29]],25,38,13,11,5,2.2,w);
 if(v.mark)v.mark(p,y);return p.done();}
addArt({
 rooster:{n:'Dawn Rooster',k:.62,scene:'street',c:'#c08828',w:'#8a4a1c',t:'#2c5c50',h:'#f0c450'},
 dawnrooster:{n:'King of Dawn Roosters',k:.84,hi:1,scene:'street',c:'#b8301e',w:'#7a1c1c',t:'#d88020',h:'#f8b838',mark:(p,y)=>{for(const x of [9,13,17,21])p.poly([[x-1.6,3+y],[x,-1+y],[x+1.6,3+y]],['#8a6010','#c89020','#f8c840','#ffe880','#fffbe0'],{round:2});p.px([[18,35],[22,38],[26,40],[31,40]],'#ffd860');}},
 dawnbird:{n:'Dawn Bird',k:.76,hi:1,scene:'street',dawn:1,c:'#e8c878',w:'#e89c50',t:'#d87048',h:'#fbe8b0'},
},roosterBody);

function owlBody(v){const p=FRAME(40,46,v.k),c=RAMP('#6a5038'),w=RAMP('#4c3626'),b=RAMP('#b89c74');
 for(const [x,e] of [[9,3],[14,10],[18,17],[23,24],[27,31],[31,37]]){p.limb([[20+(x-20)*.7,33,2],[x,38,1.3],[e,43,1]],BEAK,{round:2});p.px([[e-2,44],[e,44],[e+2,44]],BEAK[3]);}
 p.poly([[27,34],[35,38],[31,41],[24,38]],w,{round:3});p.poly([[8,16],[14,10],[26,10],[33,18],[34,30],[29,38],[13,38],[7,30]],c,{round:9});p.poly([[11,22],[18,20],[25,23],[25,33],[19,37],[12,34]],b,{round:6,seam:0});
 for(const [x,y] of [[13,25],[17,25],[21,25],[15,28],[19,28],[23,28],[13,31],[17,31],[21,31]])p.px([[x,y],[x+1,y+1]],'#5c4630');
 p.poly([[27,17],[34,20],[36,31],[31,37],[27,30]],w,{round:5});p.line(29,23,34,28,w[4],1).line(29,28,33,32,w[4],1);
 p.poly([[7,10],[6,1],[12,5],[22,5],[28,0],[28,12],[25,20],[16,22],[9,19]],c,{round:6});for(const x of [12.5,21])p.ell(x,12,4.6,4.8,b,{round:3});for(const x of [12,20.6]){p.ell(x,12,2.9,3,'#f0c440',{seam:0}).ell(x,12,1.7,1.9,'#000000',{seam:0});p.px([[x+1,11]],'#ffffff');}
 p.poly([[15,14],[18.4,14],[16.4,19]],BEAK,{round:2});return p.done();}
addArt({owl:{n:'Six-Legged Owl',k:.62,scene:'marsh'}},owlBody);
