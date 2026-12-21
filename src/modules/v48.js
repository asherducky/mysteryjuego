// ===== v48: the Grave Warden, drawn after the concept sheet =====
// long black coat, wide hat, pale mask-like face, lavender tie, gold chain, a grave chain in his hand
MODELS.warden=(u,f)=>{const coat='#16161f',coat2='#262636',skin='#b8bcc8',lav='#8a8ab8',gold='#b08a48',iron='#9a9eb8',c=[],dots=[],lines=[];
 c.push(Cp([18,20],[18,41],5.6,8.4,coat));                                   // long coat
 c.push(Cp([11,18],[25,18],3.4,3.4,coat,{z:1}));                              // shoulders
 c.push(Cp([14,17],[11,25],1.6,1,coat2,{z:2}),Cp([22,17],[25,25],1.6,1,coat2,{z:2})); // lapels
 c.push(Cp([18,12],[18,13],3,3.2,skin,{z:3}));                                // face
 c.push(Cp([13,4],[22,5],3,3,coat,{z:4}),Cp([7,8],[29,8],.7,.7,coat,{z:4}));    // hat crown + brim
 c.push(Cp([11,20],[8,30+f],2,1.6,coat,{z:5}),Cp([7,31+f],[7,31+f],1.6,1.6,skin,{z:6})); // front arm, hand with chain
 c.push(Cp([25,20],[27,30-f],2,1.6,shade(coat,-.1),{z:-1}),Cp([27,31-f],[27,31-f],1.4,1.4,shade(skin,-.15),{z:-1}));
 for(let i=0;i<6;i++){const x=12+i*2.4;c.push(Cp([x,40],[x+(f?1:-1)*(i%2?.8:-.8),45+(i%2)],1.5,.5,i%2?coat2:coat,{z:i%2?-1:0}));} // torn hem
 lines.push([18,16,18,24,lav],[19,16,19,23,shade(lav,-.25)],[15,22,21,24,gold,0],[21,27,22,39,coat2],[15,27,14,39,coat2]);
 dots.push([16,12,'#0e0e12'],[17,12,u.eyec],[20,12,'#0e0e12'],[19,12,u.eyec],[17,15,'#6a6e80'],[18,15,'#6a6e80'],[19,15,'#6a6e80']);
 // the chain: links swinging down from the hand to the ground
 for(let i=0;i<5;i++){const x=6-Math.round(i*.6)+(f&&i%2?1:0),y=34+i*2.6;if(i%2)lines.push([x,y,x,y+2,iron,1],[x+1,y,x+1,y+2,shade(iron,-.4),1]);else lines.push([x-1,y,x-1,y+2,iron,1],[x+2,y,x+2,y+2,shade(iron,-.4),1],[x,y,x+1,y,iron,1],[x,y+2,x+1,y+2,shade(iron,-.4),1]);}
 return {w:32,h:48,lift:0,c,lines,dots};};
SPIRITM.push('warden');CDARK['#16161f']=1;CDARK['#262636']=1;
if(MOBS.warden)MOBS.warden.look={hound:1,model:'warden',col:'#1e1e2a',eyec:'#c0c4ff'};
for(const k in MOBPV)delete MOBPV[k];
