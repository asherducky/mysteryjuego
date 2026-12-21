// Cats, goat, rhinos, bramble beast, sphinx, devil dog and the small animals (batch 2).
const FRAME=(w,h,k)=>shift(Painter(Math.ceil(w*k+2),Math.ceil(h*k+2)),1,1,k);
// five steps, dark to light, from one colour: shadows lean violet, lights lean warm
const RAMP=(c,lift=1)=>{const q=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(t,k)=>'#'+q.map((v,i)=>Math.round(v+(t[i]-v)*k).toString(16).padStart(2,'0')).join('');return [mix([10,8,20],.72),mix([12,10,24],.4),c,mix([255,240,214],.2*lift),mix([255,246,228],.44*lift)];};
const DIM=r=>[r[0],r[0],r[1],r[1],r[2]],IVORY=['#5a5048','#8a7e70','#c0b4a0','#dcd2c0','#f4ecdc'];
const addArt=(set,body)=>{for(const k in set)NEWART[k]={...set[k],draw:pose=>body(set[k],pose)};};

function catBody(v,pose){const A=pose==='attack'&&v.hi,p=FRAME(67,40,v.k),c=RAMP(v.c,v.l),f=DIM(c),m=RAMP(v.m||v.c,v.l),u=A?-3:0;
 p.limb([[53,14,2.4],[60,17,2],[64,11,1.8],[62,4,1.7],[58,3,1.5]],c,{round:3});if(v.tip)p.limb([[62,5,2],[58,3,1.7]],RAMP(v.tip),{round:3,seam:0});
 if(A){p.limb([[22,18,4],[13,25,2.4],[7,29,1.8]],f,{round:3});}else{p.limb([[24,18,4],[25,27,2.5],[24,34,2]],f,{round:3});p.ell(23,36,3.6,2,f,{round:2});}
 p.limb([[46,17,5],[45,26,2.8],[46,34,2]],f,{round:3});p.ell(44,36,3.6,2,f,{round:2});
 p.poly([[12,13+u],[19,8+u],[28,10+u/2],[38,8],[47,7],[54,12],[55,19],[49,24],[41,22],[32,22],[24,25+u/2],[16,25+u],[12,20+u]],c,{round:8});
 p.limb([[48,16,6.6],[53,25,3.4],[50,30,2.4],[51,34,2]],c,{round:5});p.ell(49,36,4,2.2,c,{round:2});
 if(A){p.limb([[18,17,5],[9,18,3],[3,14,2.4]],c,{round:4});p.px([[0,11],[1,10],[3,10],[5,11]],'#f4ecdc');}
 else{p.limb([[18,17,5.2],[17,26,3],[17,34,2.3]],c,{round:4});p.ell(15,36,4,2.2,c,{round:2});}
 const hx=A?13:9,hy=10+u,M=L=>L.map(([a,b])=>[a+hx,b+hy]);
 if(v.mane)for(const [a,b,r] of [[7,-4,6],[9,3,7],[6,9,6],[1,10,4]])p.ell(hx+a,hy+b,r,r,RAMP(v.mane),{round:4});else p.limb([[20,14+u/2,7],[hx+3,hy+1,5.4]],c,{round:5});
 p.poly(M([[1,-4],[5,-10],[7,-3]]),c,{round:2});p.ell(hx,hy,6.8,6,c,{round:5});p.poly(M([[-5,-3],[-3,-10],[1,-5]]),c,{round:2});p.px(M([[-3,-6],[-2,-6]]),'#7a5058');
 if(A){p.poly(M([[-8,3],[-1,4],[-1,9],[-6,9]]),'#6a1626');p.px(M([[-7,4],[-3,4],[-6,8],[-3,8]]),'#ffffff');}
 p.ell(hx-4.6,hy+2.4,3.6,2.7,m,{round:3,seam:0});p.px(M([[-8,1],[-7,1]]),v.nose||INKB);if(!A)p.line(hx-7,hy+4,hx-2,hy+4,c[0],1);
 p.px(M([[-3,-1],[-2,-1]]),'#000000');p.px(M([[-3,-2],[-2,-2],[-1,-1]]),v.eye||c[4]);
 if(v.mark)v.mark(p,A,M,u);const g=p.done();if(v.after)v.after(g);return g;}
