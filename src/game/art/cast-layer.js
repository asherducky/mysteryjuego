// ---- the cast layer: sorted, crash-proof, every unit outlined in ink ----
const OLc=Object.assign(document.createElement('canvas'),{width:W,height:H}),OLX=OLc.getContext('2d');
function outlineBlit(src,dst,o){OLX.globalCompositeOperation='source-over';OLX.clearRect(0,0,OLc.width,OLc.height);OLX.drawImage(src,0,0);OLX.globalCompositeOperation='source-in';OLX.fillStyle=OUT;OLX.fillRect(0,0,OLc.width,OLc.height);OLX.globalCompositeOperation='source-over';
 for(const [a,b] of [[o,0],[-o,0],[0,o],[0,-o]])dst.drawImage(OLc,a,b);dst.drawImage(src,0,0);}
drawCast=function(){const sil=art==='noir';
 for(const k in U){const u=U[k];if(u.gone>=1||u.noShadow)continue;X.fillStyle='rgba(0,0,0,.45)';X.beginPath();X.ellipse(u.x,u.y,u.ww?u.ww*.75:u.hound?70:42,8,0,0,7);X.fill();}
 CLX.setTransform(1,0,0,1,0,0);CLX.globalAlpha=1;CLX.globalCompositeOperation='source-over';CLX.clearRect(0,0,W,H);CX=CLX;
 for(const k of Object.keys(U).sort((a,b)=>U[a].y-U[b].y)){const u=U[k];if(u.gone>=1)continue;CLX.save();CLX.globalAlpha=u.down?.35:1-(u.gone||0);
  try{u.model?drawModel(u,sil):u.hound?hound(u,sil):person(u,sil);}catch(e){artErr(e);}CLX.restore();}
 if(art==='noirc'){CLX.globalCompositeOperation='source-atop';CLX.fillStyle='rgba(40,50,70,.28)';CLX.fillRect(0,0,W,H);CLX.globalCompositeOperation='source-over';}
 CX=X;outlineBlit(CL,X,PX/2);};
