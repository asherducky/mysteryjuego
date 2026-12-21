// Bears: one body, five animals.
function bearBody(v,pose){
 const A=pose==='attack'&&v.hi,k=v.k||.74,H=A?63:44,p=shift(Painter(Math.ceil(69*k+2),Math.ceil(H*k+2)),1,A?1:(-19*k)+1,k);
 const fur=v.c,dk=v.d,muz=v.m||['#4a3428','#6e5040','#94705a','#b89478','#d8b898'],claw='#e8dcc4';
 const paw=(x,y,r,s=1)=>{p.ell(x,y,4.8,3.4,r,{round:3});p.px([[x-5*s,y+2],[x-3*s,y+3],[x-1*s,y+3]].map(v=>v.map(Math.round)),claw);};
 if(A){ // reared up
  p.limb([[42,42,8],[46,52,5.5],[45,58,4]],dk,{round:5});paw(43,59,dk);
  p.limb([[41,22,6],[50,15,4.6],[53,8,4]],dk,{round:5});p.px([[50,3],[53,2],[56,4]],claw);
  p.poly([[22,18],[31,11],[42,13],[50,25],[53,40],[49,52],[38,56],[26,53],[21,42],[19,28]],fur,{round:10});
  p.poly([[23,25],[31,22],[36,32],[36,46],[30,52],[25,48],[22,36]],muz.map((c,i)=>fur[Math.min(4,i+1)]),{round:6,seam:0});
  p.limb([[30,46,8.5],[25,53,6],[25,58,4.4]],fur,{round:6});paw(22,59,fur);
  p.limb([[27,22,7],[16,20,5.6],[8,13,4.8]],fur,{round:5});for(const [a,b] of [[2,6],[5,4],[9,4],[12,6]])p.line(a,b,a+1,b+4,claw);
  p.ell(29,10,9,7.6,fur,{round:6});p.ell(35,3.5,3,3,dk,{round:3});p.ell(25,3,3,3,fur,{round:3});p.px([[25,3],[26,4]],dk[1]);
  p.poly([[14,13],[25,13],[24,19],[17,20]],muz,{round:3});p.poly([[13,10],[25,11],[24,17],[14,16]],'#7a1c28');p.poly([[12,6],[18,5],[26,7],[25,12],[13,11]],muz,{round:3});
  p.px([[12,6],[13,6],[12,7],[13,7],[14,6]],INKB);p.px([[14,12],[14,13],[18,12],[21,12],[16,16],[20,16]],'#fff6e4');p.px([[22,6],[23,6]],'#000000');p.px([[21,5],[22,5],[21,6]],'#d8b898');
 }else{ // on all fours, head low
  const o=20;
  p.limb([[24,22+o,6],[25,32+o,4.6],[24,37+o,4]],dk,{round:5});paw(22,38+o,dk);p.limb([[52,24+o,7],[50,32+o,5],[52,37+o,4]],dk,{round:5});paw(50,38+o,dk);
  p.poly([[14,17+o],[19,6+o],[27,1+o],[35,4+o],[45,5+o],[56,9+o],[62,18+o],[61,27+o],[52,31+o],[38,31+o],[24,30+o],[16,26+o]],fur,{round:10});
  p.limb([[56,21+o,7.6],[59,31+o,5.4],[57,37+o,4.4]],fur,{round:6});paw(55,38+o,fur);
  p.limb([[25,16+o,8.4],[19,28+o,6],[17,37+o,4.6]],fur,{round:6});paw(14,38+o,fur);
  p.ell(15,16+o,9,8.4,fur,{round:6});p.ell(21,8+o,3.2,3.2,dk,{round:3});p.ell(12.5,8+o,3.2,3.2,fur,{round:3});p.px([[12,28],[13,29]],dk[1]);
  p.poly([[2,18+o],[5,15+o],[12,15+o],[14,20+o],[11,25+o],[4,25+o],[1,22+o]],muz,{round:4});
  p.px([[2,37],[3,37],[2,38],[3,38],[4,37]],INKB);p.line(3,42,10,42,'#241612',1);p.px([[4,43],[8,43]],'#fff6e4');p.px([[11,33],[12,33]],'#000000');p.px([[10,32],[11,32],[10,33]],'#d8b898');
  p.hair([[25,6+o,4],[31,7+o,4],[37,10+o,4],[44,10+o,4],[51,13+o,4],[34,18+o,4],[41,20+o,4],[47,18+o,4],[24,14+o,4],[28,21+o,4],[57,18+o,4],[36,26+o,3],[45,26+o,3]],.35,1,fur[1]);
  p.hair([[23,5+o,3],[29,4+o,3],[41,7+o,3],[48,9+o,3],[22,18+o,3],[39,15+o,2],[55,16+o,3]],.35,1,fur[4]);}
 if(v.mark)v.mark(p,A);return p.done();}