const fadeFeet=(g,q)=>{const h=g.length;for(let y=0;y<h;y++)for(let x=0;x<g[0].length;x++)if(y>h*q&&(x+y*2)%4<(y-h*q)/(h*(1-q))*4)g[y][x]=null;};
addArt({
 panther:{n:'Black Panther',k:.74,scene:'street',c:'#2a2636',eye:'#d8d070',mark:p=>{for(const [x,y] of [[26,14],[32,12],[38,14],[44,11],[35,18],[46,17]])p.px([[x,y],[x+1.5,y+1]],'#16131f');}},
 prowler:{n:'Dark Prowler',k:.72,scene:'street',c:'#46285a',eye:'#d890ff',after:g=>{const w=g[0].length;for(let x=5;x<w-3;x++){let y=0;while(y<g.length&&!g[y][x])y++;const n=[1,3,0,2,4,1,0][x%7];if(y<g.length*.45)for(let i=1;i<=n;i++)if(y-i>=0)g[y-i][x]=i===n?'#7a4a9a':'#22122e';}}},
 misfortcat:{n:'Black Cat of Misfortune',k:.44,scene:'street',c:'#26242c',eye:'#ffe040'},
 phantomcat:{n:'Phantom Cat',k:.5,scene:'marsh',shadow:0,c:'#8c96c0',eye:'#ffffff',after:g=>fadeFeet(g,.6)},
 whitemane:{n:'White-Maned Hunter',k:.82,scene:'street',c:'#b48a50',m:'#d8c090',mane:'#d8d6d0',tip:'#d8d6d0'},
 giantiger:{n:'Strange-Patterned Giant Tiger',k:.9,hi:1,scene:'snow',c:'#c07028',m:'#e8dcc8',mark:(p,A,M,u)=>{const i='#1c1218';for(const [x,y] of [[23,10],[29,11],[35,10],[41,9],[47,9]]){p.line(x,y+u/2,x+2,y+5,i,1).line(x+2,y+5,x-1,y+9,i,1);p.px([[x+4,y+8],[x+3,y+9]],i);}for(const y of [18,22,26])p.line(45,y,52,y+2,i,1);p.line(15,20,20,21,i,1);p.px(M([[0,-4],[2,-3],[3,0],[4,2],[1,3]]),i);p.px([[61,17],[64,11],[62,5]],i);p.ell(31,17,2.4,2.4,'#f0dcc0',{seam:0}).ell(31,17,1.2,1.2,i,{seam:0});p.ell(39,18,2,2,'#f0dcc0',{seam:0}).ell(39,18,1,1,i,{seam:0});}},
 thousandhunter:{n:'Thousand-Faced Hunter',k:.8,hi:1,scene:'street',c:'#5a4a40',m:'#8a7868',mark:(p,A)=>{for(const [x,y] of [[23,14],[31,12],[39,13],[47,14],[27,20],[35,19],[43,20],...(A?[]:[[17,24]])]){p.ell(x,y,2.7,3.2,['#4a3c36','#7c6a5e','#b49e8a','#d0bca6','#e8d8c4'],{round:3});p.px([[x-1.3,y-.6],[x+1.3,y-.6],[x,y+1.8]],'#000000');}}},
 foresthunter:{n:'Forest Hunter',k:.92,hi:1,scene:'marsh',c:'#4a5c34',m:'#6a7848',mark:(p,A,M,u)=>{const b=['#1c140e','#3a2a1c','#5c4430','#7c6044','#a08464'];for(const [x,y] of [[24,8],[31,9],[38,8],[46,7]])p.poly([[x-4,y+3+u/2],[x-1,y-4+u/2],[x+3,y-2+u/2],[x+5,y+4+u/2]],b,{round:3});p.line(20,18,29,21,'#8aa050',1).line(29,21,40,17,'#8aa050',1).line(40,17,50,21,'#8aa050',1);p.px([[23,18],[33,18],[36,20],[45,18],[50,14],[27,23]],'#b4cc6a');const [[a,q]]=M([[4,-6]]);p.limb([[a,q,1.4],[a+4,q-3,1.2],[a+9,q-1,.8]],b,{round:2});}},
},catBody);

