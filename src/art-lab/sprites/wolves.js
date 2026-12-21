// Wolves and hounds: one body, six animals. Coat colours, size, ears, tail and markings change per animal.
// c: coat ramp, b: back and head ramp, f: far-leg ramp, k: size, hi: high tier, so it gets an attack pose
function wolfBody(v,pose){
 const A=pose==='attack'&&v.hi,k=v.k||.74,p0=Painter(Math.ceil(66*k+2),Math.ceil(39*k+2)),p=shift(p0,7*k+1,2*k+1,k),d=A?-3:0,u=A?-3:0;
 const coat=v.c,back=v.b,far=v.f,mouth='#7a2030';
 // tail and far legs
 p.poly([[42,13],[48,14],[54,20],[54,26],[50,28],[46,23],[41,20]],back,{round:4});p.poly([[50,22],[54,21],[54,26],[50,28]],coat,{round:3,seam:0});
 if(A){p.limb([[21,20,3],[14,24,2],[9,27,1.5]],far,{round:3});p.limb([[37,20,4],[43,27,2.2],[47,33,1.6]],far,{round:3});}
 else{p.limb([[22,20,3],[23,27,1.9],[22,33,1.5]],far,{round:3});p.poly([[19,32],[24,32],[24,35],[18,35]],far,{round:2});p.limb([[37,20,4],[35,27,2.2],[38,33,1.6]],far,{round:3});p.poly([[35,32],[40,32],[40,35],[34,35]],far,{round:2});}
 // body: deep chest, tucked waist, dark saddle
 p.poly([[14,12+u],[19,7+u],[27,8+u/2],[36,10],[43,11],[46,16],[44,23],[38,24],[31,22],[26,26],[24,24],[21,28+u/2],[18,25],[14,26+u],[11,20+u]],coat,{round:7});
 p.poly([[17,9+u],[21,6+u],[29,7+u/2],[38,9],[45,13],[42,14],[39,13],[36,16],[33,13],[30,16],[27,13],[24,16+u],[21,12+u]],back,{round:4,seam:0});
 // near legs
 p.limb([[40,18,5],[43,26,2.6],[42,33,1.8]],coat,{round:4});p.poly([[38,32],[44,32],[45,35],[37,35]],coat,{round:2});
 if(A){p.limb([[18,20+u,4],[10,22,2.4],[4,24,1.8]],coat,{round:4});p.poly([[0,23],[5,22],[6,26],[1,27]],coat,{round:2});p.px([[0,25],[0,27],[2,28]],'#e8ecf4');}
 else{p.limb([[18,20,4.4],[17,27,2.4],[17,33,1.8]],coat,{round:4});p.poly([[13,32],[19,32],[20,35],[12,35]],coat,{round:2});}
 // ruff
 p.poly([[9,14+u],[13,7+u],[20,5+u],[24,11+u],[22,16+u],[23,20+u],[19,20+u],[18,24+u],[15,21+u],[12,24+u],[11,20+u]].map(([x,y])=>[x+d,y]),coat,{round:5,seam:v.seam||v.f[2]});
 // head
 const M=L=>L.map(([x,y])=>[x+d,y+u]);
 p.poly(M([[14,7],[17,0],[20,8]]),back,{round:2});
 if(A)p.poly(M([[3,18],[12,16],[13,21],[8,23],[4,22]]),back,{round:2}),p.poly(M([[3,16],[11,15],[10,19],[4,19]]),mouth);
 p.poly(M([[1,12],[7,9.5],[10,6],[16,6],[19,10],[17,17],[11,18],[8,16.5],[2,16]]),coat,{round:4});
 p.poly(M([[8,8.5],[10,5.5],[16,5.5],[18,9],[14,10],[11,11],[6,11]]),back,{round:3,seam:0});
 p.poly(M([[9,7],[10,-1],[15,6]]),back,{round:2});p.px(M([[10,3],[11,4],[11,5],[12,5]]),'#8a6a78');
 p.px(M([[1,12],[2,12],[1,13]]),'#0b0a12');p.px(M([[8,11],[9,11],[10,11],[10,10]]),'#000000');p.px(M([[8,10],[9,10]]),v.c[0]);
 if(A)p.px(M([[3,17],[5,17],[7,17],[4,20],[6,20],[9,17]]),'#ffffff');else{p.line(2+d,15,9+d,15,'#2a3040',1);p.px([[3,16],[6,16]],'#ffffff');}
 p.hair([[13,14,4],[16,17,4],[20,13,4],[30,18,3],[35,17,3],[27,20,3],[41,17,4],[18,12,3]],-.2,1,coat[1]);
 if(v.mark)v.mark(p,A,M,d,u);const g=p.done();if(v.after)v.after(g,A);return g;}

