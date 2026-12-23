// ---- three kinds of thing that had no drawing of their own, and a few materials given the one that fits ----
Object.assign(ICONS,{
 powder:p=>({c:[Cp([4,12.5],[12,12.5],2,2,p.a),Cp([6,10.5],[10,10.5],2.2,2.2,p.a,{z:1}),Cp([8,8],[8,7],1.7,1,p.a,{z:2,lit:.15})],dots:[[7,7,HI],[6,9,p.c],[9,10,p.c],[5,12,p.c],[11,12,p.b],[8,12,p.c],[4,8,p.a],[12,7,p.c],[10,4,p.a],[5,5,p.c]]}),
 ring:p=>({c:[Cp([5,8],[5.8,11.6],1.2,1.2,p.a),Cp([5.8,11.6],[10.2,11.6],1.2,1.2,p.a),Cp([10.2,11.6],[11,8],1.2,1.2,p.a),Cp([11,8],[9.6,6],1.2,1.1,p.a),Cp([5,8],[6.4,6],1.2,1.1,p.a),Cp([8,4.4],[8,4.6],2.3,2,p.c,{z:2,lit:.2})],dots:[[7,3,HI],[4,9,HI],[9,5,p.b]]}),
 leaf:p=>({c:[Cp([8,14],[8,6],.7,.6,STEM),Cp([5,6],[7.5,9],2.1,.9,p.a,{z:1}),Cp([11,6],[8.5,9],2.1,.9,p.a,{z:1}),Cp([8,3],[8,6],1.9,.8,p.a,{z:1}),Cp([8,10.5],[8,10.6],1.5,1.5,'#f0f0e0',{z:2}),Cp([10.4,11.4],[10.5,11.5],1.2,1.2,'#f0f0e0',{z:2})],lines:[[4,5,7,8,p.c],[12,5,9,8,p.c]],dots:[[8,10,HI]]})});
for(const [k,i] of Object.entries({wreckrelic:'charm_',mysticrelic:'charm_',luckcharm:'charm_',shackles:'chain',holysymbol:'pendant',legalcode:'pages'}))if(MATS[k])MATS[k].ic[0]=i;