function goatBody(v){const p=FRAME(56,50,v.k),c=RAMP(v.c),f=DIM(c),h=['#2a2420','#4c4238','#7a6c5a','#a4947c','#ccbea4'];
 for(const [a,b,d] of [[24,23,24],[44,43,46]]){p.limb([[a,30,4],[b,39,2.2],[b,46,1.8]],f,{round:3});p.poly([[b-2.5,45],[b+2.5,45],[b+3,49],[b-3,49]],'#0b0a12');}
 p.poly([[48,17],[53,12],[55,16],[51,22]],c,{round:3});
 p.poly([[16,20],[22,14],[32,16],[42,14],[50,17],[52,25],[49,33],[40,34],[30,36],[21,34],[16,28]],c,{round:8});
 for(const x of [22,26,30,34,38,42,46])p.poly([[x-2.5,31],[x+2.5,31],[x+(x%4?1:-1),39]],c,{round:2,seam:c[0]});
 for(const b of [19,47]){p.limb([[b,27,5],[b-.5,38,2.6],[b-1,46,2]],c,{round:4});p.poly([[b-4,45],[b+1.5,45],[b+2,49],[b-4.5,49]],'#0b0a12');}
 p.limb([[21,20,6.4],[14,13,4.6]],c,{round:5});
 p.limb([[14,7,2.4],[20,1.8,2.2],[28,4,1.9],[30,11,1.5],[26,15,.9]],h.map((q,i)=>h[Math.max(0,i-1)]),{round:3});
 p.poly([[3,18],[6,11],[12,6],[17,9],[17,15],[11,19],[6,21]],c,{round:4});p.poly([[16,10],[23,12],[17,14]],c,{round:2});
 p.limb([[12,7,2.7],[18,1.8+1,2.4],[25,6,2.1],[26,13,1.7],[21,17,1]],h,{round:3});for(const [x,y] of [[15,4],[19,3],[23,4],[25,8],[26,12]])p.line(x-1,y-1,x+1,y+2,h[0],1);
 p.poly([[6,20],[11,19],[9,28],[6,25]],c,{round:2});p.px([[3,17],[4,17]],INKB);p.line(4,19,8,19,'#5a1a22',1);
 p.ell(9.5,12,2.2,1.8,'#e01828',{seam:0});p.px([[9,12],[10,12]],'#000000');p.px([[8,14.5],[8,16]],'#a01020');return p.done();}
addArt({bloodgoat:{n:'Blood-Eyed Black Goat',k:.68,scene:'street',c:'#302c34'}},goatBody);

function rhinoBody(v){const p=FRAME(74,46,v.k),c=RAMP(v.c),f=DIM(c),leg=(x,r)=>{p.limb([[x,26,6.4],[x,36,4.6],[x,41,4.4]],r,{round:5});p.ell(x-.5,42.5,5.2,2.8,r,{round:3});p.px([[x-4,43],[x-2,44],[x+1,44]],'#d8ccb4');};
 leg(33,f);leg(57,f);p.limb([[69,18,1.6],[72,26,1.2],[71,31,1.6]],f,{round:2});
 p.poly([[20,15],[27,7],[36,6],[46,9],[56,6],[65,9],[70,17],[70,27],[63,34],[48,36],[34,35],[24,31]],c,{round:11});
 leg(27,c);leg(64,c);
 p.poly([[24,10],[32,6],[37,12],[37,26],[31,32],[24,27]],c,{round:6});p.poly([[56,8],[65,10],[70,18],[69,28],[62,32],[56,24]],c,{round:7});
 p.poly([[3,26],[8,19],[16,14],[25,11],[30,18],[28,28],[20,33],[10,34],[4,32]],c,{round:7});
 p.poly([[21,13],[22,6],[27,11]],c,{round:2});p.poly([[2,27],[1,9],[6,17],[9,23]],IVORY,{round:3});p.poly([[10,20],[11,12],[16,17]],IVORY,{round:2});
 p.line(3,31,10,31,c[0],1);p.px([[5,28]],INKB);p.px([[15,22],[16,22]],'#000000');p.px([[15,21],[16,21],[17,22]],v.eye||c[4]);
 p.line(40,12,42,28,c[1],1).line(51,11,49,30,c[1],1).line(20,16,23,28,c[1],1);if(v.mark)v.mark(p,c);return p.done();}
addArt({
 landrhino:{n:'Land Rhinoceros',k:.74,scene:'marsh',c:'#a89e88',mark:p=>{p.px([[30,8],[33,7],[47,10],[58,8],[62,10],[44,10]],'#6c7a40');for(const [x,y] of [[42,18],[46,24],[59,16],[64,23],[30,18],[34,26]])p.px([[x,y],[x+2,y+1]],'#6e6452');}},
 bloodrhino:{n:'Bloodthirsty Rhinoceros',k:.7,scene:'marsh',c:'#7c4238',eye:'#ff4030',mark:p=>{p.px([[1,10],[1,12],[2,12],[2,14],[2,16],[3,15],[11,13],[12,15]],'#b01020');p.px([[4,33],[6,34],[7,36],[10,34]],'#c01828');p.line(43,15,49,22,'#d06058',1).line(46,14,52,21,'#d06058',1);}},
},rhinoBody);

