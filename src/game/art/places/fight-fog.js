// ======================= a thin fog between the painting and the fighters, so people stand out from the place =======================
const FIGHTFOG=.2; // how thick: 0 is none, .5 is heavy
const FFOG={};
// each place gets its own fog, a paler and greyer version of its own colours, painted once at a quarter size to match the pixels
function fightFog(id){if(FFOG[id])return FFOG[id];let c=[104,110,120];
 try{const d=areaPic(id).getContext('2d').getImageData(0,40,264,60).data,s=[0,0,0];let n=0;for(let i=0;i<d.length;i+=64){n++;for(let j=0;j<3;j++)s[j]+=d[i+j];}
  const a=s.map(v=>v/n),l=(a[0]+a[1]+a[2])/3;c=a.map((v,j)=>Math.round((v*.45+l*.55)*.8+[34,37,43][j]));}catch(e){}
 const mk=f=>{const k=Object.assign(document.createElement('canvas'),{width:264,height:125}),x=k.getContext('2d');f(x);return k;},col=a=>`rgba(${c},${a})`;
 return FFOG[id]={veil:mk(x=>{const g=x.createLinearGradient(0,0,0,125);for(const [p,a] of [[0,.25],[.3,.7],[.62,1],[.76,1],[.9,.15],[1,0]])g.addColorStop(p,col(a*FIGHTFOG));x.fillStyle=g;x.fillRect(0,0,264,125);}),
  drift:mk(x=>{for(let i=0;i<9;i++){const h=n=>{const v=Math.sin((i+1)*n)*43758.5;return v-Math.floor(v);},r=30+h(12.9)*34,y=66+h(78.2)*30;for(const o of [-264,0,264]){x.save();x.translate(h(37.7)*264+o,y);x.scale(1,.26);const g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col(FIGHTFOG*.6));g.addColorStop(1,col(0));x.fillStyle=g;x.fillRect(-r,-r,r*2,r*2);x.restore();}}})};}
const _sceneDrawFog=sceneDraw;sceneDraw=function(){const dm=dim,ok=_sceneDrawFog();if(!ok||MODE!=='battle')return ok;
 const f=fightFog(areaOf(B&&B.loc||{scene:SCENE})||SCENE),s=Math.round(t*7/4)*4%1056;X.save();X.imageSmoothingEnabled=false;X.globalAlpha*=1-Math.min(1,dm); // clears when a big move darkens the stage
 X.drawImage(f.veil,0,0,1056,500);X.drawImage(f.drift,s,0,1056,500);X.drawImage(f.drift,s-1056,0,1056,500);X.restore();return ok;};