const WOLVES={
 hound:{n:'Wild Hound',k:.6,scene:'street',note:'A starved street dog: smaller, brown, ribs showing.',c:['#2c2018','#4a3626','#6e5238','#92704e','#b89470'],b:['#1a1410','#30241a','#483626','#604a34','#7c6248'],f:['#16100c','#281e16','#3a2c20','#4c3a2a','#604a36'],
  mark:p=>{for(const x of [24,27,30])p.line(x,17,x-1,21,'#3a2a1e',1);p.line(14,18,20,20,'#7a2a22',1);}},
 shadowh:{n:'Shadow Hound',k:.7,scene:'street',note:'Same body in near-black, with its back breaking up into shadow.',c:['#0c0a14','#161222','#241e36','#362e50','#50466e'],b:['#07060c','#0e0c18','#181426','#241e38','#342c4c'],f:['#07060c','#0c0a14','#14101e','#1c182a','#262038'],seam:'#050409',
  after:g=>{const h=g.length,w=g[0].length;for(let x=6;x<w-3;x++){let y=0;while(y<h&&!g[y][x])y++;if(y>h*.5)continue;const n=[0,2,1,4,0,1,3,0,2,5,1][x%11];for(let i=1;i<=n;i++)if(y-i>=0)g[y-i][x]=i>n-1?'#4a3a78':'#161222';}}},
 howler:{n:'Crimson Moon Howler',k:.72,scene:'street',note:'Blood-red coat with a pale crescent on the shoulder.',c:['#2e080e','#561018','#821c24','#ac3434','#d45c50'],b:['#1c060a','#360a12','#54121a','#741e24','#963230'],f:['#180508','#2c0a10','#440e16','#5c161c','#742224'],
  mark:p=>{for(const [x,y] of [[33,12],[32,13],[31,14.5],[31,16],[32,17.5],[33,18.5],[34.5,19]])p.px([[x,y]],'#ffe0b8');}},
 snowwolf:{n:'Snow Wolf',k:.74,hi:1,scene:'snow',note:'White winter coat. Seq 6, so it gets an attack pose.',c:['#5c6a84','#94a4bc','#ccd8e4','#e8f0f6','#ffffff'],b:['#343e54','#5a6880','#8494ac','#a8b6c8','#ccd6e2'],f:['#262c3c','#3a4458','#535f78','#6c7a92','#8896ac'],seam:'#5c6a82'},
 graywolf:{n:'Gray Demonic Wolf',k:.88,hi:1,scene:'snow',note:'The biggest of them. Bone spurs along the spine, scars and long front claws (its claws are a Seq 5 ingredient).',c:['#24262e','#40434e','#60646f','#858994','#b0b4bc'],b:['#16171e','#282a34','#3c3f4a','#545863','#70747e'],f:['#14151b','#22242c','#32343e','#444750','#585b64'],
  mark:(p,A,M,d,u)=>{for(const [x,y] of [[24,7],[29,8],[34,9.5],[39,11]])p.poly([[x-1.6,y+1+u/2],[x+2,y-5+u/2],[x+2,y+1.5+u/2]],['#5a5048','#8a7e70','#c0b4a0','#dcd2c0','#f4ecdc'],{round:2});p.line(26,15,31,21,'#a03038',1).line(28,14,33,20,'#a03038',1);if(!A)p.px([[12,35],[14,36],[16,36]],'#f0e8d8');}},
 shadowlesswolf:{n:'Shadowless Demonic Wolf',k:.82,hi:1,scene:'snow',shadow:0,note:'It casts no shadow. Its outline is lit pale and its legs fade out before they reach the ground.',c:['#050508','#0c0c14','#161622','#262638','#3e3e58'],b:['#030305','#08080e','#101018','#1a1a28','#2a2a3e'],f:['#030305','#07070c','#0c0c14','#12121c','#1a1a26'],seam:'#2c2c44',
  after:g=>{const h=g.length,w=g[0].length,s=g.map(r=>r.slice());for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(s[y][x]==='#0b0a12'&&(!(s[y-1]||[])[x]||!s[y][x-1]))g[y][x]='#a8a8dc';if(y>h*.76&&g[y][x]&&(x+y*2)%4<(y-h*.76)/(h*.24)*4)g[y][x]=null;}}}};
for(const k in WOLVES)NEWART[k]={...WOLVES[k],draw:pose=>wolfBody(WOLVES[k],pose)};