function brambleBody(v){const p=FRAME(56,42,v.k),a=RAMP('#4c4a28'),b=RAMP('#6a4a34'),g=RAMP('#6c7c38'),vine=(L,r)=>p.limb(L,r,{round:3});
 vine([[22,22,3],[25,32,2],[23,40,1.6]],DIM(a));vine([[42,22,3.4],[40,32,2],[43,40,1.6]],DIM(a));vine([[48,16,2],[54,12,1.4],[55,5,.8]],b);
 p.poly([[12,18],[19,8],[30,5],[42,8],[50,16],[48,27],[36,30],[22,30],[13,26]],DIM(a),{round:8});
 vine([[13,24,2],[20,12,2.2],[31,8,2.2],[43,12,2]],a);vine([[17,28,2],[27,17,2.2],[38,16,2.2],[49,22,2]],b);vine([[15,18,2],[25,25,2.2],[36,26,2],[46,16,2]],a);vine([[22,8,1.6],[32,16,2],[36,28,1.8]],g);vine([[40,7,1.6],[34,18,2],[23,29,1.8]],b);
 vine([[17,22,3.4],[13,31,2.2],[16,40,1.8]],a);vine([[16,28,1.4],[18,36,1.3],[12,40,1.2]],b);vine([[46,20,4],[50,30,2.2],[47,40,1.8]],a);vine([[49,27,1.4],[46,35,1.3],[51,40,1.2]],g);
 p.poly([[2,20],[6,13],[13,11],[18,16],[17,25],[10,27],[4,25]],b,{round:5});vine([[8,13,1.8],[14,17,2],[14,26,1.6]],a);vine([[13,12,1.5],[17,5,1.1],[14,1,.7]],b);vine([[10,13,1.4],[8,6,1],[11,3,.6]],b);
 p.poly([[2,21],[10,22],[9,25],[4,25]],'#140c0e');p.px([[3,22],[5,22],[7,23],[4,24],[6,24]],'#e8dcc0');p.ell(8,17,2,1.7,'#e04030',{seam:0});p.px([[8,17]],'#000000');
 for(const [x,y,d,e] of [[20,6,-1,-3],[27,4,0,-3],[34,4,1,-3],[42,7,1,-3],[48,13,3,-2],[13,30,-3,0],[51,29,3,0],[30,17,1,-2],[38,24,1,2],[24,22,-2,-1]])p.poly([[x-1.3,y+1],[x+1.3,y+1],[x+d,y+e]],IVORY,{round:2});
 p.px([[25,9],[37,11],[29,21],[43,24],[19,18]],'#94a84c');p.px([[33,10],[46,18]],'#c04050');return p.done();}
addArt({bramble:{n:'Bramble Beast',k:.62,scene:'marsh'}},brambleBody);

// a fan of feathers along an arm: shoulder, elbow, wrist; angles in degrees, inner to outer
function plume(p,arm,a0,a1,l0,l1,n,w,r,o={}){const at=q=>{const s=q*(arm.length-1),i=Math.min(arm.length-2,Math.floor(s)),k=s-i;return [0,1].map(j=>arm[i][j]+(arm[i+1][j]-arm[i][j])*k);};
 for(const [m,R] of [[1,r],[.52,o.top||[r[1],r[2],r[3],r[3],r[4]]]])for(let i=0;i<n;i++){const q=n<2?0:i/(n-1),[x,y]=at(q),a=(a0+(a1-a0)*q)*Math.PI/180,L=(l0+(l1-l0)*q)*m;p.limb([[x,y,w],[x+Math.cos(a)*L*.7,y+Math.sin(a)*L*.7,w*.9],[x+Math.cos(a)*L,y+Math.sin(a)*L,w*.35]],R,{round:3,seam:r[0]});}
 p.limb(arm.map(([x,y],i)=>[x,y,w*1.15-i*.25]),o.top||r,{round:3,seam:0});}

