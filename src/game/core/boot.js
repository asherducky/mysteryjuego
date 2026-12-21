// ===================== Mystery Juego: game layer =====================
var weather='clear',SCENE='street',NEXTWX=null;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rand=a=>a[Math.random()*a.length|0];
const $=id=>document.getElementById(id);
for(const k in U)delete U[k];