const INKB='#0b0a12',PLATE=['#2a2e38','#4c5260','#767e8e','#a4acba','#dce2ea'];
const BEARS={
 blackbear:{n:'Mutant Black Bear',k:.56,scene:'marsh',note:'Young and wrong: patchy hide, bone growing out of the shoulder, extra eyes.',c:['#100c10','#1e181e','#30262c','#483a3e','#685458'],d:['#0a080a','#141014','#201a1e','#30262a','#40343a'],
  mark:p=>{p.poly([[24,24],[27,15],[29,24]],['#5a5048','#8a7e70','#c0b4a0','#dcd2c0','#f4ecdc'],{round:2});p.poly([[29,24],[34,17],[34,26]],['#5a5048','#8a7e70','#c0b4a0','#dcd2c0','#f4ecdc'],{round:2});p.poly([[40,30],[48,28],[50,36],[42,38]],['#4a1c24','#742c34','#9c4448','#b85c5c','#d07c78'],{round:3,seam:0});p.px([[14,30],[17,32]],'#000000');p.px([[13,29],[16,31]],'#e8d0a0');}},
 giantbear:{n:'Giant Black Bear',k:.74,scene:'marsh',note:'A plain black bear, much too big.',c:['#0e0d14','#1c1b26','#2e2c3a','#454354','#6a6878'],d:['#08080e','#12121a','#1e1d28','#2e2c3a','#454354']},
 warbear:{n:'Silver War Bear',k:.68,scene:'street',note:'Grey-silver coat in old war barding: head plate and an armoured saddle.',c:['#30343e','#545a68','#808896','#a8b0bc','#d4dae2'],d:['#1e222a','#343842','#4e5460','#6a707e','#888e9a'],m:['#3c3438','#5c5054','#80706e','#a4948e','#c8bab0'],
  mark:p=>{p.poly([[28,22],[38,20],[48,23],[48,37],[42,41],[32,41],[27,35]],['#3a1a1e','#5e2628','#863634','#a84c42','#c86c58'],{round:4});p.line(28,38,47,38,'#d8a848',1).line(29,25,47,26,'#d8a848',1);p.poly([[6,31],[13,26],[19,27],[17,32],[9,35]],PLATE,{round:3});p.line(11,29,17,29,'#d8a848',1);}},
 ironbear:{n:'Iron Bear',k:.7,scene:'marsh',note:'Hide like cast iron: hard plates, rivets, rust in the joints.',c:['#1a1c22','#30343c','#4c525c','#707884','#a4acb8'],d:['#101216','#1e2026','#2e3238','#42464e','#585e68'],m:['#2a2c32','#444850','#646a74','#8a909a','#b4bac4'],
  mark:p=>{for(const P of [[[27,22],[36,21],[37,31],[28,32]],[[38,21],[47,24],[47,34],[39,32]],[[49,26],[58,29],[58,40],[50,38]]])p.poly(P,PLATE.map((c,i)=>['#22262e','#3c424c','#5c6470','#848c98','#b4bcc8'][i]),{round:3});p.px([[29,24],[35,23],[29,30],[35,30],[40,24],[45,26],[40,30],[45,32],[51,28],[56,31],[51,36],[56,38]],'#dce2ea');p.px([[37,28],[38,31],[48,30],[48,35],[37,24],[23,38],[24,40]],'#b05a2c');}},
 silverbear:{n:'Silver Bear',k:.78,hi:1,scene:'snow',note:'Bright silver, huge, and it rears up to strike. Its right paw glows with the dawn (the paw is a Seq 6 ingredient).',c:['#48546a','#7888a0','#acbccc','#d4e0ea','#ffffff'],d:['#2c3446','#48546a','#68768e','#8a9ab0','#acbccc'],m:['#4c4a56','#74707c','#9c98a2','#c0bec6','#e4e2e8'],
  mark:(p,A)=>{const L=A?[[4,10],[7,9],[10,10],[6,12],[9,12],[12,13]]:[[11,57],[14,56],[16,57],[13,58],[17,55]];p.px(L,'#fff0b0');p.px(A?[[3,9],[8,11],[12,11]]:[[10,58],[15,58],[18,57]],'#f0c050');}}};
for(const k in BEARS)NEWART[k]={...BEARS[k],draw:pose=>bearBody(BEARS[k],pose)};