function sphinxBody(v,pose){const A=pose==='attack',p=FRAME(60,58,v.k),c=RAMP('#c49a5c'),f=DIM(c),s=['#6a4434','#9c6c50','#c89672','#e4b890','#f4d4b0'],b=RAMP('#2c4a78'),y=RAMP('#d8a83c'),o=A?-4:0;
 plume(p,A?[[28,26],[34,14],[42,5]]:[[28,26],[36,17],[44,14]],80,A?-30:50,16,20,7,2.4,DIM(RAMP('#a87c48')));
 p.limb([[48,50,2],[56,51,1.6],[59,45,1.4],[56,41,1.3]],c,{round:3});p.ell(56,40,2.2,2.6,RAMP('#5c3a22'),{round:2});
 p.limb([[25,34,4],[25,46,2.8],[24,54,2.4]],f,{round:4});p.ell(22,55.5,4.4,2.2,f,{round:2});
 p.poly([[17,26],[25,22],[33,27],[42,36],[50,46],[50,55],[36,56],[28,50],[20,44],[16,35]],c,{round:9});p.ell(43,47,8.5,9,c,{round:7});p.ell(37,55,6.5,2.6,c,{round:3});
 if(A){p.limb([[20,32,4.6],[10,34,3.2],[3,29,2.6]],c,{round:4});p.px([[0,26],[1,25],[3,25],[5,26]],'#fff6e4');}else{p.limb([[20,32,4.8],[18,45,3.2],[18,54,2.6]],c,{round:4});p.ell(16,55.5,5,2.4,c,{round:2});p.px([[12,56],[14,57]],c[0]);}
 plume(p,A?[[27,28],[36,18],[47,9]]:[[27,28],[34,24],[43,24]],100,A?-10:42,17,A?22:24,8,2.5,RAMP('#b88a50'));
 p.poly([[12,27],[17,24],[27,24],[28,31],[20,35],[13,32]],y,{round:4});for(const x of [15,18,21,24])p.line(x,26,x+.6,33,'#2c4a78',1);
 p.poly([[11,8],[15,2],[22,1],[28,6],[30,16],[31,28],[24,29],[18,24]],b,{round:5});for(const [a,q] of [[22,4],[24,8],[25,12],[25,16],[25,20],[25,24]])p.line(a,q,a+4,q+1.4,'#d8a83c',1);
 p.poly([[9,12],[11,7],[19,7],[20,18],[17,24],[11,23],[8,18]],s,{round:4});p.poly([[10,8],[13,4],[21,5],[20,8]],y,{round:2});p.poly([[10,6],[8,1],[12,4]],y,{round:2});
 p.px([[7,16],[8,17]],s[2]);p.px([[11,13],[12,13],[11,14]],'#000000');p.line(10,12,14,12,'#1c1418',1);p.px([[14,13]],'#1c1418');p.line(9,20,12,20,A?'#5a1020':'#a04848',1);if(A)p.px([[9,21],[10,21],[11,21]],'#5a1020');return p.done();}
addArt({sphinx:{n:'Sphinx',k:.86,hi:1,scene:'street'}},sphinxBody);

{const D={n:'The Devil Dog',k:.95,hi:1,scene:'street',c:['#08070c','#141219','#24202a','#3a3440','#5a5260'],b:['#050408','#0c0a10','#18151c','#28232c','#3e3742'],f:['#050408','#0a090d','#121016','#1c1920','#28242c'],seam:'#030205',
 mark:(p,A,M,d,u)=>{if(!A)p.poly(M([[2,15],[10,15],[10,17],[4,18]]),'#4a0c14');p.px(M([[3,16],[5,16],[7,16],[9,16]]),'#f4ecdc');p.px(M(A?[[3,18],[5,18],[7,18],[6,21]]:[[4,17],[6,17],[8,17]]),'#a0402a');p.px(M([[8,10],[9,10],[10,10]]),'#c02028');}};NEWART.devildog={...D,draw:pose=>wolfBody(D,pose)};}

function rabbitBody(v){const p=FRAME(34,38,v.k),c=RAMP(v.c);
 p.poly([[12,14],[12,3],[15,0],[17,4],[16,15]],DIM(c),{round:3});p.ell(30,29,3.6,3.4,RAMP('#e8e4ee'),{round:3});p.poly([[9,24],[14,18],[22,16],[29,21],[31,30],[28,36],[14,36],[10,31]],c,{round:8});p.ell(24,29,6.4,6.4,c,{round:5});p.ell(20,35.5,6.4,2,c,{round:2});p.limb([[13,27,3],[11,35,1.8]],c,{round:3});
 p.poly([[14,14],[17,2],[21,1],[22,6],[18,16]],c,{round:3});p.line(18,5,17,13,'#b07888',1);p.ell(10,17,6.6,5.6,c,{round:5});p.ell(5.5,19,2.8,2.4,RAMP('#d8d4e0'),{round:2,seam:0});
 p.px([[3,17],[4,17]],'#b05a70');p.px([[9,16],[9,15],[10,16]],'#000000');p.px([[10,15]],'#ffffff');p.px([[4,21],[5,21]],'#ffffff');p.line(1,19,3,19,c[3]);return p.done();}
