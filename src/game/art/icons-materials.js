// ======================= material and potion icons: one drawing per kind of thing, not one blob for all =======================
const HI='#ffffff',GLASS='#b8c8d8',CORK='#8a6a4a',LEAFC='#4a8a3a',STEM='#3a6a2a';
Object.assign(ICONS,{
 // bottles
 blood:p=>({c:[Cp([8,10.5],[8,12],4,4,GLASS,{lit:.1}),Cp([8,4],[8,7],1.7,2,GLASS),Cp([8,11.5],[8,12.2],3.1,3,p.a,{z:1}),Cp([8,2.5],[8,3],1.6,1.6,CORK,{z:1})],dots:[[6,9,HI],[8,10,p.c],[8,11,p.c],[7,12,p.c],[8,12,p.c],[9,12,p.c],[12,6,p.a],[12,7,p.a]]}),
 tube:p=>({c:[Cp([4.5,12.5],[11.5,4.5],2,2,GLASS,{lit:.1}),Cp([4.6,12.4],[9,7.4],1.2,1.2,p.a,{z:1}),Cp([12,4],[13,2.8],1.7,1.7,CORK,{z:2})],dots:[[5,11,p.c],[7,9,p.c],[9,5,HI]]}),
 jar:p=>({c:[Cp([5.5,8],[10.5,8],2.6,2.6,GLASS,{lit:.1}),Cp([5.5,12],[10.5,12],2.8,2.8,GLASS,{lit:.1}),Cp([5.2,11.6],[10.8,11.6],2.7,2.7,p.a,{z:1}),Cp([5,4],[11,4],1.4,1.4,CORK,{z:1})],dots:[[5,10,p.c],[8,10,p.c],[10,11,p.c],[7,12,p.b],[9,13,p.b],[4,8,HI]]}),
 tears:p=>({c:[Cp([8,12],[8,11],2.6,2.4,p.a,{lit:.15}),Cp([8,10],[8,5],2.2,.3,p.a),Cp([3.5,8.5],[3.5,5.5],1.4,.3,p.c),Cp([12.5,8.5],[12.5,5.5],1.4,.3,p.c)],dots:[[7,11,HI],[7,12,HI]]}),
 oil:p=>({c:[Cp([8,13],[8,9],4.6,2,p.a,{lit:.1}),Cp([8,8],[8,5],1.3,1.3,GLASS),Cp([8,3],[8,3],1.8,1.8,p.d,{z:1})],lines:[[4,12,12,12,p.c]],dots:[[6,11,HI],[7,10,HI]]}),
 // organs
 hrt:p=>({c:[Cp([6,7],[8,12.5],3.6,1.2,p.a),Cp([10.5,7.5],[8,12.5],3.2,1.2,p.a),Cp([7,4.5],[6.5,2],1.3,1.2,p.b,{z:1}),Cp([10,5],[11.5,2.5],1.1,1,p.c,{z:1})],lines:[[8,6,7,11,p.b],[8,8,10,10,p.b]],dots:[[4,6,HI],[5,5,p.c]]}),
 tongue:p=>({c:[Cp([3.5,4.5],[8,6],2,2.4,p.b),Cp([8,6],[9,11],2.6,2.6,p.a,{z:1}),Cp([9,11],[11.5,13.5],2.4,1.3,p.a,{z:1})],lines:[[7,5,9,12,p.b]],dots:[[9,7,p.c],[10,9,p.c],[10,11,p.c]]}),
 brain:p=>({c:[Cp([5.2,7],[5.2,9],3.6,3.4,p.a),Cp([10.8,7],[10.8,9],3.6,3.4,p.a),Cp([8,12],[8.5,14],1.6,1,p.b)],lines:[[8,4,8,11,p.b],[3,7,6,6,p.b],[4,10,7,9,p.b],[10,6,13,7,p.b],[9,9,12,10,p.b]],dots:[[5,5,p.c],[11,5,p.c],[3,9,p.c],[12,8,p.c]]}),
 gland:p=>({c:[Cp([5.5,10],[5.5,10],3.2,3.2,p.a,{lit:.05}),Cp([10.5,10.5],[10.5,10.5],2.9,2.9,p.a),Cp([8,7],[8,2.5],1.2,.8,p.b,{z:1})],dots:[[4,9,HI],[9,9,p.c],[6,12,p.b],[11,12,p.b]]}),
 sac:p=>({c:[Cp([8,11],[8,10],4.8,3.8,p.a,{lit:.05}),Cp([8,6],[8,4],1.6,1.2,p.b),Cp([6,2.5],[10,2.5],1,1,p.b)],lines:[[6,5,10,5,'#c8b890'],[5,10,6,13,p.b],[10,9,11,12,p.b]],dots:[[6,9,HI],[8,8,p.c]]}),
 lungs:p=>({c:[Cp([5,7.5],[4.5,12],1.8,2.6,p.a),Cp([11,7.5],[11.5,12],1.8,2.6,p.a),Cp([8,2],[8,6],1,1,p.c,{z:1}),Cp([8,6],[5.5,8],.8,.7,p.c,{z:1}),Cp([8,6],[10.5,8],.8,.7,p.c,{z:1})],dots:[[4,11,p.c],[5,13,p.b],[11,11,p.c],[12,13,p.b]]}),
 cords:p=>({c:[Cp([8,3],[8,13],3.6,3,p.b),Cp([6,4],[7.2,12],1,.7,p.c,{z:1}),Cp([10,4],[8.8,12],1,.7,p.c,{z:1})],lines:[[8,4,8,12,'#120810']],dots:[[4,6,p.a],[4,9,p.a],[12,6,p.a],[12,9,p.a]]}),
 ear:p=>({c:[Cp([7.5,5.5],[9,6.5],4,3.6,p.a),Cp([9,9],[8,13],2.6,1.4,p.a),Cp([8,6.2],[8.6,7],1.9,1.7,p.b,{z:1})],dots:[[5,4,p.c],[6,3,p.c],[9,7,'#1a0c0c'],[8,8,'#1a0c0c'],[6,13,'#a02020'],[8,15,'#a02020']]}),
 catear:p=>({c:[Cp([8,13],[8,2.5],5,.5,p.a),Cp([8,12.5],[8,6],2.8,.4,'#a86070',{z:1})],dots:[[4,14,p.c],[12,14,p.c],[7,4,p.c]]}),
 comb:p=>({c:[Cp([3.5,13],[13,13],1.8,1.8,p.b),Cp([4,12],[3,6],2,.8,p.a),Cp([7,12],[6.5,2.5],2.2,.9,p.a),Cp([10,12],[10.5,3.5],2.2,.9,p.a),Cp([12.5,12],[13.8,7],1.8,.7,p.a)],dots:[[6,5,p.c],[10,6,p.c],[3,8,p.c],[7,8,p.c]]}),
 nose:p=>({c:[Cp([8,3],[8,9],1.8,3,p.a),Cp([5,11.5],[11,11.5],2.4,2.4,p.a)],dots:[[6,12,'#1a0c0c'],[10,12,'#1a0c0c'],[7,5,p.c],[7,7,p.c]]}),
 skull:p=>({c:[Cp([8,6.5],[8,7],5,4.8,p.a),Cp([8,11],[8,13],2.8,2.4,p.a)],dots:[[5,7,OUT],[6,7,OUT],[5,8,OUT],[6,8,OUT],[10,7,OUT],[11,7,OUT],[10,8,OUT],[11,8,OUT],[8,10,OUT],[7,13,p.b],[9,13,p.b],[5,3,HI]]}),
 head:p=>({c:[Cp([8,8],[8,9],4.8,4.4,p.a),Cp([4.5,4],[3.5,1.5],1.6,.5,p.b),Cp([11.5,4],[12.5,1.5],1.6,.5,p.b)],dots:[[6,8,'#ff5040'],[10,8,'#ff5040'],[7,11,OUT],[8,11,HI],[9,11,OUT],[6,5,p.c]]}),
 spine:p=>{const c=[];for(let i=0;i<5;i++){const x=4+i*2.1,y=13-i*2.5;c.push(Cp([x,y],[x,y],1.7,1.7,i%2?p.c:p.a,{z:i}),Cp([x-1.8,y-1.6],[x+1.8,y+1.6],.6,.6,p.b,{z:-1}));}return {c};},
 skin:p=>({c:[Cp([5,4.5],[11,4],2.6,2.6,p.a),Cp([5,8],[11,9],3,2.8,p.a),Cp([6,12],[9.5,13],2,1.4,p.a)],dots:[[6,6,OUT],[10,6,OUT],[7,10,p.b],[8,10,p.b],[9,10,p.b],[4,4,p.c],[12,11,p.b]]}),
 // hard parts
 horn:p=>({c:[Cp([4.5,13],[8,9.5],2.8,2.2,p.a),Cp([8,9.5],[11,5.5],2.2,1.3,p.a),Cp([11,5.5],[11.5,1.5],1.3,.3,p.c)],lines:[[4,10,7,13,p.b],[6,8,9,11,p.b],[8,6,11,8,p.b]],dots:[[5,11,p.c]]}),
 antlers:p=>({c:[Cp([7,14],[4,7],1.1,.9,p.a),Cp([4,7],[4.5,2],.9,.5,p.a),Cp([5,9],[1.8,6],.8,.4,p.a),Cp([9,14],[12,7],1.1,.9,p.a),Cp([12,7],[11.5,2],.9,.5,p.a),Cp([11,9],[14.2,6],.8,.4,p.a),Cp([8,14.5],[8,14.5],1.6,1.6,p.b)]}),
 fang:p=>({c:[Cp([5,3.5],[6,12.5],2.4,.4,p.a,{lit:.1}),Cp([11,3.5],[10.5,10.5],2,.4,p.a),Cp([3.5,2.5],[12.5,2.5],1.3,1.3,'#a05058',{z:1})],dots:[[4,6,HI]]}),
 claw:p=>({c:[Cp([8,12],[8,12.5],4,3.4,p.b),Cp([5,9],[3.5,3],1.4,.3,p.a,{z:1}),Cp([8,8],[8,1.5],1.5,.3,p.a,{z:1}),Cp([11,9],[12.5,3],1.4,.3,p.a,{z:1})],dots:[[7,6,HI],[4,7,HI]]}),
 paw:p=>({c:[Cp([8,11.5],[8,11],4,3.6,p.a),Cp([3.5,7],[3.5,6.5],1.5,1.4,p.a),Cp([6.5,4.5],[6.5,4],1.6,1.4,p.a),Cp([10,4.5],[10,4],1.6,1.4,p.a),Cp([12.8,7],[12.8,6.5],1.5,1.4,p.a),Cp([8,12],[8,11.5],2,1.6,p.b,{z:1})],dots:[[3,4,HI],[6,2,HI],[10,2,HI],[13,4,HI]]}),
 fingr:p=>({c:[Cp([5,13],[7.5,8.5],1.9,1.7,p.a),Cp([7.5,8.5],[11.5,4],1.7,1.2,p.a),Cp([4,14],[4,14],1.4,1.4,'#8a2020',{z:1})],lines:[[6,7,9,10,p.b]],dots:[[12,3,HI],[11,3,HI],[12,4,HI]]}),
 ribs:p=>({c:[Cp([8,2],[8,13],1.2,.8,p.a,{z:1}),Cp([8,4],[3,6],.8,.8,p.a),Cp([3,6],[4,9],.8,.4,p.a),Cp([8,4],[13,6],.8,.8,p.a),Cp([13,6],[12,9],.8,.4,p.a),Cp([8,8],[4.5,11],.8,.4,p.a),Cp([8,8],[11.5,11],.8,.4,p.a)]}),
 scale_:p=>({c:[Cp([8,5],[8,10],4.6,1.2,p.a,{lit:.1}),Cp([4.5,10],[4.5,12.5],2.4,.6,p.b,{z:-1}),Cp([11.5,10],[11.5,12.5],2.4,.6,p.b,{z:-1})],lines:[[8,3,8,11,p.b],[5,4,7,9,p.c]],dots:[[6,3,HI]]}),
 shell:p=>({c:[Cp([8,11],[8,8],5.4,3.6,p.a),Cp([5,13.5],[11,13.5],1.3,1.3,p.b,{z:1})],lines:[[8,5,8,12,p.b],[5,7,6,12,p.b],[11,7,10,12,p.b]],dots:[[6,6,HI]]}),
 conch:p=>({c:[Cp([7,9.5],[8,10],4.4,3.6,p.a),Cp([10,6],[13,2.5],2.4,.4,p.c),Cp([6,11],[4.5,13],2,1,'#e0a0a0',{z:1})],lines:[[8,6,11,8,p.b],[10,4,12,6,p.b]],dots:[[5,11,OUT],[6,11,HI],[7,12,HI],[5,8,p.c]]}),
 arrows:p=>({c:[Cp([3,14],[12,4],.6,.6,p.a),Cp([6,14.5],[13.5,6],.6,.6,p.a),Cp([12,4],[13.5,2],1.2,.2,STEEL,{z:1}),Cp([13.2,6.2],[14.8,4.2],1.2,.2,STEEL,{z:1})],dots:[[2,13,'#c8c0b0'],[3,12,'#c8c0b0'],[5,14,'#a03030'],[6,12,'#a03030']]}),
 gavel:p=>({c:[Cp([3,14],[8,8.5],1,1,p.a),Cp([6.5,4.5],[12,9.5],2.4,2.4,p.a,{z:1})],lines:[[6,6,8,3,GOLD],[11,11,13,8,GOLD]]}),
 // plants and hair
 flower:p=>{const c=[Cp([8,15],[8,8],.7,.7,STEM),Cp([8,13],[4.5,11],1.3,.4,LEAFC)];for(let i=0;i<5;i++){const a=i/5*6.283-1.57;c.push(Cp([8+Math.cos(a)*1.4,5.5+Math.sin(a)*1.4],[8+Math.cos(a)*3.4,5.5+Math.sin(a)*3.4],1.3,1.6,p.a,{z:1}));}c.push(Cp([8,5.5],[8,5.5],1.3,1.3,p.d,{z:2}));return {c};},
 rose_:p=>({c:[Cp([8,15],[8,8],.7,.7,STEM),Cp([8,12],[11.5,10],1.3,.4,LEAFC),Cp([8,5],[8,5.5],3.8,3.4,p.a,{z:1})],lines:[[6,4,9,3,p.b],[9,3,10,6,p.b],[6,6,9,7,p.b]],dots:[[7,5,p.c],[6,3,p.c],[7,11,STEM],[9,13,STEM]]}),
 bellf:p=>({c:[Cp([4,14],[7,5],.7,.7,STEM),Cp([7,5],[11,3.5],.7,.7,STEM),Cp([11,5],[11,8.5],1.4,3,p.a,{z:1}),Cp([5.5,8],[5,10.5],1,2.2,p.a,{z:1})],dots:[[11,11,HI],[5,13,HI],[10,6,p.c],[9,9,p.b],[13,9,p.b]]}),
 sunfl:p=>{const c=[Cp([8,15],[8,9],.7,.7,STEM)];for(let i=0;i<8;i++){const a=i/8*6.283;c.push(Cp([8,6],[8+Math.cos(a)*4.6,6+Math.sin(a)*4.4],1.3,.8,p.a));}c.push(Cp([8,6],[8,6],2.4,2.4,'#5a3a1a',{z:1}));return {c,dots:[[7,5,p.c],[9,6,p.c]]};},
 root:p=>({c:[Cp([8,2],[8,7],2,1.8,p.a),Cp([8,7],[4,14],1.6,.4,p.a),Cp([8,7],[8.5,15],1.4,.3,p.b),Cp([8,7],[12.5,13],1.5,.4,p.a),Cp([5.5,11],[2,12],.8,.3,p.b),Cp([11,10.5],[14.5,10],.8,.3,p.b)],dots:[[7,3,p.c],[7,5,p.c]]}),
 fruit:p=>({c:[Cp([8,10],[8,10],4.6,4.4,p.a,{lit:.05}),Cp([8,6],[9,2.5],.7,.6,'#5a3a22',{z:1}),Cp([9.5,4],[13,3],1.4,.4,LEAFC,{z:1})],dots:[[6,8,HI],[5,9,p.c],[10,13,p.b],[11,12,p.b]]}),
 nut:p=>({c:[Cp([8,8.5],[8,9.5],4.8,4.4,p.a)],lines:[[8,4,8,14,p.b],[5,6,5,11,p.b],[11,6,11,11,p.b]],dots:[[6,6,p.c],[9,7,p.c],[6,10,p.c],[8,3,p.b]]}),
 shroom:p=>({c:[Cp([8,8],[8,14],1.8,2.2,'#d8ccb4'),Cp([4,7],[12,7],2.2,2.2,p.a,{z:1}),Cp([8,4.5],[8,5],2.8,3,p.a,{z:1})],dots:[[6,4,p.c],[9,5,p.c],[5,7,p.c],[11,7,p.c],[7,11,OUT],[9,11,OUT],[8,13,OUT]]}),
 grass:p=>({c:[Cp([6,15],[3,5],.9,.2,p.a),Cp([7.5,15],[7,2],1,.2,p.c,{z:1}),Cp([9,15],[11,4],1,.2,p.a),Cp([10,15],[14,8],.9,.2,p.b),Cp([5.5,15],[1.8,9.5],.8,.2,p.b)]}),
 vine_:p=>({c:[Cp([3,14],[6,9],.9,.9,p.a),Cp([6,9],[11,8],.9,.9,p.a),Cp([11,8],[9,3],.9,.6,p.a),Cp([5,11],[2,8],1.4,.3,LEAFC,{z:1}),Cp([9,8],[12,12],1.5,.3,LEAFC,{z:1}),Cp([10,5],[13.5,4],1.4,.3,LEAFC,{z:1})],dots:[[9,2,p.c]]}),
 feather:p=>({c:[Cp([5,11.5],[11.5,3.5],2.3,1.5,p.a),Cp([11,4.5],[13.5,1.8],1.6,.3,p.c)],lines:[[2,15,12,3,'#e0d8c8',1],[5,9,7,9,p.b],[9,10,8,8,p.b],[8,6,10,6,p.b]]}),
 hairs:p=>({c:[Cp([5,3],[4,14],1,.4,p.a),Cp([7,3],[7.5,15],1,.4,p.b),Cp([9,3],[10,14],1,.4,p.a),Cp([11,3],[13,13],1,.4,p.b),Cp([4.5,3.5],[11.5,3.5],1.4,1.4,p.d,{z:1})],dots:[[5,8,p.c],[9,9,p.c]]}),
 tail:p=>({c:[Cp([3,13.5],[8,12.5],1.5,1.6,p.a),Cp([8,12.5],[11,8],1.6,1.8,p.a),Cp([11,8],[9.5,3.5],2.2,1,p.c)],lines:[[6,11,6,14,p.b],[9,9,12,11,p.b]],dots:[[3,13,'#a03030']]}),
 // paper, cloth, tools
 scroll_:p=>({c:[Cp([5,4],[5,12],2.6,2.6,p.a,{flat:0}),Cp([11,4],[11,12],2.6,2.6,p.a),Cp([3.5,2.5],[12.5,2.5],1.3,1.3,p.b,{z:1}),Cp([3.5,13.5],[12.5,13.5],1.3,1.3,p.b,{z:1})],lines:[[5,6,11,6,p.b],[5,8,10,8,p.b],[5,10,11,10,p.b]]}),
 pages:p=>({c:[Cp([5,5],[5,12],2.6,2.6,p.b),Cp([10,5],[10,12],2.8,2.8,p.a,{z:1}),Cp([7.5,5],[7.5,12],2.4,2.4,p.a,{z:1})],lines:[[7,5,11,5,'#4a3a2a'],[7,7,12,7,'#4a3a2a'],[7,9,10,9,'#4a3a2a'],[7,11,12,11,'#4a3a2a']]}),
 chart:p=>({c:[Cp([4,4.5],[4,11.5],2.4,2.4,'#1c2448'),Cp([12,4.5],[12,11.5],2.4,2.4,'#1c2448'),Cp([8,4.5],[8,11.5],3,3,'#1c2448')],lines:[[4,5,8,8,p.a],[8,8,12,5,p.a],[8,8,9,12,p.a]],dots:[[4,5,HI],[8,8,HI],[12,5,HI],[9,12,HI],[5,11,p.c],[12,10,p.c]]}),
 letter:p=>({c:[Cp([4,5.5],[12,5.5],2.4,2.4,p.a),Cp([4,10.5],[12,10.5],2.4,2.4,p.a)],lines:[[2,4,8,9,p.b],[14,4,8,9,p.b]],dots:[[8,9,'#c02030'],[7,9,'#c02030'],[8,10,'#c02030'],[7,10,'#901020']]}),
 cloth:p=>({c:[Cp([4,4],[12,4],2.4,2.4,p.a),Cp([4,5],[3.5,13],2,1.6,p.a),Cp([8,5],[8,13.5],2.4,1.6,p.b),Cp([12,5],[12.5,12],2,1.4,p.a)],lines:[[6,4,6,13,p.b],[10,4,10,12,p.b]],dots:[[5,8,'#6a4a3a'],[11,9,'#6a4a3a']]}),
 whip_:p=>{const c=[Cp([2.5,14],[6,11],1.4,1.2,p.d)];for(let i=0;i<9;i++){const a=i/9*6.283,b=(i+1)/9*6.283;c.push(Cp([9+Math.cos(a)*4,7+Math.sin(a)*4],[9+Math.cos(b)*4,7+Math.sin(b)*4],.8,.8,p.a));}return {c,dots:[[13,12,p.a],[14,13,p.a]]};},
 lens:p=>({c:[Cp([5.5,6],[5.5,6],4,4,GOLD),Cp([5.5,6],[5.5,6],2.8,2.8,p.a,{z:1,flat:1}),Cp([11,11],[11,11],3.6,3.6,GOLD,{z:2}),Cp([11,11],[11,11],2.4,2.4,p.c,{z:3,flat:1})],dots:[[4,5,HI],[10,10,HI]]}),
 // stones
 gem:p=>({c:[Cp([4.5,5.5],[11.5,5.5],2.4,2.4,p.a,{lit:.1}),Cp([8,7],[8,14],4.6,.3,p.a)],lines:[[3,6,13,6,p.c],[6,6,8,13,p.b],[10,6,8,13,p.b]],dots:[[5,4,HI],[6,4,HI]]}),
 ore:p=>({c:[Cp([5.5,10.5],[6,11],4,3.4,p.b),Cp([10.5,9],[11,11],3.8,3.2,p.a),Cp([8,6],[8,6],2.8,2.8,p.a)],lines:[[8,4,10,8,p.c],[4,9,7,12,p.a]],dots:[[7,5,HI],[11,8,HI],[5,10,p.c]]}),
 shard:p=>({c:[Cp([8,14],[10.5,2],2.8,.2,p.a,{lit:.1}),Cp([5,13.5],[3,7],1.8,.2,p.b)],lines:[[8,13,10,4,p.c]],dots:[[9,7,HI],[13,10,p.a],[13,11,p.b]]}),
 cluster:p=>({c:[Cp([8,14],[8,2.5],2.2,.3,p.a,{lit:.1,z:1}),Cp([6,14],[2.5,6],1.7,.3,p.b),Cp([10,14],[13.5,6],1.7,.3,p.b),Cp([4,14],[12,14],1.3,1.3,shade(p.a,-.5),{z:2})],dots:[[7,6,HI],[4,9,p.c],[12,9,p.c]]}),
 // spirits and cores
 wisp:p=>({c:[Cp([8,10],[8,10.5],4.2,3.8,p.a,{lit:.1}),Cp([8,7],[11,1.8],2.8,.2,p.a),Cp([5,8],[4,4],1.8,.2,p.b)],dots:[[6,10,OUT],[10,10,OUT],[6,9,OUT],[10,9,OUT],[8,13,OUT],[8,7,p.c]]}),
 core:p=>({c:[Cp([8,8],[8,8],5.6,5.6,p.b),Cp([8,8],[8,8],3.2,3.2,p.a,{z:1,lit:.2}),Cp([8,8],[8,8],1.3,1.3,HI,{z:2,flat:1})],lines:[[3,5,5,7,p.a],[13,5,11,7,p.a],[4,12,6,10,p.a],[12,12,10,10,p.a]]}),
 shade_:p=>({c:[Cp([8,5],[8,6],3.2,3.4,p.a),Cp([8,8],[8,14],3.6,5,p.a)],dots:[[7,5,'#ff5070'],[9,5,'#ff5070'],[4,15,p.b],[8,12,p.c],[6,10,p.c],[10,11,p.c]]}),
 egg:p=>({c:[Cp([8,10],[8,6.5],4.6,3,p.a,{lit:.08})],lines:[[4,9,12,8,p.b],[4,12,12,11,p.c]],dots:[[6,6,HI],[9,6,p.c],[7,10,p.d],[10,10,p.d]]}),
 nest:p=>({c:[Cp([3.5,11],[12.5,11],2.8,2.8,'#5a4a3a'),Cp([6,8],[6,8],1.9,1.9,p.a,{z:1,lit:.2}),Cp([10,8],[10,8],1.9,1.9,p.c,{z:1,lit:.2})],lines:[[2,11,13,13,'#8a7458'],[3,13,14,10,'#3a2e22']]}),
 spark:p=>({c:[Cp([8,8],[8,1.5],1.4,.1,p.a),Cp([8,8],[8,14.5],1.4,.1,p.a),Cp([8,8],[1.5,8],1.4,.1,p.a),Cp([8,8],[14.5,8],1.4,.1,p.a),Cp([8,8],[8,8],2.4,2.4,HI,{z:1,flat:1})],dots:[[4,4,p.c],[12,4,p.c],[4,12,p.c],[12,12,p.c]]}),
 // small creatures
 worm:p=>({c:[Cp([3,12],[6,9],1.6,1.9,p.a),Cp([6,9],[10,11],1.9,1.9,p.a),Cp([10,11],[12.5,5.5],1.9,1.9,p.a)],lines:[[5,8,6,11,p.b],[8,9,8,12,p.b],[10,8,13,9,p.b]],dots:[[12,4,OUT],[14,4,OUT],[13,2,p.c]]}),
 larva:p=>({c:[Cp([4,6],[7,5],1.7,1.9,p.a),Cp([7,5],[9,6],1.9,1.4,p.a),Cp([6,11],[10,12],1.9,2,p.c),Cp([10,12],[12.5,10.5],2,1.4,p.c)],dots:[[4,6,OUT],[6,6,p.b],[8,5,p.b],[13,10,OUT],[7,11,p.b],[9,12,p.b],[13,4,p.a],[14,5,p.a]]}),
 moth:p=>({c:[Cp([8,4],[8,12],1.2,.9,p.b,{z:1}),Cp([7,6],[3,4],2,2.6,p.a),Cp([9,6],[13,4],2,2.6,p.a),Cp([7,9],[4,12],1.6,1.8,p.c),Cp([9,9],[12,12],1.6,1.8,p.c)],dots:[[3,4,OUT],[13,4,OUT],[7,1,p.b],[9,1,p.b]]}),
 frog:p=>({c:[Cp([8,10],[8,10.5],4.4,3.6,p.a),Cp([5,6],[5,6],1.7,1.7,p.a),Cp([11,6],[11,6],1.7,1.7,p.a),Cp([3.5,12],[2.5,14],1.4,1,p.b),Cp([12.5,12],[13.5,14],1.4,1,p.b)],dots:[[5,5,'#e0c040'],[11,5,'#e0c040'],[7,9,OUT],[10,11,OUT],[6,12,OUT]]}),
 bat:p=>({c:[Cp([8,7],[8,10],2,1.6,p.a,{z:1}),Cp([7,8],[1.5,5],1.8,.5,p.b),Cp([9,8],[14.5,5],1.8,.5,p.b),Cp([5,9],[3,12],1.2,.2,p.b),Cp([11,9],[13,12],1.2,.2,p.b),Cp([6.8,5],[6.4,3],.7,.2,p.a,{z:1}),Cp([9.2,5],[9.6,3],.7,.2,p.a,{z:1})],dots:[[7,6,'#ff4040'],[9,6,'#ff4040']]}),
 doll_:p=>({c:[Cp([8,4.5],[8,4.5],2.6,2.6,'#c8a860'),Cp([8,8],[8,14],1.2,1,'#8a6a3a'),Cp([2.5,8],[13.5,8],1.1,1.1,p.a,{z:1}),Cp([8,9],[8,11],2,2.4,p.a,{z:1})],dots:[[7,4,OUT],[9,4,OUT],[2,10,'#c8a860'],[14,10,'#c8a860'],[8,1,'#8a6a3a']]}),
 eyes:p=>({c:[Cp([4.6,6],[4.6,6],3.4,3.4,'#e8e4dc'),Cp([11,10.5],[11,10.5],3.4,3.4,'#e8e4dc'),Cp([4.6,6],[4.6,6],2.4,2.4,p.a,{z:1,flat:1}),Cp([11,10.5],[11,10.5],2.4,2.4,p.a,{z:1,flat:1})],dots:[[4,6,OUT],[11,10,OUT],[4,5,OUT],[11,11,OUT],[3,4,HI],[10,8,HI],[8,14,'#c05050'],[1,8,'#c05050']]}),
 slit:p=>({c:[Cp([8,8],[8,8],5.8,5.8,p.a),Cp([8,4.5],[8,11.5],1,1,OUT,{z:1,flat:1})],lines:[[4,6,6,8,p.c],[12,6,10,8,p.c],[4,11,6,9,p.b],[12,11,10,9,p.b]],dots:[[5,4,HI],[13,13,'#c05050']]}),
 facets:p=>{const c=[Cp([8,8],[8,8],6,6,p.b)];for(const [x,y] of [[8,4.5],[5,6.5],[11,6.5],[8,8.5],[5,10.5],[11,10.5],[8,12.2]])c.push(Cp([x,y],[x,y],1.5,1.5,p.a,{z:1,lit:.15}));return {c,dots:[[8,4,HI],[5,6,HI],[11,6,HI]]};},
 // supplies
 bandage_:p=>({c:[Cp([6.5,8],[9,8],4.6,4.6,p.a),Cp([6.5,8],[6.5,8],1.8,1.8,p.b,{z:1}),Cp([10,12],[14,13],1.2,1.2,p.a)],dots:[[6,8,OUT],[7,8,OUT],[10,6,'#c03030'],[11,6,'#c03030'],[11,5,'#c03030'],[11,7,'#c03030'],[12,6,'#c03030']]}),
 candle_:p=>({c:[Cp([8,8],[8,13],2.2,2.4,'#efe6cc'),Cp([5,14.5],[11,14.5],1.1,1.1,p.d,{z:1}),Cp([8,4.8],[8,1.5],1.5,.1,'#ffb040',{z:1,lit:.3})],dots:[[8,4,'#fff6c0'],[8,6,OUT],[6,9,HI],[10,10,'#c8bc98']]}),
 charm_:p=>({c:[Cp([8,3.5],[8,12.5],3,3,'#d8cca8',{flat:1})],lines:[[8,2,8,13,p.a],[6,4,10,4,p.a],[6,7,10,9,p.a],[10,7,6,9,p.a],[6,12,10,12,p.a]],dots:[[8,5,'#a02040'],[8,14,'#a02040']]}),
 tonic:p=>({c:[Cp([8,12],[8,8],3.4,2.4,p.a,{lit:.15}),Cp([8,6],[8,4],1.2,1.2,GLASS),Cp([8,2.5],[8,2.5],1.4,1.4,CORK,{z:1})],dots:[[7,9,HI],[8,11,HI],[9,12,p.c],[7,13,p.c],[11,4,p.a],[4,5,p.a]]}),
 draught:p=>({c:[Cp([5,9],[11,9],3,3,GLASS),Cp([5,11],[11,11],2.4,2.4,p.a,{z:1}),Cp([12.5,7],[14,9.5],.8,.8,GLASS),Cp([4,6],[12,6],.8,.8,p.c,{z:1})],dots:[[6,4,p.a],[8,2,p.a],[10,3,p.a],[5,9,HI]]}),
 fireoil:p=>({c:[Cp([8,12],[8,10],3.8,3,'#6a4a2a'),Cp([8,8],[8,6.5],1.2,1.2,'#e0d8c0'),Cp([8,5.5],[9,1.5],1.8,.2,p.a,{z:1}),Cp([8,5.5],[8.4,3.5],.9,.2,'#ffe080',{z:2,flat:1})],dots:[[6,10,'#b08050'],[6,11,'#b08050']]}),
 silverdust:p=>({c:[Cp([6.5,11.5],[7,11],4,3.4,'#4a4458'),Cp([8,7],[9,5.5],1.4,1.8,'#4a4458')],lines:[[6,8,10,8,GOLD]],dots:[[11,4,HI],[13,3,p.a],[12,6,p.a],[14,6,HI],[10,2,p.a],[13,9,HI],[6,11,p.a],[7,12,p.a]]})});
