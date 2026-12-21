// ---- women's looks: their own hair and hats, a cut that doesn't read as a man's ----
const MHAIR=['short','long'],FHAIR=['long','bun','braid','curls','updo'],MHATS=HATS2,FHATS=['none','bonnet','minitop','veil','wide'];
const _pCreate2=pCreate;
pCreate=function(){const L=CC.look;if(L.fem){if(!FHAIR.includes(L.hs))L.hs='long';if(!FHATS.includes(L.hat))L.hat='bonnet';}else{if(!MHAIR.includes(L.hs||'short'))L.hs='short';if(!MHATS.includes(L.hat))L.hat='bowler';}
 let h=_pCreate2();const hair=(L.fem?FHAIR:MHAIR),hats=(L.fem?FHATS:MHATS);
 h=h.replace(/(<h3>Hair style<\/h3>)[^]*?(<h3>Coat<\/h3>)/,(_,a,b)=>a+hair.map(s=>`<span class="opt ${L.hs===s?'on':''}" onclick="CC.look.hs='${s}';page()">${s}</span>`).join('')+b);
 h=h.replace(/(<h3>Hat<\/h3>)[^]*?(<h3>Coat length)/,(_,a,b)=>a+hats.map(x=>`<span class="opt ${L.hat===x?'on':''}" onclick="CC.look.hat='${x}';page()">${({minitop:'small top hat',wide:L.fem?'feather hat':'wide',none:'no hat'})[x]||x}</span>`).join('')+b);
 if(L.fem){L.long=0;const o=L.outfit||'dress';h=h.replace(/<h3>Coat length<\/h3>[^]*?(<h3>Hair<\/h3>)/,`<h3>Outfit</h3>${[['dress','dress'],['suit','coat & trousers']].map(([k,n])=>`<span class="opt ${o===k?'on':''}" onclick="CC.look.outfit='${k}';page()">${n}</span>`).join('')}$1`);}
 return h.replace('<h3>Coat</h3>',`<h3>${L.fem&&L.outfit!=='suit'?'Dress':'Coat'}</h3>`);};
const v9bPerson=person;
person=function(u,sil){v9bPerson(u,sil);if(u.model||!u.coat||u.hound||!u.fem)return;
 const p=PX,ps=pose(u),f=u.flip?-1:1,x=u.x+ps.ox,bob=Math.round((Math.sin(t*2.2+u.x)+1)*.5)*p/3,top=u.y-bob+(ps.crouch||0),cy=top-20*p,hy=cy-7*p,C=c=>ps.white?'#f4efe4':sil?'#07060a':c;
 const fa=u.fadeA==null?1:u.fadeA,ga=CX.globalAlpha;if(fa<1)CX.globalAlpha=ga*fa;
 // puffed shoulders, lace collar, cinched waist, lashes and lips
 rect(x-6*p,cy,2*p,2*p,C(shade(u.coat,.1)));rect(x+4*p,cy,2*p,2*p,C(shade(u.coat,.1)));
 if(!sil){rect(x-2*p,cy-p,4*p,p,'#f4efe4');rect(x-p,cy,2*p,p,'#e8e2d4');rect(x-4*p,cy+7*p,8*p,p,shade(u.trim,-.1));rect(x-p,cy+7*p,2*p,p,u.trim);
  const ex=x+(f>0?0:-2*p);rect(ex,hy+2*p,p,p/2,'#0b0a0f');rect(ex+2*p,hy+2*p,p,p/2,'#0b0a0f');rect(x+(f>0?p/2:-1.5*p),hy+5*p,p,p/2,'#a04050');}
 const hc=C(u.hair),hs=u.hs||'long';
 if(u.hat!=='veil'&&u.hat!=='bonnet'){
  if(hs==='curls'){for(const s of [-1,1]){rect(x+s*3.5*p-p,hy+p,2*p,2*p,hc);rect(x+s*3.5*p-p,hy+3.5*p,2*p,2*p,hc);rect(x+s*3.5*p-p,hy+6*p,2*p,2*p,hc);}if(!sil)rect(x-3.5*p,hy+p,p,p,shade(u.hair,.25));}
  if(hs==='updo'&&(!u.hat||u.hat==='none')){rect(x-2*p,hy-4*p,4*p,4*p,hc);rect(x-p,hy-5*p,2*p,p,hc);if(!sil)rect(x-p,hy-4*p,p,p,shade(u.hair,.25));rect(x+p,hy-3*p,p,p,C('#c9a24a'));}}
 if(u.hat==='minitop'){const hc2=C('#15131a');rect(x-3*p,hy-p,6*p,p,hc2);rect(x-2*p,hy-4*p,4*p,3*p,hc2);rect(x-2*p,hy-2*p,4*p,p,C(u.trim));if(!sil)rect(x+2*p,hy-2*p,2*p,p,shade(u.trim,.2));}
 if(u.hat==='veil'){const hc2=C('#15131a');rect(x-4*p,hy-p,8*p,p,hc2);rect(x-3*p,hy-3*p,6*p,2*p,hc2);if(!sil){CX.save();CX.globalAlpha*=.55;for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i+j)%2===0)rect(x-3*p+i*p,hy+j*p,p,p,'#0b0a0f');CX.restore();}
  rect(back(x,f,p),hy+p,p,7*p,hc);}
 if(u.hat==='wide'&&!sil){rect(x+f*3*p,hy-5*p,p,3*p,'#e8e2d4');rect(x+f*4*p,hy-6*p,p,2*p,'#c8c0b8');}
 CX.globalAlpha=ga;};
function back(x,f,p){return f>0?x-4*p:x+3*p;}