addArt({rabbit:{n:'Farsman Rabbit',k:.62,scene:'marsh',c:'#a8a4b4'}},rabbitBody);
function hedgeBody(v){const p=FRAME(44,30,v.k),m=['#4a5670','#7c8ca8','#b4c4d8','#dce8f4','#ffffff'],c=RAMP('#8a7a70');
 p.ell(26,19,14,9,DIM(m),{round:7});
 for(const [n,r,L] of [[11,11,10],[9,7,9],[6,3,7]])for(let i=0;i<n;i++){const a=(-178+i*(182/(n-1)))*Math.PI/180,x=26+Math.cos(a)*r,y=20+Math.sin(a)*r*.7,ex=x+Math.cos(a+.2)*L*.8,ey=y+Math.sin(a+.2)*L*.8,nx=-Math.sin(a)*1.8,ny=Math.cos(a)*1.8;p.poly([[x-nx,y-ny],[ex,ey],[x+nx,y+ny]],[m[0],m[1],m[2+(i%2)],m[4],m[4]],{round:2,seam:m[0]});}
 p.poly([[2,23],[8,18],[15,16],[18,22],[16,27],[7,27]],c,{round:4});p.ell(13,16,2.2,2.2,c,{round:2});p.px([[1,23],[2,23]],INKB);p.px([[8,21],[9,21]],'#000000');p.px([[8,20]],c[4]);for(const x of [13,20,30])p.ell(x,28,2.8,1.4,c,{round:2});return p.done();}
addArt({hedgehog:{n:'Mirror Hedgehog',k:.62,scene:'street'}},hedgeBody);
function ratBody(v,pose){const A=pose==='attack',p=FRAME(64,40,v.k),c=RAMP('#6a5478'),k=['#6a4454','#94647a','#bc8a98','#d8aab2','#ecc8cc'],o=A?-6:0;
 p.limb([[48,33,2.2],[56,37,1.7],[61,31,1.4],[58,24,1.2],[62,18,.8]],k,{round:2});p.limb([[26,28,3],[24,37,1.6]],DIM(c),{round:3});
 p.poly([[15,22+o],[22,14+o/2],[33,10],[44,14],[51,24],[50,34],[40,37],[26,35],[17,30+o/2]],c,{round:9});p.ell(43,29,7.6,7.4,c,{round:6});p.limb([[41,37,1.7],[34,38,1.3]],k,{round:2});
 if(A){p.limb([[21,26,3],[13,30,1.8],[8,27,1.3]],c,{round:3});p.px([[5,25],[6,27],[7,29]],'#fff6e4');}else p.limb([[20,28,3],[18,35,1.7],[14,38,1.2]],c,{round:3});
 p.ell(23,13+o,4.4,5,k,{round:3});p.poly([[2,24+o],[8,18+o],[16,13+o],[24,17+o],[24,26+o],[15,29+o],[7,28+o]],c,{round:5});p.ell(18,12+o,4.6,5.4,c,{round:3});p.ell(18,12.6+o,2.8,3.6,k,{round:3,seam:0});
 p.px([[1,24+o],[2,24+o]],'#d08090');p.poly([[4,28+o],[10,28+o],[8,(A?35:31)+o]],'#3a1020');p.poly([[4,27+o],[7,27+o],[5,32+o]],IVORY,{round:1});p.px([[11,20+o],[12,20+o],[11,21+o]],'#000000');p.px([[12,19+o],[11,19+o]],'#e0c8ff');
 for(const [x,y] of [[29,8],[35,6],[41,9],[46,13],[33,3],[39,2],[48,8]])p.ell(x,y,2.2,1.6,['#4a3a78','#6e58a8','#9880d0','#c0a8f0','#e8d8ff'],{round:2,seam:0});p.px([[36,3],[43,5],[30,5]],'#ffffff');return p.done();}
addArt({dreamrat:{n:'Dream-Eating Rat',k:.74,hi:1,scene:'street'}},ratBody);