// ---- which drawing each material uses ----
const MSHAPE={blood:'lavos blackfish marlin hedgehog abyssblood snowblood mazeblood hunterblood baboonblood wolfblood illblood',tube:'rabbit panther jimson citron',jar:'turtleshell tombdust specterpowder paperashes furnaceash wraithdust ghostpowder lakedust',tears:'eyetears dissspirit',oil:'eyepus shepherdpus starpus spiderpoison pungentoil spiderlily',
 hrt:'dolphin ravenheart honeyguide turtleheart burrowheart catheart catcherheart wolfheart ratheart bearheart apeheart treantheart',tongue:'parrot mazetongue huntertongue',brain:'sphinx sphinxbrain asmannbrain madmanbrain starbrain keeperbrain snowbrain',gland:'salamander salgland sharkpit huntergland mindgland silkgland',sac:'ink bladder spiriteater prowlersac snakegall',lungs:'alveoli',cords:'vocal sirenthroat',ear:'traitorear apeear guardears',catear:'catear',nose:'baboonnose',comb:'roostercomb',
 skull:'sleeperskull wandererskull',head:'batface childhead',spine:'ironspine ruinspine',skin:'maneskin feudalscalp',horn:'goathorn rhinohorn bloodhorn snakehorn stonespikes',antlers:'antler',fang:'fang',claw:'wolfclaw',paw:'ironpaw silverpaw warbearpaw catpaw',fingr:'wfinger',ribs:'warbird dawnbreast lichbone',bone:'falconbone',scale_:'scale dragonscale',shell:'turtlecrystal tideshell',conch:'conch',arrows:'arrows',gavel:'gavel',
 flower:'mbflower weepflower corpseflower breathgrass_',rose_:'rose bloodrose',bellf:'bell pitcher',sunfl:'sunflower goldsunflower',root:'lily treantroot shadowroot elderroots',fruit:'eldersfruit radiance wisdomfruit chimefruit olive',nut:'chestnut walnut',shroom:'blackshroom poisonshroom fleshfungus',grass:'madgrass breathgrass',vine_:'vine',feather:'serpentfeather grayfeather falconfeather pactfeather crowfeather falconfeathers harpyfeather',hairs:'succubushair',tail:'goattail tigertail lambtail',
 scroll_:'skinscroll',pages:'oldpages',chart:'starmap starchart',letter:'designation',cloth:'shroud',whip_:'oldwhip',lens:'lenses',gem:'sapphire amethyst opal onyx tourmaline celestine agate_',ore:'meteor sirenrock brilliance whiterock marsh lavoscrys',shard:'cursedcrystal wraithcurse specterfrag clothcrystal libshadow tombshadow shepherdcrystal cannabis',cluster:'star illusion jellycluster gargcore mindcrystal destiny swcrystal thousandcore',
 wisp:'depravedspirit lichsoul specterattach maddream',core:'candlecore magmacore stonecore',shade_:'nshadow skinshadow deathshadow',egg:'agate',nest:'spiritnest',spark:'fairyspark furnacetinder',worm:'gemworm shadowworm siskun threadworm',larva:'larvae',moth:'insectadult',frog:'blackfrog',bat:'darkbat',doll_:'scarecrow',eyes:'owleye dragoneye gargeyes condoreye succubuseyes elephanteyes blackbeareyes wormeyes',slit:'evileye spiriteye',facets:'spidereyes',
 bandage_:'bandage',candle_:'candle',charm_:'charmpaper'};
for(const [s,l] of Object.entries(MSHAPE))for(const k of l.split(' '))if(MATS[k])MATS[k].ic=[s,MATS[k].ic[1]];
// very dark things get a readable tone; the outline does the rest
const lumOf=c=>{const n=parseInt(hexOf(String(c)).slice(1),16);return ((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11);};
for(const m of Object.values(MATS))if(m.ic&&typeof m.ic[1]==='string'&&lumOf(m.ic[1])<62)m.ic=[m.ic[0],{a:hexOf(shade(m.ic[1],.2)),b:m.ic[1],c:hexOf(shade(m.ic[1],.5)),d:GOLD}];
// ---- pathways: a 5x5 mark each, carried by their potions and Characteristics ----
const PMARK={fool:'.###.#...###.###...#.###.',red:'..#..#.#.######.###..###.',vis:'.....' +'.###.##.##.###......',tyrant:'...#...#...####...#...#..',dark:'.##..#.....#.....#..#.##.',door:'.###..#.#..#.#..#.##.###.',error:'##.##.#.#....#...#.#.##.##',sun:'#.#.#.###.#####.###.#.#.#',dem:'.###..###...#...###...#..',hermit:'..#.. .###.#####.###...#..'.replace(' ',''),para:'#.#.#.###.##.##.###.#.#.#',hang:'#####..#....#...###...#..',emp:'#.#.##.#.######.###.#####',giant:'..#....#....#...###...#..',death:'.###.#.#.#####..###..#.#.',just:'..#..######.#.###.##..#..'};
const markDots=(p,x0,y0,col)=>[...(PMARK[p]||PMARK.sun)].slice(0,25).map((c,i)=>c==='#'?[x0+i%5,y0+(i/5|0),col]:null).filter(Boolean);
const BOTTLE={9:q=>({c:[Cp([8,10],[8,10.5],5,5,q),Cp([8,3.5],[8,5],1.5,1.6,GLASS),Cp([8,2],[8,2.3],1.5,1.5,CORK,{z:1})]}),
 8:q=>({c:[Cp([6.5,8],[6.5,12.5],3,3,q),Cp([9.5,8],[9.5,12.5],3,3,q),Cp([8,3],[8,5],1.3,1.6,GLASS),Cp([8,1.6],[8,2],1.6,1.6,CORK,{z:1})]}),
 7:q=>({c:[Cp([8,13],[8,8],5.4,3.6,q),Cp([8,3],[8,6],1.3,1.5,GLASS),Cp([5.5,2],[10.5,2],1,1,STEEL,{z:1})]}),
 6:q=>({c:[Cp([8,10],[8,10.5],5,4.8,q),Cp([2,6],[3.6,9],.8,1,GOLD),Cp([14,6],[12.4,9],.8,1,GOLD),Cp([8,3.5],[8,5],1.4,1.6,GLASS),Cp([8,1.8],[8,2],1.7,1.5,GOLD,{z:1})]}),
 5:q=>({c:[Cp([8,9.5],[8,10.5],5.2,5,q),Cp([4,15],[12,15],1,1,GOLD,{z:1}),Cp([8,4],[8,5],1.6,1.8,GOLD),Cp([5.8,3],[5.4,1],.8,.3,GOLD,{z:1}),Cp([8,3],[8,.5],.9,.3,GOLD,{z:1}),Cp([10.2,3],[10.6,1],.8,.3,GOLD,{z:1})]})};
for(const p of PK){const e=PATHS[p].eye,deep=shade(e,-.12),ink=lumOf(e)>150?'#1a1420':'#fff6e0';
 for(const s of [9,8,7,6,5]){ICONS['potion_'+p+s]=()=>{const d=BOTTLE[s](deep);return {...d,dots:[...markDots(p,6,8,ink),[4,8,HI],[4,9,HI]]};};
  const k='c_'+p+s;ICONS[k]=()=>({c:[Cp([8,8],[8,3.2],5.6,2.2,shade(e,.05),{lit:.15}),Cp([8,8.5],[8,13],5.4,2,shade(e,-.12))],lines:s<=6?[[2,8,5,4,shade(e,.3)],[14,8,11,4,shade(e,.3)]]:[],dots:[...markDots(p,6,6,ink),[6,3,HI],[5,4,HI],...(s<=7?[[8,14,GOLD],[7,14,GOLD],[9,14,GOLD]]:[]),...(s<=5?[[8,1,GOLD],[1,8,GOLD],[15,8,GOLD]]:[])]});
  if(MATS[k])MATS[k].ic=[k,e];}}
