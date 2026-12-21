// ===================== Mystery Juego: game layer =====================
var weather='clear',SCENE='street',NEXTWX=null;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rand=a=>a[Math.random()*a.length|0];
const $=id=>document.getElementById(id);
for(const k in U)delete U[k];

// ======================= PIXEL ART CORE (Ashen Reach method) =======================
// Shapes are capsules. Each cell is shaded from the upper left with a 5-step ramp and checker dither, then outlined.
const OUT='#0b0a0f';
let ERRS=0;function artErr(e){if(ERRS++<5)console.error('[art]',e);}
const rampOf=c=>[shade(c,-.62),shade(c,-.34),c,shade(c,.2),shade(c,.42)];
function nz(x,y){const v=Math.sin(x*12.9898+y*78.233)*43758.5453;return v-Math.floor(v);}
function paintGrid(W,H,caps,o={}){
 const g=Array.from({length:H},()=>Array(W).fill(null)),N=o.noise||0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let best=null;const cx=x+.5,cy=y+.5;
  for(const q of caps){const ax=q.a[0],ay=q.a[1],dx=q.b[0]-ax,dy=q.b[1]-ay,l2=dx*dx+dy*dy||1,tt=Math.max(0,Math.min(1,((cx-ax)*dx+(cy-ay)*dy)/l2)),px=ax+dx*tt,py=ay+dy*tt,r=q.r0+(q.r1-q.r0)*tt;
   const d=Math.hypot(cx-px,cy-py)-r+(N?(nz(x*.7+(q.s||0),y*.7)-.5)*N:0),z=q.z||0;
   if(d<0&&(!best||z>best.z||(z===best.z&&d<best.d)))best={z,d,q,nx:(cx-px)/Math.max(r,.5),ny:(cy-py)/Math.max(r,.5)};}
  if(!best||best.q.erase)continue;const q=best.q;if(q.flat){g[y][x]=q.col;continue;}
  const R=rampOf(q.col),l=(-best.nx*.6-best.ny*.8)*.5+.52+(q.lit||0),i=Math.max(0,Math.min(4,Math.floor(l*5+((x+y)%2?.22:-.22))));g[y][x]=R[i];}
 const put=(x,y,c,free)=>{x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<W&&y<H&&(free||g[y][x]))g[y][x]=c;};
 for(const L of o.lines||[]){const [x0,y0,x1,y1,c,free]=L,n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)put(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,free);}
 for(const D of o.dots||[])put(D[0],D[1],D[2],1);
 if(o.outline){const s=g.map(r=>r.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!s[y][x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(s[y+b]||[])[x+a]))g[y][x]=OUT;}
 return g;}
function gridCanvas(g,mode){const H=g.length,W=g[0].length,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const v=g[j][i];if(!v)continue;x.fillStyle=mode==='white'?'#f4efe4':mode==='sil'?'#07060a':v;x.fillRect(i,j,1,1);}return c;}
const Cp=(a,b,r0,r1,col,ex)=>Object.assign({a,b,r0,r1:r1==null?r0:r1,col},ex||{});
const ring=(cx,cy,r,col,n=16)=>Array.from({length:n},(_,i)=>[cx+Math.cos(i/n*6.283)*r,cy+Math.sin(i/n*6.283)*r,col]);
// ---- 16x16 icons: each gets a palette {a main, b dark, c light, d accent} ----
const GOLD='#c9a24a',WOOD='#6a4428',STEEL='#a0a6b4';
const ICONS={
 cane:p=>({c:[Cp([3,14],[11,4],1,.9,p.a),Cp([11,4],[13,3],1.2,1.2,p.d,{z:1}),Cp([13,3],[14,5],1.1,1,p.d,{z:1})]}),
 swordcane:p=>({c:[Cp([2.5,14],[7,9.5],1,1,p.a),Cp([7.5,8.5],[14,2],.9,.6,p.c,{z:1,lit:.1}),Cp([5.8,7.6],[9,10.6],.9,.9,p.d,{z:2})]}),
 knife:p=>({c:[Cp([3,13.5],[6,10.5],1.4,1.3,p.d),Cp([5.3,9.3],[7.7,11.7],.8,.8,'#8a8a94',{z:2}),Cp([7.5,9],[13.5,3],1.5,.4,p.c,{z:1,lit:.1})]}),
 revolver:p=>({c:[Cp([2.5,6],[13,6],1.1,1.1,p.a,{lit:.05}),Cp([7,7.4],[7,7.4],2.2,2.2,p.a,{z:1}),Cp([5.5,9],[3.5,13.5],1.6,1.4,p.d,{z:2})],dots:[[8,10,OUT],[7,7,OUT],[13,5,OUT]]}),
 heavyrev:p=>({c:[Cp([2,6],[14,6],1.4,1.4,p.a,{lit:.05}),Cp([7,7.6],[7,7.6],2.5,2.5,p.a,{z:1}),Cp([5.5,9.5],[3.5,14],1.8,1.5,p.d,{z:2})],dots:[[8,11,OUT],[7,7,OUT],[14,5,OUT]]}),
 coat:p=>({c:[Cp([8,4],[8,13],4.3,4.6,p.a),Cp([4,5],[2.5,12],1.6,1.3,p.b,{z:-1}),Cp([12,5],[13.5,12],1.6,1.3,p.b,{z:-1})],lines:[[8,5,8,14,shade(p.a,-.5)],[5.5,3,8,7,p.c],[10.5,3,8,7,p.c]],dots:[[9,9,p.d],[9,11,p.d]]}),
 vest:p=>({c:[Cp([8,5],[8,12],4,4.3,p.a)],lines:[[4,7,12,7,p.b],[4,9.5,12,9.5,p.b],[4,12,12,12,p.b],[8,5,8,13,p.d]],dots:[[5,6,p.c],[11,6,p.c]]}),
 robe:p=>({c:[Cp([8,2.5],[8,13],2.6,5.8,p.a)],lines:[[8,4,8,15,p.d],[3,14,13,14,p.d]],dots:[[8,2,shade(p.a,-.4)]]}),
 coin:p=>({c:[Cp([8,8],[8,8],5.6,5.6,p.a,{lit:.05})],dots:[...ring(8,8,3.6,p.b),[7,6,p.c],[8,6,p.c],[7,7,p.c]]}),
 pendant:p=>({c:[Cp([8,10.5],[8,10.5],2.8,2.8,p.a,{lit:.1})],lines:[[3,1,8,7.5,'#8a8e9a',1],[13,1,8,7.5,'#8a8e9a',1]],dots:[[7,9,'#ffffff']]}),
 sachet:p=>({c:[Cp([8,10.5],[8,10.5],4.4,4.4,p.a),Cp([8,5.5],[8,6.5],1.5,1.5,p.a)],lines:[[6,7,10,7,p.d]],dots:[[7,2,'#b080e0'],[8,1,'#c8a0f0'],[9,2,'#b080e0'],[8,3,'#4a7a3a'],[8,4,'#4a7a3a']]}),
 watch:p=>({c:[Cp([8,9.5],[8,9.5],5,5,p.d),Cp([8,9.5],[8,9.5],3.6,3.6,'#e8e2d4',{z:1,flat:1}),Cp([8,3.5],[8,4],1,1,p.d)],lines:[[8,9.5,8,7,OUT],[8,9.5,10,9.5,OUT]],dots:[[8,2,p.d]]}),
 mirror:p=>({c:[Cp([6.5,3],[9.5,12.5],3,2.2,p.a,{lit:.1}),Cp([8,13.5],[8,15],1,1,'#5a3a22')],lines:[[6,4,9,8,p.c],[9,8,7,11,p.c],[9,8,11,9,OUT]],dots:[[7,10,p.d]]}),
 bone:p=>({c:[Cp([4,12],[12,4],1.3,1.3,p.a),Cp([3,12],[4,13.5],1.7,1.7,p.a),Cp([12,3],[13.5,4],1.7,1.7,p.a)],dots:[[8,8,shade(p.a,-.4)],[9,7,shade(p.a,-.4)]]}),
 rope:p=>{const c=[Cp([8,1],[8,6],.9,.9,p.d),Cp([8,7],[8,8],1.6,1.6,p.d,{z:1})];for(let i=0;i<10;i++){const a=i/10*6.283,b=(i+1)/10*6.283;c.push(Cp([8+Math.cos(a)*3.4,12+Math.sin(a)*3],[8+Math.cos(b)*3.4,12+Math.sin(b)*3],.9,.9,p.d));}return {c};},
 bell:p=>({c:[Cp([8,6],[8,11],3,5.4,p.a),Cp([2.5,12],[13.5,12],1.1,1.1,p.b,{z:1}),Cp([8,2.5],[8,4],1.2,1.2,p.d),Cp([8,13.5],[8,13.5],1.2,1.2,'#3a3a44',{z:2})],dots:[[4,14,'#6ab0e0'],[12,15,'#6ab0e0']]}),
 doll:p=>{const w=p.c;return {c:[Cp([8,3.5],[8,3.5],2.6,2.6,w),Cp([8,7],[8,11],2.4,2.8,w),Cp([6,7],[3.5,9.5],.9,.8,w),Cp([10,7],[12.5,9.5],.9,.8,w),Cp([7,12],[6,15],1,.9,w),Cp([9,12],[10,15],1,.9,w)],dots:[[7,3,OUT],[9,3,OUT],[8,5,'#a03030'],[3,11,w],[12,11,w],[12,12,w]]};},
 eye:p=>({c:[Cp([8,8],[8,8],5.6,5.6,'#e8e4dc'),Cp([8,8],[8,8],2.9,2.9,p.a,{z:1}),Cp([8,8],[8,8],1.2,1.2,'#0a0a10',{z:2,flat:1})],dots:[[6,6,'#ffffff'],[11,11,'#c05050'],[12,10,'#c05050']]}),
 chain:p=>({c:[Cp([5,11],[5,11],3.6,3.6,p.d),Cp([5,11],[5,11],1.6,1.6,null,{z:1,erase:1}),Cp([8.5,7.5],[9.5,6.5],1,1,p.d),Cp([11,5.5],[11,4.5],1,1,p.d),Cp([13,3],[14,2],1,1,p.d)]}),
 match:p=>({c:[Cp([3,11.5],[13,11.5],3.4,3.4,p.a),Cp([3,14],[13,14],.6,.6,p.b,{z:1,flat:1}),Cp([9,8],[12,3.5],.6,.6,'#c8a070',{z:2}),Cp([12.3,3],[12.3,3],1.3,1.3,'#c03020',{z:3})],dots:[[12,0,'#fff0a0'],[13,1,'#ff9020'],[11,1,'#ff9020'],[12,1,'#ffd040']]}),
 vial:p=>({c:[Cp([8,11],[8,11],4,4,'#b8c8d8',{lit:.1}),Cp([8,4],[8,7],1.6,1.6,'#b8c8d8'),Cp([8,12],[8,12.5],3.1,2.9,p.a,{z:1}),Cp([8,2.5],[8,3],1.4,1.4,'#8a6a4a',{z:1})],dots:[[6,9,'#ffffff']]}),
 crystal:p=>({c:[Cp([8,14],[8,3],3,.4,p.a,{lit:.1}),Cp([4.5,14],[3.5,7],2,.4,p.b),Cp([11.5,14],[12.5,8],2,.4,p.b)],dots:[[7,6,'#ffffff']]}),
 organ:p=>({c:[Cp([6,8],[10,10],4,3.6,p.a),Cp([11,5],[13,3],1,.7,p.b)],lines:[[5,7,9,11,shade(p.a,-.4)],[8,6,11,9,p.c]]}),
 plant:p=>({c:[Cp([8,15],[8,7],.7,.7,'#3a6a2a'),Cp([8,11],[4,9],1.4,.5,'#4a8a3a'),Cp([8,10],[12,8],1.4,.5,'#4a8a3a'),Cp([8,4.5],[8,4.5],3,3,p.a,{z:1})],dots:[[8,4,p.c],[7,3,p.b],[9,5,p.b]]}),
 insect:p=>({c:[Cp([8,4],[8,13],1.8,2.6,p.a),Cp([8,3],[8,3],1.7,1.7,p.a,{z:1}),Cp([7,7],[2.5,5],1.4,.6,'#c8d0e0',{z:-1,lit:.2}),Cp([9,7],[13.5,5],1.4,.6,'#c8d0e0',{z:-1,lit:.2})],lines:[[6,9,3,11,OUT,1],[10,9,13,11,OUT,1],[6,11,4,14,OUT,1],[10,11,12,14,OUT,1],[7,2,6,0,OUT,1],[9,2,10,0,OUT,1]],dots:[[7,3,'#ff4040'],[9,3,'#ff4040']]}),
 ash:p=>({c:[Cp([2.5,13.5],[13.5,13.5],2.2,2.2,p.a),Cp([5,11],[11,11],2.6,2.6,p.a),Cp([8,8.5],[8,8.5],2.2,2.2,p.a)],dots:[[6,12,'#ff8030'],[10,11,'#ffb040'],[8,4,'#8a8490'],[6,2,'#8a8490'],[10,3,'#8a8490']]}),
 orb:p=>({c:[Cp([8,8],[8,8],5.4,5.4,p.a,{lit:.1})],dots:[[6,6,'#ffffff'],[5,7,'#ffffff'],[9,9,p.c],[10,8,p.c],[8,10,p.c],[7,9,p.c]]}),
 heart:p=>({c:[Cp([5.5,6],[5.5,6],3.2,3.2,p.a),Cp([10.5,6],[10.5,6],3.2,3.2,p.a),Cp([5,8],[8,13.5],2.6,.6,p.a),Cp([11,8],[8,13.5],2.6,.6,p.a)],dots:[[4,5,'#ffffff']]}),
 mind:p=>({c:[Cp([5.5,7],[10.5,7],4.6,4.6,p.a),Cp([8,11],[8,13],2,1.4,p.b)],lines:[[8,3,8,11,shade(p.a,-.45)],[4,6,7,7,shade(p.a,-.35)],[9,8,12,6,shade(p.a,-.35)]]}),
 flame:p=>({c:[Cp([8,11.5],[8,2],4.2,.4,p.a),Cp([8,12],[8,7],2.4,.5,p.c,{z:1,lit:.2})],dots:[[8,11,p.d]]}),
 fist:p=>({c:[Cp([5,7],[11,7],2.6,2.6,p.a),Cp([5,10],[11,10],3,3,p.a),Cp([7,12],[9,14],2,2,p.b)],lines:[[6.5,5,6.5,8,shade(p.a,-.4)],[9,5,9,8,shade(p.a,-.4)],[11,5,11,8,shade(p.a,-.4)]]}),
 shield:p=>({c:[Cp([8,4],[8,10],5.2,.8,p.a),Cp([3,3.5],[13,3.5],1.4,1.4,p.a)],lines:[[8,3,8,13,p.c],[4,6,12,6,p.c]]}),
 bolt:p=>({c:[Cp([10.5,1],[6,8],1.5,1.3,p.a),Cp([6,8],[10,8],1.3,1.3,p.a),Cp([10,8],[5.5,15],1.4,.5,p.a)]})
};
const ICACHE={};
const palOf=c=>({a:c,b:shade(c,-.35),c:shade(c,.35),d:GOLD});
function iconURL(shape,pal){const key=shape+JSON.stringify(pal);if(ICACHE[key])return ICACHE[key];
 const P=Object.assign(palOf(pal.a||'#7a7a84'),{d:GOLD,c:STEEL},pal);if(!pal.c&&pal.a)P.c=shade(pal.a,.35);
 try{const d=(ICONS[shape]||ICONS.orb)(P);return ICACHE[key]=gridCanvas(paintGrid(16,16,d.c,{outline:1,lines:d.lines,dots:d.dots})).toDataURL();}catch(e){artErr(e);return '';}}
const IMG=(shape,pal,sz=16,cls='')=>{sz=Math.max(16,Math.round(sz/16)*16);return `<img class="ico ${cls}" src="${iconURL(shape,pal)}" style="width:${sz}px;height:${sz}px">`;};
const UI_IC={hp:['heart',palOf('#d04a40')],mind:['mind',palOf('#9a6ad8')],sp:['flame',{a:'#4a7ab8',c:'#9ac8f0',d:'#e8f4ff'}],
 phy:['fist',palOf('#c89a78')],end:['shield',palOf('#7a8aa0')],mnd:['mind',palOf('#9a6ad8')],spi:['flame',{a:'#4a7ab8',c:'#9ac8f0',d:'#e8f4ff'}],spd:['bolt',palOf('#e0c040')],
 pound:['coin',{a:'#d8b040'}],soli:['coin',{a:'#b8bcc8'}],pence:['coin',{a:'#b0683a'}]};
const IC=(k,sz=16)=>IMG(UI_IC[k][0],UI_IC[k][1],sz);
// ---- money: stored in soli (pence = 1/12 soli, pound = 20 soli) ----
function cash(soli,sz=14){const p=Math.round(soli*12);const L=Math.floor(p/240),s=Math.floor(p%240/12),d=p%12;const o=[];
 o.push(`${IC('pound',sz)}${L}`,`${IC('soli',sz)}${s}`,`${IC('pence',sz)}${d}`);return `<span class="cash">${o.join(' ')}</span>`;}
function cashT(soli){const p=Math.round(soli*12);const L=Math.floor(p/240),s=Math.floor(p%240/12),d=p%12;return [L?`£${L}`:'',s?`${s}s`:'',d||(!L&&!s)?`${d}d`:''].filter(Boolean).join(' ');}

// ======================= CORE DATA =======================
const WEATHER={
 clear:{n:'Calm Night',d:''},
 rain:{n:'Rain',d:'Firearms −20% hit · Blades & blunt +20% dmg'},
 fog:{n:'Thick Fog',d:'All attacks −15% hit (firearms −25%) · Mind dmg +30%'},
 storm:{n:'Sea Storm',d:'Firearms −25% hit · Everyone +15% dmg'},
 crimson:{n:'Crimson Moon',d:'Enemies +25% dmg · Double loot'}
};
const EL={phys:'#e6e6ea',mind:'#c8a0ff',spirit:'#f0d070',heal:'#8ff0a0'};
const STATUS={
 revealed:{g:'◉',c:'#c9a24a',n:'Revealed',d:'Next moves visible. Party +15% hit on it.',u:'rounds'},
 exposed:{g:'✜',c:'#ff7050',n:'Exposed',d:'Takes +25% damage.',u:'rounds'},
 trap:{g:'⚠',c:'#d8b070',n:'Trapped',d:'Its next attack triggers the trap and is cancelled.',u:'damage'},
 sense:{g:'◇',c:'#f0d070',n:'Evasion',d:'Dodges the next attack.'},
 guard:{g:'⛨',c:'#8ab8e8',n:'Guarding',d:'Next physical hit −50%.'},
 ward:{g:'◈',c:'#c4ecff',n:'Ward',d:'Absorbs damage before HP.',u:'damage left'},
 panic:{g:'✺',c:'#c8a0ff',n:'Dazed',d:'Loses its turns (asleep, bound, charmed...).',u:'rounds'},
 blind:{g:'◌',c:'#9ab8d8',n:'Blinded',d:'−30% hit.',u:'rounds'},
 taunt:{g:'⚑',c:'#ff9a3c',n:'Provoking',d:'Enemies must attack this unit.',u:'rounds'},
 rage:{g:'▲',c:'#ff5040',n:'Rage',d:'+30% damage dealt.',u:'rounds'},
 enraged:{g:'☠',c:'#ff3040',n:'Lost Control',d:'+30% damage, new attacks.'}
};
const STATS={phy:'Physical',end:'Endurance',mnd:'Mind',spi:'Spirit',spd:'Speed'};
const STATD={phy:'Melee damage',end:'HP and physical defence',mnd:'Mind bar and mental defence',spi:'Spiritual damage and Spirit capacity',spd:'Hit chance and turn order'};
const HUMAN={phy:5,end:5,mnd:5,spi:0,spd:5};
// ---- equipment. r: 0 common 1 uncommon 2 rare 3 sealed. All prices in soli ----
const ITEMS={
 cane:{slot:'weapon',n:'Walking Cane',ic:['cane',{a:'#5a3a22',b:'#3a2414',d:'#c9a24a'}],dmg:6,acc:90,fx:'cane',kind:'blunt',tag:'Light Physical',price:6,r:0},
 swordcane:{slot:'weapon',n:'Sword Cane',ic:['swordcane',{a:'#5a3a22',b:'#3a2414',c:'#d8dce8',d:'#c9a24a'}],dmg:8,acc:90,fx:'cane',kind:'blade',tag:'Medium Physical',price:28,r:1},
 knife:{slot:'weapon',n:'Hunting Knife',ic:['knife',{b:'#5a3a22',c:'#c8ccd8',d:'#8a6a4a'}],dmg:5,acc:95,fx:'knife',kind:'blade',tag:'Light Physical',price:5,r:0},
 silverdagger:{slot:'weapon',n:'Silver Dagger',ic:['knife',{b:'#2a2a3a',c:'#ffffff',d:'#c9a24a'}],dmg:7,acc:95,fx:'knife',kind:'blade',tag:'Medium Physical',price:34,mindHit:2,note:'+2 Mind dmg per hit',r:2},
 revolver:{slot:'weapon',n:'Revolver',ic:['revolver',{a:'#4a4a54',c:'#9a9aa8',d:'#6a4428'}],dmg:4,acc:80,fx:'gun',kind:'gun',shots:2,tag:'Light Physical ×2',price:24,r:0},
 heavyrev:{slot:'weapon',n:'Heavy Revolver',ic:['heavyrev',{a:'#2a2a34',c:'#7a7a88',d:'#3a2418'}],dmg:6,acc:75,fx:'gun',kind:'gun',shots:2,tag:'Medium Physical ×2',price:60,r:2},
 wool:{slot:'body',n:'Wool Coat',ic:['coat',{a:'#4a4a5a',b:'#2a2a36',c:'#6a6a7a',d:'#c9c3b4'}],price:0,r:0},
 greatcoat:{slot:'body',n:'Leather Greatcoat',ic:['coat',{a:'#6a4428',b:'#3a2414',c:'#8a5a38',d:'#c9a24a'}],hp:6,price:30,r:0,vis:{coat:'#5a3a22',long:1}},
 vest:{slot:'body',n:'Reinforced Vest',ic:['vest',{a:'#5a5a64',b:'#3a3a44',c:'#8a8a94',d:'#c9a24a'}],hp:12,spd:-1,price:50,r:1,vis:{plates:1}},
 robe:{slot:'body',n:'Priest\'s Robe',ic:['robe',{a:'#e8e2d4',b:'#a8a294',c:'#ffffff',d:'#c9a24a'}],hp:2,mind:10,price:40,r:1,vis:{coat:'#d8d2c4',trim:'#c9a24a',long:1,robe:1}},
 coin:{slot:'acc',n:'Lucky Coin',ic:['coin',{a:'#d8b040',b:'#8a6a20',c:'#fff0a0'}],accB:5,price:14,r:0},
 pendant:{slot:'acc',n:'Silver Pendant',ic:['pendant',{a:'#c8ccd8',b:'#7a7e8a',c:'#ffffff'}],mind:8,price:20,r:1,vis:{pendant:'#d8dce8'}},
 sachet:{slot:'acc',n:'Lavender Sachet',ic:['sachet',{a:'#8a6ab8',b:'#5a3a80',c:'#c0a0e8',d:'#c9a24a'}],sp:5,price:16,r:0},
 watch:{slot:'acc',n:'Pocket Watch',ic:['watch',{c:'#d8b040',b:'#8a6a20',d:'#c9a24a'}],spd:2,price:30,r:1,vis:{chain:1}},
 // sealed artifacts: unique, nearly all with a drawback; some grant a move
 mirror:{slot:'art',n:'Cracked Mirror Shard',ic:['mirror',{a:'#8a9ab8',b:'#4a5a78',c:'#e0f0ff',d:'#c04050'}],dmgB:3,mind:-8,move:'glare',price:70,r:3,draw:'−8 max Mind. Using Mirror Glare costs 6 Mind.',lore:'Your reflection in it blinks a moment late.',glow:'#c0e0ff'},
 bonecharm:{slot:'art',n:'Bone Charm',ic:['bone',{a:'#d8d0b8',c:'#fff8e0'}],hp:-6,spd:3,accB:8,price:85,r:3,draw:'−6 max HP.',lore:'Carved from a finger that still twitches in the cold.',glow:'#e8e0c0'},
 noose:{slot:'art',n:'Hangman\'s Noose',ic:['rope',{d:'#8a6a3a'}],move:'strangle',mind:-6,price:90,r:3,draw:'−6 max Mind.',lore:'It tightens when nobody is holding it.',glow:'#a08060'},
 bell:{slot:'art',n:'Drowned Bell',ic:['bell',{a:'#4a8a8a',b:'#2a5a5a',c:'#8ad0d0',d:'#c9a24a'}],move:'toll',price:110,r:3,draw:'Each Toll costs your whole party 3 Mind.',lore:'Salt water drips from it, though it is always dry.',glow:'#80d0d0'},
 doll:{slot:'art',n:'Wax Doll',ic:['doll',{c:'#e8d8b0'}],sp:-4,passive:'lastbreath',price:120,r:3,draw:'−4 max Spirit.',lore:'Once per fight, a killing blow leaves you at 1 HP. The doll melts a little.',glow:'#f0e0a0'},
 glasseye:{slot:'art',n:'Glass Eye',ic:['eye',{a:'#60a0ff',c:'#e8f0ff'}],hp:-8,passive:'revealall',price:95,r:3,draw:'−8 max HP.',lore:'Every foe starts the fight Revealed. It watches you too.',glow:'#80b0ff'},
 shackle:{slot:'art',n:'Rusted Shackle',ic:['chain',{d:'#8a4a2a'}],hp:12,spd:-3,move:'lash',price:80,r:3,draw:'−3 Speed.',lore:'Whoever wore it never got out.',glow:'#a05030'},
 matchbox:{slot:'art',n:'Ever-Burning Matchbox',ic:['match',{a:'#a03020',b:'#601a10',d:'#f0c040'}],move:'match',price:100,r:3,draw:'Each match burns you for 3 HP.',lore:'There is always exactly one match left.',glow:'#ff9040'}
};
const SLOTN={weapon:'Weapon',body:'Body',acc:'Accessory',art:'Sealed Artifact'};
const itemIcon=(id,sz=36)=>IMG(ITEMS[id].ic[0],ITEMS[id].ic[1],sz);
function itemDesc(id){const i=ITEMS[id];const s=[];
 if(i.slot==='weapon')s.push(`${i.tag} · ${i.acc}% hit`);
 for(const [k,l] of [['hp','HP'],['mind','Mind'],['sp','Spirit'],['spd','Speed'],['accB','% hit'],['dmgB','dmg']])if(i[k])s.push(`${i[k]>0?'+':''}${i[k]} ${l}`);
 if(i.note)s.push(i.note);if(i.move)s.push(`Move: ${SKILLS[i.move].n}`);return s.join(' · ');}
function itemTip(id){const i=ITEMS[id];return `<b>${i.n}</b><div class=small style='color:${i.r===3?'#e8707a':'#c9a24a'}'>${SLOTN[i.slot]}</div><div class=small>${itemDesc(id)||'No bonus.'}</div>${i.move?`<div class=small style='color:#e8e2d4'>${SKILLS[i.move].n}: ${SKILLS[i.move].tag}. ${SKILLS[i.move].d}</div>`:''}${i.draw?`<div class=small style='color:#e8a49a'>Drawback: ${i.draw}</div>`:''}${i.lore?`<div class=small style='font-style:italic'>${i.lore}</div>`:''}`;}

// ---- skills ----
const SKILLS={
 guard:{n:'Guard',sp:0,tg:'self',tag:'Defend',d:'Next hit −50%, +6 Mind',st:{k:'guard',v:1},heal:{mind:6},vfx:'ring'},
 patch:{n:'Patch Up',sp:0,tg:'ally',tag:'Heal',d:'Ally +10 HP',heal:{hp:10},vfx:'motes'},
 vision:{n:'Spirit Vision',sp:5,tg:'foe',tag:'Reveal',d:'See its next moves · +15% hit on it',st:{k:'revealed',v:2},vfx:'divine'},
 sense:{n:'Danger Sense',sp:5,tg:'ally',tag:'Protect',d:'Ally dodges the next attack',st:{k:'sense',v:1},vfx:'eye'},
 cards:{n:'Thrown Cards',sp:4,tg:'foe',tag:'Light Physical ×3',d:'Three cards thrown like blades',hit:{el:'phys',base:3,n:3,acc:95,sc:'phy'},vfx:'cards'},
 acro:{n:'Acrobatics',sp:3,tg:'self',tag:'Evade',d:'Dodge the next attack · +4 Mind',st:{k:'sense',v:1},heal:{mind:4},vfx:'flip'},
 trap:{n:'Set Trap',sp:5,tg:'foe',tag:'Medium Physical',d:'Fires on its next attack and cancels it. Sure against weaker foes; equal Sequence 50%, stronger 25%',special:'trap',vfx:'trap'},
 track:{n:'Track Prey',sp:4,tg:'foe',tag:'Debuff',d:'Exposed: +25% dmg taken, 2 rounds',st:{k:'exposed',v:2},vfx:'cross'},
 provoke:{n:'Provoke',sp:5,tg:'self',tag:'Taunt',d:'All foes must attack you for 2 rounds · Guard',st:{k:'taunt',v:2},also:{k:'guard',v:1},vfx:'provoke'},
 mock:{n:'Mockery',sp:4,tg:'foe',tag:'Medium Mind',d:'Words that make it lose composure',hit:{el:'mind',base:10,acc:95,sc:'spi'},st:{k:'exposed',v:1},vfx:'mock'},
 unsettle:{n:'Unsettle',sp:5,tg:'foe',tag:'Medium Mind',d:'Read its fears · reveals next move',hit:{el:'mind',base:12,acc:95,sc:'spi'},st:{k:'revealed',v:1},vfx:'mind'},
 reassure:{n:'Reassure',sp:4,tg:'ally',tag:'Restore Mind',d:'Ally +15 Mind',heal:{mind:15},vfx:'motes'},
 readmind:{n:'Read Minds',sp:7,tg:'foes',tag:'Light Mind · All',d:'Reveal every foe and shake them',hit:{el:'mind',base:6,acc:100,sc:'spi'},st:{k:'revealed',v:2},vfx:'eyes'},
 soothe:{n:'Soothe',sp:6,tg:'party',tag:'Restore Mind · Party',d:'Party +12 Mind',heal:{mind:12},vfx:'motes'},
 haymaker:{n:'Haymaker',sp:3,tg:'foe',tag:'Medium Physical',d:'A sailor\'s heavy punch',hit:{el:'phys',base:9,acc:90,sc:'phy'},vfx:'haymaker'},
 sealegs:{n:'Sea Legs',sp:3,tg:'self',tag:'Defend',d:'Guard · dodge the next attack',st:{k:'guard',v:1},also:{k:'sense',v:1},vfx:'wave'},
 fury:{n:'Fury',sp:5,tg:'self',tag:'Buff',d:'+30% damage for 3 rounds',st:{k:'rage',v:3},vfx:'fury'},
 ragingblow:{n:'Raging Blow',sp:6,tg:'foe',tag:'Heavy Physical',d:'Anger made into force',hit:{el:'phys',base:16,acc:85,sc:'phy'},vfx:'raging'},
 nightwatch:{n:'Night Watch',sp:5,tg:'foes',tag:'Reveal · All',d:'Eyes that never close: reveal every foe',st:{k:'revealed',v:1},vfx:'eyes'},
 darkstrike:{n:'Dark Strike',sp:3,tg:'foe',tag:'Medium Physical',d:'Strike from the shadows, +30% hit',hit:{el:'phys',base:8,acc:120,sc:'phy'},vfx:'dark'},
 lullaby:{n:'Lullaby',sp:7,tg:'foes',tag:'Sleep · All',d:'50% for each foe to fall asleep (skip turn)',st:{k:'panic',v:1,ch:.5,lab:'Asleep'},vfx:'song'},
 verse:{n:'Calming Verse',sp:5,tg:'party',tag:'Restore Mind · Party',d:'Party +10 Mind',heal:{mind:10},vfx:'song'},
 opendoor:{n:'Open Door',sp:3,tg:'ally',tag:'Evade',d:'Step through a door that isn\'t there: ally dodges next attack',st:{k:'sense',v:1},vfx:'door'},
 spiritsight:{n:'Spirit Sight',sp:4,tg:'foe',tag:'Reveal · Debuff',d:'Reveal and expose its weak point',st:{k:'revealed',v:1},also:{k:'exposed',v:1},vfx:'cross'},
 spark:{n:'Lightning Spark',sp:5,tg:'foe',tag:'Medium Spirit',d:'A small trick: a crackle of lightning',hit:{el:'spirit',base:11,acc:95,sc:'spi'},vfx:'spark'},
 flash:{n:'Flash',sp:4,tg:'foes',tag:'Blind · All',d:'Blinding light: foes −30% hit for 2 rounds',st:{k:'blind',v:2},vfx:'flash'},
 pilfer:{n:'Pilfer',sp:3,tg:'foe',tag:'Light Physical',d:'A quick hand: also steals a few soli',hit:{el:'phys',base:5,acc:100,sc:'phy'},money:1,vfx:'pilfer'},
 weakspot:{n:'Opportunity',sp:3,tg:'foe',tag:'Debuff',d:'Spot the opening: exposed 2 rounds',st:{k:'exposed',v:2},vfx:'cross'},
 deceive:{n:'Deceive',sp:6,tg:'foe',tag:'Daze',d:'A convincing lie: 75% it loses its next turn',st:{k:'panic',v:1,ch:.75,lab:'Deceived'},vfx:'illusion'},
 silver:{n:'Silver Tongue',sp:5,tg:'foe',tag:'Medium Mind',d:'Words that cut deeper than knives',hit:{el:'mind',base:12,acc:95,sc:'spi'},vfx:'ribbon'},
 // artifact moves
 glare:{n:'Mirror Glare',sp:0,tg:'foes',tag:'Blind · All',d:'Costs 6 Mind. Foes −30% hit for 2 rounds',st:{k:'blind',v:2},selfMind:6,vfx:'glare',art:1},
 strangle:{n:'Strangle',sp:4,tg:'foe',tag:'Medium Physical',d:'The noose finds a neck. 40% daze',hit:{el:'phys',base:9,acc:95},st:{k:'panic',v:1,ch:.4,lab:'Choked'},vfx:'noose',art:1},
 toll:{n:'Toll',sp:3,tg:'foes',tag:'Medium Mind · All',d:'Party loses 3 Mind',hit:{el:'mind',base:9,acc:100,sc:'spi'},partyMind:3,vfx:'toll',art:1},
 lash:{n:'Chain Lash',sp:3,tg:'foe',tag:'Medium Physical',d:'A rusted chain whips out',hit:{el:'phys',base:10,acc:90},vfx:'chain',art:1},
 match:{n:'Strike a Match',sp:2,tg:'foe',tag:'Medium Spirit',d:'Costs 3 HP. A flame that should not exist',hit:{el:'spirit',base:12,acc:95},selfHp:3,vfx:'fire',art:1}
};
// ---- pathways (names, abilities and formulas from the LotM wiki) ----
const PATHS={
 fool:{n:'Fool',alias:'Seer Pathway',eye:'#c9a24a',
  seq:['Seer','Clown','Magician','Faceless','Marionettist','Bizarro Sorcerer','Scholar of Yore','Miracle Invoker','Attendant of Mysteries','Fool'],
  d:['Spirituality, intuition and memory grow; Spirit Vision and divination arts. Barely any physical gain.','Body control, acrobatics, controlled expressions, thrown cards.'],
  sk:[['vision','sense'],['cards','acro']],caps:[{phy:6,end:6,mnd:9,spi:12,spd:7},{phy:12,end:12,mnd:14,spi:20,spd:15}]},
 red:{n:'Red Priest',alias:'Hunter Pathway',eye:'#ff9a3c',
  seq:['Hunter','Provoker','Pyromaniac','Conspirer','Reaper','Iron-blooded Knight','War Bishop','Weather Warlock','Conqueror','Red Priest'],
  d:['Strength, agility, natural healing. Tracks by scent and faint footprints. Traps.','Provocation that makes targets lose composure.'],
  sk:[['trap','track'],['provoke','mock']],caps:[{phy:9,end:9,mnd:6,spi:8,spd:8},{phy:15,end:15,mnd:11,spi:12,spd:13}]},
 vis:{n:'Visionary',alias:'Spectator Pathway',eye:'#7fd0ff',
  seq:['Spectator','Telepathist','Psychiatrist','Hypnotist','Dreamwalker','Manipulator','Dream Weaver','Discerner','Author','Visionary'],
  d:['Sharper observation, inference and memory. Reads body language.','Reads deeper, into aura and Ether Body.'],
  sk:[['unsettle','reassure'],['readmind','soothe']],caps:[{phy:6,end:6,mnd:10,spi:12,spd:6},{phy:9,end:10,mnd:16,spi:20,spd:10}]},
 tyrant:{n:'Tyrant',alias:'Sailor Pathway',eye:'#60c0e0',
  seq:['Sailor','Folk of Rage','Seafarer','Wind-blessed','Ocean Songster','Cataclysmic Interrer','Sea King','Calamity','Thunder God','Tyrant'],
  d:['Great strength and balance, swims and breathes long underwater.','Rage that turns into raw strength.'],
  sk:[['haymaker','sealegs'],['fury','ragingblow']],caps:[{phy:9,end:9,mnd:7,spi:7,spd:7},{phy:15,end:15,mnd:10,spi:12,spd:12}]},
 dark:{n:'Darkness',alias:'Sleepless Pathway',eye:'#8a9aff',
  seq:['Sleepless','Midnight Poet','Nightmare','Soul Assurer','Spirit Warlock','Nightwatcher','Horror Bishop','Servant of Concealment','Knight of Misfortune','Darkness'],
  d:['Barely needs sleep, sees in the dark, grows stronger at night.','Poems that calm allies or put enemies to sleep.'],
  sk:[['nightwatch','darkstrike'],['lullaby','verse']],caps:[{phy:7,end:8,mnd:9,spi:10,spd:8},{phy:10,end:11,mnd:15,spi:18,spd:12}]},
 door:{n:'Door',alias:'Apprentice Pathway',eye:'#b0e0ff',
  seq:['Apprentice','Trickmaster','Astrologer','Scribe','Traveler','Secrets Sorcerer','Wanderer','Planeswalker','Key of Stars','Door'],
  d:['Door Opening: passes through walls. Spirit vision and ritual knowledge.','Small tricks: flame, lightning, flash, smoke, wind.'],
  sk:[['opendoor','spiritsight'],['spark','flash']],caps:[{phy:6,end:6,mnd:8,spi:12,spd:9},{phy:9,end:9,mnd:12,spi:20,spd:14}]},
 error:{n:'Error',alias:'Marauder Pathway',eye:'#e0e0a0',
  seq:['Marauder','Swindler','Cryptologist','Prometheus','Dream Stealer','Parasite','Mentor of Deceit','Trojan Horse of Destiny','Worm of Time','Error'],
  d:['Theft, sleight of hand and an eye for openings.','Charm and lies that other people believe.'],
  sk:[['pilfer','weakspot'],['deceive','silver']],caps:[{phy:7,end:6,mnd:8,spi:10,spd:9},{phy:10,end:9,mnd:12,spi:16,spd:15}]}
};
const PK=Object.keys(PATHS);
const FUTURE=[['Sun','Bard'],['White Tower','Reader'],['Hanged Man','Secrets Supplicant'],['Death','Corpse Collector'],['Twilight Giant','Warrior'],['Demoness','Assassin'],['Hermit','Mystery Pryer'],['Paragon','Savant'],['Wheel of Fortune','Monster'],['Mother','Planter'],['Moon','Apothecary'],['Abyss','Criminal'],['Chained','Prisoner'],['Black Emperor','Lawyer'],['Justiciar','Arbiter']];
const seqIdx=s=>9-s;
// ---- materials: ic = [shape, colour] ----
const MATS={
 water:{n:'Purified Water',ic:['vial','#6ab0e0'],d:'The base of every potion. Apothecary.',price:.5},
 ash:{n:'Ritual Ash',ic:['ash','#6a6470'],d:'Cultists.'},fang:{n:'Hound Fang',ic:['bone','#d8d0b8'],d:'Wild and Shadow Hounds.'},ink:{n:'Lavos Ink Sac',ic:['organ','#2a2a3a'],d:'Lavos Squids.'},
 scale:{n:'Murloc Scale',ic:['crystal','#4a9a7a'],d:'Murlocs in the Lavos Reef.'},soil:{n:'Spirit World-Contaminated Soil',ic:['ash','#5a3a7a'],d:'Mist Wraiths and Spirit Eaters.'},sapphire:{n:'Sapphire',ic:['crystal','#3a5ad8'],d:'Pirates carry them.'},
 lavos:{n:'Lavos Squid\'s Blood',ic:['vial','#a02a3a'],d:'Lavos Squids, Berserk Sea.'},star:{n:'Star Crystal',ic:['crystal','#c8d0ff'],d:'Mist Wraiths in Backlund fog. Gatherings.'},
 chestnut:{n:'Blood Red Chestnut',ic:['organ','#a02020'],d:'Bramble Beasts, Tingen Outskirts.'},marsh:{n:'Crystal of an Activated Marsh',ic:['crystal','#6a9a3a'],d:'Activated Marsh, only in rain.'},
 manhal:{n:'Matured Manhal Fish\'s Eyeball',ic:['eye','#40c0b0'],d:'Manhal Fish, sea rain and storms.'},blackfish:{n:'Goat-Horned Blackfish Blood',ic:['vial','#2a2a5a'],d:'Goat-Horned Blackfish, Berserk Sea.'},
 bladder:{n:'Murloc\'s Bladder',ic:['organ','#4a8a6a'],d:'Murlocs, Lavos Reef.'},conch:{n:'Man-Eating Conch',ic:['organ','#c89a7a'],d:'Man-Eating Conches, Lavos Reef.'},
 mbflower:{n:'Midnight Beauty Flower',ic:['plant','#4a3a8a'],d:'Gatherings and black markets.'},owleye:{n:'Six-Legged Owl Eyes',ic:['eye','#d0a020'],d:'Six-Legged Owls, Tingen Outskirts in fog.'},
 gemworm:{n:'Gem-Devouring Worm',ic:['insect','#6a5a4a'],d:'Backlund Sewers.'},illusion:{n:'Illusion Crystal',ic:['crystal','#e0a0ff'],d:'Gatherings.'},
 mosquito:{n:'Blood-Speckled Black Mosquito',ic:['insect','#3a1018'],d:'Mosquito swarms, Tingen Outskirts.'},candlecore:{n:'Core of a Candle Devourer',ic:['orb','#ff9040'],d:'Candle Devourer, the Old Chapel.'},
 goathorn:{n:'Hornacis Gray Mountain Goat Horn Crystal',ic:['bone','#a0a0a8'],d:'Gatherings.'},rose:{n:'Human-Faced Rose Stalk',ic:['plant','#c03050'],d:'Black markets.'},
 lily:{n:'Evil Corpse Lily Rootstock',ic:['plant','#6a6a4a'],d:'Backlund Black Market.'},parrot:{n:'Cuspids Parrot Tongue',ic:['organ','#d06070'],d:'Cuspids Parrots, Pirate Waters.'},
 salamander:{n:'Rainbow Salamander Pituitary',ic:['organ','#e080e0'],d:'Backlund Gathering.'},rabbit:{n:'Farsman Rabbit Spinal Fluid',ic:['vial','#d0d8e8'],d:'Farsman Rabbits, Misty Woods in fog.'},
 alveoli:{n:'Deep-Diver\'s Alveoli',ic:['organ','#3a6a8a'],d:'Deep-Divers, Lavos Reef in storms.'},warbird:{n:'War-Cry Bird Breastbone',ic:['bone','#e0c0a0'],d:'War-Cry Birds, Pirate Waters.'},
 vocal:{n:'Crimson Moon Howler\'s Vocal Cords',ic:['organ','#a01828'],d:'Crimson Moon Howlers, Backlund under a crimson moon.'},bell:{n:'Soul-Snaring Bell Flower',ic:['plant','#8ab0e0'],d:'Black markets.'},
 spiriteater:{n:'Spirit Eater Stomach Pouch',ic:['organ','#6a4a8a'],d:'Spirit Eaters, Backlund Sewers.'},marlin:{n:'Deep Sea Marlin Blood',ic:['vial','#2a4a9a'],d:'Deep Sea Marlins, Lavos Reef.'},
 pitcher:{n:'Human-Faced Pitcher Plant',ic:['plant','#7a9a3a'],d:'Vane\'s Hold.'},larvae:{n:'Soul-Bewitching Insect Larvae',ic:['insect','#c8b8e0'],d:'Larvae swarms, Tingen Outskirts.'}
};
for(const p of PK)for(const s of [9,8])MATS['c_'+p+s]={n:`${PATHS[p].seq[seqIdx(s)]} Characteristic`,ic:['orb',PATHS[p].eye],d:`Left behind by a Sequence ${s} ${PATHS[p].n} Beyonder. Replaces the main ingredients of the ${PATHS[p].seq[seqIdx(s)]} potion. Sells only at Beyonder gatherings.`,char:1,sell:s===9?60:160};
const matIcon=(k,sz=36)=>{const m=MATS[k];return IMG(m.ic[0],typeof m.ic[1]==='object'?m.ic[1]:palOf(m.ic[1]),sz);};
const RECIPE={
 fool9:{main:{lavos:'10 ml Lavos Squid\'s Blood',star:'50 g Star Crystal'},extra:'ash'},
 fool8:{main:{goathorn:'Crystal of a Hornacis Gray Mountain Goat Horn',rose:'Stalk of a Human-Faced Rose'},extra:'ink'},
 red9:{main:{chestnut:'1 Blood Red Chestnut',marsh:'The Crystal of an Activated Marsh'},extra:'fang'},
 red8:{main:{lily:'Rootstock of an Evil Corpse Lily Cluster',parrot:'Tongue of a Cuspids Parrot'},extra:'fang'},
 vis9:{main:{manhal:'A Matured Manhal Fish\'s Eyeball',blackfish:'35 ml Goat-Horned Blackfish Blood'},extra:'ink'},
 vis8:{main:{salamander:'A Rainbow Salamander\'s pituitary gland',rabbit:'10 ml Farsman Rabbit spinal fluid'},extra:'soil'},
 tyrant9:{main:{bladder:'Murloc\'s Bladder',conch:'One Man-Eating Conch'},extra:'scale'},
 tyrant8:{main:{alveoli:'Deep-Diver\'s Alveoli',warbird:'War-Cry Bird\'s Breastbone'},extra:'scale'},
 dark9:{main:{mbflower:'1 Midnight Beauty Flower',owleye:'1 pair of Six-Legged Owl Eyes'},extra:'ash'},
 dark8:{main:{vocal:'Crimson Moon Howler\'s Vocal Cords',bell:'Soul-Snaring Bell Flower'},extra:'ash'},
 door9:{main:{gemworm:'1 Gem-Devouring Worm',illusion:'1 Illusion Crystal'},extra:'soil'},
 door8:{main:{spiriteater:'Stomach pouch of a Spirit Eater',marlin:'20 ml Deep Sea Marlin\'s Blood'},extra:'soil'},
 error9:{main:{mosquito:'1 Blood-Speckled Black Mosquito',candlecore:'Core of a Candle Devourer'},extra:'sapphire'},
 error8:{main:{pitcher:'1 Human-Faced Pitcher Plant',larvae:'Larvae of a Soul-Bewitching Insect Colony'},extra:'sapphire'}
};
// ---- foes. seq: 10 = mundane / not a Beyonder ----
const P_=(coat,trim,o={})=>Object.assign({coat,trim,pants:'#1a1418',hat:'hood',hair:'#000000',skin:'#2a1a1a',eye:'#ff3040',acc:trim,long:1,robe:1},o);
const MOBS={
 cultist:{n:'Cultist',seq:10,hp:26,mind:24,atk:6,spd:8,moves:['strike','curse','curse'],drop:[['ash',.6]],gold:4,look:P_('#4a1420','#a3263a')},
 hound:{n:'Wild Hound',seq:10,hp:20,mind:14,atk:5,spd:11,moves:['bite','bite','pounce'],drop:[['fang',.5]],gold:2,look:{hound:1,col:'#4a3828',eyec:'#d8b040',mundane:1}},
 shadowh:{n:'Shadow Hound',seq:9,hp:24,mind:18,atk:6,spd:12,moves:['bite','bite','pounce'],drop:[['fang',.7]],gold:4,look:{hound:1}},
 bramble:{n:'Bramble Beast',seq:10,hp:28,mind:14,atk:6,spd:9,moves:['bite','pounce'],drop:[['chestnut',.4]],gold:3,look:{model:'bramble',col:'#4a4a26',eyec:'#e04030'}},
 mosq:{n:'Mosquito Swarm',seq:10,hp:16,mind:10,atk:4,spd:14,moves:['bite','bite'],dodge:25,drop:[['mosquito',.4]],gold:2,look:{model:'swarm',hound:1,col:'#3a1018',eyec:'#ff4040'}},
 larva:{n:'Bewitching Larvae',seq:10,hp:18,mind:20,atk:4,spd:10,moves:['bite','ink'],drop:[['larvae',.4]],gold:2,look:{model:'swarm',hound:1,col:'#c8b8e0',eyec:'#ff80e0'}},
 owl:{n:'Six-Legged Owl',seq:9,hp:20,mind:20,atk:5,spd:13,moves:['bite','wail'],dodge:15,drop:[['owleye',.5]],gold:3,weather:'fog',look:{model:'bird',hound:1,col:'#4a3a2a',eyec:'#ffd040',legs:6}},
 rabbit:{n:'Farsman Rabbit',seq:9,hp:18,mind:24,atk:4,spd:14,moves:['bite','wail'],dodge:20,drop:[['rabbit',.6]],gold:3,weather:'fog',look:{model:'rabbit',col:'#a8a4b4',eyec:'#203040'}},
 marshm:{n:'Activated Marsh',seq:9,hp:44,mind:30,atk:7,spd:6,moves:['strike','drag'],drop:[['marsh',1]],gold:6,weather:'rain',look:{model:'mound',hound:1,col:'#3a4a2a',eyec:'#d0ff60'}},
 moonmad:{n:'Moon-mad Cultist',seq:9,hp:32,mind:20,atk:9,spd:10,moves:['strike','strike','curse'],drop:[['ash',1]],char9:.25,gold:8,weather:'crimson',look:P_('#8a1020','#ff5060',{eye:'#ffd040'})},
 acolyte:{n:'Fog Acolyte',seq:10,hp:34,mind:30,atk:7,spd:9,moves:['strike','curse','ward'],drop:[['ash',.7]],gold:6,look:P_('#3a3a52','#9a9ab8',{eye:'#c0c8ff',skin:'#2a2a3a'})},
 rogue:{n:'Rogue Beyonder',seq:9,hp:36,mind:32,atk:8,spd:10,moves:['strike','curse','strike'],rogue:1,gold:10,look:P_('#2a2a2a','#888888',{hat:'top',robe:0,long:1,skin:'#c8a888'})},
 wraith:{n:'Mist Wraith',seq:9,hp:24,mind:40,atk:6,spd:11,moves:['wail','strike','wail'],dodge:20,drop:[['star',1],['soil',.5]],gold:5,weather:'fog',look:{model:'wraith',col:'#b8bcc8',eyec:'#ffffff'}},
 howler:{n:'Crimson Moon Howler',seq:9,hp:34,mind:22,atk:9,spd:11,moves:['bite','pounce','wail'],drop:[['vocal',.5]],gold:7,weather:'crimson',look:{hound:1,col:'#5a1018',eyec:'#ffd040'}},
 gemworm:{n:'Gem-Devouring Worm',seq:9,hp:30,mind:14,atk:6,spd:7,moves:['bite','drag'],drop:[['gemworm',.5]],gold:6,look:{model:'worm',hound:1,col:'#6a5a4a',eyec:'#60ffd0'}},
 spiriteater:{n:'Spirit Eater',seq:9,hp:26,mind:36,atk:6,spd:10,moves:['wail','curse'],dodge:15,drop:[['spiriteater',.5],['soil',.5]],gold:6,look:{model:'wraith',col:'#5a3a7a',eyec:'#ff80ff'}},
 candle:{n:'Candle Devourer',seq:9,hp:40,mind:30,atk:8,spd:8,moves:['curse','strike','wail'],drop:[['candlecore',1]],gold:10,look:{model:'mound',hound:1,col:'#d8c8a0',eyec:'#ff6020',candles:1}},
 lostb:{n:'Lost Folk of Rage',seq:8,hp:110,mind:50,atk:10,spd:9,moves:['smash','strike','roar'],boss:1,drop:[['c_tyrant8',.6]],art:[['shackle',.3],['bell',.2]],gold:40,look:{model:'brute',col:'#8a3a2a',eyec:'#ffe060'}},
 pirate:{n:'Pirate',seq:10,hp:30,mind:22,atk:8,spd:9,moves:['strike','strike','pounce'],drop:[['sapphire',.3]],gold:9,look:{coat:'#5a2a1a',trim:'#d0a040',pants:'#2a1a10',hat:'wide',hair:'#2a1a10',skin:'#b08060',eye:'#e8e2d4',acc:'#d0a040'}},
 squid:{n:'Lavos Squid',seq:9,hp:28,mind:18,atk:7,spd:10,moves:['bite','ink'],drop:[['lavos',.5],['ink',.6]],gold:4,look:{model:'squid',hound:1,col:'#8a2a3a',eyec:'#ffd060'}},
 blackfish:{n:'Goat-Horned Blackfish',seq:9,hp:30,mind:16,atk:7,spd:8,moves:['bite','pounce'],drop:[['blackfish',.5]],gold:4,look:{model:'fish',hound:1,col:'#14182a',eyec:'#60a0ff',horn:1}},
 manhalf:{n:'Matured Manhal Fish',seq:9,hp:34,mind:36,atk:6,spd:11,moves:['ink','bite','wail'],drop:[['manhal',1]],gold:6,weather:'rain storm',look:{model:'fish',hound:1,col:'#2a6a6a',eyec:'#c0fff0',big:1}},
 parrot:{n:'Cuspids Parrot',seq:9,hp:16,mind:18,atk:5,spd:14,moves:['bite','wail'],dodge:20,drop:[['parrot',.4]],gold:3,look:{model:'bird',hound:1,col:'#2a8a3a',eyec:'#ffe040'}},
 warbird:{n:'War-Cry Bird',seq:9,hp:22,mind:16,atk:7,spd:12,moves:['bite','pounce','wail'],drop:[['warbird',.4]],gold:4,look:{model:'bird',hound:1,col:'#8a2a1a',eyec:'#fff0a0'}},
 murloc:{n:'Murloc',seq:9,hp:30,mind:18,atk:7,spd:9,moves:['strike','drag'],drop:[['bladder',.4],['scale',.7]],gold:4,look:{model:'murloc',col:'#3a7a5a',eyec:'#ffe060'}},
 conch:{n:'Man-Eating Conch',seq:9,hp:34,mind:14,atk:7,spd:5,moves:['bite','drag','ward'],drop:[['conch',.4]],gold:5,look:{model:'mound',hound:1,col:'#c89a7a',eyec:'#ff4060',shell:1}},
 diver:{n:'Deep-Diver',seq:9,hp:36,mind:24,atk:8,spd:10,moves:['bite','drag','pounce'],drop:[['alveoli',.5]],gold:6,weather:'storm',look:{model:'fish',hound:1,col:'#0a1a2a',eyec:'#40ffff',big:1}},
 marlin:{n:'Deep Sea Marlin',seq:9,hp:28,mind:16,atk:8,spd:12,moves:['bite','pounce'],drop:[['marlin',.4]],gold:5,look:{model:'fish',hound:1,col:'#2a4a8a',eyec:'#e0f0ff',bill:1}}
};
const MOVES={strike:{n:'Strike',g:'⚔',el:'phys',m:1},bite:{n:'Bite',g:'⚔',el:'phys',m:1},pounce:{n:'Pounce',g:'⚔⚔',el:'phys',m:1.7},
 curse:{n:'Curse',g:'☾',el:'mind',m:1.3},drag:{n:'Drag Under',g:'⚔☾',el:'phys',m:1.3,mind:.6},wail:{n:'Wail',g:'☾☾',el:'mind',m:.8,all:1},
 ink:{n:'Ink Cloud',g:'☾',el:'mind',m:1.1},ward:{n:'Ward',g:'◈',self:1},wave:{n:'Madness Wave',g:'☾☾',el:'mind',m:1.1,all:1},
 smash:{n:'Rage Smash',g:'⚔⚔',el:'phys',m:1.8},roar:{n:'Mad Roar',g:'☾☾',el:'mind',m:1,all:1}};
const SEQN=s=>s>=10?'Mundane':`Sequence ${s}`;
// ---- world ----
const REGIONS={
 tingen:{n:'Tingen',d:'A quiet university city in Loen. Where your story starts.',x:30,y:38,weather:{rain:10,fog:6,crimson:2},
  locs:[{id:'east',n:'Iron Cross Street',d:'Petty cultists and stray dogs.',pool:['cultist','hound'],cnt:[1,2],scene:'street',wmob:{crimson:'moonmad'}},
        {id:'marsh',n:'Tingen Outskirts',d:'Woods and marsh. Bramble Beasts and insect swarms.',pool:['bramble','hound','mosq','larva'],cnt:[1,2],scene:'marsh',wmob:{rain:'marshm',fog:'owl'}},
        {id:'woods',n:'Misty Woods',d:'Quiet woods past the outskirts. Often foggy; strange animals in fog.',pool:['bramble','hound'],cnt:[1,2],scene:'marsh',wmob:{fog:'rabbit'},foggy:1}],
  contacts:['mags','hester','smyrin','rook'],town:{sky:'#3a4250',bld:['#4a4038','#3a3a44','#4a3a3a','#38403a','#443a48']}},
 backlund:{n:'Backlund',d:'The capital. Fog, factories and far more Beyonders.',x:58,y:30,weather:{fog:14,rain:6,crimson:3},
  locs:[{id:'east2',n:'East Borough',d:'Organised cults and rogue Beyonders.',pool:['cultist','acolyte','rogue','shadowh'],cnt:[2,3],scene:'street',wmob:{fog:'wraith',crimson:'howler'}},
        {id:'sewer',n:'Backlund Sewers',d:'Worms that eat gems. Things that eat spirits.',pool:['gemworm','spiriteater','shadowh'],cnt:[2,3],scene:'sewer'},
        {id:'chapel',n:'The Old Chapel',d:'A Folk of Rage lost control here. Boss.',boss:['candle','lostb','shadowh'],scene:'chapel'}],
  contacts:['glass'],town:{sky:'#5a5a60',bld:['#3a3436','#2e2e34','#3a3030','#30343a','#36303a'],fog:1}},
 sea:{n:'Berserk Sea',d:'Pirate waters and strange fish. Storms are common.',x:70,y:72,weather:{storm:12,rain:8},
  locs:[{id:'waters',n:'Pirate Waters',d:'Pirates, birds and sea creatures. Fought on deck.',pool:['pirate','squid','blackfish','parrot','warbird'],cnt:[2,3],scene:'deck',wmob:{rain:'manhalf',storm:'manhalf'}},
        {id:'reef',n:'Lavos Reef',d:'Squid grounds, murlocs and conches.',pool:['squid','murloc','conch','marlin'],cnt:[2,3],scene:'reef',wmob:{storm:'diver',rain:'manhalf'}}],
  contacts:['vane'],town:{sky:'#2a3a4a',bld:['#4a3a2a','#3a3428','#4a4030','#38342a','#40382c'],port:1}}
};
const ROUTES={'tingen-backlund':{cost:8,n:'Steam train'},'backlund-sea':{cost:30,n:'Ship from Pritz Harbor'},'tingen-sea':{cost:36,n:'Train and ship'}};
const route=(a,b)=>ROUTES[a+'-'+b]||ROUTES[b+'-'+a];
const MERCS={
 thug:{n:'Thug',cost:12,st:{phy:6,end:7,mnd:3,spi:0,spd:3},weapon:'cane',body:'greatcoat',skills:['guard'],look:{coat:'#4a3a2a',trim:'#8a6a4a',hat:'cap'}},
 marksman:{n:'Marksman',cost:15,st:{phy:4,end:4,mnd:4,spi:0,spd:6},weapon:'revolver',body:'wool',skills:['guard'],look:{coat:'#2a3a2a',trim:'#7a9a6a',hat:'wide'}},
 doctor:{n:'Street Doctor',cost:18,st:{phy:3,end:4,mnd:6,spi:0,spd:4},weapon:'knife',body:'wool',skills:['patch'],look:{coat:'#3a3a3a',trim:'#e8e8e8',hat:'bowler'}},
 deckhand:{n:'Deckhand',cost:16,st:{phy:7,end:6,mnd:4,spi:0,spd:5},weapon:'knife',body:'greatcoat',skills:['guard'],look:{coat:'#3a4a5a',trim:'#c8c8c8',hat:'cap'}}
};
// ---- people (original characters) ----
const CONTACTS={
 mags:{n:'Mags',role:'Dock foreman, Tingen',meet:'She runs the day labourers, and the ones who\'ll fight for pay.',req:()=>true,hint:'The dock foreman knows everyone who\'ll work for coin.',
  offers:[{kind:'merc',cls:'thug'},{kind:'merc',cls:'marksman'},{kind:'merc',cls:'doctor'}]},
 hester:{n:'Madame Hester',role:'Fortune teller, Tingen',meet:'You find her reading cards in a tea shop.',req:()=>G.wins>=1,hint:'People talk of a fortune teller who only reads for those who have seen a little danger. (Win a fight.)',
  offers:[{kind:'formula',f:'fool9',price:20},{kind:'formula',f:'dark9',price:24},{kind:'unlock',id:'gather_tingen',req:'beyonder',reqd:'Once you are a Beyonder she invites you to a gathering.'}]},
 smyrin:{n:'Old Smyrin',role:'Antique dealer, Tingen',meet:'His shop sells more than antiques, if he trusts you.',req:()=>(G.wr.tingen||0)>=3,hint:'An old antique dealer only deals with people the streets know. (Win 3 fights in Tingen.)',
  offers:[{kind:'unlock',id:'market_tingen'},{kind:'formula',f:'error9',price:24}]},
 rook:{n:'Rook',role:'Bounty hunter, Tingen',meet:'You share a table at a dockside bar.',req:()=>(G.locw.marsh||0)>=2,hint:'A bounty hunter drinks with people who hunt in the outskirts. (Win 2 fights in the Tingen Outskirts.)',
  offers:[{kind:'formula',f:'red9',price:22}]},
 glass:{n:'Mr. Glass',role:'Masked gentleman, Backlund',meet:'A card slides under your door: an invitation.',req:()=>isBeyonder()&&(G.wr.backlund||0)>=1,hint:'A masked gentleman invites only Beyonders who have proven themselves in the capital. (Be a Beyonder, win a fight in Backlund.)',
  offers:[{kind:'formula',f:'vis9',price:30},{kind:'formula',f:'door9',price:30},{kind:'unlock',id:'gather_backlund'},{kind:'unlock',id:'market_backlund',req:'dig50',reqd:'Digest your potion to 50% first.'}]},
 vane:{n:'Captain Vane',role:'Smuggler, Berserk Sea',meet:'She needs extra hands on deck, and pays in favours.',req:()=>(G.wr.sea||0)>=2,hint:'A smuggler captain hires only crews that survived these waters. (Win 2 fights at sea.)',
  offers:[{kind:'unlock',id:'market_sea'},{kind:'formula',f:'tyrant9',price:26},{kind:'merc',cls:'deckhand'}]}
};
const VENUES={
 gather_tingen:{n:'Tingen Beyonder Gathering',region:'tingen',kind:'gather',host:'A masked host',
  say:['"Masks on. No names. Trade fairly or leave."','"Someone here wants help with a job. Ask around the table."'],
  pool:{star:70,illusion:65,mbflower:55,goathorn:80,c_fool9:110,c_red9:110,c_dark9:110},formulas:{fool8:60,red8:60,vis8:60,dark8:60},allies:['fool','red','dark','vis'],allyN:2,allyTiers:[0,9]},
 gather_backlund:{n:'Backlund Gathering',region:'backlund',kind:'gather',host:'Mr. Glass',
  say:['"Welcome back. The fog keeps our secrets."','"Several of our guests are looking for partners."'],
  pool:{star:55,illusion:55,goathorn:70,salamander:75,mbflower:50,lavos:45,blackfish:45,c_vis9:110,c_door9:110,c_fool8:280,c_tyrant9:110,c_error9:110,glasseye:120},
  formulas:{fool8:55,red8:55,vis8:55,tyrant8:55,dark8:55,door8:55,error8:55,dark9:40,door9:40,error9:40,tyrant9:40},allies:PK,allyN:3,allyTiers:[0,9,8]},
 market_tingen:{n:'Smyrin\'s Back Room',region:'tingen',kind:'market',host:'Old Smyrin',
  say:['"Don\'t touch the mirror. Unless you\'re buying it."','"Everything here has a history. Some of it is still happening."'],
  pool:{coin:14,pendant:20,mirror:70,rose:60,mbflower:60,sachet:14,watch:32,doll:120,noose:90}},
 market_backlund:{n:'Backlund Black Market',region:'backlund',kind:'market',host:'A hooded dealer',
  say:['"Cash only. Questions cost extra."','"Fresh from a sealed vault. Don\'t ask which."'],
  pool:{silverdagger:34,heavyrev:60,bonecharm:85,watch:30,marsh:60,lily:65,rose:55,bell:70,mirror:75,matchbox:100,glasseye:95,c_red9:120,c_vis9:120}},
 market_sea:{n:'Vane\'s Hold',region:'sea',kind:'market',host:'Captain Vane',
  say:['"Salvage, mostly. Some of it bites."','"If it came from the reef, I have it."'],
  pool:{manhal:50,lavos:35,heavyrev:55,vest:45,pitcher:65,conch:45,bladder:45,shackle:80,c_tyrant9:120}}
};
const SHOP={cane:6,swordcane:28,knife:5,revolver:24,greatcoat:30,vest:50,robe:40,sachet:16,coin:14,pendant:22};
const MENTORS={
 tingen:[{id:'box',n:'Boxing Club',stat:'phy',cost:6,gain:.6},{id:'dock',n:'Dock Work',stat:'end',cost:-3,gain:.4,d:'Pays you 3 soli'},{id:'fence',n:'Fencing Lessons',stat:'spd',cost:8,gain:.6},
  {id:'pray',n:'Evening Prayer',stat:'mnd',cost:4,gain:.5},{id:'hspirit',n:'Hester\'s Spirit Lessons',stat:'spi',cost:10,gain:.6,req:()=>G.met.hester,reqd:'Meet Madame Hester'}],
 backlund:[{id:'gbox',n:'Gentlemen\'s Boxing',stat:'phy',cost:14,gain:1},{id:'gfence',n:'Fencing Master',stat:'spd',cost:14,gain:1},{id:'psy',n:'Psychology Lectures',stat:'mnd',cost:12,gain:1},
  {id:'lift',n:'Factory Shifts',stat:'end',cost:-5,gain:.6,d:'Pays you 5 soli'},{id:'gspirit',n:'Mr. Glass\'s Circle',stat:'spi',cost:16,gain:1,req:()=>G.met.glass,reqd:'Meet Mr. Glass'}],
 sea:[{id:'deck',n:'Deck Work',stat:'end',cost:-4,gain:.8,d:'Pays you 4 soli'},{id:'swim',n:'Night Swims',stat:'spd',cost:0,gain:.6},{id:'brawl',n:'Deck Brawls',stat:'phy',cost:0,gain:.7},{id:'stars',n:'Reading the Stars',stat:'spi',cost:6,gain:.6}]
};
const TRAIN_CD=45000,ASK_CD=30000,ROT=600000;
const NAMES=['Tom','Ada','Bill','Rose','Jack','Nell','Hugh','Mabel','Silas','Ivy','Edgar','Clara','Owen','Lydia','Felix','Greta'];
const COATS2=['#7a2a22','#575b6a','#2f4a6e','#2e5a3a','#5a3a6e','#6e5a2a','#3a3a3a','#7a4a2a','#1c1c24'];
const TRIMS2=['#d88a4a','#c9c3b4','#9ab8d8','#c9a24a','#b0d0a0','#e0a0c0','#e8e8e8'];
const HAIRS=['#1c1820','#3a2418','#5a3a22','#8a6a3a','#c8b080','#7a2a1a','#d0d0d0'];
const SKINS=['#f0d0b0','#e2c4a6','#c99a78','#a87850','#7a5034','#5a3a24'];
const HATS2=['top','bowler','wide','cap','none'];

// ======================= SAVE / STATS =======================
let G=null;
const SAVE='btf_save4';
function save(){try{localStorage.setItem(SAVE,JSON.stringify(G));}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem(SAVE));}catch(e){return null;}}
const me=()=>G.party[0];
const isBeyonder=()=>!!me().path;
const can=c=>G.money>=c-1e-9;
function eq(m){return [m.weapon,m.body,m.acc,m.art].filter(Boolean).map(i=>ITEMS[i]);}
function capsOf(m){
 let c;if(m.merc)return {...MERCS[m.cls].st};
 if(!m.path)c={...HUMAN};
 else{const P=PATHS[m.path],i=m.seq===9?0:1,prev=i===0?HUMAN:P.caps[0],peak=P.caps[i],f=.25+.75*m.dig/100;c={};for(const k in STATS)c[k]=prev[k]+(peak[k]-prev[k])*f;}
 if(m.trait==='all')for(const k in c)c[k]*=1.05;else if(m.trait&&c[m.trait])c[m.trait]*=1.2;
 for(const k in c)c[k]=Math.floor(c[k]*10)/10;return c;
}
function peakOf(m){const t=m.path?PATHS[m.path].caps[m.seq===9?0:1]:HUMAN;const c={...t};if(m.trait==='all'){for(const k in c)c[k]=Math.floor(c[k]*1.05*10)/10;}else if(m.trait)c[m.trait]=Math.floor(c[m.trait]*1.2*10)/10;return c;}
function statsOf(m){return m.merc?{...MERCS[m.cls].st}:m.st;}
function derived(m){
 const s=statsOf(m),d={hp:16+Math.floor(s.end*3.5),mind:12+s.mnd*3,sp:Math.round(s.spi*2)+(m.path?6:0),spd:s.spd*2,accB:s.spd*1.5,phyB:s.phy*.9,spiM:.5+s.spi*.075,defP:s.end*.012,defM:s.mnd*.018,dmgB:0};
 for(const i of eq(m)){d.hp+=i.hp||0;d.mind+=i.mind||0;d.sp+=i.sp||0;d.spd+=i.spd||0;d.accB+=i.accB||0;d.dmgB+=i.dmgB||0;}
 d.hp=Math.max(1,Math.round(d.hp));d.mind=Math.max(1,Math.round(d.mind));d.sp=Math.max(0,d.sp);d.spd=Math.round(d.spd);return d;
}
// known skills (from Sequences) and the 4 ability slots
function knownSkills(m){if(m.merc)return [...MERCS[m.cls].skills.filter(s=>s!=='guard')];const s=[];if(m.path){s.push(...PATHS[m.path].sk[0]);if(m.seq===8)s.push(...PATHS[m.path].sk[1]);}return s;}
function slotsOf(m){if(m.merc)return knownSkills(m);const k=knownSkills(m);m.slots=(m.slots||[]).filter(x=>k.includes(x)).slice(0,4);return m.slots;}
function autoSlot(m){m.slots=m.slots||[];for(const s of knownSkills(m))if(m.slots.length<4&&!m.slots.includes(s))m.slots.push(s);}
function skillsOf(m){const s=['atk','guard',...slotsOf(m)];if(m.art&&ITEMS[m.art].move)s.push(ITEMS[m.art].move);return s;}
const seqName=m=>PATHS[m.path].seq[seqIdx(m.seq)];
function seqLabel(m){return m.merc?'Mercenary':m.path?`Sequence ${m.seq} · ${seqName(m)}`:'Mundane';}
const seqOf=m=>m.path?m.seq:10;
const hasMat=(k,n=1)=>(G.mats[k]||0)>=n;
let addMat=(k,n=1)=>{G.mats[k]=(G.mats[k]||0)+n;};
function grow(m,k,amt){if(m.merc)return 0;const c=capsOf(m)[k];const b=m.st[k];m.st[k]=Math.max(b,Math.min(c,b+amt));return m.st[k]-b;}
function digest(m,amt){if(m.merc||!m.path)return 0;const b=m.dig;m.dig=Math.min(100,m.dig+amt);return m.dig-b;}

// ======================= VIEW SWITCHING =======================
let MODE='title';
function setMode(m){MODE=m;$('app').style.display=m==='page'?'block':'none';$('battle').style.display=m==='page'?'none':'flex';$('title').style.display=m==='title'?'block':'none';
 $('bov').style.display=m==='battle'?'':'none';$('bbar').style.display=m==='battle'?'':'none';$('bresult').style.display='none';tipHide();fitStage();}
function fitStage(){const bar=MODE==='battle'?100:0;const lim=Math.min(innerWidth-24,(innerHeight-bar-24)*W/H);let w=Math.min(W,lim);
 // snap so one art pixel (PX canvas px) covers a whole number of screen pixels
 const d=devicePixelRatio||1,n=Math.round(PX*w*d/W),nf=Math.max(1,Math.floor(PX*lim*d/W)),k=Math.min(n,nf);w=W*k/PX/d;const s=$('stage');s.style.width=w+'px';s.style.height=(w*H/W)+'px';$('bbar').style.width=w+'px';}
addEventListener('resize',fitStage);
let TAB='explore';const AFTER=[];
function page(tab){if(tab)TAB=tab;if(B&&!B.over)B.over='left';setMode('page');for(const k in U)delete U[k];
 const tabs=[['explore','Explore'],['map','Map'],['party','Party'],['equip','Inventory'],['people','Connections'],['index','Index']];
 $('nav').innerHTML=TAB==='create'?`<span class="brand">MYSTERY JUEGO</span>`:`<span class="brand">MYSTERY JUEGO</span>${tabs.map(([k,n])=>`<span class="tab ${TAB===k?'on':''}" onclick="page('${k}')">${n}</span>`).join('')}
 <span class="right"><span>${REGIONS[G.region].n}</span><span class="money">${cash(G.money)}</span><button onclick="page('settings')">Settings</button><button onclick="toggleDebug()" title="Debug panel (\`)">⚙</button><button onclick="save();titleScreen()">Menu</button></span>`;
 const F={explore:pExplore,town:pTown,map:pMap,party:pParty,abil:pAbil,equip:pEquip,people:pPeople,index:pIndex,venue:pVenue,shop:pShop,apoth:pApoth,potion:pPotion,create:pCreate,train:pTrain,bar:pBar,alley:pAlley}[TAB];
 AFTER.length=0;$('page').innerHTML=F();AFTER.forEach(f=>f());if(DBG)drawDebug();
}
function toast(msg){const d=document.createElement('div');d.innerHTML=msg;d.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#17131c;border:1px solid #c9a24a;padding:10px 18px;z-index:30;color:#e8e2d4;max-width:640px';document.body.appendChild(d);setTimeout(()=>d.remove(),3400);}
const cdLeft=k=>Math.max(0,(G.cd[k]||0)-Date.now());
const cdSpan=k=>`<span data-until="${G.cd[k]||0}">${Math.ceil(cdLeft(k)/1000)}s</span>`;
setInterval(()=>{if(MODE!=='page')return;let refresh=false;document.querySelectorAll('[data-until]').forEach(e=>{const s=Math.ceil((+e.dataset.until-Date.now())/1000);if(s>0)e.textContent=s>=60?`${Math.floor(s/60)}m ${s%60}s`:s+'s';else if(!e.dataset.done){e.dataset.done=1;refresh=true;}});if(refresh&&document.activeElement.tagName!=='INPUT')page();},1000);
// hover tooltips for anything with data-tip (pages and battle HUD)
document.addEventListener('mouseover',ev=>{if(MODE==='title')return;const el=ev.target.closest&&ev.target.closest('[data-tip]');if(!el){if(ev.target!==cv)tipHide();return;}
 tip.innerHTML=el.dataset.tip;tipShow();const r=el.getBoundingClientRect();tip.style.left=Math.min(innerWidth-260,r.right+8)+'px';tip.style.top=Math.min(innerHeight-180,r.top)+'px';});
const esc=s=>s.replace(/"/g,'&quot;');

// ======================= TITLE =======================
function titleScreen(){setMode('title');for(const k in U)delete U[k];weather='clear';SCENE='street';const sv=load();
 $('title').innerHTML=`<h1>MYSTERY JUEGO</h1><div class="menu">
 ${sv?`<button onclick="G=load();page('explore')">Continue · ${sv.party[0].name}</button>`:''}<button onclick="newCharacter()">New Game</button></div>`;}
function newMember(name,look,weapon){return {id:'me',name,look,weapon,body:'wool',acc:null,art:null,path:null,seq:0,dig:0,slots:[],trait:null,st:{phy:3,end:3,mnd:3,spi:0,spd:3}};}
function blankGame(){return {party:[newMember('Nameless',{coat:'#2f4a6e',trim:'#c9c3b4',hat:'bowler',hair:'#3a2418',skin:'#e2c4a6',long:1},'cane')],
 money:20,mats:{},items:[],seen:{},wins:0,wr:{},locw:{},merc:0,region:'tingen',met:{},unlocked:{},formulas:{},cd:{},deals:{}};}

// ======================= CHARACTER CREATOR =======================
let CC;
const rollTrait=()=>rand(Object.keys(STATS));
function newCharacter(){G=blankGame();CC={name:'',look:{...me().look},weapon:'cane',fresh:1,trait:rollTrait()};page('create');}
function editLook(){CC={name:me().name,look:{...me().look},weapon:me().weapon};page('create');}
function pCreate(){
 const L=CC.look,sw=(arr,key)=>arr.map(c=>`<span class="sw ${L[key]===c?'on':''}" style="background:${c}" onclick="CC.look.${key}='${c}';page()"></span>`).join('');
 AFTER.push(()=>{drawPreview('prev',{...lookUnit(L,CC.weapon,120,280),...gearVis({weapon:CC.weapon,body:'wool'})},1.25);const n=$('ccname');n.focus();n.setSelectionRange(n.value.length,n.value.length);});
 return `<h2>${CC.fresh?'Create your character':'Edit looks'}</h2><p class="small">${CC.fresh?'You start as an ordinary person in Tingen: no Sequence, no allies. Every stat is capped at 5 (Spirit 0) until you drink a potion.':''}</p>
 <div class="grid2" style="grid-template-columns:1fr 360px;margin-top:14px"><div class="box">
 <h3 style="margin-top:0">Name</h3><input type="text" id="ccname" maxlength="16" placeholder="Name" value="${CC.name}" oninput="CC.name=this.value">
 ${CC.fresh?`<h3>Birth trait</h3><div style="display:flex;flex-wrap:wrap;gap:6px">${[...Object.keys(STATS),'all'].map(k=>`<span class="opt ${CC.trait===k?'on':''}" onclick="CC.trait='${k}';page()" title="${k==='all'?'+5% to every stat cap at every Sequence':`+20% to your ${STATS[k]} cap at every Sequence`}">${k==='all'?`${IC('cards',14)} Jack of All Trades`:`${IC(k,14)} Gifted ${STATS[k]}`}</span>`).join('')}</div><p class="small" style="margin-top:4px">${CC.trait==='all'?'+5% to every stat cap at every Sequence.':`+20% to your ${STATS[CC.trait]} cap at every Sequence${CC.trait==='spi'?' (from Sequence 9 on, since humans have none)':''}.`}</p>`:''}
 <h3>Coat</h3>${sw(COATS2,'coat')}<h3>Trim</h3>${sw(TRIMS2,'trim')}
 <h3>Hat</h3>${HATS2.map(h=>`<span class="opt ${L.hat===h?'on':''}" onclick="CC.look.hat='${h}';page()">${h}</span>`).join('')}
 <h3>Coat length</h3><span class="opt ${L.long?'on':''}" onclick="CC.look.long=1;page()">long</span><span class="opt ${!L.long?'on':''}" onclick="CC.look.long=0;page()">short</span>
 <h3>Hair</h3>${sw(HAIRS,'hair')}<h3>Skin</h3>${sw(SKINS,'skin')}
 ${CC.fresh?`<h3>Starting weapon</h3>${['cane','revolver','knife'].map(k=>`<span class="opt ${CC.weapon===k?'on':''}" onclick="CC.weapon='${k}';page()">${itemIcon(k,18)} ${ITEMS[k].n}</span>`).join('')}<p class="small">${itemDesc(CC.weapon)}</p>`:''}
 </div><div class="box" style="text-align:center"><canvas id="prev" width="300" height="380" style="width:300px;background:#2a2d35;image-rendering:pixelated"></canvas>
 <div style="margin-top:14px">${CC.fresh?`<button onclick="titleScreen()">Back to title</button> <button class="gold" onclick="finishCreator()">Begin</button>`:`<button onclick="page('party')">Cancel</button> <button class="gold" onclick="saveLook()">Save</button>`}</div></div></div>`;
}
function lookUnit(L,weapon,x,y){const w=ITEMS[weapon]||{};return {x,y,coat:L.coat,trim:L.trim,pants:'#22212a',hat:L.hat,hair:L.hair,skin:L.skin,eye:'#2a2030',acc:L.trim,long:L.long,cane:w.fx==='cane'?1:0,knife:w.fx==='knife'?1:0};}
function onCanvas(c,fn){const x=c.getContext('2d');x.imageSmoothingEnabled=false;const sv=CX;CX=x;try{fn(x);}finally{CX=sv;x.setTransform(1,0,0,1,0,0);}}
// render a preview canvas at the screen's real pixel density, so art pixels stay even under Windows display scaling
function crisp(c){if(!c.dataset.w){c.dataset.w=c.width;c.dataset.h=c.height;c.dataset.cw=c.clientWidth||c.width;c.dataset.ch=c.clientHeight||c.height;c.style.width=c.dataset.cw+'px';c.style.height=c.dataset.ch+'px';}
 const d=devicePixelRatio||1,W=Math.round(c.dataset.cw*d),H=Math.round(c.dataset.ch*d);if(c.width!==W)c.width=W;if(c.height!==H)c.height=H;return {w:+c.dataset.w,h:+c.dataset.h,k:W/c.dataset.w};}
function drawPreview(id,u,sc=1){const c=$(id);if(!c)return;const Q=crisp(c),s2=Math.max(1,Math.round(PX*sc*Q.k))/PX,ox=Math.round(u.x*(Q.k-s2)),oy=Math.round(u.y*(Q.k-s2));onCanvas(c,x=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#2a2d35';x.fillRect(0,0,c.width,c.height);
 x.setTransform(s2,0,0,s2,ox,oy);x.fillStyle='#1e2026';x.fillRect(-ox/s2,u.y,c.width/s2,60);person(u,false);});}
function finishCreator(){const m=me();m.name=(CC.name||'').trim()||'Nameless';m.look=CC.look;m.weapon=CC.weapon;m.trait=CC.trait;CC=null;save();page('explore');}
function saveLook(){const m=me();m.name=(CC.name||'').trim()||m.name;m.look=CC.look;save();page('party');}

// ======================= EXPLORE =======================
function pExplore(){
 const R=REGIONS[G.region];
 const Wt=Object.entries(R.weather).map(([w,c])=>`${WEATHER[w].n} ${c}%`).join(' · ');
 AFTER.push(()=>drawTown('tprev',true));
 return `<h2>${R.n}</h2><p class="small">${R.d}</p>
 <div class="box click" style="margin-top:12px;padding:0;overflow:hidden;position:relative" onclick="page('town')"><canvas id="tprev" width="1128" height="360" style="width:100%;display:block;aspect-ratio:1128/360"></canvas>
  <div style="position:absolute;left:0;right:0;bottom:0;padding:12px 16px;background:linear-gradient(#0b0a0f00,#0b0a0fe8 60%);display:flex;align-items:center;gap:12px"><b style="font-size:17px">Go into town</b><span class="small">${townBuildings().map(b=>b.n).join(' · ')}${alleyVenues().length?' · a side alley':''}</span><button class="gold" style="margin-left:auto">Enter</button></div></div>
 <h3>Go out</h3><div class="grid3">${R.locs.map(l=>`<div class="box click" onclick="startFight('${l.id}')"><b>${l.n}</b><p class="small">${l.d}</p>
  ${l.wmob?`<p class="small">${Object.entries(l.wmob).map(([w,m])=>`${WEATHER[w].n}: ${G.seen[m]?MOBS[m].n:'???'}`).join(' · ')}</p>`:''}</div>`).join('')}</div>
 <p class="small" style="margin-top:6px">Weather when you go out: usually calm · ${Wt}</p>`;
}
// ======================= TOWN =======================
function townBuildings(){const r=G.region;return [
 {id:'bar',n:r==='sea'||r==='pritz'?'The Salt Barrel':'The Brave Bar',sign:'BAR',col:'#5a3a26',roof:'#2a1a14',awn:['#8a2a22','#d8ccb0'],go:"page('bar')"},
 {id:'shop',n:'General Store',sign:'STORE',col:'#3a4656',roof:'#1e242c',awn:['#2a4a6a','#d8ccb0'],go:"page('shop')"},
 {id:'apoth',n:'Apothecary',sign:'APOTHECARY',col:'#2e4a3a',roof:'#16241c',awn:['#2a6a4a','#d8ccb0'],go:"page('apoth')"},
 {id:'train',n:r==='sea'?'The Docks':'Training Hall',sign:r==='sea'?'DOCKS':'TRAINING',col:'#4a3a46',roof:'#241c24',go:"page('train')"}];}
const alleyVenues=()=>Object.keys(VENUES).filter(k=>VENUES[k].region===G.region&&G.unlocked[k]);
function townLayout(w,h,small){const b=townBuildings(),A=alleyVenues().length>0,gy=h-(small?24:64),gap=A?(small?40:80):0,slot=(w-60-gap)/b.length;
 const out=b.map((B,i)=>{const ww=Math.min(small?150:200,slot-24),L=30+i*slot+(slot-ww)/2+(A&&i>=2?gap:0),hh=(small?80:206)+(i%2)*(small?8:24);return {...B,L,ww,by:gy-hh,hh};});
 return {gy,out,alley:A?{L:30+2*slot,ww:gap}:null};}
function pTown(){const R_=REGIONS[G.region],T=townLayout(1128,360,false);AFTER.push(()=>drawTown('town',false));
 const pos=(L,ww,top,hh)=>`left:${L/1128*100}%;width:${ww/1128*100}%;top:${top/360*100}%;height:${hh/360*100}%`;
 const desc={bar:'Ask around, meet people, hear rumours.',shop:'Weapons, coats, trinkets.',apoth:'Purified Water.',train:'Mentors who raise your stats.'};
 return `<h2>${R_.n} · Town</h2><p class="small">Click a building to go inside. <button onclick="page('explore')" style="margin-left:8px">Back</button></p>
 <div style="position:relative;margin-top:10px"><canvas id="town" class="scene" width="1128" height="360" style="height:auto;aspect-ratio:1128/360"></canvas>
 ${T.out.map(b=>`<div class="bldg" style="${pos(b.L,b.ww,b.by-30,b.hh+30)}" onclick="${b.go}"><span>${b.n}</span></div>`).join('')}
 ${T.alley?`<div class="bldg" style="${pos(T.alley.L,T.alley.ww,T.gy-220,220)}" onclick="page('alley')"><span>Side alley</span></div>`:''}</div>
 <div class="grid3" style="margin-top:12px">${T.out.map(b=>`<div class="box click" onclick="${b.go}"><b>${b.n}</b><p class="small">${desc[b.id]}</p></div>`).join('')}
 ${T.alley?`<div class="box click" onclick="page('alley')"><b>Side alley</b><p class="small">Doors most people walk past.</p></div>`:''}</div>`;}
function pAlley(){const vs=alleyVenues();AFTER.push(()=>drawAlley('vscene'));
 return `<h2>Side Alley</h2><p class="small">You only know these doors because someone told you. ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas>
 <div class="grid3" style="margin-top:12px">${vs.map(k=>`<div class="box click" onclick="VEN='${k}';page('venue')"><b>${VENUES[k].n}</b><p class="small">${VENUES[k].kind==='gather'?'A quiet door. Masks required.':'A back room behind a back room.'}</p></div>`).join('')}</div>`;}
// pixel helpers for page canvases (q = pixel size)
function blk(x,q,X0,Y0,w,h,c){x.fillStyle=c;x.fillRect(Math.round(X0/q)*q,Math.round(Y0/q)*q,Math.max(q,Math.round(w/q)*q),Math.max(q,Math.round(h/q)*q));}
function drawTown(id,small){const c=$(id);if(!c)return;const RG=REGIONS[G.region],T=RG.town,L=townLayout(c.width,c.height,small);onCanvas(c,x=>{const w=c.width,h=c.height,gy=L.gy,q=small?2:4,B=(a,b,ww,hh,col)=>blk(x,q,a,b,ww,hh,col);
 // banded sky with checker dither between bands
 const sk=[shade('#0e0c14',0),shade(T.sky,-.45),shade(T.sky,-.2),T.sky],bh=gy/sk.length;
 sk.forEach((s,i)=>B(0,i*bh,w,bh+q,s));for(let i=1;i<sk.length;i++)for(let xx=0;xx<w;xx+=q*2)for(let r=0;r<2;r++)B(xx+(r%2)*q,i*bh-q*(r+1),q,q,sk[i]);
 B(w-140,small?20:44,small?16:28,small?16:28,'#d8d4c8');B(w-140,small?20:44,small?6:8,small?16:28,'#e8e4d8');
 for(let i=0;i<24;i++){const hh=(small?30:60)+(i*37%5)*(small?8:18),bx=i*52-10;B(bx,gy-hh-(small?6:20),46,hh+40,'#1c1a22');for(let s=0;s<4;s++)B(bx+s*q*2,gy-hh-(small?6:20)-(s+1)*q,46-s*q*4,q,'#1c1a22');}
 if(T.port){B(0,gy-24,w,24,'#16263a');for(let i=0;i<w;i+=q*6)B(i,gy-14+((i/q)%3)*q,q*3,q,'#2a4a68');for(let i=0;i<4;i++){B(120+i*280,gy-110,8,90,'#2a1e14');B(70+i*280,gy-36,110,12,'#3a2a1c');}}
 for(const b of L.out){const {L:X0,ww,by,hh}=b;
  B(X0,by,ww,hh,b.col);for(let r=by+q*2;r<gy;r+=q*3)B(X0,r,ww,q/2>1?q/2:1,shade(b.col,-.18));
  B(X0,by,q,hh,shade(b.col,.15));B(X0+ww-q,by,q,hh,shade(b.col,-.35));
  const rh=small?14:34;for(let s=0;s<rh/q;s++)B(X0-q*2+s*q,by-(s+1)*q,ww+q*4-s*q*2,q,s%3===0?shade(b.roof,.15):b.roof);
  B(X0+ww-q*8,by-rh-q*4,q*4,q*8,'#2a2420');
  if(!small){B(X0+10,by+8,ww-20,22,'#120e10');B(X0+12,by+10,ww-24,18,'#2a2018');x.fillStyle='#e8d8a8';x.font='bold 13px monospace';x.textAlign='center';x.fillText(b.sign,X0+ww/2,by+24);}
  const wy=by+(small?14:44),rows=small?1:2,wsz=small?10:20;for(let r=0;r<rows;r++)for(let k=0;k<3;k++){const wx=X0+14+k*(ww-28-wsz)/2,yy=wy+r*(wsz+24),lit=(b.id.length+r+k)%3!==0;
   B(wx-q,yy-q,wsz+q*2,wsz*1.2+q*2,'#141014');B(wx,yy,wsz,wsz*1.2,lit?'#e8b860':'#2a3040');if(lit)B(wx,yy,wsz,q,'#fff0c0');B(wx+wsz/2-q/2,yy,q,wsz*1.2,'#141014');}
  if(b.awn&&!small){const ay=gy-96;for(let s=0;s<ww/12;s++)B(X0-6+s*12,ay,12,22,b.awn[s%2]);for(let s=0;s<ww/12;s++)B(X0-6+s*12+4,ay+22,4,4,b.awn[s%2]);}
  const dw=small?14:36,dh=small?22:62;B(X0+ww/2-dw/2-q,gy-dh-q,dw+q*2,dh+q,'#120c0e');B(X0+ww/2-dw/2,gy-dh,dw,dh,shade(b.col,-.45));B(X0+ww/2+dw/4,gy-dh/2,q,q,GOLD);B(X0+ww/2-dw/2-q*2,gy-q,dw+q*4,q,'#3a3438');
  if(!small){x.fillStyle='rgba(255,200,120,.08)';x.fillRect(X0-20,gy-90,ww+40,90);}}
 if(L.alley){const a=L.alley;B(a.L,gy-(small?60:200),a.ww,small?60:200,'#08070a');B(a.L+a.ww/2-q*2,gy-(small?26:80),q*4,q*6,'#6a4aa0');B(a.L+a.ww/2-q,gy-(small?26:80)+q,q*2,q*4,'#c0a0ff');
  B(a.L+q*2,gy-q*6,q*5,q*6,'#2a2018');}
 B(0,gy,w,h-gy,'#24222a');B(0,gy,w,q,'#3a3842');for(let i=0;i<w;i+=40)B(i+(Math.floor(i/40)%2)*20,gy+(small?10:28),28,q,'#302e36');
 for(let i=0;i<5;i++){const lx=60+i*250;B(lx,gy-(small?50:124),q*2,small?50:124,'#0a0a0e');B(lx-q*2,gy-(small?56:136),q*6,q*3,'#ffd27a');if(!small){x.fillStyle='rgba(255,210,122,.1)';x.beginPath();x.arc(lx+q,gy-120,40,0,7);x.fill();}}
 if(T.fog){x.fillStyle='rgba(180,180,190,.16)';x.fillRect(0,0,w,h);}});}
function drawAlley(id){const c=$(id);if(!c)return;onCanvas(c,x=>{const w=c.width,h=c.height,q=4,B=(a,b,ww,hh,col)=>blk(x,q,a,b,ww,hh,col);
 B(0,0,w,h,'#0a090c');B(w/2-140,0,280,h,'#141218');for(let r=0;r<h;r+=12)for(let i=0;i<w;i+=40)B(i+(r/12%2)*20,r,36,8,(i+r)%3?'#18161c':'#1c1a20');
 B(0,0,w/2-150,h,'#100e12');B(w/2+150,0,w/2-150,h,'#100e12');
 for(const [dx,col] of [[-90,'#2a2038'],[90,'#1a1a1e']]){B(w/2+dx-26,h-130,52,110,'#08070a');B(w/2+dx-22,h-126,44,106,col);B(w/2+dx+12,h-76,q,q,GOLD);}
 B(w/2-q*2,30,q*4,q*6,'#6a4aa0');B(w/2-q,34,q*2,q*4,'#c0a0ff');x.fillStyle='rgba(160,120,255,.1)';x.beginPath();x.arc(w/2,44,90,0,7);x.fill();
 B(w/2-150,h-34,60,34,'#2a2018');B(w/2-142,h-58,40,24,'#34281c');B(w/2+100,h-30,50,30,'#2a2018');B(0,h-20,w,20,'#1a181e');});}
function pBar(){const ask=cdLeft('ask');AFTER.push(()=>drawRoom('vscene','bar'));
 const unmet=REGIONS[G.region].contacts.filter(c=>!G.met[c]);
 return `<h2>${townBuildings()[0].n}</h2><p class="small">${cash(G.money)} <button onclick="page('town')" style="margin-left:10px">Back to town</button></p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">Barkeep:</span> "${unmet.length?'Plenty of folk in tonight. Some of them even talk.':'Same faces as always.'}"</div>
 <div class="box" style="margin-top:12px"><div class="item"><span><b>Ask around</b><br><span class="small">Hear about useful people, pick up gossip, or find trouble.</span></span><button ${ask?'disabled':''} onclick="askAround()">${ask?cdSpan('ask'):'Ask around'}</button></div></div>`;}
function askAround(){
 if(cdLeft('ask'))return;G.cd.ask=Date.now()+ASK_CD;
 const unmet=REGIONS[G.region].contacts.filter(c=>!G.met[c]);const ready=unmet.filter(c=>CONTACTS[c].req());
 if(ready.length&&Math.random()<.6){const c=ready[0];G.met[c]=1;save();toast(`You met ${CONTACTS[c].n}. ${CONTACTS[c].meet}`);page('people');return;}
 const r=Math.random();
 if(unmet.length&&r<.4){toast(CONTACTS[rand(unmet)].hint);}
 else if(r<.65){const n=1+Math.random()*4;G.money+=Math.round(n*12)/12;toast(`You pick up gossip and a few coins (+${cash(Math.round(n*12)/12)}).`);}
 else if(r<.85){save();toast('A rumour leads you into trouble…');setTimeout(()=>startFight(REGIONS[G.region].locs[0].id),700);return;}
 else toast(unmet.length?'Nobody interesting tonight.':'You already know everyone worth knowing here.');
 save();page();
}
// ======================= TRAINING =======================
let TM='me';
function pTrain(){
 const list=G.party.filter(m=>!m.merc);const m=list.find(x=>x.id===TM)||me();TM=m.id;const c=capsOf(m);AFTER.push(()=>drawRoom('vscene','train'));
 return `<h2>${townBuildings()[3].n}</h2><p class="small">Each mentor needs ${TRAIN_CD/1000}s between sessions. Stats can't pass your current cap; digesting your potion raises it. Mercenaries don't train. <button onclick="page('town')" style="margin-left:8px">Back to town</button></p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas>
 <div style="margin:10px 0">${list.map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="TM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <div class="grid2"><div class="box"><b style="color:#c9a24a">${m.name}</b> <span class="small">· ${seqLabel(m)}</span>${statBlock(m)}</div>
 <div class="box"><b>Mentors in ${REGIONS[G.region].n}</b>${MENTORS[G.region].filter(t=>t.stat!=='spi'||c.spi>0).map(t=>{const key=t.id+':'+m.id,cd=cdLeft(key),capped=m.st[t.stat]>=c[t.stat],lock=t.req&&!t.req(),cant=t.cost>0&&!can(t.cost);
  return `<div class="item"><span>${IC(t.stat)} ${t.n} <span class="small">· ${STATS[t.stat]} +${t.gain}</span><br><span class="small">${lock?t.reqd:capped?`${STATS[t.stat]} is at its cap (${c[t.stat]})`:t.d||(t.cost?`${cash(t.cost,12)} a session`:'Free')}${m.path?' · +3% digestion':''}</span></span>
  <button ${cd||capped||lock||cant?'disabled':''} onclick="train('${t.id}')">${cd?cdSpan(key):'Train'}</button></div>`;}).join('')}</div></div>`;
}
function train(id){const t=MENTORS[G.region].find(x=>x.id===id),m=G.party.find(x=>x.id===TM),key=id+':'+m.id;if(cdLeft(key))return;
 G.money-=t.cost;G.cd[key]=Date.now()+TRAIN_CD;const g=grow(m,t.stat,t.gain);const d=0;save();
 toast(`${m.name}: ${STATS[t.stat]} +${g.toFixed(1)}${d?` · digestion +${d}%`:''}${t.cost<0?` · earned ${cash(-t.cost)}`:''}`);page();}
function statBlock(m){const s=statsOf(m),c=capsOf(m),top=peakOf(m);
 return `<div style="margin-top:8px;display:grid;gap:5px">${Object.keys(STATS).filter(k=>c[k]>0).map(k=>`<div class="statrow" data-tip="${esc(`<b>${STATS[k]}</b><div class=small>${STATD[k]}<br>Now ${s[k].toFixed(1)} · current cap ${c[k]}${m.path?` · Seq ${m.seq} peak ${top[k]}`:''}${m.trait===k?'<br>Birth trait: +20% cap':m.trait==='all'?'<br>Birth trait: +5% cap':''}</div>`)}"><span>${IC(k,14)} ${STATS[k]}${m.trait===k?' <span style="color:#c9a24a">★</span>':''}</span><div class="bar st"><i style="width:${Math.min(100,s[k]/c[k]*100)}%"></i></div><span>${Math.floor(s[k])} / ${Math.floor(c[k])}</span></div>`).join('')}
 ${m.path?`<div class="statrow" data-tip="${esc(`<b>Digestion</b><div class=small>Fights and training digest your potion. It raises your stat caps toward the Sequence's peak. At 100% the next potion can't fail.</div>`)}"><span>Digestion</span><div class="bar dg"><i style="width:${m.dig}%"></i></div><span>${Math.floor(m.dig)}%</span></div>`:''}</div>`;}
// ======================= MAP =======================
function pMap(){
 const nodes=Object.entries(REGIONS);
 const lines=Object.keys(ROUTES).map(r=>{const [a,b]=r.split('-');return `<line x1="${REGIONS[a].x}" y1="${REGIONS[a].y}" x2="${REGIONS[b].x}" y2="${REGIONS[b].y}" stroke="#4a4052" stroke-width="2" stroke-dasharray="6 6" vector-effect="non-scaling-stroke"/>`;}).join('');
 return `<h2>Map</h2><p class="small">Travel between regions. Each has its own foes, weather, people and markets.</p>
 <div class="map" style="margin-top:12px"><svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100"><rect width="100" height="100" fill="#15121a"/>
 <path d="M0,58 C20,52 35,66 50,60 S80,52 100,58 L100,100 L0,100Z" fill="#0d1822"/>${lines}</svg>
 ${nodes.map(([k,r])=>`<div class="node ${G.region===k?'here':''}" style="left:${r.x}%;top:${r.y}%" onclick="travel('${k}')"><div class="dot"></div><div class="lab">${r.n}${G.region===k?' · you are here':` · ${cashT(route(G.region,k).cost)}`}</div></div>`).join('')}</div>
 <div class="grid3" style="margin-top:12px">${nodes.map(([k,r])=>`<div class="box"><b>${r.n}</b><p class="small">${r.d}</p>${G.region===k?'<p class="small">You are here.</p>':`<button style="margin-top:6px" onclick="travel('${k}')" ${!can(route(G.region,k).cost)?'disabled':''}>${route(G.region,k).n} · ${cash(route(G.region,k).cost)}</button>`}</div>`).join('')}</div>`;
}
function travel(k){if(k===G.region)return;const r=route(G.region,k);if(!can(r.cost)){toast('Not enough money.');return;}G.money-=r.cost;G.region=k;save();toast(`You arrive in ${REGIONS[k].n}.`);page('explore');}
// ======================= PARTY =======================
function pParty(){
 AFTER.push(()=>G.party.forEach((m,i)=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('pv'+i,u);}));
 return `<h2>Party</h2><p class="small">Up to 3 members. Beyonder allies come from deals at gatherings; mercenaries are hired through contacts (Mags at the Tingen docks).</p>
 <div class="grid3" style="margin-top:12px">${G.party.map((m,i)=>{const d=derived(m);return `<div class="box"><canvas id="pv${i}" width="160" height="230" style="width:120px;display:block;margin:0 auto 8px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}${m.ally?' · Ally':''}</div>
  <p class="small">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}${d.sp?` &nbsp; ${IC('sp',13)} ${d.sp}`:''}</p>${m.merc?'':statBlock(m)}
  <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">${m.merc||m.ally?`<button onclick="dismiss('${m.id}')">${m.merc?'Dismiss':'Part ways'}</button>`:`<button onclick="editLook()">Edit looks</button>`}
  ${m.merc?'':`<button onclick="AB='${m.id}';page('abil')">Abilities</button><button class="${m.seq<=6?'':'gold'}" onclick="PM='${m.id}';page('potion')">Potions</button><button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button>`}</div></div>`;}).join('')}</div>`;
}
let AB='me';
function skillTile(id,on,click){const s=SKILLS[id];return `<div class="tile ${on?'r2':''} ${s.art?'r3':''}" style="width:150px;height:auto;padding:8px;align-items:flex-start" ${click?`onclick="${click}"`:''} data-tip="${esc(`<b>${s.n}</b><div class=small style='color:#c9a24a'>${s.tag}</div><div class=small>${s.d}</div>`)}"><span style="color:#e8e2d4;font-size:13px">${s.n}</span><span class="small">${s.tag}</span><span class="small" style="color:#7ab4e8">${s.sp?s.sp+' SP':'free'}</span></div>`;}
function pAbil(){const m=G.party.find(x=>x.id===AB)||me();AB=m.id;const known=knownSkills(m),sl=slotsOf(m);
 const art=m.art&&ITEMS[m.art].move;
 return `<h2>Abilities · ${m.name}</h2><p class="small">Your weapon attack and Guard are always available. Fill up to ${nSlots(m)} ability slots from what your Sequences know (5 from Sequence 7). A mystical item with a move adds its own slot. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div class="box" style="margin-top:12px"><b>Equipped</b><div class="inv" style="grid-template-columns:repeat(auto-fill,150px)">
  <div class="tile" style="width:150px;height:auto;padding:8px;align-items:flex-start">${itemIcon(m.weapon,20)}<span style="color:#e8e2d4;font-size:13px">${ITEMS[m.weapon].n}</span><span class="small">Weapon · fixed</span></div>
  <div class="tile" style="width:150px;height:auto;padding:8px;align-items:flex-start"><span style="color:#e8e2d4;font-size:13px">Guard</span><span class="small">Built in · fixed</span></div>
  ${[0,1,2,3,4].slice(0,nSlots(m)).map(i=>sl[i]?skillTile(sl[i],1,`unslot('${sl[i]}')`):'<div class="tile dis" style="width:150px;height:76px"><span class="n">empty slot</span></div>').join('')}
  ${art?skillTile(art,0,''):'<div class="tile dis" style="width:150px;height:76px"><span class="n">artifact slot</span></div>'}</div><p class="small" style="margin-top:6px">Click an equipped ability to remove it.</p></div>
 <div class="box" style="margin-top:12px"><b>Known</b> <span class="small">· click to slot</span><div class="inv" style="grid-template-columns:repeat(auto-fill,150px)">${known.length?known.map(s=>skillTile(s,sl.includes(s),sl.includes(s)?'':`doSlot('${s}')`)).join(''):'<p class="small">Drink a potion to learn abilities.</p>'}</div></div>`;}
function doSlot(s){const m=G.party.find(x=>x.id===AB);slotsOf(m);if(m.slots.length>=4){toast('All 4 slots are full. Remove one first.');return;}m.slots.push(s);save();page();}
function unslot(s){const m=G.party.find(x=>x.id===AB);m.slots=m.slots.filter(x=>x!==s);save();page();}
function gearVis(m){const o={},b=ITEMS[m.body],a=m.acc&&ITEMS[m.acc],w=ITEMS[m.weapon];
 if(b&&b.vis)Object.assign(o,b.vis);if(a&&a.vis)Object.assign(o,a.vis);
 if(w){o.wpn=m.weapon;if(m.weapon==='swordcane')o.blade=1;if(m.weapon==='silverdagger')o.silver=1;}
 if(m.art)o.artGlow=ITEMS[m.art].glow;return o;}
function partyUnit(m,i){
 const pos=[[130,512],[250,500],[370,518]][i];
 const L=m.merc?{...MERCS[m.cls].look,hair:m.look.hair,skin:m.look.skin,long:0}:m.look;
 const u=lookUnit(L,m.weapon,pos[0],pos[1]);u.eye='#e8e2d4';u.key=m.id;
 if(m.path){u.eye=PATHS[m.path].eye;u.acc=u.eye;}
 Object.assign(u,gearVis(m));
 return u;
}
function hire(k){const c=MERCS[k];if(!can(c.cost)||G.party.length>=3)return;G.money-=c.cost;G.merc++;
 G.party.push({id:'m'+G.merc,name:`${rand(NAMES)} the ${c.n}`,merc:1,cls:k,weapon:c.weapon,body:c.body,acc:null,art:null,look:{hair:rand(HAIRS),skin:rand(SKINS)}});save();toast(`${c.n} hired.`);page();}
function dismiss(id){const m=G.party.find(x=>x.id===id);if(!m.merc){for(const s of ['weapon','body','acc','art'])if(m[s]&&m[s]!=='wool')G.items.push(m[s]);}G.party=G.party.filter(x=>x.id!==id);save();page();}
// ======================= INVENTORY (grid) =======================
let EQM='me',INV='gear';
function tileItem(id,i,m,extra=''){const it=ITEMS[id],cur=m&&m[it.slot]?ITEMS[m[it.slot]]:null;
 const cmp=cur&&cur!==it?`<div class=small style='color:#8d8697'>Equipped now: ${cur.n}</div>`:'';
 return `<div class="tile r${it.r||0}" ${i!==null?`onclick="equip(${i})"`:''} data-tip="${esc(itemTip(id)+cmp+(i!==null?'<div class=small>Click to equip</div>':''))}">${itemIcon(id)}<span class="n">${it.n}</span>${extra}</div>`;}
function tileMat(k,n,extra='',tipx=''){const m=MATS[k];return `<div class="tile ${m.char?'r3':m.price?'':'r1'}" data-tip="${esc(`<b>${m.n}</b><div class=small>${m.d||''}</div>${tipx}`)}">${matIcon(k)}<span class="n">${m.n}</span>${n!=null?`<span class="c">×${n}</span>`:''}${extra}</div>`;}
function pEquip(){
 const m=G.party.find(x=>x.id===EQM)||me();EQM=m.id;const d=derived(m);
 AFTER.push(()=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('eqpv',u);});
 const T=(id,n)=>`<span class="opt ${INV===id?'on':''}" onclick="INV='${id}';page()">${n}</span>`;
 const slotT=sl=>`<div style="text-align:center"><div class="small">${SLOTN[sl].replace('Sealed ','')}</div>${m[sl]?tileItem(m[sl],null,null).replace('class="tile','class="tile eq'):'<div class="tile dis"><span class="n">empty</span></div>'}${!m.merc&&sl!=='weapon'&&m[sl]&&m[sl]!=='wool'?`<span class="opt" style="font-size:11px" onclick="unequip('${sl}')">remove</span>`:''}</div>`;
 const gear=`<div class="grid2" style="grid-template-columns:400px 1fr"><div class="box"><div style="margin-bottom:8px">${G.party.map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="EQM='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div>
  <div style="display:flex;gap:12px"><canvas id="eqpv" width="160" height="230" style="width:110px;height:158px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <div><b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}</div><p class="small" style="margin-top:6px">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}${d.sp?` &nbsp; ${IC('sp',13)} ${d.sp}`:''}<br>${IC('spd',13)} Turn speed ${d.spd}${d.dmgB?` · +${d.dmgB} dmg`:''}</p>
  ${m.merc?'<p class="small" style="color:#e8a49a">Mercenaries bring their own gear. It can\'t be changed.</p>':''}</div></div>
  <div class="inv" style="grid-template-columns:repeat(4,84px)">${['weapon','body','acc','art'].map(slotT).join('')}</div></div>
  <div class="box"><b>Bag</b> <span class="small">· ${G.items.length} items · hover to compare, click to equip on ${m.name.split(' ')[0]}</span>
  <div class="inv">${G.items.length?G.items.map((id,i)=>tileItem(id,i,m)).join(''):'<p class="small">Empty. Buy gear at the General Store or a black market.</p>'}</div></div></div>`;
 const mats=Object.entries(G.mats).filter(([k,n])=>n>0);
 const matv=`<div class="box"><b>Materials</b> <span class="small">· hover for where they come from</span><div class="inv">${mats.length?mats.map(([k,n])=>tileMat(k,n)).join(''):'<p class="small">None yet. Monsters drop ingredients.</p>'}</div></div>`;
 return `<h2>Inventory</h2><div style="margin:10px 0">${T('gear','Gear')}${T('mats','Materials')}</div>${INV==='gear'?gear:matv}`;
}
function equip(i){const m=G.party.find(x=>x.id===EQM);if(m.merc){toast('Mercenaries use their own gear.');return;}const id=G.items[i];const sl=ITEMS[id].slot;G.items.splice(i,1);if(m[sl]&&m[sl]!=='wool')G.items.push(m[sl]);m[sl]=id;save();page();}
function unequip(sl){const m=G.party.find(x=>x.id===EQM);if(m.merc)return;if(m[sl]&&m[sl]!=='wool')G.items.push(m[sl]);m[sl]=sl==='body'?'wool':null;save();page();}
// ======================= SHOPS =======================
const backT=`<button onclick="page('town')" style="margin-left:10px">Back to town</button>`;
function buyTile(id,p){const isItem=!!ITEMS[id];const price=`<span class="p">Buy ${cashT(p)}</span>`;
 const t=isItem?tileItem(id,null,null,price):tileMat(id,G.mats[id]||null,price);
 return t.replace('<div class="tile',`<div onclick="${isItem?`buyItem('${id}',${p})`:`buyMat('${id}',${p})`}" class="tile${!can(p)?' dis':''}`);}
function pShop(){AFTER.push(()=>drawRoom('vscene','shop'));return `<h2>General Store</h2><p class="small">${cash(G.money)} · click an item to look at it ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">Shopkeeper:</span> "Good evening. Canes, coats, a revolver if you've the papers."</div>
 <div class="box" style="margin-top:10px"><div class="inv">${Object.entries(SHOP).map(([id,p])=>buyTile(id,p)).join('')}</div></div>`;}
function buyItem(id,p){if(!can(p))return;G.money-=p;G.items.push(id);save();toast(`Bought ${ITEMS[id].n}. It's in your Inventory.`);page();}
function buyMat(k,p){if(!can(p))return;G.money-=p;addMat(k);save();toast(`Bought ${MATS[k].n}.`);page();}
function pApoth(){AFTER.push(()=>drawRoom('vscene','apoth'));return `<h2>Apothecary</h2><p class="small">Every potion needs Purified Water. The rest comes from monsters, gatherings and black markets. ${cash(G.money)} ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">Apothecary:</span> "Purified, twice. Whatever you're mixing, I don't want to know."</div>
 <div class="box" style="margin-top:10px"><div class="inv">${buyTile('water',MATS.water.price)}</div></div>`;}
// ---- venues ----
let VEN=null;
function hashS(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h;}
function seeded(seed){let s=seed>>>0;return ()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
const rotation=()=>Math.floor(Date.now()/ROT);
function venueStock(k){const v=VENUES[k],r=seeded(hashS(k)+rotation()*977),keys=Object.keys(v.pool).map(x=>[x,r()]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);return keys.slice(0,6);}
function allyOffers(k){const v=VENUES[k];if(!v.allies)return [];const r=seeded(hashS(k+'a')+rotation()*131);const out=[];
 const want=Object.keys(MATS).filter(x=>!MATS[x].char&&!MATS[x].price&&!VENUES[k].pool[x]);
 const tiers=v.allyTiers||[9];for(let i=0;i<(v.allyN||2);i++){const sq=tiers[i%tiers.length];const p=sq?v.allies[Math.floor(r()*v.allies.length)]:null;const nm=NAMES[Math.floor(r()*NAMES.length)];const mat=want[Math.floor(r()*want.length)];
  out.push({id:`${k}:${rotation()}:${i}`,p,sq,name:nm,price:Math.round((40+Math.floor(r()*5)*10)*(sq===0?.4:sq===8?2.6:1)),mat,dig:20+Math.floor(r()*40),look:{coat:COATS2[Math.floor(r()*COATS2.length)],trim:TRIMS2[Math.floor(r()*TRIMS2.length)],hat:HATS2[Math.floor(r()*HATS2.length)],hair:HAIRS[Math.floor(r()*HAIRS.length)],skin:SKINS[Math.floor(r()*SKINS.length)],long:r()<.5?1:0}});}
 return out;}
function pVenue(){const v=VENUES[VEN],gather=v.kind==='gather',stock=venueStock(VEN),next=(rotation()+1)*ROT;
 const say=v.say[rotation()%v.say.length];AFTER.push(()=>drawRoom('vscene',gather?'gather':'market'));
 const forms=[...formStock(VEN),...(typeof venueRare==='function'?venueRare(VEN):[])].map(([f,p])=>formulaRow(f,p)).join('');
 const sell=gather?Object.entries(G.mats).filter(([k,n])=>n>0&&MATS[k].char).map(([k,n])=>`<div class="item"><span>${matIcon(k,20)} ${MATS[k].n} ×${n}</span><button onclick="sellChar('${k}')">Sell ${cash(MATS[k].sell,12)}</button></div>`).join(''):'';
 const allies=gather?allyOffers(VEN).map(o=>{const done=G.deals[o.id];const P=o.p&&PATHS[o.p];const ok=can(o.price)&&hasMat(o.mat)&&G.party.length<ROSTER;
  return `<div class="item"><span><span style="color:#e8e2d4">${o.name}</span>, ${P?`a Sequence ${o.sq} ${P.seq[9-o.sq]}`:'a mundane fighter'}<br><span class="small">"I'll join you for ${cash(o.price,12)} and one ${MATS[o.mat].n}."${P?` · ${o.dig}% digested`:''} · you have ${G.mats[o.mat]||0}</span></span>${done?'<span class="small">agreed</span>':`<button ${ok?'':'disabled'} onclick="makeDeal('${o.id}')">Agree</button>`}</div>`;}).join(''):'';
 return `<h2>${v.n}</h2><p class="small">${cash(G.money)} · New stock and requests in <span data-until="${next}">…</span> ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">${v.host}:</span> ${say}</div>
 <div class="grid2" style="margin-top:12px;grid-template-columns:${gather?'1fr 1fr':'1fr'}">
  <div class="box"><b>For sale</b> <span class="small">· click an item to look at it</span><div class="inv">${stock.map(id=>buyTile(id,v.pool[id])).join('')}</div>${forms?`<h3>Formulas</h3>${forms}`:''}</div>
  ${gather?`<div class="box"><b>Requests</b><p class="small">Beyonders looking for a partner. Make the deal and they join your party for good.</p>${allies}${G.party.length>=ROSTER?'<p class="small" style="color:#e8a49a">Your roster is full.</p>':''}
   <h3>Sell characteristics</h3><p class="small">Only gatherings buy Beyonder Characteristics.</p>${sell||'<p class="small">You have none.</p>'}</div>`:''}</div>`;}
function formulaRow(f,p){const path=f.replace(/\d/g,''),s=+f.slice(-1);const nm=PATHS[path].seq[seqIdx(s)];
 return `<div class="item"><span>${nm} formula <span class="small">· ${PATHS[path].n} Seq ${s}</span></span>${G.formulas[f]?'<span class="small">known</span>':`<button ${!can(p)?'disabled':''} onclick="buyFormula('${f}',${p})">${cash(p,12)}</button>`}</div>`;}
function buyFormula(f,c){if(!can(c))return;G.money-=c;G.formulas[f]=1;save();const path=f.replace(/\d/g,'');toast(`You learned the ${PATHS[path].seq[seqIdx(+f.slice(-1))]} formula.`);page();}
function sellChar(k){if(!hasMat(k))return;G.mats[k]--;G.money+=MATS[k].sell;save();page();}
function makeDeal(id){const o=allyOffers(VEN).find(x=>x.id===id);if(!o||G.party.length>=ROSTER||!can(o.price)||!hasMat(o.mat))return;
 G.money-=o.price;G.mats[o.mat]--;G.deals[id]=1;G.merc++;
 const m={id:'a'+G.merc,name:o.name,ally:1,look:o.look,weapon:rand(['cane','knife','revolver']),body:'wool',acc:null,art:null,path:o.p,seq:o.p?(o.sq||9):0,dig:o.p?o.dig:0,slots:[],trait:rollTrait(),st:{phy:3,end:3,mnd:3,spi:0,spd:3}};
 const c=capsOf(m);for(const k in STATS)m.st[k]=Math.max(0,c[k]-1-Math.random());autoSlot(m);
 G.party.push(m);save();toast(`${o.name}${o.p?' the '+PATHS[o.p].seq[9-m.seq]:''} joins your party.`);page();}
// ---- room scenes (shop interiors) ----
function drawRoom(id,kind){const c=$(id);if(!c)return;onCanvas(c,x=>{const w=c.width,h=c.height;
 const bg={gather:['#0e0a12','#1e1622'],market:['#16141a','#0c0a0e'],shop:['#2a2420','#1a1612'],apoth:['#1a2420','#0e1410'],train:['#22201e','#141210'],bar:['#2a1a12','#140c08']}[kind];
 const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,bg[0]);g.addColorStop(1,bg[1]);x.fillStyle=g;x.fillRect(0,0,w,h);
 if(kind==='gather'){
  for(let i=0;i<6;i++){x.fillStyle='rgba(255,170,80,.08)';x.beginPath();x.arc(140+i*170,150,90,0,7);x.fill();}
  const cols=[['#2a2a3a','#9a9ab8'],['#3a1a2a','#c07090'],['#1a2a2a','#70a0a0'],['#2a2418','#c9a24a'],['#202020','#888888'],['#2a1a3a','#a080c0']];
  cols.forEach(([co,tr],i)=>{const u={x:170+i*160,y:200,coat:co,trim:tr,pants:'#111111',hat:i%2?'hood':'top',hair:'#000000',skin:'#d8d0c0',eye:'#000000',acc:tr,long:1,robe:i%2,flip:i>=3?1:0};person(u,false);x.fillStyle='#e8e2d4';x.fillRect(u.x-12,u.y-128,24,7);});
  x.fillStyle='#2a1a14';x.fillRect(100,150,w-200,16);x.fillStyle='#1a100c';x.fillRect(120,166,w-240,34);
  for(let i=0;i<5;i++){const cx=240+i*170;x.fillStyle='#e8dcc0';x.fillRect(cx,128,6,22);x.fillStyle='#ffb040';x.fillRect(cx,121,6,7);}
  return;}
 // shelves
 const shelf={market:['#5a3a2a','#3a4a5a','#6a5a3a','#4a2a4a'],shop:['#6a4a2a','#4a4a5a','#7a6a4a','#5a3a2a'],apoth:['#2a6a4a','#4a8a6a','#6ab0e0','#3a5a3a'],train:['#5a4a3a','#3a3a3a','#6a5a4a','#4a4a4a'],bar:['#6a2a1a','#3a5a2a','#8a6a2a','#4a2a1a']}[kind];
 for(let i=0;i<4;i++){x.fillStyle='rgba(0,0,0,.3)';x.fillRect(80+i*260,30,200,8);x.fillRect(80+i*260,80,200,8);for(let j=0;j<7;j++){x.fillStyle=shelf[(i+j)%4];const tall=kind==='apoth'||kind==='bar';x.fillRect(88+i*260+j*27,(j%2)?(tall?58:62):(tall?8:12),tall?12:18,tall?22:18);}}
 if(kind==='train'){x.fillStyle='#5a3a2a';x.fillRect(150,40,30,110);x.fillRect(140,30,50,12);x.fillStyle='#3a2a1a';x.fillRect(900,60,12,90);x.fillRect(860,60,90,8);}
 x.fillStyle='rgba(255,200,100,.12)';x.beginPath();x.arc(w/2+60,90,140,0,7);x.fill();x.fillStyle='#0a0a0e';x.fillRect(w/2+58,30,4,40);x.fillStyle='#ffd27a';x.fillRect(w/2+52,70,16,18);
 const looks={market:{coat:'#2a2420',trim:'#8a7a5a',hat:'hood'},shop:{coat:'#4a3a2a',trim:'#e8e2d4',hat:'none'},apoth:{coat:'#e8e2d4',trim:'#4a8a6a',hat:'none'},train:{coat:'#5a2a22',trim:'#e8e2d4',hat:'cap'},bar:{coat:'#3a2a1a',trim:'#c9a24a',hat:'none'}}[kind];
 const host={x:w/2-80,y:200,pants:'#111111',hair:'#555555',skin:'#c8a888',eye:'#1a1418',acc:looks.trim,long:kind!=='train',...looks};if(kind==='market'&&VEN==='market_sea')host.hat='wide';person(host,false);
 if(kind!=='train'){x.fillStyle='#3a2a1e';x.fillRect(w/2-300,150,600,50);x.fillStyle='#4a3626';x.fillRect(w/2-300,146,600,6);
  for(let i=0;i<8;i++){x.fillStyle=shelf[i%4];x.fillRect(w/2-260+i*68,132,14,14);}}
});}
// ======================= CONNECTIONS =======================
function offerOK(o){if(!o.req)return true;if(o.req==='beyonder')return isBeyonder();if(o.req==='dig50')return isBeyonder()&&me().dig>=50;return true;}
function pPeople(){
 return `<h2>Connections</h2><p class="small">People open doors: mercenaries, potion formulas, gatherings and black markets. Ask around at the bar to hear about them; each wants something before they'll talk to you.</p>
 <div class="grid2" style="margin-top:12px">${Object.entries(CONTACTS).map(([k,c])=>{const met=G.met[k];const reg=Object.values(REGIONS).find(r=>r.contacts.includes(k)).n;
 return `<div class="box ${met?'':'lock'}"><b style="color:${met?'#c9a24a':'#5a5262'}">${met?c.n:'Unknown contact'}</b><div class="small">${met?c.role:`Somewhere in ${reg}`}</div>
 ${met?`<p class="small" style="margin:6px 0">${c.meet}</p>${c.offers.map(o=>offerRow(o,k)).join('')}`:`<p class="small" style="margin-top:6px">${c.hint}</p>`}</div>`;}).join('')}</div>`;
}
function offerRow(o,ck){const ok=offerOK(o);
 if(o.kind==='formula')return formulaRow(o.f,o.price);
 if(o.kind==='merc'){const c=MERCS[o.cls];const here=Object.values(REGIONS).find(r=>r.contacts.includes(ck))===REGIONS[G.region];
  return `<div class="item"><span>${itemIcon(c.weapon,18)} Hire a ${c.n} <span class="small">· ${ITEMS[c.weapon].n} · ${c.skills.map(s=>SKILLS[s].n).join(', ')}</span>${here?'':'<br><span class="small">Only while you are in this region.</span>'}</span>${hireBtns(o.cls,!here)}</div>`;}
 const v=VENUES[o.id];if(G.unlocked[o.id])return `<div class="item"><span>${v.n}</span><span class="small">open · ${REGIONS[v.region].n} town</span></div>`;
 return `<div class="item"><span>${v.n}${ok?'':`<br><span class="small">${o.reqd}</span>`}</span><button ${ok?'':'disabled'} onclick="unlockVenue('${o.id}')">${ok?'Get access':'Locked'}</button></div>`;
}
function unlockVenue(id){G.unlocked[id]=1;save();toast(`${VENUES[id].n} is now open in ${REGIONS[VENUES[id].region].n}'s town.`);page();}
// ======================= POTIONS =======================
let PM='me';
function pPotion(){
 const m=G.party.find(x=>x.id===PM&&!x.merc)||me();PM=m.id;const target=m.path?(m.seq>6?m.seq-1:null):9;
 const opts=target===null?[]:m.path?[m.path]:PK.filter(k=>G.kp&&G.kp[k]);
 const chance=!m.path?100:m.dig>=100?100:Math.round(30+m.dig*.6);
 return `<h2>Potions</h2><p class="small">Each potion needs its novel main ingredients (or a matching Beyonder Characteristic), Purified Water, and one monster drop. You also need the formula. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:10px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="PM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <p>${m.name}: ${seqLabel(m)}${m.path?` · ${Math.floor(m.dig)}% digested`:''}</p>
 ${target===null?'<p class="small">Sequence 5 potions are not in the game yet.</p>':`<p class="small">${m.path?`Success chance: <span style="color:${chance>=100?'#8ff0a0':'#e8a49a'}">${chance}%</span>. Digest fully for a guaranteed advance. Failing wastes the ingredients and half your digestion.`:'Choosing a pathway is permanent. The first potion always works, but your stat caps only rise a little until you digest it.'}</p>`}
 <div class="grid3" style="margin-top:12px">${opts.map(k=>{const p=PATHS[k],f=k+target,r=RECIPE[f],known=G.formulas[f],ch='c_'+f;
  const mainOK=Object.keys(r.main).every(x=>hasMat(x))||hasMat(ch);const ok=mainOK&&hasMat('water')&&hasMat(r.extra);
  const line=(x,txt)=>`<div class="small" style="color:${hasMat(x)?'#8ff0a0':'#e8a49a'}">${matIcon(x,14)} ${hasMat(x)?'✓':'✗'} ${txt}</div>${hasMat(x)?'':`<div class="small" style="color:#8d8697;margin:0 0 4px 22px;font-size:12px">${matWhere(x)}</div>`}`;
  return `<div class="box"><b style="color:#c9a24a">${p.seq[seqIdx(target)]}</b><div class="small">${p.n} Pathway · Sequence ${target}</div><div style="margin-top:3px">${typeof roleTag==='function'?roleTag(k):''}</div><p class="small" style="margin:6px 0">${p.d[seqIdx(target)]}</p>
  <p class="small">Peak: ${Object.entries(p.caps[seqIdx(target)]).map(([s,v])=>`${IC(s,12)}${v}`).join(' ')}</p>
  ${known?`<div class="small" style="color:#e8e2d4;margin-top:6px">Main</div>${Object.entries(r.main).map(([x,t])=>line(x,t)).join('')}<div class="small">or ${matIcon(ch,14)} ${hasMat(ch)?'✓':'✗'} ${MATS[ch].n}</div>
  <div class="small" style="color:#e8e2d4;margin-top:6px">Also</div>${line('water','Purified Water')}${line(r.extra,MATS[r.extra].n)}
  <button style="margin-top:10px" ${ok?'':'disabled'} class="${ok?'gold':''}" onclick="drink('${f}')">Drink</button>`:'<p class="small" style="color:#e8a49a">Formula unknown. Contacts and gatherings sell formulas.</p>'}</div>`;}).join('')}</div>`;
}
function drink(f){const m=G.party.find(x=>x.id===PM);const r=RECIPE[f],path=f.replace(/\d/g,''),s=+f.slice(-1),ch='c_'+f;
 if(Object.keys(r.main).every(x=>hasMat(x)))Object.keys(r.main).forEach(x=>G.mats[x]--);else G.mats[ch]--;G.mats.water--;G.mats[r.extra]--;
 const chance=!m.path?100:m.dig>=100?100:30+m.dig*.6;
 if(Math.random()*100>=chance){m.dig=Math.floor(m.dig/2);save();toast(`The potion burns. ${m.name} barely keeps control. Ingredients lost, digestion halved.`);page();return;}
 m.path=path;m.seq=s;m.dig=0;{const c=capsOf(m);for(const k in STATS)m.st[k]=Math.max(m.st[k],Math.floor(c[k]*.7*10)/10);}autoSlot(m);save();
 toast(`${m.name} is now a ${PATHS[path].seq[seqIdx(s)]}. New abilities: ${PATHS[path].sk[seqIdx(s)].map(x=>SKILLS[x].n).join(', ')}.`);page('party');}
// ======================= INDEX =======================
let IDX='paths';
function pIndex(){
 const T=(id,n)=>`<span class="opt ${IDX===id?'on':''}" onclick="IDX='${id}';page()">${n}</span>`;let body='';
 if(IDX==='paths')body=Object.entries(PATHS).map(([k,p])=>`<div class="box" style="margin-bottom:12px"><h3 style="margin-top:0">${p.n} Pathway <span class="small">· ${p.alias}</span></h3>
  <div class="grid2" style="margin-top:8px;grid-template-columns:260px 1fr"><div class="seqs">${p.seq.map((s,i)=>`<span class="n">${9-i}</span><span class="${i>1?'lock':''}">${s}${i<2?' · <span class="small">in game</span>':''}</span>`).join('')}</div>
  <div class="small">${[9,8].map(s=>{const i=seqIdx(s),f=k+s;return `<span style="color:#e8e2d4">Seq ${s} ${p.seq[i]}:</span> ${p.d[i]}<br>Abilities: ${p.sk[i].map(x=>`${SKILLS[x].n} (${SKILLS[x].tag})`).join(', ')}<br>Peak: ${Object.entries(p.caps[i]).map(([a,v])=>`${IC(a,12)} ${v}`).join(' ')}<br>Formula: ${Object.values(RECIPE[f].main).join(', ')} · Purified Water · ${MATS[RECIPE[f].extra].n}`;}).join('<br><br>')}</div></div></div>`).join('')+
  `<h3>Future pathways</h3><div class="grid4">${FUTURE.map(([p,s])=>`<div class="box small"><span style="color:#e8e2d4">${p}</span><br>Seq 9: ${s}</div>`).join('')}</div><p class="small" style="margin-top:8px">Sequence names, abilities and main ingredients from the Lord of the Mysteries wiki.</p>`;
 if(IDX==='stats')body=`<div class="grid3">${Object.keys(STATS).map(k=>`<div class="box">${IC(k,22)} <b>${STATS[k]}</b><p class="small">${STATD[k]}</p><p class="small">Human cap ${HUMAN[k]}</p></div>`).join('')}
  <div class="box"><b>Caps, digestion, birth traits</b><p class="small">Ordinary people are capped at 5 (Spirit 0). A potion lifts the caps a little at first; digesting it raises them to the Sequence's peak. At 100% digestion your next potion can't fail. Your birth trait adds 10% to one stat's cap.</p></div>
  <div class="box"><b>Money</b><p class="small">${IC('pound')} 1 pound = 20 soli ${IC('soli')} · 1 soli = 12 pence ${IC('pence')}</p></div></div>`;
 if(IDX==='foes')body=`<div class="grid3">${Object.entries(MOBS).map(([k,m])=>{const seen=G.seen[k];const where=Object.values(REGIONS).filter(r=>r.locs.some(l=>(l.pool||[]).includes(k)||(l.boss||[]).includes(k)||Object.values(l.wmob||{}).includes(k))).map(r=>r.n).join(', ');
  const drops=(m.drop||[]).map(([d,c])=>`${MATS[d].n} ${Math.round(c*100)}%`).concat(m.rogue?['its pathway\'s Seq 9 Characteristic 50%']:[],m.char9?['a Seq 9 Characteristic 25%']:[],(m.art||[]).map(([a,c])=>`${ITEMS[a].n} ${Math.round(c*100)}%`));
  return `<div class="box"><b style="color:${seen?'#e8a49a':'#5a5262'}">${seen?m.n:'???'}</b>${m.boss?' <span class="small">Boss</span>':''}<div class="small">${SEQN(m.seq)} · ${where}${m.weather?` · ${m.weather.split(' ').map(w=>WEATHER[w].n).join('/')} only`:''}</div>
  ${seen?`<p class="small">HP ${m.hp} · Mind ${m.mind} · Atk ${m.atk} · Speed ${m.spd}${m.dodge?` · Dodge ${m.dodge}%`:''}</p><p class="small">Moves: ${[...new Set(m.moves)].map(x=>MOVES[x].n).join(', ')}</p><p class="small">Drops: ${drops.join(', ')||'—'} · ${cashT(m.gold)}</p>`:'<p class="small">Not yet encountered.</p>'}</div>`;}).join('')}</div>`;
 if(IDX==='mats')body=`<div class="inv">${Object.keys(MATS).map(k=>tileMat(k,G.mats[k]||0,'',`<div class=small>Used in: ${Object.entries(RECIPE).filter(([f,r])=>r.main[k]||r.extra===k).map(([f])=>PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]).join(', ')||(k==='water'?'every potion':MATS[k].char?'its own potion':'—')}</div>`)).join('')}</div>`;
 if(IDX==='items')body=`<div class="inv">${Object.keys(ITEMS).map(k=>tileItem(k,null,null,`<span class="p">${cashT(ITEMS[k].price)}</span>`)).join('')}</div>`;
 if(IDX==='weather')body=`<div class="grid3">${Object.entries(WEATHER).map(([k,w])=>`<div class="box"><b>${w.n}</b><p class="small">${w.d||'No effects. The default.'}</p><p class="small">${Object.values(REGIONS).filter(r=>r.weather[k]).map(r=>`${r.n} ${r.weather[k]}%`).join(' · ')}</p></div>`).join('')}</div>`;
 if(IDX==='status')body=`<div class="grid3">${Object.values(STATUS).map(s=>`<div class="box"><span class="ic" style="border-color:${s.c};color:${s.c}">${s.g}</span> ${s.n}<p class="small">${s.d}</p></div>`).join('')}
  <div class="box"><b>Damage numbers</b><p class="small"><span style="color:${EL.phys}">Physical</span> · <span style="color:${EL.mind}">Mind</span> · <span style="color:${EL.spirit}">Spirit</span> · <span style="color:${EL.heal}">Heal</span>. The grey line lists modifiers.</p></div></div>`;
 return `<h2>Index</h2><div style="margin:10px 0">${T('paths','Pathways')}${T('stats','Stats')}${T('foes','Bestiary')}${T('mats','Materials')}${T('items','Equipment')}${T('weather','Weather')}${T('status','Status effects')}</div>${body}`;
}

// ======================= BATTLE =======================
let B=null;
function rollWeather(R,loc){if(NEXTWX){const w=NEXTWX;NEXTWX=null;return w;}let r=Math.random()*100;const w={...R.weather};if(loc.foggy)w.fog=(w.fog||0)+14;for(const [k,c] of Object.entries(w)){if(r<c)return k;r-=c;}return 'clear';}
function startFight(locId){
 const R=REGIONS[G.region],loc=typeof locId==='object'?locId:R.locs.find(l=>l.id===locId);weather=rollWeather(R,loc);SCENE=loc.scene||'street';
 let list=loc.boss?[...loc.boss]:Array.from({length:loc.cnt[0]+(Math.random()*(loc.cnt[1]-loc.cnt[0]+1)|0)},()=>rand(loc.pool));
 const wm=loc.wmob&&loc.wmob[weather];if(wm)list[list.length-1]=wm;list=v9Extra(list,loc);
 for(const k in U)delete U[k];FX2.length=0;
 B={loc,round:0,order:[],oi:-1,actor:null,sel:null,ai:0,busy:false,over:null,target:null,P:{},E:{},nums:[],loot:{money:0,mats:{},items:[]},hover:null};
 actP().forEach((m,i)=>{const d=derived(m);U[m.id]=partyUnit(m,i);B.P[m.id]={...d,m,hp:d.hp,max:d.hp,mind:d.mind,mmax:d.mind,sp:d.sp,msp:d.sp,fx:{},used:{},took:{},seq:seqOf(m),art:m.art&&ITEMS[m.art]};});
 const slots=[[690,506],[820,516],[950,502]];
 list.forEach((id,i)=>{const M=MOBS[id],key='e'+i;G.seen[id]=1;let n=M.n,path=null,look={...M.look};
  if(M.rogue){path=rand(PK);n=`Rogue ${PATHS[path].seq[M.rogue>1?9-M.rogue:0]}`;look.eye=PATHS[path].eye;look.coat=rand(COATS2);}
  U[key]=Object.assign({x:slots[i][0],y:slots[i][1],flip:1,key},look);sizeUnit(U[key]);
  const ef=pw(M.seq)*(R.pow||1);B.E[key]={id,n,path,seq:M.seq,hp:Math.round(M.hp*ef),max:Math.round(M.hp*ef),mind:Math.round(M.mind*ef),mmax:Math.round(M.mind*ef),atk:Math.round(M.atk*ef*10)/10,spd:M.spd,boss:M.boss,dodge:M.dodge||0,moves:[...M.moves],fx:{},q:[rand(M.moves),rand(M.moves)]};});
 if(Object.values(B.P).some(p=>p.art&&p.art.passive==='revealall'))for(const e of Object.values(B.E))e.fx.revealed=2;
 B.target='e0';setMode('battle');
 banner(`${loc.n}${weather!=='clear'?` · ${WEATHER[weather].n}`:''}`,weather==='crimson'?'#ff5060':weather==='clear'?'#c9a24a':'#c8d0e0');
 newRound();
}
const aliveE=()=>Object.keys(B.E).filter(k=>B.E[k].hp>0&&!B.E[k].gone);
const aliveP=()=>Object.keys(B.P).filter(k=>B.P[k].hp>0);
const isFoe=k=>!!(B&&B.E[k]);
const ST=k=>isFoe(k)?B.E[k]:B&&B.P[k];
const NM=k=>isFoe(k)?B.E[k].n:B.P[k].m.name;
function newRound(){B.round++;B.order=[...aliveP(),...aliveE()].map(k=>[k,ST(k).spd+Math.random()*4]).sort((a,b)=>b[1]-a[1]).map(a=>a[0]);B.order=bossTwice(B.order);B.oi=-1;nextTurn();}
// Seq 6-5 bosses act twice a round: a second turn halfway through the order
function bossTwice(o){const out=[...o];for(const k of o){const e=B.E[k];if(e&&e.boss&&e.seq<=6){const i=out.indexOf(k);const j=(i+Math.ceil(o.length/2))%out.length;out.splice(j===i?out.length:j,0,k);}}return out;}
async function nextTurn(){
 if(B.over)return;B.actor=null;B.sel=null;
 for(;;){B.oi++;if(B.oi>=B.order.length)return endRound();
  const k=B.order[B.oi],st=ST(k);if(!st||st.hp<=0||st.gone)continue;
  if(st.fx.panic&&st.boss&&(st._ctrl||0)>=B.round){delete st.fx.panic;num(k,'Resists','#e8e2d4');}
  if(st.fx.panic){if(st.boss)st._ctrl=B.round+1;if(--st.fx.panic<=0)delete st.fx.panic;num(k,isFoe(k)?'Skips turn':'Panicked','#c8a0ff');if(isFoe(k))fxZzz(U[k]);render();await wait(650);continue;}
  if(isFoe(k)){B.busy=true;render();await enemyAct(k);B.busy=false;if(checkEnd())return;continue;}
  B.actor=k;B.ai=0;B.busy=false;if(!aliveE().includes(B.target))B.target=aliveE()[0];render();return;}
}
function endRound(){v9Round();
 for(const p of Object.values(B.P))if(p.hp>0)p.sp=Math.min(p.msp,p.sp+3);
 for(const e of [...Object.values(B.E),...Object.values(B.P)])for(const s of ['revealed','exposed','blind','taunt','rage'])if(e.fx[s]&&--e.fx[s]<=0)delete e.fx[s];
 newRound();
}
function checkEnd(){if(!B||B.over)return true;if(!aliveE().length){B.over='win';victory();return true;}if(!aliveP().length){B.over='lose';defeat();return true;}return false;}
function num(k,txt,col,sub,big){const u=U[k];if(!u)return;const h=head(u);B.nums.push({x:h.x+(Math.random()-.5)*30,y:h.y-10,txt,col,sub,life:70,big});}
function hitChance(base,kind,tg,src){let c=base+(src&&B.P[src]?B.P[src].accB:0);
 if(weather==='fog')c-=kind==='gun'?25:15;if(weather==='rain'&&kind==='gun')c-=20;if(weather==='storm'&&kind==='gun')c-=25;
 if(isFoe(tg)&&B.E[tg].fx.revealed)c+=15;if(src&&B.P[src]&&B.P[src].fx.unlucky)c-=25;if(isFoe(tg)&&B.E[tg].dodge)c-=B.E[tg].dodge;return Math.max(5,Math.min(100,c));}
const roll=c=>Math.random()*100<c;
function calc(base,el,kind,tg,src,scale){let v=base;const sub=[];const S=src&&B.P[src];
 if(S){if(el==='phys')v+=S.phyB*(scale==='phy'?1.5:1)+S.dmgB;else v*=S.spiM;v*=S.pow||1;if(S.fx.rage){v*=1.3;sub.push('+30% rage');}}
 if(el==='phys'&&weather==='rain'&&(kind==='blade'||kind==='blunt')){v*=1.2;sub.push('+20% rain');}
 if(el==='mind'&&weather==='fog'){v*=1.3;sub.push('+30% fog');}
 if(weather==='storm'){v*=1.15;sub.push('+15% storm');}
 if(src&&isFoe(src)&&weather==='crimson'){v*=1.25;sub.push('+25% moon');}
 if(src&&isFoe(src)&&B.E[src].fx.enraged){v*=1.3;sub.push('+30% rage');}
 const T=ST(tg);if(T.fx.exposed){v*=1.25;sub.push('+25% exposed');}if(T.fx.guard&&el==='phys'){v*=.5;sub.push('−50% guard');}
 if(B.P[tg]){const d=el==='phys'?T.defP:T.defM;if(d>.01){v*=1-d;sub.push(`−${Math.round(d*100)}% ${el==='phys'?'END':'MND'}`);}}
 return {v:Math.max(1,Math.round(v)),sub:sub.join(' ')};}
function queue(tg,vals){U[tg]._dmgQ=[...vals];}
function hurtHook(u,d,col){const q=u._dmgQ;const v=q&&q.length?q.shift():null;if(v===null)return;applyHit(u.key,v);}
function applyHit(k,v){
 const st=ST(k);if(!st||!B)return;
 if(v.h&&st.fx.subst&&!isFoe(k)){delete st.fx.subst;const u=U[k],b=bodyOf(u);num(k,'Paper figurine','#f4efe4');fx2({k:'ghostcopy',u,x:u.x,y:u.y,life:20});for(let i=0;i<12;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*5,vy:-2-Math.random()*3,life:34,col:'#f4efe4',s:3});return;}
 if(v.txt){num(k,v.txt,'#9a96a4');render();return;}
 if(st.fx.ward&&v.h){const a=Math.min(st.fx.ward,v.h);st.fx.ward-=a;v.h-=a;if(!st.fx.ward)delete st.fx.ward;if(a)num(k,'Ward −'+a,'#c4ecff');}
 if(v.h){st.hp=Math.max(0,st.hp-v.h);U[k].hurt=16;num(k,String(v.h),EL[v.el||'phys'],v.sub,1);if(st.fx.guard)delete st.fx.guard;if(st.took)st.took.hp=1;}
 if(v.m){st.mind=Math.max(0,st.mind-v.m);if(!v.h)U[k].hurt=10;num(k,String(v.m),EL.mind,v.h?'':v.sub,!v.h);if(st.took)st.took.mind=1;}
 if(st.hp<=0&&!isFoe(k)&&st.art&&st.art.passive==='lastbreath'&&!st.usedLB){st.usedLB=1;st.hp=1;num(k,'The paper figurine tears','#e0e0ff');}
 if(st.hp<=0){if(isFoe(k)){st.gone=1;U[k].dying=1;}else U[k].down=1;}
 else if(st.mind<=0){if(st.art&&st.art.passive==='lucid'){st.mind=1;num(k,'Clear-headed','#e0d090');}else if(isFoe(k)?!st.boss:(!st.m||!st.m.path)){st.hp=0;st.mind=0;U[k].dying=1;num(k,'Mind Shattered!','#ff3060');shakeT=10;}else{st.breaks=(st.breaks||0)+1;if(st.breaks>=2){st.hp=0;st.mind=0;U[k].dying=1;num(k,'Lost Control!','#ff3060');shakeT=12;flash=.3;flashCol='120,0,40';}
  else{st.brokeR=B.round;st.fx.panic=2;st.fx.exposed=Math.max(st.fx.exposed||0,3);st.sp=Math.floor(st.sp/2);st.mind=Math.round(st.mmax*.25);num(k,'Mind Broken!',EL.mind);setTimeout(()=>num(k,'Exposed · half Spirit lost','#ff8090'),500);}}}
 if(isFoe(k)&&st.boss&&!st.fx.enraged&&st.hp>0&&st.hp<st.max/2){st.fx.enraged=1;st.moves.push('smash','roar');banner(`${st.n} loses all control!`,'#ff3040');shakeT=20;fxAura(U[k],'#ff4020',1600);}
 render();
}
function actorSkills(){const m=B.P[B.actor].m;return skillsOf(m).map(s=>s==='atk'?{...ITEMS[m.weapon],id:'atk',w:m.weapon,sp:0,tg:'foe',d:itemDesc(m.weapon)}:{id:s,...SKILLS[s]});}
function pickSkill(i){if(!B||B.busy||B.over||!B.actor)return;const a=actorSkills()[i];if(!a||B.P[B.actor].sp<a.sp)return;
 if(a.tg==='self'||a.tg==='foes'||a.tg==='party'){B.ai=i;return perform(a,a.tg==='foes'?(aliveE().includes(B.target)?B.target:aliveE()[0]):B.actor);}
 const list=a.tg==='ally'?aliveP():aliveE();const start=a.tg==='ally'?list.indexOf(B.actor):list.indexOf(B.target);
 B.sel={a,list,i:Math.max(0,start)};B.ai=i;render();}
function moveSel(d){if(!B.sel)return;B.sel.i=(B.sel.i+d+B.sel.list.length)%B.sel.list.length;render();}
function confirmSel(k){if(!B.sel)return;const tg=k||B.sel.list[B.sel.i];const a=B.sel.a;B.sel=null;if(isFoe(tg))B.target=tg;perform(a,tg);}
function mkHits(h,tg,k){return Array.from({length:h.n||1},()=>{if(!roll(hitChance(h.acc,h.el==='phys'?'blade':'mind',tg,k)))return {txt:h.el==='phys'?'Miss':'Resisted'};const c=calc(h.base,h.el,'',tg,k,h.sc);return h.el==='mind'?{m:c.v,sub:c.sub}:{h:c.v,el:h.el,sub:c.sub};});}

// ======================= CUSTOM VFX =======================
const FX2=[];
const fx2=o=>FX2.push(Object.assign({f:0},o));
const at=(ms,fn)=>setTimeout(()=>{if(B&&!B.over||B&&B.over)fn();},ms);
function hd(u){return head(u);}
function lungeTo(src,dst,dur=50,gap=80){const sgn=src.flip?-1:1;anim(src,'lunge',dur,{dist:(dst.x-src.x)-sgn*(dst.hound?130:gap)});}
function impact(x,y,col,big){shakeT=Math.max(shakeT,big?22:10);flash=big?.6:.3;flashCol=big?'255,90,60':'255,240,210';
 fx2({k:'shock',x,y,col,r0:10,r1:big?170:90,life:big?34:24,w:big?10:6});fx2({k:'shock',x,y,col:'#ffffff',r0:4,r1:big?110:60,life:big?22:16,w:3});
 for(let i=0;i<(big?16:10);i++){const a=Math.PI*2*i/(big?16:10);fx2({k:'line',x,y,a,len:big?70:40,d0:20,life:14,col:'#fff8e0'});}
 for(let i=0;i<(big?26:12);i++)fx2({k:'debris',x,y:y+60,vx:(Math.random()-.5)*(big?14:8),vy:-3-Math.random()*(big?9:5),life:40+Math.random()*20,col:big?'#5a4a3a':'#c8c0b0',s:big?6:4});}
function fxAura(u,col,ms){fx2({k:'aura',u,col,life:ms/16.7});}
function fxZzz(u){const h=hd(u);for(let i=0;i<3;i++)fx2({k:'text',x:h.x+10+i*12,y:h.y-10-i*14,t:'z',col:'#a0b0ff',life:60+i*10,vy:-.5,delay:i*10,size:16+i*4});}
// ======================= VFX v2: every skill shows what it does =======================
const dirTo=(a,b)=>b.x>=a.x?1:-1;
const faceOf=u=>u.flip?-1:1;
const bodyOf=u=>({x:u.x,y:hd(u).y+(u.model?Math.min(90,u.hh*.35):62)});
const neckOf=u=>({x:u.x,y:hd(u).y+(u.model?24:26)});
// small pixel sprites (k = ink outline)
const PIX={
 bell:["....kk....","...kaak...","..kaacak..","..kaacak..",".kaaacaak.",".kaaacaak.","kaaaaaaabk","kaaaaaabbk","kkkkkkkkkk","....kk....","....kk...."],
 mirror:["..kk..",".kcak.","kcaabk","kcaabk","kaaabk","kaaabk",".kabk.",".kbbk.","..kk.."],
 match:["..y..",".yoy.",".oro.","..r..","..w..","..w..","..w..","..w..","..w.."],
 bubble:["kkkkkkkkkkkk","kwwwwwwwwwwk","kwwwwwwwwwwk","kwwwwwwwwwwk","kwwwwwwwwwwk","kkkkwwkkkkkk","....kwk.....",".....k......"],
 print:["kk","kk","kk",".k"],
 eye:["..kkkkkk..",".kwwwwwwk.","kwwwbbwwwk","kwwbkkbwwk","kwwwbbwwwk",".kwwwwwwk.","..kkkkkk.."],
 eyeshut:["..........","..........","..........","kkkkkkkkkk","..........","..........",".........."],
 bang:["kk","kk","kk","kk","..","kk"],
 plus:[".g.","ggg",".g."],
 qmark:[".kkk.","k...k","...k.","..k..","..k..",".....","..k.."],
 zz:["kkkk","..k.",".k..","kkkk"],
 coinp:[".kk.","kyyk","kyok",".kk."]
};
function drawPix(rows,pal,x,y,s=PX,o={}){const w=rows[0].length,brk=o.brk||0;for(let j=0;j<rows.length;j++)for(let i=0;i<w;i++){const ch=rows[j][o.flip?w-1-i:i];if(ch==='.'||!pal[ch])continue;if(brk&&!keep(i*5+j*11,brk))continue;X.fillStyle=pal[ch];X.fillRect(Math.round(x)+i*s,Math.round(y)+j*s,s,s);}}
const pixW=(r,s=PX)=>r[0].length*s,pixH=(r,s=PX)=>r.length*s;
// move a unit along keyframes [[k,dx,dy],...]; it returns home when the effect ends
function offsAt(keys,k){for(let i=1;i<keys.length;i++)if(k<=keys[i][0]){const a=keys[i-1],b=keys[i],q=(k-a[0])/((b[0]-a[0])||1);return [a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q];}const l=keys[keys.length-1];return [l[1],l[2]];}
function fx3(p,k){
 switch(p.k){
  case 'pix':{if(p.vy)p.y+=p.vy;const sw=p.swing?Math.sin(p.f*.12)*p.swing:0,brk=k>.75?(k-.75)/.25:p.fadeIn&&k<.15?1-k/.15:0;drawPix(PIX[p.r],p.pal,p.x-pixW(PIX[p.r],p.s||PX)/2+sw,p.y,p.s||PX,{brk,flip:p.flip});
   if(p.txt){X.fillStyle=p.tc||'#2a1a2a';X.font='bold 16px monospace';X.textAlign='center';X.fillText(p.txt,p.x+sw,p.y+(p.ty||26));}break;}
  case 'offs':{const u=p.u;if(!u)break;if(p.bx==null){p.bx=u.x;p.by=u.y;}const [dx,dy]=offsAt(p.keys,k);u.x=p.bx+dx+(p.shake&&k>p.shake[0]&&k<p.shake[1]?(Math.random()-.5)*8:0);u.y=p.by+dy;if(k>=1){u.x=p.bx;u.y=p.by;}break;}
  case 'dim':{dim=Math.max(dim,p.v*(k<.15?k/.15:k>.85?(1-k)/.15:1));break;}
  case 'shield':{const n=18,r=44;for(let i=0;i<n;i++){if(p.f<i*.6)continue;const a=-1.4+i/(n-1)*2.8,x=p.x+Math.cos(a)*r*.55*p.dir,y=p.y+Math.sin(a)*r;if(keep(i,k>.7?(k-.7)/.3:0)){R(x,y,'#8ab8e8');R(x+p.dir*PX,y,'#4a78b0');}}
   const s=Math.floor(p.f*.8)%n,a=-1.4+s/(n-1)*2.8;R(p.x+Math.cos(a)*r*.55*p.dir,p.y+Math.sin(a)*r,'#ffffff');break;}
  case 'bandage':{for(let i=0;i<3;i++){if(p.f<i*8)continue;const yy=p.y-14+i*14;for(let j=0;j<8;j++)if(keep(j+i*3,k>.8?(k-.8)/.2:0))R(p.x-24+j*PX,yy+((j+i)%2?PX/2:0),j%3===2?'#c8c0b0':'#f4efe4');}break;}
  case 'speed':{const u=p.u;if(!u)break;for(let i=0;i<6;i++){const y=u.y-30-i*22,L=30+((i*37+p.f*9)%50);if(keep(i+p.f,k))pxLine(u.x-p.dir*40,y,u.x-p.dir*(40+L),y,i%2?'#ffffff':'#c8c0b0');}break;}
  case 'star':{const L=(p.big?80:50)*(k<.3?k/.3:1-(k-.3)/.7*.6);for(let i=0;i<8;i++){const a=i*Math.PI/4+(p.rot||0),l=i%2?L*.55:L;pxLine(p.x,p.y,p.x+Math.cos(a)*l,p.y+Math.sin(a)*l,i%2?p.col:'#ffffff',k*.8);}R(p.x-PX,p.y-PX,'#ffffff',3);break;}
  case 'flamecol':{const u=p.u;if(!u)break;const base=u.y,W_=p.w||50,H_=(p.h||120)*(k<.2?k/.2:k>.8?(1-k)/.2:1);for(let i=0;i<9;i++){const x=u.x-W_+i*(W_*2/8),hh=H_*(.5+.5*Math.abs(Math.sin(t*7+i*1.9)));for(let yy=0;yy<hh;yy+=PX){const q=yy/hh,c=q<.3?'#c02818':q<.6?'#ff6020':q<.85?'#ffb040':'#fff0a0';if((yy/PX+i+p.f)%3!==0||q>.85)R(x+Math.sin(t*9+yy*.05+i)*6*q,base-yy,c);}}break;}
  case 'tendril':{for(let i=0;i<6;i++){const x0=p.x-40+i*16,hh=(p.h||110)*Math.min(1,k*2)*(.6+.4*((i*7)%3)/2);for(let yy=0;yy<hh;yy+=PX){const sw=Math.sin(yy*.06+t*5+i)*10*(yy/hh);if(keep(i+yy,k>.75?(k-.75)/.25:0))R(x0+sw,p.y-yy,yy>hh-PX*2?p.tip||'#e0b0ff':p.col);}}break;}
  case 'halo':{const r=26;for(let i=0;i<14;i++){const a=i/14*6.283;if(keep(i,k>.7?(k-.7)/.3:0))R(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r*.3,(i+p.f>>2)%3?p.col:'#ffffff');}break;}
  case 'ribbon':{const e=Math.min(1,k*1.8),n=30;for(let i=0;i<=n*e;i++){const q=i/n,x=p.x0+(p.x1-p.x0)*q,y=p.y0+(p.y1-p.y0)*q+Math.sin(q*10+t*8)*12-Math.sin(q*Math.PI)*30;if(keep(i,k>.7?(k-.7)/.3:0)){R(x,y,p.col);if(i%6===3){X.fillStyle='#ffffff';X.font='bold 14px monospace';X.textAlign='center';X.fillText('~$*&?'[i%5],x,y-8);}}}break;}
  case 'orbit':{for(let i=0;i<3;i++){const a=t*3+i*2.1,x=p.x+Math.cos(a)*36,y=p.y+Math.sin(a)*12;if(keep(i+p.f,k>.8?(k-.8)/.2:0)){R(x,y,p.col,2,1);R(x+PX,y-3*PX,p.col,1,3);R(x+2*PX,y-3*PX,p.col);}}break;}
  case 'drop':{p.y+=p.vy;p.vy+=.35;if(p.y<GY+60&&keep(p.f,k))R(p.x,p.y,p.col);break;}
  case 'beam':{const e=Math.min(1,k*3);for(let w=0;w<2;w++)pxLine(p.x0+w*PX,p.y0,p.x0+(p.x1-p.x0)*e+w*PX,p.y0+(p.y1-p.y0)*e,w?'#fff8c0':p.col,k>.7?(k-.7)/.3:0);break;}
  case 'shout':{const r=20+k*90;for(let j=0;j<3;j++){const rr=r-j*14;if(rr<10)continue;for(let a=-.6;a<=.6;a+=.15)if(keep(j*7+Math.round(a*10),k))R(p.x+Math.cos(a)*rr*p.dir,p.y+Math.sin(a)*rr,j?'#ffb060':'#ff7040');}break;}
  case 'glyphs':{const q=k,x=p.x0+(p.x1-p.x0)*q,y=p.y0+(p.y1-p.y0)*q-Math.sin(q*Math.PI)*40;X.font='bold 20px monospace';X.textAlign='center';for(let i=0;i<4;i++){X.fillStyle='#000';X.fillText('#@!$'[i],x+(i-1.5)*16+2,y+Math.sin(t*12+i)*6+2);X.fillStyle='#e080ff';X.fillText('#@!$'[i],x+(i-1.5)*16,y+Math.sin(t*12+i)*6);}break;}
  case 'chainarc':{const tx=p.x1,ty=p.y1,e=k<.4?k/.4:1,rt=k>.75?(k-.75)/.25:0,L=e*(1-rt);const pt=q=>[p.x0+(tx-p.x0)*q,p.y0+(ty-p.y0)*q-Math.sin(q*Math.PI)*70*(1-k*.6)];
   const n=Math.round(Math.hypot(tx-p.x0,ty-p.y0)/PX);for(let i=0;i<=n*L;i++){const [x,y]=pt(i/n);R(x,y,i%2?'#5a3a2a':'#a07050');}
   if(k>.4&&k<.8){for(let i=0;i<14;i++){const a=i/14*6.283+k*8;R(tx+Math.cos(a)*30,ty+Math.sin(a)*14,i%2?'#5a3a2a':'#a07050');}}break;}
  case 'noose2':{const x=p.x,ny=p.ny,drop=Math.min(1,k/.35),yb=ny*drop,r=k<.35?0:k<.5?30:k<.6?30-(k-.5)/.1*18:12;
   for(let i=0;i<14;i++)R(x-90+i*14+Math.sin(t*2+i)*4,(i%3)*PX,'#0a080c',3,2);
   pxLine(x,0,x,yb-(r?r*.45:0),'#8a6a3a');pxLine(x+PX,0,x+PX,yb-(r?r*.45:0),'#5a4020');
   if(r){for(let w=0;w<2;w++)for(let i=0;i<18;i++){const a=i/18*6.283,rr=r+w*PX;R(x+Math.cos(a)*rr,yb+Math.sin(a)*rr*.45,(i+w)%2?'#a08050':'#6a4a2a');}R(x-PX,yb-r*.45-PX*2,'#5a4020',3,2);}break;}
  case 'ghostcopy':{const u=p.u;if(!u)break;X.save();X.globalAlpha=.35*(1-k);const sv=CX;CX=X;try{const o={...u,anim:null,hurt:0,x:p.x,y:p.y,fadeA:1};u.model?drawModel(o,true):u.hound?hound(o,true):person(o,true);}finally{CX=sv;X.restore();}break;}
  case 'cardfan':{const u=p.u;if(!u||!u._hand)break;for(let i=0;i<3;i++){const x=u._hand.x+(i-1)*8+6,y=u._hand.y-30+Math.abs(i-1)*4;X.fillStyle=OUT;X.fillRect(pxs(x)-3,pxs(y)-3,2*PX+6,3*PX+6);R(x,y,'#f4efe4',2,3);R(x,y+PX,'#c02030');}break;}
  case 'stuck':{if(k>.7){for(let i=0;i<6;i++){const a=i/6*6.283;R(p.x+Math.cos(a)*(k-.7)*120,p.y+Math.sin(a)*(k-.7)*120,'#ffffff');}break;}X.fillStyle=OUT;X.fillRect(pxs(p.x)-3,pxs(p.y)-3,3*PX+6,2*PX+6);R(p.x,p.y,'#f4efe4',3,2);R(p.x+PX,p.y,'#c02030');break;}
  case 'beartrap':{const shut=k>p.snap,c=shut?0:3,x=p.x,y=p.y;for(let i=-4;i<=4;i++){R(x+i*PX,y-PX-c*PX,'#6a5a4a');R(x+i*PX,y+c*PX-PX*(shut?0:0),'#6a5a4a');if(i%2===0){R(x+i*PX,y-c*PX,'#d8d0c0');R(x+i*PX,y+(c-1)*PX,'#d8d0c0');}}R(x-5*PX,y-PX,'#3a2a1a',1,2);R(x+5*PX,y-PX,'#3a2a1a',1,2);pxLine(x+5*PX,y,x+9*PX,y+PX,'#8a8a94');break;}
 }
}
function playVfx(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x,ids=a&&a.id;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 switch(kind){
  case 'ring':anim(src,'mind',40);fx2({k:'shield',x:src.x+faceOf(src)*50,y:bs.y-10,dir:faceOf(src),life:46});return {ms:800};
  case 'motes':anim(src,'mind',70);each(u=>{const b=bodyOf(u),hh=hd(u);if(a&&a.heal&&a.heal.hp)fx2({k:'bandage',x:b.x,y:b.y,life:56});else fx2({k:'halo',x:hh.x,y:hh.y-30,col:'#9ac8f0',life:60});
   for(let i=0;i<6;i++)at(300+i*90,()=>fx2({k:'pix',r:'plus',pal:{g:a&&a.heal&&a.heal.hp?'#8ff0a0':'#b8a0ff'},x:b.x+(Math.random()-.5)*50,y:b.y,vy:-1.4,life:36,s:PX}));});return {ms:1200};
  case 'divine':anim(src,'cast',140);divine(dst);return {ms:2300};
  case 'eye':anim(src,'cast',50);each(u=>{const q=hd(u);fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#f4efe4',b:'#c9a24a'},x:q.x,y:q.y-70,life:50,fadeIn:1});at(500,()=>{fx2({k:'ghostcopy',u,x:u.x,y:u.y,life:24});fx2({k:'offs',u,keys:[[0,0,0],[.3,-faceOf(u)*30,0],[1,0,0]],life:24});});});return {ms:1000};
  case 'cards':{anim(src,'throw',90,{rel:22});fx2({k:'cardfan',u:src,life:22});const T=[420,540,660];T.forEach((ms,i)=>at(ms-270,()=>fx2({k:'card',x0:hs.x+dr*20,y0:hs.y+30,x1:bd.x-dr*10+(i-1)*8,y1:bd.y-20+(i-1)*22,life:16})));
   T.forEach((ms,i)=>at(ms,()=>{fx2({k:'stuck',x:bd.x-dr*10+(i-1)*8,y:bd.y-20+(i-1)*22,life:40});shakeT=4;}));return {ms:1300,impact:T};}
  case 'flip':{fx2({k:'offs',u:src,keys:[[0,0,0],[.5,-faceOf(src)*40,-110],[1,0,0]],life:44});for(let i=0;i<5;i++)at(i*120,()=>fx2({k:'ghostcopy',u:src,x:src.x,y:src.y,life:30}));return {ms:900};}
  case 'trap':{anim(src,'lunge',40,{dist:0});fx2({k:'beartrap',x:dst.x,y:dst.y-PX,life:70,snap:.45});at(520,()=>{shakeT=8;fx2({k:'star',x:dst.x,y:dst.y-12,col:'#d8d0c0',life:16});});return {ms:1200};}
  case 'cross':{anim(src,'mind',50);
   if(ids==='track'){for(let i=0;i<8;i++){const q=(i+1)/9;at(i*80,()=>fx2({k:'pix',r:'print',pal:{k:'#5a3a2a'},x:src.x+D*q,y:src.y-PX*2+(i%2?PX*2:-PX),life:60}));}at(720,()=>fx2({k:'cross',x:bd.x,y:bd.y,life:50,col:'#ff7050'}));return {ms:1300};}
   if(ids==='spiritsight'){fx2({k:'tendril',x:dst.x,y:dst.y,col:'#4a8ab8',tip:'#c4ecff',h:140,life:60});at(300,()=>fx2({k:'cross',x:bd.x,y:bd.y,life:50,col:'#7fd0ff'}));return {ms:1100};}
   fx2({k:'crack',x:bd.x,y:bd.y,life:60});fx2({k:'cross',x:bd.x,y:bd.y,life:50,col:'#ff7050'});return {ms:900};}
  case 'provoke':{anim(src,'curse',80);shakeT=8;for(let i=0;i<3;i++)at(i*160,()=>fx2({k:'shout',x:hs.x+dr*24,y:hs.y+30,dir:faceOf(src),life:28}));
   at(420,()=>{for(const e of aliveE()){const q=hd(U[e]);fx2({k:'pix',r:'bang',pal:{k:'#ff5030'},x:q.x,y:q.y-80,life:50,vy:-.3});fx2({k:'offs',u:U[e],keys:[[0,0,0],[.2,0,-14],[.4,0,0],[1,0,0]],life:20});}});return {ms:1200};}
  case 'mock':{anim(src,'mind',110);fx2({k:'pix',r:'bubble',pal:{k:OUT,w:'#f4efe4'},x:hs.x+dr*30,y:hs.y-90,life:40,txt:'#@!',tc:'#a02040',ty:24});
   at(560,()=>fx2({k:'glyphs',x0:hs.x+dr*30,y0:hs.y-60,x1:h.x,y1:h.y+20,life:22}));at(930,()=>{fx2({k:'offs',u:dst,keys:[[0,0,0],[1,0,0]],shake:[0,.9],life:24});if(ids==='deceive')fx2({k:'pix',r:'qmark',pal:{k:'#e0c0ff'},x:h.x,y:h.y-80,life:50,vy:-.3});});return {ms:1400,impact:[930]};}
  case 'illusion':{anim(src,'mind',90);fx2({k:'ghostcopy',u:src,x:dst.x-dr*90,y:dst.y,life:60});at(200,()=>fx2({k:'ghostcopy',u:src,x:dst.x-dr*60,y:dst.y,life:50}));
   at(700,()=>{fx2({k:'pix',r:'qmark',pal:{k:'#e0c0ff'},x:h.x,y:h.y-80,life:50,vy:-.3});fx2({k:'offs',u:dst,keys:[[0,0,0],[.25,-16,0],[.5,16,0],[.75,-16,0],[1,0,0]],life:30});});return {ms:1300,impact:[700]};}
  case 'mind':{anim(src,'mind',100);fx2({k:'tendril',x:dst.x,y:dst.y,col:'#6a3a9a',tip:'#e0b0ff',life:56});at(420,()=>fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#e0c0ff',b:'#6a2a9a'},x:h.x,y:h.y-74,life:40,fadeIn:1}));
   at(820,()=>{shakeT=6;flash=.2;flashCol='120,60,180';});return {ms:1250,impact:[820]};}
  case 'ribbon':{anim(src,'mind',100);fx2({k:'ribbon',x0:hs.x+dr*20,y0:hs.y+24,x1:h.x,y1:h.y+30,col:'#d8dce8',life:50});at(560,()=>{shakeT=5;fx2({k:'star',x:h.x,y:h.y+30,col:'#d8dce8',life:16});});return {ms:1100,impact:[560]};}
  case 'eyes':{anim(src,'cast',90);if(ids==='nightwatch')fx2({k:'dim',v:.6,life:84});
   each((u,i)=>{const q=hd(u);if(ids!=='nightwatch')at(i*80,()=>mindThread(src,u));at(300+i*140,()=>fx2({k:'pix',r:'eye',pal:{k:OUT,w:ids==='nightwatch'?'#c9c0ff':'#f4efe4',b:ids==='nightwatch'?'#8a9aff':'#c9a24a'},x:q.x,y:q.y-70,life:60,fadeIn:1}));});return {ms:1500,impact:[900]};}
  case 'wave':{anim(src,'mind',50);for(let i=0;i<3;i++)at(i*120,()=>fx2({k:'shock',x:src.x,y:src.y-4,col:'#60c0e0',r0:20,r1:110,life:26,w:3,flat:1}));
   for(let i=0;i<18;i++)fx2({k:'drop',x:src.x+(Math.random()-.5)*80,y:src.y-6,vy:-5-Math.random()*4,life:40,col:i%2?'#9ad8f0':'#4a90c0'});return {ms:800};}
  case 'haymaker':{anim(src,'lunge',46,{dist:D-dr*(dst.hound||dst.model?110:70)});fx2({k:'speed',u:src,dir:dr,life:24,delay:6});
   at(330,()=>{impact(h.x-dr*10,bd.y,'#ffe8a0');fx2({k:'star',x:h.x-dr*14,y:bd.y-10,col:'#ffe8a0',life:18,big:1});fx2({k:'offs',u:dst,keys:[[0,0,0],[.3,dr*26,0],[1,0,0]],life:20});});return {ms:1050,impact:[330]};}
  case 'fury':{anim(src,'curse',80);fx2({k:'flamecol',u:src,w:44,h:150,life:70});at(250,()=>{fx2({k:'shock',x:src.x,y:src.y-80,col:'#ff4020',r0:30,r1:180,life:30,w:8});flash=.35;flashCol='255,60,40';shakeT=12;});return {ms:1200};}
  case 'raging':{const L=72,gap=dr*(dst.hound||dst.model?120:72);fx2({k:'flamecol',u:src,w:40,h:120,life:44});
   at(520,()=>fx2({k:'offs',u:src,keys:[[0,0,0],[.32,(D-gap)*.55,-150],[.5,D-gap,0],[.85,D-gap,0],[1,0,0]],life:L}));
   for(let i=0;i<4;i++)at(560+i*90,()=>fx2({k:'ghostcopy',u:src,x:src.x,y:src.y,life:20}));
   const hit=520+Math.round(.5*L*16.7);at(hit,()=>{impact(dst.x-dr*20,dst.y-30,'#ff4020',1);fx2({k:'crack',x:dst.x,y:dst.y,life:80});fx2({k:'star',x:dst.x-dr*20,y:bd.y,col:'#ff8040',life:22,big:1});});return {ms:hit+700,impact:[hit]};}
  case 'dark':{fx2({k:'fade',u:src,life:44});for(let i=0;i<16;i++)fx2({k:'ember',x:src.x+(Math.random()-.5)*40,y:src.y-Math.random()*150,vx:(Math.random()-.5)*2,vy:-1,life:30,col:'#2a1a40'});
   fx2({k:'offs',u:src,keys:[[0,0,0],[.45,0,0],[.46,D+dr*70,0],[.85,D+dr*70,0],[.86,0,0],[1,0,0]],life:60});
   at(470,()=>{fx2({k:'slash',x:bd.x,y:bd.y,life:16,col:'#8a6aff',a:-.6,big:1});fx2({k:'slash',x:bd.x,y:bd.y+10,life:16,col:'#d0c0ff',a:.9,big:1});shakeT=8;flash=.25;flashCol='60,30,120';});return {ms:1050,impact:[470]};}
  case 'song':{anim(src,'cast',100);
   if(ids==='lullaby'){fx2({k:'dim',v:.3,life:80});each(u=>{const q=hd(u);fx2({k:'orbit',x:q.x,y:q.y-30,col:'#b0c0ff',life:80});for(let i=0;i<4;i++)at(i*150,()=>fx2({k:'note',x0:hs.x+20,y0:hs.y,x1:q.x,y1:q.y-20,life:46}));});return {ms:1500,impact:[1000]};}
   each(u=>{const q=hd(u);for(let i=0;i<4;i++)at(i*130,()=>fx2({k:'note',x0:hs.x+20,y0:hs.y,x1:q.x,y1:q.y+10,life:44}));at(700,()=>fx2({k:'halo',x:q.x,y:q.y-30,col:'#b0c0ff',life:50}));});return {ms:1400};}
  case 'door':{anim(src,'cast',60);const dx=dst.x+faceOf(dst)*-70;fx2({k:'door',x:dx,y:dst.y,life:80});at(450,()=>{fx2({k:'fade',u:dst,life:40});fx2({k:'offs',u:dst,keys:[[0,0,0],[.45,0,0],[.5,-faceOf(dst)*70,0],[.6,-faceOf(dst)*70,0],[.65,0,0],[1,0,0]],life:40});});return {ms:1300};}
  case 'spark':{anim(src,'cast',70);for(let i=0;i<10;i++)at(i*25,()=>fx2({k:'ember',x:src._hand?src._hand.x:hs.x,y:(src._hand?src._hand.y:hs.y),vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,life:14,col:'#c8d8ff'}));
   at(360,()=>{for(let i=0;i<3;i++)at(i*70,()=>{fx2({k:'bolt',x0:hs.x+dr*24,y0:hs.y+20,x1:bd.x,y1:bd.y,life:9});fx2({k:'bolt',x0:bd.x,y0:bd.y,x1:bd.x+dr*40,y1:dst.y,life:7});});flash=.5;flashCol='200,220,255';shakeT=8;
    for(let i=0;i<20;i++)fx2({k:'ember',x:bd.x,y:bd.y,vx:(Math.random()-.5)*8,vy:(Math.random()-.5)*8,life:22,col:'#e8f0ff'});});return {ms:1050,impact:[400]};}
  case 'flash':{anim(src,'cast',60);fx2({k:'star',x:hs.x,y:hs.y-40,col:'#fff0a0',life:24});at(380,()=>{fx2({k:'burst',x:hs.x,y:hs.y,life:26});flash=1;flashCol='255,255,240';each(u=>{const q=hd(u);at(180,()=>fx2({k:'stars',x:q.x,y:q.y-10,life:70}));});});return {ms:1200,impact:[560]};}
  case 'pilfer':{anim(src,'lunge',40,{dist:D-dr*60});at(280,()=>{fx2({k:'slash',x:bd.x,y:bd.y+10,life:10,col:'#ffffff',a:.3});for(let i=0;i<7;i++)fx2({k:'coin',x0:bd.x,y0:bd.y,x1:bs.x+(i-3)*6,y1:bs.y-20,life:28+i*3});
    for(let i=0;i<6;i++)at(300+i*60,()=>fx2({k:'pix',r:'coinp',pal:{k:OUT,y:'#e0c060',o:'#a07020'},x:bs.x+(Math.random()-.5)*40,y:bs.y-60,vy:-.8,life:24,s:3}));});return {ms:1000,impact:[280]};}
  case 'toll':{const cx=aliveE().reduce((s,e)=>s+U[e].x,0)/Math.max(1,aliveE().length),cy=250;anim(src,'cast',90);
   fx2({k:'pix',r:'bell',pal:{k:OUT,a:'#4a8a8a',b:'#2a5a5a',c:'#8ad0d0'},x:cx,y:cy-140,life:90,swing:30,fadeIn:1,s:PX*2});
   for(let i=0;i<3;i++)at(400+i*380,()=>{fx2({k:'shock',x:cx,y:cy+10,col:'#80d0d0',r0:20,r1:460,life:40,w:6,flat:1});shakeT=8;for(let j=0;j<10;j++)fx2({k:'drop',x:cx+(Math.random()-.5)*60,y:cy+10,vy:-1-Math.random()*2,life:50,col:'#6ab0e0'});});
   for(const pk of aliveP())at(900,()=>{const q=hd(U[pk]);for(let j=0;j<5;j++)fx2({k:'ember',x:q.x,y:q.y+20,vx:(Math.random()-.5)*2,vy:-1.5,life:30,col:'#80d0d0'});});return {ms:1700,impact:[400]};}
  case 'chain':{anim(src,'throw',70,{rel:14});fx2({k:'chainarc',x0:hs.x+dr*20,y0:hs.y+60,x1:bd.x,y1:bd.y,life:56});
   at(400,()=>{shakeT=6;});at(700,()=>{fx2({k:'offs',u:dst,keys:[[0,0,0],[.5,-dr*60,0],[1,0,0]],life:30});impact(bd.x-dr*30,bd.y,'#c08050');});return {ms:1300,impact:[720]};}
  case 'noose':{const ny=neckOf(dst).y;anim(src,'cast',80);fx2({k:'dim',v:.35,life:90});fx2({k:'noose2',x:dst.x,ny,life:90});
   const tight=Math.round(.55*90*16.7);at(tight,()=>{shakeT=8;fx2({k:'offs',u:dst,keys:[[0,0,0],[.25,0,-44],[.8,0,-44],[1,0,0]],shake:[.2,.8],life:42});});return {ms:tight+900,impact:[tight]};}
  case 'fire':{anim(src,'throw',80,{rel:20});const hx=()=>src._hand?src._hand.x:hs.x,hy=()=>src._hand?src._hand.y:hs.y+50;
   for(let i=0;i<8;i++)at(i*30,()=>fx2({k:'ember',x:hx(),y:hy(),vx:(Math.random()-.5)*6,vy:-Math.random()*4,life:12,col:'#ffd040'}));
   at(200,()=>fx2({k:'pix',r:'match',pal:{y:'#fff0a0',o:'#ff9020',r:'#c03020',w:'#c8a070'},x:hx(),y:hy()-50,life:20,s:3}));
   at(520,()=>fx2({k:'fire',x0:hx(),y0:hy()-20,x1:bd.x,y1:bd.y,life:34}));const hit=520+Math.round(34*16.7);
   at(hit,()=>{impactFire(bd.x,bd.y);fx2({k:'flamecol',u:dst,w:26,h:70,life:40});});return {ms:hit+500,impact:[hit]};}
  case 'glare':{anim(src,'cast',90);const mx=hs.x+dr*10,my=hs.y-120;fx2({k:'pix',r:'mirror',pal:{k:OUT,a:'#8a9ab8',b:'#4a5a78',c:'#e0f0ff'},x:mx,y:my,life:80,swing:6,fadeIn:1});
   at(300,()=>fx2({k:'beam',x0:0,y0:0,x1:mx,y1:my+20,col:'#ffe890',life:40}));
   at(650,()=>{flash=.6;flashCol='255,250,220';each(u=>{const q=hd(u);fx2({k:'beam',x0:mx,y0:my+20,x1:q.x,y1:q.y+10,col:'#ffe890',life:30});at(200,()=>fx2({k:'stars',x:q.x,y:q.y-10,life:70}));});});return {ms:1500,impact:[850]};}
 }return {ms:600};}

// draw custom vfx (called inside the overlay step)
// ======================= PIXEL VFX: everything snaps to the PX grid; fading breaks pixels up instead of blending =======================
const pxs=v=>Math.round(v/PX)*PX;
function R(x,y,c,w=1,h){X.fillStyle=c;X.fillRect(pxs(x),pxs(y),PX*w,PX*(h==null?w:h));}
const keep=(i,k)=>((i*37+13)%17)/17>=k*.95;
function pxLine(x0,y0,x1,y1,c,k=0,w=1){const n=Math.max(1,Math.round(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))/PX));for(let i=0;i<=n;i++)if(keep(i,k))R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,w);}
function pxRing(x,y,r,sq,c,k=0){const n=Math.max(8,Math.round(6.283*r/PX));for(let i=0;i<n;i++)if(keep(i,k)){const a=i/n*6.283;R(x+Math.cos(a)*r,y+Math.sin(a)*r*sq,c);}}
function impactFire(x,y){fx2({k:'shock',x,y,col:'#ff9030',r0:10,r1:90,life:24,w:6});flash=.4;flashCol='255,140,60';shakeT=Math.max(shakeT,10);
 for(let i=0;i<22;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*9,vy:(Math.random()-.5)*9-2,life:26+Math.random()*12,col:Math.random()<.5?'#ff5020':'#ffb040'});}
function drawFX2(){for(const p of FX2){p.f++;if(p.delay&&p.f<p.delay)continue;const k=Math.min(1,p.f/p.life);X.save();
 try{switch(p.k){
  case 'shock':{const r=p.r0+(p.r1-p.r0)*(1-Math.pow(1-k,3)),sq=p.flat?.25:1;pxRing(p.x,p.y,r,sq,p.col,k);if(p.w>4&&k<.5)pxRing(p.x,p.y,Math.max(PX,r-PX),sq,'#ffffff',k*2);break;}
  case 'line':{const d=p.d0+p.len*k;pxLine(p.x+Math.cos(p.a)*d,p.y+Math.sin(p.a)*d,p.x+Math.cos(p.a)*(d+p.len*.4),p.y+Math.sin(p.a)*(d+p.len*.4),p.col,k);break;}
  case 'debris':{p.x+=p.vx;p.y+=p.vy;p.vy+=.45;if(p.y>GY+90){p.y=GY+90;p.vy*=-.3;p.vx*=.7;}if(keep(p.f,k))R(p.x,p.y,p.col);break;}
  case 'ember':{p.x+=p.vx||0;p.y+=p.vy;if(keep(p.f+(p.x|0),k))R(p.x,p.y,k<.35?'#fff0a0':p.col);break;}
  case 'aura':{const u=p.u;if(!u)break;for(let i=0;i<10;i++){const ox=Math.sin(t*9+i*1.7)*30,hh=40+((t*200+i*37)%90);if(keep(i+p.f,k*.7)){R(u.x+ox,u.y-hh-60,i%2?p.col:'#ffffff');R(u.x+ox,u.y-hh-60+PX,p.col);}}break;}
  case 'crack':{for(let i=0;i<5;i++){let x=p.x,y=p.y;for(let j=0;j<4;j++){const nx=x+(i-2)*18+Math.sin(i*7+j)*10,ny=y+4+j*2;pxLine(x,y,nx,ny,'#0a0806',k);x=nx;y=ny;}}break;}
  case 'card':{const at_=q=>[p.x0+(p.x1-p.x0)*q,p.y0+(p.y1-p.y0)*q-Math.sin(q*Math.PI)*60];const [x,y]=at_(k),side=(p.f>>1)%2,w=side?3:2,h=side?2:3;
   for(let i=1;i<4;i++){const q=Math.max(0,k-i*.07),[tx,ty]=at_(q);if(keep(i,i/4))R(tx,ty,'#e8e2d4');}
   X.fillStyle=OUT;X.fillRect(pxs(x)-3,pxs(y)-3,w*PX+6,h*PX+6);R(x,y,'#f4efe4',w,h);R(x+(w>2?PX:0),y+(h>2?PX:0),'#c02030');break;}
  case 'slash':{const r=p.big?60:40,sw=(1-k)*2.4;for(let a=0;a<sw;a+=.12){const aa=(p.a||0)-1.2+a;R(p.x+Math.cos(aa)*r,p.y+Math.sin(aa)*r,p.col);if(p.big||a%.36<.12)R(p.x+Math.cos(aa)*(r-PX),p.y+Math.sin(aa)*(r-PX),'#ffffff');}break;}
  case 'flip':{const u=p.u;for(let i=1;i<4;i++){const ox=u.x-20-i*14,oy=u.y-150+Math.sin(k*Math.PI)*-40;for(let yy=0;yy<140;yy+=PX)for(let xx=0;xx<30;xx+=PX)if(((xx+yy)/PX+i)%2===0&&keep(i+yy,k))R(ox+xx,oy+yy,'#e8e2d4');}break;}
  case 'trap':{const c=1-Math.min(1,k*2.5),gap=Math.round(c*3)*PX;for(let i=0;i<7;i++){const x=p.x-21+i*PX;R(x,p.y-2*PX-gap,'#a08060');R(x,p.y+gap,'#a08060');if(i%2){R(x,p.y-PX-gap,'#d8d0c0');R(x,p.y-gap+(-PX),'#d8d0c0');}}R(p.x-27,p.y-PX,'#5a4030',1,2);R(p.x+21,p.y-PX,'#5a4030',1,2);break;}
  case 'cross':{const r=40-k*14;pxRing(p.x,p.y,r,1,p.col,k*k);pxLine(p.x-r-12,p.y,p.x-r+10,p.y,p.col,k*k);pxLine(p.x+r-10,p.y,p.x+r+12,p.y,p.col,k*k);pxLine(p.x,p.y-r-12,p.x,p.y-r+10,p.col,k*k);pxLine(p.x,p.y+r-10,p.x,p.y+r+12,p.col,k*k);break;}
  case 'text':{p.y+=p.vy||0;X.globalAlpha=1-k;X.fillStyle=p.col;X.font=`bold ${p.size||20}px monospace`;X.textAlign='center';X.fillStyle='#000';X.fillText(p.t,p.x+2,p.y+2);X.fillStyle=p.col;X.fillText(p.t,p.x,p.y);break;}
  case 'note':{const x=p.x0+(p.x1-p.x0)*k+Math.sin(k*12)*14,y=p.y0+(p.y1-p.y0)*k-Math.sin(k*Math.PI)*50;if(!keep(p.f,k))break;R(x,y,'#b0c0ff',2,1);R(x+PX,y-3*PX,'#b0c0ff',1,3);R(x+2*PX,y-3*PX,'#b0c0ff');break;}
  case 'door':{const w=pxs(60*Math.min(1,k*3)),o=Math.max(0,(k-.35)/.65),x0=pxs(p.x-w/2),y0=pxs(p.y-168);if(k>.85&&!keep(p.f,(k-.85)*6))break;
   X.fillStyle='#9ad0f0';X.fillRect(x0-PX,y0-PX,w+2*PX,PX);X.fillRect(x0-PX,y0,PX,168);X.fillRect(x0+w,y0,PX,168);X.fillStyle='#e8f6ff';X.fillRect(x0,y0,w,168);
   X.fillStyle='#1a2a3a';const hw=pxs(w/2*(1-o));X.fillRect(x0,y0,hw,168);X.fillRect(x0+w-hw,y0,hw,168);break;}
  case 'bolt':{if(!p.pts){p.pts=[];for(let i=0;i<=7;i++){const q=i/7;p.pts.push([p.x0+(p.x1-p.x0)*q+(i&&i<7?(Math.random()-.5)*36:0),p.y0+(p.y1-p.y0)*q+(i&&i<7?(Math.random()-.5)*36:0)]);}}
   for(let i=0;i<7;i++){const [a,b]=p.pts[i],[c,d]=p.pts[i+1];pxLine(a,b-PX,c,d-PX,'#6080ff',k);pxLine(a,b,c,d,'#f4f8ff',k);}break;}
  case 'burst':{for(let i=0;i<12;i++){const a=i*Math.PI/6+k,L=40+k*240;pxLine(p.x+Math.cos(a)*30,p.y+Math.sin(a)*30,p.x+Math.cos(a)*L,p.y+Math.sin(a)*L,'#fffff0',k);}if(k<.5)R(p.x-PX,p.y-PX,'#ffffff',3);break;}
  case 'stars':{for(let i=0;i<3;i++){const a=t*4+i*2.1,x=p.x+Math.cos(a)*24,y=p.y+Math.sin(a)*8;if(keep(i+p.f,k)){R(x,y,'#fff0a0');R(x-PX,y,'#c9a24a');R(x+PX,y,'#c9a24a');R(x,y-PX,'#c9a24a');R(x,y+PX,'#c9a24a');}}break;}
  case 'coin':{const x=p.x0+(p.x1-p.x0)*k,y=p.y0+(p.y1-p.y0)*k-Math.sin(k*Math.PI)*80;R(x,y,'#e0c060');break;}
  case 'fade':{p.u.fadeA=k<.5?1-k*2:(k-.5)*2;break;}
  case 'chain':{const e=k<.55?k/.55:k<.75?1:Math.max(0,1-(k-.75)/.25),hx=p.x0+(p.x1-p.x0)*e,hy=p.y0+(p.y1-p.y0)*e-Math.sin(e*Math.PI)*30,n=Math.max(1,Math.round(Math.hypot(hx-p.x0,hy-p.y0)/PX));
   for(let i=0;i<=n;i++){const q=i/n,x=p.x0+(hx-p.x0)*q,y=p.y0+(hy-p.y0)*q+Math.sin(q*Math.PI)*-8;R(x,y,i%2?'#5a3a2a':'#9a6a4a');}R(hx-PX,hy-PX,'#7a4a2a',2);R(hx,hy,'#b08060');break;}
  case 'noose':{const drop=Math.min(1,k*2.2),yb=p.y*drop;pxLine(p.x,0,p.x,yb,'#8a6a3a');pxLine(p.x+PX,0,p.x+PX,yb,'#5a4020');
   if(k>.45){const r=Math.max(PX*2,30*(1-(k-.45)*1.4));pxRing(p.x,p.y+18,r,.45,'#a08050',k>.9?(k-.9)*10:0);R(p.x-PX,p.y,'#6a4a2a',3,2);}break;}
  case 'fire':{const x=p.x0+(p.x1-p.x0)*k,y=p.y0+(p.y1-p.y0)*k-Math.sin(k*Math.PI)*50;
   for(let i=0;i<8;i++){const a=i/8*6.283+t*8;R(x+Math.cos(a)*PX*1.5,y+Math.sin(a)*PX*1.5,i%2?'#c03020':'#ff7020');}R(x-PX,y-PX,'#ffb040',2);R(x,y,'#fff0a0');
   if(p.f%2===0)FX2.push({k:'ember',f:0,x,y,vx:(Math.random()-.5)*2,vy:-1-Math.random()*1.5,life:16,col:'#ff6020'});break;}
 default:fx3(p,k);
 }}catch(e){artErr(e);p.f=p.life+999;}finally{X.restore();}}
 for(let i=FX2.length-1;i>=0;i--)if(FX2[i].f>=FX2[i].life+(FX2[i].delay||0)){if(FX2[i].k==='fade'&&FX2[i].u)FX2[i].u.fadeA=1;FX2.splice(i,1);}}

async function perform(a,tg){
 const k=B.actor,p=B.P[k];B.busy=true;p.sp-=a.sp;render();const src=U[k],dst=U[tg];
 if(a.id==='atk'){const Wp=ITEMS[a.w];p.used.atk=1;
  const vals=Array.from({length:Wp.shots||1},()=>{if(!roll(hitChance(Wp.acc,Wp.kind,tg,k)))return {txt:'Miss'};const c=calc(Wp.dmg,'phys',Wp.kind,tg,k);const o={h:c.v,el:'phys',sub:c.sub};if(Wp.mindHit)o.m=Wp.mindHit;return o;});
  queue(tg,vals);await weaponFx(Wp,src,dst,k,tg);}
 else{
  if(a.id!=='guard'&&a.id!=='patch'&&!a.art)p.used.skill=(p.used.skill||0)+1;actEv(p.m,'skill:'+a.id);
  if(a.selfHp){p.hp=Math.max(0,p.hp-a.selfHp);num(k,'-'+a.selfHp,EL.phys,'artifact');if(p.hp<=0){U[k].dying=1;num(k,'Torn apart','#ff3060');}}
  if(a.selfMind){p.mind=Math.max(1,p.mind-a.selfMind);num(k,'-'+a.selfMind,EL.mind,'artifact');}
  if(a.partyMind)for(const q of aliveP()){const Q=B.P[q];Q.mind=Math.max(1,Q.mind-a.partyMind);}
  const tgs=a.tg==='foes'?aliveE():a.tg==='party'?aliveP():[tg];
  const cr=a.custom?await customMove(a,k,tg,src,dst,tgs):null;if(cr==='end')return;
  if(cr==='done'){}else if(a.special==='trap'){const E=B.E[tg],d=E.seq-p.seq,ch=d>0?1:d===0?.5:.25;E.fx.trap=calc(10,'phys','trap',tg,k,'phy').v;E.trapCh=ch;
   await wait(playVfx('trap',src,dst,a,tgs).ms);num(tg,ch<1?`Trap set (${Math.round(ch*100)}%)`:'Trap set','#d8b070');}
  else{
   const hits=a.hit?tgs.map(t=>mkHits(a.hit,t,k)):null;const v=playVfx(a.vfx,src,dst,a,tgs);
   if(hits&&v.q){queue(tgs[0],hits[0]);}
   else if(hits){const times=v.impact||[v.ms*.6];
    tgs.forEach((t,i)=>hits[i].forEach((hv,j)=>at(times[Math.min(j,times.length-1)]+i*60,()=>{if(B&&!B.over)applyHit(t,hv);})));}
   await wait(v.ms);
   tgs.forEach((t,i)=>{if(hits&&v.q&&i>0)hits[i].forEach(hv=>applyHit(t,hv));
    const S=ST(t);if(!S||S.gone||S.hp<=0)return;if(hits&&hits[i]&&hits[i].every(hv=>hv.txt))return;
    for(const st of [a.st,a.also].filter(Boolean)){if(st.ch&&Math.random()>st.ch){num(t,'Resisted','#9a96a4');continue;}S.fx[st.k]=Math.max(S.fx[st.k]||0,st.v);num(t,st.lab||STATUS[st.k].n,STATUS[st.k].c);if(st.k==='panic'&&isFoe(t))fxZzz(U[t]);}
    if(a.heal){{const hp_=Math.round((a.heal.hp||0)*((B.P[k]||{}).pow||1)),mn_=Math.round((a.heal.mind||0)*((B.P[k]||{}).pow||1));if(hp_){S.hp=Math.min(S.max,S.hp+hp_);num(t,'+'+hp_,EL.heal,'HP');}if(mn_){S.mind=Math.min(S.mmax,S.mind+mn_);num(t,'+'+mn_,EL.mind,'Mind');}}}});
   if(a.money&&hits&&hits[0].some(x=>x.h)){const g=Math.round((1+Math.random()*3)*12)/12;B.loot.money+=g;num(k,'+'+cashT(g),'#e0c870');}
  }
 }
 render();B.busy=false;if(checkEnd())return;nextTurn();
}
async function enemyAct(k){
 const e=B.E[k],mv=e.q.shift();e.q.push(rand(e.moves));const M=MOVES[mv];const src=U[k];
 if(e.fx.frenzy&&await frenzyAct(k))return;
 if(e.fx.trap){const d=e.fx.trap,ch=e.trapCh||1;delete e.fx.trap;
  if(Math.random()<ch){shakeT=8;fx2({k:'beartrap',x:src.x,y:src.y-PX,life:40,snap:0});for(let i=0;i<16;i++)P({kind:'mote',x:src.x,y:src.y-20,vx:(Math.random()-.5)*5,vy:-2-Math.random()*3,g:.15,life:35,col:'#c8a070'});
   applyHit(k,{h:d,el:'phys',sub:'trap'});num(k,'Trapped!','#d8b070');G.party.forEach(m=>actEv(m,'trapped'));await wait(900);return;}
  num(k,'Sees through the trap','#9a96a4');await wait(600);}
 if(M.self){e.fx.ward=(e.fx.ward||0)+8;P({kind:'ring',x:src.x,y:src.y,life:30,col:'#c4ecff'});num(k,'Ward','#c4ecff');await wait(700);return;}
 const taunter=aliveP().find(x=>B.P[x].fx.taunt);
 const targets=M.all?aliveP():[taunter||(typeof pickTarget==='function'?pickTarget():rand(aliveP()))];if(!targets[0])return;
 const vals=targets.map(tk=>{const tp=B.P[tk];if(tp.fx.sense&&!M.all&&!M.pierce){delete tp.fx.sense;actEv(tp.m,'dodge');return {txt:'Dodged!'};}
  const hc=(weather==='fog'?75:90)-(e.fx.blind?20:0)-(e.fx.unlucky?25:0)-tp.spd*.6;if(!roll(Math.max(35,hc))){actEv(tp.m,'dodge');return {txt:'Miss'};}const c=calc(e.atk*M.m,M.el,'',tk,k);
  if(M.el==='mind')return {m:c.v,sub:c.sub};const o={h:c.v,el:'phys',sub:c.sub};if(M.mind)o.m=Math.round(e.atk*M.mind);return o;});
 if(mv==='smash'){const d=U[targets[0]];fxAura(src,'#ff3020',700);await wait(500);lungeTo(src,d,44,70);await wait(330);impact(hd(d).x,hd(d).y+60,'#ff4020',1);applyHit(targets[0],vals[0]);await wait(700);return;}
 if(mv==='roar'){anim(src,'curse',60);for(let i=0;i<3;i++)setTimeout(()=>fx2({k:'shock',x:src.x,y:src.y-90,col:'#ff5030',r0:20,r1:420,life:34,w:6}),i*150);shakeT=14;await wait(600);targets.forEach((tk,i)=>applyHit(tk,vals[i]));await wait(500);return;}
 if(mv==='chainlash'){await wait((WCH.wind+WCH.lash*.35)*1000);shakeT=10;targets.forEach((tk,i)=>applyHit(tk,vals[i]));await wait(900);return;}
 if(M.el==='mind'){if(!src.hound&&!src.model)anim(src,'curse',100);queue(targets[0],[vals[0]]);curse(src,U[targets[0]]);await wait(1350);targets.slice(1).forEach((tk,i)=>applyHit(tk,vals[i+1]));await wait(400);}
 else{queue(targets[0],[vals[0]]);melee(src,U[targets[0]],'knife');await wait(1000);}
}
function victory(){
 const mult=weather==='crimson'?2:1;
 for(const e of Object.values(B.E)){const M=MOBS[e.id];B.loot.money+=(M.gold+Math.floor(Math.random()*12)/12)*mult;
  for(const [m,c] of M.drop||[])if(Math.random()<c)B.loot.mats[m]=(B.loot.mats[m]||0)+mult;
  for(const [a,c] of M.art||[])if(Math.random()<c)B.loot.items.push(a);
  const chars=[[e.path&&'c_'+e.path+(M.rogue>1?M.rogue:9),.5],[M.char9&&'c_'+rand(PK)+'9',M.char9]];
  for(const [id,c] of chars)if(id&&Math.random()<c)B.loot.mats[id]=(B.loot.mats[id]||0)+1;}
 G.money+=B.loot.money;for(const [m,n] of Object.entries(B.loot.mats))addMat(m,n);G.items.push(...B.loot.items);G.wins++;v9Win();G.wr[G.region]=(G.wr[G.region]||0)+1;G.locw[B.loc.id]=(G.locw[B.loc.id]||0)+1;
 const lines=[];for(const p of Object.values(B.P)){const m=p.m;if(m.merc)continue;const g={};
  if(p.used.atk)g.phy=grow(m,'phy',.25);if(p.took.hp)g.end=grow(m,'end',.2);if(p.took.mind)g.mnd=grow(m,'mnd',.2);if(p.used.skill)g.spi=grow(m,'spi',.15);g.spd=grow(m,'spd',.1);
  const dg=digest(m,(B.loc.boss?5:2)+Math.min(2,p.used.skill||0));
  const parts=Object.entries(g).filter(([s,v])=>v>0).map(([s,v])=>`${IC(s,12)} +${v.toFixed(2)}`);if(dg)parts.push(`digestion +${dg}%`);
  if(parts.length)lines.push(`<span style="color:#c9a24a">${m.name}</span> <span class="small">${parts.join(' · ')}</span>`);}
 save();
 winNote(lines);
}
function defeat(){const lost=Math.round(G.money*.25*12)/12;G.money-=lost;save();
 lossNote(lost);}

// ----- battle HUD -----
const bar=(c,v,m,thin)=>`<div class="bar ${c} ${thin?'thin':''}"><i style="width:${Math.max(0,v/m*100)}%"></i></div>`;
function stTip(s,v){const S=STATUS[s];const n=typeof v==='number'&&S.u?`<div class=small style='color:#e8e2d4'>${v} ${S.u}</div>`:'';return esc(`<b style='color:${S.c}'>${S.g} ${S.n}</b>${n}<div class=small>${S.d}</div>`);}
const icons=st=>Object.entries(st.fx).filter(([s,v])=>STATUS[s]&&v).map(([s,v])=>`<span class="ic" data-tip="${stTip(s,v)}" style="border-color:${STATUS[s].c};color:${STATUS[s].c}">${STATUS[s].g}${typeof v==='number'&&v>1&&STATUS[s].u?`<sub>${v}</sub>`:''}</span>`).join('');
function cardHTML(k){if(!k||!ST(k))return '';const st=ST(k),foe=isFoe(k);
 const sub=foe?`${SEQN(st.seq)} · ${st.fx.revealed?`Next: ${MOVES[st.q[0]].g} ${MOVES[st.q[0]].n}`:'Next: ?'}`:seqLabel(st.m);
 return `<div class="nm"><b>${NM(k)}</b><span>${sub}</span></div>${bar('hp',st.hp,st.max)}<div class="row2"><span>${IC('hp',11)} HP</span><span>${st.hp}/${st.max}</span></div>
 ${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>${IC('mind',11)} Mind</span><span>${st.mind}/${st.mmax}</span></div>
 ${!foe&&st.msp?`${bar('sp',st.sp,st.msp,1)}<div class="row2"><span>${IC('sp',11)} Spirit</span><span>${st.sp}/${st.msp}</span></div>`:''}<div class="icons">${icons(st)}</div>`;}
function render(){
 if(!B||MODE!=='battle')return;const selK=B.sel?B.sel.list[B.sel.i]:null;
 const ally=selK&&!isFoe(selK)?selK:(B.hover&&!isFoe(B.hover)?B.hover:B.actor||aliveP()[0]);
 const foe=selK&&isFoe(selK)?selK:(B.hover&&isFoe(B.hover)&&aliveE().includes(B.hover)?B.hover:aliveE().includes(B.target)?B.target:aliveE()[0]);
 $('cardL').innerHTML=cardHTML(ally);$('cardR').innerHTML=cardHTML(foe);$('cardR').style.display=foe?'':'none';
 $('order').innerHTML=B.order.filter(k=>ST(k)&&ST(k).hp>0&&!ST(k).gone).map(k=>`<div class="${isFoe(k)?'foe':'ally'} ${B.order[B.oi]===k?'now':''} ${B.order.indexOf(k)<B.oi?'done':''}">${NM(k).split(' ')[0]}</div>`).join('');
 $('wx').style.display=weather==='clear'?'none':'';$('wx').innerHTML=`${WEATHER[weather].n} · ${WEATHER[weather].d}`;
 const SK=$('skills');if(B.over||!B.actor){SK.innerHTML='';$('hint').textContent='';return;}
 SK.innerHTML=actorSkills().map((a,i)=>`<button class="sk ${B.ai===i?'foc':''} ${a.art?'artk':''}" ${B.busy||B.P[B.actor].sp<a.sp||a.cdL?'disabled':''} onclick="pickSkill(${i})" onmouseenter="tipSkill(event,${i})" onmouseleave="tipHide()"><span class="k">${i+1}</span>${a.id==='atk'?itemIcon(a.w,16)+' ':''}${a.n}<span class="c ${a.sp?'':'free'}">${a.cdL?a.cdL:a.sp?a.sp+' SP':'free'}</span><span class="tg">${a.tag}</span></button>`).join('');
 $('hint').textContent=B.sel?`${B.sel.a.n} → choose ${B.sel.a.tg==='ally'?'an ally':'a target'}`:`${NM(B.actor)}'s turn`;
}
const tip=$('tip');
function tipSkill(ev,i){const a=actorSkills()[i];tip.innerHTML=`<b>${a.n}</b><div class="small" style="color:#c9a24a">${a.tag}</div><div class="small">${a.d}</div>`;const r=ev.currentTarget.getBoundingClientRect();tipShow();tip.style.left=r.left+'px';tip.style.top=(r.top-84)+'px';}
addEventListener('keydown',ev=>{if(ev.key==='`'){toggleDebug();return;}if(MODE!=='battle'||!B||B.over||B.busy||!B.actor)return;const K=ev.key,n=actorSkills().length;
 if(B.sel){if(K==='ArrowLeft'||K==='ArrowUp')moveSel(-1);else if(K==='ArrowRight'||K==='ArrowDown')moveSel(1);else if(K==='Enter'||K===' ')confirmSel();else if(K==='Escape'){B.sel=null;render();}else return;}
 else{if(K>='1'&&K<=String(n))pickSkill(+K-1);else if(K==='ArrowLeft'||K==='ArrowUp'){B.ai=(B.ai+n-1)%n;render();}else if(K==='ArrowRight'||K==='ArrowDown'){B.ai=(B.ai+1)%n;render();}else if(K==='Enter'||K===' ')pickSkill(B.ai);else return;}
 ev.preventDefault();});
function unitAt(ev){const r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
 for(const k in U){const u=U[k],st=ST(k);if(!st||st.gone||u.gone>=1)continue;const w=u.ww||(u.hound?90:55);if(Math.abs(x-u.x)<w&&y>u.y-(u.hh||(u.hound?190:250))&&y<u.y+12)return k;}return null;}
cv.addEventListener('click',ev=>{if(MODE!=='battle'||!B||B.over)return;const k=unitAt(ev);if(!k)return;if(B.sel){if(B.sel.list.includes(k))confirmSel(k);return;}if(isFoe(k)){B.target=k;render();}});
cv.addEventListener('mousemove',ev=>{if(MODE!=='battle'||!B)return;const k=unitAt(ev);if(k!==B.hover){B.hover=k;if(B.sel&&k&&B.sel.list.includes(k))B.sel.i=B.sel.list.indexOf(k);render();}
 if(!k){tipHide();return;}const st=ST(k),foe=isFoe(k);
 const info=foe?[`${SEQN(st.seq)} · Attack ${st.atk} · Speed ${st.spd}${st.dodge?` · Dodge ${st.dodge}%`:''}`,st.fx.revealed?`Next: ${st.q.map(x=>MOVES[x].n).join(' → ')}`:'Next: ?','At 0 Mind it flees']:[seqLabel(st.m),`Turn speed ${st.spd}`,'At 0 Mind: panics, loses a turn'];
 tip.innerHTML=`<b>${NM(k)}</b>${bar('hp',st.hp,st.max)}<div class="row2"><span>${IC('hp',11)} HP</span><span>${st.hp}/${st.max}</span></div>${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>${IC('mind',11)} Mind</span><span>${st.mind}/${st.mmax}</span></div><div class="small" style="margin-top:4px">${info.join('<br>')}</div><div class="icons">${icons(st)}</div>`;
 tipShow();tip.style.left=Math.min(innerWidth-260,ev.clientX+16)+'px';tip.style.top=(ev.clientY+16)+'px';});
cv.addEventListener('mouseleave',()=>{tipHide();if(B){B.hover=null;render();}});

// ======================= ART: gear on characters =======================
const basePerson=person;
person=function(u,sil){
 if(u.model){try{drawModel(u,sil);}catch(e){artErr(e);}return;}if(!u.coat)return;
 const _eye=u.eye;u.eye='#0b0a0f';
 const fa=u.fadeA==null?1:u.fadeA;const ga=CX.globalAlpha;if(fa<1)CX.globalAlpha=ga*fa;
 basePerson(u,sil);
 const p=PX,ps=pose(u),f=u.flip?-1:1,x=u.x+ps.ox,bob=Math.round((Math.sin(t*2.2+u.x)+1)*.5)*p/3,top=u.y-bob+(ps.crouch||0),cy=top-20*p,C=c=>ps.white?'#f4efe4':sil?'#07060a':c;
 if(u.plates){for(let i=0;i<3;i++){rect(x-4*p,cy+1*p+i*2*p,3*p,p,C('#6a6a74'));rect(x+1*p,cy+1*p+i*2*p,3*p,p,C('#6a6a74'));}if(!sil)rect(x-4*p,cy+p,3*p,p/2,'#9a9aa4');}
 if(u.pendant){rect(x-p/2,cy+1*p,p,p,C(u.pendant));if(!sil)rect(x-p/2,cy,p/2,p,'#9a9aa8');}
 if(u.chain&&!sil){rect(x+p,cy+5*p,3*p,p/2,'#d8b040');rect(x+3*p,cy+5*p,p,p,'#e8c860');}
 // holstered guns, silver blades
 if(u.wpn==='revolver'||u.wpn==='heavyrev'){if(!(ps.gun&&ps.arm==='fwd')){const hx=f>0?x+3*p:x-5*p;rect(hx,cy+8*p,2*p,u.wpn==='heavyrev'?4*p:3*p,C('#3a2418'));rect(hx,cy+8*p,2*p,p,C('#4a4a54'));}}
 if(u.blade&&u._hand&&ps.weap){const h=u._hand;if(ps.arm==='up')rect(h.x-p/2,h.y-15*p,p,4*p,C('#e8ecf8'));else if(ps.arm==='fwd')rect(f>0?h.x+11*p:h.x-15*p,h.y-p,4*p,p,C('#e8ecf8'));}
 if(u.silver&&u._hand&&!sil){const h=u._hand;rect(h.x-p/2,h.y,p/2,p,'#ffffff');}
 // sealed artifact: a small orbiting glint
 if(u.artGlow&&!sil){const a=t*2.2+u.x,ox=Math.cos(a)*9*p,oy=Math.sin(a*1.3)*3*p;CX.save();CX.globalAlpha=.5+.3*Math.sin(t*5);rect(x+ox-p/2,cy-2*p+oy,p,p,u.artGlow);CX.globalAlpha=.2;rect(x+ox-p,cy-2*p+oy-p/2,2*p,2*p,u.artGlow);CX.restore();}
 CX.globalAlpha=ga;u.eye=_eye;
};
// ======================= ART: monster sprites (painted grids, face left) =======================
const BONE='#d8d0b8',NAVY='#22283a';
const MODELS={
 squid:(u,f)=>{const col=u.col,c=[Cp([15,3],[15,14],5,7,col),Cp([9,5],[6,9],2,1,col,{z:-1}),Cp([21,5],[24,9],2,1,col,{z:-1}),Cp([15,17],[15,18],6,6,col,{z:1})];
  for(let i=0;i<6;i++){const x0=10+i*2,sw=(f?1:-1)*(i%2?1:-1)*1.6;c.push(Cp([x0,21],[x0+(i-2.5)*1.3+sw,33],1.8,.8,shade(col,-.15)));}
  return {w:30,h:35,lift:1,c,dots:[[11,17,u.eyec],[12,17,u.eyec],[11,18,u.eyec],[12,18,OUT],[18,17,u.eyec],[19,17,u.eyec],[19,18,u.eyec],[18,18,OUT],[13,6,shade(col,-.4)],[17,9,shade(col,-.4)],[14,11,shade(col,-.4)]]};},
 fish:(u,f)=>{const col=u.col,s=u.big?1.25:1,o=u.bill?7:0,S=v=>v*s,P=(x,y)=>[S(x)+o,S(y)];
  const c=[Cp(P(9,11),P(29,11),S(6),S(4),col),Cp(P(8,11),P(8,11),S(6),S(6),col),Cp(P(31,11),P(37,f?5:6),S(2),S(1),shade(col,-.2)),Cp(P(31,11),P(37,f?17:16),S(2),S(1),shade(col,-.2)),
   Cp(P(14,5),P(24,4),S(1.6),S(1),shade(col,-.2),{z:-1}),Cp(P(15,14),P(19,f?18:17),S(1.5),S(.8),shade(col,-.25),{z:1}),Cp(P(10,14),P(26,13),S(3),S(2),shade(col,.22),{z:1})];
  if(u.horn)c.push(Cp(P(8,5),P(6,1),1,.5,'#c8b898',{z:2}),Cp(P(11,5),P(12,1),1,.5,'#c8b898',{z:2}));
  if(u.bill)c.push(Cp(P(3,12),[o-6,S(12)],1,.4,shade(col,.3),{z:2}));
  const e=P(6,9);return {w:Math.ceil(40*s)+o,h:Math.ceil(22*s),lift:6,c,dots:[[e[0],e[1],u.eyec],[e[0]+1,e[1],u.eyec],[e[0],e[1]+1,OUT]],lines:[[P(2,12)[0],P(2,12)[1],P(5,12)[0],P(5,12)[1],OUT]]};},
 bird:(u,f)=>{const col=u.col,n=u.legs||0,c=[Cp([12,13],[18,15],5,3.5,col),Cp([8,9],[8,9],3.6,3.6,col,{z:1}),Cp([5,9],[2,10],1.1,.4,'#d8a030',{z:2}),Cp([19,15],[26,18],2.2,1,shade(col,-.2))];
  c.push(f?Cp([13,11],[20,2],3,1.4,shade(col,-.25),{z:2}):Cp([13,12],[21,20],3,1.4,shade(col,-.25),{z:2}));
  const L=n||2;for(let i=0;i<L;i++)c.push(Cp([12+i*1.3,18],[11.5+i*1.3,24],.6,.5,'#2a2018',{z:-1,flat:1}));
  const dots=n?[[6,8,u.eyec],[9,8,u.eyec],[6,9,OUT],[9,9,OUT]]:[[7,8,u.eyec],[7,9,OUT]];
  if(n)c.push(Cp([6,6],[5,3],.9,.5,col,{z:1}),Cp([10,6],[11,3],.9,.5,col,{z:1}));
  return {w:28,h:26,lift:n?0:8,c,dots};},
 mound:(u,f)=>{const col=u.col;
  if(u.shell){const fl='#b07a60';return {w:34,h:25,lift:0,c:[Cp([3,21],[26,22],3,2.5,fl),Cp([22,19],[29,5],7,1.2,col,{z:1}),Cp([16,19],[22,11],4,2,shade(col,.15),{z:2}),Cp([6,19],[4,f?11:12],.7,.6,fl),Cp([9,19],[9,f?12:13],.7,.6,fl)],
   lines:[[18,12,26,16,shade(col,-.4)],[21,8,28,11,shade(col,-.4)],[24,4,29,7,shade(col,-.4)]],dots:[[4,f?10:11,u.eyec],[9,f?11:12,u.eyec]]};}
  if(u.candles){const c=[Cp([5,24],[27,24],4,4,col),Cp([8,19],[24,19],5,5,col),Cp([12,15],[20,15],4,4,col)],live=[];
   for(let i=0;i<4;i++){const cx=8+i*5.3,top=5+(i%2)*3;c.push(Cp([cx,top],[cx,top+7],1,1,'#e8dcc0',{z:1}));live.push({k:'flame',x:Math.floor(cx),y:top});}
   return {w:32,h:29,lift:0,c,live,dots:[[11,18,u.eyec],[12,18,u.eyec],[19,18,u.eyec],[20,18,u.eyec]],lines:[[13,22,19,22,OUT],[7,20,7,24,shade(col,-.3)],[25,19,25,23,shade(col,-.3)]]};}
  return {w:36,h:21,lift:0,c:[Cp([6,16],[30,16],4.5,4.5,col),Cp([10,11],[26,11],5,5,col),Cp([15,7],[21,7],4,4,col)],
   dots:[[12,10,u.eyec],[13,10,u.eyec],[19,10,u.eyec],[20,10,u.eyec],[9,15,shade(col,.4)],[17,6,shade(col,.4)],[25,14,shade(col,.4)]],lines:[[13,14,19,14+(f?1:0),OUT]]};},
 wraith:(u,f)=>{const col=u.col,c=[Cp([13,7],[13,7],5,5,col),Cp([13,11],[13,28],6,8,col),Cp([8,14],[3,24],2,1,shade(col,-.2),{z:1}),Cp([18,14],[23,24],2,1,shade(col,-.2),{z:-1})];
  for(let i=0;i<5;i++){const x=7+i*3;c.push(Cp([x,29],[x+(f?1:-1)*(i%2?1:-1),36+(i%2)*2],1.6,.5,shade(col,-.15)));}
  return {w:26,h:40,lift:5,c,lines:[[10,7,16,7,OUT],[10,8,16,8,OUT],[11,9,15,9,OUT]],dots:[[11,8,u.eyec],[15,8,u.eyec]]};},
 worm:(u,f)=>{const col=u.col,c=[],dots=[];let y0=0;
  for(let i=0;i<10;i++){const x=6+i*3.4,y=17-Math.abs(Math.sin(f*1.3+i*.65))*4-(i<2?3:0);if(!i)y0=y;c.push(Cp([x,y],[x,y],i?3.4-i*.1:4.5,null,i%2?col:shade(col,-.12),{z:10-i}));if(i%3===1)dots.push([Math.floor(x),Math.floor(y-3),u.eyec]);}
  dots.push([2,Math.floor(y0),OUT],[2,Math.floor(y0)+1,OUT],[3,Math.floor(y0)-1,'#e8e2d4'],[3,Math.floor(y0)+2,'#e8e2d4']);
  return {w:42,h:24,lift:0,c,dots};},
 rabbit:(u,f)=>{const col=u.col;return {w:26,h:22,lift:0,c:[Cp([11,15],[17,14],5,4,col),Cp([7,10],[7,10],3.6,3.6,col,{z:1}),Cp([6,7],[4,0.5],1.3,.8,col,{z:1}),Cp([8,7],[9,f?0.5:1],1.3,.8,col,{z:1}),
  Cp([16,17],[19,21],2.2,1.2,shade(col,-.1),{z:2}),Cp([9,18],[8,21],1,1,col,{z:2}),Cp([22,13],[22,13],1.6,1.6,'#f0f0f0',{z:-1})],
  lines:[[5,2,5,5,'#d08090'],[9,2,9,5,'#d08090']],dots:[[5,9,u.eyec],[5,10,OUT],[3,11,'#d08090']]};},
 bramble:(u,f)=>{const col=u.col,lg=shade(col,-.2),c=[Cp([11,13],[27,12],6.5,5.5,col),Cp([6,15],[6,15],4.2,4.2,col,{z:1}),Cp([2,17],[1,18],2,1.6,shade(col,.1),{z:2}),
  Cp([10,17],[9+f,25],1.8,1.3,lg,{z:-1}),Cp([15,17],[15-f,25],1.8,1.3,lg,{z:2}),Cp([22,17],[22+f,25],1.8,1.3,lg,{z:-1}),Cp([27,16],[28-f,25],1.8,1.3,lg,{z:2})];
  for(let i=0;i<7;i++){const x=10+i*3;c.push(Cp([x,8],[x-1,1+(i%2)*2],1,.3,'#2a2a14',{z:2}));}
  return {w:38,h:26,lift:0,c,dots:[[5,14,u.eyec],[14,10,'#c02020'],[20,9,'#c02020'],[24,12,'#c02020'],[2,19,'#e8e2d4']]};},
 murloc:(u,f)=>{const col=u.col;return {w:24,h:40,lift:0,c:[Cp([9,29],[8,38],1.9,1.6,col),Cp([14,29],[15,38],1.9,1.6,col),Cp([6,38.5],[10,39],1.3,1.3,shade(col,-.2),{z:1}),Cp([13,39],[17,38.5],1.3,1.3,shade(col,-.2),{z:1}),
  Cp([11,18],[12,29],4.8,3.6,col),Cp([10,20],[11,27],2.6,2,shade(col,.3),{z:1}),Cp([10,11],[12,12],5.4,5,col,{z:2}),Cp([9,5],[16,7],1.3,.7,shade(col,-.25),{z:1}),
  Cp([8,19],[4,f?26:27],1.5,1.2,col,{z:3}),Cp([15,19],[18,f?26:25],1.5,1.2,shade(col,-.15),{z:-1})],
  lines:[[4,13,8,14,OUT],[13,14,13,16,shade(col,-.4)],[15,13,15,15,shade(col,-.4)]],dots:[[6,9,u.eyec],[7,9,u.eyec],[6,10,u.eyec],[7,10,OUT],[5,14,'#e8e2d4'],[7,14,'#e8e2d4'],[3,27,'#e8e2d4']]};},
 brute:(u,f)=>{const col=u.col,dk=shade(col,-.12),v='#ffb040';return {w:44,h:48,lift:0,
  c:[Cp([14,46],[18,46.5],2.4,2,'#1a1210',{z:1}),Cp([26,46.5],[30,46],2.4,2,'#1a1210',{z:1}),Cp([16,34],[16,44],3.2,2.8,NAVY),Cp([27,34],[28,44],3.2,2.8,NAVY),
   Cp([22,20],[22,32],9,7,col),Cp([12,17],[10,33],3.2,2.4,NAVY,{z:1}),Cp([32,17],[34,33],3.2,2.4,NAVY,{z:-1}),Cp([15,33],[29,33],1.4,1.4,'#16110e',{z:2}),
   Cp([12,19],[6,34],4.5,5,col,{z:2}),Cp([32,19],[38,34],4.5,5,dk,{z:-2}),Cp([6,38+(f?1:0)],[6,38+(f?1:0)],4.6,4.6,col,{z:3}),Cp([38,38],[38,38],4.6,4.6,dk,{z:-2}),
   Cp([22,11],[22,12],5,4.6,col,{z:3}),Cp([16.5,7],[27.5,7],1.5,1.5,'#e8e2d4',{z:4}),Cp([19,4.5],[25,4.5],2,2,NAVY,{z:4})],
  lines:[[17,22,20,28,v],[27,21,25,29,v],[22,24,22,31,v],[8,24,7,31,v],[11,22,9,27,v],[20,14,24,15,'#200800']],
  dots:[[19,11,u.eyec],[20,11,u.eyec],[24,11,u.eyec],[25,11,u.eyec],[21,14,'#e8e2d4'],[23,14,'#e8e2d4']],
  live:[{k:'steam',x:12,y:15},{k:'steam',x:31,y:15},{k:'glow',x:22,y:27,c:v},{k:'glow',x:9,y:29,c:v}]};}
};
const SPR={};
function sprite(u,f){const key=[u.model,u.col,u.eyec,u.horn,u.bill,u.big,u.legs,u.shell,u.candles,f].join('|');if(SPR[key])return SPR[key];
 const d=MODELS[u.model](u,f),g=paintGrid(d.w,d.h,d.c,{noise:.7,lines:d.lines,dots:d.dots});return SPR[key]={d,n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};}
function sizeUnit(u){if(!u.model||u.model==='swarm'){if(u.model==='swarm'){u.hh=150;u.ww=60;}return;}const d=sprite(u,0).d;u.hh=(d.h+d.lift)*PX;u.ww=d.w*PX/2;}
function drawSwarm(u,sil,ps){const p=PX;for(let i=0;i<26;i++){const a=t*(1.5+i%5*.3)+i*2.3,r=(6+i%7*2)*p,sx=Math.round((u.x+(ps.ox||0)+Math.cos(a)*r)/p)*p,sy=Math.round((u.y-18*p+Math.sin(a*1.3)*r*.6)/p)*p;
 rect(sx,sy,p,p,ps.white?'#f4efe4':sil?'#07060a':i%3?u.col:shade(u.col,.3));if(i%4===0&&!sil)rect(sx+p,sy,p,p,u.eyec);}}
function drawModel(u,sil){
 const ps=pose(u),p=PX;if(u.model==='swarm')return drawSwarm(u,sil,ps);
 const f=Math.floor(t*2.4+u.x*.01)%2,S=sprite(u,f),d=S.d,bob=d.lift?Math.round(Math.sin(t*2+u.x))*p:0;
 const x=Math.round((u.x+(ps.ox||0))/p)*p,y=u.y-d.lift*p+bob,X0=x-Math.floor(d.w/2)*p,Y0=y-d.h*p,mir=!u.flip;
 CX.save();CX.imageSmoothingEnabled=false;if(u.model==='wraith'&&!sil)CX.globalAlpha*=.85;if(mir){CX.translate(x*2,0);CX.scale(-1,1);}
 CX.drawImage(ps.white?S.wh:sil?S.sl:S.n,X0,Y0,d.w*p,d.h*p);CX.restore();
 const gx=i=>mir?2*x-(X0+i*p)-p:X0+i*p,gy=j=>Y0+j*p;
 if(!sil&&!ps.white)for(const L of d.live||[]){
  if(L.k==='flame'){const fl=Math.sin(t*9+L.x)>0?p:0;rect(gx(L.x),gy(L.y-1)-fl,p,p,'#ffb040');rect(gx(L.x),gy(L.y-2)-fl,p,p,'#fff0a0');}
  else if(L.k==='steam'){for(let i=0;i<3;i++){const s=(t*12+i*8+L.x)%24;CX.save();CX.globalAlpha*=.4*(1-s/24);rect(gx(L.x+i-1),gy(L.y)-Math.floor(s)*p,p,p,'#e8d8d0');CX.restore();}}
  else if(L.k==='glow'){CX.save();CX.globalAlpha*=.5+.5*Math.sin(t*6+L.x);rect(gx(L.x),gy(L.y),p,p,L.c);CX.restore();}}
 u.hh=(d.h+d.lift)*p;u.ww=d.w*p/2;}
// head: where numbers and effects aim. Painted monsters use their real height.
head=function(u){return {x:u.x,y:u.y-(u.hh?u.hh-20:(u.hound?80:150))};};
// ---- the cast layer: sorted, crash-proof, every unit outlined in ink ----
const OLc=Object.assign(document.createElement('canvas'),{width:W,height:H}),OLX=OLc.getContext('2d');
function outlineBlit(src,dst,o){OLX.globalCompositeOperation='source-over';OLX.clearRect(0,0,OLc.width,OLc.height);OLX.drawImage(src,0,0);OLX.globalCompositeOperation='source-in';OLX.fillStyle=OUT;OLX.fillRect(0,0,OLc.width,OLc.height);OLX.globalCompositeOperation='source-over';
 for(const [a,b] of [[o,0],[-o,0],[0,o],[0,-o]])dst.drawImage(OLc,a,b);dst.drawImage(src,0,0);}
drawCast=function(){const sil=art==='noir';
 for(const k in U){const u=U[k];if(u.gone>=1)continue;X.fillStyle='rgba(0,0,0,.45)';X.beginPath();X.ellipse(u.x,u.y,u.ww?u.ww*.75:u.hound?70:42,8,0,0,7);X.fill();}
 CLX.setTransform(1,0,0,1,0,0);CLX.globalAlpha=1;CLX.globalCompositeOperation='source-over';CLX.clearRect(0,0,W,H);CX=CLX;
 for(const k of Object.keys(U).sort((a,b)=>U[a].y-U[b].y)){const u=U[k];if(u.gone>=1)continue;CLX.save();CLX.globalAlpha=u.down?.35:1-(u.gone||0);
  try{u.model?drawModel(u,sil):u.hound?hound(u,sil):person(u,sil);}catch(e){artErr(e);}CLX.restore();}
 if(art==='noirc'){CLX.globalCompositeOperation='source-atop';CLX.fillStyle='rgba(40,50,70,.28)';CLX.fillRect(0,0,W,H);CLX.globalCompositeOperation='source-over';}
 CX=X;outlineBlit(CL,X,PX/2);};
// ======================= ART: battle backdrops =======================
function sky(a,b,c){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(.6,b);g.addColorStop(1,c);X.fillStyle=g;X.fillRect(0,0,W,H);}
function sceneDraw(){
 if(MODE!=='battle'||SCENE==='street')return false;
 if(SCENE==='marsh'){sky('#2e3a38','#6a7470','#3a403a');
  for(const [L,c,hh] of [[0,'#4a5650',150],[1,'#2a332e',200]])for(let i=0;i<15;i++){const x=i*84+L*40-((t*3*(L+1))%84),h=hh-(i*37%5)*14;X.fillStyle=c;X.fillRect(x+30,GY-h,10,h);for(let j=0;j<4;j++)X.fillRect(x+12+j*6,GY-h+j*22,46-j*12,22);}
  rect(0,GY,W,H-GY,'#262c22');rect(0,GY,W,5,'#323a2c');
  for(let i=0;i<7;i++){X.fillStyle='#161c18';X.beginPath();X.ellipse(80+i*150,GY+40+(i%3)*30,60,9,0,0,7);X.fill();X.fillStyle='rgba(150,170,160,.12)';X.fillRect(60+i*150,GY+38+(i%3)*30,40,2);}
  for(let i=0;i<40;i++){const x=(i*53)%W,h=14+(i*7)%20;rect(x+Math.sin(t+i)*2,GY+4-h+(i%4)*30,3,h,'#3a4430');}
 }else if(SCENE==='deck'){sky('#1a2030','#4a5668','#2a3040');
  rect(0,GY-120,W,90,'#1c2a38');for(let i=0;i<W+48;i+=48)rect(i+((t*20)%48)-48,GY-110+Math.sin(t*2+i)*4,30,3,'#3a5068');
  rect(0,GY-30,W,30,'#3a2a1e');rect(0,GY-34,W,6,'#5a4030');for(let i=0;i<W;i+=70)rect(i,GY-30,8,30,'#2a1e14');
  rect(520,0,16,GY-30,'#2a1e14');rect(380,70,300,8,'#2a1e14');X.strokeStyle='#1a140e';X.lineWidth=2;X.beginPath();X.moveTo(528,20);X.lineTo(60,GY-34);X.moveTo(528,20);X.lineTo(1000,GY-34);X.stroke();
  rect(0,GY,W,H-GY,'#4a3626');for(let r=0;r<5;r++)rect(0,GY+14+r*24,W,2,'#3a2a1c');for(let i=0;i<W;i+=110)rect(i+(Math.floor(i/110)%2)*40,GY,2,H-GY,'#3a2a1c');
 }else if(SCENE==='reef'){sky('#101a28','#2a4a5a','#1a2a34');
  rect(0,GY-80,W,80,'#18303e');for(let i=0;i<W+40;i+=40)rect(i+((t*14)%40)-40,GY-60+Math.sin(t*1.6+i)*5,22,2,'#3a6070');
  for(const [x,w,h] of [[60,140,120],[300,90,70],[780,170,140],[1000,80,60]]){rect(x,GY-h,w,h,'#22262c');rect(x+10,GY-h-20,w-40,22,'#2a2e34');rect(x,GY-h,w,4,'#3a4048');}
  rect(0,GY,W,H-GY,'#2a2e30');for(let i=0;i<8;i++){X.fillStyle='rgba(60,110,130,.35)';X.beginPath();X.ellipse(70+i*140,GY+30+(i%3)*34,55,8,0,0,7);X.fill();}
  for(let i=0;i<20;i++)rect((i*97)%W,GY+10+(i*31)%100,6,4,i%3?'#c86a5a':'#d8a060');
 }else if(SCENE==='chapel'){sky('#16121a','#221c26','#120e14');
  for(let i=0;i<5;i++){const x=60+i*230;rect(x,60,90,260,'#0e0a10');rect(x+6,66,78,248,'#2a2440');for(let j=0;j<4;j++)rect(x+10+(j%2)*38,80+j*56,32,46,['#5a2a4a','#2a3a6a','#6a5a2a','#2a5a4a'][(i+j)%4]);rect(x+10,66,70,10,'#0e0a10');}
  for(let i=0;i<6;i++)rect(i*200-20,0,40,GY,'#1c1820');
  rect(0,GY,W,H-GY,'#2a2630');for(let r=0;r<4;r++)for(let i=0;i<W;i+=64)rect(i+(r%2)*32,GY+r*30,62,28,(r+i/64)%2?'#26222c':'#2e2a34');
  for(let i=0;i<8;i++){const cx=70+i*130;rect(cx,GY-20,6,20,'#e8dcc0');rect(cx,GY-26+Math.sin(t*8+i),6,6,'#ffb040');X.fillStyle='rgba(255,180,80,.06)';X.beginPath();X.arc(cx+3,GY-24,50,0,7);X.fill();}
 }else if(SCENE==='sewer'){sky('#141614','#262a26','#141614');
  for(let r=0;r<12;r++)for(let i=0;i<W;i+=48)rect(i+(r%2)*24,r*36,46,34,(r*3+i/48)%5?'#2a2e2a':'#323630');
  X.fillStyle='#0a0c0a';X.beginPath();X.ellipse(528,GY,260,200,0,Math.PI,0);X.fill();
  rect(0,GY,W,H-GY,'#2e322c');rect(300,GY+30,456,H-GY-30,'#1a2a22');for(let i=0;i<10;i++)rect(310+((i*45+t*30)%440),GY+40+(i%3)*20,24,2,'#3a5a48');
  for(let i=0;i<6;i++)rect(100+i*170,0,6,40+(i%3)*20,'#1c201c');for(let i=0;i<6;i++)rect(103+i*170,40+(i%3)*20+((t*60+i*30)%80),2,4,'rgba(120,160,140,.6)');
 }else return false;
 if(dim){X.fillStyle=`rgba(5,4,12,${dim})`;X.fillRect(0,0,W,H);}
 return true;
}
// ----- the Axe of Hurricane, drawn as a pixel axe that chops -----
const AXES=[],AXEG=['..SSS.w.','.ESSSSww','EESSSSwb','EESSSSw.','EESSSSwb','.ESSSSww','..SSS.w.','......w.','......w.','......w.','......w.','......w.','......w.','......w.','......d.','......d.'],AXEC={S:'#8a9ab8',E:'#e8f0ff',w:'#5a3a22',b:'#2a2a34',d:'#3a2414'};
function drawAxes(){if(!AXES.length||typeof X==='undefined')return;const now=performance.now(),s=5;
 for(let n=AXES.length-1;n>=0;n--){const A=AXES[n],t=(now-A.t0)/A.dur;if(t<0)continue;if(t>1+A.hold/A.dur){AXES.splice(n,1);continue;}
  const e=Math.min(1,t),ease=e*e*(3-2*e),ang=-1.1+ease*2.8,fade=t>1?1-(t-1)*A.dur/A.hold:1;
  const draw=(a,al)=>{X.globalAlpha=al;const c=Math.cos(a*A.dr),sn=Math.sin(a*A.dr);
   for(let j=0;j<AXEG.length;j++)for(let i=0;i<AXEG[j].length;i++){const ch=AXEG[j][i];if(ch==='.')continue;const dx=(6-i)*A.dr,dy=j-(AXEG.length-1);
    const rx=dx*c-dy*sn,ry=dx*sn+dy*c;X.fillStyle=AXEC[ch];X.fillRect(Math.round((A.x+rx*s)/s)*s,Math.round((A.y+ry*s)/s)*s,s+1,s+1);}};
  X.save();if(e<1&&e>.15){draw(ang-.5,.18*fade);draw(ang-.25,.35*fade);}draw(ang,fade);X.restore();}}
const _drawFX2axe=drawFX2;drawFX2=function(){const r=_drawFX2axe.apply(this,arguments);try{drawAxes();}catch(e){}return r;};
// ======================= DEBUG PANEL =======================
let DBG=false;
function toggleDebug(){DBG=!DBG;drawDebug();}
function drawDebug(){let d=$('dbg');if(!d){d=document.createElement('div');d.id='dbg';document.body.appendChild(d);}
 if(!DBG||!G){d.style.display='none';return;}d.style.display='block';
 const btn=(t,f)=>`<button onclick="${f};dbgDone()">${t}</button>`;
 d.innerHTML=`<b style="color:#c9a24a">Debug</b> <span class="small">(\` to toggle)</span>
 <div class="dg">${btn('+£10','G.money+=200')}${btn('+£100','G.money+=2000')}${btn('All mats ×5',"for(const k in MATS)addMat(k,5)")}${btn('All items',"G.items.push(...Object.keys(ITEMS).filter(i=>i!=='wool'))")}
 ${btn('Max stats',"for(const m of G.party)if(!m.merc){const c=capsOf(m);for(const k in STATS)m.st[k]=c[k]}")}${btn('Digest 100%',"for(const m of G.party)if(m.path)m.dig=100")}
 ${btn('Know all formulas',"for(const f in RECIPE)G.formulas[f]=1")}${btn('Meet everyone',"for(const c in CONTACTS)G.met[c]=1")}${btn('Unlock venues',"for(const v in VENUES)G.unlocked[v]=1")}
 ${btn('Clear cooldowns','G.cd={}')}${btn('+10 wins everywhere',"G.wins+=10;for(const r in REGIONS)G.wr[r]=(G.wr[r]||0)+10;for(const r in REGIONS)for(const l of REGIONS[r].locs)G.locw[l.id]=(G.locw[l.id]||0)+5")}
 ${btn('Win battle',"if(B&&!B.over){for(const e of Object.values(B.E)){e.hp=0;e.gone=1;U[Object.keys(B.E).find(k=>B.E[k]===e)].dying=1}checkEnd()}")}${btn('Full heal party',"if(B)for(const p of Object.values(B.P)){p.hp=p.max;p.mind=p.mmax;p.sp=p.msp}")}
 ${btn('Reset save',"if(confirm('Delete save?')){localStorage.removeItem(SAVE);location.reload()}")}</div>
 <div class="small" style="margin-top:6px">Become</div><select id="dbgp">${PK.map(p=>`<option value="${p}">${PATHS[p].n}</option>`).join('')}</select> <select id="dbgs">${[9,8,7,6,5].map(n=>`<option>${n}</option>`).join('')}</select> ${btn('Apply',"dbgSeq(me(),$('dbgp').value,+$('dbgs').value)")}
 <div class="dg" style="margin-top:6px">${[7,6,5].map(n=>btn('Party to Seq '+n,"for(const m of G.party)if(!m.merc)dbgSeq(m,m.path||'fool',"+n+")")).join('')}${btn('Brew potion for me',"{const m=me(),f=m.path+(m.seq-1);if(RECIPE[f]){G.pots=G.pots||[];G.pots.push({f,t:Date.now()});G.formulas[f]=1}else toast('No next potion')}")}${btn('Open all areas',"for(const r in REGIONS)for(const l of REGIONS[r].locs)G.flags[l.id]=1;G.flags.map=1")}
 ${btn('Max trust everyone',"for(const c in CONTACTS){G.met[c]=1;G.tp[c]=15}")}${btn('Finish active quests',"dbgQuests()")}${btn('Finish acting goals',"for(const m of G.party)if(!m.merc){const r=actRec(m);actsOf(m).forEach((a,i)=>{if(!r.done[i]){r.c[i]=a.n;r.done[i]=1;digest(m,20)}})}")}
 ${btn('All mystical items',"G.items.push(...Object.keys(ITEMS).filter(i=>ITEMS[i].myst||i==='axe'||i==='knell'))")}${btn('Unlock all bestiary entries',"for(const k in MOBS)G.seen[k]=1")}${btn('Learn whole Index',"for(const k in MOBS)G.kills[k]=(G.kills[k]||0)+1;for(const k in MATS)G.km[k]=1;for(const k in ITEMS)G.ki[k]=1;for(const p of PK)G.kp[p]=1")}
 ${btn('Swap body (man/woman)',"me().look.fem=me().look.fem?0:1;me().look.hs=me().look.fem?'long':'short'")}${btn('Enemies at 1 HP',"if(B)for(const e of Object.values(B.E))if(e.hp>0)e.hp=1")}${btn('Full SP and Mind',"if(B)for(const p of Object.values(B.P)){p.sp=p.msp;p.mind=p.mmax}")}</div>
 <div class="small" style="margin-top:6px">Next fight weather</div><select onchange="NEXTWX=this.value||null"><option value="">random</option>${Object.keys(WEATHER).map(w=>`<option ${NEXTWX===w?'selected':''}>${w}</option>`).join('')}</select>
 <div class="small" style="margin-top:6px">Go to</div>${Object.keys(REGIONS).map(r=>btn(REGIONS[r].n,`G.region='${r}'`)).join('')}
 <div class="small" style="margin-top:6px">Fight</div>${Object.values(REGIONS).flatMap(r=>r.locs.map(l=>`<button onclick="G.region='${Object.keys(REGIONS).find(k=>REGIONS[k]===r)}';startFight('${l.id}')">${l.n}</button>`)).join('')}`;}
function dbgDone(){save();if(MODE==='page')page();else{render();drawDebug();}}
// ----- canvas overlay -----
const baseStep=step;
step=function(){
 X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';CX=X;
 try{baseStep();}catch(e){artErr(e);for(let i=0;i<8;i++)X.restore();X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';CX=X;}
 try{
 for(const k in U){const u=U[k];if(u.dying&&(u.gone||0)<1)u.gone=Math.min(1,(u.gone||0)+.03);}
 X.save();X.textAlign='center';
 if(weather==='crimson'){X.fillStyle='rgba(140,0,20,.16)';X.fillRect(0,0,W,H);X.fillStyle='#d0303c';X.beginPath();X.arc(900,80,22,0,7);X.fill();}
 if(weather==='storm'){X.fillStyle='rgba(20,40,60,.22)';X.fillRect(0,0,W,H);if(Math.random()<.006){flash=.5;flashCol='200,220,255';}
  X.strokeStyle='rgba(200,215,235,.25)';X.lineWidth=1;X.beginPath();for(const r of rain){r.y+=r.v*1.2;r.x-=4;if(r.y>H){r.y=-10;r.x=Math.random()*W+200;}X.moveTo(r.x,r.y);X.lineTo(r.x-8,r.y-12);}X.stroke();}
 drawFX2();
 if(B&&MODE==='battle'){
  const selK=B.sel?B.sel.list[B.sel.i]:null;
  for(const k in U){const u=U[k],st=ST(k);if(!st||st.gone||st.hp<=0)continue;const y=u.model?u.y-(u.hh||150)-16:head(u).y-(u.hound?36:60),x=u.x;
   X.fillStyle='#000';X.fillRect(x-36,y-1,72,9);X.fillStyle='#c8483c';X.fillRect(x-35,y,70*st.hp/st.max,4);X.fillStyle='#9a6ad8';X.fillRect(x-35,y+4,70*st.mind/st.mmax,3);
   const fx=Object.keys(st.fx).filter(s=>STATUS[s]&&st.fx[s]);X.font='bold 13px monospace';
   fx.forEach((s,i)=>{const ix=x-36+i*17;X.fillStyle='#0b0a0f';X.fillRect(ix,y-17,15,15);X.strokeStyle=STATUS[s].c;X.lineWidth=1;X.strokeRect(ix+.5,y-16.5,14,14);X.fillStyle=STATUS[s].c;X.fillText(STATUS[s].g,ix+7.5,y-5);});
   if(isFoe(k)&&st.fx.revealed){X.fillStyle='#c9a24a';X.fillText(MOVES[st.q[0]].g+' '+MOVES[st.q[0]].n,x,y-(fx.length?22:6));}
   const mark=selK===k||(!selK&&isFoe(k)&&B.target===k&&B.actor);
   if(mark){const b=Math.sin(t*6)*3,my=y-(fx.length?26:10)-(isFoe(k)&&st.fx.revealed?16:0);X.fillStyle=selK===k?(isFoe(k)?'#ff6a50':'#8ff0a0'):'#c9a24a';X.beginPath();X.moveTo(x-10,my-14+b);X.lineTo(x+10,my-14+b);X.lineTo(x,my+b);X.fill();}}
  if(B.actor&&U[B.actor]){const u=U[B.actor],y=u.y+12+Math.sin(t*5)*2;X.fillStyle='#c9a24a';X.fillRect(u.x-34,y,68,4);}
  for(const n of B.nums){n.life--;n.y-=n.life>50?1.4:.3;X.globalAlpha=Math.min(1,n.life/20);
   X.font=`bold ${n.big?30:18}px monospace`;X.fillStyle='#000';X.fillText(n.txt,n.x+2,n.y+2);X.fillStyle=n.col;X.fillText(n.txt,n.x,n.y);
   if(n.sub){X.font='12px monospace';X.fillStyle='#000';X.fillText(n.sub,n.x+1,n.y+17);X.fillStyle='#9a96a4';X.fillText(n.sub,n.x,n.y+16);}}
  X.globalAlpha=1;B.nums=B.nums.filter(n=>n.life>0);
 }
 if(BAN){const b=BAN;b.f++;X.globalAlpha=b.f<20?b.f/20:b.f>130?Math.max(0,(160-b.f)/30):1;const g=X.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=g;X.fillRect(0,150,W,56);
  X.fillStyle=b.col;X.font='26px Georgia';X.fillText(b.t,W/2,186);if(b.f>160)BAN=null;}
}catch(e){artErr(e);}finally{X.restore();}
};
var BAN=null;function banner(t,col){BAN={t,f:0,col:col||'#c9a24a'};}
// ======================= v9: rarities, real mystical items, skill fixes, areas, quests =======================
const RAR=[{n:'Common',c:'#9a96a4'},{n:'Uncommon',c:'#6ac06a'},{n:'Rare',c:'#5a8ae8'},{n:'Epic',c:'#b060e0'},{n:'Legendary',c:'#e0b040'}];
// ---- new 16x16 icons (same capsule painter as the rest) ----
Object.assign(ICONS,{
 whistle:p=>({c:[Cp([3,9],[11,9],2.2,2.2,p.a,{lit:.1}),Cp([12,8],[13.5,7],1.6,1.4,p.a,{z:1})],lines:[[3,7,11,7,p.c]],dots:[[5,9,OUT],[9,10,p.b],[14,5,p.c],[15,4,p.c]]}),
 paperman:p=>({c:[Cp([8,3.5],[8,3.5],2,2,p.a),Cp([8,6],[8,11],2.4,2,p.a,{z:1}),Cp([5,7],[3,10],.9,.9,p.a),Cp([11,7],[13,10],.9,.9,p.a),Cp([7,11],[6,14.5],.9,.9,p.a),Cp([9,11],[10,14.5],.9,.9,p.a)],dots:[[7,3,p.b],[9,3,p.b]]}),
 key:p=>({c:[Cp([5,5],[5,5],3,3,p.a,{lit:.1}),Cp([7,7],[13,13],.9,.9,p.a,{z:1})],lines:[[11,11,13,9,p.a],[12.5,12.5,14.5,10.5,p.a]],dots:[[5,5,OUT],[4,4,p.c]]}),
 sun:p=>({c:[Cp([8,8],[8,8],3.4,3.4,p.a,{lit:.15})],lines:[[8,1,8,3,p.c],[8,13,8,15,p.c],[1,8,3,8,p.c],[13,8,15,8,p.c],[3,3,4.5,4.5,p.c],[11.5,11.5,13,13,p.c],[13,3,11.5,4.5,p.c],[3,13,4.5,11.5,p.c]],dots:[[7,7,'#ffffff']]}),
 glove:p=>({c:[Cp([8,10],[8,13],3.4,3.2,p.a),Cp([5.5,8],[5,3],.95,.9,p.a,{z:1}),Cp([7.5,7.5],[7.5,2],.95,.9,p.a,{z:1}),Cp([9.5,7.5],[10,2.5],.95,.9,p.a,{z:1}),Cp([11.3,8.5],[12,4.5],.9,.85,p.a,{z:1}),Cp([4.5,11],[2.5,8.5],.9,.9,p.a,{z:1})],lines:[[5,14,11,14,p.b]]}),
 axe:p=>({c:[Cp([3,14],[11,3],.9,.9,p.d),Cp([10,2],[14,6],1.6,3.2,p.a,{z:1,lit:.1})],lines:[[11,3,13,7,p.c],[12,2,14,4,'#c8e0ff']],dots:[[12,5,'#ffe060'],[13,4,'#ffe060']]}),
 bugle:p=>({c:[Cp([2,10],[10,8],.8,1.2,p.a,{lit:.1}),Cp([11,7.5],[13.5,6.5],1.6,3,p.a,{z:1})],lines:[[4,12,9,11,p.b]],dots:[[13,6,OUT],[3,10,p.c]]}),
 hair:p=>({lines:[[3,2,6,8,p.a],[6,8,4,14,p.a],[6,2,9,8,p.b],[9,8,7,14,p.b],[9,2,12,8,p.a],[12,8,10,14,p.a],[12,2,14,7,p.b]],dots:[[8,4,p.c]]}),
 finger:p=>({c:[Cp([4,12],[11,5],1.4,1.1,p.a,{lit:.1}),Cp([11,5],[13,3],1.1,.9,p.a,{z:1})],lines:[[6,10,7,9,p.b],[8.5,7.5,9.5,6.5,p.b]],dots:[[13,2,p.c]]}),
 bottle:p=>({c:[Cp([8,10],[8,12],3.6,3.6,p.a,{lit:.1}),Cp([8,4],[8,7],1.2,1.4,p.a,{z:1}),Cp([8,2],[8,2.5],1.3,1.3,'#6a4428',{z:2})],dots:[[6,9,p.c],[6,10,p.c]]}),
 bracelet:p=>{const c=[];for(let i=0;i<12;i++){const a=i/12*6.283,b=(i+1)/12*6.283;c.push(Cp([8+Math.cos(a)*5,8+Math.sin(a)*4],[8+Math.cos(b)*5,8+Math.sin(b)*4],.9,.9,p.a));}return {c,dots:[[3,8,p.c],[13,8,p.c],[8,4,p.b],[8,12,p.b]]};},
 cufflink:p=>({c:[Cp([8,8],[8,8],4.6,4.6,p.a,{lit:.1}),Cp([8,8],[8,8],2.4,2.4,p.b,{z:1})],dots:[[7,7,p.c],[10,9,OUT],[6,10,OUT]]}),
 brooch:p=>({c:[Cp([8,8],[8,8],4.4,4.4,p.d,{lit:.1}),Cp([8,8],[8,8],2.6,2.6,p.a,{z:1})],lines:[[8,1,8,2.5,p.c],[8,13.5,8,15,p.c],[1,8,2.5,8,p.c],[13.5,8,15,8,p.c]],dots:[[7,7,'#ffffff']]})
});
// ---- rarities: mundane gear is Common or Uncommon ----
for(const k of ['silverdagger','heavyrev'])ITEMS[k].r=1;
// ---- out with the made-up artifacts ----
for(const k of ['mirror','bonecharm','noose','bell','doll','glasseye','shackle','matchbox'])delete ITEMS[k];
SLOTN.art='Mystical Item';
// ---- real mystical items (LotM wiki). r: 1 uncommon 2 rare 3 epic ----
const MYST={
 whistle:{n:"Azik's Copper Whistle",ic:['whistle',{a:'#b87840',b:'#7a4a20',c:'#e8b070'}],move:'messenger',r:2,path:'Death',draw:'Attracts undead: 30% chance an extra Restless Corpse joins a fight.',extraFoe:['corpse',.3],lore:'Blown, it makes no sound. Something hears it anyway.',glow:'#b0c8b0'},
 moonfig:{n:'Moon Paper Figurine',ic:['paperman',{a:'#e8e2d4',b:'#c03040'}],passive:'lastbreath',spd:-1,r:2,path:'Moon',draw:'A slight chill: −1 Speed.',lore:'Once per fight, a killing blow tears the paper instead of you.',glow:'#e0e0ff'},
 fortune:{n:'Fortune Accessory',ic:['coin',{a:'#e0c040',b:'#906a10',c:'#fff4b0'}],accB:6,passive:'lucky',r:1,path:'Wheel of Fortune',lore:'+6% hit and better drops. Luck, worn on a string.',glow:'#ffe080'},
 bracelet:{n:'Traveler Bracelet',ic:['bracelet',{a:'#8ab0d8',b:'#4a6a90',c:'#e0f0ff'}],move:'travel',r:2,path:'Door',draw:'Under a crimson moon its murmurs cost you 10 max Mind.',lore:'It knows a way out of anywhere.',glow:'#b0e0ff'},
 wine:{n:'Bottomless Wine',ic:['bottle',{a:'#7a1a2a',c:'#e05060'}],move:'wine',r:1,draw:'Drinking more than once in a fight: −40% Speed for the rest of it.',lore:'The bottle is never empty. The drinker sometimes is.',glow:'#c04050'},
 crystaleye:{n:'Eye of Crystal',grade:3,ic:['eye',{a:'#80d0f0',c:'#e8f8ff'}],passive:'revealall',r:2,draw:'Draws spirits: 25% chance an extra Restless Spirit joins a fight.',extraFoe:['restless',.25],lore:'Every foe starts the fight Revealed. Spirits see you back.',glow:'#a0e0ff'},
 cufflink:{n:'Murloc Cufflink',grade:3,ic:['cufflink',{a:'#3a8a6a',b:'#1a4a3a',c:'#a0f0c0'}],passive:'sea',r:2,path:'Tyrant',draw:'Tired away from the sea: −1 Speed outside the Berserk Sea.',lore:'At sea: +3 Speed and +15% damage. You breathe a little easier underwater.',glow:'#60e0b0'},
 essence:{n:'Green Essence',grade:3,ic:['plant',{a:'#4a9a3a',b:'#2a5a20',c:'#a0f080'}],passive:'regen',r:2,path:'Mother',draw:'Attracts mosquitoes: 1 damage at the end of every round.',lore:'Heals 3 HP at the end of every round.',glow:'#90e070'},
 finger:{n:'Broken Finger',grade:3,ic:['finger',{a:'#d8c0a0',b:'#8a6a4a',c:'#ffe0c0'}],passive:'thief',accB:4,r:2,path:'Error',draw:'Kleptomania: shopkeepers sometimes catch you and fine you.',lore:'+4% hit. Pilfer and victory money +50%.',glow:'#e0c090'},
 nemesis:{n:'Alcohol Nemesis',grade:3,ic:['vial',{a:'#c0a060',c:'#fff0c0'}],passive:'lucid',mind:12,hp:-8,r:2,path:'Chained',draw:'It wears on liver and brain: −8 max HP.',lore:'+12 Mind. Clear-headed: you never panic.',glow:'#e0d090'},
 masterkey:{n:'Master Key',grade:3,ic:['key',{a:'#c8b070',c:'#fff0c0'}],move:'keyphase',mind:-6,r:2,path:'Door',draw:'You get lost more often: −6 max Mind.',lore:'Any lock without mystical protection. Any wall, briefly.',glow:'#e0d0a0'},
 emblem:{n:'Mutated Sun Sacred Emblem',grade:3,ic:['sun',{a:'#f0c040',c:'#fff4b0'}],move:'purify',r:2,path:'Sun',draw:'Each use costs 4 Mind. Overuse makes a fanatic of you.',lore:'Purifies everything nearby. Undead burn.',glow:'#ffd860'},
 puppet:{n:'Misfortune Cloth Puppet',grade:3,ic:['doll',{c:'#8a7a6a'}],move:'misfortune',r:2,draw:'Bad luck spreads to you too: you are Unlucky for 1 round.',lore:'Nothing goes right near it. For anyone.',glow:'#8a7a9a'},
 hair:{n:'Peaceful Hair Strands',grade:3,ic:['hair',{a:'#c8b8a0',b:'#8a7a6a',c:'#ffffff'}],move:'pacify',r:2,path:'Darkness',draw:'It affects you too: 30% chance you lose your next turn.',lore:'Whoever it touches stops wanting to fight.',glow:'#d8d0c0'},
 bugle:{n:'Sleep Bugle',grade:3,ic:['bugle',{a:'#c8a040',b:'#8a6a20',c:'#fff0a0'}],move:'bugle',r:2,path:'Darkness',lore:'A soft melody that brings calm, then sleep.',glow:'#b0b0ff'},
 tinder:{n:'Tinder',grade:2,ic:['glove',{a:'#6a3a2a',b:'#3a1a10'}],move:'steal',r:3,path:'Error',draw:'It takes one of your powers first: one ability slot is locked.',lore:'Steal what a foe is using, and use it yourself.',glow:'#ff8040'},
 brooch:{n:'Sun Brooch',grade:2,ic:['brooch',{a:'#ffd040',c:'#fff8d0',d:'#c08020'}],move:'holylight',passive:'heat',r:3,path:'Sun',draw:'Unbearable heat in your mind: −2 Mind every round.',lore:'Holy Light Summoning. Undead near you burn every round.',glow:'#ffe070'},
 hunger:{n:'Creeping Hunger',grade:2,ic:['glove',{a:'#c8a890',b:'#8a6a5a'}],move:'graze',r:3,path:'Hanged Man',draw:'It must eat: each use costs 6 HP unless a foe has already died this fight.',lore:'Graze a soul: drain a foe and heal from it.',glow:'#e0a0a0'}
};
for(const [k,v] of Object.entries(MYST))ITEMS[k]={slot:'art',myst:1,price:0,...v};
// Beyonder weapons and named mystical weapons
ITEMS.axe={slot:'weapon',myst:1,n:'Axe of Hurricane',ic:['axe',{a:'#2a2a34',c:'#8a9ab8',d:'#5a3a22'}],dmg:9,acc:85,fx:'axe',kind:'blade',tag:'Medium Physical',spd:2,r:2,path:'Tyrant',
 note:'+2 Speed · 15% numb · 5% lightning (50% in a storm)',lore:'Iron-black, runed with lightning and wind.',price:0};
ITEMS.knell={slot:'weapon',myst:1,grade:2,n:'Death Knell',ic:['heavyrev',{a:'#1a1a22',c:'#6a2a2a',d:'#2a1810'}],dmg:6,acc:85,fx:'knell',kind:'gun',shots:3,tag:'Medium Physical ×3 · spread',r:3,path:'Red Priest',
 note:'Finds the weak point: hits Expose',mind:-6,spd:-2,draw:'A random phobia (−2 Speed) and constant thirst (−6 max Mind).',lore:'Its shot spreads like a shotgun and always looks for a weak point.',price:0};
const rarOf=id=>ITEMS[id]?ITEMS[id].r||0:0;
// ---- new moves ----
Object.assign(SKILLS,{
 messenger:{n:"Azik's Messenger",sp:3,tg:'foe',tag:'Medium Physical',d:'Blow the silent whistle: a messenger comes and strikes',hit:{el:'phys',base:11,acc:100},vfx:'messenger',art:1},
 travel:{n:'Travel',sp:0,tg:'self',tag:'Escape',d:'Step through the spirit world and leave the fight. No loot, no penalty',custom:'travel',vfx:'travel',art:1},
 wine:{n:'Drink Deep',sp:0,tg:'self',tag:'Restore',d:'+8 Spirit, +10 Mind. A second drink: −40% Speed',custom:'wine',vfx:'wine',art:1},
 keyphase:{n:'Through the Wall',sp:2,tg:'self',tag:'Evade',d:'Pass into the wall: dodge the next attack',st:{k:'sense',v:1},vfx:'keyphase',art:1},
 purify:{n:'Purify',sp:4,tg:'foes',tag:'Medium Spirit · All',d:'Costs 4 Mind. Double damage to undead',hit:{el:'spirit',base:9,acc:100},selfMind:4,custom:'holy',vfx:'purify',art:1},
 misfortune:{n:'Misfortune',sp:3,tg:'foes',tag:'Unlucky · All',d:'Foes −25% hit for 2 rounds. You are Unlucky for 1',st:{k:'unlucky',v:2},custom:'misfortune',vfx:'misfortune',art:1},
 pacify:{n:'Pacify',sp:3,tg:'foe',tag:'Daze',d:'70% it loses its next turn. 30% you do too',st:{k:'panic',v:1,ch:.7,lab:'Pacified'},custom:'pacify',vfx:'pacify',art:1},
 bugle:{n:'Sleep Melody',sp:4,tg:'foes',tag:'Sleep · All',d:'40% for each foe to fall asleep',st:{k:'panic',v:1,ch:.4,lab:'Asleep'},vfx:'bugle',art:1},
 steal:{n:'Steal Power',sp:3,tg:'foe',tag:'Steal',d:'Take every buff it has; you gain Rage for 2 rounds',custom:'steal',vfx:'steal',art:1},
 holylight:{n:'Holy Light Summoning',sp:5,tg:'foe',tag:'Heavy Spirit',d:'A beam of holy light from the sky. Double damage to undead',hit:{el:'spirit',base:14,acc:100},custom:'holy',vfx:'holylight',art:1},
 graze:{n:'Graze',sp:3,tg:'foe',tag:'Medium Mind · Drain',d:'Pull at its soul and heal from it. Costs 6 HP unless a foe has died',hit:{el:'mind',base:12,acc:100},custom:'graze',vfx:'graze',art:1},
 observe:{n:'Observe',sp:3,tg:'foe',tag:'Reveal · Debuff',d:'Read its body language: next moves shown, weak point exposed',st:{k:'revealed',v:2},also:{k:'exposed',v:1},vfx:'observe'},
 darkvision:{n:'Spirit Vision',sp:3,tg:'foe',tag:'Reveal',d:'High spirituality sees its spirit: revealed 3 rounds',st:{k:'revealed',v:3},vfx:'cross'},
 slip:{n:'Slip Through',sp:3,tg:'self',tag:'Evade',d:'Door Opening on yourself: dodge the next attack and Guard',st:{k:'sense',v:1},also:{k:'guard',v:1},vfx:'slip'}
});
STATUS.unlucky={g:'✕',c:'#8a7a9a',n:'Unlucky',d:'−25% hit.',u:'rounds'};
SKILLS.cards.n='Paper Daggers';SKILLS.cards.d='Slips of paper, thrown sharp as steel';
SKILLS.spark.n='Electric Shock';
PATHS.fool.d[1]='Body control, acrobatics, Danger Intuition, Paper Daggers.';
PATHS.vis.sk[0]=['observe','reassure'];PATHS.vis.d[0]='Sharper observation, inference and vision. Reads body language.';
PATHS.dark.sk[0]=['nightwatch','darkvision'];PATHS.dark.d[0]='High spirituality and Spirit Vision. Barely needs sleep, sees in the dark.';
PATHS.door.sk[0]=['opendoor','slip'];PATHS.door.d[0]='Door Opening: passes through doors and walls.';
PATHS.door.d[1]='Spells: Flash, Electric Shock, Fog, Wind, Freezing, Ignition.';
// ---- new foes ----
Object.assign(MOBS,{
 thug:{n:'Dock Thug',seq:10,hp:26,mind:18,atk:6,spd:8,moves:['strike','strike','pounce'],gold:5,look:{coat:'#3a3a2a',trim:'#8a7a5a',pants:'#1a1814',hat:'cap',hair:'#2a1a10',skin:'#c8a080',eye:'#000',acc:'#8a7a5a'}},
 smuggler:{n:'Smuggler',seq:10,hp:28,mind:22,atk:7,spd:10,moves:['strike','pounce'],drop:[['sapphire',.15]],gold:8,look:{coat:'#2a2a3a',trim:'#a0a0b0',pants:'#141418',hat:'wide',hair:'#1a1a1a',skin:'#b08868',eye:'#000',acc:'#a0a0b0',long:1}},
 corpse:{n:'Restless Corpse',seq:10,undead:1,hp:28,mind:30,atk:6,spd:6,moves:['strike','strike','curse'],drop:[['soil',.3]],gold:2,look:P_('#3a3a30','#5a5a48',{skin:'#8a9a80',hat:'none',hair:'#2a2a20',robe:0,long:0})},
 restless:{n:'Restless Spirit',seq:9,undead:1,hp:20,mind:34,atk:6,spd:11,moves:['wail','curse'],dodge:20,drop:[['soil',.5]],gold:3,look:{model:'wraith',col:'#9aa8a0',eyec:'#c0ffd0'}},
 warden:{n:'Grave Warden',seq:8,undead:1,hp:120,mind:60,atk:10,spd:8,moves:['strike','curse','wail','smash'],boss:1,drop:[['soil',1],['c_dark8',.4]],art:[['hair',.3],['bugle',.3]],gold:36,look:P_('#16161e','#5a6a7a',{hat:'wide',skin:'#9aa0a0',hair:'#1a1a1a'})}
});
for(const k of ['wraith','spiriteater'])MOBS[k].undead=1;
MOBS.lostb.art=[['cufflink',.35],['axe',.15]];
MOBS.candle.art=[['emblem',.3]];
MOBS.rogue.art=[['finger',.1],['puppet',.1],['moonfig',.08]];
// ---- markets stock the real items ----
VENUES.market_tingen.pool={coin:14,pendant:20,rose:60,mbflower:60,sachet:14,watch:32,fortune:60,puppet:90,crystaleye:110,wine:55};
VENUES.market_backlund.pool={silverdagger:34,heavyrev:60,watch:30,marsh:60,lily:65,rose:55,nemesis:95,masterkey:120,moonfig:140,bracelet:150,finger:90,knell:320,tinder:300,c_red9:120,c_vis9:120};
VENUES.market_sea.pool={manhal:50,lavos:35,heavyrev:55,vest:45,pitcher:65,conch:45,bladder:45,cufflink:90,essence:85,c_tyrant9:120};
VENUES.gather_backlund.pool={...VENUES.gather_backlund.pool,axe:560,brooch:420,hunger:480,whistle:200};
delete VENUES.gather_backlund.pool.glasseye;
// ---- areas: danger level and how each one opens ----
// dz = the Sequence of its usual foes (10 = mundane). open(): a quest or lead opens it. rev: reaching this Sequence reveals it anyway.
const TL=REGIONS.tingen.locs;
TL.splice(0,TL.length,
 {id:'east',n:'Iron Cross Street',d:'Petty cultists and stray dogs.',pool:['cultist','hound'],cnt:[1,2],scene:'street',wmob:{crimson:'moonmad'},dz:10},
 {id:'marsh',n:'Tingen Outskirts',d:'Woods and marsh. Bramble Beasts and insect swarms.',pool:['bramble','hound','mosq','larva'],cnt:[1,2],scene:'marsh',wmob:{rain:'marshm',fog:'owl'},dz:10},
 {id:'river',n:'Riverside Docks',d:'Thugs and smugglers along the Tussock.',pool:['thug','smuggler','hound'],cnt:[1,2],scene:'street',dz:10,open:()=>G.flags.river,rumor:'Mags says the riverside is no place for strangers. (A job from Mags, or Sequence 9)',rev:9},
 {id:'woods',n:'Misty Woods',d:'Quiet woods past the outskirts. Often foggy; strange animals in fog.',pool:['bramble','hound'],cnt:[1,2],scene:'marsh',wmob:{fog:'rabbit'},foggy:1,dz:9,open:()=>G.flags.woods,rumor:'Hunters talk about woods where the fog never lifts. (Rook\'s lead, or Sequence 9)',rev:9},
 {id:'cemetery',n:'Raphael Cemetery',d:'Graves that do not stay closed after dark.',pool:['corpse','corpse','restless'],cnt:[1,3],scene:'chapel',wmob:{fog:'wraith'},dz:9,open:()=>G.flags.cemetery,rumor:'Locals avoid the cemetery after dark. (Madame Hester knows why, or Sequence 8)',rev:8},
 {id:'crypt',n:'The Warden\'s Crypt',d:'Under the cemetery chapel. Boss.',boss:['corpse','warden','restless'],scene:'chapel',dz:8,open:()=>G.flags.crypt,rumor:'Something keeps the dead restless. (The end of Hester\'s trail)'}
);
for(const l of REGIONS.backlund.locs)Object.assign(l,{east2:{dz:9,rev:9},sewer:{dz:9,rev:9},chapel:{dz:8,rev:8,rumor:'People say a sailor went mad in the Old Chapel. (Sequence 8, or a lead in Backlund)',open:()=>G.flags.chapel}}[l.id]);
for(const l of REGIONS.sea.locs)Object.assign(l,{waters:{dz:9},reef:{dz:9,rev:9,rumor:'Captain Vane warns the reef eats crews. (Vane\'s trust, or Sequence 9)',open:()=>G.flags.reef}}[l.id]);
// ---- people: trust, where to find them, likes, bios, services, quests ----
REGIONS.tingen.contacts=['mags','hester','smyrin','rook','aldous'];
CONTACTS.aldous={n:'Professor Aldous',role:'Historian, Tingen University',meet:'He is buried in old texts at the university library, and glad of a pair of hands.',req:()=>G.wins>=2,hint:'A history professor pays for help with "unusual" research. (Win 2 fights.)',offers:[]};
const PEOPLE={
 mags:{at:'bar',look:{coat:'#5a3a2a',trim:'#c8a070',hat:'cap',hair:'#7a2a1a',skin:'#c99a78',long:0,fem:1},likes:['fang','sapphire'],
  bio:['Runs the dock labourers. Loud, fair, and remembers every debt.','Lost a brother to "something in the river" years ago. She keeps a list of who hires fighters.','She suspects the smugglers are moving more than goods: sealed things, from Backlund.'],
  svc:[{t:1,kind:'hire'}]},
 hester:{at:'bar',look:{coat:'#4a2a4a',trim:'#d0a0d0',hat:'bonnet',hair:'#c8c0c8',skin:'#e2c4a6',long:1,fem:1},likes:['star','mbflower','ash'],
  bio:['A fortune teller who reads in a corner of the tea room.','Her readings are a little too accurate. She has drunk a potion, long ago.','She watches the cemetery. Something there has been waking the dead for months.'],
  svc:[{t:1,kind:'fortune'},{t:2,kind:'formula',f:'fool9',price:20},{t:2,kind:'formula',f:'dark9',price:24},{t:3,kind:'train',stat:'spi'},{t:4,kind:'unlock',id:'gather_tingen',req:'beyonder',reqd:'Once you are a Beyonder she invites you to a gathering.'}]},
 smyrin:{at:'shop',look:{coat:'#3a3a2a',trim:'#a09060',hat:'none',hair:'#d0d0d0',skin:'#e2c4a6',long:1},likes:['sapphire','illusion','goathorn'],
  bio:['An antique dealer with a good eye and a bad back.','Half his stock was never meant to be sold. The other half was never meant to exist.','He trades with Backlund dealers who sell sealed things.'],
  svc:[{t:2,kind:'unlock',id:'market_tingen'},{t:3,kind:'formula',f:'error9',price:24}]},
 rook:{at:'bar',look:{coat:'#3a4a2a',trim:'#9a8a5a',hat:'wide',hair:'#3a2418',skin:'#a87850',long:1},likes:['fang','chestnut','owleye'],
  bio:['A bounty hunter who drinks alone and tips well.','He tracks by smell. He says that is normal. It is not.','He hunts Beyonders who lost control, for whoever pays.'],
  svc:[{t:1,kind:'formula',f:'red9',price:22}]},
 aldous:{at:'train',look:{coat:'#2a2a3a',trim:'#c8c0b0',hat:'bowler',hair:'#8a8a8a',skin:'#f0d0b0',long:1},likes:['ash','illusion','star'],
  bio:['A historian of the Fourth Epoch, kind and absent-minded.','His research keeps arriving at the same forbidden names.','He knows where formulas are written down, if you know how to ask.'],
  svc:[{t:1,kind:'study'},{t:3,kind:'formula',f:'door9',price:28}]},
 glass:{at:'bar',look:{coat:'#1a1a22',trim:'#c9a24a',hat:'top',hair:'#1a1a1a',skin:'#e2c4a6',long:1},likes:['star','salamander'],bio:['A masked gentleman. Nobody has seen his face.','He collects Beyonders the way others collect stamps.','He answers to someone even he is afraid of.'],
  svc:[{t:0,kind:'formula',f:'vis9',price:30},{t:1,kind:'formula',f:'door9',price:30},{t:1,kind:'unlock',id:'gather_backlund'},{t:2,kind:'unlock',id:'market_backlund',req:'dig50',reqd:'Digest your potion to 50% first.'}]},
 vane:{at:'bar',look:{coat:'#3a2a1a',trim:'#d0a040',hat:'wide',hair:'#1a1a1a',skin:'#a87850',long:1,fem:1},likes:['lavos','manhal','sapphire'],bio:['A smuggler captain with a fast ship and no flag.','She has outrun three navies and one thing that was not a ship.','The reef took her first crew. She wants it back.'],
  svc:[{t:1,kind:'unlock',id:'market_sea'},{t:1,kind:'hire',cls:'deckhand'},{t:2,kind:'formula',f:'tyrant9',price:26}]}
};
PEOPLE.mags.svc[0].cls=['thug','marksman','doctor'];
const BLDN={bar:'the bar',shop:'the General Store',train:'the Training Hall',apoth:'the Apothecary'};
// quests: need = kill (mob, n), win (loc, n), mat (mat, n). Rewards: money (soli), tp (trust points), flags, item, mat.
const QUESTS={
 m1:{by:'mags',t:0,n:'Clear the street',d:'Cultists have been bothering her workers on Iron Cross Street.',need:{kind:'win',loc:'east',n:2},rw:{money:6,tp:3}},
 m2:{by:'mags',t:1,n:'Hound trouble',d:'Wild hounds keep raiding the dock stores. Bring proof.',need:{kind:'mat',mat:'fang',n:2},rw:{money:8,tp:3}},
 m3:{by:'mags',t:2,n:'The riverside job',d:'Smugglers are muscling in on the docks. Mags wants someone she trusts down there.',need:{kind:'kill',mob:'thug',n:2},pre:'river',rw:{money:12,tp:3,flags:['map']},note:'Opens the Riverside Docks now, and the Map when done.'},
 h1:{by:'hester',t:0,n:'A reading',d:'Hester wants ritual ash for a reading. "Cultists carry it like snuff."',need:{kind:'mat',mat:'ash',n:1},rw:{money:3,tp:3}},
 h2:{by:'hester',t:1,n:'Whispers at the grave',d:'"The dead are restless at Raphael Cemetery. Go and see. Come back alive."',need:{kind:'win',loc:'cemetery',n:1},pre:'cemetery',rw:{money:8,tp:3},note:'Opens Raphael Cemetery.'},
 h3:{by:'hester',t:2,n:'Who wakes the dead',d:'Clear the cemetery until whatever drives it shows itself.',need:{kind:'kill',mob:'corpse',n:4},rw:{money:10,tp:3,flags:['crypt']},note:'Opens the Warden\'s Crypt.'},
 h4:{by:'hester',t:3,n:'The Warden',d:'Put the Grave Warden to rest.',need:{kind:'kill',mob:'warden',n:1},rw:{money:30,tp:4,item:'moonfig'}},
 s1:{by:'smyrin',t:0,n:'A red chestnut',d:'A buyer wants a Blood Red Chestnut from the outskirts.',need:{kind:'mat',mat:'chestnut',n:1},rw:{money:9,tp:3}},
 s2:{by:'smyrin',t:2,n:'Something for the back room',d:'Bring a sapphire. Smugglers on the river carry them.',need:{kind:'mat',mat:'sapphire',n:1},rw:{money:6,tp:3,item:'fortune'}},
 r1:{by:'rook',t:0,n:'Into the mist',d:'Rook wants to know if the Misty Woods are hunting ground.',need:{kind:'win',loc:'woods',n:1},pre:'woods',rw:{money:6,tp:3},note:'Opens the Misty Woods.'},
 r2:{by:'rook',t:1,n:'Owl eyes',d:'"Six-legged owls, in the outskirts fog. Bring me eyes."',need:{kind:'mat',mat:'owleye',n:1},rw:{money:12,tp:3}},
 a1:{by:'aldous',t:0,n:'Fetch and carry',d:'Help the professor with crates of old books.',need:{kind:'job',n:1},rw:{money:4,tp:3}},
 a2:{by:'aldous',t:1,n:'Ash for analysis',d:'He wants ritual ash to compare with a Fourth Epoch text.',need:{kind:'mat',mat:'ash',n:2},rw:{money:8,tp:3}},
 v1:{by:'vane',t:0,n:'Clear the waters',d:'Pirates have been shadowing her ship.',need:{kind:'kill',mob:'pirate',n:3},rw:{money:20,tp:3}},
 v2:{by:'vane',t:1,n:'The reef',d:'"The reef took my first crew. Find out what\'s down there."',need:{kind:'win',loc:'reef',n:1},pre:'reef',rw:{money:24,tp:3},note:'Opens the Lavos Reef.'},
 g1:{by:'glass',t:0,n:'A proof of skill',d:'"Clear the sewers of what eats spirits."',need:{kind:'kill',mob:'spiriteater',n:2},rw:{money:30,tp:3}},
 g2:{by:'glass',t:1,n:'The mad sailor',d:'"Something lost control in the Old Chapel. Deal with it."',need:{kind:'win',loc:'chapel',n:1},pre:'chapel',rw:{money:40,tp:3},note:'Opens the Old Chapel.'}
};
// investigations: short text events with stat checks
const CASES=[
 {n:'A light in a shuttered shop',d:'A lamp moves inside a shop that has been closed for weeks.',ch:[
  {t:'Watch from across the street',st:'mnd',dc:4,ok:'You spot a man carrying crates out the back. One drops: a few coins roll free.',okR:{money:3},bad:'Hours pass. Nothing. Your feet are cold.'},
  {t:'Force the back door',st:'phy',dc:5,ok:'The door gives. Inside: a cultist\'s cache.',okR:{mat:'ash',money:2},bad:'Someone was waiting.',badF:'east'}]},
 {n:'A child\'s drawing',d:'A girl shows you a drawing of a "tall man with no face" who visits the cemetery.',ch:[
  {t:'Ask her where',st:'mnd',dc:3,ok:'She points at the cemetery gate. Hester would want to hear this.',okR:{tp:['hester',2]},bad:'She gets shy and runs off.'},
  {t:'Go and look yourself',st:'spd',dc:5,ok:'You glimpse a figure between the graves before it is gone. You find a scrap of strange soil.',okR:{mat:'soil'},bad:'You trip on a grave. Something laughs.'}]},
 {n:'A pickpocket',d:'A boy lifts a gentleman\'s wallet and bolts.',ch:[
  {t:'Chase him',st:'spd',dc:5,ok:'You catch him. The gentleman tips you well.',okR:{money:5},bad:'He is gone into the alleys.'},
  {t:'Follow him quietly',st:'mnd',dc:5,ok:'He leads you to a fence on the river. Mags will want to know.',okR:{tp:['mags',2]},bad:'He spots you and vanishes.'}]},
 {n:'Noises under the bridge',d:'Something growls under the river bridge at dusk.',ch:[
  {t:'Go down',st:'end',dc:4,ok:'A wild hound, wounded. You drive it off and find its old kills.',okR:{mat:'fang',money:1},bad:'It was not alone.',badF:'marsh'},
  {t:'Leave food and watch',st:'mnd',dc:4,ok:'A thin hound eats and slinks off. It leaves a fang behind.',okR:{mat:'fang'},bad:'Nothing comes but rats.'}]}
];

// ======================= v9 VFX: real mystical items, new skills (all pixel-snapped) =======================
Object.assign(PIX,{
 messenger:["....kkkk....","...kwwwwk...","..kwkwwkwk..","..kwwwwwwk..","...kwkkwk...","....kwwk....","..kkwwwwkk..",".kwwkwwkwwk.","kwk.kwwk.kwk","k...kwwk...k","....kwwk....","...kw..wk...","...kw..wk...","..kk....kk.."],
 bottle:["...kk...","...ck...","..kcck..",".kaaaak.","kaaaaabk","kaaaaabk","kaaaaabk","kaaaaabk",".kkkkkk."],
 bugle:["..........kk","........kkck","kkkkkkkkkaak","kccaaaaaaaak","kkkkkkkkkaak","........kkck","..........kk"],
 clover:["..k..",".kgk.","kgkgk",".kgk.","..k.."],
 sunsig:["...k...",".k.k.k.","..kkk..","kkkwkkk","..kkk..",".k.k.k.","...k..."]
});
// unit helpers
const handOf=u=>u._hand?{x:u._hand.x,y:u._hand.y}:{x:u.x+faceOf(u)*30,y:hd(u).y+70};
const _fx3=fx3;
fx3=function(p,k){switch(p.k){
 case 'lens':{const sw=Math.sin(k*Math.PI*2)*30,x=p.x+sw,y=p.y+Math.cos(k*Math.PI*2)*10,r=24,brk=k>.8?(k-.8)/.2:0;
  for(let i=0;i<24;i++){const a=i/24*6.283;if(keep(i,brk))R(x+Math.cos(a)*r,y+Math.sin(a)*r,i%6===0?'#ffffff':'#c9a24a');}
  for(let j=0;j<4;j++)if(keep(j+30,brk))R(x+r*.7+j*PX,y+r*.7+j*PX,'#6a4428',1,1);
  const sy=y-r+((p.f*3)%(r*2));pxLine(x-r*.7,sy,x+r*.7,sy,'#c4ecff',brk);R(x-r*.4,y-r*.4,'#ffffff');break;}
 case 'bricks':{const n=k<.2?k/.2:1,brk=k>.65?(k-.65)/.35:0;for(let r=0;r<10*n;r++)for(let c=0;c<4;c++){const bx=p.x-2*PX*4/2+c*PX*2+(r%2?PX:0)-PX*2,by=p.y-r*PX*2;
   if(keep(r*4+c,brk)){R(bx,by,(r+c)%3?'#6a4a3a':'#7a5a48',2,1);R(bx,by+PX,'#3a2a22',2,1);}}break;}
 case 'skyray':{const g=k<.2?k/.2:k>.75?1-(k-.75)/.25:1,w=Math.max(1,Math.round((p.w||40)*g/PX));const x0=p.x-w*PX/2;
  for(let i=0;i<w;i++){const edge=i===0||i===w-1,c=edge?'#f0c040':(i+Math.floor(p.f/3))%4===0?'#ffffff':'#fff0a0';for(let y=0;y<p.y;y+=PX*2)if(((y/PX)+i+p.f)%5!==0)R(x0+i*PX,y,c,1,edge?2:2);}
  for(let i=0;i<6;i++){const a=t*4+i;if(g>.5)R(p.x+Math.cos(a)*(p.w||40)*.9,p.y-10-((p.f*4+i*30)%140),'#ffe890');}break;}
 case 'pellets':{const e=Math.min(1,k*4);for(let i=0;i<7;i++){const ang=(i-3)*.07,dx=p.x1-p.x0,dy=p.y1-p.y0,L=Math.hypot(dx,dy),a0=Math.atan2(dy,dx)+ang,x1=p.x0+Math.cos(a0)*L*e,y1=p.y0+Math.sin(a0)*L*e;
   if(k<.5)pxLine(x1-Math.cos(a0)*30,y1-Math.sin(a0)*30,x1,y1,i%2?'#ffd060':'#ffffff');else if(keep(i,(k-.5)*2))R(x1,y1,'#ffb040',1,1);}break;}
 case 'soul':{const q=Math.min(1,k*1.4),cx=(p.x0+p.x1)/2,cy=Math.min(p.y0,p.y1)-60;for(let s=0;s<6;s++){const qq=Math.max(0,q-s*.05),x=(1-qq)*(1-qq)*p.x0+2*(1-qq)*qq*cx+qq*qq*p.x1,y=(1-qq)*(1-qq)*p.y0+2*(1-qq)*qq*cy+qq*qq*p.y1+Math.sin(t*12+s)*4;
   if(keep(s,k>.85?(k-.85)/.15:0))R(x,y,s?(s<3?'#e0a0c0':'#8a4a6a'):'#ffffff',s?1:2,s?1:2);}break;}
 case 'hand':{const e=k<.4?k/.4:k<.7?1:1-(k-.7)/.3,x=p.x0+(p.x1-p.x0)*e,y=p.y0+(p.y1-p.y0)*e,d=p.dir,brk=k>.8?(k-.8)/.2:0,c=p.col||'#c8a890',c2=shade(c,-.35);
   for(let i=0;i<8;i++)if(keep(i,brk))R(x-d*(i*PX*2+PX*6),y+Math.sin(i+t*6)*3,i%2?c2:c,2,2);
   const grip=k>.38&&k<.75;for(let f=0;f<4;f++){const fy=y-PX*3+f*PX*2;if(keep(f+20,brk)){R(x,fy,c,2,1);R(x+d*PX*2,fy,c,grip?1:2,1);if(!grip)R(x+d*PX*4,fy,c2,1,1);}}
   if(keep(40,brk))R(x-d*PX,y+PX*4,c,2,1);break;}
 case 'cloud':{const y=p.y-60,brk=k>.8?(k-.8)/.2:0,n=k<.15?k/.15:1;for(let i=-4;i<=4;i++){const hh=(4-Math.abs(i))*PX*.6+PX*2;if(keep(i+9,brk)&&Math.abs(i)<=4*n){R(p.x+i*PX*2,y-hh,'#3a3440',2,Math.round(hh/PX));R(p.x+i*PX*2,y-hh,'#5a5262',2,1);}}
   if(k>.15&&k<.85)for(let i=0;i<3;i++){const dx=((p.f*7+i*37)%60)-30,dy=((p.f*5+i*23)%60);R(p.x+dx,y+dy,'#8a7a9a');}break;}
 case 'strands':{const e=Math.min(1,k*1.5);for(let s=0;s<3;s++){const ox=p.x0+(p.x1-p.x0)*Math.max(0,e-s*.08),oy=p.y0+(p.y1-p.y0)*Math.max(0,e-s*.08)-Math.sin(e*Math.PI)*40+s*10;
   for(let i=0;i<10;i++)if(keep(i+s*10,k>.8?(k-.8)/.2:0))R(ox-i*PX*1.5,oy+Math.sin(i*.8+t*6+s)*6,i%3?'#d8d0c0':'#ffffff');}break;}
 case 'rift':{const h=(p.h||150)*(k<.3?k/.3:k>.8?(1-k)/.2:1),w=Math.max(PX,h*.18);for(let y=-h/2;y<h/2;y+=PX){const ww=w*Math.cos(y/h*Math.PI);R(p.x-ww,p.y+y,'#b0e0ff');R(p.x+ww,p.y+y,'#b0e0ff');if((y/PX+p.f)%3===0)R(p.x+(Math.random()-.5)*ww*2,p.y+y,'#5a3a9a');}
   for(let y=-h/2+PX;y<h/2;y+=PX*2){const ww=w*Math.cos(y/h*Math.PI)-PX;if(ww>0)R(p.x-ww,p.y+y,'#140e24',Math.round(ww*2/PX),2);}break;}
 case 'wind':{for(let j=0;j<3;j++){const r=24+j*16+k*20,a0=t*8+j*2;for(let i=0;i<8;i++){const a=a0+i*.18;if(keep(i+j*8,k>.7?(k-.7)/.3:0))R(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r*.45,j%2?'#c8e0ff':'#ffffff');}}break;}
 case 'wave2':{const r=20+k*(p.r||300);for(let i=0;i<40;i++){const a=-1.2+i/39*2.4;if(keep(i,k))R(p.x+Math.cos(a)*r*p.dir,p.y+Math.sin(a)*r*.5+Math.sin(i*.9+t*10)*4,i%4?p.col:'#ffffff');}break;}
 default:_fx3(p,k);}};
// enemy centre for area effects
const foeCentre=()=>{const e=aliveE();return {x:e.reduce((s,k)=>s+U[k].x,0)/Math.max(1,e.length),y:e.reduce((s,k)=>s+hd(U[k]).y,0)/Math.max(1,e.length)};};
const _playVfx=playVfx;
playVfx=function(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x,ids=a&&a.id;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 switch(kind){
  case 'cross':if(ids==='darkvision'){anim(src,'mind',60);fx2({k:'dim',v:.35,life:70});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#c9c0ff',b:'#5a3aaa'},x:hs.x,y:hs.y-60,life:40,fadeIn:1});
    at(350,()=>{fx2({k:'tendril',x:dst.x,y:dst.y,col:'#4a3a8a',tip:'#c0b0ff',h:150,life:56});fx2({k:'cross',x:bd.x,y:bd.y,life:50,col:'#a090ff'});});return {ms:1200};}break;
  case 'observe':{anim(src,'mind',70);fx2({k:'lens',x:bd.x,y:bd.y-30,life:60});at(700,()=>{fx2({k:'cross',x:bd.x,y:bd.y,life:40,col:'#ff7050'});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#f4efe4',b:'#7fd0ff'},x:h.x,y:h.y-74,life:36,fadeIn:1});});return {ms:1250};}
  case 'slip':{anim(src,'cast',40);fx2({k:'bricks',x:src.x-faceOf(src)*36,y:src.y,life:70});at(350,()=>{fx2({k:'fade',u:src,life:40});fx2({k:'offs',u:src,keys:[[0,0,0],[.5,-faceOf(src)*40,0],[1,0,0]],life:40});});
   at(400,()=>{for(let i=0;i<10;i++)fx2({k:'ember',x:src.x-faceOf(src)*36,y:src.y-Math.random()*110,vx:(Math.random()-.5)*2,vy:-.6,life:24,col:'#b0e0ff'});});return {ms:1250};}
  case 'messenger':{anim(src,'cast',60);const hx=handOf(src);for(let i=0;i<3;i++)at(i*140,()=>fx2({k:'shock',x:hx.x,y:hx.y,col:'#b0c8b0',r0:6,r1:60,life:20,w:2}));
   const sx=src.x+dr*70;at(300,()=>{fx2({k:'shock',x:sx,y:src.y-4,col:'#80c090',r0:10,r1:70,life:30,w:3,flat:1});for(let i=0;i<12;i++)fx2({k:'drop',x:sx+(Math.random()-.5)*40,y:src.y-6,vy:-3-Math.random()*3,life:30,col:'#5a7a5a'});});
   at(380,()=>fx2({k:'pix',r:'messenger',pal:{k:'#0e1a12',w:'#c8e0c8'},x:sx,y:src.y-90,life:40,vy:-.6,fadeIn:1,flip:dr<0}));
   at(1000,()=>{fx2({k:'pix',r:'messenger',pal:{k:'#0e1a12',w:'#c8e0c8'},x:bd.x-dr*30,y:bd.y-50,life:22,fadeIn:1,flip:dr<0});fx2({k:'slash',x:bd.x,y:bd.y,life:14,col:'#c8e0c8',a:-.7,big:1});shakeT=8;});return {ms:1500,impact:[1060]};}
  case 'travel':{anim(src,'cast',60);fx2({k:'rift',x:src.x-faceOf(src)*50,y:src.y-80,h:170,life:90});at(700,()=>{fx2({k:'fade',u:src,life:40});fx2({k:'offs',u:src,keys:[[0,0,0],[1,-faceOf(src)*50,0]],life:30});});return {ms:1500};}
  case 'wine':{anim(src,'cast',60);const hx=handOf(src);fx2({k:'pix',r:'bottle',pal:{k:OUT,a:'#7a1a2a',b:'#4a0a1a',c:'#e05060'},x:hx.x,y:hx.y-60,life:50,s:4,fadeIn:1});
   for(let i=0;i<8;i++)at(300+i*50,()=>fx2({k:'drop',x:hx.x,y:hx.y-30,vy:-3,life:20,col:'#c03050'}));at(700,()=>{fx2({k:'halo',x:hs.x,y:hs.y-20,col:'#e05060',life:40});for(let i=0;i<6;i++)fx2({k:'ember',x:bs.x,y:bs.y,vx:(Math.random()-.5)*3,vy:-2,life:30,col:'#f0d070'});});return {ms:1200};}
  case 'keyphase':{anim(src,'cast',50);const kx=handOf(src);fx2({k:'pix',r:'eye',pal:{k:'#c8b070',w:'#fff0c0',b:'#8a6a20'},x:kx.x,y:kx.y-40,life:20,s:3});fx2({k:'bricks',x:src.x,y:src.y,life:60});
   at(300,()=>fx2({k:'fade',u:src,life:36}));at(300,()=>fx2({k:'shock',x:src.x,y:src.y-60,col:'#e0d0a0',r0:10,r1:60,life:20,w:2}));return {ms:1100};}
  case 'purify':{anim(src,'cast',80);const hx=handOf(src);fx2({k:'pix',r:'sunsig',pal:{k:'#f0c040',w:'#ffffff'},x:hx.x,y:hx.y-70,life:30,s:4,fadeIn:1});
   at(450,()=>{flash=.6;flashCol='255,240,190';for(let i=0;i<3;i++)at(i*110,()=>fx2({k:'shock',x:hx.x,y:hx.y-40,col:i?'#fff0a0':'#ffffff',r0:20,r1:520,life:34,w:6,flat:1}));
    each(u=>{const b=bodyOf(u);at(300,()=>{fx2({k:'flamecol',u,w:22,h:60,life:30});for(let i=0;i<8;i++)fx2({k:'ember',x:b.x,y:b.y,vx:(Math.random()-.5)*3,vy:-2-Math.random()*2,life:28,col:'#fff0a0'});});});});return {ms:1500,impact:[780]};}
  case 'misfortune':{anim(src,'curse',60);each((u,i)=>{const q=hd(u);at(i*120,()=>fx2({k:'cloud',x:q.x,y:q.y,life:80}));at(600+i*120,()=>{fx2({k:'pix',r:'clover',pal:{k:OUT,g:'#3a5a3a'},x:q.x,y:q.y-50,life:30,vy:1.2,s:4});});});
   at(900,()=>fx2({k:'cloud',x:hs.x,y:hs.y,life:50}));return {ms:1500};}
  case 'pacify':{anim(src,'throw',50,{rel:12});fx2({k:'strands',x0:hs.x+dr*20,y0:hs.y+40,x1:h.x,y1:h.y+30,life:50});
   at(800,()=>{fx2({k:'halo',x:h.x,y:h.y-20,col:'#d8d0c0',life:50});fx2({k:'dim',v:.25,life:40});fx2({k:'offs',u:dst,keys:[[0,0,0],[.5,0,8],[1,0,0]],life:40});});return {ms:1350,impact:[820]};}
  case 'bugle':{anim(src,'cast',100);const hx=handOf(src);fx2({k:'pix',r:'bugle',pal:{k:OUT,a:'#c8a040',c:'#fff0a0'},x:hx.x+dr*20,y:hx.y-30,life:80,s:4,flip:dr<0});
   for(let i=0;i<4;i++)at(250+i*200,()=>fx2({k:'wave2',x:hx.x+dr*50,y:hx.y-10,dir:dr,col:'#b0b0ff',r:520,life:46}));
   each(u=>{const q=hd(u);at(900,()=>fx2({k:'orbit',x:q.x,y:q.y-30,col:'#b0c0ff',life:70}));});fx2({k:'dim',v:.3,life:90});return {ms:1650,impact:[1100]};}
  case 'steal':{anim(src,'throw',70,{rel:16});const col='#ff8040';fx2({k:'hand',x0:hs.x+dr*30,y0:bs.y-10,x1:bd.x-dr*20,y1:bd.y-10,dir:dr,col:'#6a3a2a',life:60});
   at(500,()=>{for(let i=0;i<10;i++)fx2({k:'ember',x:bd.x,y:bd.y,vx:-dr*(2+Math.random()*3),vy:(Math.random()-.5)*3,life:30,col});fx2({k:'soul',x0:bd.x,y0:bd.y,x1:hs.x,y1:hs.y+40,life:36});});
   at(1050,()=>{fx2({k:'flamecol',u:src,w:30,h:90,life:30});});return {ms:1500};}
  case 'holylight':{anim(src,'cast',90);fx2({k:'dim',v:.45,life:90});const hx=handOf(src);fx2({k:'pix',r:'sunsig',pal:{k:'#f0c040',w:'#ffffff'},x:hx.x,y:hx.y-60,life:30,s:3,fadeIn:1});
   at(450,()=>fx2({k:'skyray',x:dst.x,y:dst.y,w:56,life:56}));at(700,()=>{flash=.7;flashCol='255,240,190';shakeT=10;fx2({k:'shock',x:dst.x,y:dst.y-4,col:'#fff0a0',r0:20,r1:160,life:30,w:6,flat:1});for(let i=0;i<18;i++)fx2({k:'ember',x:dst.x+(Math.random()-.5)*50,y:dst.y-Math.random()*20,vx:(Math.random()-.5)*4,vy:-3-Math.random()*3,life:34,col:i%2?'#ffffff':'#ffe060'});});return {ms:1500,impact:[720]};}
  case 'graze':{anim(src,'throw',70,{rel:16});fx2({k:'hand',x0:hs.x+dr*30,y0:bs.y-10,x1:bd.x-dr*16,y1:bd.y-10,dir:dr,col:'#c8a890',life:70});
   at(560,()=>{shakeT=6;fx2({k:'offs',u:dst,keys:[[0,0,0],[.5,-dr*10,0],[1,0,0]],shake:[0,1],life:30});fx2({k:'ghostcopy',u:dst,x:dst.x-dr*12,y:dst.y,life:24});});
   at(700,()=>fx2({k:'soul',x0:bd.x,y0:bd.y-30,x1:hs.x+dr*10,y1:hs.y+50,life:40}));at(1250,()=>fx2({k:'halo',x:hs.x,y:hs.y-20,col:'#e0a0c0',life:36}));return {ms:1650,impact:[620]};}
  case 'axe':{anim(src,'lunge',46,{dist:D-dr*(dst.hound||dst.model?110:70)});fx2({k:'speed',u:src,dir:dr,life:22,delay:4});
   AXES.push({x:dst.x-dr*(dst.hound||dst.model?100:62),y:bd.y-4,dr,t0:performance.now()+120,dur:230,hold:260});
   at(330,()=>{impact(h.x-dr*10,bd.y,'#c8e0ff');fx2({k:'slash',x:bd.x,y:bd.y-10,life:14,col:'#ffffff',a:-.8,big:1});fx2({k:'wind',x:bd.x,y:bd.y,life:30});});return {ms:1150,impact:[330]};}
  case 'axebolt':{flash=.6;flashCol='200,220,255';shakeT=12;for(let i=0;i<3;i++)at(i*60,()=>fx2({k:'bolt',x0:dst.x+(Math.random()-.5)*40,y0:0,x1:bd.x,y1:bd.y,life:10}));
   at(120,()=>{for(let i=0;i<16;i++)fx2({k:'ember',x:bd.x,y:bd.y,vx:(Math.random()-.5)*8,vy:(Math.random()-.5)*8,life:20,col:'#e8f0ff'});});return {ms:600};}
  case 'knell':{anim(src,'shoot',60,{shots:[38]});const mz=()=>src._muzzle||{x:hs.x+dr*40,y:hs.y+56};at(150,()=>fx2({k:'cross',x:bd.x,y:bd.y,life:40,col:'#ff4040'}));
   at(650,()=>{const m=mz();flash=.4;flashCol='255,200,140';shakeT=10;fx2({k:'pellets',x0:m.x,y0:m.y,x1:bd.x,y1:bd.y,life:24});for(let i=0;i<10;i++)fx2({k:'ember',x:m.x,y:m.y,vx:dr*(2+Math.random()*4),vy:(Math.random()-.5)*3,life:14,col:'#ffd060'});
    at(140,()=>{fx2({k:'star',x:bd.x,y:bd.y,col:'#ff6040',life:16,big:1});for(let i=0;i<6;i++)fx2({k:'debris',x:bd.x,y:bd.y,vx:dr*(1+Math.random()*4),vy:-2-Math.random()*3,life:30,col:'#5a2a2a',s:4});});});return {ms:1300,impact:[800]};}
 }
 return _playVfx(kind,src,dst,a,tgs);};

// ======================= v9: pages, trust, quests, learned-only index, inventory =======================
function v9fix(){if(!G)return;
 for(const k of ['tp','q','kills','km','ki','kp','flags','log'])if(!G[k])G[k]=k==='log'?[]:{};
 G.items=G.items.filter(i=>ITEMS[i]);for(const m of G.party)for(const s of ['weapon','body','acc','art'])if(m[s]&&!ITEMS[m[s]])m[s]=s==='body'?'wool':s==='weapon'?'cane':null;
 for(const m of G.party){if(m.path)G.kp[m.path]=1;for(const s of ['weapon','body','acc','art'])if(m[s])G.ki[m[s]]=1;if(m.slots)m.slots=m.slots.filter(s=>SKILLS[s]);}
 for(const i of G.items)G.ki[i]=1;for(const k in G.mats)if(G.mats[k]>0)G.km[k]=1;for(const f in G.formulas)G.kp[f.replace(/\d/g,'')]=1;
 if(G.met.rook&&G.q.r1&&G.q.r1.st)G.flags.woods=1;}
const knowPath=p=>{if(G&&p&&!G.kp[p]){G.kp[p]=1;}};
const _addMat=addMat;addMat=(k,n=1)=>{_addMat(k,n);if(G.km)G.km[k]=1;};
const trustOf=c=>Math.min(5,Math.floor(((G.tp&&G.tp[c])||0)/3));
function addTrust(c,n){G.tp[c]=Math.min(15,Math.max(0,(G.tp[c]||0)+n));}
const partySeq=()=>Math.min(...actP().map(m=>m.merc?10:seqOf(m)));
function locState(l){if(!l.open&&!l.rev)return 'open';if(l.open&&l.open())return 'open';if(l.rev&&partySeq()<=l.rev)return 'open';return l.rumor?'rumor':'hidden';}
const showMap=()=>isBeyonder()||G.flags.map||G.region!=='tingen';
// ---------- navigation ----------
function page(tab){if(tab)TAB=tab;if(B&&!B.over)B.over='left';setMode('page');for(const k in U)delete U[k];v9fix();
 const tabs=[['explore','Explore'],...(showMap()?[['map','Map']]:[]),['party','Party'],['equip','Inventory'],['people','Connections'],['quests','Quests'],...(typeof RAIDS!=='undefined'&&Object.values(RAIDS).some(R=>G.flags[R.lead])?[['raid','Raids']]:[]),['index','Index']];
 const qReady=Object.keys(G.q).filter(id=>G.q[id].st==='active'&&qDone(id)).length;
 $('nav').innerHTML=TAB==='create'?`<span class="brand">MYSTERY JUEGO</span>`:`<span class="brand">MYSTERY JUEGO</span>${tabs.map(([k,n])=>`<span class="tab ${TAB===k||(k==='people'&&TAB==='contact')?'on':''}" onclick="page('${k}')">${n}${k==='quests'&&qReady?` <span style="color:#8ff0a0">●</span>`:''}</span>`).join('')}
 <span class="right"><span>${REGIONS[G.region].n}</span><span class="money">${cash(G.money)}</span><button onclick="page('settings')">Settings</button><button onclick="toggleDebug()" title="Debug panel (\`)">⚙</button><button onclick="save();titleScreen()">Menu</button></span>`;
 const F={explore:pExplore,town:pTown,map:pMap,party:pParty,abil:pAbil,equip:pEquip,people:pPeople,contact:pContact,quests:pQuests,index:pIndex,venue:pVenue,shop:pShop,apoth:pApoth,potion:pPotion,create:pCreate,train:pTrain,bar:pBar,alley:pAlley,case:pCase,settings:pSettings,jewel:pJewel,raid:pRaid}[TAB]||pExplore;
 AFTER.length=0;$('page').innerHTML=F();AFTER.forEach(f=>f());if(DBG)drawDebug();}
// ---------- explore ----------
let WARN=null;
const dzT=dz=>dz>=10?'Mundane':`Seq ${dz}`;
function pExplore(){
 const R=REGIONS[G.region],ps=partySeq();
 const Wt=Object.entries(R.weather).map(([w,c])=>`${WEATHER[w].n} ${c}%`).join(' · ');AFTER.push(()=>drawTown('tprev',false));
 const locs=R.locs.map(l=>[l,locState(l)]).filter(([l,s])=>s!=='hidden');
 const card=([l,s])=>{const hard=l.dz!=null&&l.dz<ps-0;const col=l.dz==null?'#9a96a4':l.dz<ps?'#e8707a':l.dz===ps?'#e0c870':'#8ff0a0';
  if(s==='rumor')return `<div class="box lock"><b style="color:#5a5262">${l.n}</b> <span class="small">· ${dzT(l.dz)}</span><p class="small">${l.rumor}</p></div>`;
  return `<div class="box click" onclick="goOut('${l.id}')"><b>${l.n}</b> <span class="small" style="color:${col}">· ${dzT(l.dz)}${hard?' · dangerous':''}</span>
  ${l.wmob&&Object.values(l.wmob).some(m=>G.seen[m])?`<p class="small">${Object.entries(l.wmob).filter(([w,m])=>G.seen[m]).map(([w,m])=>`${WEATHER[w].n}: ${MOBS[m].n}`).join(' · ')}</p>`:''}</div>`;};
 const w=WARN&&R.locs.find(l=>l.id===WARN);
 const jd=cdLeft('job'),cd=cdLeft('case'),rd=cdLeft('read');
 return `<h2>${R.n}</h2><p class="small">${R.d}</p>
 <div class="box click" style="margin-top:12px;padding:0;overflow:hidden;position:relative" onclick="page('town')"><canvas id="tprev" width="1128" height="360" style="width:100%;display:block;aspect-ratio:1128/360"></canvas>
  <div style="position:absolute;left:0;right:0;bottom:0;padding:12px 16px;background:linear-gradient(#0b0a0f00,#0b0a0fe8 60%);display:flex;align-items:center;gap:12px"><b style="font-size:17px">Go into town</b><span class="small">${townBuildings().map(b=>b.n).join(' · ')}${alleyVenues().length?' · a side alley':''}</span><button class="gold" style="margin-left:auto">Enter</button></div></div>
 ${w?`<div class="box" style="margin-top:12px;border-color:#e8707a"><b style="color:#e8707a">Too dangerous?</b><p class="small">${w.n} has ${dzT(w.dz)} foes. Your strongest member is ${dzT(ps)}.</p><button onclick="WARN=null;page()">Stay</button> <button class="gold" onclick="WARN=null;startFight('${w.id}')">Go anyway</button></div>`:''}
 <h3>Go out</h3><div class="grid3">${locs.map(card).join('')}</div>
 <p class="small" style="margin-top:6px">Weather when you go out: usually calm · ${Wt}</p>
 <h3>Other things to do</h3><div class="grid3">
  <div class="box"><b>Day job</b><p class="small">${G.region==='sea'?'Deck work':G.region==='backlund'?'Factory shifts':'Dock work for Mags\'s crew'}: a little money, sometimes a rumour.</p><button ${jd?'disabled':''} onclick="dayJob()">${jd?cdSpan('job'):'Work'}</button></div>
  <div class="box"><b>Investigate</b><p class="small">Follow up on something odd in town. Your stats decide how it goes.</p><button ${cd?'disabled':''} onclick="startCase()">${cd?cdSpan('case'):'Look around'}</button></div>
  <div class="box"><b>Read the papers</b><p class="small">News, gossip and the odd clue. Small Mind gain.</p><button ${rd?'disabled':''} onclick="readPapers()">${rd?cdSpan('read'):'Read'}</button></div></div>`;}
function goOut(id){const l=REGIONS[G.region].locs.find(x=>x.id===id);if(l.dz!=null&&l.dz<partySeq()){WARN=id;page();return;}startFight(id);}
function dayJob(){if(cdLeft('job'))return;G.cd.job=Date.now()+60000;const pay=G.region==='tingen'?2+Math.random()*2:4+Math.random()*3;G.money+=Math.round(pay*12)/12;grow(me(),'end',.15);
 for(const id in G.q)if(G.q[id].st==='active'&&QUESTS[id].need.kind==='job')G.q[id].prog=(G.q[id].prog||0)+1;
 let msg=`A long shift. +${cash(Math.round(pay*12)/12)}, Endurance +0.15.`;const unmet=REGIONS[G.region].contacts.filter(c=>!G.met[c]);
 if(unmet.length&&Math.random()<.35)msg+=` You hear: ${CONTACTS[rand(unmet)].hint}`;save();toast(msg);page();}
function readPapers(){if(cdLeft('read'))return;G.cd.read=Date.now()+45000;const g=grow(me(),'mnd',.2);const lines=['A sailor found drowned with a smile on his face.','The Church warns against "unlicensed fortune tellers".','Strange lights reported over Raphael Cemetery.','Dock strike threatened on the Tussock.','A Backlund gentleman pays well for "curiosities".'];
 save();toast(`${rand(lines)} (Mind +${g.toFixed(1)})`);page();}
let CASE=null;
function startCase(){if(cdLeft('case'))return;G.cd.case=Date.now()+90000;CASE=rand(CASES);save();page('case');}
function pCase(){const c=CASE;if(!c)return pExplore();const s=statsOf(me());
 return `<h2>${c.n}</h2><div class="say">${c.d}</div><div class="grid2" style="margin-top:12px">${c.ch.map((o,i)=>`<div class="box click" onclick="resolveCase(${i})"><b>${o.t}</b><p class="small">${IC(o.st,13)} ${STATS[o.st]} check · you have ${Math.floor(s[o.st])} (better at ${o.dc}+)</p></div>`).join('')}</div>`;}
function resolveCase(i){const o=CASE.ch[i],s=statsOf(me())[o.st],ch=Math.max(.15,Math.min(.95,.5+(s-o.dc)*.15));const ok=Math.random()<ch;CASE=null;
 if(ok){const r=o.okR||{};if(r.money)G.money+=r.money;if(r.mat)addMat(r.mat);if(r.tp){addTrust(r.tp[0],r.tp[1]);}grow(me(),o.st,.2);save();
  toast(`${o.ok}${r.money?` +${cash(r.money)}`:''}${r.mat?` Found: ${MATS[r.mat].n}.`:''}${r.tp&&G.met[r.tp[0]]?` (${CONTACTS[r.tp[0]].n} trusts you more.)`:''}`);page('explore');}
 else{save();toast(o.bad);if(o.badF){setTimeout(()=>startFight(o.badF),800);}else page('explore');}}
// ---------- quests ----------
const qCount=id=>{const q=QUESTS[id],n=q.need;if(n.kind==='kill')return (G.kills[n.mob]||0)-(G.q[id].base||0);if(n.kind==='win')return (G.locw[n.loc]||0)-(G.q[id].base||0);if(n.kind==='mat')return G.mats[n.mat]||0;if(n.kind==='job')return G.q[id].prog||0;return 0;};
const qDone=id=>qCount(id)>=QUESTS[id].need.n;
const qNeedT=q=>{const n=q.need;return n.kind==='kill'?`Defeat ${n.n} ${MOBS[n.mob].n}${n.n>1?'s':''}`:n.kind==='win'?`Win ${n.n} fight${n.n>1?'s':''} in ${Object.values(REGIONS).flatMap(r=>r.locs).find(l=>l.id===n.loc).n}`:n.kind==='mat'?`Bring ${n.n} ${MATS[n.mat].n}`:`Do ${n.n} day job`;};
const qRwT=q=>[q.rw.money?cashT(q.rw.money):'',q.rw.item?ITEMS[q.rw.item].n:'',q.rw.tp?'trust':''].filter(Boolean).join(' · ');
const qAvail=id=>{const q=QUESTS[id];return G.met[q.by]&&!G.q[id]&&trustOf(q.by)>=q.t&&(!q.after||G.q[q.after]&&G.q[q.after].st==='done');};
function acceptQ(id){const q=QUESTS[id];if(!qAvail(id))return;const n=q.need;G.q[id]={st:'active',base:n.kind==='kill'?(G.kills[n.mob]||0):n.kind==='win'?(G.locw[n.loc]||0):0,prog:0};if(q.pre)G.flags[q.pre]=1;
 G.log.unshift(`${CONTACTS[q.by].n}: "${q.d}"`);G.log=G.log.slice(0,12);save();toast(`Quest taken: ${q.n}.${q.note?' '+q.note:''}`);page();}
function turnIn(id){const q=QUESTS[id];if(!G.q[id]||G.q[id].st!=='active'||!qDone(id))return;if(q.need.kind==='mat')G.mats[q.need.mat]-=q.need.n;
 const r=q.rw;if(r.money)G.money+=r.money;if(r.tp)addTrust(q.by,r.tp);if(r.item){G.items.push(r.item);G.ki[r.item]=1;}for(const f of r.flags||[])G.flags[f]=1;G.q[id].st='done';save();
 toast(`${q.n} done. ${qRwT(q)}.${r.flags&&r.flags.includes('map')?' The Map is open: you can travel now.':''}`);page();}
function qRow(id,showBy){const q=QUESTS[id],s=G.q[id],c=s?qCount(id):0,done=s&&qDone(id);
 return `<div class="item"><span><span style="color:#e8e2d4">${q.n}</span>${showBy?` <span class="small">· ${CONTACTS[q.by].n}</span>`:''}<br><span class="small">${q.d}</span><br><span class="small" style="color:${done?'#8ff0a0':'#c9a24a'}">${qNeedT(q)}${s&&s.st==='active'?` (${Math.min(c,q.need.n)}/${q.need.n})`:''}</span><span class="small"> · Reward: ${qRwT(q)}${q.note?` · ${q.note}`:''}</span></span>
 ${!s?`<button onclick="acceptQ('${id}')">Accept</button>`:s.st==='done'?'<span class="small">done</span>':done?`<button class="gold" onclick="turnIn('${id}')">Turn in</button>`:'<span class="small">active</span>'}</div>`;}
function pQuests(){const all=Object.keys(QUESTS);const act=all.filter(id=>G.q[id]&&G.q[id].st==='active'),av=all.filter(qAvail),dn=all.filter(id=>G.q[id]&&G.q[id].st==='done');
 const locked=all.filter(id=>G.met[QUESTS[id].by]&&!G.q[id]&&!qAvail(id)).length;
 return `<h2>Quests</h2><p class="small">People you know ask for help. Doing it earns their trust, and trust opens what they offer.</p>
 <div class="box" style="margin-top:12px"><b>Active</b>${act.map(id=>qRow(id,1)).join('')||'<p class="small">None. Take one below or from someone in Connections.</p>'}</div>
 <div class="box" style="margin-top:12px"><b>Available</b>${av.map(id=>qRow(id,1)).join('')||'<p class="small">Nothing new. Meet more people, or earn more trust.</p>'}${locked?`<p class="small">${locked} more open up as people trust you more.</p>`:''}</div>
 ${dn.length?`<div class="box" style="margin-top:12px"><b>Completed</b>${dn.map(id=>`<div class="small">✓ ${QUESTS[id].n} · ${CONTACTS[QUESTS[id].by].n}</div>`).join('')}</div>`:''}`;}
// ---------- connections ----------
let CON=null;
const trustBar=c=>{const t=trustOf(c),p=(G.tp[c]||0)%3;return `<span class="trust">${[0,1,2,3,4].map(i=>`<i class="${i<t?'on':i===t&&t<5&&p?'part':''}"></i>`).join('')}</span>`;};
function pPeople(){
 const mine=Object.keys(CONTACTS).filter(k=>G.met[k]);const unmet=Object.keys(CONTACTS).filter(k=>!G.met[k]&&REGIONS[G.region].contacts.includes(k));
 AFTER.push(()=>mine.forEach(k=>drawPortrait('pp_'+k,k)));
 return `<h2>Connections</h2><p class="small">People you know. Trust grows from their quests, visits and gifts, and opens what they offer.</p>
 <div class="grid3" style="margin-top:12px">${mine.map(k=>{const c=CONTACTS[k],P=PEOPLE[k],qa=Object.keys(QUESTS).filter(id=>QUESTS[id].by===k&&(qAvail(id)||(G.q[id]&&G.q[id].st==='active'&&qDone(id)))).length;
  return `<div class="box click" onclick="CON='${k}';page('contact')" style="display:flex;gap:10px"><canvas id="pp_${k}" width="72" height="96" style="width:54px;height:72px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <div><b style="color:#c9a24a">${c.n}</b><div class="small">${c.role}</div><div style="margin-top:4px">${trustBar(k)}</div>${qa?`<div class="small" style="color:#8ff0a0">${qa} quest${qa>1?'s':''} for you</div>`:''}</div></div>`;}).join('')||'<p class="small">You know nobody yet. Ask around at the bar.</p>'}</div>
 ${unmet.length?`<h3>Heard of</h3><div class="grid3">${unmet.map(k=>`<div class="box lock"><b style="color:#5a5262">Someone in ${REGIONS[G.region].n}</b><p class="small">${CONTACTS[k].hint}</p></div>`).join('')}</div>`:''}`;}
function drawPortrait(id,k,big){const c=$(id);if(!c)return;const Q=crisp(c),L=PEOPLE[k].look,sc=Math.max(1,Math.round(PX*(big?1.1:.62)*Q.k))/PX;const u=lookUnit(L,'none',c.width/2/sc,c.height/sc+(big?6:70)*Q.k*(big?1.1:.62)/sc);onCanvas(c,x=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#2a2d35';x.fillRect(0,0,c.width,c.height);x.setTransform(sc,0,0,sc,0,0);x.fillStyle='#1e2026';x.fillRect(0,u.y,c.width/sc,60);person(u,false);});}
function pContact(){const k=CON,c=CONTACTS[k],P=PEOPLE[k],t=trustOf(k);if(!c||!G.met[k])return pPeople();
 AFTER.push(()=>drawPortrait('pcon',k,1));const here=Object.values(REGIONS).find(r=>r.contacts.includes(k));const vis=cdLeft('visit:'+k);
 const svcRow=s=>{const lock=t<s.t;let body='';
  if(s.kind==='formula'){knowPath(s.f.replace(/\d/g,''));body=lock?`${PATHS[s.f.replace(/\d/g,'')].seq[seqIdx(+s.f.slice(-1))]} formula`:formulaRow(s.f,s.price);}
  else if(s.kind==='unlock'){body=lock?VENUES[s.id].n:offerRow({kind:'unlock',id:s.id,req:s.req,reqd:s.reqd},k);}
  else if(s.kind==='hire')body=`Hires out fighters <span class="small">· find ${c.n.split(' ')[0]} at ${BLDN[P.at]} in ${here.n} to hire</span>`;
  else if(s.kind==='fortune')body=`Fortune reading <span class="small">· ${lock?'':fortuneLine()}</span>`;
  else if(s.kind==='train')body=`Spirit lessons <span class="small">· at the Training Hall</span>`;
  else if(s.kind==='study')body=`Study with him <span class="small">· at ${BLDN[P.at]}: Mind and Spirit</span>`;
  if(lock)return `<div class="item" style="opacity:.45"><span>${body}</span><span class="small">Trust ${s.t}</span></div>`;
  return body.startsWith('<div')?body:`<div class="item"><span>${body}</span></div>`;};
 const qs=Object.keys(QUESTS).filter(id=>QUESTS[id].by===k&&(G.q[id]||qAvail(id)));const ql=Object.keys(QUESTS).filter(id=>QUESTS[id].by===k&&!G.q[id]&&!qAvail(id)).length;
 const gifts=P.likes.filter(m=>hasMat(m));
 return `<h2>${c.n}</h2><p class="small">${c.role} <button onclick="page('people')" style="margin-left:8px">Back</button></p>
 <div class="grid2" style="grid-template-columns:260px 1fr;margin-top:12px">
 <div class="box" style="text-align:center"><canvas id="pcon" width="220" height="260" style="width:220px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <div style="margin-top:8px">${trustBar(k)}</div><div class="small">Trust ${t} / 5${t<5?` · next: ${nextUnlock(k,t+1)}`:''}</div>
  <p class="small" style="margin-top:8px">Find them at ${BLDN[P.at]} in ${here.n}.</p>
  <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px"><button ${vis||here!==REGIONS[G.region]?'disabled':''} onclick="visit('${k}')">${vis?cdSpan('visit:'+k):'Visit'}</button>
  ${here===REGIONS[G.region]?`<button onclick="${P.at==='bar'?"page('bar')":P.at==='shop'?"page('shop')":P.at==='train'?"page('train')":P.at==='jewel'?"page('jewel')":"page('apoth')"}">Go there</button>`:''}</div></div>
 <div><div class="box"><b>About</b>${P.bio.slice(0,1+Math.min(2,Math.floor(t/2))).map(b=>`<p class="small" style="margin-top:4px">${b}</p>`).join('')}${t<4?'<p class="small" style="opacity:.5">More as they trust you.</p>':''}
  <p class="small" style="margin-top:6px">Likes: ${P.likes.map(m=>G.km[m]?MATS[m].n:'???').join(', ')}</p>${gifts.length?`<div style="margin-top:6px">${gifts.map(m=>`<button onclick="gift('${k}','${m}')">Give ${MATS[m].n}</button>`).join(' ')}</div>`:''}</div>
 <div class="box" style="margin-top:12px"><b>What they offer</b>${P.svc.map(svcRow).join('')||'<p class="small">Nothing yet.</p>'}</div>
 <div class="box" style="margin-top:12px"><b>Quests</b>${qs.map(id=>qRow(id)).join('')||'<p class="small">Nothing right now.</p>'}${ql?`<p class="small">${ql} more as trust grows.</p>`:''}</div>
 ${G.log.some(l=>l.startsWith(c.n))?`<div class="box" style="margin-top:12px"><b>What they told you</b>${G.log.filter(l=>l.startsWith(c.n)).slice(0,4).map(l=>`<p class="small">${l.slice(c.n.length+2)}</p>`).join('')}</div>`:''}</div></div>`;}
function nextUnlock(k,lv){const s=PEOPLE[k].svc.find(x=>x.t===lv);const q=Object.keys(QUESTS).find(id=>QUESTS[id].by===k&&QUESTS[id].t===lv);
 return s?({formula:'a formula',unlock:'a place',hire:'hiring',fortune:'a reading',train:'lessons',study:'study'}[s.kind]):q?'a new quest':'more of their story';}
function fortuneLine(){const ms=Object.values(REGIONS).flatMap(r=>r.locs.filter(l=>l.wmob).map(l=>[r,l]));const [r,l]=ms[(rotation()+3)%ms.length];const [w,m]=Object.entries(l.wmob)[0];
 return `"In ${WEATHER[w].n.toLowerCase()}, look in ${l.n}. ${G.seen[m]?MOBS[m].n:'Something rare'} walks there."`;}
function visit(k){if(cdLeft('visit:'+k))return;G.cd['visit:'+k]=Date.now()+120000;addTrust(k,1);save();toast(`You spend an hour with ${CONTACTS[k].n}.${trustOf(k)>0?'':' They warm to you a little.'}`);page();}
function gift(k,m){if(!hasMat(m))return;G.mats[m]--;addTrust(k,2);save();toast(`${CONTACTS[k].n} is pleased with the ${MATS[m].n}.`);page();}
// meeting someone: ask around still works, and the meeting is recorded
const _ask=askAround;
// ---------- the bar: people who are here, hiring ----------
function pBar(){const ask=cdLeft('ask');AFTER.push(()=>drawRoom('vscene','bar'));
 const unmet=REGIONS[G.region].contacts.filter(c=>!G.met[c]);const here=REGIONS[G.region].contacts.filter(c=>G.met[c]&&PEOPLE[c].at==='bar');
 const hires=here.flatMap(c=>PEOPLE[c].svc.filter(s=>s.kind==='hire').map(s=>[c,s]));
 return `<h2>${townBuildings()[0].n}</h2><p class="small">${cash(G.money)} <button onclick="page('town')" style="margin-left:10px">Back to town</button></p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">Barkeep:</span> "${unmet.length?'Plenty of folk in tonight. Some of them even talk.':'Same faces as always.'}"</div>
 <div class="box" style="margin-top:12px"><div class="item"><span><b>Ask around</b><br><span class="small">Hear about useful people, pick up gossip, or find trouble.</span></span><button ${ask?'disabled':''} onclick="askAround()">${ask?cdSpan('ask'):'Ask around'}</button></div>
 ${here.map(c=>`<div class="item"><span><b>${CONTACTS[c].n}</b> is here <span class="small">· ${trustBar(c)}</span></span><button onclick="CON='${c}';page('contact')">Talk</button></div>`).join('')}</div>
 ${hires.length?`<div class="box" style="margin-top:12px"><b>Fighters for hire</b>${hires.map(([c,s])=>{const lock=trustOf(c)<s.t;const cls=[].concat(s.cls);
  return cls.map(k=>{const M=MERCS[k];return `<div class="item"><span>${itemIcon(M.weapon,18)} ${M.n} <span class="small">· through ${CONTACTS[c].n} · ${ITEMS[M.weapon].n} · ${M.skills.map(x=>SKILLS[x].n).join(', ')}</span></span>${lock?`<span class="small">Trust ${s.t}</span>`:hireBtns(k,0)}</div>`;}).join('');}).join('')}${G.party.length>=ROSTER?'<p class="small" style="color:#e8a49a">Your roster is full.</p>':''}</div>`:''}`;}
// training hall: Hester's lessons need trust 3, Aldous's study needs trust 1
MENTORS.tingen=MENTORS.tingen.map(t=>t.id==='hspirit'?{...t,req:()=>trustOf('hester')>=3,reqd:'Madame Hester, trust 3'}:t);
MENTORS.tingen.push({id:'study',n:'Study with Professor Aldous',stat:'mnd',cost:3,gain:.6,req:()=>trustOf('aldous')>=1,reqd:'Professor Aldous, trust 1'});
// shops: the Broken Finger gets you caught now and then
const _pShop=pShop;pShop=function(){const m=G.party.find(x=>x.art==='finger');if(m&&!G.cd.fine||m&&cdLeft('fine')===0&&Math.random()<.2){G.cd.fine=Date.now()+300000;if(Math.random()<.5){const f=Math.min(G.money,2);G.money-=f;save();setTimeout(()=>toast(`The shopkeeper catches ${m.name}'s hand in a drawer. Fine: ${cash(f)}.`),50);}}return _pShop();};
// ---------- inventory: sort, filter, search, compare ----------
let ISORT='rarity',IFIL='all',IQ='';
const ITYPE={all:'All',weapon:'Weapons',body:'Body',acc:'Accessories',art:'Mystical'};
function statDelta(id,m){const it=ITEMS[id],cur=m[it.slot]?ITEMS[m[it.slot]]:null;if(!cur||cur===it)return '';const out=[];
 for(const [k,l] of [['dmg','dmg'],['acc','% hit'],['hp','HP'],['mind','Mind'],['sp','Spirit'],['spd','Speed'],['accB','% hit'],['dmgB','dmg']]){const d=(it[k]||0)-(cur[k]||0);if(d)out.push(`<span style="color:${d>0?'#8ff0a0':'#e8707a'}">${d>0?'+':''}${d} ${l}</span>`);}
 return out.length?`<div class=small>vs ${cur.n}: ${out.join(' ')}</div>`:'';}
itemTip=function(id){const i=ITEMS[id],R=RAR[i.r||0];return `<b style='color:${R.c}'>${i.n}</b><div class=small style='color:${R.c}'>${R.n} · ${i.myst?'Mystical Item'+(i.grade!=null?` · Grade ${i.grade}`:'')+(i.slot==='weapon'?' · Beyonder weapon':''):SLOTN[i.slot]}${i.path?` · ${i.path} pathway`:''}</div><div class=small>${itemDesc(id)||'No bonus.'}</div>${i.move?`<div class=small style='color:#e8e2d4'>${SKILLS[i.move].n}: ${SKILLS[i.move].tag}. ${SKILLS[i.move].d}</div>`:''}${i.draw?`<div class=small style='color:#e8a49a'>Downside: ${i.draw}</div>`:''}${i.lore?`<div class=small style='font-style:italic'>${i.lore}</div>`:''}`;};
tileItem=function(id,i,m,extra=''){const it=ITEMS[id];return `<div class="tile r${it.r||0}" ${i!==null?`onclick="equip(${i})"`:''} data-tip="${esc(itemTip(id)+(m?statDelta(id,m):'')+(i!==null?'<div class=small>Click to equip</div>':''))}">${itemIcon(id)}<span class="n" style="color:${RAR[it.r||0].c}">${it.n}</span>${extra}</div>`;};
function pEquip(){
 const m=G.party.find(x=>x.id===EQM)||me();EQM=m.id;const d=derived(m);
 AFTER.push(()=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('eqpv',u);const s=$('isearch');if(s&&IQ){s.focus();s.setSelectionRange(IQ.length,IQ.length);}});
 const T=(id,n)=>`<span class="opt ${INV===id?'on':''}" onclick="INV='${id}';page()">${n}</span>`;
 const slotT=sl=>`<div style="text-align:center"><div class="small">${SLOTN[sl]}</div>${m[sl]?tileItem(m[sl],null,null).replace('class="tile','class="tile eq'):'<div class="tile dis"><span class="n">empty</span></div>'}${!m.merc&&sl!=='weapon'&&m[sl]&&m[sl]!=='wool'?`<span class="opt" style="font-size:11px" onclick="unequip('${sl}')">remove</span>`:''}</div>`;
 let list=G.items.map((id,i)=>[id,i]).filter(([id])=>(IFIL==='all'||ITEMS[id].slot===IFIL)&&(!IQ||ITEMS[id].n.toLowerCase().includes(IQ.toLowerCase())));
 const so={rarity:(a,b)=>rarOf(b[0])-rarOf(a[0])||ITEMS[a[0]].n.localeCompare(ITEMS[b[0]].n),type:(a,b)=>Object.keys(SLOTN).indexOf(ITEMS[a[0]].slot)-Object.keys(SLOTN).indexOf(ITEMS[b[0]].slot)||rarOf(b[0])-rarOf(a[0]),name:(a,b)=>ITEMS[a[0]].n.localeCompare(ITEMS[b[0]].n),newest:(a,b)=>b[1]-a[1]}[ISORT];list.sort(so);
 const gear=`<div class="grid2" style="grid-template-columns:400px 1fr"><div class="box"><div style="margin-bottom:8px">${G.party.map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="EQM='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div>
  <div style="display:flex;gap:12px"><canvas id="eqpv" width="160" height="230" style="width:110px;height:158px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <div><b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}</div><p class="small" style="margin-top:6px">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}${d.sp?` &nbsp; ${IC('sp',13)} ${d.sp}`:''}<br>${IC('spd',13)} Turn speed ${d.spd}${d.dmgB?` · +${d.dmgB} dmg`:''}</p>
  ${m.merc?'<p class="small" style="color:#e8a49a">Mercenaries bring their own gear. It can\'t be changed.</p>':''}</div></div>
  <div class="inv" style="grid-template-columns:repeat(4,84px)">${['weapon','body','acc','art'].map(slotT).join('')}</div></div>
  <div class="box"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>Bag</b> <span class="small">${G.items.length} items</span>
   <input id="isearch" type="text" placeholder="Search" value="${esc(IQ)}" oninput="IQ=this.value;page()" style="width:130px;padding:3px 6px">
   <span class="small">Sort</span>${['rarity','type','name','newest'].map(s=>`<span class="opt ${ISORT===s?'on':''}" style="font-size:11px" onclick="ISORT='${s}';page()">${s}</span>`).join('')}</div>
   <div style="margin:6px 0">${Object.entries(ITYPE).map(([k,n])=>`<span class="opt ${IFIL===k?'on':''}" style="font-size:11px" onclick="IFIL='${k}';page()">${n}</span>`).join('')}</div>
   <div class="small">${RAR.map(r=>`<span style="color:${r.c}">■ ${r.n}</span>`).join(' &nbsp; ')}</div>
  <div class="inv" style="margin-top:6px">${list.length?list.map(([id,i])=>tileItem(id,i,m)).join(''):`<p class="small">${G.items.length?'Nothing matches.':'Empty. Buy gear at the General Store or a black market.'}</p>`}</div><p class="small" style="margin-top:6px">Hover to compare with what ${m.name.split(' ')[0]} has on. Click to equip.</p></div></div>`;
 const mats=Object.entries(G.mats).filter(([k,n])=>n>0).sort((a,b)=>(MATS[b[0]].char?1:0)-(MATS[a[0]].char?1:0)||MATS[a[0]].n.localeCompare(MATS[b[0]].n));
 const matv=`<div class="box"><b>Materials</b> <span class="small">· hover for where they come from</span><div class="inv">${mats.length?mats.map(([k,n])=>tileMat(k,n)).join(''):'<p class="small">None yet. Monsters drop ingredients.</p>'}</div></div>`;
 return `<h2>Inventory</h2><div style="margin:10px 0">${T('gear','Gear')}${T('mats','Materials')}</div>${INV==='gear'?gear:matv}`;}
const _buyItem=buyItem;buyItem=(id,p)=>{_buyItem(id,p);G.ki[id]=1;save();};
// ---------- index: only what you have learned ----------
function pIndex(){
 const T=(id,n,have,tot)=>`<span class="opt ${IDX===id?'on':''}" onclick="IDX='${id}';page()">${n}${tot!=null?` <span class="small">${have}/${tot}</span>`:''}</span>`;let body='';
 const kp=PK.filter(k=>G.kp[k]),km=Object.keys(MATS).filter(k=>G.km[k]),ki=Object.keys(ITEMS).filter(k=>G.ki[k]),kf=Object.keys(MOBS).filter(k=>G.seen[k]);
 const totP=PK.length+FUTURE.length;
 if(IDX==='paths')body=(kp.length?kp.map(k=>{const p=PATHS[k];const mine=G.party.some(m=>m.path===k);const deep=mine||Object.keys(G.formulas).some(f=>f.startsWith(k));
  return `<div class="box" style="margin-bottom:12px"><h3 style="margin-top:0">${p.n} Pathway <span class="small">· ${p.alias}</span></h3>
  <div class="grid2" style="margin-top:8px;grid-template-columns:260px 1fr"><div class="seqs">${p.seq.map((s,i)=>`<span class="n">${9-i}</span><span class="${i>1?'lock':''}">${i<2||(i===2&&deep)?s:'???'}</span>`).join('')}</div>
  <div class="small">${[9,8].map(s=>{const i=seqIdx(s),f=k+s;const kn=G.formulas[f]||G.party.some(m=>m.path===k&&m.seq<=s);
   return `<span style="color:#e8e2d4">Seq ${s} ${p.seq[i]}:</span> ${deep?p.d[i]:'You know the name, little else.'}${deep?`<br>Abilities: ${p.sk[i].map(x=>`${SKILLS[x].n} (${SKILLS[x].tag})`).join(', ')}<br>Peak: ${Object.entries(p.caps[i]).map(([a,v])=>`${IC(a,12)} ${v}`).join(' ')}`:''}<br>Formula: ${kn?`${Object.values(RECIPE[f].main).join(', ')} · Purified Water · ${MATS[RECIPE[f].extra].n}`:'unknown'}`;}).join('<br><br>')}</div></div></div>`;}).join(''):'<p class="small">You know no pathways. Contacts, gatherings and Beyonder foes will tell you of them.</p>')+
  `<p class="small" style="margin-top:8px">${totP-kp.length} pathways you have not heard of.</p>`;
 if(IDX==='stats')body=`<div class="grid3">${Object.keys(STATS).map(k=>`<div class="box">${IC(k,22)} <b>${STATS[k]}</b><p class="small">${STATD[k]}</p><p class="small">Human cap ${HUMAN[k]}</p></div>`).join('')}
  <div class="box"><b>Caps, digestion, birth traits</b><p class="small">Ordinary people are capped at 5 (Spirit 0). A potion lifts the caps a little at first; digesting it raises them to the Sequence's peak. At 100% digestion your next potion can't fail. Your birth trait adds 10% to one stat's cap.</p></div>
  <div class="box"><b>Money</b><p class="small">${IC('pound')} 1 pound = 20 soli ${IC('soli')} · 1 soli = 12 pence ${IC('pence')}</p></div>
  <div class="box"><b>Rarity</b><p class="small">${RAR.map(r=>`<span style="color:${r.c}">${r.n}</span>`).join(' · ')}. Mundane gear is Common or Uncommon; mystical items are Uncommon to Legendary.</p></div></div>`;
 if(IDX==='foes')body=kf.length?`<div class="grid3">${kf.map(k=>{const m=MOBS[k];const where=Object.values(REGIONS).filter(r=>r.locs.some(l=>(l.pool||[]).includes(k)||(l.boss||[]).includes(k)||Object.values(l.wmob||{}).includes(k))).map(r=>r.n).join(', ');const won=G.kills[k];
  const drops=(m.drop||[]).map(([d,c])=>`${MATS[d].n} ${Math.round(c*100)}%`).concat(m.rogue?['its pathway\'s Seq 9 Characteristic 50%']:[],m.char9?['a Seq 9 Characteristic 25%']:[],(m.art||[]).map(([a,c])=>`${ITEMS[a].n} ${Math.round(c*100)}%`));
  return `<div class="box"><b style="color:#e8a49a">${m.n}</b>${m.boss?' <span class="small">Boss</span>':''}${m.undead?' <span class="small">Undead</span>':''}<div class="small">${SEQN(m.seq)} · ${where}${m.weather?` · ${m.weather.split(' ').map(w=>WEATHER[w].n).join('/')} only`:''}</div>
  ${won?`<p class="small">HP ${m.hp} · Mind ${m.mind} · Atk ${m.atk} · Speed ${m.spd}${m.dodge?` · Dodge ${m.dodge}%`:''}</p><p class="small">Moves: ${[...new Set(m.moves)].map(x=>MOVES[x].n).join(', ')}</p><p class="small">Drops: ${drops.join(', ')||'—'} · ${cashT(m.gold)}</p><p class="small">Defeated ${won}</p>`:'<p class="small">Seen, not yet defeated. Defeat one to learn more.</p>'}</div>`;}).join('')}</div><p class="small" style="margin-top:8px">${Object.keys(MOBS).length-kf.length} creatures you have never seen.</p>`:'<p class="small">Nothing yet.</p>';
 if(IDX==='mats')body=`<div class="inv">${km.map(k=>tileMat(k,G.mats[k]||0,'',`<div class=small>Used in: ${Object.entries(RECIPE).filter(([f,r])=>(r.main[k]||r.extra===k)&&G.formulas[f]).map(([f])=>PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]).join(', ')||(k==='water'?'every potion':'a formula you don\'t know')}</div>`)).join('')||'<p class="small">Nothing yet.</p>'}</div><p class="small" style="margin-top:8px">${Object.keys(MATS).length-km.length} materials you have never held.</p>`;
 if(IDX==='items')body=`<div class="inv">${ki.map(k=>tileItem(k,null,null)).join('')||'<p class="small">Nothing yet.</p>'}</div><p class="small" style="margin-top:8px">${Object.keys(ITEMS).length-ki.length} items you have never owned.</p>`;
 if(IDX==='weather')body=`<div class="grid3">${Object.entries(WEATHER).map(([k,w])=>`<div class="box"><b>${w.n}</b><p class="small">${w.d||'No effects. The default.'}</p><p class="small">${Object.values(REGIONS).filter(r=>r.weather[k]).map(r=>`${r.n} ${r.weather[k]}%`).join(' · ')}</p></div>`).join('')}</div>`;
 if(IDX==='status')body=`<div class="grid3">${Object.values(STATUS).map(s=>`<div class="box"><span class="ic" style="border-color:${s.c};color:${s.c}">${s.g}</span> ${s.n}<p class="small">${s.d}</p></div>`).join('')}
  <div class="box"><b>Damage numbers</b><p class="small"><span style="color:${EL.phys}">Physical</span> · <span style="color:${EL.mind}">Mind</span> · <span style="color:${EL.spirit}">Spirit</span> · <span style="color:${EL.heal}">Heal</span>. The grey line lists modifiers.</p></div></div>`;
 return `<h2>Index</h2><p class="small">Only what you have learned.</p><div style="margin:10px 0">${T('paths','Pathways',kp.length,totP)}${T('stats','Stats')}${T('foes','Bestiary',kf.length,Object.keys(MOBS).length)}${T('mats','Materials',km.length,Object.keys(MATS).length)}${T('items','Equipment',ki.length,Object.keys(ITEMS).length)}${T('weather','Weather')}${T('status','Status effects')}</div>${body}`;}
const _buyFormula=buyFormula;buyFormula=(f,c)=>{knowPath(f.replace(/\d/g,''));_buyFormula(f,c);};
// ---------- creator: woman / man, hair, bonnet ----------
const _pCreate=pCreate;
pCreate=function(){const L=CC.look;let h=_pCreate();
 const body=`<h3>Body</h3><span class="opt ${L.fem?'on':''}" onclick="CC.look.fem=1;page()">Woman</span><span class="opt ${!L.fem?'on':''}" onclick="CC.look.fem=0;page()">Man</span>
  <h3>Hair style</h3>${['short','long','bun','braid'].map(s=>`<span class="opt ${(L.hs||'short')===s?'on':''}" onclick="CC.look.hs='${s}';page()">${s}</span>`).join('')}`;
 h=h.replace('<h3>Coat</h3>',body+'<h3>Coat</h3>');
 return h.replace(/(<h3>Hat<\/h3>)([^]*?)(<h3>Coat length)/,(_,a,b,c)=>a+[...HATS2,'bonnet'].map(x=>`<span class="opt ${L.hat===x?'on':''}" onclick="CC.look.hat='${x}';page()">${x}</span>`).join('')+c);};
const _lookUnit=lookUnit;lookUnit=function(L,w,x,y){const u=_lookUnit(L,w,x,y);u.fem=L.fem;u.hs=L.hs;u.suit=L.fem&&L.outfit==='suit';if(u.suit)u.long=1;return u;};
// draw: skirt over the legs, hair styles, bonnet
const v9Person=person;
person=function(u,sil){v9Person(u,sil);if(u.model||!u.coat||u.hound)return;
 const p=PX,ps=pose(u),f=u.flip?-1:1,x=u.x+ps.ox,bob=Math.round((Math.sin(t*2.2+u.x)+1)*.5)*p/3,top=u.y-bob+(ps.crouch||0),cy=top-20*p,hy=cy-7*p,C=c=>ps.white?'#f4efe4':sil?'#07060a':c;
 const fa=u.fadeA==null?1:u.fadeA,ga=CX.globalAlpha;if(fa<1)CX.globalAlpha=ga*fa;
 if(u.fem&&!u.robe&&!u.suit){const sy=cy+10*p,mid=u.y-6*p,bot=u.y-p;rect(x-6*p,sy,12*p,mid-sy,C(u.coat));rect(x-7*p,mid,14*p,bot-mid,C(u.coat));if(!sil){rect(x-6*p,sy,p,mid-sy,shade(u.coat,.14));rect(x-7*p,mid,p,bot-mid,shade(u.coat,.14));rect(x+5*p,sy,p,mid-sy,shade(u.coat,-.35));rect(x+6*p,mid,p,bot-mid,shade(u.coat,-.35));rect(x-2*p,sy+2*p,p,bot-sy-3*p,shade(u.coat,-.15));rect(x+2*p,mid,p,bot-mid-p,shade(u.coat,-.15));rect(x-7*p,bot-p,14*p,p,C(u.trim));}}
 const hs=u.hs||(u.fem?'long':'short'),hc=C(u.hair),back=f>0?x-4*p:x+3*p;
 if(u.hat!=='hood'&&u.hat!=='bonnet'){if(hs==='long'){rect(back,hy+p,p,8*p,hc);rect(x-3*p,hy,6*p,p,hc);}
  if(hs==='braid'){rect(back,hy+p,p,5*p,hc);rect(back,hy+6*p,p,p,C('#c9a24a'));rect(back,hy+7*p,p,4*p,hc);}
  if(hs==='bun'&&(u.hat==='none'||!u.hat)){rect(x-2*p,hy-2*p,4*p,2*p,hc);if(!sil)rect(x-p,hy-2*p,p,p,shade(u.hair,.2));}}
 if(u.hat==='bonnet'){const bc=C(shade(u.trim,-.1));rect(x-4*p,hy-2*p,8*p,3*p,bc);rect(f>0?x+3*p:x-5*p,hy-2*p,2*p,6*p,bc);rect(f>0?x-4*p:x+3*p,hy+p,p,3*p,bc);if(!sil){rect(x-4*p,hy-2*p,8*p,p,shade(u.trim,.2));rect(x-p,hy+5*p,2*p,p,C(u.acc));}
  if(hs==='long')rect(back,hy+3*p,p,6*p,hc);}
 CX.globalAlpha=ga;};
// ---------- battle hooks ----------
function v9Extra(list,loc){for(const m of G.party){const it=m.art&&ITEMS[m.art];if(it&&it.extraFoe&&list.length<3&&!loc.boss&&Math.random()<it.extraFoe[1])list.push(it.extraFoe[0]);}
 for(const id of list){const M=MOBS[id];if(M.rogue);}return list;}
function v9Round(){if(!B)return;for(const [k,p] of Object.entries(B.P)){if(p.hp<=0)continue;const pa=p.art&&p.art.passive;
 if(pa==='regen'){p.hp=Math.min(p.max,p.hp+3);num(k,'+3',EL.heal,'Green Essence');setTimeout(()=>{if(B&&!B.over&&p.hp>1){p.hp-=1;num(k,'-1',EL.phys,'mosquitoes');}},300);}
 if(pa==='heat'){p.mind=Math.max(1,p.mind-2);num(k,'-2',EL.mind,'heat');for(const e of aliveE())if(MOBS[B.E[e].id].undead){applyHit(e,{h:3,el:'spirit',sub:'holy aura'});}}}
 for(const e of Object.values(B.E))if(e.fx.unlucky&&--e.fx.unlucky<=0)delete e.fx.unlucky;for(const p of Object.values(B.P))if(p.fx.unlucky&&--p.fx.unlucky<=0)delete p.fx.unlucky;}
function v9Win(){for(const e of Object.values(B.E))if(e.hp<=0&&!e.fled){G.kills[e.id]=(G.kills[e.id]||0)+1;if(e.path)knowPath(e.path);}
 for(const i of B.loot.items)G.ki[i]=1;
 if(Object.values(B.P).some(p=>p.art&&p.art.passive==='thief')){const x=B.loot.money*.5;B.loot.money+=x;G.money+=x;}
 if(Object.values(B.P).some(p=>p.art&&p.art.passive==='lucky')){for(const k in B.loot.mats)if(Math.random()<.25){B.loot.mats[k]++;addMat(k);}}
 const ready=Object.keys(G.q).filter(id=>G.q[id].st==='active'&&qDone(id)&&!G.q[id].told);for(const id of ready){G.q[id].told=1;setTimeout(()=>toast(`Quest ready to turn in: ${QUESTS[id].n}`),1500);}}
// derived stats: sea cufflink, crimson bracelet, Tinder locks a slot
const _derived=derived;derived=function(m){const d=_derived(m);const a=m.art&&ITEMS[m.art];if(a&&a.passive==='sea'){if(G.region==='sea')d.spd+=3;else d.spd-=1;}return d;};
const _slotsOf=slotsOf;slotsOf=function(m){const s=_slotsOf(m);if(m.art==='tinder'&&s.length>3){m.slots=s.slice(0,3);return m.slots;}return s;};
async function customMove(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='travel'){const v=playVfx('travel',src,src,a,[k]);await wait(v.ms);B.over='fled';setMode('page');toast('You step out through the spirit world.');page('explore');return 'end';}
 if(a.custom==='wine'){p.wine=(p.wine||0)+1;const v=playVfx('wine',src,src,a,[k]);await wait(v.ms);p.sp=Math.min(p.msp,p.sp+8);p.mind=Math.min(p.mmax,p.mind+10);num(k,'+8',EL.spirit,'Spirit');num(k,'+10',EL.mind,'Mind');
  if(p.wine===2){p.spd=Math.round(p.spd*.6);num(k,'Drunk: −40% Speed','#e8a49a');}return 'done';}
 if(a.custom==='steal'){const E=B.E[tg];const v=playVfx('steal',src,dst,a,[tg]);await wait(v.ms);const took=Object.keys(E.fx).filter(s=>['ward','rage','enraged','sense','guard'].includes(s));
  for(const s of took)delete E.fx[s];p.fx.rage=Math.max(p.fx.rage||0,2);num(tg,took.length?`Stolen: ${took.map(s=>STATUS[s].n).join(', ')}`:'Nothing to steal','#ff9040');num(k,'Rage','#ff5040');return 'done';}
 if(a.custom==='graze'){const fed=Object.values(B.E).some(e=>e.hp<=0);if(!fed){p.hp=Math.max(1,p.hp-6);num(k,'-6',EL.phys,'it feeds on you');}
  const hits=mkHits(a.hit,tg,k);const v=playVfx('graze',src,dst,a,[tg]);at(v.impact[0],()=>{if(!B||B.over)return;applyHit(tg,hits[0]);const g=hits[0].m||0;if(g){p.hp=Math.min(p.max,p.hp+Math.ceil(g/2));num(k,'+'+Math.ceil(g/2),EL.heal,'soul');}});await wait(v.ms);return 'done';}
 if(a.custom==='holy'){
  const v=playVfx(a.vfx,src,dst,a,tgs);const times=v.impact||[v.ms*.6];tgs.forEach((t2,i)=>{const h=mkHits(a.hit,t2,k)[0];if(h.h&&MOBS[B.E[t2].id].undead){h.h*=2;h.sub=(h.sub?h.sub+' ':'')+'×2 undead';}at(times[0]+i*80,()=>{if(B&&!B.over)applyHit(t2,h);});});await wait(v.ms);return 'done';}
 if(a.custom==='misfortune'){const v=playVfx('misfortune',src,dst,a,tgs);await wait(v.ms);for(const t2 of tgs){B.E[t2].fx.unlucky=2;num(t2,'Unlucky',STATUS.unlucky.c);}p.fx.unlucky=1;num(k,'Unlucky too',STATUS.unlucky.c);return 'done';}
 if(a.custom==='pacify'){if(Math.random()<.3){p.fx.panic=1;setTimeout(()=>num(k,'Pacified too',STATUS.panic.c),1200);}return null;}
 return null;}
async function weaponFx(Wp,src,dst,k,tg){const q=()=>{const v=U[tg]&&U[tg]._dmgQ;if(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
 if(Wp.fx==='axe'){playVfx('axe',src,dst);at(330,q);await wait(1150);const E=B.E[tg];if(!E||E.hp<=0)return;
  if(Math.random()<.15){E.fx.panic=1;num(tg,'Numbed',STATUS.panic.c);}
  if(Math.random()<(weather==='storm'?.5:.05)){playVfx('axebolt',src,dst);await wait(600);applyHit(tg,{h:calc(10,'spirit','',tg,k).v,el:'spirit',sub:'lightning'});await wait(300);}return;}
 if(Wp.fx==='knell'){playVfx('knell',src,dst);at(800,q);at(860,q);at(920,q);await wait(1300);const E=B.E[tg];if(E&&E.hp>0){E.fx.exposed=Math.max(E.fx.exposed||0,1);num(tg,'Weak point',STATUS.exposed.c);}return;}
 if(Wp.fx==='gun'){revolver(src,dst);await wait(1150);}else{melee(src,dst,Wp.fx);await wait(1000);}}
// enemies: unlucky lowers their hit

// ======================= v9 part 2: Seq 7, Sun & Demoness, acting, new regions, women's looks =======================
// ---- new pathways ----
PATHS.sun={n:'Sun',alias:'Bard Pathway',eye:'#ffd040',seq:['Bard','Light Suppliant','Solar High Priest','Notary','Priest of Light','Unshadowed','Justice Mentor','Lightseeker','White Angel','Sun'],
 d:['Songs that raise courage and drive off fear.','Light and fire spells, Holy Water, senses evil.','Sun Halo, Holy Oath, Holy Light Summoning. Purifies the undead.'],
 sk:[['courage','hymn'],['lightburst','holywater'],['holyoath','sunlight']],caps:[{phy:7,end:7,mnd:8,spi:11,spd:6},{phy:11,end:12,mnd:14,spi:19,spd:10}]};
PATHS.dem={n:'Demoness',alias:'Assassin Pathway',eye:'#c050a0',seq:['Assassin','Instigator','Witch','Demoness of Pleasure','Demoness of Affliction','Demoness of Despair','Demoness of Unaging','Demoness of Catastrophe','Demoness of Apocalypse','Primordial Demoness'],
 d:['Speed, agility, Feather Fall, Mighty Blow, Shadow Concealment.','Instigation: turns people against each other.','Charm, Black Flames, Frost, Mirror Substitution, curses. Men who become Witches become women.'],
 sk:[['mightyblow','shadowhide'],['instigate','discord'],['blackflame','frost']],caps:[{phy:9,end:6,mnd:7,spi:8,spd:11},{phy:14,end:10,mnd:12,spi:14,spd:16}]};
PK.push('sun','dem');
for(let i=FUTURE.length-1;i>=0;i--)if(['Sun','Demoness'].includes(FUTURE[i][0]))FUTURE.splice(i,1);
// ---- Sequence 7 for everyone: abilities from the wiki, caps a bit under double Seq 8 ----
const S7={fool:['paperfig','airbullet'],red:['fireball','firewall'],vis:['frenzy','cue'],tyrant:['waterwhip','callrain'],dark:['dreaminv','nightlimb'],door:['astro','crystalball'],error:['decrypt','superobs']};
const D7={fool:'Damage Transfer, Flaming Jump, Air Bullet, Paper Figurine Substitute.',red:'Fireballs, Wall of Fire, Blazing Spear, Fire Armor.',vis:'Frenzy, Telepathy, Psychological Cue.',tyrant:'Water and wind at sea; calls the rain.',dark:'Dream Shaping, Dream Invasion, Nightmare Limbs.',door:'Astrology and crystal-ball divination; stronger Door Opening.',error:'Decryption of ciphers, seals and illusions; Superior Observation.'};
for(const k of Object.keys(S7)){PATHS[k].sk[2]=S7[k];PATHS[k].d[2]=D7[k];}
for(const k of PK){const c=PATHS[k].caps;c[2]={};for(const s in STATS)c[2][s]=Math.round(c[1][s]*1.8);}
capsOf=function(m){let c;if(m.merc)return {...MERCS[m.cls].st};
 if(!m.path)c={...HUMAN};else{const P=PATHS[m.path],i=9-m.seq,prev=i===0?HUMAN:P.caps[i-1],peak=P.caps[i],f=.25+.75*m.dig/100;c={};for(const k in STATS)c[k]=prev[k]+(peak[k]-prev[k])*f;}
 if(m.trait==='all')for(const k in c)c[k]*=1.05;else if(m.trait&&c[m.trait])c[m.trait]*=1.2;for(const k in c)c[k]=Math.floor(c[k]*10)/10;return c;};
peakOf=function(m){const c={...(m.path?PATHS[m.path].caps[9-m.seq]:HUMAN)};if(m.trait==='all'){for(const k in c)c[k]=Math.floor(c[k]*1.05*10)/10;}else if(m.trait)c[m.trait]=Math.floor(c[m.trait]*1.2*10)/10;return c;};
knownSkills=function(m){if(m.merc)return [...MERCS[m.cls].skills.filter(s=>s!=='guard')];const s=[];if(m.path)for(let i=0;i<=9-m.seq;i++)s.push(...PATHS[m.path].sk[i]);return s;};
const _digest=digest;digest=(m,amt)=>_digest(m,m.seq===7?amt*.6:m.seq===6?amt*.45:amt);
// ---- statuses ----
Object.assign(STATUS,{subst:{g:'❖',c:'#f4efe4',n:'Substitute',d:'The next hit lands on a paper figurine instead.'},frenzy:{g:'✹',c:'#ff4060',n:'Turned',d:'Attacks its own allies.',u:'rounds'},cue:{g:'❢',c:'#7fd0ff',n:'Cue',d:'Loses a turn when the cue fires.',u:'rounds'}});
// ---- skills ----
Object.assign(SKILLS,{
 paperfig:{n:'Paper Figurine Substitute',sp:6,tg:'self',tag:'Protect',d:'A paper figurine takes the next hit for you',st:{k:'subst',v:1},vfx:'paperfig'},
 airbullet:{n:'Air Bullet',sp:5,tg:'foe',tag:'Heavy Physical',d:'Compressed air, fired from a finger',hit:{el:'phys',base:14,acc:100,sc:'spi'},vfx:'airbullet'},
 fireball:{n:'Fireball',sp:6,tg:'foe',tag:'Heavy Spirit',d:'Compressed flame, thrown',hit:{el:'spirit',base:17,acc:95,sc:'spi'},vfx:'fireball7'},
 firewall:{n:'Wall of Fire',sp:8,tg:'foes',tag:'Medium Spirit · All',d:'A wall of flame sweeps the enemy line',hit:{el:'spirit',base:10,acc:100,sc:'spi'},vfx:'firewall'},
 frenzy:{n:'Frenzy',sp:6,tg:'foe',tag:'Turn',d:'Drive it into a frenzy: 75% it attacks its own ally',hit:{el:'mind',base:6,acc:100,sc:'spi'},st:{k:'frenzy',v:1,ch:.75},vfx:'frenzy'},
 cue:{n:'Psychological Cue',sp:5,tg:'foe',tag:'Delayed Daze',d:'Plant a cue: in 2 rounds it loses a turn. Never resisted',st:{k:'cue',v:2},vfx:'cue'},
 waterwhip:{n:'Water Whip',sp:5,tg:'foe',tag:'Heavy Physical',d:'A lash of sea water',hit:{el:'phys',base:14,acc:95,sc:'phy'},vfx:'waterwhip'},
 callrain:{n:'Call Rain',sp:6,tg:'self',tag:'Weather',d:'Rain for the rest of the fight (blades +20%, guns −20%) · Rage 2',st:{k:'rage',v:2},custom:'rain',vfx:'callrain'},
 dreaminv:{n:'Dream Invasion',sp:7,tg:'foe',tag:'Heavy Mind',d:'Walk into its dream. Double damage if it is asleep',hit:{el:'mind',base:14,acc:100,sc:'spi'},custom:'dream',vfx:'dreaminv'},
 nightlimb:{n:'Nightmare Limbs',sp:6,tg:'foe',tag:'Heavy Physical',d:'Limbs of nightmare grab it: 40% daze',hit:{el:'phys',base:12,acc:95,sc:'spi'},st:{k:'panic',v:1,ch:.4,lab:'Seized'},vfx:'nightlimb'},
 astro:{n:'Astrology',sp:6,tg:'party',tag:'Protect · Party',d:'Read the stars: the whole party dodges the next attack',st:{k:'sense',v:1},vfx:'astro'},
 crystalball:{n:'Crystal Ball',sp:6,tg:'foes',tag:'Reveal · All',d:'Divine every foe: revealed 2, exposed 1',st:{k:'revealed',v:2},also:{k:'exposed',v:1},vfx:'crystalball'},
 decrypt:{n:'Decryption',sp:5,tg:'foe',tag:'Strip · Debuff',d:'Decode its wards and tricks: strips buffs, exposed 2',custom:'decrypt',vfx:'decrypt'},
 superobs:{n:'Superior Observation',sp:5,tg:'foes',tag:'Reveal · All',d:'Nothing escapes you: every foe revealed 3',st:{k:'revealed',v:3},vfx:'superobs'},
 courage:{n:'Song of Courage',sp:5,tg:'party',tag:'Buff · Party',d:'Party +30% damage for 2 rounds',st:{k:'rage',v:2},vfx:'courage'},
 hymn:{n:'Hymn',sp:4,tg:'party',tag:'Restore Mind · Party',d:'Party +12 Mind',heal:{mind:12},vfx:'hymn'},
 lightburst:{n:'Burst of Light',sp:6,tg:'foes',tag:'Medium Spirit · All',d:'Light and fire. Double damage to undead',hit:{el:'spirit',base:9,acc:100,sc:'spi'},custom:'holy',vfx:'lightburst'},
 holywater:{n:'Holy Water',sp:6,tg:'party',tag:'Heal · Party',d:'Party +10 HP',heal:{hp:10},vfx:'holywater'},
 holyoath:{n:'Holy Oath',sp:5,tg:'self',tag:'Buff',d:'Strength, agility, fire and holy: +30% damage 3 rounds · Guard',st:{k:'rage',v:3},also:{k:'guard',v:1},vfx:'holyoath'},
 sunlight:{n:'Holy Light Summoning',sp:8,tg:'foe',tag:'Heavy Spirit',d:'A beam of holy light. Double damage to undead',hit:{el:'spirit',base:18,acc:100,sc:'spi'},custom:'holy',vfx:'holylight'},
 mightyblow:{n:'Mighty Blow',sp:4,tg:'foe',tag:'Heavy Physical',d:'From the shadows, one decisive strike',hit:{el:'phys',base:13,acc:100,sc:'phy'},vfx:'mightyblow'},
 shadowhide:{n:'Shadow Concealment',sp:3,tg:'self',tag:'Evade · Buff',d:'Melt into shadow: dodge the next attack, Rage 1',st:{k:'sense',v:1},also:{k:'rage',v:1},vfx:'shadowhide'},
 instigate:{n:'Instigation',sp:5,tg:'foe',tag:'Turn',d:'A whisper: 75% it turns on its own ally',st:{k:'frenzy',v:1,ch:.75},vfx:'instigate'},
 discord:{n:'Sow Discord',sp:6,tg:'foes',tag:'Light Mind · All',d:'Set them at each other: exposed 1',hit:{el:'mind',base:7,acc:100,sc:'spi'},st:{k:'exposed',v:1},vfx:'discord'},
 blackflame:{n:'Black Flames',sp:7,tg:'foe',tag:'Heavy Spirit',d:'Flames that burn spirit as well as flesh',hit:{el:'spirit',base:17,acc:95,sc:'spi'},vfx:'blackflame'},
 frost:{n:'Frost',sp:6,tg:'foe',tag:'Medium Spirit · Blind',d:'Ice that slows and blinds: −30% hit 2 rounds',hit:{el:'spirit',base:11,acc:100,sc:'spi'},st:{k:'blind',v:2},vfx:'frost'}
});
// ---- materials, characteristics, formulas (LotM wiki) ----
const NM7=(n,ic,col,d)=>({n,ic:[ic,col],d});
Object.assign(MATS,{
 treantroot:NM7('True Root of a Mist Treant','plant','#8a9a8a','Mist Treants, Backlund Bridge in fog.'),panther:NM7('Dark Patterned Black Panther Spinal Fluid','vial','#2a2a3a','Black Panthers, Bayam jungle.'),
 salgland:NM7('Fire Salamander Gland','organ','#e04020','Fire Salamanders, Bayam jungle.'),magmacore:NM7('Magma Elf Core','orb','#ff6020','Bayam market.'),
 eldersfruit:NM7('Fruit of the Tree of Elders','plant','#c0a040','Backlund Gathering, Bayam market.'),dragoneye:NM7('Mirror Dragon Eyes','eye','#c8d8f0','The Mirror Dragon, Underground Ruin.'),
 sharkpit:NM7('Black-Scaled Shark Pituitary','organ','#2a2a3a','Black-Scaled Sharks, the Storm Reef.'),dolphin:NM7('Raging White Dolphin Heart','organ','#e8e8f0','Raging White Dolphins, the Storm Reef.'),
 ravenheart:NM7('Dream-Eating Raven Heart','organ','#4a2a6a','Dream-Eating Ravens, Backlund Bridge.'),nshadow:NM7('Nightmare Shadow','orb','#2a1a3a','Nightmare Shadows, the Underground Ruin.'),
 meteor:NM7('Meteorite Crystal','crystal','#8a8ab0','Sonia Island, Bayam market.'),lavoscrys:NM7('Lavos Squid\'s Crystallized Blood','crystal','#c02040','Elder Lavos Squids, the Storm Reef.'),
 sphinx:NM7('Sphinx\'s Brain','organ','#d0b080','Sphinxes, Bayam jungle.'),insectadult:NM7('Adult Soul-Bewitching Insect','insect','#e0a0e0','Insect colonies, Backlund Docks.'),
 sunflower:NM7('Crystal Sunflower','plant','#ffd040','Backlund Gathering. Sunflower spirits in Bayam.'),sirenrock:NM7('Siren Rock','crystal','#60c0c0','Sirens, Sonia Island.'),
 brilliance:NM7('Brilliance Rock','crystal','#fff0a0','Bayam market.'),hedgehog:NM7('Mirror Hedgehog Blood','vial','#c0c8d8','Mirror Hedgehogs, Backlund Bridge.'),
 roostercomb:NM7('Dawn Rooster\'s Red Comb','organ','#e03030','Dawn Roosters, Bayam jungle.'),radiance:NM7('Fruit of a Radiance Spirit Pact Tree','plant','#ffe880','Bayam market.'),
 shadowroot:NM7('Shadow Poison Flower Root Tendrils','plant','#5a2a6a','Shadow Poison Flowers, Backlund Docks.'),serpentfeather:NM7('Serpent-Bodied Monster Bird Black Feathers','bone','#1a1a2a','Serpent Birds, Sonia Island.'),
 honeyguide:NM7('Demon Throat Honeyguide Heart','organ','#a02040','Demon Throat Honeyguides, Bayam port.'),prowlersac:NM7('Dark Prowler Poison Sac','organ','#6a2a8a','Dark Prowlers, Bayam jungle.'),
 abyssblood:NM7('Abyss Demonic Fish Blood','vial','#4a1a4a','Abyss Demonic Fish, the Storm Reef.'),agate:NM7('Agate Peacock Egg','orb','#6ab0a0','Bayam market.')
});
for(const p of PK)for(const s of [9,8,7])if(!MATS['c_'+p+s])MATS['c_'+p+s]={n:`${PATHS[p].seq[seqIdx(s)]} Characteristic`,ic:['orb',PATHS[p].eye],d:`Left behind by a Sequence ${s} ${PATHS[p].n} Beyonder. Replaces the main ingredients of the ${PATHS[p].seq[seqIdx(s)]} potion. Sells only at Beyonder gatherings.`,char:1,sell:s===9?60:s===8?160:420};
Object.assign(RECIPE,{
 fool7:{main:{treantroot:'1 True Root of a Mist Treant',panther:'All the spinal fluid of a Dark Patterned Black Panther'},extra:'ink'},
 red7:{main:{salgland:'A Fire Salamander Gland',magmacore:'A Magma Elf Core'},extra:'fang'},
 vis7:{main:{eldersfruit:'The fruit of the Tree of Elders',dragoneye:'A pair of eyes from a Mirror Dragon'},extra:'soil'},
 tyrant7:{main:{sharkpit:'Pituitary gland of a Black-Scaled Shark',dolphin:'Heart of a Raging White Dolphin'},extra:'scale'},
 dark7:{main:{ravenheart:'Dream-Eating Raven\'s Heart',nshadow:'Nightmare Shadow'},extra:'ash'},
 door7:{main:{meteor:'60 grams of Meteorite Crystal',lavoscrys:'The Lavos Squid\'s Crystallized Blood'},extra:'soil'},
 error7:{main:{sphinx:'1 Sphinx\'s Brain',insectadult:'1 Adult Insect from a Soul-Bewitching Insect Colony'},extra:'sapphire'},
 sun9:{main:{sunflower:'A Crystal Sunflower (or a Flint Bird\'s tail feather)',sirenrock:'A piece of Siren Rock (or a Singing Sunflower)'},extra:'ash'},
 sun8:{main:{brilliance:'A piece of Brilliance Rock',hedgehog:'Blood of a Mirror Hedgehog'},extra:'soil'},
 sun7:{main:{roostercomb:'A red comb of a Dawn Rooster',radiance:'1 fruit of a Radiance Spirit Pact Tree'},extra:'scale'},
 dem9:{main:{shadowroot:'Root tendrils of the Shadow Poison Flower',serpentfeather:'Black feathers of a Serpent-Bodied Monster Bird'},extra:'fang'},
 dem8:{main:{honeyguide:'A Demon Throat Honeyguide\'s Heart',prowlersac:'A Dark Prowler\'s Poison Sac'},extra:'ink'},
 dem7:{main:{abyssblood:'Every drop of an Abyss Demonic Fish Blood',agate:'An Agate Peacock Egg'},extra:'soil'}
});
// potion page and Index handle Seq 7; men turn into women as Witches
const _drink=drink;drink=function(f){const m=G.party.find(x=>x.id===PM);const was=m.seq;_drink(f);
 if(m.seq!==was){G.act=G.act||{};delete G.act[m.id];}
 if(m.path==='dem'&&m.seq===7&&!m.look.fem){m.look.fem=1;m.look.hs='long';if(!FHATS.includes(m.look.hat))m.look.hat='none';save();toast(`${m.name} is a Witch now, and her body has changed with the potion: she is a woman.`);page('party');}};
// ---- new foes ----
const MB=(n,seq,hp,mind,atk,spd,moves,look,o={})=>Object.assign({n,seq,hp,mind,atk,spd,moves,look,gold:seq>=9?6:seq===8?14:26},o);
Object.assign(MOBS,{
 rogue8:MB('Rogue Beyonder',8,58,48,11,11,['strike','curse','strike','pounce'],P_('#2a2a32','#9a9aa8',{hat:'top',robe:0,long:1,skin:'#c8a888'}),{rogue:8}),
 treant:MB('Mist Treant',8,70,40,10,6,['strike','drag','ward'],{model:'bramble',col:'#6a7a6a',eyec:'#c0ffd0'},{drop:[['treantroot',.6]],weather:'fog'}),
 raven:MB('Dream-Eating Raven',8,40,50,9,14,['bite','wail','curse'],{model:'bird',hound:1,col:'#2a1a3a',eyec:'#c080ff'},{drop:[['ravenheart',.5]],dodge:15}),
 hedgehog:MB('Mirror Hedgehog',8,44,36,9,10,['bite','ward','pounce'],{model:'rabbit',col:'#b8c0d0',eyec:'#ffffff'},{drop:[['hedgehog',.6]]}),
 insect:MB('Soul-Bewitching Colony',8,40,56,8,12,['bite','wail','curse'],{model:'swarm',hound:1,col:'#e0a0e0',eyec:'#ff60c0'},{drop:[['insectadult',.5],['larvae',.5]],dodge:20}),
 shadowfl:MB('Shadow Poison Flower',8,56,40,10,7,['drag','curse','strike'],{model:'bramble',col:'#4a2a5a',eyec:'#e060ff'},{drop:[['shadowroot',.6]]}),
 nshadow:MB('Nightmare Shadow',7,70,90,13,12,['wail','curse','curse'],{model:'wraith',col:'#2a1a3a',eyec:'#ff40ff'},{drop:[['nshadow',.6]],undead:1,dodge:20}),
 mdragon:MB('Mirror Dragon',7,230,120,16,10,['bite','wail','smash','ward'],{model:'worm',hound:1,col:'#a8b8d0',eyec:'#ffffff',big:1},{boss:1,drop:[['dragoneye',1],['c_vis7',.5]],art:[['brooch',.25],['hunger',.15]]}),
 siren:MB('Siren',8,42,60,9,12,['wail','curse','bite'],{model:'bird',hound:1,col:'#2a7a7a',eyec:'#a0ffff'},{drop:[['sirenrock',.6]]}),
 serpentb:MB('Serpent-Bodied Bird',8,48,36,11,13,['bite','pounce'],{model:'bird',hound:1,col:'#14141c',eyec:'#ff4040',legs:6},{drop:[['serpentfeather',.6]]}),
 mutant:MB('Sea Mutant',8,60,34,11,8,['strike','drag'],{model:'murloc',col:'#5a3a6a',eyec:'#ffe060'},{drop:[['scale',.6]]}),
 shark:MB('Black-Scaled Shark',7,80,50,14,11,['bite','pounce','drag'],{model:'fish',hound:1,col:'#14141c',eyec:'#ff3030',big:1},{drop:[['sharkpit',.5]]}),
 dolphin:MB('Raging White Dolphin',7,70,60,13,13,['bite','pounce','wail'],{model:'fish',hound:1,col:'#e0e0e8',eyec:'#3040ff',bill:1},{drop:[['dolphin',.5]]}),
 elderlavos:MB('Elder Lavos Squid',7,90,60,13,9,['bite','ink','drag'],{model:'squid',hound:1,col:'#a01a2a',eyec:'#ffe060'},{drop:[['lavoscrys',.5],['lavos',1]]}),
 abyssfish:MB('Abyss Demonic Fish',7,72,70,13,11,['bite','curse','ink'],{model:'fish',hound:1,col:'#3a1a3a',eyec:'#ff60a0',horn:1},{drop:[['abyssblood',.5]]}),
 panther:MB('Black Panther',7,74,44,14,15,['bite','pounce','pounce'],{hound:1,col:'#16141c',eyec:'#e0e060'},{drop:[['panther',.5]],dodge:15}),
 salamander:MB('Fire Salamander',7,70,50,13,10,['bite','curse','drag'],{model:'worm',hound:1,col:'#c03018',eyec:'#ffe060'},{drop:[['salgland',.5]]}),
 prowler:MB('Dark Prowler',8,50,40,11,14,['bite','pounce'],{hound:1,col:'#3a1a4a',eyec:'#c060ff'},{drop:[['prowlersac',.6]]}),
 rooster:MB('Dawn Rooster',7,60,60,12,12,['bite','wail'],{model:'bird',hound:1,col:'#d0a020',eyec:'#ff2020'},{drop:[['roostercomb',.6]]}),
 sphinx:MB('Sphinx',7,96,90,14,9,['bite','curse','wail'],{model:'bird',hound:1,col:'#c8a870',eyec:'#40c0ff',big:1},{drop:[['sphinx',.5]]}),
 honeyg:MB('Demon Throat Honeyguide',8,40,52,9,13,['wail','bite','curse'],{model:'bird',hound:1,col:'#8a1a2a',eyec:'#ffd040'},{drop:[['honeyguide',.6]]}),
 pirate8:MB('Pirate Beyonder',8,60,44,12,11,['strike','pounce','strike'],{coat:'#5a1a1a',trim:'#e0b040',pants:'#2a1a10',hat:'wide',hair:'#1a1a1a',skin:'#a87850',eye:'#000',acc:'#e0b040',long:1},{rogue:8}),
 pcaptain:MB('Pirate Admiral',7,240,110,16,11,['strike','smash','roar','pounce'],{coat:'#2a0a14',trim:'#ffd040',pants:'#1a0a0a',hat:'wide',hair:'#2a1a10',skin:'#c08860',eye:'#000',acc:'#ffd040',long:1},{boss:1,drop:[['c_tyrant7',.4],['c_red7',.4]],art:[['axe',.3],['knell',.25],['tinder',.15]]})
});
// rogue Beyonders of Seq 8 drop Seq 8 characteristics (patched in the battle code)
// ---- regions and areas ----
REGIONS.backlund.locs.push(
 {id:'docks2',n:'Backlund Docks',d:'Gang Beyonders, smugglers and things that nest in the warehouses.',pool:['rogue8','insect','shadowfl','smuggler'],cnt:[2,3],scene:'street',dz:8,open:()=>G.flags.docks2,rev:8,rumor:'Dock gangs run Beyonders here. (Madame Rouge knows them, or Sequence 8)'},
 {id:'bridge',n:'The Bridge',d:'Fog on the river. Ravens that eat dreams.',pool:['raven','hedgehog','shadowh'],cnt:[2,3],scene:'street',wmob:{fog:'treant',crimson:'nshadow'},dz:8,open:()=>G.flags.bridge,rev:8,rumor:'Deacon Clement warns about the bridge after dark. (His trust, or Sequence 8)'},
 {id:'ruin',n:'Underground Ruin',d:'Under the city, older than the city. Boss.',boss:['nshadow','mdragon','nshadow'],scene:'sewer',dz:7,open:()=>G.flags.ruin,rev:7,rumor:'Something reflects light far below the sewers. (Mr. Glass\'s last request, or Sequence 7)'});
REGIONS.sea.locs.push(
 {id:'sonia',n:'Sonia Island',d:'An island port. Sirens sing off its rocks.',pool:['siren','serpentb','mutant','pirate'],cnt:[2,3],scene:'deck',dz:8,open:()=>G.flags.sonia,rev:8,rumor:'Vane trades at Sonia Island, when she trusts you. (Vane\'s trust, or Sequence 8)'},
 {id:'stormreef',n:'The Storm Reef',d:'Black water and lightning. Sea creatures of Sequence 7.',pool:['shark','dolphin','elderlavos','abyssfish'],cnt:[2,3],scene:'reef',dz:7,open:()=>G.flags.stormreef,rev:7,rumor:'Only madmen sail to the Storm Reef. (Vane\'s last request, or Sequence 7)'});
REGIONS.bayam={n:'Bayam',d:'A pirate port on the edge of the jungle. Sequence 7 dangers.',x:86,y:56,weather:{rain:16,storm:8,crimson:3},
 locs:[{id:'bayport',n:'Bayam Harbour',d:'Pirate Beyonders and honeyguides that mimic voices.',pool:['pirate8','honeyg','pirate','prowler'],cnt:[2,3],scene:'deck',dz:8},
  {id:'jungle',n:'The Jungle Edge',d:'Panthers, salamanders, roosters at dawn and the odd sphinx.',pool:['panther','salamander','rooster','prowler'],cnt:[2,3],scene:'marsh',wmob:{rain:'sphinx'},dz:7,open:()=>G.flags.jungle,rev:7,rumor:'Cortez says the jungle eats strangers. (His trust, or Sequence 7)'},
  {id:'fortress',n:'Pirate Fortress',d:'The Admiral\'s stronghold. Boss.',boss:['pirate8','pcaptain','pirate8'],scene:'deck',dz:7,open:()=>G.flags.fortress,rumor:'The Admiral\'s fortress. (Cortez\'s last request)'}],
 contacts:['cortez'],town:{sky:'#3a3a30',bld:['#5a4a30','#4a3a2a','#5a4030','#40402a','#4a3828'],port:1}};
Object.assign(ROUTES,{'sea-bayam':{cost:40,n:'Ship from Sonia'},'backlund-bayam':{cost:70,n:'Long sea voyage'},'tingen-bayam':{cost:80,n:'Train and long voyage'}});
const _travel=travel;travel=function(k){if(k==='bayam'&&partySeq()>8){toast('No captain will take you to Bayam until you are at least Sequence 8.');return;}_travel(k);};
MENTORS.bayam=[{id:'jbrawl',n:'Pirate Brawls',stat:'phy',cost:0,gain:1.2},{id:'jrun',n:'Jungle Runs',stat:'spd',cost:0,gain:1.2},{id:'jhaul',n:'Hauling Cargo',stat:'end',cost:-8,gain:1,d:'Pays you 8 soli'},{id:'jshaman',n:'Jungle Shaman',stat:'spi',cost:20,gain:1.4},{id:'jcards',n:'High-Stakes Cards',stat:'mnd',cost:10,gain:1.2}];
// ---- people ----
REGIONS.backlund.contacts.push('clement','rouge');
Object.assign(CONTACTS,{
 clement:{n:'Deacon Clement',role:'Church of the Eternal Blazing Sun, Backlund',meet:'He hands out bread at the church steps and asks too many questions.',req:()=>(G.wr.backlund||0)>=2,hint:'A deacon of the Sun church looks for brave helpers. (Win 2 fights in Backlund.)',offers:[]},
 rouge:{n:'Madame Rouge',role:'Club owner, Backlund Docks',meet:'She owns a dockside club, and knows which of her guests carry knives.',req:()=>(G.wr.backlund||0)>=3,hint:'A club owner on the docks deals in secrets. (Win 3 fights in Backlund.)',offers:[]},
 cortez:{n:'Cortez',role:'Quartermaster, Bayam',meet:'One-eyed, cheerful, and armed. He keeps the books for three pirate crews.',req:()=>true,hint:'Every pirate in Bayam owes Cortez money.',offers:[]}
});
Object.assign(PEOPLE,{
 clement:{at:'bar',look:{coat:'#e8e2d4',trim:'#c9a24a',hat:'none',hair:'#8a6a3a',skin:'#f0d0b0',long:1,robe:1},likes:['sunflower','brilliance','soil'],
  bio:['A young deacon of the Sun church, earnest and tired.','He fights the undead under the city himself, against orders.','The Church has a Bard\'s formula. He might share it with someone who has earned it.'],
  svc:[{t:2,kind:'formula',f:'sun9',price:30},{t:4,kind:'formula',f:'sun8',price:70}]},
 rouge:{at:'bar',look:{coat:'#6a1a2a',trim:'#e0a0b0',hat:'veil',hair:'#1a1014',skin:'#e2c4a6',long:1,fem:1,hs:'updo'},likes:['shadowroot','mbflower','rose'],
  bio:['She owns the Red Lantern, a club where nobody uses their real name.','Some of her girls are Assassins. All of them are dangerous.','She answers to a sect that worships a Demoness.'],
  svc:[{t:2,kind:'formula',f:'dem9',price:30},{t:4,kind:'formula',f:'dem8',price:70}]},
 cortez:{at:'bar',look:{coat:'#4a2a1a',trim:'#d0a040',hat:'wide',hair:'#2a1a10',skin:'#a87850',long:1},likes:['sapphire','magmacore','lavos'],
  bio:['Quartermaster for three crews. He loves numbers and hates the Admiral.','He sells "lost" cargo out of a warehouse in the harbour.','He wants the Admiral dead and his own captain in the fortress.'],
  svc:[{t:1,kind:'unlock',id:'market_bayam'}]}
});
VENUES.market_bayam={n:'Cortez\'s Warehouse',region:'bayam',kind:'market',host:'Cortez',say:['"Lost cargo. Very lost. Don\'t ask who lost it."','"Seventh-Sequence goods, for seventh-Sequence people."'],
 pool:{magmacore:120,eldersfruit:140,meteor:110,brilliance:90,radiance:150,agate:150,sunflower:70,axe:560,knell:320,brooch:420,c_tyrant7:600},formulas:{fool7:180,red7:180,vis7:180,tyrant7:180,dark7:180,door7:180,error7:180,sun7:200,dem7:200}};
VENUES.gather_backlund.pool={...VENUES.gather_backlund.pool,eldersfruit:150,sunflower:60,shadowroot:70,meteor:120};
Object.assign(VENUES.gather_backlund.formulas,{sun8:70,dem8:70,fool7:200,red7:200,vis7:200,tyrant7:200,dark7:200,door7:200,error7:200});
Object.assign(QUESTS,{
 c1:{by:'clement',t:0,n:'Restless under the church',d:'"Spirit Eaters in the sewers. They are drawn to the dying."',need:{kind:'kill',mob:'spiriteater',n:2},rw:{money:20,tp:3}},
 c2:{by:'clement',t:1,n:'The bridge at night',d:'"People vanish on the bridge. Ravens circle it at dawn."',need:{kind:'win',loc:'bridge',n:2},pre:'bridge',rw:{money:30,tp:3,mat:'sunflower'},note:'Opens the Bridge.'},
 c3:{by:'clement',t:3,n:'Holy work',d:'"Burn what walks under the city."',need:{kind:'kill',mob:'nshadow',n:2},rw:{money:60,tp:4,item:'emblem'}},
 ro1:{by:'rouge',t:0,n:'A debt collected',d:'"A gang Beyonder owes me. Remind him."',need:{kind:'kill',mob:'rogue8',n:1},pre:'docks2',rw:{money:30,tp:3},note:'Opens the Backlund Docks.'},
 ro2:{by:'rouge',t:1,n:'Poison flowers',d:'"Bring me the roots. I have uses for them."',need:{kind:'mat',mat:'shadowroot',n:1},rw:{money:24,tp:3}},
 ro3:{by:'rouge',t:3,n:'The nest',d:'"Clear the insect colony out of my warehouse."',need:{kind:'kill',mob:'insect',n:3},rw:{money:50,tp:4,item:'puppet'}},
 g3:{by:'glass',t:2,n:'What lies below',d:'"There is a ruin under Backlund. Something guards it. Bring me proof."',need:{kind:'kill',mob:'mdragon',n:1},pre:'ruin',rw:{money:120,tp:4},note:'Opens the Underground Ruin.'},
 v3:{by:'vane',t:2,n:'Sonia run',d:'"Escort me to Sonia Island. Sirens on the rocks."',need:{kind:'win',loc:'sonia',n:2},pre:'sonia',rw:{money:40,tp:3},note:'Opens Sonia Island.'},
 v4:{by:'vane',t:3,n:'The Storm Reef',d:'"My first crew went down at the Storm Reef. Find out what took them."',need:{kind:'win',loc:'stormreef',n:2},pre:'stormreef',rw:{money:80,tp:4,item:'cufflink'},note:'Opens the Storm Reef.'},
 co1:{by:'cortez',t:0,n:'Collections',d:'"Three pirates owe me. Collect, any way you like."',need:{kind:'kill',mob:'pirate8',n:2},rw:{money:50,tp:3}},
 co2:{by:'cortez',t:1,n:'Into the green',d:'"A shipment went missing in the jungle. Go and see."',need:{kind:'win',loc:'jungle',n:2},pre:'jungle',rw:{money:70,tp:3},note:'Opens the Jungle Edge.'},
 co3:{by:'cortez',t:2,n:'The Admiral',d:'"Kill the Admiral. My captain takes the fortress. You take whatever he carried."',need:{kind:'kill',mob:'pcaptain',n:1},pre:'fortress',rw:{money:200,tp:4},note:'Opens the Pirate Fortress.'}
});
QUESTS.v3.t=2;
// ---- acting methods: role-fitting goals, a big digestion boost each ----
const AE=(d,ev,n)=>({d,ev,n});
const ACTS={
 fool:[[AE('Divine for others: use Spirit Vision 4 times','skill:vision',4),AE('Solve 2 investigations','case',2)],[AE('Make foes miss you 4 times','dodge',4),AE('Perform: use Acrobatics 3 times','skill:acro',3)],[AE('Fool death: use Paper Figurine Substitute 3 times','skill:paperfig',3),AE('Win 2 fights without losing any HP','clean',2)]],
 red:[[AE('Hunt: win 3 fights in the wilds','wild',3),AE('Catch 2 foes in traps','trapped',2)],[AE('Provoke 3 times','skill:provoke',3),AE('Mock 3 foes','skill:mock',3)],[AE('Burn: throw 4 Fireballs','skill:fireball',4),AE('Win a boss fight','boss',1)]],
 vis:[[AE('Watch people: Observe 4 times','skill:observe',4),AE('Read the papers 3 times','read',3)],[AE('Read minds 3 times','skill:readmind',3),AE('Visit people 3 times','visit',3)],[AE('Treat: Soothe 3 times','skill:soothe',3),AE('Plant 3 Psychological Cues','skill:cue',3)]],
 tyrant:[[AE('Win 2 fights at sea','sea',2),AE('Work 3 day jobs','job',3)],[AE('Win 2 fights in rain or storm','wet',2),AE('Fury 3 times','skill:fury',3)],[AE('Wander the sea: win 3 fights at sea','sea',3),AE('Call Rain twice','skill:callrain',2)]],
 dark:[[AE('Keep watch: Night Watch 3 times','skill:nightwatch',3),AE('Win 2 fights in fog','fog',2)],[AE('Sing 3 Lullabies','skill:lullaby',3),AE('Calming Verse 3 times','skill:verse',3)],[AE('Walk into 3 dreams','skill:dreaminv',3),AE('Put 4 undead to rest','undead',4)]],
 door:[[AE('Open 3 doors','skill:opendoor',3),AE('Slip through 3 walls','skill:slip',3)],[AE('Perform tricks: Flash 3 times','skill:flash',3),AE('Electric Shock 4 times','skill:spark',4)],[AE('Read the stars 3 times','skill:astro',3),AE('Use the Crystal Ball 3 times','skill:crystalball',3)]],
 error:[[AE('Steal: Pilfer 4 times','skill:pilfer',4),AE('Investigate twice','case',2)],[AE('Deceive 3 times','skill:deceive',3),AE('Silver Tongue 3 times','skill:silver',3)],[AE('Decrypt 3 times','skill:decrypt',3),AE('Solve 3 investigations','case',3)]],
 sun:[[AE('Sing the Song of Courage 3 times','skill:courage',3),AE('Sing 3 Hymns','skill:hymn',3)],[AE('Bless with Holy Water 3 times','skill:holywater',3),AE('Destroy 4 undead','undead',4)],[AE('Swear the Holy Oath 3 times','skill:holyoath',3),AE('Summon Holy Light 3 times','skill:sunlight',3)]],
 dem:[[AE('Assassinate: win 2 fights without losing HP','clean',2),AE('Land 4 Mighty Blows','skill:mightyblow',4)],[AE('Instigate 3 times','skill:instigate',3),AE('Sow Discord 3 times','skill:discord',3)],[AE('Burn with Black Flames 4 times','skill:blackflame',4),AE('Freeze 3 foes','skill:frost',3)]]
};
function actsOf(m){return m.path&&!m.merc?ACTS[m.path][9-m.seq]||[]:[];}
function actRec(m){G.acting=G.acting||{};let r=G.acting[m.id];if(!r||r.seq!==m.seq||r.path!==m.path)r=G.acting[m.id]={seq:m.seq,path:m.path,c:{},done:{}};return r;}
function actEv(m,ev,n=1){if(!m||m.merc||!m.path||!G)return;const r=actRec(m);actsOf(m).forEach((a,i)=>{if(r.done[i]||a.ev!==ev)return;r.c[i]=(r.c[i]||0)+n;if(r.c[i]>=a.n){r.done[i]=1;const d=digest(m,m.seq<=6?30:m.seq===7?25:20);setTimeout(()=>toast(`<b>${m.name} acts the part</b>: ${a.d}. Digestion +${Math.round(d)}%.`),400);}});}
function actBlock(m){const A=actsOf(m);if(!A.length)return '';const r=actRec(m);
 return `<div style="margin-top:8px"><div class="small" style="color:#c9a24a">Acting the ${seqName(m)}</div>${A.map((a,i)=>`<div class="small" style="color:${r.done[i]?'#8ff0a0':'#c8c0b8'}">${r.done[i]?'✓':'·'} ${a.d} ${r.done[i]?'':`(${Math.min(r.c[i]||0,a.n)}/${a.n})`}</div>`).join('')}</div>`;}
const _statBlock=statBlock;statBlock=m=>_statBlock(m)+actBlock(m);
for(const [fn,ev] of [['dayJob','job'],['readPapers','read']]){const o=window[fn];window[fn]=function(){const had=cdLeft(ev==='job'?'job':'read');o();if(!had)G.party.forEach(m=>actEv(m,ev));save();};}
const _resolve=resolveCase;resolveCase=function(i){G.party.forEach(m=>actEv(m,'case'));_resolve(i);};
const _visit=visit;visit=function(k){if(!cdLeft('visit:'+k))G.party.forEach(m=>actEv(m,'visit'));_visit(k);};
const _v9Win=v9Win;v9Win=function(){_v9Win();const reg=G.region,wild=['marsh','woods','jungle'].includes(B.loc.id);
 for(const p of Object.values(B.P)){const m=p.m;if(m.merc)continue;actEv(m,'win');if(reg==='sea')actEv(m,'sea');if(wild)actEv(m,'wild');if(weather!=='clear'||B.loc.foggy)actEv(m,'fog');if(weather==='rain'||weather==='storm'||weather==='fog')actEv(m,'wet');if(B.loc.boss)actEv(m,'boss');if(!p.took.hp)actEv(m,'clean');
  const und=Object.values(B.E).filter(e=>e.hp<=0&&MOBS[e.id].undead).length;if(und)actEv(m,'undead',und);}};
// ---- battle: frenzy, cue, substitute, rain, dream, decrypt ----
async function frenzyAct(k){const e=B.E[k];if(--e.fx.frenzy<=0)delete e.fx.frenzy;const others=aliveE().filter(x=>x!==k);if(!others.length)return false;const t2=rand(others),src=U[k];
 num(k,'Frenzied!',STATUS.frenzy.c);await wait(300);melee(src,U[t2],'knife');queue(t2,[{h:Math.round(e.atk*1.2),el:'phys',sub:'frenzy'}]);await wait(1000);return true;}
const _v9Round=v9Round;v9Round=function(){_v9Round();for(const [k,e] of Object.entries(B.E))if(e.fx.cue&&e.hp>0){if(--e.fx.cue<=0){delete e.fx.cue;e.fx.panic=1;num(k,'The cue fires',STATUS.cue.c);fx2({k:'pix',r:'bang',pal:{k:'#7fd0ff'},x:hd(U[k]).x,y:hd(U[k]).y-80,life:40,vy:-.4});}}};
const _custom=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='rain'){const v=playVfx('callrain',src,src,a,[k]);await wait(v.ms*.6);weather='rain';banner('Rain','#c8d0e0');await wait(v.ms*.4);p.fx.rage=Math.max(p.fx.rage||0,2);num(k,'Rage',STATUS.rage.c);return 'done';}
 if(a.custom==='dream'){const E=B.E[tg],asleep=!!E.fx.panic;const h=mkHits(a.hit,tg,k)[0];if(asleep&&h.m){h.m*=2;h.sub=(h.sub?h.sub+' ':'')+'×2 asleep';}const v=playVfx('dreaminv',src,dst,a,[tg]);at(v.impact[0],()=>{if(B&&!B.over)applyHit(tg,h);});await wait(v.ms);return 'done';}
 if(a.custom==='decrypt'){const E=B.E[tg];const v=playVfx('decrypt',src,dst,a,[tg]);await wait(v.ms);const took=Object.keys(E.fx).filter(s=>['ward','rage','enraged','sense','guard','trap'].includes(s)&&s!=='trap');for(const s of took)delete E.fx[s];E.fx.exposed=Math.max(E.fx.exposed||0,2);E.fx.revealed=Math.max(E.fx.revealed||0,1);
  num(tg,took.length?`Decoded: ${took.map(s=>STATUS[s].n).join(', ')}`:'Decoded','#e0e0a0');num(tg,'Exposed',STATUS.exposed.c);return 'done';}
 return _custom(a,k,tg,src,dst,tgs);};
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

// ======================= v9 part 2 VFX: Seq 7, Sun, Demoness (all pixel-snapped) =======================
Object.assign(PIX,{
 note:["..kk","..kw","..k.","..k.","kkk.","kwk.","kk.."],
 paperman:["..kkk..",".kwwwk.","..kwk..","kkwwwkk","kwwwwwk","..kwk..",".kw.wk.",".kw.wk.","kk...kk"],
 crystal:["..kkkk..",".kwccck.","kwccccck","kccccbck","kcccbbck","kccbbbck",".kcbbbk.","..kkkk..",".kaaaak.","kaaaaaak"],
 dagger:["......kk",".....kwk","....kwk.","...kwk..","kkkwk...",".kak....","kak.....","kk......"],
 mask:[".kkkkkk.","kwwwwwwk","kwkwwkwk","kwwwwwwk","kwwkkwwk",".kwwwwk.","..kkkk.."],
 snow:["..k..","k.k.k",".kwk.","kwwwk",".kwk.","k.k.k","..k.."]
});
const _fx3b=fx3;
fx3=function(p,k){switch(p.k){
 // projectile with a palette and a short trail
 case 'orb':{const e=Math.min(1,k/(p.at||.6)),x=p.x0+(p.x1-p.x0)*e,y=p.y0+(p.y1-p.y0)*e-Math.sin(e*Math.PI)*(p.arc||0);if(e>=1)break;const C=p.pal,r=p.r||3;
  for(let s=1;s<6;s++){const q=Math.max(0,e-s*.04),tx=p.x0+(p.x1-p.x0)*q,ty=p.y0+(p.y1-p.y0)*q-Math.sin(q*Math.PI)*(p.arc||0);R(tx+(Math.random()-.5)*4,ty+(Math.random()-.5)*4,s<3?C[1]:C[2],s<3?2:1,s<3?2:1);}
  for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const d=Math.hypot(i,j);if(d<=r)R(x+i*PX,y+j*PX,d<r*.4?C[0]:d<r*.75?C[1]:C[2]);}break;}
 // recolourable flame column (black flames, holy fire)
 case 'flame2':{const u=p.u;if(!u)break;const C=p.pal,W_=p.w||40,H_=(p.h||110)*(k<.2?k/.2:k>.8?(1-k)/.2:1);for(let i=0;i<8;i++){const x=u.x-W_+i*(W_*2/7),hh=H_*(.5+.5*Math.abs(Math.sin(t*7+i*1.9)));
  for(let yy=0;yy<hh;yy+=PX){const q=yy/hh,c=q<.35?C[0]:q<.7?C[1]:C[2];if((yy/PX+i+p.f)%3!==0||q>.8)R(x+Math.sin(t*9+yy*.05+i)*6*q,u.y-yy,c);}}break;}
 // a wall of fire sweeping across the line
 case 'firewall':{const sx=p.x0+(p.x1-p.x0)*Math.min(1,k*1.6),fade=k>.75?(k-.75)/.25:0;for(let x=p.x0;x<=sx;x+=PX*2){const hh=(70+40*Math.abs(Math.sin(x*.05+t*8)))*(1-fade);
  for(let yy=0;yy<hh;yy+=PX){const q=yy/hh,c=q<.3?'#c02818':q<.6?'#ff6020':q<.85?'#ffb040':'#fff0a0';if((yy/PX+x/PX+p.f)%3!==0)R(x+Math.sin(t*10+yy*.06)*4*q,p.y-yy,c);}}break;}
 // ice shards bursting from a point
 case 'ice':{const n=10;for(let i=0;i<n;i++){const a=i/n*6.283+.3,L=(18+(i%3)*14)*Math.min(1,k*3),brk=k>.7?(k-.7)/.3:0;for(let s=0;s<L;s+=PX)if(keep(i*10+s,brk))R(p.x+Math.cos(a)*s,p.y+Math.sin(a)*s*.8,s>L-PX*2?'#ffffff':i%2?'#a0d8ff':'#60a0e0');}break;}
 // a lash of water
 case 'whip':{const e=k<.45?k/.45:1,rt=k>.6?(k-.6)/.4:0,n=28;for(let i=0;i<=n*e;i++){const q=i/n,x=p.x0+(p.x1-p.x0)*q,y=p.y0+(p.y1-p.y0)*q-Math.sin(q*Math.PI)*60+Math.sin(q*12-t*14)*8*(1-q);
  if(keep(i,rt)){R(x,y,i%4?'#4a90d0':'#c8e8ff',2,2);if(i%5===0)R(x,y-PX*2,'#ffffff');}}break;}
 // constellation: stars appear then lines join them
 case 'stars':{const pts=p.pts,e=Math.min(1,k*2.2),brk=k>.8?(k-.8)/.2:0;pts.forEach((s,i)=>{if(i/pts.length<=e&&keep(i,brk)){R(s[0],s[1],'#ffffff',2,2);R(s[0]-PX,s[1]+PX/2,'#c9c0ff');R(s[0]+2*PX,s[1]+PX/2,'#c9c0ff');}});
  for(let i=1;i<pts.length;i++)if(i/pts.length<e-.15)pxLine(pts[i-1][0]+PX,pts[i-1][1]+PX,pts[i][0]+PX,pts[i][1]+PX,'#8a80d0',brk);break;}
 // shadow arms rising from the ground and grabbing
 case 'limbs':{const g=k<.4?k/.4:k<.7?1:1-(k-.7)/.3;for(let a=0;a<4;a++){const bx=p.x-30+a*20,hh=(60+a%2*30)*g;for(let yy=0;yy<hh;yy+=PX){const sw=Math.sin(yy*.07+a+t*4)*10*(yy/90);R(bx+sw,p.y-yy,yy>hh-PX*3?'#8a40c0':'#1a0a24',2,1);}
  if(g>.6){const tx=bx+Math.sin(hh*.07+a+t*4)*10*(hh/90);R(tx-PX,p.y-hh-PX,'#1a0a24',1,1);R(tx+2*PX,p.y-hh-PX,'#1a0a24',1,1);}}break;}
 // music notes floating outward
 case 'notes':{for(let i=0;i<(p.n||5);i++){const q=(k+i*.17)%1,x=p.x+Math.sin(i*2.1)*40*q+(p.dir||1)*q*60,y=p.y-q*90;if(q<.95)drawPix(PIX.note,{k:OUT,w:p.col||'#ffe890'},x,y,3);}break;}
 // ring of compressed air
 case 'airring':{const r=6+k*20;for(let i=0;i<16;i++){const a=i/16*6.283;if(keep(i,k))R(p.x+Math.cos(a)*r*.4,p.y+Math.sin(a)*r,'#e8f0ff');}break;}
 default:_fx3b(p,k);}};
const _playVfxB=playVfx;
playVfx=function(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 switch(kind){
 // ---- Magician ----
 case 'paperfig':{anim(src,'cast',60);const hx=handOf(src);fx2({k:'pix',r:'paperman',pal:{k:'#3a3440',w:'#f4efe4'},x:hx.x,y:hx.y-70,life:40,s:4,fadeIn:1});
  at(500,()=>{fx2({k:'ghostcopy',u:src,x:src.x-faceOf(src)*28,y:src.y,life:40});fx2({k:'shock',x:bs.x,y:bs.y,col:'#f4efe4',r0:10,r1:70,life:24,w:2});for(let i=0;i<10;i++)fx2({k:'debris',x:hx.x,y:hx.y-40,vx:(Math.random()-.5)*4,vy:-2-Math.random()*2,life:34,col:'#f4efe4',s:3});});return {ms:1200};}
 case 'airbullet':{anim(src,'shoot',40,{shots:[16]});const hx=handOf(src);fx2({k:'airring',x:hx.x+dr*10,y:hx.y,life:14});
  at(260,()=>{const L=Math.abs(bd.x-hx.x);for(let i=0;i<4;i++)at(i*30,()=>fx2({k:'airring',x:hx.x+dr*L*(i+1)/5,y:hx.y+(bd.y-hx.y)*(i+1)/5,life:12}));fx2({k:'beam',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,col:'#c8e0ff',life:10});});
  at(420,()=>{shakeT=8;fx2({k:'shock',x:bd.x,y:bd.y,col:'#ffffff',r0:4,r1:50,life:16,w:3});fx2({k:'offs',u:dst,keys:[[0,0,0],[.3,dr*16,0],[1,0,0]],life:24});burst(bd.x,bd.y,8,'#e8f0ff',6);});return {ms:1000,impact:[420]};}
 // ---- Pyromaniac ----
 case 'fireball7':{anim(src,'throw',60,{rel:18});const hx=handOf(src);fx2({k:'flamecol',u:{x:hx.x,y:hx.y+10},w:8,h:30,life:18});
  at(300,()=>fx2({k:'orb',x0:hx.x,y0:hx.y-10,x1:bd.x,y1:bd.y,arc:40,r:4,at:.7,pal:['#fff0a0','#ff8020','#a02010'],life:30}));
  at(560,()=>{impactFire(bd.x,bd.y);shakeT=10;fx2({k:'flamecol',u:dst,w:36,h:110,life:36});fx2({k:'shock',x:bd.x,y:dst.y-4,col:'#ff8020',r0:10,r1:110,life:24,w:4,flat:1});});return {ms:1250,impact:[560]};}
 case 'firewall':{anim(src,'cast',80);const e=aliveE().map(k=>U[k]);const x0=Math.min(...e.map(u=>u.x))-80,x1=Math.max(...e.map(u=>u.x))+80,y=Math.max(...e.map(u=>u.y));
  fx2({k:'dim',v:.25,life:80});at(250,()=>fx2({k:'firewall',x0,x1,y,life:80}));at(600,()=>{shakeT=10;flash=.35;flashCol='255,140,60';});return {ms:1600,impact:[650]};}
 // ---- Psychiatrist ----
 case 'frenzy':{anim(src,'mind',60);fx2({k:'glyphs',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,life:36});
  at(600,()=>{fx2({k:'shout',x:h.x,y:h.y,col:'#ff4060',life:30});fx2({k:'offs',u:dst,keys:[[0,0,0],[.25,-6,0],[.5,6,0],[.75,-6,0],[1,0,0]],life:36});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#ff8090',b:'#c00020'},x:h.x,y:h.y-70,life:30,fadeIn:1});});return {ms:1300,impact:[620]};}
 case 'cue':{anim(src,'mind',50);fx2({k:'ribbon',x0:hs.x,y0:hs.y+10,x1:h.x,y1:h.y+10,col:'#7fd0ff',life:44});
  at(700,()=>{fx2({k:'pix',r:'bang',pal:{k:'#7fd0ff'},x:h.x,y:h.y-70,life:30,fadeIn:1});fx2({k:'halo',x:h.x,y:h.y-10,col:'#7fd0ff',life:40});});return {ms:1200};}
 // ---- Seafarer ----
 case 'waterwhip':{anim(src,'throw',50,{rel:14});const hx=handOf(src);fx2({k:'whip',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,life:40});
  at(420,()=>{shakeT=8;fx2({k:'slash',x:bd.x,y:bd.y,life:14,col:'#c8e8ff',a:.6,big:1});for(let i=0;i<14;i++)fx2({k:'drop',x:bd.x,y:bd.y,vy:-3-Math.random()*3,life:30,col:i%2?'#4a90d0':'#c8e8ff'});});return {ms:1100,impact:[420]};}
 case 'callrain':{anim(src,'cast',90);fx2({k:'dim',v:.35,life:90});const hx=handOf(src);for(let i=0;i<3;i++)at(i*160,()=>fx2({k:'shock',x:hx.x,y:hx.y-60,col:'#8ab0d8',r0:10,r1:80,life:24,w:2}));
  at(400,()=>{for(let i=0;i<60;i++)at(Math.random()*500,()=>fx2({k:'drop',x:Math.random()*1056,y:Math.random()*80,vy:6,life:40,col:'#8ab0d8'}));});
  at(700,()=>{flash=.45;flashCol='200,220,255';fx2({k:'bolt',x0:src.x+dr*200,y0:0,x1:src.x+dr*220,y1:src.y,life:10});});return {ms:1400};}
 // ---- Nightmare ----
 case 'dreaminv':{anim(src,'mind',80);fx2({k:'dim',v:.5,life:90});fx2({k:'fade',u:src,life:30});
  at(300,()=>fx2({k:'rift',x:h.x,y:h.y-10,h:110,life:60}));at(500,()=>fx2({k:'ghostcopy',u:src,x:dst.x-dr*40,y:dst.y,life:40}));
  at(900,()=>{fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#e0b0ff',b:'#6a2aaa'},x:h.x,y:h.y-80,life:30,fadeIn:1});shakeT=6;fx2({k:'shock',x:h.x,y:h.y,col:'#c080ff',r0:6,r1:80,life:24,w:3});});return {ms:1500,impact:[920]};}
 case 'nightlimb':{anim(src,'curse',60);at(200,()=>fx2({k:'shock',x:dst.x,y:dst.y-4,col:'#4a2a6a',r0:10,r1:80,life:24,w:3,flat:1}));
  at(300,()=>fx2({k:'limbs',x:dst.x,y:dst.y,life:60}));at(650,()=>{shakeT=8;fx2({k:'offs',u:dst,keys:[[0,0,0],[.5,0,6],[1,0,0]],shake:[0,1],life:30});});return {ms:1350,impact:[650]};}
 // ---- Astrologer ----
 case 'astro':{anim(src,'cast',90);fx2({k:'dim',v:.5,life:90});const pts=Array.from({length:7},(_,i)=>[Math.round((200+i*90+Math.sin(i*3)*40)/PX)*PX,Math.round((60+Math.cos(i*2.3)*30+i%2*30)/PX)*PX]);
  fx2({k:'stars',pts,life:90});at(800,()=>each(u=>{const b=bodyOf(u);fx2({k:'halo',x:b.x,y:hd(u).y-16,col:'#c9c0ff',life:40});fx2({k:'shield',x:b.x,y:b.y,dir:faceOf(u),life:40});}));return {ms:1600};}
 case 'crystalball':{anim(src,'cast',90);const hx=handOf(src);fx2({k:'pix',r:'crystal',pal:{k:OUT,w:'#ffffff',c:'#a0c8ff',b:'#5a7ac8',a:'#8a6a3a'},x:hx.x,y:hx.y-70,life:70,s:4,fadeIn:1});
  for(let i=0;i<3;i++)at(300+i*150,()=>fx2({k:'shock',x:hx.x,y:hx.y-50,col:'#a0c8ff',r0:6,r1:60,life:20,w:2}));
  at(800,()=>each((u,i)=>at(i*80,()=>{const q=hd(u);fx2({k:'cross',x:bodyOf(u).x,y:bodyOf(u).y,life:36,col:'#a0c8ff'});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#ffffff',b:'#5a7ac8'},x:q.x,y:q.y-70,life:24,fadeIn:1});})));return {ms:1600};}
 // ---- Cryptologist ----
 case 'decrypt':{anim(src,'mind',60);fx2({k:'lens',x:bd.x,y:bd.y-30,life:50});
  at(300,()=>{for(let i=0;i<8;i++)at(i*50,()=>fx2({k:'glyphs',x0:bd.x+(i%3-1)*20,y0:bd.y-20,x1:bd.x+(i%3-1)*40,y1:bd.y-110,life:20}));});
  at(800,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col:'#e0e0a0',r0:40,r1:4,life:20,w:3});burst(bd.x,bd.y,10,['#e0e0a0','#ffffff']);});return {ms:1300};}
 case 'superobs':{anim(src,'mind',70);fx2({k:'dim',v:.3,life:70});each((u,i)=>at(i*120,()=>{const b=bodyOf(u);fx2({k:'lens',x:b.x,y:b.y-30,life:40});at(500,()=>fx2({k:'cross',x:b.x,y:b.y,life:36,col:'#ff7050'}));}));return {ms:1500};}
 // ---- Sun ----
 case 'courage':{anim(src,'cast',100);const hx=handOf(src);fx2({k:'notes',x:hs.x,y:hs.y,dir:dr,n:6,col:'#ffd060',life:90});
  for(let i=0;i<3;i++)at(200+i*250,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:'#ffd060',r0:10,r1:200,life:30,w:2,flat:1}));
  at(800,()=>each(u=>{fx2({k:'flame2',u,w:22,h:60,pal:['#c08020','#ffd060','#fff0c0'],life:30});}));return {ms:1500};}
 case 'hymn':{anim(src,'cast',100);fx2({k:'notes',x:hs.x,y:hs.y,dir:dr,n:5,col:'#fff0c0',life:90});fx2({k:'pix',r:'sunsig',pal:{k:'#f0c040',w:'#ffffff'},x:hs.x,y:hs.y-60,life:40,s:3,fadeIn:1});
  at(700,()=>each(u=>{const q=hd(u);fx2({k:'halo',x:q.x,y:q.y-16,col:'#ffe890',life:50});for(let i=0;i<4;i++)fx2({k:'ember',x:q.x,y:q.y+40,vx:(Math.random()-.5)*2,vy:-1.4,life:34,col:'#ffe890'});}));return {ms:1400};}
 case 'lightburst':{anim(src,'cast',80);const hx=handOf(src);fx2({k:'pix',r:'sunsig',pal:{k:'#f0c040',w:'#ffffff'},x:hx.x,y:hx.y-60,life:30,s:4,fadeIn:1});
  at(450,()=>{flash=.6;flashCol='255,235,170';each((u,i)=>at(i*70,()=>{const b=bodyOf(u);fx2({k:'orb',x0:hx.x,y0:hx.y-40,x1:b.x,y1:b.y,r:2,at:.6,pal:['#ffffff','#ffe060','#f0a020'],life:16});
   at(140,()=>{fx2({k:'flame2',u,w:28,h:80,pal:['#f0a020','#ffe060','#ffffff'],life:30});fx2({k:'star',x:b.x,y:b.y,col:'#ffe060',life:16});});}));});return {ms:1400,impact:[650]};}
 case 'holywater':{anim(src,'cast',80);const hx=handOf(src);fx2({k:'pix',r:'bottle',pal:{k:OUT,a:'#c8e8ff',b:'#80b0e0',c:'#ffffff'},x:hx.x,y:hx.y-60,life:40,s:4,fadeIn:1});
  at(500,()=>each(u=>{const q=hd(u);for(let i=0;i<10;i++)fx2({k:'drop',x:q.x+(Math.random()-.5)*40,y:q.y-60-Math.random()*30,vy:1,life:30,col:i%2?'#c8e8ff':'#ffffff'});at(300,()=>fx2({k:'halo',x:q.x,y:q.y-16,col:'#c8e8ff',life:40}));}));return {ms:1350};}
 case 'holyoath':{anim(src,'cast',80);fx2({k:'skyray',x:src.x,y:src.y,w:40,life:60});at(400,()=>{flash=.4;flashCol='255,235,170';fx2({k:'flame2',u:src,w:30,h:110,pal:['#f0a020','#ffe060','#ffffff'],life:40});fx2({k:'shield',x:bs.x,y:bs.y,dir:faceOf(src),life:50});});return {ms:1300};}
 // ---- Demoness ----
 case 'mightyblow':{fx2({k:'fade',u:src,life:16});fx2({k:'offs',u:src,keys:[[0,0,0],[.35,D-dr*70,0],[.75,D-dr*70,0],[1,0,0]],life:60});
  at(300,()=>fx2({k:'ghostcopy',u:src,x:dst.x-dr*50,y:dst.y,life:16}));
  at(420,()=>{shakeT=12;flash=.3;flashCol='255,200,230';fx2({k:'pix',r:'dagger',pal:{k:OUT,w:'#ffffff',a:'#6a2a5a'},x:bd.x-dr*10,y:bd.y-30,life:14,s:5,flip:dr<0});fx2({k:'slash',x:bd.x,y:bd.y,life:16,col:'#ff80c0',a:-.9,big:1});at(60,()=>fx2({k:'slash',x:bd.x,y:bd.y,life:14,col:'#ffffff',a:.9,big:1}));impact(bd.x,bd.y,'#ff80c0');});return {ms:1350,impact:[440]};}
 case 'shadowhide':{anim(src,'cast',40);for(let i=0;i<14;i++)fx2({k:'ember',x:bs.x+(Math.random()-.5)*40,y:src.y-Math.random()*120,vx:(Math.random()-.5),vy:-.5,life:40,col:i%2?'#2a1a3a':'#6a3a8a'});
  at(250,()=>{fx2({k:'fade',u:src,life:60});fx2({k:'shock',x:src.x,y:src.y-4,col:'#3a1a4a',r0:50,r1:10,life:24,w:3,flat:1});});return {ms:1100};}
 case 'instigate':{anim(src,'mind',50);fx2({k:'pix',r:'mask',pal:{k:OUT,w:'#f0d0e0'},x:hs.x+dr*30,y:hs.y-30,life:40,s:3,fadeIn:1});fx2({k:'ribbon',x0:hs.x+dr*20,y0:hs.y+20,x1:h.x,y1:h.y+20,col:'#c050a0',life:44});
  at(750,()=>{fx2({k:'shout',x:h.x,y:h.y,col:'#ff4060',life:30});const o=aliveE().filter(x=>U[x]!==dst)[0];if(o)fx2({k:'beam',x0:h.x,y0:h.y+20,x1:hd(U[o]).x,y1:hd(U[o]).y+20,col:'#ff4060',life:20});});return {ms:1300,impact:[760]};}
 case 'discord':{anim(src,'mind',60);fx2({k:'dim',v:.3,life:70});fx2({k:'pix',r:'mask',pal:{k:OUT,w:'#f0d0e0'},x:hs.x,y:hs.y-70,life:50,s:4,fadeIn:1});
  at(500,()=>{const e=aliveE().map(k=>U[k]);for(let i=1;i<e.length;i++)fx2({k:'chainarc',x0:hd(e[i-1]).x,y0:hd(e[i-1]).y+20,x1:hd(e[i]).x,y1:hd(e[i]).y+20,col:'#c050a0',life:40});
   each(u=>fx2({k:'shout',x:hd(u).x,y:hd(u).y,col:'#c050a0',life:24}));});return {ms:1400,impact:[700]};}
 case 'blackflame':{anim(src,'throw',60,{rel:18});const hx=handOf(src);fx2({k:'flame2',u:{x:hx.x,y:hx.y+10},w:8,h:30,pal:['#0a0610','#3a1a4a','#a040c0'],life:20});
  at(300,()=>fx2({k:'orb',x0:hx.x,y0:hx.y-10,x1:bd.x,y1:bd.y,arc:30,r:4,at:.7,pal:['#e0a0ff','#3a1a4a','#0a0610'],life:30}));
  at(560,()=>{shakeT=10;fx2({k:'flame2',u:dst,w:36,h:120,pal:['#0a0610','#3a1a4a','#c060e0'],life:44});fx2({k:'shock',x:bd.x,y:dst.y-4,col:'#6a2a8a',r0:10,r1:110,life:24,w:4,flat:1});burst(bd.x,bd.y,10,['#c060e0','#0a0610']);});return {ms:1350,impact:[560]};}
 case 'frost':{anim(src,'cast',60);const hx=handOf(src);for(let i=0;i<8;i++)at(i*30,()=>fx2({k:'pix',r:'snow',pal:{k:'#a0d8ff',w:'#ffffff'},x:hx.x+dr*i*20,y:hx.y-10-i*4,life:24,s:3}));
  at(380,()=>{fx2({k:'beam',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,col:'#a0d8ff',life:14});});at(500,()=>{shakeT=6;fx2({k:'ice',x:bd.x,y:bd.y,life:40});flash=.3;flashCol='200,230,255';fx2({k:'offs',u:dst,keys:[[0,0,0],[1,0,0]],shake:[0,1],life:30});});return {ms:1200,impact:[520]};}
 }
 return _playVfxB(kind,src,dst,a,tgs);};


// creator: group the controls (body and face, then hair, then clothes)
const _pCreate3=pCreate;
pCreate=function(){const h=_pCreate3();const re=/<h3>([^<]*)<\/h3>/g,idx=[];let m;while((m=re.exec(h)))idx.push([m.index,m[1]]);
 const want=['Body','Skin','Hair style','Hair','Hat','Coat','Dress','Trim','Outfit','Coat length'];const segs={};let first=-1,last=-1;
 for(let i=0;i<idx.length;i++){const [at,n]=idx[i];if(!want.includes(n))continue;const end=i+1<idx.length?idx[i+1][0]:h.length;if(segs[n])continue;
  if(i+1<idx.length&&!want.includes(idx[i+1][1])&&idx[i+1][1]!=='Starting weapon')continue;segs[n]=h.slice(at,end);if(first<0)first=at;last=end;}
 if(first<0)return h;const mid=h.slice(first,last);if(want.some(n=>segs[n]&&!mid.includes(segs[n])))return h;
 const labels={'Hair':'Hair colour','Coat':'Coat colour','Dress':'Dress colour','Trim':'Trim colour'};
 const body=want.filter(n=>segs[n]).map(n=>segs[n].replace(`<h3>${n}</h3>`,`<h3>${labels[n]||n}</h3>`)).join('');
 return h.slice(0,first)+body+h.slice(last);};


// Jack of All Trades card icon
ICONS.cards=p=>({c:[Cp([6,5],[6,11],3,3,'#8a8494',{flat:1}),Cp([10,5],[10,11],3,3,'#f0ece0',{lit:.15})],dots:[[10,6,'#c03040'],[9,8,'#c03040'],[11,8,'#c03040'],[10,9,'#c03040'],[10,11,'#c03040']]});
UI_IC.cards=['cards',{}];

// debug helpers
function dbgSeq(m,path,seq){m.path=path;m.seq=seq;m.dig=0;const c=capsOf(m);for(const k in STATS)m.st[k]=Math.max(m.st[k],Math.floor(c[k]*.7*10)/10);
 if(path==='dem'&&seq<=7&&!m.look.fem){m.look.fem=1;m.look.hs='long';}m.slots=[];autoSlot(m);G.kp=G.kp||{};G.kp[path]=1;}
function dbgQuests(){for(const [id,q] of Object.entries(G.q||{}))if(q.st==='active'){const Q=QUESTS[id],n=Q.need;
 const need=n.n-qCount(id);if(need<=0)continue;if(n.kind==='kill')G.kills[n.mob]=(G.kills[n.mob]||0)+need;else if(n.kind==='win')G.locw[n.loc]=(G.locw[n.loc]||0)+need;else if(n.kind==='mat')addMat(n.mat,need);else if(n.kind==='job')q.prog=(q.prog||0)+need;}}


// ---- settings and bottom notifications (replace the victory window) ----
const SETK='btf_settings';let SET=Object.assign({note:4,winNotes:1,gains:1},JSON.parse(localStorage.getItem(SETK)||'{}'));
function setSet(k,v){SET[k]=v;localStorage.setItem(SETK,JSON.stringify(SET));page('settings');}
function noteBox(){let b=$('notes');if(!b){b=document.createElement('div');b.id='notes';b.style.cssText='position:fixed;bottom:16px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;gap:6px;align-items:center;z-index:40;pointer-events:none';document.body.appendChild(b);}return b;}
toast=function(msg,ms){const d=document.createElement('div');d.innerHTML=msg;d.style.cssText='background:#17131cee;border:1px solid #c9a24a;padding:8px 16px;color:#e8e2d4;max-width:640px;font-size:14px;transition:opacity .4s;pointer-events:auto;cursor:pointer';d.onclick=()=>d.remove();
 const b=noteBox();b.appendChild(d);while(b.children.length>5)b.firstChild.remove();setTimeout(()=>{d.style.opacity=0;setTimeout(()=>d.remove(),400);},ms||SET.note*1000);};
function winNote(lines){setTimeout(()=>{page('explore');if(!SET.winNotes)return;const loot=[...Object.entries(B.loot.mats).map(([m,n])=>`${matIcon(m,14)} ${MATS[m].n}${n>1?' ×'+n:''}`),...B.loot.items.map(i=>`<span style="color:${RAR[ITEMS[i].r||0].c}">${ITEMS[i].n}</span>`)];
 toast(`<b style="color:#c9a24a">Victory</b> · +${cash(B.loot.money)}${loot.length?' · '+loot.join(' · '):''}`);if(SET.gains)lines.forEach((l,i)=>setTimeout(()=>toast(l),150*(i+1)));},900);}
function lossNote(lost){setTimeout(()=>{page('explore');toast(`<b style="color:#e8a49a">Defeated</b> · You wake up somewhere safe, pockets lighter · −${cash(lost)}`);},1200);}
function pSettings(){const opt=(k,v,t)=>`<span class="opt ${SET[k]===v?'on':''}" onclick="setSet('${k}',${v})">${t}</span>`;
 return `<h2>Settings</h2><div class="box" style="max-width:560px"><h3>Notifications last</h3>${[2,3,4,6,8].map(n=>opt('note',n,n+' s')).join('')}
 <h3 style="margin-top:12px">After a won fight</h3>${opt('winNotes',1,'show loot')}${opt('winNotes',0,'hide')}
 <h3 style="margin-top:12px">Stat gains after a fight</h3>${opt('gains',1,'show')}${opt('gains',0,'hide')}
 <p class="small" style="margin-top:12px">Click a notification to close it early.</p><button style="margin-top:8px" onclick="toast('This is how long a notification stays.')">Test</button></div>`;}


// smooth tooltips
let TIPT=0;function tipShow(){clearTimeout(TIPT);if(tip.style.display!=='block'){tip.style.display='block';tip.classList.remove('show');void tip.offsetWidth;}tip.classList.add('show');}
function tipHide(){if(!tip.classList.contains('show')&&tip.style.display==='none')return;tip.classList.remove('show');clearTimeout(TIPT);TIPT=setTimeout(()=>{if(!tip.classList.contains('show'))tip.style.display='none';},160);}
addEventListener('resize',()=>fitStage());matchMedia&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener?.('change',()=>fitStage());

// ======================= v10: balance, lineup, contracts, duels, discovery, save slots, Loen map, town =======================
// ---------- sequence power: each Sequence multiplies HP, Mind and damage ----------
const PWR={10:1,9:1.2,8:1.6,7:2.3,6:3.2};
function pw(s){return PWR[Math.max(6,Math.min(10,s|0))]||1;}
const _derivedV10=derived;derived=function(m){const d=_derivedV10(m),f=m.merc?1:pw(seqOf(m));d.hp=Math.round(d.hp*f);d.mind=Math.round(d.mind*f);d.pow=f;return d;};
// hired muscle is ordinary people: no better than a fit human
Object.assign(MERCS.thug.st,{phy:5,end:4,mnd:3,spi:0,spd:3});MERCS.thug.body='wool';
Object.assign(MERCS.deckhand.st,{phy:5,end:4,mnd:4,spi:0,spd:5});
Object.assign(MERCS.marksman.st,{phy:4,end:3,mnd:4,spi:0,spd:5});
// the Berserk Sea is the most violent water in the world
REGIONS.sea.pow=1.25;REGIONS.sea.d='The most violent sea in the world. Storms, pirates and worse below. Sequence 8 and up.';
for(const l of REGIONS.sea.locs)if(l.dz!=null&&l.dz>8)l.dz=8;
REGIONS.bayam.d='A pirate port on the Rorsted Archipelago, at the edge of the jungle. Sequence 8 and up.';
const _travelV10=travel;travel=function(k){if(k==='sea'&&partySeq()>8){toast('No captain sails the Berserk Sea with ordinary people aboard. (Sequence 8 or better)');return;}_travelV10(k);};

// ---------- discovery: potions and Sequences stay hidden until you learn they exist ----------
function knowsPot(){return !!G&&(G.party.some(m=>m.path)||Object.keys(G.formulas||{}).length>0||PK.some(k=>G.kp&&G.kp[k]));}
const _seqLabelV10=seqLabel;seqLabel=function(m){if(!m.merc&&!m.path)return 'Mundane';return _seqLabelV10(m);};
const _pPotionV10=pPotion;pPotion=function(){if(!knowsPot()){TAB='party';return pParty();}return _pPotionV10();};

// ---------- encounter tracking for the Index ----------
function markSeen(){if(!G||!B)return;G.sw=G.sw||{};G.sx=G.sx||{};G.sw[weather]=1;
 for(const s of [...Object.values(B.P),...Object.values(B.E)])for(const k in s.fx||{})if(STATUS[k])G.sx[k]=1;}
const _nextTurnV10=nextTurn;nextTurn=function(){markSeen();return _nextTurnV10.apply(this,arguments);};
const _endRoundV10=endRound;endRound=function(){markSeen();return _endRoundV10.apply(this,arguments);};
const _pIndexV10=pIndex;pIndex=function(){
 if(IDX!=='weather'&&IDX!=='status'){let h=_pIndexV10();
  if(IDX==='stats'&&knowsPot())h=h.replace('<div class="box"><b>Money</b>',`<div class="box"><b>Sequence power</b><p class="small">Each Sequence multiplies HP, Mind and all damage: Mundane ×1 · Seq 9 ×${PWR[9]} · Seq 8 ×${PWR[8]} · Seq 7 ×${PWR[7]}. Strength adds more to physical hits, Spirit more to mystical ones.</p></div><div class="box"><b>Money</b>`);
  if(IDX==='stats'&&!knowsPot())h=h.replace(/<div class="box"><b>Caps, digestion, birth traits<\/b>.*?<\/div>/,'<div class="box"><b>Limits</b><p class="small">Ordinary people are capped at 5 (Spirit 0). Training raises you to that cap and no further.</p></div>');
  return h;}
 const cur=IDX;IDX='__';let h=_pIndexV10();IDX=cur;h=h.replace(`class="opt " onclick="IDX='${cur}'`,`class="opt on" onclick="IDX='${cur}'`);
 const sw=G.sw||{},sx=G.sx||{};let body;
 if(cur==='weather'){const ws=Object.entries(WEATHER).filter(([k])=>k==='clear'||sw[k]);
  body=`<div class="grid3">${ws.map(([k,w])=>`<div class="box"><b>${w.n}</b><p class="small">${w.d||'No effects. The default.'}</p><p class="small">${Object.values(REGIONS).filter(r=>r.weather[k]).map(r=>`${r.n} ${r.weather[k]}%`).join(' · ')}</p></div>`).join('')}</div><p class="small" style="margin-top:8px">${Object.keys(WEATHER).length-ws.length} kinds of weather you have never fought in.</p>`;}
 else{const ss=Object.entries(STATUS).filter(([k])=>sx[k]);
  body=`<div class="grid3">${ss.map(([k,s])=>`<div class="box"><span class="ic" style="border-color:${s.c};color:${s.c}">${s.g}</span> ${s.n}<p class="small">${s.d}</p></div>`).join('')}
  <div class="box"><b>Damage numbers</b><p class="small"><span style="color:${EL.phys}">Physical</span> · <span style="color:${EL.mind}">Mind</span> · <span style="color:${EL.spirit}">Spirit</span> · <span style="color:${EL.heal}">Heal</span>. The grey line lists modifiers.</p></div></div><p class="small" style="margin-top:8px">${Object.keys(STATUS).length-ss.length} effects you have never seen in a fight.</p>`;}
 return h+body;};

// ---------- active lineup: the roster can be bigger than the 3 who fight ----------
const ROSTER=6;
function actP(){if(!G)return [];if(G.act&&!Array.isArray(G.act))G.act=null;G.act=(G.act||G.party.slice(0,3).map(m=>m.id)).filter((id,i,a)=>a.indexOf(id)===i&&G.party.some(m=>m.id===id)).slice(0,3);
 if(!G.act.length&&G.party.length)G.act=[G.party[0].id];return G.act.map(id=>G.party.find(m=>m.id===id));}
const inLine=m=>actP().includes(m);
function toLine(id){actP();if(G.act.includes(id)){if(G.act.length<=1){toast('Someone has to fight.');return;}G.act=G.act.filter(x=>x!==id);}else{if(G.act.length>=3){toast('The lineup is full (3). Bench someone first.');return;}G.act.push(id);}save();page();}

// ---------- mercenary contracts ----------
function hire(k,n=5){const c=MERCS[k],cost=n>5?c.cost*2:c.cost;if(!can(cost))return;if(G.party.length>=ROSTER){toast(`Your roster is full (${ROSTER}). Dismiss someone first.`);return;}
 G.money-=cost;G.merc++;const m={id:'m'+G.merc,name:`${rand(NAMES)} the ${c.n}`,merc:1,cls:k,weapon:c.weapon,body:c.body,acc:null,art:null,look:{hair:rand(HAIRS),skin:rand(SKINS)},left:n};
 G.party.push(m);actP();if(G.act.length<3)G.act.push(m.id);save();toast(`${c.n} hired for ${n} fights.`);page();}
function hireBtns(k,off){const c=MERCS[k];return `<span style="display:flex;gap:6px"><button ${off||!can(c.cost)||G.party.length>=ROSTER?'disabled':''} onclick="hire('${k}',5)" data-tip="${esc('<b>Short contract</b><div class=small>5 fights</div>')}">5 fights · ${cash(c.cost,12)}</button><button ${off||!can(c.cost*2)||G.party.length>=ROSTER?'disabled':''} onclick="hire('${k}',12)" data-tip="${esc('<b>Long contract</b><div class=small>12 fights</div>')}">12 fights · ${cash(c.cost*2,12)}</button></span>`;}
function tickContracts(){if(!B)return;const gone=[];for(const p of Object.values(B.P)){const m=p.m;if(!m.merc)continue;m.left=(m.left==null?5:m.left)-1;if(m.left<=0)gone.push(m);}
 if(gone.length){G.party=G.party.filter(m=>!gone.includes(m));actP();save();setTimeout(()=>toast(`Contract over: ${gone.map(m=>m.name).join(', ')} ${gone.length>1?'leave':'leaves'} the party.`),1300);}}
const _victoryV10=victory;victory=function(){const r=_victoryV10.apply(this,arguments);tickContracts();duelWon();save();return r;};
const _defeatV10=defeat;defeat=function(){const r=_defeatV10.apply(this,arguments);tickContracts();duelLost();save();return r;};
const _startFightV10=startFight;startFight=function(locId){if(!G.act)actP();return _startFightV10(locId);};

// ---------- parting with an ally: peacefully, or a duel for what they carry ----------
let PW=null;
function partWays(id){const m=G.party.find(x=>x.id===id);if(!m)return;G.party=G.party.filter(x=>x!==m);actP();
 for(const s of ['weapon','body','acc','art'])if(m[s]&&m[s]!=='wool')G.items.push(m[s]);PW=null;save();toast(`${m.name} leaves on good terms and hands back the gear you lent.`);page();}
function duel(id){const m=G.party.find(x=>x.id===id);if(!m)return;const d=derived(m),s=statsOf(m),sq=seqOf(m),f=pw(sq),key='duel_'+m.id;
 const w=ITEMS[m.weapon]||{};const mind=['curse','wail','ink'].filter(x=>MOVES[x]);
 MOBS[key]={n:m.name,seq:sq,hp:Math.round(d.hp/f),mind:Math.round(d.mind/f),atk:Math.round((5+s.phy*.7+s.spi*.35)*10)/10,spd:Math.round(d.spd/2+4),boss:1,gold:2,
  moves:['strike','strike',...(m.path&&mind.length?[mind[0]]:[])],look:(()=>{const u=partyUnit(m,0);delete u.x;delete u.y;delete u.key;return u;})(),
  drop:m.path?[['c_'+m.path+m.seq,1]]:[]};
 G.party=G.party.filter(x=>x!==m);actP();G.duel={m,key};PW=null;save();
 startFight({id:'duel',n:`Duel · ${m.name}`,boss:[key],scene:'street',duel:1});}
function duelWon(){if(!B||!B.loc||!B.loc.duel||!G.duel)return;const {m,key}=G.duel;const got=[];
 for(const s of ['weapon','body','acc','art'])if(m[s]&&m[s]!=='wool'){G.items.push(m[s]);got.push(ITEMS[m[s]].n);}
 delete G.duel;setTimeout(()=>{delete MOBS[key];if(G.seen)delete G.seen[key];},4000);
 setTimeout(()=>toast(`<b style="color:#e8a49a">${m.name} falls.</b>${m.path?` Their ${MATS['c_'+m.path+m.seq].n} is yours.`:''}${got.length?` You take: ${got.join(', ')}.`:''}`),1400);}
function duelLost(){if(!B||!B.loc||!B.loc.duel||!G.duel)return;const {m,key}=G.duel;delete G.duel;setTimeout(()=>{delete MOBS[key];},4000);
 setTimeout(()=>toast(`${m.name} spares you and walks away with everything they carried.`),1500);}

// ---------- party page: lineup + reserve, contracts, parting ----------
pParty=function(){const line=actP(),res=G.party.filter(m=>!line.includes(m)),all=[...line,...res];
 AFTER.push(()=>all.forEach((m,i)=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('pv'+i,u);}));
 const card=(m,i)=>{const d=derived(m),on=line.includes(m);
  const pw_=PW===m.id?`<div class="box" style="margin-top:8px;border-color:#e8a49a"><b>Part ways with ${m.name.split(' ')[0]}?</b><p class="small">Leave peacefully and they hand back your gear. Or fight them: win, and you take their Beyonder Characteristic and everything they wear. Lose, and they walk away with it all.</p>
   <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button onclick="partWays('${m.id}')">Part peacefully</button><button class="gold" onclick="duel('${m.id}')">Fight them</button><button onclick="PW=null;page()">Cancel</button></div></div>`:'';
  return `<div class="box" style="${on?'border-color:#c9a24a55':''}"><canvas id="pv${i}" width="160" height="230" style="width:120px;display:block;margin:0 auto 8px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}${m.ally?' · Ally':''}${m.merc?` · <span style="color:${(m.left??5)<=2?'#e8a49a':'#e0c870'}">${m.left??5} fight${(m.left??5)===1?'':'s'} left</span>`:''}</div>
  <p class="small">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}${d.sp?` &nbsp; ${IC('sp',13)} ${d.sp}`:''}</p>${m.merc?'':statBlock(m)}
  <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap"><button class="${on?'':'gold'}" onclick="toLine('${m.id}')">${on?'Bench':'Add to lineup'}</button>
  ${m.merc?`<button onclick="dismiss('${m.id}')">End contract</button>`:m.ally?`<button onclick="PW='${m.id}';page()">Part ways</button>`:`<button onclick="editLook()">Edit looks</button>`}
  ${m.merc?'':`<button onclick="AB='${m.id}';page('abil')">Abilities</button>${knowsPot()?`<button class="${m.seq<=6?'':'gold'}" onclick="PM='${m.id}';page('potion')">Potions</button>`:''}<button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button>`}</div>${pw_}</div>`;};
 return `<h2>Party</h2><p class="small">Up to 3 fight at once; up to ${ROSTER} can travel with you. Beyonder allies come from deals at gatherings and stay for good. Mercenaries work on contracts counted in fights.</p>
 <h3>Lineup <span class="small">· ${line.length}/3</span></h3><div class="grid3">${line.map((m,i)=>card(m,i)).join('')}</div>
 ${res.length?`<h3>Reserve <span class="small">· not fighting</span></h3><div class="grid3">${res.map((m,i)=>card(m,i+line.length)).join('')}</div>`:''}`;};

// ---------- save slots, export and import ----------
let SLOT=+(localStorage.getItem('btf_slot')||1)||1;
const slotKey=n=>n===1?'btf_save4':'btf_save4_'+n;
save=function(){if(!G)return;try{G.saved=Date.now();localStorage.setItem(slotKey(SLOT),JSON.stringify(G));}catch(e){}};
load=function(n){try{return JSON.parse(localStorage.getItem(slotKey(n||SLOT)));}catch(e){return null;}};
function useSlot(n){SLOT=n;localStorage.setItem('btf_slot',n);}
function playSlot(n){useSlot(n);G=load(n);if(!G)return;tipHide();page('explore');}
function newSlot(n){useSlot(n);newCharacter();}
let DELS=0;
function delSlot(n){if(DELS!==n){DELS=n;titleScreen();return;}DELS=0;localStorage.removeItem(slotKey(n));titleScreen();}
function exportSave(n){const raw=localStorage.getItem(slotKey(n));if(!raw)return;const d=JSON.parse(raw),nm=(d.party&&d.party[0]&&d.party[0].name||'save').replace(/[^a-z0-9]+/gi,'-');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.download=`beyond-the-fog-${nm}-slot${n}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
function importSave(n){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';
 i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{let d=null;try{d=JSON.parse(r.result);}catch(e){}
  if(!d||!Array.isArray(d.party)||!d.party[0]||!d.region){alert('That file is not a Mystery Juego save.');return;}
  localStorage.setItem(slotKey(n),JSON.stringify(d));titleScreen();};r.readAsText(f);};i.click();}
titleScreen=function(){setMode('title');for(const k in U)delete U[k];weather='clear';SCENE='street';
 const slot=n=>{const s=load(n);if(!s)return `<div class="svs"><div class="sh">Slot ${n}</div><div class="sd">Empty</div><div class="sb"><button class="gold" onclick="newSlot(${n})">New game</button><button onclick="importSave(${n})">Import</button></div></div>`;
  const m=s.party[0],lab=m.path?`Seq ${m.seq} · ${PATHS[m.path]?PATHS[m.path].seq[seqIdx(m.seq)]:''}`:'Mundane',when=s.saved?new Date(s.saved).toLocaleString([], {dateStyle:'medium',timeStyle:'short'}):'';
  return `<div class="svs"><div class="sh">Slot ${n}${n===SLOT?' · last played':''}</div><div class="sn">${m.name}</div><div class="sd">${lab} · ${(REGIONS[s.region]||{}).n||''} · ${s.party.length} in party${when?`<br>${when}`:''}</div>
  <div class="sb"><button class="gold" onclick="playSlot(${n})">Continue</button><button onclick="exportSave(${n})">Export</button><button onclick="importSave(${n})">Import</button><button onclick="delSlot(${n})" style="${DELS===n?'border-color:#e8707a;color:#e8707a':''}">${DELS===n?'Really delete?':'Delete'}</button></div></div>`;};
 $('title').innerHTML=`<h1>MYSTERY JUEGO</h1><div class="svw">${[1,2,3].map(slot).join('')}</div>`;};
// settings page: export the current game
const _pSettingsV10=pSettings;pSettings=function(){return _pSettingsV10()+`<div class="box" style="margin-top:12px"><b>Save file</b><p class="small">You are playing in slot ${SLOT}. Export makes a file you can keep or move to another computer; import it from the title screen.</p><div style="margin-top:8px;display:flex;gap:6px"><button onclick="save();exportSave(SLOT)">Export this save</button></div></div>`;};

// ---------- Loen map (outline traced from the kingdom map) ----------
const LOEN_RLE='f3.50f40.10|f3.50f37.f2.10|.52f.6f5.28f.10|.51f44.8|.50f45.8|.23f2.25f45.f.6|.22f4.24f47.6|.22f2.24f.f47.6|.42Lf2.2L10.2f38.6|.42L17f36.8|.41fL17f.f34.8|.42L17f4.f31.8|.42L18f34.9|.41L19f5Lf27.10|.41L20f.f2L3f25.10|.40L22.2L6f23.10|.2f2.36L32f21.10|.40L32f19.12|.39L33f17.14|.39L34f7.f8.14|.38L36f14L2.13|.37fL37f14L.13|.37L38f2.2f10L3.2fL4.4|.37L38f15L9.4|.37L38f9Lf5L9.4|.37L39f6L5f3L10.3|.37L63.3|.9fL2.25L62.4|.7L6.23fL62.4|.6fL6.11L7f.3L63.5|.5f3L90.5|.4f5L89.5|.3f7L88.5|.3f7L87.6|.2f8L86.7|f9L86f.7|f9L86.8|f8L86.9|f8L86.9|f8L86.9|f8L86f.8|f8L87.8|f8L87.8|f7L88.8|f8L84f.10|f8L84.11|f9L83.11|f10L83.10|f11L82.10|f11L82.10|f11L81.11|f11L81.11|f11L81f.10|f11Lf4L76.11|f17L75.11|f18L2f2L70.11|f25L70.8|f26L69.8|f26L69.8|f26L70.7|f25L71.7|f26L71.6|f26L71.6|f26L71.6|f26L73.4|f25L75.3|f24L73.3L.2|f23L69.11|f23L67.13|f24L65.14|f24L64.15|f24L64.15|f24L63f.15|f24L63.16|f24L63.16|f24L62f.16|f23L63.17|f22L64.17|f21L66.16|f20L68.15|f20L68f.14|f20L70.13|f19L71.13|f17L73.13|f15L71f.16|f15L68.20|f15L67.21|f16L66.21|f17L65.21|f17L65.21|f17L66.20|f17L67.19|f18L62.2f.20|f21L58.24|f21L4f3L51.24|f22L2f4L50f.24|f28L50.25|f28L50.25|f30L48.25|f30L48.25|f31L46.26|f32L43.28|f32L42.29|f31L43.29|f31L43.29|f31L43.18f2.9|f30L44.18f2.9|f30L45.17f2.9|f30L13f.8fL22.17f2.9|f30L13.11L11f.5L3f.28|f30L9f2L.12fL10.7fL.29|f31L2.22fL9.38|f32.24L10.37|f30.29L7.37|f29.31fL4.38|f29.33Lf.39|f29.74|f28.75|f28.75|f28.7f.67';
const LOEN=LOEN_RLE.split('|').map(r=>{let o='';r.replace(/([.fL])(\d*)/g,(_,c,n)=>{o+=c.repeat(n?+n:1);});return o;});
const MAPW=260,MAPH=120;
Object.assign(REGIONS.tingen,{x:68,y:55});Object.assign(REGIONS.backlund,{x:63,y:88});Object.assign(REGIONS.sea,{x:205,y:70});Object.assign(REGIONS.bayam,{x:150,y:104});
const MAPTOWNS=[['Pritz Harbor',77,96],['Constant',22,35],['Enmat Harbor',87,60],['Stoen',77,52],['Winter County',55,18],['Desi County',35,104]];
const MAPWAY=[['tingen','backlund',[[66,62],[64,72],[63,80]]],['backlund','sea',[[77,96],[110,96],[150,82],[180,74]]],['backlund','bayam',[[77,96],[100,104],[125,106]]],['bayam','sea',[[170,94],[190,82]]]];
function drawMap(id){const c=$(id);if(!c)return;const d=devicePixelRatio||1,cp=Math.max(1,Math.round(4*d));c.width=MAPW*cp;c.height=MAPH*cp;c.style.width=c.width/d+'px';c.style.height=c.height/d+'px';
 const x=c.getContext('2d'),P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 P(0,0,MAPW,MAPH,'#0c1016');
 for(let y=0;y<MAPH;y+=3)for(let X=(y*7)%11;X<MAPW;X+=11+(y*X)%7)P(X,y,'#152030',3,1);
 // Berserk Sea: storm water to the east
 for(let y=0;y<MAPH;y++)for(let X=170;X<MAPW;X++){const h=(X*31+y*17)%71;if(h===0)P(X,y,'#24161c',2,1);if(h===7&&X>195)P(X,y,'#3a2028');}
 // Rorsted Archipelago (Bayam)
 for(const [ix,iy,r] of [[150,104,6],[140,110,3],[162,100,2],[158,111,2],[145,98,2]])for(let y=-r;y<=r;y++)for(let X=-r-2;X<=r+2;X++)if((X*X)/(r+2)/(r+2)+(y*y)/r/r<=1)P(ix+X,iy+y,'#1c241c');
 const at=(X,y)=>(LOEN[y]||'')[X]||'.';
 for(let y=0;y<LOEN.length;y++)for(let X=0;X<LOEN[y].length;X++){const v=at(X,y);if(v==='.')continue;
  if(v==='f'){const fe=at(X-1,y)==='.'||at(X+1,y)==='.'||at(X,y-1)==='.'||at(X,y+1)==='.';P(X,y,fe?'#3a3640':(X*5+y*3)%13===0?'#24222a':'#201e25');continue;}
  const edge=['.','f'].includes(at(X-1,y))||['.','f'].includes(at(X+1,y))||['.','f'].includes(at(X,y-1))||['.','f'].includes(at(X,y+1));
  const coast=at(X-1,y)==='.'||at(X+1,y)==='.'||at(X,y-1)==='.'||at(X,y+1)==='.';
  P(X,y,edge?(coast?'#c9a24a':'#7a6440'):((X*7+y*13)%11===0?'#2e2a26':'#26221f'));}
 // coast foam
 for(let y=0;y<LOEN.length;y++)for(let X=0;X<103;X++)if(at(X,y)==='.'&&(at(X-1,y)==='L'||at(X+1,y)==='L'||at(X,y-1)==='L'||at(X,y+1)==='L')&&(X+y)%3===0)P(X,y,'#24303c');
 // the Tussock river from Tingen down to Backlund
 for(const [X,y] of [[67,57],[66,60],[66,63],[65,66],[65,69],[64,72],[64,75],[63,78],[63,81],[63,84],[63,86]])P(X,y,'#2a4a68');
 for(const [a,b,pts] of MAPWAY){const A=REGIONS[a],Bq=REGIONS[b];const L=[[A.x,A.y],...pts,[Bq.x,Bq.y]];let k=0;
  for(let i=0;i<L.length-1;i++){const [x0,y0]=L[i],[x1,y1]=L[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let j=0;j<n;j++){if((k++)%4<2)P(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n),a==='tingen'?'#8d8697':'#4a6a8a');}}}
 for(const [n,X,y] of MAPTOWNS)P(X,y,'#8d8697');
 // labels for the seas
 x.fillStyle='#3a4a5a';x.font=`${Math.round(cp*3)}px Georgia,serif`;x.textAlign='center';x.fillText('SONIA SEA',125*cp,62*cp);x.fillStyle='#5a3040';x.fillText('BERSERK SEA',222*cp,40*cp);
 x.fillStyle='#8a7448';x.font=`${Math.round(cp*4.5)}px Georgia,serif`;x.fillText('LOEN',45*cp,72*cp);
 x.fillStyle='#4a4652';x.font=`${Math.round(cp*2.6)}px Georgia,serif`;x.fillText('FEYSAC',72*cp,6*cp);x.fillText('INTIS',8*cp,110*cp);}
pMap=function(){AFTER.push(()=>drawMap('wmap'));const nodes=Object.entries(REGIONS);
 const gate=k=>k==='sea'?partySeq()>8:k==='bayam'?partySeq()>8:false;
 const pos=r=>`left:${r.x/MAPW*100}%;top:${r.y/MAPH*100}%`;
 return `<h2>Map</h2><p class="small">Start in Loen. When you are strong enough, ships from Pritz Harbor go out to the islands and the open sea.</p>
 <div style="position:relative;margin-top:12px;display:inline-block;border:1px solid var(--line);line-height:0"><canvas id="wmap" width="${MAPW*4}" height="${MAPH*4}"></canvas>
 ${MAPTOWNS.map(([n,X,y])=>`<div style="position:absolute;left:${X/MAPW*100}%;top:${y/MAPH*100}%;transform:translate(6px,-50%);font-size:11px;line-height:1;color:#6a6474;pointer-events:none;white-space:nowrap">${n}</div>`).join('')}
 ${nodes.map(([k,r])=>`<div class="node ${G.region===k?'here':''}" style="${pos(r)};line-height:1.3" onclick="travel('${k}')"><div class="dot" style="${gate(k)?'border-color:#5a5262':''}"></div><div class="lab">${r.n}${G.region===k?' · you are here':gate(k)?' · Seq 8+':''}</div></div>`).join('')}</div>
 <div class="grid3" style="margin-top:12px"></div>`;};
ROUTES['tingen-sea'].n='Train to Pritz Harbor, then ship';ROUTES['backlund-sea'].n='Ship from Pritz Harbor';ROUTES['backlund-bayam'].n='Ship from Pritz Harbor';ROUTES['tingen-bayam'].n='Train and ship from Pritz';

// ---------- town: proper storefronts, crisp pixels ----------
function townPix(c,lw,lh){const d=devicePixelRatio||1;if(!c.dataset.cw){c.dataset.cw=c.clientWidth||lw;}const cw=+c.dataset.cw,W=Math.round(cw*d);if(c.width!==W){c.width=W;c.height=Math.round(W*lh/lw);}return W/lw;}
drawTown=function(id,small){const c=$(id);if(!c)return;const lw=1128,lh=small?150:360,s=townPix(c,lw,lh),RG=REGIONS[G.region],T=RG.town,L=townLayout(lw,lh,small);
 const q=small?2:4,qd=Math.max(1,Math.round(q*s)),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.setTransform(1,0,0,1,0,0);
 const g=v=>Math.round(v*s/qd)*qd,B=(a,b,w,h,col)=>{x.fillStyle=col;const X0=g(a),Y0=g(b);x.fillRect(X0,Y0,Math.max(qd,g(a+w)-X0),Math.max(qd,g(b+h)-Y0));};
 const glow=(cx,cy,r,col)=>{const gr=x.createRadialGradient(cx*s,cy*s,0,cx*s,cy*s,r*s);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect((cx-r)*s,(cy-r)*s,r*2*s,r*2*s);};
 const gy=L.gy,w=lw,h=lh,sc=small?.42:1;
 // sky: banded noir with a region cast, then the moon
 const sky=[shade('#0a090e',0),shade(T.sky,-.62),shade(T.sky,-.48),shade(T.sky,-.34)],bh=gy/sky.length;
 sky.forEach((col,i)=>B(0,i*bh,w,bh+q,col));for(let i=1;i<sky.length;i++)for(let xx=0;xx<w;xx+=q*2)B(xx+((xx/q/2)%2)*q,i*bh-q,q,q,sky[i-1]);
 for(let i=0;i<40;i++)B((i*137)%w,(i*53)%(gy*.45),q,q,i%5?'#3a3848':'#8a8698');
 const mx=w-46,my=small?14:30,mr=small?8:18;for(let yy=-mr;yy<=mr;yy+=q)for(let xx=-mr;xx<=mr;xx+=q)if(xx*xx+yy*yy<=mr*mr)B(mx+xx,my+yy,q,q,(xx+mr*.35)**2+(yy-mr*.2)**2<mr*mr*.5?'#c8c4b8':'#a8a498');
 glow(mx,my,mr*3,'rgba(200,196,180,.10)');
 // far skyline with a few lit windows, and chimneys
 for(let i=0;i<26;i++){const hh=(30+(i*37%5)*16)*sc+(small?12:30),bx=i*46-12,bw=40;B(bx,gy-hh,bw,hh,'#15131a');B(bx+bw*.6,gy-hh-q*4,q*2,q*4,'#15131a');
  for(let k=0;k<3;k++)if((i*7+k*3)%5===0)B(bx+6+k*10,gy-hh+10*sc+6,q,q*2,'#6a5432');}
 if(T.port){B(0,gy-(small?8:22),w,small?8:22,'#101a26');for(let i=0;i<w;i+=q*6)B(i,gy-(small?4:12)+((i/q)%3)*q,q*3,q,'#24405a');
  for(let i=0;i<4;i++){const mxp=90+i*290;B(mxp,gy-(small?60:150),q,small?54:130,'#1e1610');B(mxp-(small?16:40),gy-(small?50:120),small?32:80,q,'#1e1610');B(mxp-(small?20:56),gy-(small?16:34),small?44:120,small?6:14,'#241a12');}}
 // street
 B(0,gy,w,h-gy,'#1a191f');B(0,gy,w,q,'#34323c');B(0,gy+q,w,q,'#26242c');
 for(let r=0;r*q*3<h-gy-q*2;r++)for(let i=0;i<w;i+=q*6)B(i+(r%2)*q*3,gy+q*3+r*q*3,q*5,q*2,(i/q+r)%7===0?'#22212a':'#1e1d24');
 // buildings
 const brick=(X0,Y0,ww,hh,col)=>{B(X0,Y0,ww,hh,col);for(let r=0;r*q*2<hh;r++){B(X0,Y0+r*q*2,ww,q/2>=1?Math.max(1,q/2):1,shade(col,-.22));for(let i=(r%2)*q*3;i<ww;i+=q*6)B(X0+i,Y0+r*q*2,q/2>=1?Math.max(1,q/2):1,q*2,shade(col,-.22));}};
 const plank=(X0,Y0,ww,hh,col)=>{B(X0,Y0,ww,hh,col);for(let r=q*3;r<hh;r+=q*3)B(X0,Y0+r,ww,Math.max(1,q/2),shade(col,-.2));};
 const stone=(X0,Y0,ww,hh,col)=>{B(X0,Y0,ww,hh,col);for(let r=0;r*q*5<hh;r++){B(X0,Y0+r*q*5,ww,Math.max(1,q/2),shade(col,-.25));for(let i=(r%2)*q*6;i<ww;i+=q*12)B(X0+i,Y0+r*q*5,Math.max(1,q/2),q*5,shade(col,-.25));}};
 const win=(X0,Y0,ww,hh,lit,col='#e8b860')=>{B(X0-q,Y0-q,ww+q*2,hh+q*2,'#0c0a0c');B(X0,Y0,ww,hh,lit?col:'#1c2230');if(lit){B(X0,Y0,ww,q,shade(col,.5));glow(X0+ww/2,Y0+hh/2,Math.max(ww,hh)*1.2,'rgba(232,184,96,.10)');}B(X0+ww/2-q/2,Y0,q,hh,'#0c0a0c');B(X0,Y0+hh/2-q/2,ww,q,'#0c0a0c');B(X0-q,Y0+hh+q,ww+q*2,q,'#3a3438');};
 const door=(cx,dw,dh,fc)=>{const col=shade(fc,-.45),pn=shade(fc,-.3);B(cx-dw/2-q,gy-dh-q,dw+q*2,dh+q,'#0c0a0c');B(cx-dw/2,gy-dh,dw,dh,col);B(cx-dw/2+q,gy-dh+q,dw/2-q*1.5,dh/2-q,pn);B(cx+q,gy-dh+q,dw/2-q*1.5,dh/2-q,pn);B(cx+dw/4,gy-dh/2,q,q,GOLD);B(cx-dw/2-q*2,gy-q,dw+q*4,q,'#3a3842');};
 const sign=(cx,cy,glyph,bg,fg)=>{const S=small?10:24;B(cx-q/2,cy-S/2-q*3,q,q*3,'#2a2420');B(cx-S/2-q,cy-S/2-q,S+q*2,S+q*2,'#0c0a0c');B(cx-S/2,cy-S/2,S,S,bg);
  const G_={mug:['.###.','#..##','#..##','#..#.','.##..'],bag:['.#.#.','#####','#...#','#...#','#####'],bottle:['..#..','.###.','..#..','.###.','#####','#####'],fist:['.###.','#####','#####','.####','..##.']}[glyph];
  const u=Math.max(1,Math.round(S/8/q))*q;const gw=G_[0].length*u,gh=G_.length*u;G_.forEach((r,ry)=>[...r].forEach((ch,rx)=>{if(ch==='#')B(cx-gw/2+rx*u,cy-gh/2+ry*u,u,u,fg);}));};
 for(const b of L.out){const {L:X0,ww,by,hh}=b,cx=X0+ww/2;const rh=small?10:28,f=small?.4:1;
  const face={bar:'#4a2a20',shop:'#2e3a4a',apoth:'#22382e',train:'#3a3440'}[b.id]||b.col;
  if(b.id==='bar')brick(X0,by,ww,hh,face);else if(b.id==='train')stone(X0,by,ww,hh,face);else plank(X0,by,ww,hh,face);
  B(X0,by,q,hh,shade(face,.18));B(X0+ww-q,by,q,hh,shade(face,-.4));
  // roof / cornice
  if(b.id==='train'){for(let k=0;k<rh/q;k++)B(cx-(ww/2+q*2)+k*q*1.6,by-(k+1)*q,ww+q*4-k*q*3.2,q,k%2?shade(face,-.15):shade(face,.05));B(X0-q*2,by-q,ww+q*4,q,shade(face,.2));
   for(const px of [X0+q*3,X0+ww-q*7])B(px,by+q*2,q*4,hh-q*2,shade(face,.12));}
  else{B(X0-q*2,by-q*2,ww+q*4,q*2,shade(b.roof,.2));for(let k=0;k<rh/q;k++)B(X0-q+k*q,by-q*2-(k+1)*q,ww+q*2-k*q*2,q,k%3===0?shade(b.roof,.12):b.roof);B(X0+ww-q*8,by-rh-q*6,q*4,q*8,'#241e1c');B(X0+ww-q*9,by-rh-q*6,q*6,q,'#302824');}
  // upper windows
  const uw=small?8:20,uh=small?8:24,uy=by+(small?8:22);const nW=b.id==='train'?2:3;for(let k=0;k<nW;k++){const wx=X0+(ww/(nW+1))*(k+1)-uw/2;win(wx,uy,uw,uh,(b.id.length+k)%3!==1);}
  // ground floor
  const dw=small?12:32,dh=small?20:58,shopY=gy-(small?26:80);
  if(b.id==='shop'){B(X0-q*2,shopY-q*3,ww+q*4,q*2,'#14181e');for(let k=0;k*q*4<ww+q*4;k++)B(X0-q*2+k*q*4,shopY-q,q*4,small?q*2:q*5,k%2?'#d8ccb0':'#2a4a6a');for(let k=0;k*q*4<ww+q*4;k+=2)B(X0-q*2+k*q*4,shopY-q+(small?q*2:q*5),q*4,q,'#2a4a6a');
   for(const sx of [X0+q*3,X0+ww-q*3-(small?14:40)]){win(sx,shopY+(small?6:16),small?14:40,small?10:30,1,'#d8b070');if(!small)for(let k=0;k<4;k++)B(sx+q+k*q*2.4,shopY+16+30-q*3,q*2,q*2,['#a03030','#3a6a3a','#c9a24a','#5a6aa0'][k]);}}
  if(b.id==='bar'){win(X0+q*3,shopY+(small?4:10),small?16:44,small?14:40,1,'#f0a860');if(!small){B(X0+ww-q*14,gy-q*7,q*6,q*7,'#3a2414');B(X0+ww-q*14,gy-q*5,q*6,q,'#6a4a2a');B(X0+ww-q*7,gy-q*6,q*5,q*6,'#3a2414');B(X0+ww-q*7,gy-q*4,q*5,q,'#6a4a2a');}glow(cx,gy-dh/2,small?40:110,'rgba(240,168,96,.10)');}
  if(b.id==='apoth'){win(X0+q*3,shopY+(small?4:12),small?14:40,small?12:34,1,'#9ad8a8');win(X0+ww-q*3-(small?14:40),shopY+(small?4:12),small?14:40,small?12:34,1,'#9ad8a8');
   if(!small)for(let k=0;k<3;k++){B(X0+q*4+k*q*3,shopY+12+34-q*5,q*2,q*4,['#4ac070','#c04a8a','#4a8ac0'][k]);B(X0+q*4+k*q*3,shopY+12+34-q*6,q*2,q,'#e8e8e8');}glow(cx,shopY,small?30:80,'rgba(120,220,150,.08)');}
  if(b.id==='train'&&!small){B(cx-q*10,gy-q*2,q*20,q*2,shade(face,.15));B(cx-q*12,gy-q,q*24,q,shade(face,.2));}
  door(cx,dw,dh,face);
  // hanging sign with a pixel glyph
  const gl={bar:['mug','#2a1a12','#f0c070'],shop:['bag','#14202c','#d8ccb0'],apoth:['bottle','#10201a','#8ff0a0'],train:['fist','#1e1a24','#c9c3b4']}[b.id];
  if(gl)sign(X0+ww+q*(small?1:2),shopY-(small?6:20),gl[0],gl[1],gl[2]);}
 // side alley with a violet lantern
 if(L.alley){const a=L.alley,ah=small?60:210;B(a.L,gy-ah,a.ww,ah,'#07060a');for(let r=gy-ah;r<gy;r+=q*4)B(a.L+q,r,a.ww-q*2,Math.max(1,q/2),'#0e0c12');
  B(a.L+a.ww/2-q*2,gy-(small?30:96),q*4,q*5,'#6a4aa0');B(a.L+a.ww/2-q,gy-(small?30:96)+q,q*2,q*3,'#d0b8ff');glow(a.L+a.ww/2,gy-(small?28:92),small?24:70,'rgba(160,120,255,.16)');B(a.L+q*2,gy-q*5,q*5,q*5,'#241c14');}
 // gas lamps with light pools on the cobbles
 for(let i=0;i<6;i++){const lx=20+i*218,lh2=small?46:130;if(L.out.some(b=>lx>b.L-6&&lx<b.L+b.ww+6))continue;
  B(lx,gy-lh2,q*2,lh2,'#0a0a0e');B(lx-q,gy-q*2,q*4,q*2,'#0a0a0e');B(lx-q*2,gy-lh2-q*4,q*6,q,'#0a0a0e');B(lx-q,gy-lh2-q*3,q*4,q*3,'#ffd27a');B(lx,gy-lh2-q*3,q*2,q,'#fff4c8');
  glow(lx+q,gy-lh2-q*2,small?26:70,'rgba(255,210,122,.20)');x.fillStyle='rgba(255,210,122,.07)';x.beginPath();x.ellipse((lx+q)*s,(gy+(small?6:16))*s,(small?24:70)*s,(small?5:14)*s,0,0,7);x.fill();}
 // fog bands
 const fogA=T.fog?.16:weather==='fog'?.12:.05;for(let k=0;k<3;k++){x.fillStyle=`rgba(170,172,184,${fogA*(k===1?1.4:1)})`;x.fillRect(0,(gy-(small?20:60)+k*(small?8:22))*s,w*s,(small?8:24)*s);}
 // vignette
 const vg=x.createRadialGradient(w*s/2,h*s/2,h*s*.3,w*s/2,h*s/2,w*s*.7);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=vg;x.fillRect(0,0,w*s,h*s);};

// ======================= v10b: Pritz Harbor, Loen-first map, every Seq 9 open to mundanes, churches and secret societies =======================
// ---------- Pritz Harbor: Loen's eastern port, the gate to the Sonia Sea ----------
REGIONS.pritz={n:'Pritz Harbor',d:'Loen\'s eastern port at the mouth of the Tussock. Smugglers, sea creatures in the shallows, and ships out to the Sonia Sea.',x:77,y:95,weather:{rain:12,fog:10,storm:4},
 locs:[{id:'pdocks',n:'Pritz Docks',d:'Pirates on shore leave, smugglers and the birds that follow them.',pool:['pirate','smuggler','parrot','squid'],cnt:[1,2],scene:'deck',dz:9,wmob:{rain:'manhalf'}},
       {id:'pflats',n:'Tide Flats',d:'Shallows north of the harbour. Murlocs, conches, and fish with horns.',pool:['murloc','conch','blackfish','squid','marlin'],cnt:[1,2],scene:'reef',dz:9,wmob:{fog:'siren',storm:'diver'}}],
 contacts:['vane'],town:{sky:'#2e3a48',bld:['#4a3a2a','#3a3428','#4a4030','#38342a','#40382c'],port:1}};
REGIONS.sea.contacts=REGIONS.sea.contacts.filter(c=>c!=='vane');
{const i=REGIONS.sea.locs.findIndex(l=>l.id==='sonia');if(i>=0)REGIONS.bayam.locs.splice(2,0,REGIONS.sea.locs.splice(i,1)[0]);}
REGIONS.sea.d='Far south, between the continents. The most violent water in the world. Storms, pirate admirals and worse below.';
REGIONS.bayam.d='The main port of the Rorsted Archipelago, east across the Sonia Sea. Pirates, jungle and the Admiral\'s fortress.';
MENTORS.pritz=MENTORS.sea;VENUES.market_sea.region='pritz';
CONTACTS.vane.role='Smuggler, Pritz Harbor';CONTACTS.vane.req=()=>((G.wr.pritz||0)+(G.wr.sea||0))>=2;CONTACTS.vane.hint='A smuggler captain hires only people who can handle the docks. (Win 2 fights in Pritz Harbor.)';
const LOEN_R=['tingen','backlund','pritz'];
const overseas=k=>!LOEN_R.includes(k);
const seaOpen=()=>G.flags.seaOpen||overseas(G.region);
for(const k in ROUTES)delete ROUTES[k];
Object.assign(ROUTES,{'tingen-backlund':{cost:8,n:'Steam train'},'backlund-pritz':{cost:3,n:'River steamer down the Tussock'},'tingen-pritz':{cost:10,n:'Train via Backlund'},
 'pritz-bayam':{cost:80,n:'Ocean liner across the Sonia Sea'},'pritz-sea':{cost:60,n:'Chartered voyage south'},'bayam-sea':{cost:40,n:'Pirate ship south'}});
travel=function(k){if(k===G.region)return;const r=route(G.region,k);if(!r){toast(`No direct way there from ${REGIONS[G.region].n}.${overseas(k)?' Ships leave from Pritz Harbor.':''}`);return;}
 if(overseas(k)&&!seaOpen())return;
 if(overseas(k)&&partySeq()>8&&TRV!==k){TRV=k;toast(`<b style="color:#e8a49a">${REGIONS[k].n} is Sequence 8 country.</b> Click again to sail anyway.`);page();return;}TRV=null;
 if(!can(r.cost)){toast('Not enough money.');return;}G.money-=r.cost;G.region=k;if(k==='pritz')G.flags.seaOpen=1;save();toast(`You arrive in ${REGIONS[k].n}.`);page('explore');};
let TRV=null;
// map: Loen first; the seas stay in fog until you reach the coast
Object.assign(REGIONS.sea,{x:58,y:132});Object.assign(REGIONS.bayam,{x:150,y:88});
MAPTOWNS.splice(0,MAPTOWNS.length,['Constant',22,35],['Enmat Harbor',87,60],['Stoen',77,52],['Winter County',55,18],['Desi County',35,104]);
MAPWAY.splice(0,MAPWAY.length,['tingen','backlund',[[66,62],[64,72],[63,80]]],['backlund','pritz',[[68,92]]],['pritz','bayam',[[100,94],[125,90]]],['pritz','sea',[[84,108],[78,124]]],['bayam','sea',[[140,110],[100,128]]]);
const MAPH2=140;
const _drawMapV10b=drawMap;drawMap=function(id){const c=$(id);if(!c)return;_drawMapV10b(id);const d=devicePixelRatio||1,cp=Math.max(1,Math.round(4*d));
 // extend south for the Berserk Sea
 const img=c.getContext('2d').getImageData(0,0,c.width,c.height);c.height=MAPH2*cp;c.style.height=c.height/d+'px';const x=c.getContext('2d');x.putImageData(img,0,0);
 const P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 P(0,MAPH,MAPW,MAPH2-MAPH,'#0c1016');for(let y=MAPH;y<MAPH2;y+=3)for(let X=(y*7)%11;X<MAPW;X+=11+(y*X)%7)P(X,y,'#152030',3,1);
 // repaint the old eastern storm band as calm Sonia Sea
 for(let y=0;y<MAPH;y++)for(let X=170;X<MAPW;X++){const h=(X*31+y*17)%71;if(h===0||h===7)P(X,y,'#0c1016',2,1);}
 x.fillStyle='#0c1016';x.fillRect(190*cp,32*cp,60*cp,10*cp);
 for(let y=124;y<MAPH2;y++)for(let X=0;X<MAPW;X++){const h=(X*31+y*17)%23;if(h===0)P(X,y,'#3a1a24',2,1);else if(h<3)P(X,y,'#1e1418');}
 x.fillStyle='#5a3040';x.font=`${Math.round(cp*3)}px Georgia,serif`;x.textAlign='center';x.fillText('BERSERK SEA',150*cp,134*cp);
 if(!seaOpen()){// sea fog over everything past the coast
  for(let y=0;y<MAPH2;y++)for(let X=0;X<MAPW;X++){const inLoen=X<103&&y<120&&(LOEN[y]||'')[X]&&LOEN[y][X]!=='.';if(inLoen)continue;if(X<112&&y<118)continue;P(X,y,(X*7+y*13)%17===0?'#15141a':'#0b0b0e');}
  x.fillStyle='#4a4652';x.font=`${Math.round(cp*3)}px Georgia,serif`;x.fillText('Uncharted. Ships leave from Pritz Harbor.',180*cp,80*cp);}};
const _pMapV10b=pMap;pMap=function(){const save_=MAPH;let h=_pMapV10b();
 const open=seaOpen();h=h.replace(/<div class="node [^"]*" style="left:[^"]*" onclick="travel\('(bayam|sea)'\)">[\s\S]*?<\/div><\/div>/g,m=>open?m:'');
 h=h.replace(/top:([\d.]+)%/g,(m,v)=>`top:${(+v*MAPH/MAPH2).toFixed(3)}%`);
 // rebuild the travel cards: only places you know, with direct routes
 const nodes=Object.entries(REGIONS).filter(([k])=>!overseas(k)||open);
 const cards=`<div class="grid3" style="margin-top:12px">${nodes.map(([k,r])=>{const rt=route(G.region,k),risky=overseas(k)&&partySeq()>8;
  return `<div class="box"><b>${r.n}</b> <span class="small">· ${overseas(k)?'overseas':'Loen'}</span><p class="small">${r.d}</p>${G.region===k?'<p class="small">You are here.</p>':rt?`<button style="margin-top:6px" class="${TRV===k?'gold':''}" onclick="travel('${k}')" ${!can(rt.cost)?'disabled':''}>${rt.n} · ${cash(rt.cost)}</button>${risky?'<p class="small" style="color:#e8a49a">Sequence 8 dangers.</p>':''}`:`<p class="small">${overseas(k)?'Ships leave from Pritz Harbor.':'No direct route from here.'}</p>`}</div>`;}).join('')}</div>`;
 h=h.replace(/<div class="grid3" style="margin-top:12px">[\s\S]*$/,cards);
 return h.replace('Start in Loen. When you are strong enough, ships from Pritz Harbor go out to the islands and the open sea.',open?'Loen, and the seas past Pritz Harbor. Overseas is Sequence 8 country, but nobody stops you.':'Loen. Somewhere past Pritz Harbor are the islands and the open sea.');};

// ---------- every Seq 9 can be reached by an ordinary person (some take longer) ----------
Object.assign(VENUES.market_tingen.pool,{illusion:55,candlecore:85,shadowroot:60});
Object.assign(VENUES.market_sea.pool,{sunflower:50,sirenrock:70,serpentfeather:60});
if(MOBS.wraith){MOBS.wraith.drop=MOBS.wraith.drop||[];if(!MOBS.wraith.drop.some(d=>d[0]==='illusion'))MOBS.wraith.drop.push(['illusion',.3]);}
if(PEOPLE.aldous&&!PEOPLE.aldous.svc.some(s=>s.f==='vis9'))PEOPLE.aldous.svc.push({t:2,kind:'formula',f:'vis9',price:28});

// ---------- churches and secret societies ----------
const FACS={
 night:{n:'Nighthawks',org:'Church of the Evernight Goddess',kind:'church',where:'tingen',path:'dark',front:'Blackthorn Security Company',col:'#7a8ac8',
  rumor:'The Blackthorn Security Company hires people who have seen strange things. (Win 3 fights in Tingen.)',req:()=>(G.wr.tingen||0)>=3,
  ranks:['Civilian Staff','Nighthawk','Senior Nighthawk','Captain'],d:'The Goddess\'s hunters in Tingen. They hide behind a security company and clean up what ordinary police can\'t.',
  m:[{n:'Iron Cross Street',d:'Cultists keep meeting on Iron Cross Street. Break them up.',mob:'cultist',c:4},{n:'Hounds in the dark',d:'Shadow Hounds have been seen in Backlund. Tingen\'s squad is lending a hand.',mob:'shadowh',c:3},{n:'The chapel',d:'Something lost control in the Old Chapel. Put it down.',mob:'lostb',c:1}]},
 storm:{n:'Mandated Punishers',org:'Church of the Lord of Storms',kind:'church',where:'pritz',path:'tyrant',front:'the Storm cathedral',col:'#6ab0e0',
  rumor:'The Storm church keeps armed Beyonders at Pritz Harbor and takes on volunteers. (Win 2 fights in Pritz Harbor.)',req:()=>(G.wr.pritz||0)>=2,
  ranks:['Volunteer','Punisher','Senior Punisher','Deacon'],d:'The Storm church\'s enforcers. Loud, brave and fond of fist fights. They hunt rogue Beyonders at the ports.',
  m:[{n:'Shore leave',d:'Pirates on shore leave have been robbing the docks.',mob:'pirate',c:4},{n:'The flats',d:'Murlocs are climbing the harbour walls at night.',mob:'murloc',c:4},{n:'Rogues',d:'Rogue Beyonders keep passing through. Bring them to justice.',mob:'rogue',c:3}]},
 psy:{n:'Psychology Alchemists',org:'a secret society',kind:'secret',where:'tingen',path:'vis',front:'Khoy University\'s psychology seminar',col:'#c8a0ff',
  rumor:'Some of Professor Aldous\'s colleagues meet after hours. (Professor Aldous, trust 2.)',req:()=>trustOf('aldous')>=2,
  ranks:['Subject','Associate','Analyst','Fellow'],d:'Scholars of the mind. They study Beyonders the way doctors study patients, and some of them are the patients.',
  m:[{n:'Specimens',d:'Bewitching Larvae from the outskirts, for study.',mob:'larva',c:3},{n:'What eats spirits',d:'Spirit Eaters in the sewers. They want to know how they think.',mob:'spiriteater',c:2},{n:'The fog',d:'Mist Wraiths in Backlund\'s fog. Study them up close.',mob:'wraith',c:3}]},
 dem:{n:'Demoness Sect',org:'a secret society',kind:'secret',where:'backlund',path:'dem',front:'Madame Rouge\'s club',col:'#e070a0',
  rumor:'Madame Rouge\'s club has a back room for her real guests. (Madame Rouge, trust 2.)',req:()=>trustOf('rouge')>=2,
  ranks:['Guest','Sister','Elder Sister','Mistress'],d:'A sect that worships the Primordial Demoness. Beautiful, patient and very dangerous. Men who join tend not to stay men.',
  m:[{n:'Rivals',d:'Rogue Beyonders are working the docks without paying respect.',mob:'rogue',c:2},{n:'Shadows',d:'Shadow Hounds have been sniffing around the club.',mob:'shadowh',c:4},{n:'Gang Beyonders',d:'The dock gangs have Beyonders of their own now.',mob:'rogue8',c:2}]},
 aurora:{n:'Aurora Order',org:'an evil cult',kind:'evil',where:'tingen',path:null,front:'a cultists\' meeting in a cellar',col:'#e8707a',
  rumor:'The cultists you keep killing have noticed you. They seem impressed. (Defeat 5 Cultists.)',req:()=>(G.kills.cultist||0)>=5,
  ranks:['Initiate','Believer','Herald','Saint'],d:'Worshippers of the True Creator. They give powers freely, ask for terrible things, and do not like being left.',
  m:[{n:'Offerings',d:'The Creator wants blood. Hounds will do, for now.',mob:'hound',c:4},{n:'Heretics',d:'Rogue Beyonders who refused the Creator.',mob:'rogue',c:3},{n:'Rivals',d:'Fog Acolytes serve a different master.',mob:'acolyte',c:3}]}
};
for(const f of Object.values(FACS))f.m=f.m.filter(x=>MOBS[x.mob]);
function facF(path,s){return path&&RECIPE[path+s]?path+s:null;}
function facGift(f){// a formula: their pathway's next one, or (cult) one of yours or a random Seq 9
 const F=FACS[f.id],p=F.path||me().path;const s=[9,8,7,6].find(s=>facF(p,s)&&!G.formulas[p+s]);
 if(p&&s){G.formulas[p+s]=1;knowPath(p);return `the ${PATHS[p].seq[seqIdx(s)]} formula`;}
 if(!F.path){const k=PK.find(k=>!G.formulas[k+9]);if(k){G.formulas[k+9]=1;knowPath(k);return `the ${PATHS[k].seq[0]} formula`;}}return null;}
function joinFac(id){const F=FACS[id];if(G.fac){toast(`Leave the ${FACS[G.fac.id].n} first.`);return;}if(!F.req())return;
 G.fac={id,rank:0,mi:0,base:G.kills[F.m[0].mob]||0};const g=facGift(G.fac);G.money+=0;save();
 toast(`<b style="color:${F.col}">You join the ${F.n}.</b> ${F.ranks[0]}.${g?` They give you ${g}.`:''}`);page();}
function leaveFac(){if(!G.fac)return;const F=FACS[G.fac.id];G.flags['left_'+G.fac.id]=1;delete G.fac;save();toast(F.kind==='evil'?'They let you go. For now.':`You hand back your badge. The ${F.n} won't take you again.`);page();}
const facMis=()=>{if(!G.fac)return null;return FACS[G.fac.id].m[G.fac.mi]||null;};
const facProg=()=>{const m=facMis();return m?Math.min(m.c,(G.kills[m.mob]||0)-G.fac.base):0;};
function facTurnIn(){const F=FACS[G.fac.id],m=facMis();if(!m||facProg()<m.c)return;const pay=[12,30,60,120][G.fac.mi]||20;G.money+=pay;G.fac.mi++;G.fac.rank=Math.min(F.ranks.length-1,G.fac.rank+1);
 const g=facGift(G.fac);let extra='';if(G.fac.mi>=F.m.length&&F.path){const ch='c_'+F.path+8;if(MATS[ch]){addMat(ch);extra=` and a ${MATS[ch].n}`;}}
 const nx=facMis();if(nx)G.fac.base=G.kills[nx.mob]||0;save();
 toast(`<b style="color:${F.col}">${F.ranks[G.fac.rank]}</b> · +${cash(pay)}${g?` · ${g}`:''}${extra}`);page();}
function facStore(F){const p=F.path,rank=G.fac.rank,out={};
 if(p){for(const [s,r] of [[9,0],[8,1],[7,2]]){const R=RECIPE[p+s];if(!R||rank<r)continue;for(const k of Object.keys(R.main))out[k]=[12,26,48][r];out[R.extra]=[8,16,30][r];}if(rank>=1)out.water=4;}
 else{for(const k of PK)if(MATS['c_'+k+9])out['c_'+k+9]=rank>=1?60:90;if(rank>=2)for(const k of PK)if(MATS['c_'+k+8])out['c_'+k+8]=160;}
 return Object.entries(out).filter(([k])=>MATS[k]);}
let FACV=null;
function pFac(){const F=FACS[FACV],mine=G.fac&&G.fac.id===FACV;
 const head=`<h2 style="color:${F.col}">${F.n}</h2><p class="small">${F.org} · ${REGIONS[F.where].n} · behind ${F.front} <button onclick="FACV=null;page()" style="margin-left:8px">Back</button></p><p style="margin-top:8px">${F.d}</p>`;
 if(!mine){const ok=F.req()&&!G.fac&&!G.flags['left_'+FACV];
  return head+`<div class="box" style="margin-top:12px"><b>Joining</b><p class="small">${F.path?`They teach the ${PATHS[F.path].n} pathway. Joining gets you the ${PATHS[F.path].seq[0]} formula; each rank brings the next.`:'They will give you a formula you are missing, and sell Beyonder Characteristics.'} You can only belong to one group at a time.</p>
  ${G.flags['left_'+FACV]?'<p class="small" style="color:#e8a49a">You left them once. They won\'t take you back.</p>':G.fac?`<p class="small" style="color:#e8a49a">You already belong to the ${FACS[G.fac.id].n}.</p>`:''}
  <button class="gold" style="margin-top:8px" ${ok?'':'disabled'} onclick="joinFac('${FACV}')">Join</button></div>`;}
 const m=facMis(),pr=facProg(),st=facStore(F);
 return head+`<div class="grid2" style="margin-top:12px"><div class="box"><b>Rank</b><p style="color:${F.col};margin-top:4px">${F.ranks[G.fac.rank]}</p><div class="small">${F.ranks.map((r,i)=>`<span style="color:${i<=G.fac.rank?F.col:'#5a5262'}">${r}</span>`).join(' → ')}</div>
  <div style="margin-top:12px"><b>${m?m.n:'No orders'}</b><p class="small">${m?`${m.d}<br>Defeat ${MOBS[m.mob].n}: ${pr} / ${m.c}`:'You have done everything they asked. For now.'}</p>${m?`<button class="${pr>=m.c?'gold':''}" style="margin-top:6px" ${pr>=m.c?'':'disabled'} onclick="facTurnIn()">Report back</button>`:''}</div>
  <button style="margin-top:14px" onclick="leaveFac()">Leave the ${F.n}</button></div>
  <div class="box"><b>${F.kind==='church'?'Church stores':'Under the counter'}</b> <span class="small">· more opens as you rank up</span><div class="inv">${st.length?st.map(([k,p])=>buyTile(k,p)).join(''):'<p class="small">Nothing for you yet.</p>'}</div></div></div>`;}
const _pPeopleV10b=pPeople;pPeople=function(){if(FACV&&FACS[FACV])return pFac();const h=_pPeopleV10b();
 const known=Object.entries(FACS).filter(([k,F])=>F.req()||(G.wr[F.where]||0)>=1||(G.fac&&G.fac.id===k));
 if(!known.length)return h;
 const box=`<h3>Churches and secret societies</h3><div class="grid3">${known.map(([k,F])=>{const mine=G.fac&&G.fac.id===k;
  return `<div class="box click" onclick="FACV='${k}';page()" style="${mine?`border-color:${F.col}`:''}"><b style="color:${F.col}">${F.n}</b> <span class="small">· ${F.kind==='church'?F.org:F.org}</span>
  <p class="small">${mine?`${F.ranks[G.fac.rank]}${facMis()&&facProg()>=facMis().c?' · <span style="color:#8ff0a0">orders done</span>':''}`:F.req()?(G.fac?'Open to you, if you leave your current group.':'They would take you.'):F.rumor}</p></div>`;}).join('')}</div>`;
 const i=h.indexOf('<h3');return i>0?h.slice(0,i)+box+h.slice(i):h+box;};

// ======================= v10c: Loen only (overseas shelved), Hornacis Mountains, green-and-blue map, groups you have to hear about =======================
// ---------- shelve overseas: data stays, for Sequence 6 later ----------
for(const k of ['bayam','sea']){REGIONS[k].hidden=1;REGIONS[k].later='Sequence 6';}
for(const k in ROUTES)if(/bayam|sea/.test(k))delete ROUTES[k];
const hiddenR=k=>!REGIONS[k]||REGIONS[k].hidden;
// ---------- Hornacis Mountains: the Intis border ----------
REGIONS.hornacis={n:'Hornacis Mountains',d:'The range on the Intis border. Smugglers\' roads, mountain beasts, and ruins the churches would rather nobody dug up. Sequence 8 and 7 dangers.',x:13,y:40,
 weather:{fog:12,rain:6,storm:5},
 locs:[{id:'hpass',n:'Hornacis Pass',d:'A smugglers\' road over the border. Bandit Beyonders and mountain beasts.',pool:['panther','raven','rogue8','prowler'].filter(m=>MOBS[m]),cnt:[2,3],scene:'marsh',dz:8,wmob:MOBS.treant?{fog:'treant'}:undefined},
       {id:'hruin',n:'Evernight Ruins',d:'What is left of a nation that worshipped the night. Its shadows still keep watch.',pool:['nshadow','hedgehog','salamander'].filter(m=>MOBS[m]),cnt:[2,3],scene:'chapel',dz:7}],
 contacts:[],town:{sky:'#38404a',bld:['#3a3834','#34302c','#3a3430','#30342e','#38342e'],fog:1}};
for(const l of REGIONS.hornacis.locs)if(!l.wmob)delete l.wmob;
MENTORS.hornacis=MENTORS.backlund;
Object.assign(ROUTES,{'tingen-hornacis':{cost:12,n:'Coach west through Sivellaus'},'backlund-hornacis':{cost:16,n:'Coach west'}});
LOEN_R.push('hornacis');
const _travelV10c=travel;travel=function(k){if(hiddenR(k)){toast('No ship will take you there yet.');return;}return _travelV10c(k);};
const _pageV10c=page;page=function(t){if(G&&hiddenR(G.region)){G.region='pritz';save();setTimeout(()=>toast('The overseas routes are closed for now. You are back in Pritz Harbor.'),50);}return _pageV10c(t);};

// ---------- the map: blue sea, dark green Loen ----------
const MW=150,MH=120;
MAPTOWNS.splice(0,MAPTOWNS.length,['Constant',22,35],['Enmat Harbor',87,60],['Stoen',77,52],['Winter County',55,18],['Desi County',35,104],['Awwa County',52,48]);
MAPWAY.splice(0,MAPWAY.length,['tingen','backlund',[[66,62],[64,72],[63,80]]],['backlund','pritz',[[68,92]]],['tingen','hornacis',[[54,50],[34,44],[20,41]]],['backlund','hornacis',[[50,84],[30,60],[16,46]]]);
drawMap=function(id){const c=$(id);if(!c)return;const d=devicePixelRatio||1,cp=Math.max(1,Math.round(5*d));c.width=MW*cp;c.height=MH*cp;c.style.width=c.width/d+'px';c.style.height=c.height/d+'px';
 const x=c.getContext('2d'),P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 const at=(X,y)=>(LOEN[y]||'')[X]||'.',land=(X,y)=>at(X,y)!=='.';
 // sea: deep blue, lighter near the coast, wave dashes
 P(0,0,MW,MH,'#1a3048');
 for(let y=0;y<MH;y++)for(let X=0;X<MW;X++){if(land(X,y))continue;let near=0;for(let r=1;r<=3&&!near;r++)if(land(X-r,y)||land(X+r,y)||land(X,y-r)||land(X,y+r))near=r;
  if(near===1)P(X,y,'#2a4a66');else if(near===2)P(X,y,'#234160');else if(near===3)P(X,y,'#1e3954');}
 for(let y=2;y<MH;y+=4)for(let X=(y*5)%9;X<MW;X+=9+(y*X)%5)if(!land(X,y)&&!land(X+2,y)&&!land(X,y-1))P(X,y,'#26425e',3,1);
 // land
 for(let y=0;y<MH;y++)for(let X=0;X<MW;X++){const v=at(X,y);if(v==='.')continue;
  const coast=!land(X-1,y)||!land(X+1,y)||!land(X,y-1)||!land(X,y+1);
  if(v==='f'){const fe=y<22?['#2c3a38','#30403c','#4a5a50']:['#3a3a28','#40402c','#5a5a3c'];const b=at(X-1,y)==='L'||at(X+1,y)==='L'||at(X,y-1)==='L'||at(X,y+1)==='L';
   P(X,y,coast?fe[2]:b?'#1c241a':(X*5+y*3)%13===0?fe[1]:fe[0]);continue;}
  const border=['f'].includes(at(X-1,y))||at(X+1,y)==='f'||at(X,y-1)==='f'||at(X,y+1)==='f';
  const n=(X*7+y*13)%17;P(X,y,coast?'#8aa860':border?'#c9a24a':n===0?'#3a5230':n<3?'#324a2a':'#2c4226');
  if(coast&&!land(X,y+1))P(X,y,'#6a8a48');}
 // hills and the Hornacis range
 for(const [hx,hy] of [[10,32],[14,36],[9,40],[13,44],[17,39],[18,33],[11,48],[20,45]]){for(let k=0;k<4;k++){P(hx-k,hy+k,'#5a5a4e',1,1);P(hx+k,hy+k,'#3a3a32',1,1);for(let j=-k+1;j<k;j++)P(hx+j,hy+k,'#48483e');}P(hx,hy,'#e8e4d8');P(hx-1,hy+1,'#c8c4b8');}
 for(const [hx,hy] of [[58,14],[62,16],[74,30],[78,28]]){P(hx-1,hy+1,'#46603a',3,1);P(hx,hy,'#52703e');}
 // Tussock river
 for(const [X,y] of [[69,52],[68,55],[67,58],[66,61],[66,64],[65,67],[65,70],[64,73],[64,76],[63,79],[63,82],[63,85],[64,88],[66,90],[68,92],[71,94],[74,95]])P(X,y,'#3a6a90');
 // routes
 for(const [a,b,pts] of MAPWAY){const A=REGIONS[a],Bq=REGIONS[b];if(!A||!Bq)continue;const L=[[A.x,A.y],...pts,[Bq.x,Bq.y]];let k=0;
  for(let i=0;i<L.length-1;i++){const [x0,y0]=L[i],[x1,y1]=L[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let j=0;j<n;j++)if((k++)%3<2)P(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n),b==='pritz'?'#7ab0d8':'#d8ccb0');}}
 for(const [n,X,y] of MAPTOWNS)P(X,y,'#d8ccb0');
 x.textAlign='center';x.fillStyle='#4a6a88';x.font=`italic ${Math.round(cp*3.4)}px Georgia,serif`;x.fillText('Sonia Sea',128*cp,70*cp);x.fillText('North Sea',95*cp,10*cp);
 x.fillStyle='#a8c080';x.font=`${Math.round(cp*5)}px Georgia,serif`;x.fillText('LOEN',42*cp,74*cp);
 x.fillStyle='#8a8a70';x.font=`${Math.round(cp*2.6)}px Georgia,serif`;x.fillText('FEYSAC',72*cp,5*cp);x.fillText('INTIS',8*cp,95*cp);
 // compass
 const cx=136,cy=104;P(cx,cy-5,'#c9a24a',1,11);P(cx-5,cy,'#c9a24a',11,1);P(cx,cy-6,'#e8e2d4');x.fillStyle='#c9a24a';x.font=`${Math.round(cp*2.6)}px Georgia,serif`;x.fillText('N',(cx+.5)*cp,(cy-7)*cp);
 // frame
 x.strokeStyle='#c9a24a55';x.lineWidth=Math.max(1,cp/2);x.strokeRect(cp,cp,(MW-2)*cp,(MH-2)*cp);};
pMap=function(){AFTER.push(()=>drawMap('wmap'));const nodes=Object.entries(REGIONS).filter(([k])=>!hiddenR(k));
 const pos=(X,y)=>`left:${X/MW*100}%;top:${y/MH*100}%`;
 return `<h2>Map</h2><p class="small">The Kingdom of Loen. Ships beyond the Sonia Sea come later.</p>
 <div style="position:relative;margin-top:12px;display:inline-block;border:1px solid var(--line);line-height:0"><canvas id="wmap" width="${MW*5}" height="${MH*5}"></canvas>
 ${MAPTOWNS.map(([n,X,y])=>`<div style="position:absolute;${pos(X,y)};transform:translate(6px,-50%);font-size:11px;line-height:1;color:#c8d0b8;opacity:.75;pointer-events:none;white-space:nowrap;text-shadow:0 1px 2px #000">${n}</div>`).join('')}
 ${nodes.map(([k,r])=>`<div class="node ${G.region===k?'here':''}" style="${pos(r.x,r.y)};line-height:1.3" onclick="travel('${k}')"><div class="dot"></div><div class="lab">${r.n}${G.region===k?' · you are here':''}</div></div>`).join('')}</div>
 <div class="grid2" style="margin-top:12px">${nodes.map(([k,r])=>{const rt=route(G.region,k);return `<div class="box"><b>${r.n}</b><p class="small">${r.d}</p>${G.region===k?'<p class="small">You are here.</p>':rt?`<button style="margin-top:6px" onclick="travel('${k}')" ${!passFree(k)&&!can(rt.cost)?'disabled':''}>${rt.n} · ${passFree(k)?'Free (Loen Rail Pass)':cash(rt.cost)}</button>`:'<p class="small">No direct route from here.</p>'}</div>`;}).join('')}</div>`;};

// ---------- groups: hidden until you hear of them; formulas come from their orders ----------
const FHEAR={night:()=>(G.wr.tingen||0)>=2,storm:()=>(G.wr.pritz||0)>=1||G.region==='pritz',psy:()=>!!G.met.aldous,dem:()=>!!G.met.rouge,aurora:()=>(G.kills.cultist||0)>=2};
const FHOW={night:'Townsfolk mutter that the Blackthorn Security Company handles the cases the police won\'t touch.',storm:'Sailors say the Storm church keeps armed Beyonders on the docks.',psy:'Professor Aldous mentions colleagues who study the mind after hours.',dem:'Madame Rouge\'s club, people whisper, has a back room for her real guests.',aurora:'A dying cultist gasps about the Aurora, and a Creator who rewards the strong.'};
function heardFac(){if(!G||!G.party)return;v9fix();if(!G.wr)G.wr={};G.heard=G.heard||{};for(const k in FACS)if(!G.heard[k]&&FHEAR[k]&&FHEAR[k]()){G.heard[k]=1;setTimeout(()=>toast(`<b style="color:${FACS[k].col}">${FACS[k].n}</b> · ${FHOW[k]}`),300);}}
const _pageV10c2=page;page=function(t){heardFac();return _pageV10c2(t);};
// joining gives nothing up front: each completed order earns the next formula
joinFac=function(id){const F=FACS[id];if(G.fac){toast(`Leave the ${FACS[G.fac.id].n} first.`);return;}if(!F.req())return;
 G.fac={id,rank:0,mi:0,base:G.kills[F.m[0].mob]||0};save();toast(`<b style="color:${F.col}">You join the ${F.n}.</b> ${F.ranks[0]}. Do their orders to earn their formulas.`);page();};
// group shops: their gear on top of ingredients
const FGEAR={night:{silverdagger:30,bell:65,watch:28},storm:{heavyrev:50,vest:42,shackle:75},psy:{pendant:18,watch:28,glasseye:90},dem:{mirror:65,rose:50,matchbox:90},aurora:{bonecharm:75,noose:80,doll:110}};
const _facStoreV10c=facStore;
function pFac2(){const F=FACS[FACV],mine=G.fac&&G.fac.id===FACV;let h=pFac();
 h=h.replace(/Joining gets you the [^.;]*?formula; each rank brings the next\./,`Each order you complete earns the next formula: ${PATHS[F.path]?[9,8,7,6].map(s=>PATHS[F.path].seq[seqIdx(s)]).join(', then '):''}.`).replace('They will give you a formula you are missing, and sell Beyonder Characteristics.','Each order earns a formula you are missing. They sell Beyonder Characteristics.');
 if(mine){const g=Object.entries(FGEAR[FACV]||{}).filter(([i])=>ITEMS[i]).filter((e,i)=>i<=G.fac.rank);
  if(g.length){const i=h.lastIndexOf('</div></div>');h=h.slice(0,i)+`<div style="margin-top:10px"><b>Gear</b><div class="inv">${g.map(([i,p])=>buyTile(i,p)).join('')}</div></div>`+h.slice(i);}
  const m=facMis();if(m){const p=F.path||me().path,s=[9,8,7,6].find(s=>p&&RECIPE[p+s]&&!G.formulas[p+s]);if(p&&s)h=h.replace('Report back</button>',`Report back</button><span class="small" style="margin-left:8px">Reward: the ${PATHS[p].seq[seqIdx(s)]} formula</span>`);}}
 return h;}
pPeople=function(){if(FACV&&FACS[FACV])return pFac2();FACV=null;const h=_pPeopleV10b.call(this);
 const known=Object.entries(FACS).filter(([k])=>G.heard&&G.heard[k]||(G.fac&&G.fac.id===k));if(!known.length)return h;
 const box=`<h3>Churches and secret societies</h3><div class="grid3">${known.map(([k,F])=>{const mine=G.fac&&G.fac.id===k;
  return `<div class="box click" onclick="FACV='${k}';page()" style="${mine?`border-color:${F.col}`:''}"><b style="color:${F.col}">${F.n}</b> <span class="small">· ${F.org}</span>
  <p class="small">${mine?`${F.ranks[G.fac.rank]}${facMis()&&facProg()>=facMis().c?' · <span style="color:#8ff0a0">orders done</span>':''}`:F.req()?(G.fac?'Open to you, if you leave your current group.':'They would take you.'):F.rumor}</p></div>`;}).join('')}</div>`;
 const i=h.indexOf('<h3');return i>0?h.slice(0,i)+box+h.slice(i):h+box;};

// ======================= v10d: where to find each potion ingredient =======================
function matWhere(k){const out=[];if(k==='water')return 'Apothecary, any town';
 for(const [id,M] of Object.entries(MOBS)){const d=(M.drop||[]).find(x=>x[0]===k);if(!d)continue;
  const at=Object.entries(REGIONS).filter(([rk,r])=>!r.hidden).flatMap(([rk,r])=>r.locs.filter(l=>(l.pool||[]).includes(id)||(l.boss||[]).includes(id)||Object.values(l.wmob||{}).includes(id)).map(l=>{const w=Object.entries(l.wmob||{}).find(([w,m])=>m===id);return `${l.n}${w?` (${WEATHER[w[0]].n.toLowerCase()})`:''}`;}));
  if(at.length)out.push(`${G.seen[id]?MOBS[id].n:'an unknown creature'} ${Math.round(d[1]*100)}% · ${[...new Set(at)].join(', ')}`);}
 for(const [v,V] of Object.entries(VENUES))if(V.pool&&V.pool[k]!=null&&!hiddenR(V.region))out.push(`${G.unlocked[v]?V.n:'a hidden shop'} in ${REGIONS[V.region].n} · ${cashT(V.pool[k])}`);
 if(G.fac){const st=facStore(FACS[G.fac.id]).find(([m])=>m===k);if(st)out.push(`${FACS[G.fac.id].n} store · ${cashT(st[1])}`);}
 return out.length?out.join('<br>'):'Nobody you know of has it.';}

// ======================= v11: Hermit, Paragon, Hanged Man, Black Emperor (Seq 9-7, LotM wiki) =======================
PATHS.hermit={n:'Hermit',alias:'Mystery Pryer Pathway',eye:'#9a7ad8',seq:['Mystery Pryer','Melee Scholar','Warlock','Scrolls Professor','Constellations Master','Mysticologist','Clairvoyant','Sage','Knowledge Emperor','Hermit'],
 d:['A rough grasp of every mystical art: magic, witchcraft, divination and ritual.','Combat Prying: they study fighting itself, and master many martial styles.','Spellcasting: knowledge turned into spells, plus premonitions from their Spirituality.'],
 sk:[['pry','hex'],['combatpry','scholarguard'],['arcanebolt','wardsigil']],caps:[{phy:6,end:6,mnd:9,spi:12,spd:6},{phy:12,end:11,mnd:14,spi:19,spd:11}]};
PATHS.para={n:'Paragon',alias:'Savant Pathway',eye:'#d09040',seq:['Savant','Archaeologist','Appraiser','Artisan','Astronomer','Alchemist','Arcane Scholar','Knowledge Magister','Illuminator','Paragon'],
 d:['Recall: they remember everything they have ever learned. Aqua regia, nitroglycerin, gears.','A tough body, survival skills, and the taboos of old ruins.','Appraisal: they read the powers and dangers of any Beyonder item at a glance.'],
 sk:[['recall','nitro'],['survival','taboo'],['appraise','relic']],caps:[{phy:6,end:7,mnd:11,spi:9,spd:6},{phy:10,end:12,mnd:16,spi:13,spd:10}]};
PATHS.hang={n:'Hanged Man',alias:'Secrets Suppliant Pathway',eye:'#b02838',seq:['Secrets Suppliant','Listener','Shadow Ascetic','Rose Bishop','Shepherd','Black Knight','Trinity Templar','Profane Presbyter','Dark Angel','Hanged Man'],
 d:['High Spirituality that senses horrible things, and prayers to secret existences. Poor fighters.','Listen: they hear the whispers of distorted entities. Every Listener is mad inside.','Summon and manipulate Shadows, Shadow Curses, and lurking in the dark.'],
 sk:[['whisper','aurasense'],['listen','madwhisper'],['shadowsummon','shadowcurse']],caps:[{phy:5,end:6,mnd:9,spi:13,spd:6},{phy:8,end:9,mnd:15,spi:21,spd:10}]};
PATHS.emp={n:'Black Emperor',alias:'Lawyer Pathway',eye:'#8ab0a0',seq:['Lawyer','Barbarian','Briber','Baron of Corruption','Mentor of Disorder','Earl of the Fallen','Frenzied Mage','Duke of Entropy','Prince of Abolition','Black Emperor'],
 d:['Eloquence that bends judgment, and a nose for loopholes and weaknesses.','What the law cannot solve, force will. A body that breaks the rules, and an unbending mind.','Bribes, real or symbolic: Weaken, Charm, Arrogance, Connection.'],
 sk:[['eloquence','loophole'],['barbarian','unbowed'],['bribeweak','bribecharm']],caps:[{phy:7,end:7,mnd:10,spi:8,spd:7},{phy:16,end:16,mnd:15,spi:11,spd:11}]};
const NEWP=['hermit','para','hang','emp'];
for(const k of NEWP){PK.push(k);const c=PATHS[k].caps;c[2]={};for(const s in STATS)c[2][s]=Math.round(c[1][s]*1.8);}
for(let i=FUTURE.length-1;i>=0;i--)if(['Hermit','Paragon','Hanged Man','Black Emperor'].includes(FUTURE[i][0]))FUTURE.splice(i,1);
// ---- a new status: Weakened ----
STATUS.weak={g:'↓',c:'#b0b0b8',n:'Weakened',d:'Deals 40% less damage.',u:'rounds'};
const _calcV11=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcV11(base,el,kind,tg,src,scale);const S=src&&ST(src);if(S&&S.fx&&S.fx.weak){r.v=Math.max(1,Math.round(r.v*.6));r.sub=(r.sub?r.sub+' ':'')+'−40% weak';}return r;};
const _endRoundV11=endRound;endRound=function(){if(B)for(const e of [...Object.values(B.E),...Object.values(B.P)])if(e.fx.weak&&--e.fx.weak<=0)delete e.fx.weak;return _endRoundV11.apply(this,arguments);};
// ---- skills ----
Object.assign(SKILLS,{
 pry:{n:'Mystery Prying',sp:3,tg:'foe',tag:'Reveal · Expose',d:'Pry at what it really is: revealed 3, exposed 1',st:{k:'revealed',v:3},also:{k:'exposed',v:1},vfx:'pry'},
 hex:{n:'Witchcraft Hex',sp:4,tg:'foe',tag:'Light Spirit · Unlucky',d:'A crude hex: −25% hit for 2 rounds',hit:{el:'spirit',base:7,acc:100,sc:'spi'},st:{k:'unlucky',v:2},vfx:'hex'},
 combatpry:{n:'Combat Prying',sp:4,tg:'foe',tag:'Heavy Physical',d:'You have studied this fight. Find the gap, then strike it',hit:{el:'phys',base:13,acc:100,sc:'phy'},vfx:'combatpry'},
 scholarguard:{n:'Studied Stance',sp:3,tg:'self',tag:'Guard · Buff',d:'A stance from a manual you memorised: Guard, Rage 1',st:{k:'guard',v:1},also:{k:'rage',v:1},vfx:'scholarguard'},
 arcanebolt:{n:'Arcane Bolt',sp:7,tg:'foe',tag:'Heavy Spirit',d:'Focus, symbol, incantation: a spell built from knowledge',hit:{el:'spirit',base:18,acc:100,sc:'spi'},vfx:'arcanebolt'},
 wardsigil:{n:'Ward Sigil',sp:6,tg:'party',tag:'Ward · Party',d:'A premonition, and a sigil drawn just in time: party Ward 10',st:{k:'ward',v:10},vfx:'wardsigil'},
 recall:{n:'Recall',sp:3,tg:'foes',tag:'Reveal · All',d:'You remember exactly what these things are: every foe revealed 2',st:{k:'revealed',v:2},vfx:'recall'},
 nitro:{n:'Nitroglycerin',sp:5,tg:'foes',tag:'Medium Physical · All',d:'A flask you mixed this morning. Throw it',hit:{el:'phys',base:9,acc:95,sc:'spi'},vfx:'nitro'},
 survival:{n:'Survival Kit',sp:4,tg:'self',tag:'Heal · Guard',d:'Bandage, splint, keep going: +14 HP, Guard',heal:{hp:14},st:{k:'guard',v:1},vfx:'survival'},
 taboo:{n:'Ruin Taboo',sp:5,tg:'foe',tag:'Medium Mind · Expose',d:'Speak the taboo its ruin was built on: exposed 2',hit:{el:'mind',base:9,acc:100,sc:'spi'},st:{k:'exposed',v:2},vfx:'taboo'},
 appraise:{n:'Appraisal',sp:5,tg:'foe',tag:'Strip · Debuff',d:'Read its powers and its flaws at a glance: strips buffs, exposed 2',custom:'decrypt',vfx:'appraise'},
 relic:{n:'Relic Activation',sp:7,tg:'foe',tag:'Heavy Spirit',d:'Wake an old item\'s power, safely. Mostly',hit:{el:'spirit',base:17,acc:100,sc:'spi'},vfx:'relic'},
 whisper:{n:'Secret Prayer',sp:4,tg:'foe',tag:'Medium Mind · Daze',d:'Pray to something beyond the veil, aloud: 30% daze',hit:{el:'mind',base:10,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.3,lab:'Dazed'},vfx:'whisper'},
 aurasense:{n:'Aura Sense',sp:3,tg:'foes',tag:'Reveal · All',d:'Feel the eyes behind the veil, and theirs: every foe revealed 2',st:{k:'revealed',v:2},vfx:'aurasense'},
 listen:{n:'Listen',sp:6,tg:'foe',tag:'Heavy Mind',d:'Repeat what the whispers tell you, to its face',hit:{el:'mind',base:15,acc:100,sc:'spi'},vfx:'listen'},
 madwhisper:{n:'Mad Whispers',sp:6,tg:'foes',tag:'Light Mind · All',d:'Let them hear it too: exposed 1',hit:{el:'mind',base:7,acc:100,sc:'spi'},st:{k:'exposed',v:1},vfx:'madwhisper'},
 shadowsummon:{n:'Summon Shadows',sp:7,tg:'foe',tag:'Heavy Physical · Bind',d:'Call something from the shadows to hold it: 40% bound',hit:{el:'phys',base:15,acc:95,sc:'spi'},st:{k:'panic',v:1,ch:.4,lab:'Bound'},vfx:'shadowsummon'},
 shadowcurse:{n:'Shadow Curse',sp:6,tg:'foe',tag:'Medium Spirit · Weaken',d:'Curse it through its own shadow: Weakened 2',hit:{el:'spirit',base:12,acc:100,sc:'spi'},st:{k:'weak',v:2},vfx:'shadowcurse'},
 eloquence:{n:'Eloquence',sp:4,tg:'foe',tag:'Weaken',d:'Talk it into doubting itself: Weakened 2. Never resisted',st:{k:'weak',v:2},vfx:'eloquence'},
 loophole:{n:'Loophole',sp:4,tg:'foe',tag:'Medium Physical · Expose',d:'Find the gap in its rules and use it: exposed 2',hit:{el:'phys',base:10,acc:100,sc:'phy'},st:{k:'exposed',v:2},vfx:'loophole'},
 barbarian:{n:'Barbarous Blow',sp:5,tg:'foe',tag:'Heavy Physical',d:'What the law cannot settle, force will',hit:{el:'phys',base:16,acc:95,sc:'phy'},vfx:'barbarian'},
 unbowed:{n:'Unbowed',sp:3,tg:'self',tag:'Guard · Restore Mind',d:'Nothing gets into your head: Guard, +12 Mind',heal:{mind:12},st:{k:'guard',v:1},vfx:'unbowed'},
 bribeweak:{n:'Bribe: Weaken',sp:6,tg:'foes',tag:'Weaken · All',d:'Toss a coin their way. It counts: every foe Weakened 2',st:{k:'weak',v:2},vfx:'bribeweak'},
 bribecharm:{n:'Bribe: Charm',sp:6,tg:'foe',tag:'Charm',d:'A gift it can\'t refuse: 70% it loses its turn',st:{k:'panic',v:1,ch:.7,lab:'Charmed'},vfx:'bribecharm'}
});
// ---- materials (LotM wiki formulas) ----
Object.assign(MATS,{
 evileye:NM7('Cornea from a Nightmare Evil Eye','eye','#ff4060','Nightmare Evil Eyes, Khoy University Library.'),eyepus:NM7('Nightmare Evil Eye Pus','vial','#a0a040','Nightmare Evil Eyes.'),cursedcrystal:NM7('Cursed Crystal','crystal','#6a3a8a','Antique dealers and smugglers.'),
 ironspine:NM7('Iron-Armed Therianthrope Spine','organ','#8a8a90','Iron-Armed Therianthropes, Hornacis Pass.'),turtleheart:NM7('Four-Eyed Green Turtle Heart','organ','#3a8a4a','Four-Eyed Green Turtles, Pritz Tide Flats.'),turtleshell:NM7('Green Turtle Shell Powder','vial','#6aa060','Four-Eyed Green Turtles.'),
 antler:NM7('Deer-Headed Therianthrope Antlers','plant','#c8a880','Deer-Headed Therianthropes, the Sunken Temple.'),grayeye:NM7('Grandmother Gray Bird Eyeball','eye','#a0a0a8','Grandmother Gray Birds, the Sunken Temple.'),grayfeather:NM7('Grandmother Gray Bird Feathers','plant','#8a8a90','Grandmother Gray Birds.'),
 snowbrain:NM7('High Mountain Snowman Brain Core','orb','#e0f0ff','High Mountain Snowmen, Hornacis Foothills.'),libshadow:NM7('Library Shadow Spirit Crystal','crystal','#4a4a6a','Library Shadow Spirits, Khoy University Library.'),snowblood:NM7('High Mountain Snowman Blood','vial','#c0d8f0','High Mountain Snowmen.'),
 tombshadow:NM7('Ancient Tomb Shadow Crystal','crystal','#3a3040','Ancient Tomb Shadows, the Evernight Ruins.'),ruinspine:NM7('Ruin Wanderer Spinal Cord','organ','#8a7a6a','Ruin Wanderers, the Evernight Ruins.'),tombdust:NM7('Ancient Tomb Shadow Dust','vial','#5a5060','Ancient Tomb Shadows.'),
 spiriteye:NM7('Spirit World Evil Eye','eye','#c080ff','Spirit World Evil Eyes, the Sunken Temple.'),skinscroll:NM7('Human-Skin Ancient Scroll','plant','#d8b8a0','Human-Skin Scrolls, the Sunken Temple.'),eyetears:NM7('Spirit World Evil Eye Tears','vial','#d0b0ff','Spirit World Evil Eyes.'),
 blackshroom:NM7('Singing Black Mushroom','plant','#2a2a30','Singing Black Mushrooms, Tingen Outskirts.'),darkbat:NM7('Darkness Bat','organ','#1a1a24','Darkness Bats, Backlund Sewers.'),poisonshroom:NM7('Poisonous Mushroom','plant','#a04040','Singing Black Mushrooms.'),
 catear:NM7('Ear of a Black Cat of Misfortune','organ','#1a1a1a','Black Cats of Misfortune, the Bridge.'),burrowheart:NM7('Burrow Crawler Heart','organ','#8a5a3a','Burrow Crawlers, Backlund Sewers.'),catheart:NM7('Heart of a Black Cat of Misfortune','organ','#3a1a1a','Black Cats of Misfortune.'),
 shadowworm:NM7('Shadow Worm','insect','#2a1a3a','Shadow Worms, the Sunken Temple.'),goathorn:NM7('Blood-Eyed Black Goat Horn','plant','#3a3a3a','Blood-Eyed Black Goats, the Sunken Temple.'),goattail:NM7('Blood-Eyed Black Goat Tail','plant','#2a2a2a','Blood-Eyed Black Goats.'),
 wisdomfruit:NM7('Wisdom Fruit','plant','#c0d060','Antique dealers and smugglers.'),mazetongue:NM7('Maze Parrot Tongue','organ','#e06060','Maze Parrots, Pritz Docks.'),mazeblood:NM7('Maze Parrot Blood','vial','#c03030','Maze Parrots.'),
 madgrass:NM7('Grass of Madness','plant','#6a8a2a','Grass of Madness, Hornacis Pass.'),rhinohorn:NM7('Land Rhinoceros Core Horn Crystal','crystal','#a8a090','Land Rhinoceroses, Hornacis Pass.'),walnut:NM7('Deep-Grained Walnut','plant','#7a5a3a','Antique dealers.'),
 weepflower:NM7('Weeping Infant Flower','plant','#e0c0d0','Weeping Infant Flowers, the Sunken Temple.'),cannabis:NM7('Strange-Faced Cannabis Crystal','crystal','#80a060','Smugglers.'),jimson:NM7('Golden Jimsonweed Juice','vial','#e0c040','Antique dealers and smugglers.')});
for(const p of NEWP)for(const s of [9,8,7])if(!MATS['c_'+p+s])MATS['c_'+p+s]={n:`${PATHS[p].seq[seqIdx(s)]} Characteristic`,ic:['orb',PATHS[p].eye],d:`Left behind by a Sequence ${s} ${PATHS[p].n} Beyonder. Replaces the main ingredients of the ${PATHS[p].seq[seqIdx(s)]} potion.`,char:1,sell:s===9?60:s===8?160:420};
Object.assign(RECIPE,{
 hermit9:{main:{evileye:'1 cornea from a Nightmare Evil Eye',cursedcrystal:'1 piece of a Cursed Crystal'},extra:'eyepus'},
 hermit8:{main:{ironspine:'The spine of an Iron-Armed Therianthrope',turtleheart:'The heart of a Four-Eyed Green Turtle'},extra:'turtleshell'},
 hermit7:{main:{antler:'1 Deer-Headed Therianthrope\'s antlers',grayeye:'1 eyeball of a Grandmother Gray Bird'},extra:'grayfeather'},
 para9:{main:{snowbrain:'The brain core of a High Mountain Snowman',libshadow:'The crystalline matter of a Library Shadow Spirit'},extra:'snowblood'},
 para8:{main:{tombshadow:'The crystallization of an Ancient Tomb Shadow',ruinspine:'The spinal cord of a Ruin Wanderer'},extra:'tombdust'},
 para7:{main:{spiriteye:'1 Spirit World Evil Eye',skinscroll:'1 Human-Skin Ancient Scroll'},extra:'eyetears'},
 hang9:{main:{blackshroom:'A Singing Black Mushroom',darkbat:'A Darkness Bat'},extra:'poisonshroom'},
 hang8:{main:{catear:'Ear of a Black Cat of Misfortune',burrowheart:'Heart of a Burrow Crawler'},extra:'catheart'},
 hang7:{main:{shadowworm:'A Shadow Worm',goathorn:'Horn of a Blood-Eyed Black Goat'},extra:'goattail'},
 emp9:{main:{wisdomfruit:'One Wisdom Fruit',mazetongue:'The tongue of a Maze Parrot'},extra:'mazeblood'},
 emp8:{main:{madgrass:'Grass of Madness',rhinohorn:'Core horn crystal of a Land Rhinoceros'},extra:'walnut'},
 emp7:{main:{weepflower:'1 Weeping Infant Flower',cannabis:'Strange-Faced Cannabis Crystal'},extra:'jimson'}});
// ---- creatures ----
const LK=(id,o)=>({...(MOBS[id]?MOBS[id].look:{}),...o});
Object.assign(MOBS,{
 evileye:MB('Nightmare Evil Eye',9,24,36,6,9,['curse','wail','curse'],LK('wraith',{col:'#3a2a4a',eyec:'#ff4060'}),{drop:[['evileye',.5],['eyepus',.6]],dodge:10}),
 libshade:MB('Library Shadow Spirit',9,22,40,6,11,['wail','curse','ink'],LK('wraith',{col:'#4a4a6a',eyec:'#c0c8ff'}),{drop:[['libshadow',.5]],dodge:15}),
 snowman:MB('High Mountain Snowman',9,46,20,8,7,['strike','smash','strike'],LK('lostb',{col:'#d8e0e8',eyec:'#203040'}),{drop:[['snowbrain',.5],['snowblood',.6]]}),
 singshroom:MB('Singing Black Mushroom',10,22,26,4,5,['wail','curse'],{model:'mound',hound:1,col:'#2a2a30',eyec:'#c0a0ff'},{drop:[['blackshroom',.5],['poisonshroom',.6]],gold:3}),
 darkbat:MB('Darkness Bat',9,18,20,6,15,['bite','wail','bite'],LK('parrot',{col:'#16141c',eyec:'#ff3040'}),{drop:[['darkbat',.5]],dodge:20}),
 mazeparrot:MB('Maze Parrot',9,18,24,5,14,['bite','wail','curse'],LK('parrot',{col:'#8a2a6a',eyec:'#ffe040'}),{drop:[['mazetongue',.5],['mazeblood',.6]],dodge:20}),
 irontherian:MB('Iron-Armed Therianthrope',8,70,30,11,9,['strike','smash','pounce'],LK('lostb',{col:'#6a6a72',eyec:'#ffb040'}),{drop:[['ironspine',.5]]}),
 greenturtle:MB('Four-Eyed Green Turtle',8,66,30,8,5,['bite','ward','bite'],{model:'mound',hound:1,col:'#2a5a3a',eyec:'#e0ff60'},{drop:[['turtleheart',.5],['turtleshell',.6]]}),
 tombshadow:MB('Ancient Tomb Shadow',8,40,56,9,11,['wail','curse','drag'],LK('wraith',{col:'#2a2430',eyec:'#e0c070'}),{drop:[['tombshadow',.5],['tombdust',.6]],dodge:15}),
 ruinwander:MB('Ruin Wanderer',8,56,36,10,10,['strike','pounce','strike'],LK('lostb',{col:'#5a4a3a',eyec:'#a0ffa0'}),{drop:[['ruinspine',.5]]}),
 misfortcat:MB('Black Cat of Misfortune',8,36,40,9,15,['bite','curse','pounce'],LK('rabbit',{col:'#141416',eyec:'#ffe040'}),{drop:[['catear',.5],['catheart',.5]],dodge:20}),
 burrowcrawler:MB('Burrow Crawler',8,52,24,9,8,['bite','drag','ward'],LK('gemworm',{col:'#7a5236',eyec:'#ff9040'}),{drop:[['burrowheart',.5]]}),
 landrhino:MB('Land Rhinoceros',8,84,24,12,7,['smash','strike','roar'],LK('lostb',{col:'#8a8478',eyec:'#e0d0a0'}),{drop:[['rhinohorn',.5]]}),
 madgrass:MB('Grass of Madness',8,40,44,8,9,['curse','wail','drag'],LK('bramble',{col:'#4a6a1a',eyec:'#ff40ff'}),{drop:[['madgrass',.6]]}),
 deertherian:MB('Deer-Headed Therianthrope',7,150,80,15,11,['strike','smash','roar'],LK('lostb',{col:'#7a5a3a',eyec:'#ffffff'}),{drop:[['antler',.5]]}),
 graybird:MB('Grandmother Gray Bird',7,90,110,13,15,['bite','curse','wail'],LK('parrot',{col:'#8a8a90',eyec:'#ff2020'}),{drop:[['grayeye',.5],['grayfeather',.6]],dodge:20}),
 spiriteye:MB('Spirit World Evil Eye',7,90,150,14,12,['curse','wave','curse'].filter(m=>MOVES[m]),LK('wraith',{col:'#4a2a6a',eyec:'#ff80ff'}),{drop:[['spiriteye',.5],['eyetears',.6]],dodge:15}),
 skinscroll:MB('Human-Skin Scroll',7,110,120,13,10,['curse','drag','ward'],LK('wraith',{col:'#d8b8a0',eyec:'#a01010'}),{drop:[['skinscroll',.5]]}),
 shadowworm:MB('Shadow Worm',7,130,90,14,12,['bite','drag','curse'],LK('gemworm',{col:'#1a1020',eyec:'#c060ff'}),{drop:[['shadowworm',.5]]}),
 bloodgoat:MB('Blood-Eyed Black Goat',7,140,90,15,13,['strike','pounce','roar'],LK('hound',{col:'#141414',eyec:'#ff1010'}),{drop:[['goathorn',.5],['goattail',.6]]}),
 weepinfant:MB('Weeping Infant Flower',7,100,140,12,9,['wail','curse','wail'],LK('bramble',{col:'#c8a0b0',eyec:'#ffffff'}),{drop:[['weepflower',.5]]})});
for(const k of ['snowman','irontherian','ruinwander','landrhino','deertherian'])if(MOBS[k].look)MOBS[k].look.big=0;
// ---- where they live ----
const LOC=(r,id)=>REGIONS[r].locs.find(l=>l.id===id);
REGIONS.tingen.locs.push({id:'library',n:'Khoy University Library',d:'The stacks after closing. Shadows read along with you, and something watches from the margins.',pool:['libshade','evileye','larva'],cnt:[1,2],scene:'chapel',dz:9});
LOC('tingen','marsh').pool.push('singshroom');
for(const id of ['sewer'])LOC('backlund',id).pool.push('darkbat','burrowcrawler');
{const b=LOC('backlund','bridge');if(b)b.pool.push('misfortcat');}
LOC('pritz','pdocks').pool.push('mazeparrot');LOC('pritz','pflats').pool.push('greenturtle');
REGIONS.hornacis.locs.unshift({id:'hfoot',n:'Hornacis Foothills',d:'Snow on the high paths even in summer. Something big leaves footprints in it.',pool:['snowman','hound','owl'],cnt:[1,2],scene:'marsh',dz:9});
LOC('hornacis','hpass').pool.push('irontherian','landrhino','madgrass');
Object.assign(LOC('hornacis','hruin'),{dz:8,pool:['tombshadow','ruinwander','hedgehog'].filter(m=>MOBS[m])});
REGIONS.hornacis.locs.push({id:'hdeep',n:'The Sunken Temple',d:'Below the Evernight Ruins. Things down here were worshipped once, and remember it.',pool:['nshadow','deertherian','graybird','spiriteye','skinscroll','shadowworm','bloodgoat','weepinfant'].filter(m=>MOBS[m]),cnt:[2,3],scene:'chapel',dz:7});
// ---- shops for the herb and crystal ingredients ----
Object.assign(VENUES.market_tingen.pool,{cursedcrystal:40,wisdomfruit:35,walnut:8,jimson:22});
Object.assign(VENUES.market_sea.pool,{cursedcrystal:45,wisdomfruit:30,jimson:20,cannabis:60});
if(VENUES.market_backlund)Object.assign(VENUES.market_backlund.pool,{cannabis:55,c_hermit9:120,c_para9:120});
// ---- formulas: Madame Hester (Hermit), a Backlund barrister (Black Emperor), and new groups ----
if(PEOPLE.hester&&PEOPLE.hester.svc)PEOPLE.hester.svc.push({t:2,kind:'formula',f:'hermit9',price:26});
CONTACTS.hale={n:'Mr. Hale',role:'Barrister, Backlund',meet:'He wins cases he has no business winning, and he wants a word with you.',req:()=>(G.wr.backlund||0)>=1,hint:'A barrister in Backlund looks for people who can be persuaded. (Win a fight in Backlund.)',offers:[]};
PEOPLE.hale={at:'bar',look:{coat:'#1c1c24',trim:'#8ab0a0',hat:'top',hair:'#2a2420',skin:'#e2c4a6',long:1},likes:['wisdomfruit','sapphire','walnut'],
 bio:['A barrister who never seems to lose an argument.','People agree with him, and only later wonder why.','He has a formula, and a client who would like it used.'],
 svc:[{t:2,kind:'formula',f:'emp9',price:30},{t:4,kind:'formula',f:'emp8',price:70}]};
REGIONS.backlund.contacts.push('hale');
Object.assign(FACS,{
 know:{n:'Church of Knowledge',org:'Church of the God of Knowledge and Wisdom',kind:'church',where:'backlund',path:'hermit',front:'a Lenburg mission chapel',col:'#a0b8ff',
  rumor:'Missionaries from Lenburg study "unusual" texts in Backlund and want helpers. (Professor Aldous, trust 1, or win 2 fights in Backlund.)',req:()=>trustOf('aldous')>=1||(G.wr.backlund||0)>=2,
  ranks:['Reader','Scribe','Scholar','Archivist'],d:'Foreign scholar-priests who collect knowledge of every kind, and guard the kinds that should not be read.',
  m:[{n:'The library',d:'Something in Khoy University\'s library is looking back at the readers.',mob:'evileye',c:3},{n:'Tomb dust',d:'Ancient Tomb Shadows in the Hornacis ruins. Bring back what they guard.',mob:'tombshadow',c:3},{n:'The eye below',d:'A Spirit World Evil Eye has woken in the Sunken Temple.',mob:'spiriteye',c:2}]},
 steam:{n:'Machinery Hivemind',org:'Church of the God of Steam and Machinery',kind:'church',where:'backlund',path:'para',front:'a Backlund engineering society',col:'#e0a060',
  rumor:'The Steam church\'s engineers recruit people who don\'t panic at strange things. (Win 3 fights in Backlund.)',req:()=>(G.wr.backlund||0)>=3,
  ranks:['Apprentice','Mechanic','Engineer','Deacon'],d:'The Steam church\'s Beyonders. Gears, gunpowder and a deep faith in progress.',
  m:[{n:'Overdue books',d:'Library Shadow Spirits in Khoy University. The church wants samples.',mob:'libshade',c:3},{n:'Dig site',d:'Ruin Wanderers keep killing surveyors in the Hornacis ruins.',mob:'ruinwander',c:3},{n:'The scroll',d:'A scroll of human skin is moving on its own in the Sunken Temple.',mob:'skinscroll',c:2}]}});
FACS.aurora.path='hang';FACS.aurora.d='Worshippers of the True Creator. They teach the Secrets Suppliant pathway freely, ask for terrible things, and do not like being left.';
for(const f of ['know','steam'])FACS[f].m=FACS[f].m.filter(x=>MOBS[x.mob]);
Object.assign(FHEAR,{know:()=>!!G.met.aldous||(G.wr.backlund||0)>=1,steam:()=>(G.wr.backlund||0)>=2});
Object.assign(FHOW,{know:'Professor Aldous mentions Lenburg missionaries in Backlund who collect forbidden books.',steam:'Factory hands say the Steam church\'s engineers handle the accidents nobody can explain.'});
Object.assign(FGEAR,{know:{pendant:18,watch:28,glasseye:90},steam:{heavyrev:50,revolver:24,matchbox:90}});
// ---- acting ----
Object.assign(ACTS,{
 hermit:[[AE('Pry into mysteries: use Mystery Prying 4 times','skill:pry',4),AE('Solve 2 investigations','case',2)],[AE('Study the fight: use Combat Prying 5 times','skill:combatpry',5),AE('Win 3 fights','win',3)],[AE('Cast spells: use Arcane Bolt 5 times','skill:arcanebolt',5),AE('Make foes miss you 4 times','dodge',4)]],
 para:[[AE('Remember: use Recall 4 times','skill:recall',4),AE('Solve 2 investigations','case',2)],[AE('Explore: win 3 fights in the wilds','wild',3),AE('Use Ruin Taboo 3 times','skill:taboo',3)],[AE('Appraise: use Appraisal 4 times','skill:appraise',4),AE('Use Relic Activation 3 times','skill:relic',3)]],
 hang:[[AE('Pray to the veil: use Secret Prayer 4 times','skill:whisper',4),AE('Win 2 fights in fog','fog',2)],[AE('Listen: use Listen 4 times','skill:listen',4),AE('Use Mad Whispers 3 times','skill:madwhisper',3)],[AE('Command shadows: use Summon Shadows 4 times','skill:shadowsummon',4),AE('Curse 3 foes with Shadow Curse','skill:shadowcurse',3)]],
 emp:[[AE('Argue: use Eloquence 4 times','skill:eloquence',4),AE('Exploit loopholes: use Loophole 4 times','skill:loophole',4)],[AE('Settle it by force: use Barbarous Blow 5 times','skill:barbarian',5),AE('Win 2 fights without losing any HP','clean',2)],[AE('Bribe: use Bribe: Weaken 3 times','skill:bribeweak',3),AE('Bribe: use Bribe: Charm 3 times','skill:bribecharm',3)]]});

// ======================= v11 VFX: Hermit, Paragon, Hanged Man, Black Emperor =======================
Object.assign(PIX,{
 rune:["..kkkkk..",".k..w..k.","k..w.w..k","k.w...w.k","kwwwwwwwk","k.w...w.k","k..w.w..k",".k..w..k.","..kkkkk.."],
 hexsig:["....k....","...kwk...","kkkwwwkkk",".kw...wk.","..kw.wk..",".kw.k.wk.","kw.k.k.wk","kkk...kkk"],
 book:["kkkkkkkkk","kwwwkwwwk","kwkwkwkwk","kwwwkwwwk","kwkwkwkwk","kwwwkwwwk","kkkkkkkkk"],
 flask:["..kkk..","..kwk..","..kwk..",".kwwwk.","kwcccwk","kccccck","kccccck",".kkkkk."],
 medkit:["kkkkkkk","kwwcwwk","kwwcwwk","kccccck","kwwcwwk","kwwcwwk","kkkkkkk"],
 skull:[".kkkkk.","kwwwwwk","kwkwkwk","kwwwwwk",".kwkwk.",".kkkkk."],
 gem:["..kkk..",".kwcck.","kwccbck","kccbbck",".kcbbk.","..kbk..","...k..."],
 idol:["..kkk..",".kcwck.",".kccck.","..kck..",".kccck.","kccccck","kkkkkkk"],
 ear:[".kkk.","kwwwk","kw.wk","kww.k",".kwwk","..kwk","..kk."],
 scale:["....k....","kkkkkkkkk","k...k...k","kw..k..wk","kkk.k.kkk","....k....","..kkkkk.."],
 coin:[".kkk.","kwcck","kcwck","kccwk",".kkk."],
 heart:[".kk.kk.","kwwkwwk","kwwwwwk",".kwwwk.","..kwk..","...k..."],
 down:["..kk..","..kk..","..kk..","kkkkkk",".kkkk.","..kk.."]
});
const _playVfxV11=playVfx;
playVfx=function(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 const lunge=(dist,life=60)=>fx2({k:'offs',u:src,keys:[[0,0,0],[.35,D-dr*dist,0],[.7,D-dr*dist,0],[1,0,0]],life});
 const kick=(u,amt=14)=>fx2({k:'offs',u,keys:[[0,0,0],[.3,dr*amt,0],[1,0,0]],life:24});
 switch(kind){
 // ---- Hermit ----
 case 'pry':{anim(src,'mind',60);fx2({k:'lens',x:bd.x,y:bd.y-30,life:46});at(300,()=>fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#e0d0ff',b:'#9a7ad8'},x:h.x,y:h.y-74,life:40,s:3,fadeIn:1}));
  at(700,()=>{fx2({k:'cross',x:bd.x,y:bd.y,life:36,col:'#c0a0ff'});fx2({k:'halo',x:h.x,y:h.y-10,col:'#9a7ad8',life:36});});return {ms:1250};}
 case 'hex':{anim(src,'curse',70);fx2({k:'glyphs',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,life:34});
  at(560,()=>{fx2({k:'pix',r:'hexsig',pal:{k:'#5a2a7a',w:'#c080ff'},x:bd.x,y:dst.y-8,life:44,s:4,fadeIn:1});fx2({k:'shock',x:bd.x,y:dst.y-4,col:'#9a50d0',r0:6,r1:60,life:22,w:2,flat:1});burst(bd.x,bd.y,8,['#c080ff','#5a2a7a']);});return {ms:1150,impact:[600]};}
 case 'combatpry':{fx2({k:'lens',x:bd.x,y:bd.y-20,life:24});at(240,()=>{fx2({k:'fade',u:src,life:12});lunge(60,56);});
  at(600,()=>{shakeT=9;fx2({k:'cross',x:bd.x,y:bd.y,life:30,col:'#ffffff'});fx2({k:'shock',x:bd.x,y:bd.y,col:'#c0a0ff',r0:6,r1:56,life:16,w:3});kick(dst,18);burst(bd.x,bd.y,10,['#ffffff','#9a7ad8'],6);});return {ms:1150,impact:[600]};}
 case 'scholarguard':{anim(src,'cast',50);fx2({k:'pix',r:'book',pal:{k:'#3a2a20',w:'#f4efe4'},x:hs.x,y:hs.y-70,life:40,s:3,fadeIn:1});
  at(380,()=>{fx2({k:'halo',x:bs.x,y:bs.y,col:'#e0c070',life:40});fx2({k:'shock',x:bs.x,y:src.y-4,col:'#e0c070',r0:50,r1:16,life:20,w:2,flat:1});});return {ms:950};}
 case 'arcanebolt':{anim(src,'cast',100);const hx=handOf(src);fx2({k:'pix',r:'rune',pal:{k:'#9a7ad8',w:'#ffffff'},x:hx.x+dr*14,y:hx.y-6,life:60,s:3,fadeIn:1});
  at(250,()=>fx2({k:'shock',x:hx.x+dr*14,y:hx.y,col:'#c0a0ff',r0:40,r1:6,life:22,w:2}));fx2({k:'dim',v:.25,life:70});
  at(650,()=>fx2({k:'orb',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,arc:10,r:4,at:.55,pal:['#ffffff','#c0a0ff','#5a2a9a'],life:26}));
  at(960,()=>{shakeT=11;flash=.25;flashCol='190,160,255';fx2({k:'shock',x:bd.x,y:bd.y,col:'#c0a0ff',r0:8,r1:100,life:24,w:4});fx2({k:'pix',r:'rune',pal:{k:'#5a2a9a',w:'#e0d0ff'},x:bd.x,y:bd.y,life:24,s:4});burst(bd.x,bd.y,14,['#ffffff','#c0a0ff','#9a7ad8'],7);kick(dst);});return {ms:1450,impact:[960]};}
 case 'wardsigil':{anim(src,'cast',80);each((u,i)=>at(i*140,()=>{const b=bodyOf(u);fx2({k:'pix',r:'rune',pal:{k:'#4a8ac8',w:'#c4ecff'},x:b.x,y:b.y-40,life:44,s:3,fadeIn:1});at(300,()=>fx2({k:'halo',x:b.x,y:b.y,col:'#c4ecff',life:40}));}));return {ms:1150};}
 // ---- Paragon ----
 case 'recall':{anim(src,'mind',60);fx2({k:'dim',v:.3,life:70});fx2({k:'pix',r:'book',pal:{k:'#4a3a20',w:'#f0e0b0'},x:hs.x,y:hs.y-74,life:60,s:3,fadeIn:1});
  each((u,i)=>at(300+i*120,()=>{const b=bodyOf(u);fx2({k:'lens',x:b.x,y:b.y-26,life:34});fx2({k:'glyphs',x0:hs.x,y0:hs.y-60,x1:b.x,y1:b.y-20,life:24});}));return {ms:1350};}
 case 'nitro':{anim(src,'throw',60,{rel:18});const hx=handOf(src),ys=(tgs||[]).map(k=>U[k]).filter(Boolean),cx=ys.length?ys.reduce((s,u)=>s+u.x,0)/ys.length:bd.x,cy=ys.length?Math.max(...ys.map(u=>u.y))-40:bd.y;
  fx2({k:'pix',r:'flask',pal:{k:OUT,w:'#e8f0ff',c:'#a0e060'},x:hx.x,y:hx.y-20,life:14,s:3});
  at(240,()=>fx2({k:'orb',x0:hx.x,y0:hx.y-10,x1:cx,y1:cy,arc:70,r:2,at:.8,pal:['#e0ffa0','#a0e060','#4a8a2a'],life:26}));
  at(700,()=>{shakeT=14;flash=.4;flashCol='255,200,120';fx2({k:'shock',x:cx,y:cy+30,col:'#ffd080',r0:10,r1:170,life:26,w:5,flat:1});
   each((u,i)=>{const b=bodyOf(u);fx2({k:'flamecol',u,w:22,h:70,life:26});burst(b.x,b.y,10,['#ffffff','#ffb040','#5a4a3a'],8);for(let j=0;j<6;j++)fx2({k:'debris',x:b.x,y:u.y-6,vx:(Math.random()-.5)*6,vy:-3-Math.random()*3,life:34,col:'#4a4038',s:3});});});return {ms:1400,impact:[700]};}
 case 'survival':{anim(src,'cast',50);fx2({k:'pix',r:'medkit',pal:{k:OUT,w:'#f4efe4',c:'#c03030'},x:hs.x+dr*20,y:hs.y-40,life:36,s:3,fadeIn:1});
  at(350,()=>{for(let i=0;i<10;i++)fx2({k:'ember',x:bs.x+(Math.random()-.5)*30,y:src.y-10,vx:0,vy:-1.4-Math.random(),life:36,col:i%2?'#8ff0a0':'#e8ffe8'});fx2({k:'halo',x:bs.x,y:bs.y,col:'#c8b888',life:34});});return {ms:1000};}
 case 'taboo':{anim(src,'curse',60);fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,col:'#c0a050',life:40});
  at(620,()=>{fx2({k:'pix',r:'skull',pal:{k:'#3a3020',w:'#e8dcb0'},x:h.x,y:h.y-72,life:36,s:4,fadeIn:1});fx2({k:'shout',x:h.x,y:h.y,col:'#c0a050',life:28});fx2({k:'offs',u:dst,keys:[[0,0,0],[.25,-5,0],[.5,5,0],[1,0,0]],life:30});});return {ms:1250,impact:[680]};}
 case 'appraise':{anim(src,'mind',50);fx2({k:'lens',x:bd.x,y:bd.y-30,life:50});at(260,()=>fx2({k:'pix',r:'gem',pal:{k:OUT,w:'#ffffff',c:'#e0a050',b:'#8a5020'},x:hs.x+dr*20,y:hs.y-60,life:40,s:3,fadeIn:1}));
  at(700,()=>{for(let i=0;i<8;i++)fx2({k:'debris',x:bd.x,y:bd.y-20,vx:(Math.random()-.5)*5,vy:-1-Math.random()*3,life:30,col:'#e0a050',s:2});fx2({k:'cross',x:bd.x,y:bd.y,life:34,col:'#e0a050'});});return {ms:1250};}
 case 'relic':{anim(src,'cast',90);const hx=handOf(src);fx2({k:'pix',r:'idol',pal:{k:OUT,c:'#d09040',w:'#fff0c0'},x:hx.x+dr*14,y:hx.y-24,life:56,s:3,fadeIn:1});
  at(200,()=>fx2({k:'halo',x:hx.x+dr*14,y:hx.y-20,col:'#ffd080',life:40}));
  at(700,()=>{fx2({k:'beam',x0:hx.x,y0:hx.y-20,x1:bd.x,y1:bd.y,col:'#ffd080',life:16});fx2({k:'beam',x0:hx.x,y0:hx.y-18,x1:bd.x,y1:bd.y+2,col:'#ffffff',life:10});});
  at(820,()=>{shakeT=10;fx2({k:'shock',x:bd.x,y:bd.y,col:'#ffd080',r0:6,r1:90,life:22,w:4});burst(bd.x,bd.y,12,['#fff0c0','#d09040'],6);kick(dst);});return {ms:1350,impact:[820]};}
 // ---- Hanged Man ----
 case 'whisper':{anim(src,'mind',70);fx2({k:'dim',v:.35,life:70});for(let i=0;i<3;i++)at(i*120,()=>fx2({k:'ribbon',x0:hs.x,y0:hs.y+i*8,x1:h.x,y1:h.y+i*8,col:i%2?'#6a1020':'#b02838',life:40}));
  at(760,()=>{fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#ffb0b0',b:'#b02838'},x:h.x,y:h.y-72,life:34,s:3,fadeIn:1});fx2({k:'offs',u:dst,keys:[[0,0,0],[.2,-4,0],[.4,4,0],[.6,-4,0],[1,0,0]],life:34});});return {ms:1350,impact:[780]};}
 case 'aurasense':{anim(src,'mind',60);fx2({k:'dim',v:.45,life:80});fx2({k:'pix',r:'eye',pal:{k:'#2a0a10',w:'#4a1018',b:'#b02838'},x:(hs.x+h.x)/2,y:Math.min(hs.y,h.y)-120,life:70,s:6,fadeIn:1});
  each((u,i)=>at(400+i*110,()=>{const b=bodyOf(u);fx2({k:'halo',x:b.x,y:b.y,col:'#b02838',life:40});}));return {ms:1400};}
 case 'listen':{anim(src,'mind',90);fx2({k:'pix',r:'ear',pal:{k:OUT,w:'#e8c8b0'},x:hs.x-dr*16,y:hs.y-40,life:70,s:3,fadeIn:1});fx2({k:'dim',v:.35,life:90});
  for(let i=0;i<5;i++)at(i*90,()=>fx2({k:'ribbon',x0:hs.x-dr*(160+i*30),y0:hs.y-120+i*40,x1:hs.x,y1:hs.y-20,col:i%2?'#6a1020':'#3a0a40',life:30}));
  at(850,()=>fx2({k:'beam',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,col:'#b02838',life:16}));
  at(980,()=>{shakeT=8;fx2({k:'shout',x:h.x,y:h.y,col:'#ff4060',life:30});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#ff8090',b:'#600010'},x:h.x,y:h.y-72,life:30,s:3});});return {ms:1500,impact:[1000]};}
 case 'madwhisper':{anim(src,'curse',80);each((u,i)=>at(i*140,()=>{const hh=hd(u);fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:hh.x,y1:hh.y,col:'#8a1830',life:36});at(520,()=>{fx2({k:'shout',x:hh.x,y:hh.y,col:'#b02838',life:26});fx2({k:'offs',u,keys:[[0,0,0],[.3,-4,0],[.6,4,0],[1,0,0]],life:26});});}));return {ms:1350,impact:[700]};}
 case 'shadowsummon':{anim(src,'curse',100);fx2({k:'dim',v:.45,life:90});fx2({k:'shock',x:bd.x,y:dst.y-2,col:'#2a0a20',r0:70,r1:10,life:30,w:6,flat:1});
  at(380,()=>{fx2({k:'flame2',u:dst,pal:['#000000','#1a0a1a','#4a1028'],w:44,h:120,f:1,life:50});for(let i=0;i<14;i++)fx2({k:'debris',x:bd.x+(Math.random()-.5)*60,y:dst.y,vx:(Math.random()-.5)*2,vy:-3-Math.random()*4,life:40,col:i%3?'#0a0a0e':'#6a1020',s:3});});
  at(800,()=>{shakeT=10;fx2({k:'shock',x:bd.x,y:bd.y,col:'#b02838',r0:6,r1:70,life:20,w:3});kick(dst,10);});return {ms:1450,impact:[800]};}
 case 'shadowcurse':{anim(src,'curse',80);fx2({k:'ghostcopy',u:dst,x:dst.x+dr*34,y:dst.y,life:60});
  at(500,()=>{fx2({k:'cross',x:dst.x+dr*34,y:bd.y,life:30,col:'#b02838'});fx2({k:'pix',r:'down',pal:{k:'#b02838'},x:h.x,y:h.y-70,life:34,s:3,fadeIn:1});});
  at(760,()=>{fx2({k:'flame2',u:dst,pal:['#2a0a30','#6a1a5a','#b02838'],w:26,h:70,f:2,life:30});kick(dst,8);});return {ms:1300,impact:[760]};}
 // ---- Black Emperor ----
 case 'eloquence':{anim(src,'mind',60);fx2({k:'pix',r:'scale',pal:{k:'#8ab0a0',w:'#e8f0e8'},x:hs.x+dr*10,y:hs.y-80,life:50,s:3,fadeIn:1});
  at(400,()=>fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,col:'#8ab0a0',life:36}));at(800,()=>{fx2({k:'pix',r:'down',pal:{k:'#b0b0b8'},x:h.x,y:h.y-70,life:34,s:3,fadeIn:1});fx2({k:'halo',x:h.x,y:h.y-10,col:'#8ab0a0',life:30});});return {ms:1250};}
 case 'loophole':{fx2({k:'lens',x:bd.x,y:bd.y-10,life:22});at(220,()=>lunge(54,46));
  at(520,()=>{shakeT=6;for(let i=0;i<3;i++)at(i*60,()=>fx2({k:'cross',x:bd.x+(i-1)*10,y:bd.y-12+i*12,life:22,col:'#e8f0e8'}));burst(bd.x,bd.y,6,'#8ab0a0',5);kick(dst,10);});return {ms:1000,impact:[540]};}
 case 'barbarian':{fx2({k:'flamecol',u:src,w:30,h:90,life:30});at(300,()=>lunge(46,50));
  at(620,()=>{shakeT=16;flash=.2;flashCol='255,120,80';fx2({k:'shock',x:bd.x,y:dst.y-4,col:'#ff8050',r0:10,r1:130,life:26,w:5,flat:1});fx2({k:'shock',x:bd.x,y:bd.y,col:'#ffffff',r0:4,r1:60,life:16,w:3});
   for(let i=0;i<10;i++)fx2({k:'debris',x:bd.x,y:dst.y-4,vx:(Math.random()-.5)*7,vy:-3-Math.random()*4,life:36,col:i%2?'#5a4a3a':'#8a7a6a',s:4});kick(dst,26);});return {ms:1300,impact:[620]};}
 case 'unbowed':{anim(src,'cast',40);fx2({k:'shock',x:bs.x,y:bs.y,col:'#8ab0a0',r0:80,r1:12,life:22,w:3});at(260,()=>{fx2({k:'halo',x:bs.x,y:bs.y,col:'#c8e0d8',life:40});fx2({k:'offs',u:src,keys:[[0,0,0],[.3,0,4],[1,0,0]],life:20});});return {ms:900};}
 case 'bribeweak':{anim(src,'throw',60,{rel:14});const hx=handOf(src);each((u,i)=>at(i*90,()=>{const b=bodyOf(u);fx2({k:'orb',x0:hx.x,y0:hx.y-10,x1:b.x,y1:b.y-20,arc:60,r:2,at:.75,pal:['#fff0a0','#e0b040','#8a6020'],life:24});
   at(560,()=>{fx2({k:'pix',r:'coin',pal:{k:'#6a4a10',w:'#fff0a0',c:'#e0b040'},x:b.x,y:b.y-40,life:30,s:3});fx2({k:'pix',r:'down',pal:{k:'#b0b0b8'},x:b.x,y:b.y-80,life:30,s:3,fadeIn:1});});}));return {ms:1350,impact:[700]};}
 case 'bribecharm':{anim(src,'throw',50,{rel:14});const hx=handOf(src);fx2({k:'orb',x0:hx.x,y0:hx.y-10,x1:bd.x,y1:bd.y-20,arc:70,r:2,at:.75,pal:['#fff0a0','#e0b040','#8a6020'],life:26});
  at(600,()=>{fx2({k:'pix',r:'coin',pal:{k:'#6a4a10',w:'#fff0a0',c:'#e0b040'},x:bd.x,y:bd.y-30,life:24,s:3});fx2({k:'pix',r:'heart',pal:{k:'#6a1030',w:'#ff90c0'},x:h.x,y:h.y-74,life:40,s:3,fadeIn:1});fx2({k:'halo',x:h.x,y:h.y-10,col:'#ff90c0',life:36});});return {ms:1250,impact:[640]};}
 }
 return _playVfxV11(kind,src,dst,a,tgs);};

// ======================= v12: Sequence 6 for all 13 pathways (LotM wiki formulas) =======================
// ---- new statuses ----
Object.assign(STATUS,{
 bleed:{g:'♦',c:'#d02030',n:'Bleeding',d:'Loses 6% of max HP each round.',u:'rounds'},
 turret:{g:'⚙',c:'#e0a060',n:'Clockwork Turret',d:'Fires at a foe at the end of each round.',u:'rounds'},
 faceless:{g:'☺',c:'#c8d0c0',n:'Faceless',d:'Enemies can\'t tell you apart: they often strike their own allies.',u:'rounds'}});
const DOTK=['bleed'];
const _v9RoundV12=v9Round;v9Round=function(){_v9RoundV12();if(!B||B.over)return;
 for(const [k,e] of [...Object.entries(B.E),...Object.entries(B.P)]){if(e.hp<=0||e.gone)continue;
  for(const d of DOTK)if(e.fx[d]>0){const v=Math.max(3,Math.round(e.max*.08));applyHit(k,{h:v,el:'phys',sub:STATUS[d].n.toLowerCase(),dot:1});const b=bodyOf(U[k]);
   for(let i=0;i<6;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:b.y,vx:(Math.random()-.5)*2,vy:1,life:22,col:'#c01020'});if(--e.fx[d]<=0)delete e.fx[d];}
  if(!isFoe(k)){if(e.fx.faceless&&--e.fx.faceless<=0)delete e.fx.faceless;
   if(e.fx.turret>0){const t=aliveE();if(t.length){const tg=rand(t),src=U[k],d=U[tg],b=bodyOf(d),x0=src.x-faceOf(src)*50,y0=src.y-40;
     fx2({k:'pix',r:'gear',pal:{k:'#4a3020',w:'#e0a060'},x:x0,y:y0-30,life:30,s:3});for(let i=0;i<3;i++)at(i*90,()=>{fx2({k:'beam',x0,y0:y0-20,x1:b.x,y1:b.y,col:'#ffd080',life:6});fx2({k:'shock',x:b.x,y:b.y,col:'#ffd080',r0:4,r1:22,life:10,w:2});});
     at(200,()=>{if(B&&!B.over&&B.E[tg].hp>0)applyHit(tg,{h:e.turretD||8,el:'phys',sub:'turret'});});}
    if(--e.fx.turret<=0)delete e.fx.turret;}}}};
// enemy-side handling: sleep skips the turn, corruption turns it on its allies, Faceless makes it miss you for its friends
const _enemyActV12=enemyAct;enemyAct=async function(k){const e=B.E[k];
 if(!e.fx.frenzy&&aliveP().some(x=>B.P[x].fx.faceless)&&aliveE().length>1&&Math.random()<.45)e.fx.frenzy=1;
 return _enemyActV12(k);};
// ---- Seq 6 data per pathway ----
const S6={
 fool:{d:'Faceless: change your face, body and voice into anyone\'s, down to the bones.',caps:{phy:15,end:15,mnd:22,spi:30,spd:22},
  sk:{thousandfaces:{n:'Thousand Faces',sp:9,tg:'foes',tag:'Turn · All',d:'Wear the face of their friend. Every foe 55% to strike its own side',st:{k:'frenzy',v:1,ch:.55},vfx:'thousandfaces'},
   facelessstep:{n:'Faceless',sp:7,tg:'self',tag:'Buff · Confuse',d:'You stop having a face. For 3 rounds foes often hit each other instead of you',st:{k:'faceless',v:3},also:{k:'sense',v:1},vfx:'facelessstep'}},
  acts:[['Wear 4 faces: use Thousand Faces 4 times','skill:thousandfaces',4],['Be nobody: win 4 fights','win',4]],
  main:{huntergland:['Mutated Pituitary Gland of a Thousand-Faced Hunter','organ','#8a6a5a','thousandhunter'],skinshadow:['Human-Skinned Shadow Characteristic','orb','#2a2a30','skinshadow']},extra:['hunterblood','Thousand-Faced Hunter Blood','vial','#a03030','thousandhunter']},
 red:{d:'Conspirer: plots within plots, fire ravens, and Flame Jumping between any two flames.',caps:{phy:24,end:21,mnd:19,spi:20,spd:22},
  sk:{fireravens:{n:'Flame Ravens',sp:8,tg:'foes',tag:'Medium Fire · All · Burn',d:'A flock of burning ravens, each one a plan: Burning 2',hit:{el:'phys',base:12,acc:100,sc:'spi'},st:{k:'bleed',v:2,lab:'Burning'},vfx:'fireravens'},
   conspiracy:{n:'Conspiracy',sp:7,tg:'foes',tag:'Expose · Reveal · All',d:'You planned for this fight last week: every foe exposed 2, revealed 2',st:{k:'exposed',v:2},also:{k:'revealed',v:2},vfx:'conspiracy'}},
  acts:[['Plot: use Conspiracy 4 times','skill:conspiracy',4],['Burn them out: use Flame Ravens 5 times','skill:fireravens',5]],
  main:{spidereyes:['Black Hunting Spider Composite Eyes','eye','#2a0a10','huntspider'],sphinxbrain:['Sphinx Brain','organ','#d0b070','sphinx']},extra:['spiderpoison','Black Hunting Spider Poison Gland','vial','#40a040','huntspider']},
 vis:{d:'Hypnotist: a word, a look, a swinging light, and their mind is yours to put to sleep.',caps:{phy:13,end:15,mnd:32,spi:24,spd:18},
  sk:{hypnosis:{n:'Hypnosis',sp:7,tg:'foe',tag:'Medium Mind · Sleep',d:'Look at the light. 80% it falls asleep for 2 rounds',hit:{el:'mind',base:10,acc:100,sc:'spi'},st:{k:'panic',v:2,ch:.8,lab:'Asleep'},vfx:'hypnosis'},
   masssuggest:{n:'Mass Suggestion',sp:10,tg:'foes',tag:'Medium Mind · All · Sleep',d:'Suggest it to all of them at once: 45% each falls asleep for 2 rounds',hit:{el:'mind',base:9,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.45,lab:'Asleep'},vfx:'masssuggest'}},
  acts:[['Hypnotise: put 5 foes to sleep with Hypnosis','skill:hypnosis',5],['Win 3 fights without losing any HP','clean',3]],
  main:{mindgland:['Adolescent Mind Dragon Pituitary Gland','organ','#8060c0','minddragon'],chimefruit:['Illusory Chime Tree Fruit','plant','#c0e0ff','chimetree']},extra:['dragonscale','Mind Dragon Scale','crystal','#a080e0','minddragon']},
 tyrant:{d:'Wind-blessed: the wind carries you, cuts for you, and tells you what\'s coming.',caps:{phy:24,end:20,mnd:17,spi:24,spd:28},
  sk:{windblades:{n:'Wind Blades',sp:8,tg:'foes',tag:'Heavy Physical · All · Bleed',d:'Gale knives through the whole line: Bleeding 2',hit:{el:'phys',base:13,acc:95,sc:'spi'},st:{k:'bleed',v:2},vfx:'windblades'},
   galestep:{n:'Ride the Wind',sp:7,tg:'party',tag:'Evasion · Party',d:'The wind lifts all of you: party dodges the next attack',st:{k:'sense',v:1},vfx:'galestep'}},
  acts:[['Be the wind: use Wind Blades 5 times','skill:windblades',5],['Win 2 fights in rain or storm','wet',2]],
  main:{falconfeather:['Blue Shadow Falcon Crystal Feathers','plant','#4080e0','bluefalcon'],condoreye:['Dragon-Eyed Sea Condor Eyeballs','eye','#e0c040','seacondor']},extra:['falconbone','Blue Shadow Falcon Bone','organ','#a0b0d0','bluefalcon']},
 dark:{d:'Soul Assurer: Requiems that calm the living and the dead, and a hold on souls that won\'t rest.',caps:{phy:17,end:20,mnd:26,spi:28,spd:17},
  sk:{requiem:{n:'Requiem',sp:9,tg:'foes',tag:'Heavy Mind · All · Sleep',d:'Sing them to rest: 35% each sleeps 2 rounds',hit:{el:'mind',base:12,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.35,lab:'Asleep'},vfx:'requiem'},
   soulward:{n:'Soul Assurance',sp:8,tg:'party',tag:'Ward · Restore Mind',d:'Hold every soul in place: party Ward 14, +14 Mind',heal:{mind:14},st:{k:'ward',v:14},vfx:'soulward'}},
  acts:[['Sing: use Requiem 4 times','skill:requiem',4],['Win 3 fights in the dark (fog)','fog',3]],
  main:{shepherdcrystal:['Rotten Shepherd Spirit Crystal','crystal','#80a080','rotshepherd'],sleeperskull:['Exotic Deep-Sleeper Skull','organ','#c8c0b0','deepsleeper']},extra:['shepherdpus','Rotten Shepherd Pus','vial','#8aa060','rotshepherd']},
 door:{d:'Scribe: record any Beyonder power you\'ve seen, and spend the record later.',caps:{phy:13,end:15,mnd:24,spi:30,spd:22},
  sk:{record:{n:'Record',sp:8,tg:'foe',tag:'Random · Another Pathway',d:'Spend a recorded power from another pathway. You never know which page opens',custom:'record',vfx:'record'},
   mirrorrec:{n:'Transcribe',sp:7,tg:'foe',tag:'Heavy · Its Own Power',d:'Write its own attack down, and read it back at double strength',custom:'mirror',vfx:'mirrorrec'}},
  acts:[['Record: use Record 6 times','skill:record',6],['Transcribe 3 foes','skill:mirrorrec',3]],
  main:{asmannbrain:['Complete Brain of an Asmann','organ','#c0a0c0','asmann'],wraithcurse:['Ancient Wraith Cursed Artifact','crystal','#6a6a8a','ancientwraith']},extra:['oldpages','Diary Pages Over 22 Years Old','plant','#d8c8a0',null]},
 error:{d:'Prometheus: steal Beyonder powers themselves, for a little while.',caps:{phy:17,end:17,mnd:24,spi:26,spd:28},
  sk:{stolenfire:{n:'Stolen Fire',sp:8,tg:'foe',tag:'Heavy Spirit · Steal Buffs',d:'Take its powers for your own, then hit it with them',hit:{el:'spirit',base:14,acc:100,sc:'spi'},custom:'prometh',vfx:'stolenfire'},
   theftstr:{n:'Theft of Strength',sp:6,tg:'foe',tag:'Weaken · Self Rage',d:'Steal its strength: it is Weakened 3, you gain Rage 2',st:{k:'weak',v:3},custom:'theft',vfx:'theftstr'}},
  acts:[['Steal powers: use Stolen Fire 5 times','skill:stolenfire',5],['Steal strength 4 times','skill:theftstr',4]],
  main:{threadworm:['Crystal Threadworm','insect','#c0e0e0','threadworm'],specterattach:['Cloaked Specter Attachment','orb','#4a4060','cloakspecter']},extra:['specterpowder','Cloaked Specter Residual Powder','vial','#6a6080','cloakspecter']},
 sun:{d:'Notary: what they notarize becomes true. Strengthen, weaken, or make void.',caps:{phy:22,end:24,mnd:21,spi:28,spd:15},
  sk:{notarize:{n:'Notarize: Strength',sp:9,tg:'party',tag:'Rage · Ward · Party',d:'Certified: your party is stronger. Rage 2, Ward 10',st:{k:'rage',v:2},also:{k:'ward',v:10},vfx:'notarize'},
   voidseal:{n:'Notarize: Void',sp:8,tg:'foe',tag:'Strip · Daze',d:'Its powers are hereby void: strips buffs, it loses its next turn',custom:'void',vfx:'voidseal'}},
  acts:[['Certify: use Notarize: Strength 4 times','skill:notarize',4],['Void 4 foes','skill:voidseal',4]],
  main:{elderroots:['Crystallised Roots of the Tree of Elders','plant','#e0c060','elderstree'],pactfeather:['Spirit Pact Bird Feathers','plant','#fff0a0','pactbird']},extra:['goldsunflower','Golden-Rimmed Sunflower','plant','#ffd040',null]},
 dem:{d:'Pleasure: desire as a weapon. They lose themselves, and nothing feels like pain.',caps:{phy:21,end:19,mnd:24,spi:26,spd:26},
  sk:{rapture:{n:'Rapture',sp:9,tg:'foes',tag:'Heavy Mind · All · Daze',d:'Pleasure so sharp they forget to fight: 55% each loses a turn',hit:{el:'mind',base:12,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.55,lab:'Enraptured'},vfx:'rapture'},
   widowsilk:{n:'Black Widow Silk',sp:7,tg:'foe',tag:'Medium Physical · Bind · Bleed',d:'Silk that cuts: it\'s bound, and Bleeding 3',hit:{el:'phys',base:11,acc:100,sc:'spi'},st:{k:'panic',v:1,lab:'Bound'},also:{k:'bleed',v:3},vfx:'widowsilk'}},
  acts:[['Enrapture: use Rapture 4 times','skill:rapture',4],['Bind 4 foes in silk','skill:widowsilk',4]],
  main:{succubuseyes:['A Pair of Succubus Eyes','eye','#ff60a0','succubus'],silkgland:['Black Widow Spider Silk Gland','organ','#1a1018','blackwidow']},extra:['succubushair','Succubus Hair','plant','#a02060','succubus']},
 hermit:{d:'Scrolls Professor: spells sealed into scrolls, ready to tear open in a heartbeat.',caps:{phy:15,end:15,mnd:24,spi:32,spd:19},
  sk:{scrollbarrage:{n:'Scroll Barrage',sp:9,tg:'foe',tag:'3 Hits · Fire, Ice, Lightning',d:'Tear three scrolls at once. Each one is a different spell',custom:'barrage',vfx:'scrollbarrage'},
   sealedscroll:{n:'Sealed Scroll',sp:7,tg:'party',tag:'Ward · Party',d:'A protection scroll, prepared yesterday: party Ward 16',st:{k:'ward',v:16},vfx:'sealedscroll'}},
  acts:[['Use Scroll Barrage 5 times','skill:scrollbarrage',5],['Solve 2 investigations','case',2]],
  main:{treantheart:['Treant Priest Tree Heart','plant','#4a6a2a','treantpriest'],papereye:['Illusory Eye of a Paper Demon','eye','#f4efe4','paperdemon']},extra:['paperashes','Paper Demon Ashes','vial','#8a8070','paperdemon']},
 para:{d:'Artisan: they build Beyonder machines that work, and keep working.',caps:{phy:19,end:22,mnd:29,spi:22,spd:17},
  sk:{turret:{n:'Clockwork Turret',sp:9,tg:'self',tag:'Summon · 4 Rounds',d:'Set down a turret you built. It fires every round for 4 rounds',custom:'turret',vfx:'turret'},
   overclock:{n:'Overclock',sp:7,tg:'party',tag:'Rage · Party',d:'Tune everyone\'s gear past safe limits: party Rage 2',st:{k:'rage',v:2},vfx:'overclock'}},
  acts:[['Build: set down 4 turrets','skill:turret',4],['Win 3 fights in the wilds','wild',3]],
  main:{madmanbrain:['Four-Armed Madman Cerebrum','organ','#c08080','fourarmed'],furnacetinder:['Carnivorous Furnace Tinder','crystal','#ff6020','furnace']},extra:['furnaceash','Carnivorous Furnace Ashes','vial','#5a4a40','furnace']},
 hang:{d:'Rose Bishop: blood and flesh obey them. Wounds move from one body to another.',caps:{phy:15,end:17,mnd:26,spi:35,spd:17},
  sk:{bloodthorns:{n:'Blood Thorns',sp:9,tg:'foes',tag:'Medium Physical · All · Bleed',d:'Thorns of blood from the ground: Bleeding 3',hit:{el:'phys',base:10,acc:100,sc:'spi'},st:{k:'bleed',v:3},vfx:'bloodthorns'},
   fleshgraft:{n:'Flesh Transfer',sp:8,tg:'party',tag:'Heal · Party',d:'Move the wounds somewhere else: party +18 HP',heal:{hp:18},vfx:'fleshgraft'}},
  acts:[['Spread the rose: use Blood Thorns 5 times','skill:bloodthorns',5],['Heal your flock 4 times','skill:fleshgraft',4]],
  main:{fleshfungus:['Immortal Flesh Fungus','plant','#c06070','fleshfungus'],specterfrag:['Largest Fragment of a Vengeful Specter','crystal','#6a2a3a','vengespecter']},extra:['vine','Symbiotic Vine','plant','#6a8a3a','fleshfungus']},
 emp:{d:'Baron of Corruption: rules bend, people bend, and the system starts serving you.',caps:{phy:27,end:27,mnd:24,spi:18,spd:18},
  sk:{corrupt:{n:'Corrupt',sp:9,tg:'foe',tag:'Turn · 3 Rounds',d:'It works for you now. 70% it attacks its own side for 3 rounds',st:{k:'frenzy',v:3,ch:.7,lab:'Corrupted'},vfx:'corrupt'},
   decay:{n:'Decay',sp:8,tg:'foes',tag:'Medium Mind · All · Weaken',d:'Order rots: every foe Weakened 2, exposed 1',hit:{el:'mind',base:9,acc:100,sc:'spi'},st:{k:'weak',v:2},also:{k:'exposed',v:1},vfx:'decay'}},
  acts:[['Corrupt 4 foes','skill:corrupt',4],['Rot their order: use Decay 4 times','skill:decay',4]],
  main:{baboonnose:['Human-Faced Baboon Nose','organ','#c08a70','baboon'],corpseflower:['Rotting Corpse Flower','plant','#6a4a5a','corpseflower']},extra:['baboonblood','Human-Faced Baboon Blood','vial','#a03030','baboon']}};
STATUS.frenzy.n='Turned';
// stat caps, skills, recipes, characteristics, acting
for(const [p,o] of Object.entries(S6)){const P=PATHS[p];if(!P)continue;P.d[3]=o.d;P.caps[3]=o.caps;P.sk[3]=Object.keys(o.sk);Object.assign(SKILLS,o.sk);
 const main={};for(const [id,[n,ic,col]] of Object.entries(o.main)){MATS[id]=NM7(n,ic,col,'');main[id]=n;}
 const [xid,xn,xic,xcol]=o.extra;MATS[xid]=NM7(xn,xic,xcol,'');RECIPE[p+6]={main,extra:xid};
 MATS['c_'+p+6]={n:`${P.seq[3]} Characteristic`,ic:['orb',P.eye],d:`Left behind by a Sequence 6 ${P.n} Beyonder. Replaces the main ingredients of the ${P.seq[3]} potion.`,char:1,sell:1100};
 ACTS[p][3]=o.acts.map(a=>AE(...a));}
// ---- Seq 6 creatures: one for each main ingredient ----
const C6=(n,hp,mind,atk,spd,moves,look,drop,o={})=>MB(n,6,hp,mind,atk,spd,moves,look,{drop,gold:60,...o});
Object.assign(MOBS,{
 thousandhunter:C6('Thousand-Faced Hunter',230,160,21,16,['claw','pounce','gaze'],LK('hound',{col:'#5a4a40',eyec:'#ffe0a0'}),[['huntergland',.5],['hunterblood',.6]]),
 skinshadow:C6('Human-Skinned Shadow',190,220,19,15,['drain','claw','curse'],LK('wraith',{col:'#2a2228',eyec:'#e0c0a0'}),[['skinshadow',.5]],{dodge:15}),
 huntspider:C6('Black Hunting Spider',210,150,22,18,['spit','web','claw'],LK('gemworm',{col:'#141014',eyec:'#ff2020'}),[['spidereyes',.5],['spiderpoison',.6]]),
 sphinx:C6('Sphinx',280,220,22,13,['riddle','claw','roar'],LK('lostb',{col:'#c8a870',eyec:'#40a0ff'}),[['sphinxbrain',.5]]),
 minddragon:C6('Adolescent Mind Dragon',260,260,21,15,['gaze','wave','claw'],LK('panther',{col:'#4a3a7a',eyec:'#ff80ff'}),[['mindgland',.5],['dragonscale',.6]]),
 chimetree:C6('Illusory Chime Tree',300,240,18,8,['chime','lash','spore'],LK('bramble',{col:'#8aa0c0',eyec:'#ffffff'}),[['chimefruit',.6]]),
 bluefalcon:C6('Blue Shadow Falcon',180,140,22,22,['dive','shriek','dive'],LK('parrot',{col:'#2a4a8a',eyec:'#c0e0ff'}),[['falconfeather',.5],['falconbone',.6]],{dodge:25}),
 seacondor:C6('Dragon-Eyed Sea Condor',230,160,23,18,['dive','gaze','shriek'],LK('parrot',{col:'#6a5a3a',eyec:'#ffd040'}),[['condoreye',.5]],{dodge:15}),
 rotshepherd:C6('Rotten Shepherd',260,240,20,11,['drain','wail','spore'],LK('wraith',{col:'#5a6a4a',eyec:'#c0ff80'}),[['shepherdcrystal',.5],['shepherdpus',.6]],{undead:1}),
 deepsleeper:C6('Exotic Deep-Sleeper',300,260,19,9,['lull','drain','curse'],LK('wraith',{col:'#3a3a5a',eyec:'#a0b8ff'}),[['sleeperskull',.5]]),
 asmann:C6('Asmann',240,240,20,14,['gaze','riddle','claw'],LK('lostb',{col:'#6a5a7a',eyec:'#e0a0ff'}),[['asmannbrain',.5]]),
 ancientwraith:C6('Ancient Wraith',200,280,21,15,['drain','wail','curse'],LK('wraith',{col:'#7a7a9a',eyec:'#ffffff'}),[['wraithcurse',.5]],{dodge:20,undead:1}),
 threadworm:C6('Crystal Threadworm',220,180,21,15,['burrow','web','spit'],LK('gemworm',{col:'#a0d0d0',eyec:'#ffffff'}),[['threadworm',.5]]),
 cloakspecter:C6('Cloaked Specter',200,250,21,17,['drain','claw','curse'],LK('wraith',{col:'#2a2040',eyec:'#ff60ff'}),[['specterattach',.5],['specterpowder',.6]],{dodge:20}),
 elderstree:C6('Tree of Elders Sapling',340,220,19,7,['lash','spore','ward'],LK('bramble',{col:'#8a7a30',eyec:'#ffe060'}),[['elderroots',.5]]),
 pactbird:C6('Spirit Pact Bird',170,200,20,20,['dive','chime','shriek'],LK('parrot',{col:'#e0c060',eyec:'#ffffff'}),[['pactfeather',.6]],{dodge:20}),
 succubus:C6('Succubus',220,240,22,17,['charm','claw','curse'],{...P_('#3a0a20','#ff60a0'),hat:'none',hair:'#2a0a14',long:1,fem:1,hs:'long'},[['succubuseyes',.5],['succubushair',.6]]),
 blackwidow:C6('Black Widow Spider',240,140,23,15,['web','spit','claw'],LK('gemworm',{col:'#0a0a0c',eyec:'#ff1030'}),[['silkgland',.5]]),
 treantpriest:C6('Treant Priest',360,220,20,7,['lash','chime','ward'],LK('bramble',{col:'#3a5a2a',eyec:'#a0ff60'}),[['treantheart',.5]]),
 paperdemon:C6('Paper Demon',190,240,21,17,['papercut','curse','gaze'],LK('wraith',{col:'#d8d0c0',eyec:'#202020'}),[['papereye',.5],['paperashes',.6]],{dodge:20}),
 fourarmed:C6('Four-Armed Madman',300,160,25,13,['charge','claw','roar'],LK('lostb',{col:'#8a6a6a',eyec:'#ff4040'}),[['madmanbrain',.5]]),
 furnace:C6('Carnivorous Furnace',340,160,22,8,['flamespit','charge','ward'],{model:'mound',hound:1,col:'#3a2a20',eyec:'#ff8020'},[['furnacetinder',.5],['furnaceash',.6]]),
 fleshfungus:C6('Immortal Flesh Fungus',320,200,19,8,['spore','lash','drain'],{model:'mound',hound:1,col:'#a05060',eyec:'#ffe0e0'},[['fleshfungus',.5],['vine',.6]]),
 vengespecter:C6('Vengeful Specter',210,260,22,16,['drain','wail','claw'],LK('wraith',{col:'#6a1a2a',eyec:'#ff2030'}),[['specterfrag',.5]],{dodge:20,undead:1}),
 baboon:C6('Human-Faced Baboon',240,180,22,17,['claw','shriek','pounce'],LK('lostb',{col:'#7a5a40',eyec:'#e0c0a0'}),[['baboonnose',.5],['baboonblood',.6]]),
 corpseflower:C6('Rotting Corpse Flower',280,220,19,7,['spore','lash','drain'],LK('bramble',{col:'#5a3a4a',eyec:'#c0ff40'}),[['corpseflower',.6]]),
 rogue6:MB('Rogue Beyonder',6,240,240,22,15,['strike','curse','strike'],P_('#1a1a22','#606070'),{rogue:6,gold:80})});
for(const k of Object.keys(S6))for(const [id,a] of Object.entries(S6[k].main)){const m=MOBS[a[3]];if(m)MATS[id].d=m.n+'s.';}
for(const k of Object.keys(S6)){const x=S6[k].extra;MATS[x[0]].d=x[4]&&MOBS[x[4]]?MOBS[x[4]].n+'s.':'Antique dealers.';}
// ---- Seq 6 zones ----
const Z6=(r,o)=>{REGIONS[r].locs.push({cnt:[2,3],dz:6,...o});};
Z6('tingen',{id:'t6',n:'Beneath Raphael Cemetery',d:'The Nighthawks seal this place for a reason. Old things sleep in the deep vaults.',pool:['rotshepherd','deepsleeper','ancientwraith','skinshadow','vengespecter','rogue6'],scene:'chapel'});
Z6('backlund',{id:'b6',n:'The Old Backlund Catacombs',d:'Under the East Borough, under the old city, under the one before that.',pool:['asmann','cloakspecter','paperdemon','threadworm','fourarmed','furnace','baboon','rogue6'],scene:'sewer'});
Z6('pritz',{id:'p6',n:'Bansy Harbor',d:'A harbor town gone wrong. Something in the bay looks up at the ships.',pool:['seacondor','bluefalcon','succubus','blackwidow','huntspider','thousandhunter','rogue6'],scene:'street'});
Z6('hornacis',{id:'h6',n:'The Hornacis Summit',d:'Above the clouds. The trees here are older than Loen and they still think.',pool:['minddragon','sphinx','chimetree','elderstree','treantpriest','pactbird','fleshfungus','corpseflower'],scene:'marsh'});
// ---- formulas: Backlund gathering sells Seq 7 (Bayam is closed) and Seq 6 ----
// rare stock: only the next formula someone in your party needs, at most one per restock, not every time
for(const f of Object.keys(VENUES.gather_backlund.formulas))if(/[76]$/.test(f))delete VENUES.gather_backlund.formulas[f];VENUES.gather_backlund.rare={};for(const p of PK){VENUES.gather_backlund.rare[p+7]=180;VENUES.gather_backlund.rare[p+6]=480;}
function venueRare(k){const v=VENUES[k];if(!v.rare||!G)return [];const want=G.party.filter(m=>!m.merc&&m.path&&v.rare[m.path+(m.seq-1)]&&!G.formulas[m.path+(m.seq-1)]).map(m=>m.path+(m.seq-1));
 if(!want.length)return [];const r=seeded(hashS(k+'r')+rotation()*197);if(r()>.35)return [];const f=want[Math.floor(r()*want.length)];return [[f,v.rare[f]]];}
Object.assign(VENUES.gather_backlund.pool,{oldpages:40,goldsunflower:60});
// groups: a fourth order at the top rank, for the Seq 6 formula
const FM6={night:'rotshepherd',storm:'seacondor',psy:'minddragon',dem:'succubus',aurora:'vengespecter',know:'paperdemon',steam:'furnace'};
for(const [f,mob] of Object.entries(FM6))if(FACS[f]&&MOBS[mob])FACS[f].m.push({n:'The deep work',d:`The ${FACS[f].ranks[3]}s trust you with a ${MOBS[mob].n}. Bring proof.`,mob,c:2});
// ---- customs ----
const _customV12=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='record'){const pool=PK.filter(x=>x!=='door').flatMap(x=>PATHS[x].sk[2]||[]).filter(x=>SKILLS[x]&&SKILLS[x].hit&&SKILLS[x].tg==='foe');const id=rand(pool),R=SKILLS[id];
  num(k,'Record: '+R.n,'#a0c8ff');const v=playVfx('record',src,dst,a,[tg]);await wait(v.ms);Object.assign(a,{hit:{...R.hit,base:Math.round(R.hit.base*1.15)},st:R.st,also:R.also,vfx:R.vfx,custom:null});return null;}
 if(a.custom==='mirror'){const E=B.E[tg],mv=MOVES[E.q[0]]||MOVES.strike,el=mv.el||'phys';const c=calc(Math.round(E.atk*(mv.m||1)*1.1),el,'',tg,k);
  const v=playVfx('mirrorrec',src,dst,a,[tg]);at(v.impact[0],()=>{if(B&&!B.over)applyHit(tg,el==='mind'?{m:c.v*2,sub:mv.n}:{h:c.v*2,el:'phys',sub:mv.n});});await wait(v.ms);return 'done';}
 if(a.custom==='prometh'){const E=B.E[tg],took=Object.keys(E.fx).filter(s=>['ward','rage','enraged','sense','guard'].includes(s));for(const s of took){p.fx[s]=E.fx[s];delete E.fx[s];}
  if(took.length)setTimeout(()=>num(k,'Stole '+took.map(s=>STATUS[s].n).join(', '),'#ff8040'),900);return null;}
 if(a.custom==='theft'){p.fx.rage=Math.max(p.fx.rage||0,2);setTimeout(()=>num(k,'Rage',STATUS.rage.c),1100);return null;}
 if(a.custom==='void'){const E=B.E[tg];const v=playVfx('voidseal',src,dst,a,[tg]);await wait(v.ms);for(const s of ['ward','rage','enraged','sense','guard','taunt'])delete E.fx[s];E.fx.panic=1;num(tg,'Void',STATUS.panic.c);return 'done';}
 if(a.custom==='barrage'){const v=playVfx('scrollbarrage',src,dst,a,[tg]);const els=[['phys','burn','Fire'],['spirit',null,'Ice'],['spirit',null,'Lightning']];
  els.forEach(([el,st,lab],i)=>at(v.impact[i],()=>{if(!B||B.over)return;const t=B.E[tg]&&B.E[tg].hp>0?tg:aliveE()[0];if(!t)return;const h=mkHits({el,base:9,acc:100,sc:'spi'},t,k)[0];h.sub=lab;applyHit(t,h);if(st&&h.h&&B.E[t]){B.E[t].fx.bleed=2;}}));await wait(v.ms);return 'done';}
 if(a.custom==='turret'){p.fx.turret=4;p.turretD=calc(10,'phys','blade',aliveE()[0]||tg,k,'spi').v;const v=playVfx('turret',src,src,a,[k]);await wait(v.ms);num(k,'Turret ready',STATUS.turret.c);return 'done';}
 return _customV12(a,k,tg,src,dst,tgs);};

// ======================= v12: mob attack rework (own moves, own VFX per creature type) =======================
Object.assign(MOVES,{
 claw:{n:'Rend',g:'⚔',el:'phys',m:1.2,fx:'claw'},peck:{n:'Peck',g:'⚔',el:'phys',m:1.05,fx:'dive'},dive:{n:'Dive',g:'⚔⚔',el:'phys',m:1.5,fx:'dive'},
 sting:{n:'Sting',g:'⚔',el:'phys',m:1,fx:'sting',pst:{k:'bleed',v:2,ch:.3}},burrow:{n:'Burrow',g:'⚔⚔',el:'phys',m:1.4,fx:'burrow'},
 lash:{n:'Lash',g:'⚔',el:'phys',m:1.2,fx:'lash'},slam:{n:'Slam',g:'⚔⚔',el:'phys',m:1.4,fx:'slam'},charge:{n:'Charge',g:'⚔⚔',el:'phys',m:1.7,fx:'charge'},
 spit:{n:'Acid Spit',g:'⚔',el:'phys',m:1.15,fx:'spit',pst:{k:'bleed',v:2,ch:.4,lab:'Burning'}},flamespit:{n:'Flame Belch',g:'⚔',el:'phys',m:1.3,fx:'flamespit',pst:{k:'bleed',v:2,ch:.7,lab:'Burning'}},
 web:{n:'Web',g:'⚔',el:'phys',m:.7,fx:'web',pst:{k:'panic',v:1,ch:.35,lab:'Webbed'}},papercut:{n:'Paper Cuts',g:'⚔',el:'phys',m:1.1,fx:'papercut',pst:{k:'bleed',v:2,ch:.6}},
 gaze:{n:'Evil Gaze',g:'☾',el:'mind',m:1.3,fx:'gaze'},drain:{n:'Drain',g:'☾',el:'mind',m:1.1,fx:'drain',leech:.5},shriek:{n:'Shriek',g:'☾☾',el:'mind',m:.8,all:1,fx:'shriek'},
 spore:{n:'Spores',g:'☾☾',el:'mind',m:.7,all:1,fx:'spore',pst:{k:'blind',v:1,ch:.3}},chime:{n:'Chime',g:'☾☾',el:'mind',m:.8,all:1,fx:'chime'},
 riddle:{n:'Riddle',g:'☾',el:'mind',m:1.45,fx:'riddle'},lull:{n:'Lull',g:'☾',el:'mind',m:1,fx:'lull',pst:{k:'panic',v:1,ch:.35,lab:'Drowsy'}},
 charm:{n:'Charm',g:'☾',el:'mind',m:1.2,fx:'charm',pst:{k:'panic',v:1,ch:.3,lab:'Charmed'}},tide:{n:'Tide Crash',g:'⚔⚔',el:'phys',m:1.25,fx:'tide'}});
// give the old creatures their own moves (by body type)
const REMAP={bird:{bite:'peck',strike:'peck',curse:'shriek'},swarm:{bite:'sting',strike:'sting'},worm:{bite:'burrow'},bramble:{bite:'lash',strike:'lash'},
 mound:{bite:'slam',strike:'slam'},wraith:{strike:'claw',curse:'drain'},fish:{wail:'tide'},squid:{wail:'tide'},murloc:{wail:'tide'},brute:{strike:'charge'},rabbit:{bite:'claw'}};
const SPECIAL={evileye:{curse:'gaze'},spiriteye:{curse:'gaze'},singshroom:{wail:'spore',curse:'spore'},madgrass:{curse:'spore'},darkbat:{wail:'shriek'},mazeparrot:{curse:'riddle'},
 graybird:{curse:'gaze'},weepinfant:{wail:'shriek',curse:'lull'},skinscroll:{curse:'riddle',drag:'papercut'},libshade:{curse:'riddle'},tombshadow:{curse:'drain'},shadowworm:{curse:'drain'},
 greenturtle:{bite:'slam'},landrhino:{smash:'charge'},misfortcat:{curse:'gaze'},deertherian:{strike:'charge'},bloodgoat:{strike:'charge',roar:'gaze'},snowman:{strike:'slam'}};
const modelOf=M=>M.look&&(M.look.model||(M.look.hound?'hound':null));
for(const [id,M] of Object.entries(MOBS)){if(M.seq===6||!M.moves)continue;const r={...(REMAP[modelOf(M)]||{}),...(SPECIAL[id]||{})};
 let first=1;M.moves=M.moves.map(m=>{if(!r[m])return m;if(m==='bite'&&modelOf(M)==='worm'&&!first)return m;first=0;return r[m];});}
// which move is being drawn right now
let CURMV=null;
const _enemyActMob=enemyAct;enemyAct=async function(k){const e=B.E[k];CURMV={k,mv:e.q[0]};
 try{if(e.path&&PATHS[e.path]&&!e.fx.frenzy&&!e.fx.panic&&!e.fx.trap&&MOVES[e.q[0]]&&!MOVES[e.q[0]].self&&Math.random()<.5&&await rogueSkill(k))return;
  return await _enemyActMob(k);}finally{CURMV=null;}};
// a Beyonder enemy uses a real skill from its own pathway
async function rogueSkill(k){const e=B.E[k],seq=MOBS[e.id].seq||9,P=PATHS[e.path];
 const pool=P.sk.slice(0,Math.max(1,10-seq)).flat().filter(id=>{const S=SKILLS[id];return S&&S.hit&&(S.tg==='foe'||S.tg==='foes')&&!['firewall'].includes(id)&&!S.custom;});if(!pool.length)return false;
 const id=rand(pool),S=SKILLS[id];e.q.shift();e.q.push(rand(e.moves));
 const tgs=S.tg==='foes'?aliveP():[pickTarget()];if(!tgs[0])return true;
 const vals=tgs.map(tk=>{const tp=B.P[tk];if(tp.fx.sense&&S.tg!=='foes'){delete tp.fx.sense;actEv(tp.m,'dodge');return {txt:'Dodged!'};}
  const hc=(weather==='fog'?75:90)-(e.fx.blind?20:0)-(e.fx.unlucky?25:0)-tp.spd*.6;if(!roll(Math.max(35,hc))){actEv(tp.m,'dodge');return {txt:'Miss'};}
  const el=S.hit.el==='mind'?'mind':S.hit.el,c=calc(e.atk*1.1*(S.hit.base/12)*(S.tg==='foes'?.8:1),el,'',tk,k);return el==='mind'?{m:c.v,sub:S.n}:{h:c.v,el,sub:S.n};});
 num(k,S.n,P.eye);await wait(350);const v=playVfx(S.vfx,U[k],U[tgs[0]],S,tgs);const times=v.impact||[v.ms*.6];
 tgs.forEach((t,i)=>at(times[0]+i*60,()=>{if(B&&!B.over)applyHit(t,vals[i]);}));await wait(v.ms);
 for(const st of [S.st,S.also].filter(Boolean))if(['panic','weak','bleed','blind','unlucky'].includes(st.k))tgs.forEach((t,i)=>{const T=B.P[t];if(!T||T.hp<=0||!(vals[i].h||vals[i].m))return;if(!(st.k==='panic'&&T.lastStun>=B.round-1)&&Math.random()<(st.ch||.6)*.6){if(st.k==='panic')T.lastStun=B.round;T.fx[st.k]=Math.max(T.fx[st.k]||0,st.v);num(t,st.lab||STATUS[st.k].n,STATUS[st.k].c);}});
 return true;}
// statuses and life drain from creature moves
const _applyHitMob=applyHit;applyHit=function(k,v){const r=_applyHitMob(k,v);
 if(CURMV&&B&&B.P[k]&&v&&(v.h||v.m)){const M=MOVES[CURMV.mv],T=B.P[k];if(M&&M.pst&&T.hp>0&&!(M.pst.k==='panic'&&T.lastStun>=B.round-1)&&Math.random()<M.pst.ch){if(M.pst.k==='panic')T.lastStun=B.round;T.fx[M.pst.k]=Math.max(T.fx[M.pst.k]||0,M.pst.v);setTimeout(()=>num(k,M.pst.lab||STATUS[M.pst.k].n,STATUS[M.pst.k].c),350);}
  if(M&&M.leech){const E=B.E[CURMV.k];if(E&&E.hp>0){const g=Math.round((v.h||v.m)*M.leech);E.hp=Math.min(E.max,E.hp+g);setTimeout(()=>num(CURMV?CURMV.k:k,'+'+g,EL.heal,'drained'),400);}}}
 return r;};
// ---- the animations ----
const _meleeMob=melee;melee=function(src,tg,kind){const e=CURMV&&U[CURMV.k]===src?B.E[CURMV.k]:null;if(!e)return _meleeMob(src,tg,kind);
 const mv=MOVES[CURMV.mv]||{},fx=mv.fx||({bird:'dive',swarm:'sting',worm:'burrow',bramble:'lash',mound:'slam',wraith:'claw',fish:'leap',murloc:'claw',squid:'tentacle',rabbit:'hop',brute:'charge',hound:'bite'})[src.model||(src.hound?'hound':'')]||(CURMV.mv==='pounce'?'hop':null);
 if(!fx||!MOBFX[fx])return _meleeMob(src,tg,kind);MOBFX[fx](src,tg,()=>hurtHook(tg));};
const _curseMob=curse;curse=function(src,tg){const e=CURMV&&U[CURMV.k]===src?B.E[CURMV.k]:null;const mv=e&&MOVES[CURMV.mv];
 const fx=mv&&(mv.fx||({wail:'wail',ink:'ink',wave:'wave',curse:src.model||src.hound?'gaze':null})[CURMV.mv]);if(!fx||!MOBFX[fx])return _curseMob(src,tg);MOBFX[fx](src,tg,()=>hurtHook(tg));};
const MOBFX=(()=>{const bd=u=>bodyOf(u),h=u=>hd(u),dr=(s,t)=>t.x>s.x?1:-1,E=u=>u.eyec||'#ff4040',C=u=>u.col||'#3a3040';
 const hitAt=(ms,fn,hit)=>at(ms,()=>{fn&&fn();hit();});
 const sparks=(x,y,n,col,sp=5)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:24,col:Array.isArray(col)?col[i%col.length]:col});};
 const kick=(u,d,a=14)=>fx2({k:'offs',u,keys:[[0,0,0],[.3,d*a,0],[1,0,0]],life:22});
 return {
  bite:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.2,-d*14,0],[.5,D-d*110,-10],[.75,D-d*110,0],[1,0,0]],life:54});
   hitAt(420,()=>{const b=bd(t);shakeT=6;fx2({k:'slash',x:b.x,y:b.y-14,life:10,col:'#ffffff',a:-.6});fx2({k:'slash',x:b.x,y:b.y+14,life:10,col:E(s),a:2.6});sparks(b.x,b.y,8,['#c8483c','#ffffff']);kick(t,d);},hit);},
  claw:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.35,D-d*100,0],[.7,D-d*100,0],[1,0,0]],life:56});
   for(let i=0;i<3;i++)at(360+i*70,()=>{const b=bd(t);fx2({k:'slash',x:b.x+(i-1)*10,y:b.y-20+i*16,life:10,col:i%2?E(s):'#f0e8e0',a:-.9+i*.1,big:i===1});});
   hitAt(430,()=>{shakeT=7;sparks(bd(t).x,bd(t).y,10,['#c8483c',E(s)]);kick(t,d,16);},hit);},
  dive:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.3,D*.4,-120],[.55,D-d*60,-10],[.7,D-d*60,0],[1,0,0]],life:60});fx2({k:'speed',u:s,dir:d,life:30,delay:10});
   hitAt(540,()=>{const b=bd(t);shakeT=9;fx2({k:'shock',x:b.x,y:b.y,col:'#ffffff',r0:4,r1:50,life:14,w:2});for(let i=0;i<8;i++)fx2({k:'debris',x:b.x,y:b.y-30,vx:(Math.random()-.5)*5,vy:-2-Math.random()*2,life:34,col:C(s),s:2});kick(t,d);},hit);},
  hop:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.15,0,6],[.45,D*.6,-90],[.65,D-d*70,0],[1,0,0]],life:60});
   hitAt(500,()=>{const b=bd(t);shakeT=8;fx2({k:'shock',x:t.x,y:t.y-4,col:'#d8d0c0',r0:8,r1:70,life:18,w:3,flat:1});sparks(b.x,b.y,8,'#ffffff');kick(t,d);},hit);},
  sting:(s,t,hit)=>{const hs=h(s),b=bd(t);for(let i=0;i<18;i++)at(i*22,()=>fx2({k:'orb',x0:hs.x+(Math.random()-.5)*40,y0:hs.y+(Math.random()-.5)*30,x1:b.x+(Math.random()-.5)*40,y1:b.y+(Math.random()-.5)*40,arc:20+Math.random()*40,r:1,at:.7,pal:['#ffffff',E(s),C(s)],life:22}));
   hitAt(560,()=>{for(let i=0;i<6;i++)at(i*40,()=>fx2({k:'cross',x:b.x+(Math.random()-.5)*40,y:b.y+(Math.random()-.5)*40,life:10,col:E(s)}));kick(t,dr(s,t),6);},hit);},
  burrow:(s,t,hit)=>{fx2({k:'fade',u:s,life:70});for(let i=0;i<10;i++)fx2({k:'debris',x:s.x,y:s.y-6,vx:(Math.random()-.5)*5,vy:-3-Math.random()*2,life:30,col:'#5a4a3a',s:3});
   for(let i=1;i<5;i++)at(i*70,()=>fx2({k:'debris',x:s.x+(t.x-s.x)*i/5,y:s.y-4,vx:0,vy:-2,life:16,col:'#4a3a2a',s:3}));
   hitAt(450,()=>{shakeT=10;fx2({k:'tendril',x:t.x,y:t.y,h:90,col:C(s),tip:E(s),life:30});for(let i=0;i<14;i++)fx2({k:'debris',x:t.x,y:t.y-6,vx:(Math.random()-.5)*7,vy:-4-Math.random()*3,life:36,col:i%2?'#5a4a3a':C(s),s:3});fx2({k:'offs',u:t,keys:[[0,0,0],[.3,0,-20],[1,0,0]],life:26});},hit);},
  lash:(s,t,hit)=>{const hs=h(s),b=bd(t);fx2({k:'tendril',x:s.x,y:s.y,h:80,col:C(s),tip:E(s),life:26});
   at(200,()=>{for(let i=0;i<14;i++)at(i*14,()=>{const q=i/13;fx2({k:'ember',x:hs.x+(b.x-hs.x)*q,y:hs.y+(b.y-hs.y)*q-Math.sin(q*Math.PI)*50,vx:0,vy:0,life:16,col:i%3?C(s):E(s)});});});
   hitAt(430,()=>{shakeT=6;fx2({k:'slash',x:b.x,y:b.y,life:12,col:'#a0d060',a:.4,big:1});sparks(b.x,b.y,8,['#a0d060',C(s)]);kick(t,dr(s,t));},hit);},
  slam:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.35,D*.5,-60],[.55,D-d*90,0],[.8,D-d*90,0],[1,0,0]],life:60});
   hitAt(460,()=>{shakeT=14;fx2({k:'shock',x:t.x,y:t.y-4,col:'#c8b8a0',r0:10,r1:130,life:24,w:5,flat:1});for(let i=0;i<12;i++)fx2({k:'debris',x:t.x,y:t.y-6,vx:(Math.random()-.5)*8,vy:-3-Math.random()*3,life:36,col:'#6a5a4a',s:4});fx2({k:'offs',u:t,keys:[[0,0,0],[.2,0,10],[1,0,0]],life:20});},hit);},
  charge:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.25,-d*30,0],[.5,D-d*80,0],[.75,D-d*80,0],[1,0,0]],life:62});fx2({k:'speed',u:s,dir:d,life:30,delay:14});
   for(let i=0;i<6;i++)at(180+i*40,()=>fx2({k:'debris',x:s.x+d*i*30,y:s.y-4,vx:-d*2,vy:-2,life:22,col:'#5a4a3a',s:3}));
   hitAt(480,()=>{shakeT=14;fx2({k:'shock',x:bd(t).x,y:bd(t).y,col:'#ffffff',r0:6,r1:80,life:18,w:4});sparks(bd(t).x,bd(t).y,12,['#ffffff','#c8483c'],7);kick(t,d,30);},hit);},
  leap:(s,t,hit)=>{const D=t.x-s.x,d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.4,D*.55,-100],[.6,D-d*80,-10],[.75,D-d*80,0],[1,0,0]],life:62});
   hitAt(520,()=>{const b=bd(t);shakeT=8;for(let i=0;i<16;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*6,vy:-3-Math.random()*3,life:32,col:i%2?'#80c0ff':'#ffffff',s:2});kick(t,d);},hit);},
  tentacle:(s,t,hit)=>{const hs=h(s),b=bd(t);for(let j=0;j<2;j++)for(let i=0;i<16;i++)at(j*120+i*14,()=>{const q=i/15;fx2({k:'ember',x:hs.x+(b.x-hs.x)*q,y:hs.y+40+(b.y-hs.y-40)*q-Math.sin(q*Math.PI)*(40+j*30),vx:0,vy:0,life:18,col:i%3?C(s):E(s)});});
   hitAt(460,()=>{shakeT=7;for(let i=0;i<10;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*6,vy:-2-Math.random()*3,life:30,col:'#80c0ff',s:2});kick(t,dr(s,t));},hit);},
  spit:(s,t,hit)=>{const hs=h(s),b=bd(t);fx2({k:'offs',u:s,keys:[[0,0,0],[.3,-dr(s,t)*8,4],[1,0,0]],life:20});at(140,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,arc:50,r:3,at:.7,pal:['#e0ffa0','#80d040','#3a6a20'],life:24}));
   hitAt(420,()=>{shakeT=5;for(let i=0;i<12;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*5,vy:-1-Math.random()*3,life:30,col:i%2?'#80d040':'#c0ff60',s:2});for(let i=0;i<6;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:b.y,vx:0,vy:-1,life:30,col:'#a0e060'});},hit);},
  flamespit:(s,t,hit)=>{const hs=h(s),b=bd(t);fx2({k:'flamecol',u:{x:hs.x,y:hs.y+20},w:14,h:40,life:20});for(let i=0;i<10;i++)at(120+i*25,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:b.x+(Math.random()-.5)*30,y1:b.y+(Math.random()-.5)*30,arc:20,r:2,at:.6,pal:['#fff0a0','#ff8020','#a02010'],life:18}));
   hitAt(460,()=>{shakeT=9;fx2({k:'flamecol',u:t,w:30,h:90,life:30});},hit);},
  web:(s,t,hit)=>{const hs=h(s),b=bd(t);at(100,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,arc:30,r:2,at:.6,pal:['#ffffff','#e0e0e0','#a0a0a0'],life:20}));
   hitAt(380,()=>{fx2({k:'pix',r:'web',pal:{k:'#d8d8e0',w:'#ffffff'},x:b.x,y:b.y,life:50,s:4});fx2({k:'offs',u:t,keys:[[0,0,0],[.2,-3,0],[.4,3,0],[1,0,0]],life:30});},hit);},
  papercut:(s,t,hit)=>{const hs=h(s);for(let i=0;i<9;i++)at(i*40,()=>{const b=bd(t);fx2({k:'orb',x0:hs.x,y0:hs.y+(Math.random()-.5)*40,x1:b.x+(Math.random()-.5)*30,y1:b.y+(Math.random()-.5)*40,arc:10,r:1,at:.6,pal:['#ffffff','#f4efe4','#a09880'],life:16});});
   hitAt(460,()=>{const b=bd(t);for(let i=0;i<5;i++)at(i*30,()=>fx2({k:'slash',x:b.x+(Math.random()-.5)*30,y:b.y+(Math.random()-.5)*40,life:8,col:'#f4efe4',a:Math.random()*6}));sparks(b.x,b.y,6,'#c01020');},hit);},
  gaze:(s,t,hit)=>{const hs=h(s),ht=h(t);fx2({k:'dim',v:.3,life:70});fx2({k:'pix',r:'eye',pal:{k:'#100810',w:'#e0d0d0',b:E(s)},x:hs.x,y:hs.y-60,life:70,s:4,fadeIn:1});
   at(450,()=>{fx2({k:'beam',x0:hs.x,y0:hs.y-50,x1:ht.x,y1:ht.y,col:E(s),life:22});fx2({k:'beam',x0:hs.x,y0:hs.y-48,x1:ht.x,y1:ht.y+2,col:'#ffffff',life:12});});
   hitAt(620,()=>{shakeT=6;fx2({k:'halo',x:ht.x,y:ht.y,col:E(s),life:30});fx2({k:'offs',u:t,keys:[[0,0,0],[.25,-5,0],[.5,5,0],[1,0,0]],life:30});},hit);},
  drain:(s,t,hit)=>{const hs=h(s),b=bd(t);fx2({k:'dim',v:.25,life:80});fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,col:E(s),life:50});
   hitAt(500,()=>{for(let i=0;i<14;i++)at(i*30,()=>fx2({k:'orb',x0:b.x+(Math.random()-.5)*30,y0:b.y+(Math.random()-.5)*30,x1:hs.x,y1:hs.y+20,arc:30,r:1,at:.8,pal:['#ffffff',E(s),'#400010'],life:24}));fx2({k:'halo',x:hs.x,y:hs.y+20,col:E(s),life:50});},hit);},
  shriek:(s,t,hit)=>{const hs=h(s),d=dr(s,t);fx2({k:'offs',u:s,keys:[[0,0,0],[.2,0,-8],[.6,0,-8],[1,0,0]],life:40});for(let i=0;i<4;i++)at(i*110,()=>fx2({k:'wave2',x:hs.x,y:hs.y,r:500,dir:d,col:i%2?E(s):'#e0e0f0',life:28}));
   hitAt(500,()=>{shakeT=6;for(const k2 of aliveP())fx2({k:'offs',u:U[k2],keys:[[0,0,0],[.25,-4,0],[.5,4,0],[1,0,0]],life:26});},hit);},
  spore:(s,t,hit)=>{const b=bd(s);for(let i=0;i<40;i++)at(i*15,()=>fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:b.y,vx:(t.x>s.x?1:-1)*(2+Math.random()*4),vy:-.5-Math.random(),life:60,col:i%3?C(s):E(s)}));
   fx2({k:'dim',v:.2,life:70});hitAt(700,null,hit);},
  chime:(s,t,hit)=>{const hs=h(s);fx2({k:'pix',r:'bell',pal:{k:'#4a4a6a',w:'#e0f0ff'},x:hs.x,y:hs.y-60,life:60,s:4,fadeIn:1});for(let i=0;i<5;i++)at(200+i*120,()=>fx2({k:'shock',x:hs.x,y:hs.y-40,col:i%2?'#c0e0ff':'#ffffff',r0:10,r1:420,life:30,w:2}));
   hitAt(620,()=>{for(const k2 of aliveP())fx2({k:'pix',r:'note',pal:{k:'#c0e0ff',w:'#ffffff'},x:h(U[k2]).x,y:h(U[k2]).y-60,life:30,s:3});},hit);},
  riddle:(s,t,hit)=>{const hs=h(s),ht=h(t);fx2({k:'glyphs',x0:hs.x,y0:hs.y,x1:ht.x,y1:ht.y,life:40});fx2({k:'pix',r:'qmark',pal:{k:'#2a2010',w:'#e0d090'},x:ht.x,y:ht.y-80,life:60,s:4,fadeIn:1});
   hitAt(700,()=>{fx2({k:'shout',x:ht.x,y:ht.y,col:'#e0d090',dir:1,life:26});fx2({k:'offs',u:t,keys:[[0,0,0],[.25,-5,0],[.5,5,0],[1,0,0]],life:30});},hit);},
  lull:(s,t,hit)=>{const hs=h(s),ht=h(t);fx2({k:'dim',v:.3,life:80});fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:ht.x,y1:ht.y,col:'#a0b8ff',life:60});hitAt(650,()=>{if(typeof fxZzz==='function')fxZzz(t);fx2({k:'halo',x:ht.x,y:ht.y,col:'#a0b8ff',life:40});},hit);},
  charm:(s,t,hit)=>{const hs=h(s),ht=h(t);for(let i=0;i<6;i++)at(i*70,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:ht.x,y1:ht.y,arc:30+i*8,r:1,at:.7,pal:['#ffffff','#ff90c0','#a02060'],life:24}));
   hitAt(600,()=>{fx2({k:'pix',r:'heart',pal:{k:'#6a1030',w:'#ff90c0'},x:ht.x,y:ht.y-70,life:40,s:3,fadeIn:1});fx2({k:'halo',x:ht.x,y:ht.y,col:'#ff90c0',life:36});},hit);},
  tide:(s,t,hit)=>{const d=dr(s,t);for(let i=0;i<3;i++)at(i*100,()=>fx2({k:'wave2',x:s.x,y:s.y-30,r:600,dir:d,col:i%2?'#80c0ff':'#2a6aa0',life:34}));
   hitAt(500,()=>{shakeT=10;for(const k2 of aliveP()){const b=bd(U[k2]);for(let i=0;i<8;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*5,vy:-2-Math.random()*3,life:30,col:i%2?'#80c0ff':'#ffffff',s:2});}},hit);},
  wail:(s,t,hit)=>{const hs=h(s);for(let i=0;i<3;i++)at(i*160,()=>fx2({k:'shock',x:hs.x,y:hs.y,col:i%2?E(s):'#c8c0d8',r0:10,r1:380,life:30,w:3}));hitAt(560,()=>{for(const k2 of aliveP())fx2({k:'offs',u:U[k2],keys:[[0,0,0],[.3,-4,0],[.6,4,0],[1,0,0]],life:24});},hit);},
  ink:(s,t,hit)=>{const hs=h(s),b=bd(t);for(let i=0;i<16;i++)at(i*20,()=>fx2({k:'orb',x0:hs.x,y0:hs.y+20,x1:b.x+(Math.random()-.5)*50,y1:b.y+(Math.random()-.5)*50,arc:30,r:3,at:.7,pal:['#3a3048','#1a1420','#08060c'],life:22}));
   hitAt(520,()=>{fx2({k:'dim',v:.35,life:40});},hit);},
  wave:(s,t,hit)=>{const hs=h(s);fx2({k:'dim',v:.3,life:80});for(let i=0;i<5;i++)at(i*100,()=>fx2({k:'shock',x:hs.x,y:hs.y,col:i%2?'#c040ff':E(s),r0:10,r1:420,life:32,w:4}));
   hitAt(600,()=>{for(const k2 of aliveP())fx2({k:'glyphs',x0:hs.x,y0:hs.y,x1:h(U[k2]).x,y1:h(U[k2]).y,life:20});},hit);}
 };})();

// ======================= v12 VFX: Sequence 6 (bigger, layered) =======================
Object.assign(PIX,{
 gear:["..k.k..","kkkwkkk",".kwwwk.","kww.wwk",".kwwwk.","kkkwkkk","..k.k.."],
 web:["k...k...k",".k..k..k.","..kkkkk..","..k.k.k..","kkkk.kkkk","..k.k.k..","..kkkkk..",".k..k..k.","k...k...k"],
 bell:["...kk...","..kwwk..",".kwwwwk.",".kwwwwk.","kwwwwwwk","kkkkkkkk","...kk..."],
 qmark:[".kkkk.","kk..kk","....kk","...kk.","..kk..","......","..kk.."],
 face:[".kkkkk.","kwwwwwk","kwkwkwk","kwwwwwk","kwkkkwk","kwwwwwk",".kkkkk."],
 raven:["...kk...","..kwwk..","kkkwwkkk",".kwwwwk.","..kwwk..","...kk..."],
 scroll:["kkkkkkk","kwwwwwk",".kwkwk.",".kwwwk.",".kwkwk.","kwwwwwk","kkkkkkk"],
 seal:[".kkkkk.","kwkkkwk","kkwkwkk","kkkwkkk","kkwkwkk","kwkkkwk",".kkkkk."],
 rose:[".kk.kk.","kwwkwwk","kwwwwwk",".kwwwk.","..kgk..","...g...",".g.g...","..gg..."],
 crown:["k.k.k.k","kwkwkwk","kwwwwwk","kwwwwwk","kkkkkkk"],
 pendulum:["...k...","...k...","...k...","...k...","..kkk..",".kwwwk.",".kwwwk.","..kkk.."]
});
const _playVfxV12=playVfx;
playVfx=function(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 const kick=(u,amt=14)=>fx2({k:'offs',u,keys:[[0,0,0],[.3,dr*amt,0],[1,0,0]],life:24});
 const shake=(u)=>fx2({k:'offs',u,keys:[[0,0,0],[.2,-5,0],[.4,5,0],[.6,-5,0],[1,0,0]],life:34});
 switch(kind){
 // ---- Faceless ----
 case 'thousandfaces':{anim(src,'mind',90);fx2({k:'dim',v:.45,life:110});for(let i=0;i<6;i++)at(i*70,()=>fx2({k:'pix',r:'face',pal:{k:'#2a2a24',w:i%2?'#c8d0c0':'#e8e0d0'},x:hs.x+(Math.random()-.5)*60,y:hs.y-40-i*14,life:30,s:3,fadeIn:1}));
  at(500,()=>fx2({k:'ghostcopy',u:src,x:src.x,y:src.y,life:40}));each((u,i)=>at(700+i*110,()=>{const hh=hd(u);fx2({k:'pix',r:'face',pal:{k:OUT,w:'#c8d0c0'},x:hh.x,y:hh.y-80,life:44,s:4,fadeIn:1});fx2({k:'halo',x:hh.x,y:hh.y,col:'#c8d0c0',life:36});shake(u);}));return {ms:1700};}
 case 'facelessstep':{anim(src,'cast',80);fx2({k:'fade',u:src,life:60});for(let i=0;i<4;i++)at(i*90,()=>fx2({k:'ghostcopy',u:src,x:src.x+(i%2?1:-1)*(20+i*10),y:src.y,life:40}));
  at(520,()=>{fx2({k:'pix',r:'face',pal:{k:'#2a2a24',w:'#f4efe4'},x:hs.x,y:hs.y-70,life:40,s:4,fadeIn:1,brk:1});fx2({k:'shock',x:bs.x,y:bs.y,col:'#c8d0c0',r0:60,r1:10,life:24,w:2});});return {ms:1200};}
 // ---- Conspirer ----
 case 'fireravens':{anim(src,'cast',100);const hx=handOf(src);fx2({k:'flamecol',u:{x:hx.x,y:hx.y+10},w:16,h:50,life:40});
  each((u,i)=>{const b=bodyOf(u);for(let j=0;j<2;j++)at(250+i*120+j*80,()=>{fx2({k:'orb',x0:hx.x,y0:hx.y-20,x1:b.x,y1:b.y,arc:80+j*30,r:3,at:.75,pal:['#fff0a0','#ff6020','#801010'],life:30});fx2({k:'pix',r:'raven',pal:{k:'#401008',w:'#ff8030'},x:hx.x+dr*20,y:hx.y-40-j*20,life:20,s:3});});
   at(700+i*120,()=>{fx2({k:'flamecol',u,w:24,h:80,life:30});burst(b.x,b.y,10,['#fff0a0','#ff6020'],6);kick(u,10);});});at(700,()=>{shakeT=10;flash=.25;flashCol='255,120,40';});return {ms:1500,impact:[720]};}
 case 'conspiracy':{anim(src,'mind',80);fx2({k:'dim',v:.4,life:100});const pts=(tgs||[]).map(k=>U[k]).filter(Boolean);
  pts.forEach((u,i)=>at(i*120,()=>{const b=bodyOf(u);fx2({k:'lens',x:b.x,y:b.y-30,life:50});fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y-20,col:'#ff8040',life:50});}));
  at(600,()=>{for(let i=0;i<pts.length-1;i++){const a1=bodyOf(pts[i]),a2=bodyOf(pts[i+1]);fx2({k:'beam',x0:a1.x,y0:a1.y-40,x1:a2.x,y1:a2.y-40,col:'#ff8040',life:30});}pts.forEach(u=>{const b=bodyOf(u);fx2({k:'cross',x:b.x,y:b.y,life:36,col:'#ff7050'});});});return {ms:1400};}
 // ---- Hypnotist ----
 case 'hypnosis':{anim(src,'mind',100);fx2({k:'dim',v:.5,life:110});const hx=handOf(src);
  for(let i=0;i<6;i++)at(i*90,()=>fx2({k:'pix',r:'pendulum',pal:{k:'#4a3a6a',w:'#e0d0ff'},x:hx.x+dr*10+Math.sin(i*1.4)*24,y:hx.y-40,life:14,s:3}));
  for(let i=0;i<4;i++)at(500+i*90,()=>fx2({k:'shock',x:h.x,y:h.y,col:i%2?'#a080ff':'#e0d0ff',r0:70,r1:6,life:24,w:2}));
  at(950,()=>{fx2({k:'halo',x:h.x,y:h.y,col:'#a080ff',life:50});if(typeof fxZzz==='function')fxZzz(dst);});return {ms:1450,impact:[900]};}
 case 'masssuggest':{anim(src,'mind',100);fx2({k:'dim',v:.5,life:120});for(let i=0;i<4;i++)at(i*120,()=>fx2({k:'shock',x:hs.x,y:hs.y,col:i%2?'#a080ff':'#e0d0ff',r0:10,r1:520,life:34,w:3}));
  each((u,i)=>at(700+i*100,()=>{const hh=hd(u);fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#e0d0ff',b:'#6040a0'},x:hh.x,y:hh.y-72,life:40,s:3,fadeIn:1});fx2({k:'halo',x:hh.x,y:hh.y,col:'#a080ff',life:40});}));return {ms:1600,impact:[800]};}
 // ---- Wind-blessed ----
 case 'windblades':{anim(src,'cast',80);fx2({k:'speed',u:src,dir:dr,life:40});for(let i=0;i<4;i++)at(i*60,()=>fx2({k:'airring',x:hs.x+dr*20,y:hs.y+20,life:14}));
  each((u,i)=>{const b=bodyOf(u);for(let j=0;j<3;j++)at(300+i*60+j*70,()=>{fx2({k:'beam',x0:hs.x,y0:hs.y+10+j*16,x1:b.x,y1:b.y-20+j*20,col:'#c8e8ff',life:8});fx2({k:'slash',x:b.x,y:b.y-20+j*20,life:10,col:'#ffffff',a:j*1.3,big:1});});
   at(560+i*60,()=>{burst(b.x,b.y,10,['#ffffff','#c01020'],7);kick(u,16);});});at(560,()=>{shakeT=12;});return {ms:1300,impact:[560]};}
 case 'galestep':{anim(src,'cast',60);each((u,i)=>at(i*100,()=>{const b=bodyOf(u);for(let j=0;j<3;j++)at(j*60,()=>fx2({k:'airring',x:b.x,y:u.y-10-j*30,life:18}));fx2({k:'offs',u,keys:[[0,0,0],[.4,0,-24],[1,0,0]],life:40});}));return {ms:1100};}
 // ---- Soul Assurer ----
 case 'requiem':{anim(src,'mind',110);fx2({k:'dim',v:.55,life:130});for(let i=0;i<10;i++)at(i*80,()=>fx2({k:'pix',r:'note',pal:{k:'#8090c0',w:'#e0e8ff'},x:hs.x+(Math.random()-.5)*80,y:hs.y-40-Math.random()*40,life:40,s:3,vy:-.6}));
  each((u,i)=>at(800+i*100,()=>{const b=bodyOf(u);fx2({k:'ghostcopy',u,x:u.x,y:u.y-30,life:50});fx2({k:'halo',x:b.x,y:b.y,col:'#a0b8ff',life:50});shake(u);}));at(850,()=>{flash=.2;flashCol='160,180,255';});return {ms:1800,impact:[900]};}
 case 'soulward':{anim(src,'cast',80);each((u,i)=>at(i*120,()=>{const b=bodyOf(u);fx2({k:'shock',x:b.x,y:b.y,col:'#a0b8ff',r0:80,r1:20,life:26,w:3});for(let j=0;j<8;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:u.y-10,vx:0,vy:-1.4,life:36,col:'#e0e8ff'});fx2({k:'halo',x:b.x,y:b.y,col:'#c4ecff',life:44});}));return {ms:1200};}
 // ---- Scribe ----
 case 'record':{anim(src,'cast',60);fx2({k:'pix',r:'book',pal:{k:'#2a3a6a',w:'#e0f0ff'},x:hs.x+dr*24,y:hs.y-40,life:60,s:4,fadeIn:1});for(let i=0;i<8;i++)at(i*40,()=>fx2({k:'ember',x:hs.x+dr*24,y:hs.y-30,vx:(Math.random()-.5)*4,vy:-2-Math.random()*2,life:30,col:i%2?'#a0c8ff':'#ffffff'}));fx2({k:'glyphs',x0:hs.x,y0:hs.y-80,x1:hs.x+dr*40,y1:hs.y-20,life:30});return {ms:700};}
 case 'mirrorrec':{anim(src,'cast',90);fx2({k:'lens',x:bd.x,y:bd.y-30,life:40});fx2({k:'glyphs',x0:h.x,y0:h.y,x1:hs.x,y1:hs.y,life:34});
  at(500,()=>fx2({k:'ghostcopy',u:dst,x:src.x+dr*60,y:src.y,life:60}));at(800,()=>{fx2({k:'beam',x0:src.x+dr*60,y0:hs.y,x1:bd.x,y1:bd.y,col:'#a0c8ff',life:16});});
  at(900,()=>{shakeT=12;fx2({k:'shock',x:bd.x,y:bd.y,col:'#a0c8ff',r0:6,r1:100,life:22,w:4});burst(bd.x,bd.y,14,['#ffffff','#a0c8ff'],7);kick(dst,18);});return {ms:1350,impact:[900]};}
 // ---- Prometheus ----
 case 'stolenfire':{fx2({k:'fade',u:src,life:24});at(160,()=>fx2({k:'offs',u:src,keys:[[0,0,0],[.3,D-dr*70,0],[.7,D-dr*70,0],[1,0,0]],life:56}));
  at(420,()=>{for(let i=0;i<10;i++)fx2({k:'orb',x0:bd.x,y0:bd.y,x1:bs.x,y1:bs.y-20,arc:40,r:1,at:.8,pal:['#fff0a0','#ff8040','#802010'],life:24});});
  at(650,()=>{fx2({k:'flame2',u:dst,pal:['#fff0a0','#ff8040','#c02010'],w:34,h:110,f:1,life:34});shakeT=12;flash=.25;flashCol='255,140,60';kick(dst,18);});return {ms:1300,impact:[650]};}
 case 'theftstr':{anim(src,'curse',70);fx2({k:'ribbon',x0:hs.x,y0:hs.y+20,x1:bd.x,y1:bd.y,col:'#ff8040',life:40});
  at(500,()=>{for(let i=0;i<12;i++)at(i*25,()=>fx2({k:'orb',x0:bd.x+(Math.random()-.5)*30,y0:bd.y,x1:bs.x,y1:bs.y,arc:30,r:2,at:.75,pal:['#ffffff','#ff5040','#601010'],life:22}));fx2({k:'pix',r:'down',pal:{k:'#b0b0b8'},x:h.x,y:h.y-70,life:34,s:3,fadeIn:1});});
  at(900,()=>{fx2({k:'flamecol',u:src,w:26,h:80,life:24});});return {ms:1300};}
 // ---- Notary ----
 case 'notarize':{anim(src,'cast',90);fx2({k:'pix',r:'seal',pal:{k:'#8a6010',w:'#ffe080'},x:hs.x,y:hs.y-90,life:70,s:4,fadeIn:1});at(250,()=>{flash=.3;flashCol='255,230,150';});
  each((u,i)=>at(500+i*100,()=>{const b=bodyOf(u);fx2({k:'pix',r:'seal',pal:{k:'#8a6010',w:'#ffe080'},x:b.x,y:u.y-4,life:40,s:3});fx2({k:'flamecol',u,w:20,h:70,life:24});fx2({k:'halo',x:b.x,y:b.y,col:'#ffe080',life:40});}));return {ms:1300};}
 case 'voidseal':{anim(src,'cast',90);fx2({k:'dim',v:.35,life:90});fx2({k:'pix',r:'seal',pal:{k:'#2a2a30',w:'#ffe080'},x:h.x,y:h.y-90,life:60,s:5,fadeIn:1});
  at(600,()=>{shakeT=10;fx2({k:'shock',x:bd.x,y:bd.y,col:'#ffe080',r0:120,r1:8,life:24,w:4});fx2({k:'cross',x:bd.x,y:bd.y,life:40,col:'#ffe080'});for(let i=0;i<10;i++)fx2({k:'debris',x:bd.x,y:bd.y-30,vx:(Math.random()-.5)*5,vy:-1-Math.random()*3,life:30,col:'#ffe080',s:2});});return {ms:1250};}
 // ---- Pleasure ----
 case 'rapture':{anim(src,'mind',100);fx2({k:'dim',v:.45,life:110});for(let i=0;i<20;i++)at(i*30,()=>fx2({k:'ember',x:hs.x+(Math.random()-.5)*60,y:hs.y,vx:dr*(2+Math.random()*4),vy:-1+Math.random()*2,life:50,col:i%2?'#ff90c0':'#ffe0f0'}));
  each((u,i)=>at(650+i*100,()=>{const hh=hd(u);fx2({k:'pix',r:'heart',pal:{k:'#6a1030',w:'#ff90c0'},x:hh.x,y:hh.y-70,life:40,s:3,fadeIn:1});fx2({k:'halo',x:hh.x,y:hh.y,col:'#ff90c0',life:40});fx2({k:'offs',u,keys:[[0,0,0],[.5,0,6],[1,0,0]],life:40});}));return {ms:1600,impact:[700]};}
 case 'widowsilk':{anim(src,'cast',70);const hx=handOf(src);for(let i=0;i<5;i++)at(i*50,()=>fx2({k:'beam',x0:hx.x,y0:hx.y,x1:bd.x+(i-2)*8,y1:bd.y+(i-2)*14,col:i%2?'#e0e0e8':'#ffffff',life:30}));
  at(400,()=>{fx2({k:'pix',r:'web',pal:{k:'#d8d8e0',w:'#ffffff'},x:bd.x,y:bd.y,life:60,s:5});shake(dst);});at(650,()=>{burst(bd.x,bd.y,10,['#c01020','#ffffff'],5);});return {ms:1200,impact:[620]};}
 // ---- Scrolls Professor ----
 case 'scrollbarrage':{anim(src,'cast',110);const hx=handOf(src);for(let i=0;i<3;i++)at(i*60,()=>fx2({k:'pix',r:'scroll',pal:{k:'#5a4020',w:'#f0e0b0'},x:hx.x+dr*(10+i*16),y:hx.y-30-i*18,life:40,s:3,fadeIn:1}));
  at(400,()=>{fx2({k:'orb',x0:hx.x,y0:hx.y-30,x1:bd.x,y1:bd.y,arc:30,r:4,at:.6,pal:['#fff0a0','#ff8020','#a02010'],life:24});});at(620,()=>{fx2({k:'flamecol',u:dst,w:26,h:90,life:26});shakeT=7;});
  at(700,()=>{fx2({k:'orb',x0:hx.x,y0:hx.y-48,x1:bd.x,y1:bd.y,arc:10,r:3,at:.6,pal:['#ffffff','#a0d8ff','#4080c0'],life:24});});at(920,()=>{fx2({k:'ice',x:bd.x,y:bd.y,life:30});shakeT=7;});
  at(1000,()=>fx2({k:'beam',x0:bd.x+dr*10,y0:0,x1:bd.x,y1:bd.y,col:'#e0e8ff',life:10}));at(1050,()=>{fx2({k:'chainarc',x0:hx.x,y0:hx.y-60,x1:bd.x,y1:bd.y,life:16});flash=.35;flashCol='200,220,255';shakeT=10;burst(bd.x,bd.y,12,['#ffffff','#c8d8ff'],7);kick(dst,16);});
  return {ms:1500,impact:[620,920,1050]};}
 case 'sealedscroll':{anim(src,'cast',80);fx2({k:'pix',r:'scroll',pal:{k:'#5a4020',w:'#f0e0b0'},x:hs.x+dr*20,y:hs.y-60,life:40,s:4,fadeIn:1});at(300,()=>{for(let i=0;i<10;i++)fx2({k:'debris',x:hs.x+dr*20,y:hs.y-50,vx:(Math.random()-.5)*5,vy:-1-Math.random()*2,life:30,col:'#f0e0b0',s:2});});
  each((u,i)=>at(450+i*100,()=>{const b=bodyOf(u);fx2({k:'pix',r:'rune',pal:{k:'#4a8ac8',w:'#c4ecff'},x:b.x,y:b.y-40,life:40,s:3,fadeIn:1});fx2({k:'shock',x:b.x,y:b.y,col:'#c4ecff',r0:70,r1:20,life:22,w:2});}));return {ms:1200};}
 // ---- Artisan ----
 case 'turret':{anim(src,'cast',90);const x=src.x-faceOf(src)*50;for(let i=0;i<8;i++)at(i*50,()=>fx2({k:'debris',x,y:src.y-60,vx:(Math.random()-.5)*3,vy:1,life:20,col:i%2?'#e0a060':'#8a6a40',s:3}));
  at(450,()=>{fx2({k:'pix',r:'gear',pal:{k:'#4a3020',w:'#e0a060'},x,y:src.y-70,life:50,s:4,fadeIn:1});fx2({k:'shock',x,y:src.y-4,col:'#e0a060',r0:8,r1:60,life:20,w:3,flat:1});shakeT=5;});return {ms:1000};}
 case 'overclock':{anim(src,'cast',70);each((u,i)=>at(i*100,()=>{const b=bodyOf(u);fx2({k:'pix',r:'gear',pal:{k:'#4a3020',w:'#e0a060'},x:b.x,y:b.y-60,life:36,s:3,fadeIn:1});for(let j=0;j<8;j++)fx2({k:'ember',x:b.x,y:b.y,vx:(Math.random()-.5)*6,vy:-1-Math.random()*3,life:20,col:'#ffd080'});fx2({k:'speed',u,dir:faceOf(u),life:24});}));return {ms:1100};}
 // ---- Rose Bishop ----
 case 'bloodthorns':{anim(src,'curse',100);fx2({k:'dim',v:.4,life:100});each((u,i)=>at(300+i*110,()=>{fx2({k:'tendril',x:u.x,y:u.y,h:110,col:'#6a0a18',tip:'#ff3040',life:40});for(let j=0;j<10;j++)fx2({k:'debris',x:u.x,y:u.y-30,vx:(Math.random()-.5)*6,vy:-3-Math.random()*3,life:30,col:'#c01020',s:3});kick(u,8);}));
  at(500,()=>{shakeT=10;fx2({k:'pix',r:'rose',pal:{k:'#6a0a18',w:'#ff3040',g:'#4a8a2a'},x:hs.x,y:hs.y-80,life:50,s:4,fadeIn:1});});return {ms:1400,impact:[500]};}
 case 'fleshgraft':{anim(src,'cast',90);fx2({k:'pix',r:'rose',pal:{k:'#6a0a18',w:'#ff7080',g:'#4a8a2a'},x:hs.x,y:hs.y-80,life:60,s:4,fadeIn:1});
  each((u,i)=>at(400+i*120,()=>{const b=bodyOf(u);fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,col:'#ff7080',life:36});for(let j=0;j<10;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:u.y-10,vx:0,vy:-1.5,life:34,col:j%2?'#ff7080':'#ffe0e0'});}));return {ms:1300};}
 // ---- Baron of Corruption ----
 case 'corrupt':{anim(src,'mind',90);fx2({k:'dim',v:.45,life:100});fx2({k:'pix',r:'crown',pal:{k:'#2a1030',w:'#a050c0'},x:hs.x,y:hs.y-80,life:60,s:4,fadeIn:1});
  at(400,()=>{for(let i=0;i<14;i++)at(i*25,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:h.x+(Math.random()-.5)*30,y1:h.y+(Math.random()-.5)*30,arc:40,r:2,at:.8,pal:['#e0a0ff','#a050c0','#2a1030'],life:24}));});
  at(900,()=>{fx2({k:'flame2',u:dst,pal:['#100810','#4a1a5a','#a050c0'],w:30,h:100,f:2,life:36});fx2({k:'pix',r:'crown',pal:{k:'#2a1030',w:'#a050c0'},x:h.x,y:h.y-70,life:40,s:3});});return {ms:1450};}
 case 'decay':{anim(src,'curse',90);fx2({k:'dim',v:.4,life:100});each((u,i)=>at(250+i*110,()=>{const b=bodyOf(u);for(let j=0;j<16;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*50,y:b.y+(Math.random()-.5)*60,vx:0,vy:.8,life:40,col:j%3?'#4a4a3a':'#8ab0a0'});fx2({k:'pix',r:'down',pal:{k:'#8ab0a0'},x:b.x,y:b.y-90,life:34,s:3,fadeIn:1});shake(u);}));return {ms:1350,impact:[600]};}
 }
 return _playVfxV12(kind,src,dst,a,tgs);};

// ======================= v13: boss fights are boss-only, new creature models =======================
// ---- bosses fight alone (and get more HP to make up for it) ----
const _startFightV13=startFight;startFight=function(locId){const R=REGIONS[G.region],loc=typeof locId==='object'?locId:R.locs.find(l=>l.id===locId);
 if(loc&&loc.boss&&!loc.duel){const only=loc.boss.filter(x=>MOBS[x]&&MOBS[x].boss);if(only.length){const l2={...loc,boss:only};const r=_startFightV13(l2);
  if(B)for(const e of Object.values(B.E))if(e.boss){e.hp=e.max=Math.round(e.max*1.7);e.mind=e.mmax=Math.round(e.mmax*1.4);e.atk=Math.round(e.atk*1.15*10)/10;}if(B)render();return r;}}
 return _startFightV13(locId);};
// ---- new models (same capsule shading as every other creature; they face left) ----
Object.assign(MODELS,{
 ape:(u,f)=>{const col=u.col,dk=shade(col,-.18),fc=u.face||shade(col,.35),v=u.v||'';
  const c=[Cp([25,26],[26,35],2.6,2.2,dk,{z:-1}),Cp([31,25],[33,35],2.6,2.2,dk,{z:-1}),Cp([15,17],[30,21],7,8,col),Cp([31,19],[38,f?12:13],1.2,.7,dk,{z:-2}),
   Cp([10,14],[10,15],5,4.8,col,{z:2}),Cp([7,16],[7,17],3.2,2.8,fc,{z:3}),Cp([15,15],[10,33],2.8,2.4,col,{z:3}),Cp([20,15],[17,34],2.8,2.4,dk,{z:-1}),
   Cp([10,34],[9,34],2.6,2.4,shade(col,-.08),{z:4}),Cp([17,34.5],[16,34.5],2.4,2.2,dk,{z:-1})];
  if(v.includes('arms4'))c.push(Cp([17,21],[5,f?24:25],2.3,1.9,col,{z:5}),Cp([4,f?24:25],[4,f?24:25],2.2,2.2,shade(col,-.08),{z:5}),Cp([22,21],[12,26],2.3,1.9,dk,{z:-2}));
  return {w:40,h:37,lift:0,c,dots:[[6,15,u.eyec],[8,15,u.eyec],[6,16,OUT],[8,16,OUT]],lines:[[5,18,8,18,OUT],[12,10,15,9,shade(col,-.4)]]};},
 quad:(u,f)=>{const col=u.col,dk=shade(col,-.18),v=u.v||'',lg=f?1:0;
  const c=[Cp([14,22],[13+lg,33],2.7,2.3,col,{z:1}),Cp([20,22],[21-lg,33],2.7,2.3,dk,{z:-1}),Cp([31,22],[30-lg,33],2.7,2.3,col,{z:1}),Cp([36,21],[37+lg,33],2.7,2.3,dk,{z:-1}),
   Cp([15,16],[34,17],8,7,col),Cp([9,12],[6,16],4.6,4,col,{z:2}),Cp([39,14],[45,f?8:10],1,.6,dk,{z:-2})];
  const dots=[[5,14,u.eyec],[5,15,OUT]],lines=[];
  if(v.includes('horn'))c.push(Cp([3,14],[1,6],1.8,.5,'#e0d8c0',{z:3}),Cp([7,11],[7,8],1,.5,'#c8c0a8',{z:3}));
  if(v.includes('mane'))c.push(Cp([10,10],[12,18],5,4.5,shade(col,-.28),{z:1}),Cp([5,15],[5,16],2.6,2.4,u.face||'#d8b890',{z:3}));
  if(v.includes('wings'))c.push(f?Cp([20,11],[36,1],4,1.4,shade(col,.18),{z:3}):Cp([20,11],[37,5],4,1.4,shade(col,.18),{z:3}),Cp([24,12],[33,f?4:8],2,1,shade(col,.3),{z:4}));
  if(v.includes('horn'))lines.push([4,17,7,18,OUT]);
  return {w:48,h:35,lift:0,c,dots,lines};},
 yeti:(u,f)=>{const col=u.col,dk=shade(col,-.14),fc=shade(col,-.5);
  const c=[Cp([13,34],[13,41],3.3,3,dk,{z:-1}),Cp([22,34],[23,41],3.3,3,dk,{z:-1}),Cp([18,18],[18,30],10,9,col),Cp([14,9],[14,10],5.6,5,col,{z:2}),Cp([11,10],[11,11],3.2,2.8,fc,{z:3}),
   Cp([9,17],[6,f?31:32],3.6,4.2,col,{z:3}),Cp([27,17],[30,32],3.6,4.2,dk,{z:-1})];
  const dots=[[10,10,u.eyec],[12,10,u.eyec],[10,11,OUT],[12,11,OUT],[10,13,'#e8e2d4'],[12,13,'#e8e2d4']];for(let i=0;i<14;i++)dots.push([10+((i*7)%17),16+((i*5)%15),shade(col,.3)]);
  return {w:36,h:42,lift:0,c,dots,lines:[[9,12,13,12,OUT]]};},
 therian:(u,f)=>{const col=u.col,dk=shade(col,-.18),v=u.v||'',arm=v.includes('iron')?'#8a8a96':col,ar=v.includes('iron')?3.2:2.3;
  const c=[Cp([13,34],[12,47],2.5,2.1,dk,{z:-1}),Cp([19,34],[20,47],2.5,2.1,dk,{z:-1}),Cp([16,19],[16,33],5.8,4.6,col),Cp([14,11],[14,12],3.9,3.6,col,{z:2}),
   Cp([10,19],[7,f?32:33],ar,ar*.85,arm,{z:3}),Cp([22,19],[25,33],ar,ar*.85,shade(arm,-.15),{z:-1}),Cp([7,f?33:34],[7,f?33:34],ar,ar,shade(arm,.1),{z:4})];
  const lines=[],dots=[[12,11,u.eyec],[12,12,OUT]];
  if(v.includes('deer')){c.push(Cp([11,13],[7,15],1.8,1.2,col,{z:3}));lines.push([14,8,12,2,'#c8a880',1],[12,2,9,0,'#c8a880',1],[12,4,15,1,'#c8a880',1],[16,8,18,2,'#a88860',1],[18,2,21,0,'#a88860',1]);}
  if(v.includes('iron'))lines.push([8,22,6,30,'#c8c8d0'],[24,22,26,30,'#6a6a74']);
  if(v.includes('rags'))for(let i=0;i<6;i++)c.push(Cp([11+i*2,31],[10+i*2+(i%2?1:-1),37],1,.5,shade(col,-.3),{z:1}));
  return {w:30,h:48,lift:0,c,dots,lines};},
 asmann:(u,f)=>{const col=u.col,br=u.brain||'#d8a0b8';
  const c=[Cp([15,20],[15,36],5,8,col),Cp([15,11],[15,11],8,7,br,{z:2}),Cp([10,22],[4,f?33:32],1.6,.7,shade(col,-.2),{z:3}),Cp([20,22],[26,f?32:33],1.6,.7,shade(col,-.3),{z:-1})];
  for(let i=0;i<4;i++)c.push(Cp([10+i*3,36],[9+i*3+(f?1:-1)*(i%2?1:-1),42],1.5,.5,shade(col,-.15)));
  return {w:30,h:43,lift:6,c,lines:[[9,8,13,10,shade(br,-.4)],[14,5,16,9,shade(br,-.4)],[18,7,21,11,shade(br,-.4)],[11,13,15,12,shade(br,-.4)]],dots:[[11,16,u.eyec],[15,17,u.eyec],[19,16,u.eyec],[15,18,OUT]]};},
 spider:(u,f)=>{const col=u.col,dk=shade(col,-.2),v=u.v||'';const c=[Cp([30,10],[35,11],8,7,col),Cp([17,13],[19,13],5,4.5,col,{z:1}),Cp([11,14],[11,14],3.4,3,shade(col,.08),{z:2})];
  for(let i=0;i<4;i++){const kx=8+i*6,ky=3+(i%2),fx=3+i*7+((f+i)%2?1:-1);c.push(Cp([15+i*2,13],[kx,ky],1,.8,dk,{z:-1}),Cp([kx,ky],[fx,23],.9,.6,dk,{z:-1}));}
  const dots=[[9,13,u.eyec],[10,12,u.eyec],[11,13,u.eyec],[9,14,u.eyec],[8,16,'#e8e2d4']];
  if(v.includes('widow'))dots.push([33,14,'#d01020'],[34,14,'#d01020'],[33,15,'#ff3040'],[34,16,'#d01020'],[33,17,'#d01020'],[34,17,'#d01020']);
  return {w:44,h:24,lift:0,c,dots};}});
// sprite cache must know the variant
sprite=function(u,f){const key=[u.model,u.col,u.eyec,u.horn,u.bill,u.big,u.legs,u.shell,u.candles,u.v,u.face,u.brain,f].join('|');if(SPR[key])return SPR[key];
 const d=MODELS[u.model](u,f),g=paintGrid(d.w,d.h,d.c,{noise:.7,lines:d.lines,dots:d.dots});return SPR[key]={d,n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};
const ML=(id,o)=>{if(MOBS[id])MOBS[id].look={hound:1,...o};};
ML('snowman',{model:'yeti',col:'#d8e0e8',eyec:'#203040'});
ML('irontherian',{model:'therian',v:'iron',col:'#6a5a50',eyec:'#ffb040'});
ML('ruinwander',{model:'therian',v:'rags',col:'#5a4a3a',eyec:'#a0ffa0'});
ML('deertherian',{model:'therian',v:'deer',col:'#7a5a3a',eyec:'#ffffff'});
ML('landrhino',{model:'quad',v:'horn',col:'#8a8478',eyec:'#e0d0a0'});
ML('sphinx',{model:'quad',v:'mane wings',col:'#c8a870',face:'#e0c0a0',eyec:'#40a0ff'});
ML('asmann',{model:'asmann',col:'#3a2a4a',brain:'#d8a0b8',eyec:'#e0a0ff'});
ML('fourarmed',{model:'ape',v:'arms4',col:'#8a6a6a',face:'#c8a090',eyec:'#ff4040'});
ML('baboon',{model:'ape',col:'#7a5a40',face:'#e0c0a0',eyec:'#201010'});
ML('huntspider',{model:'spider',col:'#1a1418',eyec:'#ff2020'});
ML('blackwidow',{model:'spider',v:'widow',col:'#0e0c10',eyec:'#ff1030'});

// Folk of Rage: rebuilt at the same scale and shading as the other creatures (no navy limbs, no hat band, no dithered slabs)
MODELS.brute=(u,f)=>{const col=u.col,dk=shade(col,-.2),lg=shade(col,-.35),v='#ffb040';
 return {w:34,h:40,lift:0,
  c:[Cp([12,32],[11,39],2.6,2.2,lg,{z:-1}),Cp([21,32],[22,39],2.6,2.2,lg,{z:-1}),Cp([16,18],[17,30],7,5.5,col),
   Cp([9,16],[5,f?29:30],3.4,3.8,col,{z:3}),Cp([24,16],[28,30],3.4,3.8,dk,{z:-1}),Cp([5,f?31:32],[5,f?31:32],3.6,3.6,shade(col,.08),{z:4}),Cp([28,32],[28,32],3.4,3.4,dk,{z:-2}),
   Cp([14,10],[14,11],4.2,3.8,col,{z:2}),Cp([11,13],[11,13],2,1.6,shade(col,.15),{z:3})],
  lines:[[12,22,14,26,v],[19,21,18,25,v],[11,14,15,14,OUT]],
  dots:[[11,10,u.eyec],[13,10,u.eyec],[11,11,OUT],[13,11,OUT],[12,15,'#e8e2d4'],[14,15,'#e8e2d4']],
  live:[{k:'steam',x:9,y:12},{k:'steam',x:22,y:12},{k:'glow',x:16,y:24,c:v}]};};

// ======================= v14: vaguer ingredient hints, hidden locked areas, Seq 6 zone unlocks =======================
// Seq 6 zones open through what you've done, not by being listed
const SIX={t6:()=>(G.kills.warden||0)>=1,b6:()=>(G.kills.mdragon||0)>=1,p6:()=>(G.wr.pritz||0)>=8,h6:()=>(G.locw.hdeep||0)>=4};
for(const r of Object.values(REGIONS))for(const l of r.locs)if(SIX[l.id]){l.open=SIX[l.id];delete l.rev;}
const SIXHOW={t6:'The Nighthawks seal a vault below Raphael Cemetery. You only hear of it once the Grave Warden is gone.',b6:'Past the Mirror Dragon\'s ruin, the old stairs keep going down.',p6:'Sailors in Pritz finally tell you why nobody docks at Bansy any more.',h6:'In the Sunken Temple, a stair climbs up through the mountain to the summit.'};
// locked areas are hidden outright; you get a note when one opens
locState=function(l){if(!l.open&&!l.rev)return 'open';if(l.open&&l.open())return 'open';if(l.rev&&partySeq()<=l.rev)return 'open';return 'hidden';};
function newAreas(){if(!G||!G.party)return;if(!G.locSeen){G.locSeen={};for(const r of Object.values(REGIONS))for(const l of r.locs)if(locState(l)==='open')G.locSeen[l.id]=1;return;}const fresh=[];for(const [rk,r] of Object.entries(REGIONS)){if(r.hidden)continue;for(const l of r.locs){if(locState(l)!=='open'||G.locSeen[l.id])continue;G.locSeen[l.id]=1;if(l.open||l.rev)fresh.push([l,r]);}}
 for(const [l,r] of fresh.slice(0,3))setTimeout(()=>toast(`<b>New area: ${l.n}</b> (${r.n}). ${SIXHOW[l.id]||''}`),300);if(fresh.length)save();}
const _pageV14=page;page=function(){const r=_pageV14.apply(this,arguments);try{newAreas();}catch(e){}return r;};
// ingredient hints: names only once you've seen the creature or the shop, no drop rates, no hidden places
matWhere=function(k){const out=new Set();if(k==='water')return 'Apothecary, any town';
 for(const [id,M] of Object.entries(MOBS)){if(!(M.drop||[]).some(x=>x[0]===k))continue;
  for(const [rk,r] of Object.entries(REGIONS)){if(r.hidden)continue;const ls=r.locs.filter(l=>(l.pool||[]).includes(id)||(l.boss||[]).includes(id)||Object.values(l.wmob||{}).includes(id));if(!ls.length)continue;
   const known=ls.filter(l=>locState(l)==='open');if(G.seen[id]&&known.length)out.add(`${M.n} · ${known.map(l=>l.n).join(', ')}`);else out.add(`Something in ${r.n} carries it`);}}
 for(const [v,V] of Object.entries(VENUES))if(V.pool&&V.pool[k]!=null&&!hiddenR(V.region))out.add(G.unlocked[v]?`${V.n} · ${cashT(V.pool[k])}`:`Someone in ${REGIONS[V.region].n} sells it`);
 if(G.fac){const st=facStore(FACS[G.fac.id]).find(([m])=>m===k);if(st)out.add(`${FACS[G.fac.id].n} store · ${cashT(st[1])}`);}
 return out.size?[...out].join('<br>'):'Nobody you know of has it.';};

// a venue shows at most 6 of its formulas, changing with each restock
function formStock(k){const all=Object.entries(VENUES[k].formulas||{});if(all.length<=6)return all;const r=seeded(hashS(k+'f')+rotation()*173),a=all.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,6);}
// ---- the Loen Rail Pass: a favour for Mr. Hale makes travel inside Loen free ----
const passFree=k=>!!(G&&G.flags&&G.flags.pass&&LOEN_R.includes(k)&&LOEN_R.includes(G.region));
const _travelPass=travel;travel=function(k){if(!passFree(k))return _travelPass(k);const r=route(G.region,k);if(!r)return _travelPass(k);
 const m=G.money;G.money+=r.cost;const from=G.region;_travelPass(k);if(G.region===from)G.money=m;else{G.money=m;save();toast(`You arrive in ${REGIONS[k].n}. The Rail Pass covers it.`);}};
Object.assign(QUESTS,{hl1:{by:'hale',t:1,n:'A witness who won\'t talk',d:'"A client\'s witness is hiding in the East Borough, and the cultists there are keeping him quiet. Clear them out. The Loen Rail Company owes me a favour, and you could use it."',need:{kind:'win',loc:'east2',n:4},rw:{money:10,tp:3,flags:['pass']},note:'Reward: a Loen Rail Pass. Free travel anywhere inside Loen.'}});
// ======================= v15: 5th slot, lore abilities (wiki), evasion nerf, enemy tactics =======================
// ---- 5 ability slots from Sequence 7 ----
const nSlots=m=>m&&m.path&&m.seq<=7?5:4;
slotsOf=function(m){if(m.merc)return knownSkills(m);const k=knownSkills(m);m.slots=(m.slots||[]).filter(x=>k.includes(x)).slice(0,nSlots(m));return m.slots;};
autoSlot=function(m){m.slots=m.slots||[];const k=knownSkills(m);for(const s of k.slice().reverse())if(m.slots.length<nSlots(m)&&!m.slots.includes(s))m.slots.push(s);};
doSlot=function(s){const m=G.party.find(x=>x.id===AB);slotsOf(m);if(m.slots.length>=nSlots(m)){toast(`All ${nSlots(m)} slots are full. Remove one first.`);return;}m.slots.push(s);save();page();};
// a new Sequence's abilities go into the slots first
const _drinkV15=drink;drink=function(f){const m=G.party.find(x=>x.id===PM),before=m&&m.seq;_drinkV15(f);if(m&&m.seq!==before&&m.path){const fresh=PATHS[m.path].sk[9-m.seq]||[];m.slots=[...fresh,...(m.slots||[]).filter(x=>!fresh.includes(x))].slice(0,nSlots(m));save();}};
// ---- new statuses (none of these overlap an existing one) ----
Object.assign(STATUS,{
 transfer:{g:'⇆',c:'#e0c0ff',n:'Damage Transfer',d:'The next physical hit on you is moved onto whoever struck.'},
 thorns:{g:'✷',c:'#c8a060',n:'Spiked',d:'Physical attackers take 30% of the damage back.'},
 unseen:{g:'◌',c:'#8090a8',n:'Unseen',d:'Can\'t be picked as a target while an ally can be.',u:'rounds'},
 charging:{g:'⚠',c:'#ff6030',n:'Winding Up',d:'A crushing blow is coming. Guard, stun it, or hit it hard to stagger it.'}});
// ---- enemy tactics ----
Object.assign(MOVES,{
 windup:{n:'Wind Up',g:'⚠',tactic:1},crush:{n:'Crushing Blow',g:'⚔⚔⚔',el:'phys',m:2.6,pierce:1,fx:'charge'},
 rally:{n:'Rally',g:'◈',tactic:1},mend:{n:'Mend',g:'✚',tactic:1},dispel:{n:'Dispel',g:'✕',tactic:1},sapspirit:{n:'Sap Spirit',g:'☾',el:'mind',m:.7,fx:'drain',sap:5}});
const TACT={windup:['lostb','irontherian','landrhino','fourarmed','snowman','deertherian','bloodgoat','sphinx','mdragon','warden','pcaptain','furnace','thousandhunter','ruinwander','greenturtle'],
 rally:['acolyte','warden','asmann','treantpriest','pactbird','elderstree','rotshepherd','pcaptain','tombshadow'],
 mend:['fleshfungus','treantpriest','pactbird','acolyte','weepinfant','corpseflower','singshroom','marshm'],
 dispel:['evileye','spiriteye','libshade','paperdemon','cloakspecter','asmann','sphinx','skinscroll','ancientwraith','rogue6','nshadow','minddragon'],
 sapspirit:['spiriteater','wraith','deepsleeper','darkbat','shadowworm','vengespecter','skinshadow','tombshadow','howler']};
for(const [mv,ids] of Object.entries(TACT))for(const id of ids)if(MOBS[id]&&MOBS[id].moves&&!MOBS[id].moves.includes(mv))MOBS[id].moves.push(mv);
const THORNY=['bramble','chimetree','hedgehog','elderstree','treantpriest','corpseflower','landrhino','madgrass','greenturtle'];
for(const id of THORNY)if(MOBS[id])MOBS[id].thorns=1;
const _startFightV15=startFight;startFight=function(locId){const r=_startFightV15(locId);if(B)for(const e of Object.values(B.E))if(MOBS[e.id]&&MOBS[e.id].thorns)e.fx.thorns=1;return r;};
const pickTarget=()=>{const al=aliveP(),t=al.find(x=>B.P[x].fx.taunt);if(t)return t;const vis=al.filter(x=>!B.P[x].fx.unseen);return rand(vis.length?vis:al);};
const _enemyActV15=enemyAct;enemyAct=async function(k){const e=B.E[k],mv=e.q[0],M=MOVES[mv];
 if(!M||!M.tactic||e.fx.frenzy||e.fx.panic)return _enemyActV15(k);
 e.q.shift();e.q.push(rand(e.moves.filter(x=>x!==mv&&x!=='crush'))||'strike');const src=U[k],b=bodyOf(src);
 if(mv==='windup'){e.fx.charging=1;e.q.unshift('crush');num(k,'Winding up!',STATUS.charging.c);fxAura(src,'#ff6030',900);fx2({k:'shock',x:b.x,y:src.y-4,col:'#ff6030',r0:80,r1:10,life:30,w:4,flat:1});await wait(900);return;}
 if(mv==='rally'){const al=aliveE();for(const x of al){const E=B.E[x];E.fx.ward=(E.fx.ward||0)+Math.round(E.max*.08);const bb=bodyOf(U[x]);fx2({k:'shock',x:bb.x,y:bb.y,col:'#c4ecff',r0:60,r1:16,life:22,w:2});}num(k,'Rally: allies warded','#c4ecff');await wait(900);return;}
 if(mv==='mend'){const al=aliveE().sort((a,c)=>B.E[a].hp/B.E[a].max-B.E[c].hp/B.E[c].max);const t=al[0],E=B.E[t],g=Math.round(E.max*.15);E.hp=Math.min(E.max,E.hp+g);const bb=bodyOf(U[t]);
  for(let i=0;i<10;i++)fx2({k:'ember',x:bb.x+(Math.random()-.5)*30,y:U[t].y-10,vx:0,vy:-1.4,life:34,col:i%2?'#8ff0a0':'#e8ffe8'});num(t,'+'+g,EL.heal,'mended');await wait(900);return;}
 if(mv==='dispel'){const tg=pickTarget();if(!tg)return;const T=B.P[tg],gone=['ward','guard','rage','sense','subst','transfer','unseen','thorns'].filter(s=>T.fx[s]);gone.forEach(s=>delete T.fx[s]);
  const ht=hd(U[tg]);fx2({k:'beam',x0:hd(src).x,y0:hd(src).y,x1:ht.x,y1:ht.y,col:'#e0e0ff',life:16});fx2({k:'cross',x:ht.x,y:ht.y+30,life:30,col:'#e0e0ff'});num(tg,gone.length?'Dispelled: '+gone.map(s=>STATUS[s].n).join(', '):'Dispel (nothing to strip)','#e0e0ff');await wait(1000);return;}
 return _enemyActV15(k);};
// Spirit drain on Sap Spirit, Damage Transfer, Spiked, staggering a wind-up
let CURSK=null;
const _performV15=perform;perform=async function(a,tg){CURSK=a&&a.id;try{return await _performV15(a,tg);}finally{CURSK=null;}};
const _applyHitV15=applyHit;applyHit=function(k,v){const S=ST(k);if(!S||!v)return _applyHitV15(k,v);
 const atk=CURMV?CURMV.k:B.actor;
 if(CURMV&&B.P[k]&&S.fx.transfer&&v.h&&!v.dot&&B.E[CURMV.k]&&B.E[CURMV.k].hp>0){delete S.fx.transfer;const ek=CURMV.k;num(k,'Transferred',STATUS.transfer.c);fx2({k:'ribbon',x0:hd(U[k]).x,y0:hd(U[k]).y,x1:hd(U[ek]).x,y1:hd(U[ek]).y,col:'#e0c0ff',life:30});return _applyHitV15(ek,{...v,sub:'transferred'});}
 const r=_applyHitV15(k,v);
 if(S.fx.thorns&&v.h&&!v.dot&&atk&&atk!==k&&ST(atk)&&ST(atk).hp>0&&(isFoe(k)!==isFoe(atk))&&(v.el==='phys'||!v.el)&&!thRanged(atk)){const back=Math.max(1,Math.round(v.h*.3));setTimeout(()=>{if(B&&!B.over&&ST(atk).hp>0){_applyHitV15(atk,{h:back,el:'phys',sub:'spikes',dot:1});thornFx(atk);}},250);}
 if(isFoe(k)&&S.fx.charging&&v.h&&!v.dot&&v.h>=S.max*.12){delete S.fx.charging;if(S.q[0]==='crush')S.q.shift();setTimeout(()=>num(k,'Staggered!','#ffe080'),300);}
 if(CURMV&&B.P[k]&&MOVES[CURMV.mv]&&MOVES[CURMV.mv].sap&&(v.m||v.h)){S.sp=Math.max(0,S.sp-MOVES[CURMV.mv].sap);setTimeout(()=>num(k,'-'+MOVES[CURMV.mv].sap+' Spirit','#60a0ff'),450);}
 return r;};
const _v9RoundV15=v9Round;v9Round=function(){_v9RoundV15();if(!B)return;for(const [k,e] of Object.entries(B.E)){if(e.fx.charging&&e.fx.panic){delete e.fx.charging;if(e.q[0]==='crush')e.q.shift();num(k,'Wind-up broken','#ffe080');}if(e.q[0]!=='crush')delete e.fx.charging;}
 for(const p of Object.values(B.P))if(p.fx.unseen&&--p.fx.unseen<=0)delete p.fx.unseen;};
const _calcV15=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcV15(base,el,kind,tg,src,scale);if(CURSK==='cleave'&&isFoe(tg)&&MOBS[B.E[tg].id]&&MOBS[B.E[tg].id].undead){r.v*=2;r.sub=(r.sub?r.sub+' ':'')+'×2 undead';}return r;};
// ---- lore abilities (LotM wiki, Abilities pages) ----
Object.assign(SKILLS,{
 flamejump:{n:'Flaming Jump',sp:6,tg:'foe',tag:'Medium Fire · Burn · Self Evasion',d:'Step into a flame and out of another, behind it: Burning 2, and you dodge the next attack',hit:{el:'phys',base:6,acc:100,sc:'spi'},st:{k:'bleed',v:1,lab:'Burning'},custom:'selfst',selfSt:{k:'sense',v:1},vfx:'flamejump'},
 dmgtransfer:{n:'Damage Transfer',sp:6,tg:'self',tag:'Redirect',d:'The next physical hit on you lands on whoever threw it',st:{k:'transfer',v:1},vfx:'dmgtransfer'},
 illusion2:{n:'Illusion Creation',sp:8,tg:'foes',tag:'Blind · All',d:'Fill the room with things that are not there: every foe Blinded 1',st:{k:'blind',v:1},vfx:'illusion2'},
 firearmor:{n:'Fire Armor',sp:5,tg:'self',tag:'Guard · Spiked',d:'Wrap yourself in fire: Guard, and attackers burn',st:{k:'guard',v:1},also:{k:'thorns',v:1},vfx:'firearmor'},
 blazingspear:{n:'Blazing Spear',sp:7,tg:'foe',tag:'Heavy Fire · Burn',d:'Compress the flames into a spear and throw it: Burning 2',hit:{el:'phys',base:17,acc:95,sc:'spi'},st:{k:'bleed',v:2,lab:'Burning'},vfx:'blazingspear'},
 dragonscales:{n:'Dragon Scales',sp:6,tg:'self',tag:'Ward · Guard',d:'Mind Dragon scales surface on your skin: Ward 18, Guard',st:{k:'ward',v:18},also:{k:'guard',v:1},vfx:'dragonscales'},
 psyinvis:{n:'Psychological Invisibility',sp:6,tg:'self',tag:'Unseen 2',d:'They stop noticing you: foes can\'t pick you while an ally stands',st:{k:'unseen',v:2},vfx:'psyinvis'},
 sunhalo:{n:'Sun Halo',sp:6,tg:'party',tag:'Heal · Ward · Party',d:'A halo of sunlight over everyone: +10 HP, Ward 6',heal:{hp:10},st:{k:'ward',v:6},vfx:'sunhalo'},
 cleave:{n:'Cleave of Purification',sp:7,tg:'foe',tag:'Heavy Physical · ×2 Undead',d:'A blade of sunlight. The dead take double',hit:{el:'phys',base:15,acc:95,sc:'phy'},vfx:'cleave'},
 mirrorsub:{n:'Mirror Substitution',sp:6,tg:'self',tag:'Substitute',d:'Leave a mirror image behind: the next hit shatters it instead of you',st:{k:'subst',v:1},vfx:'mirrorsub'},
 bloodcurse:{n:'Bloodline Curse',sp:7,tg:'foe',tag:'Medium Mind · Bleed · Weaken',d:'Curse its blood: Bleeding 3, Weakened 2',hit:{el:'mind',base:9,acc:100,sc:'spi'},st:{k:'bleed',v:3},also:{k:'weak',v:2},vfx:'bloodcurse'},
 icespear:{n:'Ice Spear',sp:7,tg:'foe',tag:'Heavy Spirit · Freeze',d:'Condense the cold into a spear: 35% it freezes and loses a turn',hit:{el:'spirit',base:17,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.35,lab:'Frozen'},vfx:'icespear'},
 invis:{n:'Invisibility',sp:6,tg:'self',tag:'Unseen 2',d:'Fold the light around you: foes can\'t pick you while an ally stands',st:{k:'unseen',v:2},vfx:'invis'},
 interfere:{n:'Interference',sp:6,tg:'foe',tag:'Strip · Blind',d:'Scramble its spirit: strips its buffs, Blinded 2',custom:'interfere',vfx:'interfere'},
 escapetrick:{n:'Escape Trick',sp:4,tg:'self',tag:'Evasion · Ward',d:'Already somewhere else: dodge the next attack, Ward 6',st:{k:'sense',v:1},also:{k:'ward',v:6},vfx:'escapetrick'},
 nightmare:{n:'Nightmare State',sp:8,tg:'foes',tag:'Medium Mind · All · Terrify',d:'Drag them into a waking nightmare: 35% each loses a turn',hit:{el:'mind',base:9,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.35,lab:'Terrified'},vfx:'nightmare'},
 midnightpoem:{n:'Midnight Poem',sp:6,tg:'party',tag:'Restore Mind · Party',d:'A quiet poem for the night shift: party +16 Mind',heal:{mind:16},vfx:'midnightpoem'},
 plantsnare:{n:'Plant Snare',sp:6,tg:'foe',tag:'Light Physical · Snare · Bleed',d:'Roots burst up and hold it: 60% it loses a turn, Bleeding 2',hit:{el:'phys',base:8,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.6,lab:'Snared'},also:{k:'bleed',v:2},vfx:'plantsnare'},
 lightning:{n:'Lightning',sp:8,tg:'foe',tag:'Heavy Spirit',d:'Symbol, word, and a bolt from a clear sky',hit:{el:'spirit',base:19,acc:100,sc:'spi'},vfx:'lightning'},
 shadowlurk:{n:'Shadow Lurking',sp:5,tg:'self',tag:'Unseen 2',d:'Sink into your own shadow: foes can\'t pick you while an ally stands',st:{k:'unseen',v:2},vfx:'shadowlurk'},
 fleshbomb:{n:'Flesh Bomb',sp:9,tg:'foes',tag:'Heavy Physical · All · Costs HP',d:'Tear off a piece of yourself and detonate it. Costs 8 HP',hit:{el:'phys',base:15,acc:95,sc:'spi'},selfHp:8,vfx:'fleshbomb'},
 fleshcloak:{n:'Flesh Cloak',sp:6,tg:'self',tag:'Ward · Spiked',d:'A cloak of living flesh: Ward 16, attackers are bitten',st:{k:'ward',v:16},also:{k:'thorns',v:1},vfx:'fleshcloak'},
 distortion:{n:'Distortion',sp:8,tg:'foe',tag:'Medium Mind · Invert Buffs',d:'Bend its rules: each buff it has becomes a weakness',hit:{el:'mind',base:8,acc:100,sc:'spi'},custom:'distort',vfx:'distortion'},
 tidalwave:{n:'Water Control',sp:9,tg:'foes',tag:'Heavy Physical · All',d:'Lift the water out of the air and drop it on them',hit:{el:'phys',base:13,acc:95,sc:'spi'},vfx:'tidalwave'}});
const ADD={fool:[[2,'flamejump','dmgtransfer','illusion2']],red:[[2,'firearmor','blazingspear']],vis:[[3,'dragonscales','psyinvis']],sun:[[2,'sunhalo','cleave']],
 dem:[[2,'mirrorsub','bloodcurse'],[3,'icespear','invis']],door:[[2,'interfere','escapetrick']],dark:[[2,'nightmare'],[3,'midnightpoem']],hermit:[[2,'plantsnare','lightning']],
 hang:[[2,'shadowlurk'],[3,'fleshbomb','fleshcloak']],emp:[[3,'distortion']],tyrant:[[3,'tidalwave']]};
for(const [p,L] of Object.entries(ADD))for(const [i,...ids] of L){const a=PATHS[p].sk[i];for(const id of ids)if(!a.includes(id))a.push(id);}
const _customV15=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='selfst'){p.fx[a.selfSt.k]=Math.max(p.fx[a.selfSt.k]||0,a.selfSt.v);setTimeout(()=>num(k,STATUS[a.selfSt.k].n,STATUS[a.selfSt.k].c),900);return null;}
 if(a.custom==='interfere'){const E=B.E[tg];const v=playVfx('interfere',src,dst,a,[tg]);await wait(v.ms);for(const s of ['ward','rage','enraged','sense','guard','taunt'])delete E.fx[s];E.fx.blind=Math.max(E.fx.blind||0,2);num(tg,'Interfered · Blinded',STATUS.blind.c);return 'done';}
 if(a.custom==='distort'){const E=B.E[tg],map={ward:'exposed',guard:'exposed',rage:'weak',enraged:'weak',sense:'blind'},did=[];for(const [b,w] of Object.entries(map))if(E.fx[b]){delete E.fx[b];E.fx[w]=Math.max(E.fx[w]||0,2);did.push(STATUS[w].n);}
  if(did.length)setTimeout(()=>num(tg,'Distorted: '+[...new Set(did)].join(', '),'#8ab0a0'),1000);return null;}
 return _customV15(a,k,tg,src,dst,tgs);};
// Evasion no longer stops area attacks or crushing blows (patched in enemyAct); Unseen changes who enemies pick.

// ======================= v15 VFX: lore abilities =======================
Object.assign(PIX,{
 mirror2:[".kkkkk.","kwwwwck","kwwwcck","kwwccck","kwcccck","kccccck",".kkkkk."],
 spear:["........kk","......kkwk",".....kwwk.","....kwwk..","...kwwk...","..kwwk....",".kwwk.....","kwwk......","kkk......."],
 leaf:["..kk..",".kwwk.","kwwwwk","kwwwwk",".kwwk.","..kk..","..k...","..k..."],
 bolt:["...kk","..kwk",".kwk.","kwwkk","kkwwk",".kwk.","kwk..","kk..."],
 scale2:["..kk..",".kwwk.","kwccwk","kwccwk",".kwwk.","..kk.."]
});
const _playVfxV15=playVfx;
playVfx=function(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst),D=dst.x-src.x;
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 const kick=(u,amt=14)=>fx2({k:'offs',u,keys:[[0,0,0],[.3,dr*amt,0],[1,0,0]],life:24});
 const shake=u=>fx2({k:'offs',u,keys:[[0,0,0],[.2,-5,0],[.4,5,0],[.6,-5,0],[1,0,0]],life:34});
 const halo=(u,col)=>{const b=bodyOf(u);fx2({k:'halo',x:b.x,y:b.y,col,life:40});};
 switch(kind){
 case 'flamejump':{fx2({k:'flamecol',u:src,w:24,h:90,life:26});at(160,()=>fx2({k:'fade',u:src,life:30}));at(260,()=>{fx2({k:'flamecol',u:{x:dst.x-dr*40,y:dst.y},w:24,h:90,life:30});fx2({k:'offs',u:src,keys:[[0,0,0],[.05,D+dr*10,0],[.7,D+dr*10,0],[1,0,0]],life:60});});
  at(520,()=>{shakeT=8;fx2({k:'slash',x:bd.x,y:bd.y,life:12,col:'#ffb040',a:.6,big:1});burst(bd.x,bd.y,12,['#fff0a0','#ff6020'],6);kick(dst,-14);});return {ms:1250,impact:[520]};}
 case 'dmgtransfer':{anim(src,'cast',70);for(let i=0;i<3;i++)at(i*90,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:'#e0c0ff',r0:70,r1:12,life:24,w:2}));at(350,()=>{fx2({k:'pix',r:'paperman',pal:{k:'#3a3440',w:'#e0c0ff'},x:hs.x,y:hs.y-70,life:40,s:3,fadeIn:1});halo(src,'#e0c0ff');});return {ms:1000};}
 case 'illusion2':{anim(src,'cast',90);fx2({k:'dim',v:.35,life:100});each((u,i)=>at(250+i*90,()=>{for(let j=0;j<3;j++)fx2({k:'ghostcopy',u:src,x:u.x+(j-1)*50,y:u.y,life:50});fx2({k:'pix',r:'eye',pal:{k:OUT,w:'#9ab8d8',b:'#304060'},x:hd(u).x,y:hd(u).y-70,life:36,s:3,fadeIn:1});}));return {ms:1350};}
 case 'firearmor':{anim(src,'cast',70);fx2({k:'flamecol',u:src,w:36,h:120,life:40});at(300,()=>{fx2({k:'shock',x:bs.x,y:bs.y,col:'#ff8030',r0:80,r1:20,life:24,w:3});for(let i=0;i<14;i++)fx2({k:'ember',x:bs.x+(Math.random()-.5)*50,y:src.y-Math.random()*100,vx:0,vy:-1.2,life:30,col:i%2?'#ffb040':'#ff6020'});});return {ms:1000};}
 case 'blazingspear':{anim(src,'throw',70,{rel:20});const hx=handOf(src);fx2({k:'flamecol',u:{x:hx.x,y:hx.y+10},w:10,h:40,life:24});at(150,()=>fx2({k:'pix',r:'spear',pal:{k:'#a02010',w:'#ffb040'},x:hx.x,y:hx.y-30,life:16,s:3,flip:dr<0}));
  at(320,()=>{fx2({k:'beam',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,col:'#ffd080',life:12});fx2({k:'orb',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,arc:4,r:3,at:.4,pal:['#ffffff','#ffb040','#c02010'],life:18});});
  at(520,()=>{shakeT=12;flash=.25;flashCol='255,150,60';fx2({k:'flame2',u:dst,pal:['#fff0a0','#ff8020','#a02010'],w:30,h:110,f:1,life:34});kick(dst,22);});return {ms:1200,impact:[520]};}
 case 'dragonscales':{anim(src,'cast',80);for(let i=0;i<12;i++)at(i*40,()=>fx2({k:'pix',r:'scale2',pal:{k:'#2a1a4a',w:'#e0d0ff',c:'#8060c0'},x:bs.x+(Math.random()-.5)*40,y:bs.y+(Math.random()-.5)*70,life:26,s:2}));at(500,()=>{halo(src,'#a080e0');fx2({k:'shock',x:bs.x,y:bs.y,col:'#a080e0',r0:70,r1:20,life:22,w:3});});return {ms:1100};}
 case 'psyinvis':case 'invis':case 'shadowlurk':{anim(src,'cast',60);const col=kind==='shadowlurk'?'#2a1a30':kind==='invis'?'#c0d0e0':'#a080e0';
  fx2({k:'ghostcopy',u:src,x:src.x,y:src.y,life:40});at(200,()=>fx2({k:'fade',u:src,life:50}));for(let i=0;i<10;i++)at(i*40,()=>fx2({k:'ember',x:bs.x+(Math.random()-.5)*40,y:src.y-Math.random()*110,vx:0,vy:kind==='shadowlurk'?1.5:-1,life:28,col}));
  if(kind==='shadowlurk')at(150,()=>fx2({k:'shock',x:bs.x,y:src.y-4,col:'#1a0a20',r0:60,r1:10,life:26,w:5,flat:1}));return {ms:1000};}
 case 'sunhalo':{anim(src,'cast',80);fx2({k:'pix',r:'sunsig',pal:{k:'#f0c040',w:'#ffffff'},x:hs.x,y:hs.y-90,life:50,s:4,fadeIn:1});at(250,()=>{flash=.2;flashCol='255,230,150';});each((u,i)=>at(400+i*90,()=>{halo(u,'#ffe080');const b=bodyOf(u);for(let j=0;j<8;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:u.y-10,vx:0,vy:-1.4,life:30,col:'#fff0a0'});}));return {ms:1200};}
 case 'cleave':{fx2({k:'flamecol',u:src,w:20,h:80,life:24});at(200,()=>fx2({k:'offs',u:src,keys:[[0,0,0],[.35,D-dr*70,0],[.7,D-dr*70,0],[1,0,0]],life:54}));
  at(480,()=>{shakeT=12;flash=.3;flashCol='255,240,190';fx2({k:'slash',x:bd.x,y:bd.y-10,life:14,col:'#fff0a0',a:-.9,big:1});fx2({k:'slash',x:bd.x,y:bd.y+10,life:14,col:'#ffffff',a:2.2,big:1});fx2({k:'beam',x0:bd.x,y0:0,x1:bd.x,y1:dst.y,col:'#fff0a0',life:14});kick(dst,18);});return {ms:1150,impact:[480]};}
 case 'mirrorsub':{anim(src,'cast',60);fx2({k:'pix',r:'mirror2',pal:{k:'#4a3a4a',w:'#ffffff',c:'#c0c8e0'},x:hs.x+dr*30,y:hs.y-20,life:50,s:4,fadeIn:1});at(300,()=>fx2({k:'ghostcopy',u:src,x:src.x-dr*30,y:src.y,life:60}));return {ms:1000};}
 case 'bloodcurse':{anim(src,'curse',90);fx2({k:'dim',v:.35,life:90});fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:bd.x,y1:bd.y,col:'#a01020',life:44});
  at(600,()=>{for(let i=0;i<16;i++)fx2({k:'ember',x:bd.x+(Math.random()-.5)*40,y:bd.y+(Math.random()-.5)*60,vx:0,vy:1.4,life:34,col:i%2?'#c01020':'#600010'});fx2({k:'pix',r:'down',pal:{k:'#b0b0b8'},x:h.x,y:h.y-70,life:34,s:3,fadeIn:1});shake(dst);});return {ms:1250,impact:[620]};}
 case 'icespear':{anim(src,'cast',80);const hx=handOf(src);for(let i=0;i<8;i++)at(i*40,()=>fx2({k:'pix',r:'snow',pal:{k:'#a0d8ff',w:'#ffffff'},x:hx.x+(Math.random()-.5)*30,y:hx.y-20-Math.random()*30,life:20,s:2}));
  at(380,()=>{fx2({k:'pix',r:'spear',pal:{k:'#4080c0',w:'#e0f4ff'},x:hx.x,y:hx.y-30,life:14,s:3,flip:dr<0});fx2({k:'orb',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y,arc:6,r:3,at:.4,pal:['#ffffff','#a0d8ff','#4080c0'],life:18});});
  at(560,()=>{shakeT=10;fx2({k:'ice',x:bd.x,y:bd.y,life:40});flash=.25;flashCol='200,230,255';kick(dst,16);});return {ms:1250,impact:[560]};}
 case 'interfere':{anim(src,'mind',80);for(let i=0;i<4;i++)at(i*80,()=>fx2({k:'beam',x0:hs.x,y0:hs.y,x1:h.x+(Math.random()-.5)*30,y1:h.y+(Math.random()-.5)*30,col:i%2?'#c8d8ff':'#8080ff',life:8}));
  at(400,()=>{fx2({k:'cross',x:bd.x,y:bd.y,life:34,col:'#c8d8ff'});for(let i=0;i<14;i++)fx2({k:'debris',x:bd.x,y:bd.y-20,vx:(Math.random()-.5)*6,vy:-1-Math.random()*3,life:26,col:i%2?'#c8d8ff':'#ffffff',s:2});shake(dst);});return {ms:1000};}
 case 'escapetrick':{fx2({k:'shock',x:bs.x,y:bs.y,col:'#c8d8ff',r0:10,r1:60,life:16,w:2});fx2({k:'fade',u:src,life:40});fx2({k:'offs',u:src,keys:[[0,0,0],[.2,-dr*50,0],[.8,-dr*50,0],[1,0,0]],life:60});at(150,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:'#e0e0e8',r0:50,r1:8,life:20,w:3}));return {ms:900};}
 case 'nightmare':{anim(src,'mind',100);fx2({k:'dim',v:.6,life:120});for(let i=0;i<6;i++)at(i*80,()=>fx2({k:'tendril',x:src.x+dr*(100+i*60),y:GY+90,h:120,col:'#1a0a20',tip:'#c080ff',life:40}));
  each((u,i)=>at(700+i*100,()=>{const hh=hd(u);fx2({k:'pix',r:'eye',pal:{k:'#100810',w:'#c080ff',b:'#ff2040'},x:hh.x,y:hh.y-72,life:36,s:3,fadeIn:1});shake(u);}));return {ms:1600,impact:[750]};}
 case 'midnightpoem':{anim(src,'mind',80);for(let i=0;i<8;i++)at(i*70,()=>fx2({k:'pix',r:'note',pal:{k:'#4a5a8a',w:'#c0d0ff'},x:hs.x+(Math.random()-.5)*60,y:hs.y-40-Math.random()*30,life:40,s:3}));each((u,i)=>at(500+i*100,()=>halo(u,'#c0d0ff')));return {ms:1200};}
 case 'plantsnare':{anim(src,'cast',70);for(let i=0;i<4;i++)at(150+i*60,()=>fx2({k:'tendril',x:dst.x+(i-1.5)*14,y:dst.y,h:70+i*10,col:'#3a6a2a',tip:'#a0d060',life:40}));
  at(400,()=>{for(let i=0;i<6;i++)fx2({k:'pix',r:'leaf',pal:{k:'#2a4a1a',w:'#80c040'},x:bd.x+(Math.random()-.5)*40,y:bd.y+(Math.random()-.5)*50,life:24,s:2});shake(dst);});return {ms:1150,impact:[450]};}
 case 'lightning':{anim(src,'cast',90);fx2({k:'dim',v:.45,life:80});const hx=handOf(src);fx2({k:'pix',r:'bolt',pal:{k:'#4060a0',w:'#ffffff'},x:hx.x,y:hx.y-50,life:40,s:3,fadeIn:1});
  at(500,()=>{for(let i=0;i<3;i++)at(i*40,()=>fx2({k:'chainarc',x0:bd.x+(i-1)*12,y0:0,x1:bd.x,y1:bd.y,life:14}));flash=.5;flashCol='220,230,255';shakeT=14;});at(620,()=>{burst(bd.x,bd.y,16,['#ffffff','#c8d8ff'],8);fx2({k:'shock',x:bd.x,y:dst.y-4,col:'#c8d8ff',r0:10,r1:110,life:22,w:4,flat:1});kick(dst,18);});return {ms:1250,impact:[560]};}
 case 'fleshbomb':{anim(src,'curse',90);fx2({k:'dim',v:.35,life:100});const hx=handOf(src);at(150,()=>fx2({k:'orb',x0:hx.x,y0:hx.y,x1:bd.x,y1:bd.y-20,arc:80,r:4,at:.7,pal:['#ffb0b0','#c04050','#600010'],life:30}));
  at(650,()=>{shakeT=16;flash=.35;flashCol='220,60,80';each(u=>{const b=bodyOf(u);fx2({k:'shock',x:b.x,y:b.y,col:'#c04050',r0:6,r1:90,life:22,w:5});for(let j=0;j<12;j++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*8,vy:-3-Math.random()*3,life:34,col:j%2?'#c04050':'#801020',s:3});kick(u,14);});});return {ms:1350,impact:[650]};}
 case 'fleshcloak':{anim(src,'curse',70);for(let i=0;i<5;i++)at(i*60,()=>fx2({k:'tendril',x:src.x+(i-2)*12,y:src.y,h:100,col:'#8a2a3a',tip:'#ff7080',life:44}));at(400,()=>{halo(src,'#c04050');fx2({k:'shock',x:bs.x,y:bs.y,col:'#c04050',r0:70,r1:20,life:22,w:3});});return {ms:1100};}
 case 'distortion':{anim(src,'mind',80);fx2({k:'dim',v:.35,life:90});for(let i=0;i<5;i++)at(i*90,()=>fx2({k:'wave2',x:bd.x,y:bd.y,r:80,dir:i%2?1:-1,col:'#8ab0a0',life:24}));
  at(550,()=>{fx2({k:'ghostcopy',u:dst,x:dst.x+12,y:dst.y,life:30});fx2({k:'ghostcopy',u:dst,x:dst.x-12,y:dst.y,life:30});shake(dst);});return {ms:1200,impact:[600]};}
 case 'tidalwave':{anim(src,'cast',100);for(let i=0;i<4;i++)at(i*90,()=>fx2({k:'wave2',x:src.x,y:src.y-40,r:700,dir:dr,col:i%2?'#80c0ff':'#2a6aa0',life:36}));
  at(600,()=>{shakeT=14;each((u,i)=>{const b=bodyOf(u);for(let j=0;j<12;j++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*6,vy:-3-Math.random()*4,life:34,col:j%2?'#80c0ff':'#ffffff',s:2});kick(u,20);});});return {ms:1300,impact:[600]};}
 }
 return _playVfxV15(kind,src,dst,a,tgs);};

// ---- v15 softlock fix: end the fight whenever a side is gone, whatever killed it ----
const _nextTurnV15=nextTurn;nextTurn=async function(){if(!B||B.over)return;if(checkEnd())return;return _nextTurnV15();};
const _endRoundV15=endRound;endRound=function(){if(B&&!B.over&&checkEnd())return;v9RoundGuard=1;return _endRoundV15();};
let v9RoundGuard=0;
const _v9RoundFix=v9Round;v9Round=function(){_v9RoundFix();if(B&&!B.over)checkEnd();};
// watchdog: late hits (bleed ticks, turrets, delayed impacts) can kill the last foe after every check ran
setInterval(()=>{if(typeof B==='undefined'||!B||B.over||B.busy)return;if(!aliveE().length||!aliveP().length){B.wd=(B.wd||0)+1;if(B.wd>=2){B.wd=0;checkEnd();}}else B.wd=0;},400);

const _applyHitSafe=applyHit;applyHit=function(k,v){if(!B||!U[k]||!ST(k))return;return _applyHitSafe(k,v);};
const _playVfxSafe=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src||!dst)return {ms:300,impact:[]};return _playVfxSafe(kind,src,dst,a,tgs);};
// ---- v15 exploit fixes (from the QA audit) ----
// enemies resist a stun the round right after losing a turn to one, like the player does
const _nextTurnStun=nextTurn;nextTurn=async function(){if(B&&!B.over){let i=B.oi+1;while(i<B.order.length){const st=ST(B.order[i]);if(st&&st.hp>0&&!st.gone)break;i++;}const k=B.order[i],e=B.E&&B.E[k];
 if(e&&e.hp>0&&e.fx.panic){if(e.lastStun===B.round-1&&!(e.brokeR!=null&&e.brokeR>=B.round-2)){delete e.fx.panic;num(k,'Resisted','#ffe080');e.lastStun=-9;}else e.lastStun=B.round;}}return _nextTurnStun();};

// Damage Transfer can't redirect a crushing blow
const _applyHitTr=applyHit;applyHit=function(k,v){const S=ST(k);if(S&&S.fx&&S.fx.transfer&&CURMV&&MOVES[CURMV.mv]&&MOVES[CURMV.mv].pierce){const t=S.fx.transfer;delete S.fx.transfer;const r=_applyHitTr(k,v);S.fx.transfer=t;return r;}return _applyHitTr(k,v);};
// refreshing mid-fight counts as fleeing a lost fight
const _startFightFl=startFight;startFight=function(l){const r=_startFightFl(l);if(B&&G){G.inFight=1;save();}return r;};
const _victoryFl=victory;victory=function(){if(G)G.inFight=0;return _victoryFl();};
const _defeatFl=defeat;defeat=function(){if(G)G.inFight=0;return _defeatFl();};
const _playSlotFl=playSlot;playSlot=function(n){const r=_playSlotFl(n);setTimeout(()=>{if(G&&G.inFight){G.inFight=0;const lost=Math.round(G.money*.25*12)/12;G.money-=lost;save();toast('You fled a fight by leaving. Lost '+cash(lost)+'.');page();}},300);return r;};

// ---- v15: Sequence gap (×1.06 per step down, ×0.94 per step up, max 3), mercenaries are fragile hired hands ----
const MERCHP={thug:20,deckhand:18,marksman:14,doctor:12};
const unitSeq=k=>{const S=ST(k);if(!S)return null;if(B.P[k])return S.m&&S.m.merc?null:S.seq;return S.seq==null?null:S.seq;};
const seqGap=(src,tg)=>{if(!B||!src||!tg)return 0;const a=unitSeq(src),b=unitSeq(tg);if(a==null||b==null)return 0;
 if((a===10&&b===9)||(b===10&&a===9))return 0;return Math.max(-3,Math.min(3,b-a));};
const _calcSeq=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcSeq(base,el,kind,tg,src,scale);const g=seqGap(src,tg);
 if(g&&r&&typeof r.v==='number'){r.v=Math.max(1,Math.round(r.v*(g>0?Math.pow(1.06,g):Math.pow(.94,-g))));const tag=g>0?'Outclasses +'+Math.round((Math.pow(1.06,g)-1)*100)+'%':'Outclassed −'+Math.round((1-Math.pow(.94,-g))*100)+'%';r.sub=r.sub?r.sub+' · '+tag:tag;}return r;};
const _startFightSeq=startFight;startFight=function(l){const r=_startFightSeq(l);if(B)for(const P of Object.values(B.P))if(P.m&&P.m.merc){const h=MERCHP[P.m.cls]||15;P.max=h;P.hp=Math.min(P.hp,h);}if(typeof render==='function')render();return r;};

// ======================= v16: weapon specials, martial styles, battle items, flee, new shops, the jeweller =======================
// ---- weapons ----
ITEMS.cane.n='Walking Cane';
Object.assign(ITEMS,{
 leadcane:{slot:'weapon',n:'Reinforced Cane',ic:['cane',{a:'#3a3a40',b:'#22222a',d:'#9a9aa8'}],dmg:8,acc:88,fx:'cane',kind:'blunt',tag:'Medium Physical',price:18,r:0,note:'Lead-weighted head'},
 knuckles:{slot:'weapon',n:'Brass Knuckles',ic:['coin',{a:'#c8a040',b:'#7a5a20',c:'#f0d080'}],dmg:5,acc:96,fx:'knife',kind:'blunt',tag:'Light Physical',price:8,r:0},
 sabre:{slot:'weapon',n:'Cavalry Sabre',ic:['knife',{b:'#3a2a1a',c:'#e0e4f0',d:'#c9a24a'}],dmg:10,acc:85,fx:'knife',kind:'blade',tag:'Medium Physical',price:42,r:1},
 shotgun:{slot:'weapon',n:'Hunting Shotgun',ic:['heavyrev',{a:'#3a2a1a',c:'#8a8a94',d:'#5a3a22'}],dmg:11,acc:72,fx:'gun',kind:'gun',tag:'Heavy Physical',price:58,r:1}});
const SPEC={cane:'sp_trip',leadcane:'sp_trip',swordcane:'sp_draw',knife:'sp_ham',silverdagger:'sp_ham',revolver:'sp_fan',heavyrev:'sp_fan',knuckles:'sp_hook',sabre:'sp_sweep',shotgun:'sp_buck'};
// weapon moves: base = weapon damage × wmul; cd = rounds before reuse; wk = weapon kinds that can use it
Object.assign(SKILLS,{
 sp_trip:{n:'Trip',sp:0,cd:2,tg:'foe',tag:'Weapon · Trip',d:'Hook its legs: 45% it loses its next turn',custom:'wspec',wmul:.8,acc:90,st:{k:'panic',v:1,ch:.45,lab:'Tripped'}},
 sp_draw:{n:'Draw and Cut',sp:0,cd:2,tg:'foe',tag:'Weapon · Heavy',d:'The blade leaves the cane already moving',custom:'wspec',wmul:1.7,acc:92},
 sp_ham:{n:'Hamstring',sp:0,cd:2,tg:'foe',tag:'Weapon · Bleed',d:'A low cut behind the knee: Bleeding 3',custom:'wspec',wmul:.8,acc:95,st:{k:'bleed',v:3}},
 sp_fan:{n:'Fan the Hammer',sp:0,cd:3,tg:'foe',tag:'Weapon · 4 shots',d:'Empty the cylinder. Wild, but a lot of lead',custom:'wspec',wmul:.75,n2:4,acc:62},
 sp_hook:{n:'Uppercut',sp:0,cd:2,tg:'foe',tag:'Weapon · Daze',d:'Under the chin: 30% it loses its next turn',custom:'wspec',wmul:1.4,acc:90,st:{k:'panic',v:1,ch:.3,lab:'Dazed'}},
 sp_sweep:{n:'Sweeping Cut',sp:0,cd:2,tg:'foes',tag:'Weapon · All',d:'A wide arc through all of them',custom:'wspec',wmul:.7,acc:88},
 sp_buck:{n:'Buckshot',sp:0,cd:3,tg:'foes',tag:'Weapon · All',d:'Both barrels into the crowd',custom:'wspec',wmul:.6,acc:80},
 // ---- martial styles (learned at training halls; slot them like abilities, Beyonder or not) ----
 st_jab:{n:'Feint and Jab',sp:0,cd:1,tg:'foe',tag:'Boxing · Sure hit',d:'Sell the left, land the right. Can\'t miss. Exposed 1',custom:'wspec',fist:1,base:5,acc:999,st:{k:'exposed',v:1},style:'boxing'},
 st_body:{n:'Body Blow',sp:0,cd:2,tg:'foe',tag:'Boxing · Weaken',d:'Into the ribs: Weakened 2',custom:'wspec',fist:1,base:7,acc:90,st:{k:'weak',v:2},style:'boxing'},
 st_sweep:{n:'Bartitsu Sweep',sp:0,cd:2,tg:'foe',tag:'Cane · Trip',d:'The gentleman\'s art: 50% it loses a turn',custom:'wspec',wmul:.9,acc:92,wk:['blunt','blade'],st:{k:'panic',v:1,ch:.5,lab:'Swept'},style:'bartitsu'},
 st_bind:{n:'Bind and Throw',sp:0,cd:2,tg:'foe',tag:'Cane · Expose',d:'Lock the arm and put it down: Exposed 2',custom:'wspec',wmul:1,acc:90,wk:['blunt','blade'],st:{k:'exposed',v:2},style:'bartitsu'},
 st_vein:{n:'Open a Vein',sp:0,cd:2,tg:'foe',tag:'Knife · Bleed',d:'Dockside knife-work: Bleeding 4',custom:'wspec',wmul:.7,acc:94,wk:['blade'],st:{k:'bleed',v:4},style:'knife'},
 st_flurry:{n:'Reverse-Grip Flurry',sp:0,cd:2,tg:'foe',tag:'Knife · 3 hits',d:'Three quick cuts',custom:'wspec',wmul:.55,n2:3,acc:90,wk:['blade'],style:'knife'},
 st_aim:{n:'Steady Aim',sp:0,cd:2,tg:'foe',tag:'Firearm · Heavy',d:'Breathe out, then squeeze',custom:'wspec',wmul:2.3,acc:100,wk:['gun'],style:'marks'},
 st_cover:{n:'Covering Fire',sp:0,cd:3,tg:'foes',tag:'Firearm · All · Blind',d:'Keep their heads down: all foes 50% Blinded 1',custom:'wspec',wmul:.45,acc:85,wk:['gun'],st:{k:'blind',v:1,ch:.5},style:'marks'},
 // ---- flee ----
 flee:{n:'Flee',sp:0,tg:'self',tag:'Escape',d:'Run for it. Better odds with Speed. Fails against bosses',custom:'flee'}});
const STYLES={boxing:{n:'Loen Boxing',where:'tingen',cost:15,d:'Bare-knuckle basics. Works with any weapon.',moves:['st_jab','st_body']},
 bartitsu:{n:'Bartitsu',where:'backlund',cost:30,d:'The gentleman\'s cane-fighting art. Needs a cane or a blade.',moves:['st_sweep','st_bind']},
 knife:{n:'Dockside Knife-Work',where:'tingen',cost:20,d:'What the docks teach. Needs a blade.',moves:['st_vein','st_flurry']},
 marks:{n:'Marksmanship',where:'backlund',cost:35,d:'Range drills with an old army sergeant. Needs a firearm.',moves:['st_aim','st_cover']}};
// ---- battle items (shared belt, 3 of each) ----
Object.assign(MATS,{
 bandage:{n:'Bandages',price:3,cons:1,ic:['sachet',{a:'#e8e2d4',b:'#a8a294',c:'#ffffff'}],d:'Battle item: +14 HP'},
 salts:{n:'Smelling Salts',price:4,cons:1,ic:['sachet',{a:'#a0c8a0',b:'#507050',c:'#e0ffe0'}],d:'Battle item: +18 Mind'},
 holywater:{n:'Holy Water',price:8,cons:1,ic:['pendant',{a:'#a0d0ff',b:'#4a7ab0',c:'#ffffff'}],d:'Battle item: spirit damage, ×2 to the dead and corrupted'},
 candle:{n:'Blessed Candle',price:10,cons:1,ic:['match',{a:'#e8e0c0',b:'#a09870',d:'#ffd060'}],d:'Battle item: party Ward 6 and +6 Mind'},
 charmpaper:{n:'Evernight Charm Paper',price:12,cons:1,ic:['sachet',{a:'#2a2a4a',b:'#14142a',c:'#c0c0ff'}],d:'Battle item: 50% a foe loses its turn, ×2 vs spirits'},
 flash:{n:'Flash Powder',price:6,cons:1,ic:['sachet',{a:'#f0f0f0',b:'#a0a0a0',c:'#ffffa0'}],d:'Battle item: all foes Blinded 1'}});
const CONS=['bandage','salts','holywater','candle','charmpaper','flash'];
Object.assign(SKILLS,{
 use_bandage:{n:'Bandages',sp:0,tg:'self',tag:'Item · Heal',d:'+14 HP',custom:'item',it:'bandage'},
 use_salts:{n:'Smelling Salts',sp:0,tg:'self',tag:'Item · Mind',d:'+18 Mind',custom:'item',it:'salts'},
 use_holywater:{n:'Holy Water',sp:0,tg:'foe',tag:'Item · Holy',d:'Spirit damage, double to the dead',custom:'item',it:'holywater'},
 use_candle:{n:'Blessed Candle',sp:0,tg:'party',tag:'Item · Ward',d:'Party Ward 6, +6 Mind',custom:'item',it:'candle'},
 use_charmpaper:{n:'Charm Paper',sp:0,tg:'foe',tag:'Item · Seal',d:'50% it loses its turn (always vs spirits)',custom:'item',it:'charmpaper'},
 use_flash:{n:'Flash Powder',sp:0,tg:'foes',tag:'Item · Blind',d:'All foes Blinded 1',custom:'item',it:'flash'}});
const SPIRITY=id=>{const M=MOBS[id];return M&&(M.undead||/wraith|specter|ghost|shade|spirit|shadow|zombie|corpse|ghoul|skeleton|eye/i.test(id+' '+M.n));};
// ---- skill list: attack, weapon special, guard, slots, items, flee ----
knownSkills=(function(_k){return function(m){const s=_k(m);if(!m.merc)for(const st of m.styles||[])for(const mv of STYLES[st].moves)if(!s.includes(mv))s.push(mv);return s;};})(knownSkills);
skillsOf=function(m){const s=['atk'];const sp=SPEC[m.weapon];if(sp&&!m.merc)s.push(sp);s.push('guard',...slotsOf(m));if(m.art&&ITEMS[m.art].move)s.push(ITEMS[m.art].move);
 if(!m.merc)for(const c of CONS)if((G.mats[c]||0)>0)s.push('use_'+c);s.push('flee');return s;};
const _actorSkillsV16=actorSkills;actorSkills=function(){const list=_actorSkillsV16();const P=B.P[B.actor],m=P.m,W=ITEMS[m.weapon];P.cdn=P.cdn||{};
 return list.map(a=>{const o={...a};if(o.cd&&P.cdn[o.id]>B.round)o.cdL=(P.cdn[o.id]-B.round)+' rd';
  if(o.wk&&!o.wk.includes(W.kind))o.cdL='wrong weapon';if(o.id==='flee'&&B.loc&&B.loc.boss)o.cdL='no escape';
  if(o.custom==='item')o.n=o.n+' ×'+(G.mats[o.it]||0);return o;});};
// ---- the moves ----
const _customV16=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='wspec'){const W=ITEMS[p.m.weapon];if(a.cd){p.cdn=p.cdn||{};p.cdn[a.id]=B.round+a.cd;}
  const base=a.fist?a.base:Math.max(2,Math.round(W.dmg*(a.wmul||1)));const list=a.tg==='foes'?aliveE():[tg];
  for(const t of list){const vals=Array.from({length:a.n2||1},()=>{if(!roll(a.acc>=999?100:hitChance(a.acc,W.kind,t,k)))return {txt:'Miss'};const c=calc(base,'phys',W.kind,t,k);const o={h:c.v,el:'phys',sub:c.sub};if(W.mindHit)o.m=W.mindHit;return o;});
   queue(t,vals);await weaponFx(a.fist?{...W,fx:'knife'}:W,src,U[t],k,t);
   const S=ST(t);if(a.st&&S&&S.hp>0&&!S.gone&&vals.some(v=>!v.txt)){if(a.st.ch&&Math.random()>a.st.ch)num(t,'Resisted','#9a96a4');else{S.fx[a.st.k]=Math.max(S.fx[a.st.k]||0,a.st.v);num(t,a.st.lab||STATUS[a.st.k].n,STATUS[a.st.k].c);}}}
  return 'done';}
 if(a.custom==='item'){const it=a.it;if(!(G.mats[it]>0)){num(k,'None left','#9a96a4');return 'done';}G.mats[it]--;save();const bs=bodyOf(src);
  if(it==='bandage'){p.hp=Math.min(p.max,p.hp+14);num(k,'+14',EL.heal);fx2({k:'halo',x:bs.x,y:bs.y,col:'#e8e2d4',life:30});}
  else if(it==='salts'){p.mind=Math.min(p.mmax,p.mind+18);num(k,'+18 Mind',EL.mind);fx2({k:'halo',x:bs.x,y:bs.y,col:'#a0e0a0',life:30});}
  else if(it==='candle'){for(const q of aliveP()){const Q=B.P[q];Q.fx.ward=(Q.fx.ward||0)+6;Q.mind=Math.min(Q.mmax,Q.mind+6);const b=bodyOf(U[q]);fx2({k:'halo',x:b.x,y:b.y,col:'#ffe090',life:40});}num(k,'Blessed','#ffe090');}
  else if(it==='flash'){flash=.5;flashCol='255,255,230';for(const e of aliveE()){const E=B.E[e];E.fx.blind=Math.max(E.fx.blind||0,1);}num(k,'Flash!','#ffffa0');}
  else if(it==='holywater'){const sp=SPIRITY(B.E[tg].id);const c=calc(10,'spirit','',tg,k);const v=sp?c.v*2:c.v;fx2({k:'orb',x0:bs.x,y0:bs.y-20,x1:bodyOf(dst).x,y1:bodyOf(dst).y,arc:60,r:3,at:.7,pal:['#ffffff','#a0d0ff','#4a7ab0'],life:24});await wait(420);
   applyHit(tg,{h:v,el:'spirit',sub:sp?'×2 holy':''});for(let i=0;i<10;i++)fx2({k:'ember',x:bodyOf(dst).x,y:bodyOf(dst).y,vx:(Math.random()-.5)*5,vy:-2-Math.random()*2,life:26,col:i%2?'#ffffff':'#a0d0ff'});}
  else if(it==='charmpaper'){const E=B.E[tg],sp=SPIRITY(E.id);fx2({k:'pix',r:'scroll',pal:{k:'#14142a',w:'#c0c0ff'},x:hd(dst).x,y:hd(dst).y-60,life:34,s:3,fadeIn:1});await wait(420);
   if(sp||Math.random()<.5){E.fx.panic=Math.max(E.fx.panic||0,1);num(tg,'Sealed',STATUS.panic.c);}else num(tg,'Resisted','#9a96a4');}
  await wait(600);return 'done';}
 if(a.custom==='flee'){const spd=p.spd||0,n=aliveE().length,ch=fleeCh(p);fx2({k:'fade',u:src,life:30});await wait(500);
  if(Math.random()*100<ch){B.over='fled';G.inFight=0;num(k,'Escaped!','#e8e2d4');save();setTimeout(()=>{toast('You got away. No rewards, no losses.');page('explore');},900);return 'end';}
  num(k,'Cornered! ('+Math.round(ch)+'%)','#ff8080');return 'done';}
 return _customV16(a,k,tg,src,dst,tgs);};
const _performV16=perform;perform=async function(a,tg){if(a&&a.cdL){toast(a.n+': '+a.cdL);return;}return _performV16(a,tg);};
const _victoryV16=victory;victory=function(){if(B&&B.loot&&actP().some(m=>m.acc==='turnbrooch'))B.loot.money=Math.round(B.loot.money*.9*12)/12;return _victoryV16();};
// ---- training hall: styles ----
const _pTrainV16=pTrain;pTrain=function(){const h=_pTrainV16();const here=Object.entries(STYLES).filter(([k,s])=>s.where===G.region);if(!here.length)return h;
 const rows=here.map(([k,s])=>{const who=G.party.filter(m=>!m.merc);return `<div class="item"><span><b>${s.n}</b> <span class="small">· ${s.d} · ${s.moves.map(x=>SKILLS[x].n).join(', ')}</span></span><span>${who.map(m=>(m.styles||[]).includes(k)?`<span class="small">${m.name}: learned</span>`:`<button ${can(s.cost)?'':'disabled'} onclick="learnStyle('${m.id}','${k}')">${m.name} · ${cash(s.cost)}</button>`).join(' ')}</span></div>`;}).join('');
 return h+`<div class="box" style="margin-top:12px"><b>Fighting styles</b> <span class="small">· slot their moves on the Abilities page. Beyonders can use them too.</span>${rows}</div>`;};
function learnStyle(id,k){const m=G.party.find(x=>x.id===id),s=STYLES[k];if(!m||!can(s.cost))return;G.money-=s.cost;m.styles=[...(m.styles||[]),k];if(!m.path&&(m.slots||[]).length<nSlots(m))m.slots=[...(m.slots||[]),...s.moves].slice(0,nSlots(m));save();toast(`${m.name} learned ${s.n}.`);page();}
// ---- shops ----
const WEAPONSHOP={cane:6,leadcane:18,knuckles:8,knife:5,swordcane:28,sabre:42,revolver:24,shotgun:58};
const CLOTHIER={greatcoat:30,vest:50,robe:40,tailcoat:36,duster:34};
const JEWELS={coin:14,sachet:16,pendant:22,watch:30,signet:26,jetbrooch:30};
const BACKROOM={monocle:120,nightring:140,turnbrooch:160,quietear:180,ashlocket:220};
Object.assign(ITEMS,{
 tailcoat:{slot:'body',n:'Gentleman\'s Tailcoat',ic:['coat',{a:'#1a1a22',b:'#0a0a10',c:'#3a3a44',d:'#c9a24a'}],hp:4,mind:4,price:36,r:0,vis:{coat:'#1a1a22',trim:'#c9a24a',long:1}},
 duster:{slot:'body',n:'Oilskin Duster',ic:['coat',{a:'#6a5a3a',b:'#3a301e',c:'#8a7a5a',d:'#c9a24a'}],hp:8,price:34,r:0,vis:{coat:'#5a4a2e',long:1}},
 signet:{slot:'acc',n:'Signet Ring',ic:['coin',{a:'#c9a24a',b:'#7a5a20',c:'#f0d080'}],accB:3,mind:4,price:26,r:1},
 jetbrooch:{slot:'acc',n:'Jet Brooch',ic:['pendant',{a:'#2a2a30',b:'#101014',c:'#6a6a7a'}],mind:6,sp:2,price:30,r:1},
 // back room: mystical accessories
 monocle:{slot:'acc',n:'Monocle of Insight',ic:['eye',{a:'#c9a24a',c:'#e8f0ff'}],mind:-4,passive:'revealall',price:120,r:2,draw:'−4 max Mind.',lore:'Every foe starts the fight Revealed. The lens is always a little warm.',glow:'#e0d0a0'},
 nightring:{slot:'acc',n:'Ring of the Night Watch',ic:['coin',{a:'#3a3a5a',b:'#1a1a2a',c:'#a0a0e0'}],hp:6,mind:10,price:140,r:2,lore:'A Nighthawk\'s ring. Nobody asks how it reached a jeweller.',glow:'#a0a0e0'},
 turnbrooch:{slot:'acc',n:'Brooch of Turned Fortune',ic:['pendant',{a:'#40a060',b:'#1a5a30',c:'#c0ffd0'}],accB:10,spd:1,price:160,r:3,draw:'Wearing it, you lose small things: −10% fight money.',lore:'Luck has to come from somewhere.',glow:'#80e0a0'},
 quietear:{slot:'acc',n:'Earrings of Quiet',ic:['coin',{a:'#d8d8e0',b:'#8a8a94',c:'#ffffff'}],passive:'lucid',mind:-6,price:180,r:3,draw:'−6 max Mind.',lore:'Once a fight, when your mind would break, it goes quiet instead.',glow:'#e0e0ff'},
 ashlocket:{slot:'acc',n:'Locket of Ashes',ic:['pendant',{a:'#4a4040',b:'#2a2020',c:'#a09080'}],sp:-2,passive:'lastbreath',price:220,r:3,draw:'−2 max Spirit.',lore:'Once a fight, a killing blow leaves you at 1 HP. The ashes inside shift.',glow:'#c0a080'}});
const consTile=(id,p)=>`<div class="item"><span>${IMG(MATS[id].ic[0],MATS[id].ic[1],18)} <b>${MATS[id].n}</b> <span class="small">· ${MATS[id].d} · carrying ${G.mats[id]||0}/3</span></span><button ${!can(p)||(G.mats[id]||0)>=3?'disabled':''} onclick="buyCons('${id}',${p})">Buy · ${cash(p)}</button></div>`;
function buyCons(id,p){if(!can(p)||(G.mats[id]||0)>=3)return;G.money-=p;G.mats[id]=(G.mats[id]||0)+1;save();toast(`Bought ${MATS[id].n}.`);page();}
const shopPage=(title,line,stock,scene)=>{AFTER.push(()=>drawRoom('vscene',scene||'shop'));return `<h2>${title}</h2><p class="small">${cash(G.money)} · click an item to look at it ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say">${line}</div>
 <div class="box" style="margin-top:10px"><div class="inv">${Object.entries(stock).map(([id,p])=>buyTile(id,p)).join('')}</div></div>`;};
const _pShopV16=pShop;pShop=function(){
 if(G.region==='tingen')return shopPage('Cutler & Gunsmith','<span style="color:#c9a24a;font-style:normal">Gunsmith:</span> "Canes for gentlemen, knives for the docks, and a revolver if you\'ve the papers."',WEAPONSHOP);
 if(G.region==='backlund')return shopPage('Clothier','<span style="color:#c9a24a;font-style:normal">Tailor:</span> "Backlund judges the coat before the man. Let\'s give it something to judge."',CLOTHIER);
 return _pShopV16();};
const _pApothV16=pApoth;pApoth=function(){const h=_pApothV16();return h+`<div class="box" style="margin-top:12px"><b>For the road</b> <span class="small">· battle items. Use them from the fight menu. Carry up to 3 of each.</span>${CONS.map(c=>consTile(c,MATS[c].price)).join('')}</div>`;};
// ---- the jeweller and his back room ----
CONTACTS.ivo={n:'Mr. Ivo Calder',role:'Jeweller, Backlund',meet:'A soft-spoken jeweller who weighs every customer the way he weighs a stone.',req:()=>true,hint:'',offers:[]};
PEOPLE.ivo={at:'jewel',look:{coat:'#2a2a34',trim:'#c9a24a',hat:'none',hair:'#5a5a5a',skin:'#e2c4a6',long:1},likes:['sapphire','star','goathorn'],
 bio:['A jeweller on a quiet street off the Queen\'s district. Never raises his voice.','He can tell an ordinary stone from one that remembers something.','The back room is where the Beyonder pieces go. He sells only to people he trusts.'],svc:[]};
if(!REGIONS.backlund.contacts.includes('ivo'))REGIONS.backlund.contacts.push('ivo');
BLDN.jewel='the Jeweller';
QUESTS.iv1={by:'ivo',t:0,n:'A delivery to the docks',d:'Mr. Calder needs a parcel escorted past the East Borough. Something keeps following his couriers.',need:{kind:'win',loc:'east2',n:3},rw:{money:15,tp:4}};
QUESTS.iv2={by:'ivo',t:2,n:'The stone that whispers',d:'A client returned a sapphire that "talks at night". Mr. Calder wants whatever woke it dealt with, down in the sewers.',need:{kind:'win',loc:'sewer',n:3},rw:{money:30,tp:4}};
const _townB16=townBuildings;townBuildings=function(){const b=_townB16();if(G.region==='tingen'){b[1]={...b[1],n:'Cutler & Gunsmith',sign:'ARMS'};}
 if(G.region==='backlund'){b[1]={...b[1],n:'Clothier',sign:'TAILOR',awn:['#5a2a4a','#d8ccb0']};b.splice(3,0,{id:'jewel',n:'Calder\'s Jewellers',sign:'JEWELLER',col:'#3a3048',roof:'#1c1824',awn:['#4a3a6a','#d8ccb0'],go:"page('jewel')"});}return b;};
function pJewel(){const met=G.met.ivo,tr=trustOf('ivo'),back=tr>=3;if(!met){G.met.ivo=1;save();}AFTER.push(()=>drawRoom('vscene','shop'));
 return `<h2>Calder's Jewellers</h2><p class="small">${cash(G.money)} · click an item to look at it ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">Mr. Calder:</span> "${met?(back?'The back room is open to you. Mind what you touch.':'Good evening again. Rings, brooches, watches.'):'Good evening. I am Ivo Calder. Take your time.'}"</div>
 <div class="box" style="margin-top:12px"><div class="item"><span><b>Mr. Ivo Calder</b> <span class="small">· ${trustBar('ivo')}</span></span><button onclick="CON='ivo';page('contact')">Talk</button></div></div>
 <div class="box" style="margin-top:10px"><b>The counter</b><div class="inv">${Object.entries(JEWELS).map(([id,p])=>buyTile(id,p)).join('')}</div></div>
 <div class="box" style="margin-top:10px"><b>The back room</b> ${back?`<span class="small">· mystical accessories</span><div class="inv">${Object.entries(BACKROOM).map(([id,p])=>buyTile(id,p)).join('')}</div>`:`<p class="small">A curtained door behind the counter. Mr. Calder doesn't mention it. (Trust 3)</p>`}</div>`;}

// accessory passives work like a mystical item's
const _startFightV16=startFight;startFight=function(l){const r=_startFightV16(l);if(B){for(const P of Object.values(B.P)){const a=P.m&&P.m.acc&&ITEMS[P.m.acc];if(a&&a.passive&&!(P.art&&P.art.passive))P.art={...(P.art||{}),passive:a.passive};}
 if(Object.values(B.P).some(p=>p.art&&p.art.passive==='revealall'))for(const e of Object.values(B.E))e.fx.revealed=Math.max(e.fx.revealed||0,2);}return r;};
// ======================= v17: playtest fixes =======================
(()=>{const st=document.createElement('style');st.textContent='.brand{white-space:nowrap}';document.head.appendChild(st);})();
// nav tabs leave sub-pages
const _pageV17=page;page=function(tab){if(tab&&tab!==TAB&&tab!=='contact'){FACV=null;}const r=_pageV17(tab);if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();return r;};
// keys pressed as a fight ends don't carry into the next page
let FIGHT_END=0;
const _victoryV17=victory;victory=function(){FIGHT_END=Date.now();return _victoryV17();};
const _defeatV17=defeat;defeat=function(){FIGHT_END=Date.now();return _defeatV17();};
addEventListener('keydown',ev=>{if(MODE!=='battle'&&Date.now()-FIGHT_END<1500&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();ev.stopImmediatePropagation();}},true);
// floating numbers stack instead of overlapping
num=(function(_n){return function(k,txt,col,sub,big){const before=B?B.nums.length:0;_n(k,txt,col,sub,big);if(B&&B.nums.length>before){const n=B.nums[B.nums.length-1];const near=B.nums.filter(o=>o!==n&&o.life>52&&Math.abs(o.x-n.x)<60&&Math.abs(o.y-n.y)<40).length;n.y-=near*15;}};})(num);
// thorns hurt visibly
function thornFx(k){const u=U[k];if(!u)return;const b=bodyOf(u);for(let i=0;i<12;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*7,vy:-1-Math.random()*4,life:26,col:i%3?'#6a8a3a':'#c8a060',s:2});
 fx2({k:'shock',x:b.x,y:b.y,col:'#a0c060',r0:8,r1:44,life:14,w:2});fx2({k:'offs',u,keys:[[0,0,0],[.2,-6,0],[.4,6,0],[1,0,0]],life:20});num(k,'Thorns!','#a0c060');}
// slower digestion: acting is the main way to digest
const _digestV17=digest;
// fight digestion is patched in the victory text; training gives none (patched)
// weather acting: any heavy weather or a foggy place counts as fog
// guarantee quest targets show up where they live, and bigger parties draw bigger fights
const _startFightV17=startFight;startFight=function(l){const R=REGIONS[G.region],loc=typeof l==='object'?l:R.locs.find(x=>x.id===l);let keep=null,keepC=null;
 if(loc&&loc.pool&&!loc.boss){keep=loc.pool;const want=Object.entries(G.q||{}).filter(([id,q])=>q.st==='active'&&QUESTS[id]&&QUESTS[id].need.kind==='kill'&&loc.pool.includes(QUESTS[id].need.mob)).map(([id])=>QUESTS[id].need.mob);
  if(want.length)loc.pool=[...loc.pool,...want,...want];
  const n=actP().length;if(n>=3&&loc.cnt){keepC=loc.cnt;loc.cnt=[Math.min(3,loc.cnt[0]+1),3];}}
 try{return _startFightV17(l);}finally{if(keep)loc.pool=keep;if(keepC)loc.cnt=keepC;}};
// another way to meet people: they notice you after a win
const _victoryMeet=victory;victory=function(){const r=_victoryMeet();try{const R=REGIONS[G.region];const ready=R.contacts.filter(c=>!G.met[c]&&CONTACTS[c].req());
 if(ready.length&&Math.random()<.25){const c=rand(ready);G.met[c]=1;save();setTimeout(()=>toast(`Word of the fight gets around. ${CONTACTS[c].n} wants to meet you. ${CONTACTS[c].meet}`),1200);}}catch(e){}return r;};
// quests: say the rule
const _pQuestsV17=pQuests;pQuests=function(){return _pQuestsV17().replace('</h2>','</h2><p class="small">Only fights after you accept a quest count toward it.</p>');};
if(QUESTS.m3)QUESTS.m3.note='Opens the Riverside Docks and the Map, if you haven\'t found them yet.';
{const rv=REGIONS.tingen.locs.find(l=>l.id==='river');if(rv)rv.scene='deck';}
const _townB17=townBuildings;townBuildings=function(){const b=_townB17();if(G.region==='backlund')b[0]={...b[0],n:'The Old Smith\'s Arms'};return b;};

// ======================= v18: raids, the Sonia Sea, the parasite, contacts by region =======================
// ---- raid bosses ----
Object.assign(MOVES,{
 instigate:{n:'Instigation',g:'☾',el:'mind',m:.8,fx:'charm',pst:{k:'panic',v:1,ch:.35,lab:'Instigated'}},
 conceal:{n:'Shadow Concealment',g:'◌',tactic:1},
 scent:{n:'Catch the Scent',g:'⚠',tactic:1},
 desire:{n:'Desire Curse',g:'☾☾',el:'mind',m:1.3,all:1,fx:'drain'},
 rend:{n:'Rend',g:'⚔⚔',el:'phys',m:1.7,fx:'claw',pst:{k:'bleed',v:3}},
 latch:{n:'Latch On',g:'☾',el:'spirit',m:.9,fx:'drain',leech:.5,sap:6},
 kindword:{n:'A Kind Word',g:'✚',tactic:1}});
Object.assign(MOBS,{
 tris:{n:'Tris the Instigator',seq:8,hp:150,mind:90,atk:9,spd:14,boss:1,raid:1,moves:['instigate','charm','strike','conceal','instigate'],drop:[['c_dem8',1]],gold:60,
  look:P_('#2a1a2a','#c060a0',{hat:'none',hair:'#1a1a1a',skin:'#e8c8a8',eye:'#000000',robe:0}),
  phases:[{at:.66,txt:'"Why are you all so angry?"',moves:['instigate','instigate','charm','conceal','strike']},{at:.33,txt:'Tris slips into the shadows',fx:{dodge:3},heal:.08}]},
 devildog:{n:'The Devil Dog',seq:6,hp:120,mind:70,atk:10,spd:17,boss:1,raid:1,moves:['rend','pounce','scent','desire','rend'],gold:120,drop:[['fang',1]],
  look:{model:'quad',col:'#141014',eyec:'#d02020',face:'#3a1010',hound:1,v:'mane'},
  phases:[{at:.66,txt:'It has your scent now',moves:['rend','rend','desire','windup','pounce']},{at:.33,txt:'The Devil Dog howls. Blood runs from its teeth',fx:{rage:9},heal:.1,wx:'crimson'}]},
 varre:{n:'Elias Varre, the Parasite',seq:4,hp:3000,mind:900,atk:8,spd:12,boss:1,raid:1,moves:['latch','kindword','charm','latch','sapspirit'],gold:0,
  look:P_('#2a2a34','#c8c0b0',{hat:'bowler',hair:'#8a8a8a',skin:'#f0d0b0',eye:'#000000',robe:0}),
  phases:[{at:.9,txt:'"I only ever wanted to help."',moves:['latch','latch','desire','charm']}]}});
// phases fire as HP crosses each line
const _applyHitV18=applyHit;applyHit=function(k,v){const r=_applyHitV18(k,v);const E=B&&B.E&&B.E[k];if(!E||E.hp<=0)return r;const M=MOBS[E.id];
 if(M&&M.phases){E.ph=E.ph||0;while(E.ph<M.phases.length&&E.hp/E.max<=M.phases[E.ph].at){const P=M.phases[E.ph++];setTimeout(()=>{if(!B||B.over)return;
  num(k,P.txt,'#ffe080');shakeT=10;fxAura(U[k],'#ff6040',900);if(P.moves){E.moves=[...P.moves];E.q=[rand(P.moves),rand(P.moves)];}if(P.fx)for(const [s,n] of Object.entries(P.fx))E.fx[s]=Math.max(E.fx[s]||0,n);
  if(P.fx&&P.fx.dodge){E.dodge=(E.dodge||0)+40;E.dodgeT=B.round+P.fx.dodge;}if(P.heal)E.hp=Math.min(E.max,E.hp+Math.round(E.max*P.heal));if(P.wx){weather=P.wx;}render();},400);}}
 return r;};
const _v9RoundV18=v9Round;v9Round=function(){_v9RoundV18();if(!B)return;for(const E of Object.values(B.E))if(E.dodgeT&&B.round>=E.dodgeT){E.dodge=Math.max(0,(E.dodge||0)-40);E.dodgeT=0;}
 if(B.loc.raid==='parasite'&&B.round>=6&&!B.over){for(const k of aliveE()){B.E[k].gone=1;U[k].dying=1;num(k,'He lets go','#e0e0ff');}setTimeout(()=>checkEnd(),600);}};
// tactics for the new raid moves
const _enemyActV18=enemyAct;enemyAct=async function(k){const e=B.E[k],mv=e.q[0];
 if(mv==='conceal'||mv==='scent'||mv==='kindword'){e.q.shift();e.q.push(rand(e.moves.filter(x=>x!==mv))||'strike');const src=U[k];
  if(mv==='conceal'){e.dodge=(e.dodge||0)+50;e.dodgeT=B.round+2;fx2({k:'fade',u:src,life:40});num(k,'Hides in the shadows','#8090a8');}
  if(mv==='scent'){const t=rand(aliveP());if(t){B.P[t].fx.exposed=Math.max(B.P[t].fx.exposed||0,3);num(t,'Hunted · Exposed','#ff6040');}fxAura(src,'#d02020',700);}
  if(mv==='kindword'){e.hp=Math.min(e.max,e.hp+Math.round(e.max*.02));for(const t of aliveP()){const P=B.P[t];P.mind=Math.min(P.mmax,P.mind+4);}num(k,'"You\'re doing so well."','#e0e0ff');}
  await wait(900);return;}
 return _enemyActV18(k);};
// ---- raids ----
const RAIDS={
 tris:{n:'The Instigator',where:'backlund',boss:'tris',scene:'street',lead:'raid_tris',d:'A shy young man of the Demoness Sect who makes crowds tear themselves apart.',rw:{money:60,mat:'c_dem8'}},
 devildog:{n:'The Devil Dog',where:'backlund',boss:'devildog',scene:'sewer',lead:'raid_dog',d:'A Seq 6 Devil of the Abyss, Jason Beria\'s dog. A 2,000-pound bounty. It tracks by scent and it does not stop.',rw:{money:80}},
 parasite:{n:'The Parasite',where:'tingen',boss:'varre',scene:'chapel',lead:'raid_varre',d:'Elias Varre was never what he seemed. You can\'t kill him. Survive six rounds and take back what he stole.',rw:{money:0},survive:6}};
const week=()=>Math.floor(Date.now()/(7*864e5));
function raidFight(id,nm){const R=RAIDS[id];if(G.region!==R.where){toast(`Travel to ${REGIONS[R.where].n} first.`);return;}if(actP().some(m=>m.merc)){toast('Mercenaries won\'t join a raid. Change your lineup.');return;}
 RAIDNM=!!nm;startFight({id:'raid_'+id,n:R.n,boss:[R.boss],scene:R.scene,dz:MOBS[R.boss].seq,raid:id});setMode('battle');}
let RAIDNM=false;
const _startFightV18=startFight;startFight=function(l){const r=_startFightV18(l);if(B&&B.loc&&B.loc.raid&&RAIDNM){for(const E of Object.values(B.E)){E.hp=E.max=Math.round(E.max*1.5);E.atk=Math.round(E.atk*1.3*10)/10;E.mind=E.mmax=Math.round(E.mmax*1.3);}B.nm=1;render();}return r;};
const _victoryV18=victory;victory=function(){const id=B&&B.loc&&B.loc.raid;if(id){const R=RAIDS[id];G.raid=G.raid||{};const rec=G.raid[id]=G.raid[id]||{};const first=!rec.clear,fresh=rec.wk!==week();
  if(fresh||first){B.loot.money+=(R.rw.money||0)*(B.nm?2:1)*(first?1:.5);if(R.rw.mat)B.loot.mats[R.rw.mat]=(B.loot.mats[R.rw.mat]||0)+1;}
  rec.clear=(rec.clear||0)+1;rec.wk=week();if(B.nm)rec.nm=1;
  if(id==='parasite'&&G.stolen){G.money+=G.stolen.money||0;if(G.stolen.f)G.formulas[G.stolen.f]=1;setTimeout(()=>toast('You took back what he stole.'),900);G.stolen=null;}
  if(!fresh&&!first)setTimeout(()=>toast('Already cleared this week: no reward until next week.'),900);save();}
 return _victoryV18();};
function pRaid(){const list=Object.entries(RAIDS).filter(([k,R])=>G.flags[R.lead]);G.raid=G.raid||{};
 return `<h2>Raids</h2><p class="small">Quest chains that end in a boss. Once beaten, a boss stays here: fight it again any time, with a reward once a week. Nightmare is harder and pays double. Mercenaries can't come.</p>
 ${list.length?list.map(([k,R])=>{const rec=G.raid[k]||{},M=MOBS[R.boss];return `<div class="box" style="margin-top:12px"><b style="color:#c9a24a">${R.n}</b> <span class="small">· ${REGIONS[R.where].n} · Sequence ${M.seq}${rec.clear?` · cleared ${rec.clear}×`:''}${rec.wk===week()?' · reward taken this week':''}</span><p class="small" style="margin-top:4px">${R.d}</p>
  <button class="gold" onclick="raidFight('${k}')">Fight</button> ${rec.clear&&!R.survive?`<button onclick="raidFight('${k}',1)">Nightmare</button>`:''}</div>`;}).join(''):'<p class="small" style="margin-top:12px">No raids yet. Some people in Tingen and Backlund have leads, if they trust you.</p>'}`;}
// ---- the parasite: Elias Varre takes Professor Aldous's place ----
CONTACTS.varre={n:'Mr. Elias Varre',role:'Retired gentleman, Tingen',meet:'A kind, well-read old gentleman who seems to know a little about everything, and everyone.',req:()=>G.wins>=2,hint:'A retired gentleman helps young people with "unusual" problems. (Win 2 fights.)',offers:[]};
PEOPLE.varre={at:'train',look:{coat:'#2a2a34',trim:'#c8c0b0',hat:'bowler',hair:'#8a8a8a',skin:'#f0d0b0',long:1},likes:['ash','illusion','star'],
 bio:['A retired gentleman with a soft voice and a warm study full of books.','He always seems to know what you need before you ask. It is very convenient.','Under Spirit Vision his shadow sits a little wrong, as if two people were standing in it.'],
 svc:[{t:1,kind:'study'},{t:2,kind:'formula',f:'door9',price:20}]};
{const T=REGIONS.tingen.contacts,i=T.indexOf('aldous');if(i>=0)T.splice(i,1,'varre');else if(!T.includes('varre'))T.push('varre');}
if(typeof MENTORS!=='undefined'&&MENTORS.tingen)MENTORS.tingen=MENTORS.tingen.map(t=>t.id==='study'?{...t,n:'Study with Mr. Varre',req:()=>trustOf('varre')>=1,reqd:'Mr. Varre, trust 1'}:t);
Object.assign(QUESTS,{
 vr1:{by:'varre',t:0,n:'A favour among gentlemen',d:'Mr. Varre\'s neighbour keeps being followed home along Iron Cross Street. He would be so grateful.',need:{kind:'win',loc:'east',n:3},rw:{money:10,tp:4}},
 vr2:{by:'varre',t:1,after:'vr1',n:'Riots in the East Borough',d:'"Backlund\'s papers say crowds keep tearing into each other for no reason. I wonder who is whispering to them."',need:{kind:'win',loc:'east2',n:3},rw:{money:15,tp:3}},
 vr3:{by:'varre',t:1,after:'vr2',n:'A shy young man',d:'Everyone who started a riot spoke to the same quiet young man first. Cultists hide him. Thin them out.',need:{kind:'kill',mob:'cultist',n:3},rw:{money:20,tp:3,flags:['raid_tris']},note:'Opens the Instigator raid.'},
 vr4:{by:'varre',t:2,n:'Missing near the docks',d:'"People vanish near the Backlund sewers. Something with very sharp teeth, I hear."',need:{kind:'win',loc:'sewer',n:3},rw:{money:25,tp:3}},
 vr5:{by:'varre',t:2,after:'vr4',n:'The scent trail',d:'Bring hound fangs so a tracker can follow the scent back to its master, Jason Beria.',need:{kind:'mat',mat:'fang',n:3},rw:{money:30,tp:3,flags:['raid_dog']},note:'Opens the Devil Dog raid.'},
 hs9:{by:'hester',t:3,n:'A second shadow',d:'Madame Hester turned a card and went pale. "The kind old man you visit. Look at his shadow, in the cemetery\'s light."',need:{kind:'win',loc:'cemetery',n:2},rw:{tp:2,flags:['suspect']},note:'You will know what he is before he moves.'}});
if(G&&G.met&&G.met.aldous&&!G.met.varre){G.met.varre=1;G.tp.varre=G.tp.aldous||0;}
// the betrayal: when a party member reaches Sequence 7 and he trusts you
function checkBetrayal(){if(!G||G.flags.betrayed||!G.met.varre||trustOf('varre')<2)return;if(!G.party.some(m=>m.path&&m.seq<=7))return;G.flags.betrayed=1;G.flags.raid_varre=1;
 const cands=Object.keys(G.formulas).filter(f=>{const s=+f.slice(-1);return G.party.some(m=>m.path&&f.startsWith(m.path)&&s<m.seq);});
 if(G.flags.suspect){toast('Mr. Varre smiles at you across his study, and you see the second shadow move. You were ready. He leaves with nothing.');G.stolen=null;}
 else{const f=cands.length?rand(cands):null;const money=Math.round(G.money*.4*12)/12;G.money-=money;if(f)delete G.formulas[f];G.stolen={money,f};
  toast(`Mr. Varre is gone. So is ${cash(money)}${f?` and your ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} formula`:''}. His study is empty, as if nobody ever lived there.`);}
 const T=REGIONS.tingen.contacts,i=T.indexOf('varre');if(i>=0)T.splice(i,1);save();}
const _pageV18=page;page=function(t){if(G&&G.met&&G.met.aldous&&!G.met.varre){G.met.varre=1;G.tp.varre=G.tp.aldous||0;}const r=_pageV18(t);try{checkBetrayal();}catch(e){}return r;};
// ---- the Sonia Sea and Bayam open (Sequence 8+, by ship from Pritz) ----
for(const k of ['bayam','sea'])if(REGIONS[k]){REGIONS[k].hidden=0;REGIONS[k].later=null;}
REGIONS.sea.n='The Sonia Sea';
REGIONS.bayam.weather={rain:20,storm:14,fog:8,crimson:4};REGIONS.sea.weather={rain:16,storm:22,fog:10};
// ---- contacts grouped by region ----
const conRegion=k=>Object.keys(REGIONS).find(r=>REGIONS[r].contacts.includes(k))||'tingen';
let CONREG='all';
const _pPeopleV18=pPeople;pPeople=function(){let h=_pPeopleV18();if(FACV)return h;
 const regs=[...new Set(Object.keys(CONTACTS).filter(k=>G.met[k]).map(conRegion))];if(regs.length<2)return h;
 const chips=`<div style="margin-top:8px">${['all',...regs].map(r=>`<button ${CONREG===r?'class="gold"':''} onclick="CONREG='${r}';page()">${r==='all'?'All':REGIONS[r].n}</button>`).join(' ')}</div>`;
 h=h.replace('<div class="grid3" style="margin-top:12px">',chips+'<div class="grid3" style="margin-top:12px">');
 const order=Object.keys(REGIONS);
 h=h.replace(/<div class="box click" onclick="CON='([a-z0-9_]+)';page\('contact'\)" style="display:flex;gap:10px">/g,(m0,k)=>{const r=conRegion(k),hide=CONREG!=='all'&&r!==CONREG;
  return `<div class="box click" onclick="CON='${k}';page('contact')" style="display:${hide?'none':'flex'};gap:10px;order:${order.indexOf(r)}" title="${REGIONS[r].n}">`;});
 return h.replace(/<div class="small">([^<]*)<\/div><div style="margin-top:4px">/g,(m0,role)=>m0);};

// ======================= v19: coin icons in prices, contact counters, auto-filter =======================
// ---- money text: "6" then the coin icon (cashTxt keeps the plain version for canvas text) ----
const cashTxt=cashT;
cashT=function(soli){const p=Math.round(soli*12);const L=Math.floor(p/240),s=Math.floor(p%240/12),d=p%12;
 const f=(n,k)=>`<span style="white-space:nowrap">${n}<span style="vertical-align:-3px;margin-left:1px">${IC(k,16)}</span></span>`;
 return [L?f(L,'pound'):'',s?f(s,'soli'):'',d||(!L&&!s)?f(d,'pence'):''].filter(Boolean).join(' ');};
const _numV19=num;num=function(k,txt,...a){if(typeof txt==='string'&&txt.includes('<'))txt=txt.replace(/<[^>]*>/g,'');return _numV19(k,txt,...a);};
// ---- contacts: (met/total) per region, gold when complete; auto-filter to a newly met contact's region ----
const conTotal=r=>(REGIONS[r].contacts||[]).filter(k=>CONTACTS[k]);
const conCount=r=>{const t=conTotal(r);const m=t.filter(k=>G.met[k]).length;const done=t.length&&m===t.length;
 return `<span style="color:${done?'var(--gold)':'#8d8697'};font-size:12px;margin-left:4px">(${m}/${t.length})</span>`;};
let SEENMET=null;
const _pPeopleV19=pPeople;pPeople=function(){
 if(!FACV){const met=Object.keys(CONTACTS).filter(k=>G.met[k]);
  if(SEENMET){const fresh=met.filter(k=>!SEENMET.includes(k));if(fresh.length)CONREG=conRegion(fresh[fresh.length-1]);}
  SEENMET=met;}
 let h=_pPeopleV19();if(FACV)return h;
 const regs=[...new Set(Object.keys(CONTACTS).filter(k=>G.met[k]).map(conRegion))];
 if(regs.length<2){// v18 shows no chips with one region: still show its counter
  const r=regs[0];if(r)h=h.replace('<div class="grid3" style="margin-top:12px">',`<div style="margin-top:8px" class="small">${REGIONS[r].n}${conCount(r)}</div><div class="grid3" style="margin-top:12px">`);return h;}
 return h.replace(/<button ([^>]*)onclick="CONREG='([a-z0-9_]+)';page\(\)">([^<]*)<\/button>/g,(m0,a,r,n)=>r==='all'?m0:`<button ${a}onclick="CONREG='${r}';page()">${n}${conCount(r)}</button>`);};

// ======================= v20: map panel and routes, the seas, balance, sprites, text cleanup, contacts =======================
// ---------- new sprite models: dragon, treant/tree, flower ----------
Object.assign(MODELS,{
 dragon:(u,f)=>{const col=u.col,dk=shade(col,-.22),lt=shade(col,.25),v=u.v||'',nw=v.includes('nowing');
  const c=[Cp([18,24],[34,24],7,6,col),Cp([34,24],[44,19+(f?1:0)],4,1.2,col,{z:-1}),Cp([44,19+(f?1:0)],[49,15],1.2,.6,dk,{z:-1}),
   Cp([18,22],[10,12],3.6,2.6,col,{z:1}),Cp([9,11],[3,12],3.2,2.2,col,{z:2}),Cp([10,8],[13,3],1,.5,'#d8ccb0',{z:3}),Cp([7,8],[8,3],1,.5,'#d8ccb0',{z:3}),
   Cp([20,28],[18+f,36],2.2,1.6,dk,{z:-1}),Cp([24,28],[24-f,36],2.4,1.8,col,{z:2}),Cp([31,28],[31+f,36],2.2,1.6,dk,{z:-1}),Cp([35,27],[35-f,36],2.4,1.8,col,{z:2}),
   Cp([20,28],[33,28],3,2.5,lt,{z:1})];
  if(!nw){const wy=f?3:1;c.push(Cp([24,18],[30,wy],1.4,.8,dk,{z:-2}),Cp([30,wy],[44,8],1.2,.6,dk,{z:-2}),Cp([27,13],[37,9],4.5,2,shade(col,-.38),{z:-3}),Cp([26,17],[36,14],4.5,2,shade(col,-.38),{z:-3}));}
  return {w:51,h:38,lift:0,c,dots:[[5,10,u.eyec],[6,10,u.eyec],[1,13,'#e8e2d4'],[3,14,'#e8e2d4']]};},
 treant:(u,f)=>{const col=u.col,v=u.v||'',bark=v.includes('pale')?'#8a8a90':'#4a3424',root=v.includes('rooted'),sw=root?0:f;
  const c=[Cp([18,22],[18,44],6,7,bark),Cp([18,10],[18,10],9,9,col,{z:-2}),Cp([10,14],[10,14],6,6,shade(col,-.1),{z:-1}),Cp([26,14],[26,14],6,6,shade(col,-.15),{z:-3}),Cp([18,3],[18,3],5,5,shade(col,.15),{z:-1})];
  if(root)c.push(Cp([12,47],[6,51],2.4,1,bark,{z:1}),Cp([24,47],[30,51],2.4,1,bark,{z:1}),Cp([18,47],[18,51],3,2,shade(bark,-.2),{z:-1}));
  else c.push(Cp([14,44],[8+sw,51],2.4,1.4,bark,{z:1}),Cp([22,44],[28-sw,51],2.4,1.4,bark,{z:1}),Cp([13,24],[5,33+sw],2.2,1.2,bark,{z:2}),Cp([5,33+sw],[2,38+sw],1,.6,bark,{z:2}),Cp([23,24],[31,31-sw],2.2,1.2,shade(bark,-.15),{z:-1}));
  if(v.includes('priest'))c.push(Cp([18,30],[18,44],3,5,'#d8d0c0',{z:1}),Cp([16,34],[20,34],.8,.8,'#c9a24a',{z:2}));
  const dots=[[15,26,u.eyec],[21,26,u.eyec],[16,30,OUT],[17,30,OUT],[18,30,OUT],[19,30,OUT]];
  if(v.includes('chime'))for(const [x,y] of [[9,18],[13,20],[23,20],[27,18],[18,17]])dots.push([x,y,'#e8f0ff'],[x,y+1,'#a8b8d0']);
  if(v.includes('fruit'))for(const [x,y] of [[10,10],[22,6],[26,15],[14,15]])dots.push([x,y,'#ffd040'],[x+1,y,'#c89020']);
  return {w:36,h:52,lift:0,c,dots};},
 flower:(u,f)=>{const col=u.col,st='#2e4a26',c=[Cp([15,38],[15+(f?1:0),20],1.6,1.2,st),Cp([15,31],[7,26],2,.5,st,{z:1}),Cp([15,33],[23,28],2,.5,st,{z:-1}),Cp([15,15],[15,15],4,4,shade(col,-.35),{z:2})];
  for(let i=0;i<6;i++){const a=i*Math.PI/3+(f?.15:0);c.push(Cp([15,15],[15+Math.cos(a)*9,15+Math.sin(a)*9],3.2,2,i%2?col:shade(col,-.12),{z:1}));}
  return {w:30,h:40,lift:0,c,dots:[[14,14,u.eyec],[16,14,u.eyec],[15,17,OUT]]};}});
const RELOOK={minddragon:['dragon'],mdragon:['dragon'],salamander:['dragon','nowing'],treant:['treant','pale'],treantpriest:['treant','priest'],chimetree:['treant','rooted chime pale'],elderstree:['treant','rooted fruit'],
 shadowfl:['flower'],madgrass:['flower'],weepinfant:['flower'],corpseflower:['flower'],misfortcat:['hound']};
for(const [id,[m,v]] of Object.entries(RELOOK))if(MOBS[id]&&MOBS[id].look){MOBS[id].look.model=m==='hound'?undefined:m;if(m==='hound')MOBS[id].look.hound=1;if(v)MOBS[id].look.v=v;}
// ---------- Faceless: no longer a copy of Thousand Faces ----------
if(SKILLS.facelessstep)Object.assign(SKILLS.facelessstep,{tag:'Buff · Unseen',d:'You become nobody in particular. Unseen 2: foes can\'t pick you out, and you see their next move',st:{k:'unseen',v:2},also:{k:'sense',v:1}});
// ---------- balance ----------
if(ITEMS.knell)Object.assign(ITEMS.knell,{dmg:4,acc:80});
// thorns only bite things that touch you: guns don't
function thRanged(atk){const p=B&&B.P&&B.P[atk];if(!p||!p.m)return false;const w=ITEMS[p.m.weapon];return !!(w&&w.kind==='gun'&&CURSK&&/^(atk|sp_)/.test(CURSK));}
// Spirit cost: a share of max Spirit. Older (lower-Sequence) abilities get cheaper as you advance. 5% to 30%.
function skTier(m,id){const sk=m&&m.path&&PATHS[m.path]&&PATHS[m.path].sk;if(!sk)return null;const i=sk.findIndex(t=>t.includes(id));return i<0?null:9-i;}
function spPct(m,id,base){const t=skTier(m,id),gap=t==null?0:Math.max(0,t-m.seq);return Math.max(5,Math.min(30,base*2.5*Math.pow(.7,gap)));}
const _actorSkillsV20=actorSkills;actorSkills=function(){const r=_actorSkillsV20(),p=B.P[B.actor];if(!p)return r;
 return r.map(a=>{if(!a.sp||a.id==='atk'||/^use_/.test(a.id)||!SKILLS[a.id])return a;const pct=spPct(p.m,a.id,SKILLS[a.id].sp);return {...a,sp:Math.max(1,Math.round((p.msp||p.sp)*pct/100)),spPct:Math.round(pct)};});};
// prices climb with the Sequence: formulas and the ingredients of higher potions
const FMUL={9:1,8:2,7:4,6:8,5:16},MMUL={9:1,8:1.6,7:2.8,6:5,5:9};
const MATSEQ={};for(const [f,r] of Object.entries(RECIPE)){const s=+f.slice(-1);for(const k of [...Object.keys(r.main),r.extra])MATSEQ[k]=Math.min(MATSEQ[k]||9,s);}
for(const k in MATS){const m=/^c_[a-z]+(\d)$/.exec(k);if(m)MATSEQ[k]=+m[1];}
const _formulaRowV20=formulaRow;formulaRow=function(f,p){return _formulaRowV20(f,Math.round(p*(FMUL[+f.slice(-1)]||1)));};
const _buyTileV20=buyTile;buyTile=function(id,p,...a){if(MATS[id]&&MATSEQ[id]&&p)p=Math.round(p*(MMUL[MATSEQ[id]]||1));return _buyTileV20(id,p,...a);};
// rogue Beyonders are rare in the East Borough
{const l=LOC('backlund','east2');if(l)l.pool=['cultist','acolyte','shadowh','cultist','acolyte','shadowh','rogue'];}
// ---------- groups: harder to join, formulas only one step ahead ----------
Object.assign(FACS.night,{req:()=>(G.wr.tingen||0)>=6,rumor:'The Blackthorn Security Company hires people who have seen strange things. (Win 6 fights in Tingen.)'});
Object.assign(FACS.storm,{req:()=>(G.wr.pritz||0)>=5,rumor:'The Storm church at Pritz Harbor takes on volunteers who prove themselves. (Win 5 fights in Pritz Harbor.)'});
Object.assign(FACS.psy,{req:()=>(G.kills.larva||0)>=5&&G.wins>=20,rumor:'Khoy University\'s psychology seminar wants specimens and a steady nerve. (Defeat 5 Bewitching Larvae, win 20 fights.)'});
Object.assign(FACS.dem,{req:()=>trustOf('rouge')>=3,rumor:'Madame Rouge\'s club has a back room for her real guests. (Madame Rouge, trust 3.)'});
Object.assign(FACS.aurora,{req:()=>(G.kills.cultist||0)>=12,rumor:'The cultists you keep killing have noticed you. (Defeat 12 Cultists.)'});
FHEAR.psy=()=>G.wins>=12;FHOW.psy='Students whisper about a seminar at Khoy University that meets after midnight.';
facGift=function(f){const F=FACS[f.id];const p=F.path||(me()&&me().path);if(!p)return null;
 const m=G.party.find(x=>x.path===p&&!x.merc),s=(m?m.seq:10)-1;if(!F.path&&G.fac.mi<2)return null;
 if(s<6||!facF(p,s)||G.formulas[p+s])return null;G.formulas[p+s]=1;knowPath(p);return `the ${PATHS[p].seq[seqIdx(s)]} formula`;};
// ---------- the seas: Sonia Sea, Rorsted Archipelago, Bayam ----------
{const i=REGIONS.bayam.locs.findIndex(l=>l.id==='sonia');if(i>=0)REGIONS.sea.locs.unshift(REGIONS.bayam.locs.splice(i,1)[0]);}
Object.assign(REGIONS.sea,{n:'The Sonia Sea',d:'Cold water north-east of Loen. Sonia Island, pirate lanes, and whales the size of churches. Sequence 8 and 7 dangers.',x:120,y:46});
REGIONS.sea.locs.push({id:'beluga',n:'Sea of Beluga Whales',d:'Past the Gargas islands. The water sings at night.',pool:['elderlavos','abyssfish','siren','dolphin'],cnt:[2,3],scene:'reef',dz:7});
Object.assign(REGIONS.bayam,{d:'The City of Generosity, on the Rorsted islands south of Loen. Pirates, jungle and the Admiral\'s fortress. Sequence 7 dangers.',x:137,y:100});
REGIONS.bayam.locs.push({id:'oravi',n:'Oravi Island',d:'Reefs and sea caves. Divers go down and come up wrong.',pool:['murloc','conch','serpentb','squid','mutant'],cnt:[2,3],scene:'reef',dz:8,wmob:{storm:'diver'}},{id:'dilynius',n:'Dilynius Shoals',d:'Black water south of the islands. Sharks are the friendly ones.',pool:['shark','elderlavos','mutant','abyssfish'],cnt:[2,3],scene:'reef',dz:7});
MENTORS.bayam=MENTORS.bayam||MENTORS.sea||MENTORS.pritz;
REGIONS.hornacis.notown=1;
for(const k in ROUTES)if(/sea|bayam|rorsted/.test(k))delete ROUTES[k];
Object.assign(ROUTES,{'pritz-bayam':{cost:40,n:'Liner from Pritz Harbor'},'bayam-sea':{cost:35,n:'North-east along the pirate lanes'}});
// indirect routes: go through the places in between, paying each leg
const DIRECT={};for(const [k,v] of Object.entries(ROUTES))if(!v.via)DIRECT[k]=v;
function rebuildRoutes(){for(const k in ROUTES)if(ROUTES[k].via)delete ROUTES[k];const ks=Object.keys(REGIONS).filter(k=>!hiddenR(k)),D=(a,b)=>DIRECT[a+'-'+b]||DIRECT[b+'-'+a];
 for(const a of ks){const dist={[a]:0},prev={},todo=new Set(ks);while(todo.size){let u=null;for(const k of todo)if(dist[k]!=null&&(u==null||dist[k]<dist[u]))u=k;if(u==null)break;todo.delete(u);
   for(const b of ks){const r=D(u,b);if(!r||!todo.has(b))continue;const nd=dist[u]+r.cost;if(dist[b]==null||nd<dist[b]){dist[b]=nd;prev[b]=u;}}}
  for(const b of ks){if(b===a||D(a,b)||dist[b]==null)continue;const path=[b];while(prev[path[0]]&&prev[path[0]]!==a)path.unshift(prev[path[0]]);path.pop();
   if(!ROUTES[b+'-'+a])ROUTES[a+'-'+b]={cost:dist[b],n:'Via '+path.map(k=>REGIONS[k].n).join(', '),via:path};}}}
rebuildRoutes();
let TRAVELLED=0;
const _travelV20=travel;travel=function(k){const r=route(G.region,k);if(r&&r.via&&r.via.includes('pritz'))G.flags.seaOpen=1;const from=G.region;TRAVELLED=1;try{_travelV20(k);}finally{TRAVELLED=0;}if(G.region!==from)MAPSEL=G.region;};
const _pageV20=page;page=function(t){if(TRAVELLED&&t==='explore')t='map';const r=_pageV20(t);try{cleanTxt();}catch(e){}return r;};
// Hornacis has no town: just the mountains
const _pExploreV20=pExplore;pExplore=function(){let h=_pExploreV20();if(REGIONS[G.region]&&REGIONS[G.region].notown)h=h.replace(/<div class="box click" style="margin-top:12px;padding:0;overflow:hidden;position:relative" onclick="page\('town'\)">[\s\S]*?<button class="gold" style="margin-left:auto">Enter<\/button><\/div><\/div>/,'');return h;};
// ---------- the map: click a place, see what you know about it ----------
let MAPSEL=null;
const _drawMapV20=drawMap;drawMap=function(id){_drawMapV20(id);const c=$(id);if(!c)return;const cp=c.width/MW,x=c.getContext('2d'),P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 const isle=(X,Y,r,seed)=>{for(let dy=-r;dy<=r;dy++)for(let dx=-r-2;dx<=r+2;dx++){const n=((X+dx)*7+(Y+dy)*13+seed)%5;if(dx*dx/((r+2)*(r+2))+dy*dy/(r*r)<=1-(n===0?.25:0))P(X+dx,Y+dy,Math.abs(dy)===r||Math.abs(dx)>=r+1?'#8aa860':'#2c4226');}};
 if(!hiddenR('sea')){isle(122,44,4,1);isle(130,40,2,3);}
 c.style.width='100%';c.style.height='auto';if(!hiddenR('bayam')){isle(137,100,3,7);isle(142,104,1,2);}
 const lane=(pts,col)=>{let k=0;for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let j=0;j<n;j++)if((k++)%3<2)P(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n),col);}};
 const R=k=>[REGIONS[k].x,REGIONS[k].y];
 if(!hiddenR('bayam'))lane([R('pritz'),[96,104],[124,104],R('bayam')],'#7ab0d8');
 if(!hiddenR('sea')&&!hiddenR('bayam'))lane([R('bayam'),[142,84],[132,60],R('sea')],'#7ab0d8');};
function regStats(k){const r=REGIONS[k],ls=r.locs||[];const open=ls.filter(l=>locState(l)==='open');
 const mobs=[...new Set(ls.flatMap(l=>[...(l.pool||[]),...Object.values(l.wmob||{})]))].filter(m=>MOBS[m]&&!MOBS[m].path);
 const bossL=ls.filter(l=>l.boss&&l.boss.length),raids=Object.values(typeof RAIDS!=='undefined'?RAIDS:{}).filter(R=>R.where===k&&G.flags[R.lead]);
 const con=(r.contacts||[]).filter(c=>CONTACTS[c]);
 return {areas:[open.length,ls.length],mobs:[mobs.filter(m=>G.seen[m]).length,mobs.length],boss:[bossL.filter(l=>G.locw[l.id]).length,bossL.length],con:[con.filter(c=>G.met[c]).length,con.length],wins:G.wr[k]||0};}
const frac=([a,b])=>`<span style="color:${b&&a>=b?'var(--gold)':'#8d8697'}">${a}/${b}</span>`;
pMap=function(){AFTER.push(()=>drawMap('wmap'));const nodes=Object.entries(REGIONS).filter(([k])=>!hiddenR(k));if(!MAPSEL||!REGIONS[MAPSEL]||hiddenR(MAPSEL))MAPSEL=G.region;
 const pos=(X,y)=>`left:${X/MW*100}%;top:${y/MH*100}%`,k=MAPSEL,r=REGIONS[k],rt=route(G.region,k),S=regStats(k);
 const wx=Object.entries(r.weather||{}).map(([w])=>WEATHER[w]?WEATHER[w].n:w).join(', ');
 const port=k==='pritz'?`<p class="small" style="margin-top:8px;color:#7ab0d8">Ships to the Sonia Sea and the Rorsted Archipelago leave from the docks here. Captains only take Sequence 8 and up.</p>`:'';
 const go=G.region===k?'<p class="small" style="margin-top:8px">You are here.</p>':rt?`<button class="gold" style="margin-top:10px;width:100%" onclick="travel('${k}')" ${!passFree(k)&&!can(rt.cost)?'disabled':''}>${rt.n} · ${passFree(k)?'Free (Loen Rail Pass)':cash(rt.cost)}</button>`:'<p class="small" style="margin-top:8px">No way there from here.</p>';
 const row=(l,v)=>`<div class="item" style="padding:5px 0"><span class="small">${l}</span><span>${v}</span></div>`;
 return `<h2>Map</h2><div style="display:flex;gap:14px;align-items:flex-start;margin-top:12px">
 <div style="position:relative;display:inline-block;border:1px solid var(--line);line-height:0;flex:1 1 0;min-width:0;max-width:750px"><canvas id="wmap" width="${MW*5}" height="${MH*5}"></canvas>
 ${MAPTOWNS.map(([n,X,y])=>`<div style="position:absolute;${pos(X,y)};transform:translate(6px,-50%);font-size:11px;line-height:1;color:#c8d0b8;opacity:.75;pointer-events:none;white-space:nowrap;text-shadow:0 1px 2px #000">${n}</div>`).join('')}
 ${nodes.map(([q,R])=>`<div class="node ${G.region===q?'here':''}" style="${pos(R.x,R.y)};line-height:1.3" onclick="MAPSEL='${q}';page()"><div class="dot" ${MAPSEL===q?'style="border-color:var(--gold);background:#c9a24a55"':''}></div><div class="lab" ${MAPSEL===q?'style="color:var(--gold)"':''}>${R.n}${G.region===q?' · here':''}</div></div>`).join('')}</div>
 <div class="box" style="flex:0 0 290px"><b style="font-size:17px;color:#c9a24a">${r.n}</b><p class="small" style="margin-top:4px">${r.d}</p>${port}
  <div style="margin-top:8px">${row('Contacts',frac(S.con))}${row('Monsters seen',frac(S.mobs))}${row('Bosses beaten',frac(S.boss))}${row('Areas found',frac(S.areas))}${row('Fights won',S.wins)}${wx?row('Weather',`<span class="small">${wx}</span>`):''}</div>${go}</div></div>`;};
// ---------- text cleanup ----------
const CUT=[/Hover to compare with what \S+ has on\. Click to equip\./,/ · next: [^<]*/,/More as they trust you\./,/\d+ more as trust grows\./,/People you know\. Trust grows from their quests, visits and gifts, and opens what they offer\./,
 /They would take you\./,/Open to you, if you leave your current group\./,/· more opens as you rank up/,/Up to 3 fight at once; up to \d+ can travel with you\. Beyonder allies come from deals at gatherings and stay for good\. Mercenaries work on contracts counted in fights\./,
 /Each potion needs its novel main ingredients \(or a matching Beyonder Characteristic\), Purified Water, and one monster drop\. You also need the formula\./,/Digest fully for a guaranteed advance\. Failing wastes the ingredients and half your digestion\./];
function cleanTxt(){const root=$('page');if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const hit=[];let n;while(n=w.nextNode())if(CUT.some(re=>re.test(n.nodeValue)))hit.push(n);
 for(const t of hit){let v=t.nodeValue;for(const re of CUT)v=v.replace(re,'');t.nodeValue=v;const el=t.parentElement;if(el&&!el.textContent.trim()&&!el.querySelector('button,img,canvas,input'))el.remove();}}
// churches and societies on the contacts page: a button with their name
const _pPeopleV20=pPeople;pPeople=function(){let h=_pPeopleV20();if(FACV)return h;
 h=h.replace(/<h3>Churches and secret societies<\/h3><div class="grid3">/,'<h3>Churches and secret societies</h3><div style="display:flex;flex-wrap:wrap;gap:6px">');
 return h.replace(/<div class="box click" onclick="FACV='(\w+)';page\(\)"[^>]*>[\s\S]*?<\/p><\/div>/g,(m0,k)=>{const F=FACS[k],mine=G.fac&&G.fac.id===k;return `<button onclick="FACV='${k}';page()" style="color:${F.col};${mine?`border-color:${F.col}`:''}">${F.n}${mine?` <span class="small">· ${F.ranks[G.fac.rank]}</span>`:''}</button>`;});};
// ---------- the parasite strikes at Sequence 6; a fellow victim wants revenge ----------
checkBetrayal=function(){if(!G||G.flags.betrayed||!G.met.varre||trustOf('varre')<2)return;if(!G.party.some(m=>m.path&&m.seq<=6))return;G.flags.betrayed=1;G.flags.raid_varre=1;
 const cands=Object.keys(G.formulas).filter(f=>{const s=+f.slice(-1);return G.party.some(m=>m.path&&f.startsWith(m.path)&&s<m.seq);});
 if(G.flags.suspect){toast('Mr. Varre smiles at you across his study, and you see the second shadow move. You were ready. He leaves with nothing.');G.stolen=null;}
 else{const f=cands.length?rand(cands):null;const money=Math.round(G.money*.4*12)/12;G.money-=money;if(f)delete G.formulas[f];G.stolen={money,f};
  toast(`Mr. Varre is gone. So is ${cash(money)}${f?` and your ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} formula`:''}. His study is empty, as if nobody ever lived there.`);}
 const T=REGIONS.tingen.contacts,i=T.indexOf('varre');if(i>=0)T.splice(i,1);save();};
if(G&&G.flags&&G.flags.betrayed){const T=REGIONS.tingen.contacts,i=T.indexOf('varre');if(i>=0)T.splice(i,1);}
// ---------- new contacts ----------
const NEWC={
 crane:{r:'backlund',c:{n:'Mrs. Lydia Crane',role:'Widow, Backlund',meet:'"A kind old gentleman with a warm study? He took my husband\'s fortune and half his mind. You too, then."',req:()=>!!G.flags.betrayed,hint:''},
  p:{at:'bar',look:{coat:'#1a1a22',trim:'#6a6a7a',hat:'none',hair:'#3a2a20',skin:'#e8ccb0',long:1,fem:1},likes:['lily','rose','sapphire'],
   bio:['A widow in black who keeps a scrapbook of newspaper cuttings about one man.','Elias Varre has had nine names in forty years. She found six of them.','She doesn\'t want him caught. She wants him gone.'],svc:[]},
  q:{cr1:{t:0,n:'Nine names',d:'Mrs. Crane has a list of the names Varre used. Someone in the East Borough sold him papers. Lean on them.',need:{kind:'win',loc:'east2',n:4},rw:{money:20,tp:4}},
   cr2:{t:1,after:'cr1',n:'His old hands',d:'Varre always leaves rogue Beyonders behind him, people he used up. Find the ones at the Backlund docks.',need:{kind:'kill',mob:'rogue8',n:3},rw:{money:35,tp:4}},
   cr3:{t:2,after:'cr2',n:'Where he sleeps',d:'The trail ends in the old catacombs under Backlund. He keeps a nest there.',need:{kind:'win',loc:'b6',n:3},rw:{money:60,tp:3,flags:['raid_revenge']},note:'Opens the revenge raid. You will need Sequence 5 to survive it.'}}},
 hoyt:{r:'tingen',c:{n:'Mr. Wendell Hoyt',role:'Apothecary, Tingen',meet:'A thin apothecary with stained fingers who notices exactly which jars you look at.',req:()=>true,hint:''},
  p:{at:'apoth',look:{coat:'#3a4a3a',trim:'#c8c0b0',hat:'none',hair:'#6a5a4a',skin:'#e8ccb0',long:1},likes:['mbflower','star','illusion'],
   bio:['He runs the apothecary and says very little.','Once he trusts you he shows you the drawer under the counter: he is a Beyonder, and he knows where ingredients come from.','Track a formula in the Potions menu, then ask him about it.'],svc:[]},
  q:{hy1:{t:0,n:'Fresh specimens',d:'He wants Bewitching Larvae from the outskirts, for tinctures.',need:{kind:'kill',mob:'larva',n:3},rw:{money:8,tp:4}},
   hy2:{t:1,after:'hy1',n:'A bad batch',d:'Someone in the Misty Woods is selling poisoned "Beyonder" herbs under his name.',need:{kind:'win',loc:'woods',n:3},rw:{money:16,tp:4}}}},
 hollis:{r:'pritz',c:{n:'Miss Ada Hollis',role:'Shipping clerk, Pritz Harbor',meet:'She books passage on every ship leaving Pritz, and knows which captains come back.',req:()=>true,hint:''},
  p:{at:'bar',look:{coat:'#2a3a4a',trim:'#d8ccb0',hat:'none',hair:'#8a5a2a',skin:'#f0d0b0',long:1,fem:1},likes:['watch','pendant','lavos'],
   bio:['Liners to Bayam sail from Pritz. The Sonia Sea is further on, past Bayam. Use the map.','No captain takes passengers below Sequence 8. Ordinary people don\'t come back.','She keeps a list of ships that never returned. It is long.'],svc:[]},
  q:{ah1:{t:0,n:'Rats on the docks',d:'Smugglers keep breaking into the shipping office.',need:{kind:'win',loc:'pdocks',n:3},rw:{money:15,tp:4}},
   ah2:{t:1,after:'ah1',n:'Ink in the water',d:'Lavos Squid foul the moorings. Clear them so the liners can dock.',need:{kind:'kill',mob:'squid',n:4},rw:{money:25,tp:4}}}},
 brine:{r:'pritz',c:{n:'Old Tobias Brine',role:'Pearl diver, Pritz Harbor',meet:'A diver with ruined ears and a pearl he swears talks to him.',req:()=>(G.wr.pritz||0)>=3,hint:''},
  p:{at:'bar',look:{coat:'#3a3a2a',trim:'#8a8a70',hat:'wide',hair:'#c8c8c8',skin:'#a87850',long:1},likes:['conch','lavos','manhal'],
   bio:['Forty years under the Tide Flats.','He saw a Murloc wearing a diving helmet once. He hasn\'t been down since.','The pearl talks louder near Bansy.'],svc:[]},
  q:{tb1:{t:0,n:'Down where it\'s dark',d:'Murlocs nest under his old diving spot.',need:{kind:'kill',mob:'murloc',n:4},rw:{money:18,tp:4}},
   tb2:{t:1,after:'tb1',n:'The flats at low tide',d:'Clear the Tide Flats so he can dive one last time.',need:{kind:'win',loc:'pflats',n:3},rw:{money:28,tp:4}}}},
 amaya:{r:'bayam',c:{n:'Amaya',role:'Herbalist, Bayam',meet:'She sells jungle herbs from a stall and knows which ones are Beyonder ingredients.',req:()=>(G.wr.bayam||0)>=2,hint:''},
  p:{at:'bar',look:{coat:'#4a5a2a',trim:'#e0c060',hat:'none',hair:'#1a1a1a',skin:'#8a5a3a',long:1,fem:1},likes:['salamander','eldersfruit','sunflower'],
   bio:['Born in Bayam, trained by a Loen doctor, trusts neither.','She pays well for what the jungle grows on its dead.','She has seen the Sphinx in the rain. She doesn\'t talk about it.'],svc:[]},
  q:{am1:{t:0,n:'Panther pelts',d:'Black Panthers keep killing her gatherers.',need:{kind:'kill',mob:'panther',n:3},rw:{money:30,tp:4}},
   am2:{t:1,after:'am1',n:'Into the green',d:'Escort her gatherers through the Jungle Edge.',need:{kind:'win',loc:'jungle',n:3},rw:{money:45,tp:4}}}},
 kettle:{r:'bayam',c:{n:'Kettle',role:'Informant, Bayam',meet:'A boy of maybe fourteen who sells secrets by the ounce.',req:()=>(G.wr.bayam||0)>=1,hint:''},
  p:{at:'bar',look:{coat:'#5a4a30',trim:'#a08060',hat:'cap',hair:'#2a1a10',skin:'#a87850'},likes:['coin','watch','sapphire'],
   bio:['Nobody knows his real name.','He works for every crew and none of them.','He wants a ticket to Backlund and a new name.'],svc:[]},
  q:{kt1:{t:0,n:'Loose lips',d:'Pirate Beyonders found out he talks. Deal with them first.',need:{kind:'kill',mob:'pirate8',n:3},rw:{money:35,tp:4}},
   kt2:{t:1,after:'kt1',n:'The harbour at night',d:'Keep the harbour quiet while he moves a crate.',need:{kind:'win',loc:'bayport',n:4},rw:{money:50,tp:4}}}}};
for(const [k,o] of Object.entries(NEWC)){CONTACTS[k]={offers:[],...o.c};PEOPLE[k]=o.p;if(!REGIONS[o.r].contacts.includes(k))REGIONS[o.r].contacts.push(k);for(const [q,Q] of Object.entries(o.q))QUESTS[q]={by:k,...Q};}
// meet the apothecary by visiting his shop in Tingen
const _pApothV20=pApoth;pApoth=function(){if(G.region==='tingen'&&!G.met.hoyt){G.met.hoyt=1;save();setTimeout(()=>toast(`You met ${CONTACTS.hoyt.n}. ${CONTACTS.hoyt.meet}`),200);}return _pApothV20();};
// ingredient sources: only what Mr. Hoyt has told you
const _matWhereV20=matWhere;matWhere=function(k){if(k==='water'||(G.mwk&&G.mwk[k]))return _matWhereV20(k);return '<span style="opacity:.6">Unknown. Track the formula and ask an apothecary.</span>';};
function trackF(f){G.track=G.track===f?null:f;save();page();}
const _pPotionV20=pPotion;pPotion=function(){let h=_pPotionV20();return h.replace(/onclick="drink\('([a-z]+\d)'\)">Drink<\/button>/g,(m0,f)=>`${m0} <button style="margin-top:10px" ${G.track===f?'class="gold"':''} onclick="trackF('${f}')">${G.track===f?'Tracked':'Track'}</button>`);};
function askHoyt(){const f=G.track,r=RECIPE[f];if(!r||!can(2))return;G.money-=2;G.mwk=G.mwk||{};for(const k of [...Object.keys(r.main),r.extra,'c_'+f])G.mwk[k]=1;save();
 toast(`Mr. Hoyt writes on a slip of paper: where to find each ingredient of the ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} potion. It's in your Potions menu now.`);page();}
const _pContactV20=pContact;pContact=function(){let h=_pContactV20();if(CON!=='hoyt')return h;const t=trustOf('hoyt'),f=G.track,r=f&&RECIPE[f];
 const nm=f?PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]:'';const told=r&&[...Object.keys(r.main),r.extra].every(k=>G.mwk&&G.mwk[k]);
 const box=t<1?`<div class="box" style="margin-top:12px"><b>Under the counter</b><p class="small">He doesn't trust you yet.</p></div>`
  :`<div class="box" style="margin-top:12px"><b>Ask about ingredients</b>${f?`<p class="small">Tracking: ${nm}${told?' · he already told you':''}</p><button ${!told&&can(2)?'':'disabled'} onclick="askHoyt()">Ask about the ${nm} potion · ${cash(2)}</button>`:'<p class="small">Track a formula in the Potions menu first.</p>'}</div>`;
 const i=h.lastIndexOf('</div>');return h.slice(0,i)+box+h.slice(i);};
// ---------- the revenge raid: Sequence 5 only ----------
RAIDS.revenge={n:'The Parasite\'s Nest',where:'backlund',boss:'varre',scene:'chapel',lead:'raid_revenge',d:'Elias Varre, in the nest under Backlund. This time you can kill him, if you are strong enough. Sequence 5 needed.',rw:{money:400},needSeq:5};
const _raidFightV20=raidFight;raidFight=function(id,nm){const R=RAIDS[id];if(R&&R.needSeq&&!G.party.some(m=>m.path&&m.seq<=R.needSeq)){toast(`Nobody in your party would survive this yet. (Sequence ${R.needSeq})`);return;}return _raidFightV20(id,nm);};
// ---------- debug menu: everything new ----------
const _drawDebugV20=drawDebug;drawDebug=function(){_drawDebugV20();const d=$('dbg');if(!d||d.querySelector('.v20'))return;const b=(t,c)=>`<button onclick="${c};save();page()">${t}</button>`;
 d.insertAdjacentHTML('beforeend',`<div class="v20" style="margin-top:8px"><b style="color:#c9a24a">v18–v20</b><div class="dg">
 ${b('Unlock all raids',"for(const R of Object.values(RAIDS))G.flags[R.lead]=1")}${b('Reset raid week',"for(const k in (G.raid||{}))G.raid[k].wk=0")}
 ${b('Varre betrays now',"G.met.varre=1;G.tp.varre=Math.max(G.tp.varre||0,6);G.flags.betrayed=0;const m=G.party.find(x=>x.path);if(m&&m.seq>6)m.seq=6;checkBetrayal()")}${b('Set suspect',"G.flags.suspect=1")}
 ${b('Know all ingredient sources',"G.mwk={};for(const k in MATS)G.mwk[k]=1")}${b('Meet new contacts',"for(const k in NEWC)G.met[k]=1")}
 ${b('Open the seas',"G.flags.seaOpen=1")}${b('Go to Sonia Sea',"G.region='sea'")}${b('Go to Bayam',"G.region='bayam'")}
 ${b('Join any group (reqs off)',"for(const F of Object.values(FACS))F.req=()=>true")}${b('+500 soli',"G.money+=500")}</div></div>`);};

// ======================= v21: Iron Cross Street mostly 1 foe, long notes stay longer =======================
const _startFightV21=startFight;startFight=function(l){const loc=typeof l==='string'&&LOC(G.region,l);let keep=null;
 if(loc&&loc.id==='east'&&loc.cnt&&Math.random()<.75){keep=loc.cnt;loc.cnt=[1,1];}try{return _startFightV21(l);}finally{if(keep)loc.cnt=keep;}};
const _toastV21=toast;toast=function(msg,ms){if(!ms){const len=String(msg).replace(/<[^>]*>/g,'').length;ms=Math.max((SET.note||4)*1000,Math.min(14000,1500+len*55));}return _toastV21(msg,ms);};

// ======================= v22: smooth zoom and drag on the map =======================
const MAPV={s:1,x:0,y:0,ts:1,tx:0,ty:0,raf:0,drag:null,moved:0};
function mapClamp(){const w=$('mapwrap');if(!w)return;const W=w.clientWidth,H=w.clientHeight;MAPV.ts=Math.max(1,Math.min(4,MAPV.ts));
 MAPV.tx=Math.min(0,Math.max(W-W*MAPV.ts,MAPV.tx));MAPV.ty=Math.min(0,Math.max(H-H*MAPV.ts,MAPV.ty));}
function mapApply(){const l=$('maplayer');if(l)l.style.transform=`translate(${MAPV.x}px,${MAPV.y}px) scale(${MAPV.s})`;}
function mapTick(){const k=.22;MAPV.s+=(MAPV.ts-MAPV.s)*k;MAPV.x+=(MAPV.tx-MAPV.x)*k;MAPV.y+=(MAPV.ty-MAPV.y)*k;mapApply();
 if(Math.abs(MAPV.ts-MAPV.s)>.001||Math.abs(MAPV.tx-MAPV.x)>.2||Math.abs(MAPV.ty-MAPV.y)>.2)MAPV.raf=requestAnimationFrame(mapTick);else{MAPV.s=MAPV.ts;MAPV.x=MAPV.tx;MAPV.y=MAPV.ty;mapApply();MAPV.raf=0;}}
function mapGo(){if(!MAPV.raf)MAPV.raf=requestAnimationFrame(mapTick);}
function mapZoom(f,cx,cy){const w=$('mapwrap');if(!w)return;if(cx==null){cx=w.clientWidth/2;cy=w.clientHeight/2;}const ns=Math.max(1,Math.min(4,MAPV.ts*f)),r=ns/MAPV.ts;
 MAPV.tx=cx-(cx-MAPV.tx)*r;MAPV.ty=cy-(cy-MAPV.ty)*r;MAPV.ts=ns;mapClamp();mapGo();}
function mapBind(){const w=$('mapwrap');if(!w)return;MAPV.raf=0;mapApply();
 w.addEventListener('wheel',e=>{e.preventDefault();const b=w.getBoundingClientRect();mapZoom(e.deltaY<0?1.25:.8,e.clientX-b.left,e.clientY-b.top);},{passive:false});
 w.addEventListener('pointerdown',e=>{if(e.button!==0)return;MAPV.drag={x:e.clientX,y:e.clientY,tx:MAPV.tx,ty:MAPV.ty};MAPV.moved=0;});
 const mv=e=>{const d=MAPV.drag;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.abs(dx)+Math.abs(dy)>4)MAPV.moved=1;if(!MAPV.moved)return;
  w.style.cursor='grabbing';MAPV.tx=d.tx+dx;MAPV.ty=d.ty+dy;mapClamp();mapGo();};
 const up=()=>{if(!MAPV.drag)return;MAPV.drag=null;w.style.cursor='grab';};
 window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);
 w.addEventListener('click',e=>{if(MAPV.moved){e.stopPropagation();e.preventDefault();MAPV.moved=0;}},true);
 w.addEventListener('dblclick',e=>{const b=w.getBoundingClientRect();mapZoom(1.8,e.clientX-b.left,e.clientY-b.top);});}
const _pMapV22=pMap;pMap=function(){let h=_pMapV22();AFTER.push(mapBind);
 h=h.replace(/<div style="position:relative;display:inline-block;border:1px solid var\(--line\);line-height:0;([^"]*)">/,
  (m0,st)=>`<div id="mapwrap" style="position:relative;display:inline-block;border:1px solid var(--line);line-height:0;overflow:hidden;cursor:grab;touch-action:none;user-select:none;${st}"><div id="maplayer" style="position:relative;transform-origin:0 0;will-change:transform">`);
 h=h.replace(/<\/div>(\s*<div class="box" style="flex:0 0 290px">)/,`</div><div style="position:absolute;right:6px;top:6px;display:flex;gap:4px;line-height:1;z-index:3"><button onclick="mapZoom(1.4)">+</button><button onclick="mapZoom(1/1.4)">−</button><button onclick="MAPV.ts=1;MAPV.tx=0;MAPV.ty=0;mapGo()">⟲</button></div></div>$1`);
 return h.replace('<canvas id="wmap"','<canvas id="wmap" style="image-rendering:pixelated"');};

// ======================= v23: top bar never pushes the page sideways =======================
{const st=document.createElement('style');st.textContent='#nav{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}#nav::-webkit-scrollbar{display:none}@media (max-width:1150px){#nav .tab{padding:15px 9px}}';document.head.appendChild(st);}

// ======================= v24: Backlund leads come from Backlund people; Varre keeps to Tingen =======================
Object.assign(QUESTS.vr2,{by:'clement',t:1,after:undefined,d:'"The papers say crowds in the East Borough keep tearing into each other for no reason. Somebody is whispering to them."'});
Object.assign(QUESTS.vr3,{by:'clement',t:2,after:'vr2'});
Object.assign(QUESTS.vr4,{by:'ivo',t:1,after:'iv1',d:'"Two of my couriers vanished near the sewers. Something with very sharp teeth, the beggars say."'});
Object.assign(QUESTS.vr5,{by:'ivo',t:2,after:'vr4'});
delete QUESTS.vr2.after;
Object.assign(QUESTS,{
 vr6:{by:'varre',t:1,after:'vr1',n:'An old friend\'s grave',d:'"Someone keeps digging at a friend\'s grave in Raphael Cemetery. Would you watch it for an old man?"',need:{kind:'win',loc:'cemetery',n:3},rw:{money:14,tp:3}},
 vr7:{by:'varre',t:2,after:'vr6',n:'A borrowed book',d:'"The university library has a book I lent them forty years ago. Something sits on it now."',need:{kind:'win',loc:'library',n:3},rw:{money:22,tp:3}}});

// ===== v25: weapon damage shown as numbers + 5-pip bar =====
function wpnPips(i){const hits=+((i.tag||'').match(/×(\d+)/)||[0,1])[1];const tot=i.dmg*hits*(i.acc||100)/100;const n=Math.max(1,Math.min(5,Math.round(tot/2.2)));return '■'.repeat(n)+'□'.repeat(5-n);}
function wpnFix(){for(const k in ITEMS){const i=ITEMS[k];if(i.slot==='weapon'&&i.dmg&&i.tag)i.tag=i.tag.replace(/^(Light|Medium|Heavy) Physical/,`${i.dmg} dmg`);}}
wpnFix();
const _itemDesc25=itemDesc;itemDesc=function(id){const i=ITEMS[id];if(i&&i.slot==='weapon'&&i.dmg){wpnFix();return _itemDesc25(id);}return _itemDesc25(id);};

// ===== v26: shop select-then-buy panel =====
let SHOPSEL=null;
const _buyTile26=buyTile;buyTile=function(id,p,...a){const t=_buyTile26(id,p,...a);const fn=ITEMS[id]?'buyItem':'buyMat';
 const m=t.match(new RegExp(`${fn}\\('${id}',([0-9.]+)\\)`));const pp=m?m[1]:p;
 return t.replace(/onclick="[^"]*"/,`onclick="shopPick('${id}',${pp},this)"`);};
function shopPick(id,p,el){SHOPSEL={id,p};document.querySelectorAll('.tile.shsel').forEach(e=>e.classList.remove('shsel'));if(el)el.classList.add('shsel');shopDraw();}
function shopClose(){SHOPSEL=null;document.querySelectorAll('.tile.shsel').forEach(e=>e.classList.remove('shsel'));const d=document.getElementById('shopsel');if(d)d.remove();}
function shopDraw(){let d=document.getElementById('shopsel');if(!SHOPSEL){if(d)d.remove();return;}
 if(!d){d=document.createElement('div');d.id='shopsel';document.body.appendChild(d);}
 const {id,p}=SHOPSEL,isI=!!ITEMS[id],fund=G.money+(typeof bankPay==='function'&&bankPay()?G.bank.bal:0),ok=fund>=p-1e-9;
 const info=isI?itemTip(id):`<b>${MATS[id].n}</b><div class=small>${MATS[id].d||''}</div><div class=small>Carrying ${G.mats[id]||0}</div>`;
 d.innerHTML=`<div style="flex:1;min-width:0">${info}</div><div style="text-align:center;min-width:160px"><div style="font-size:28px;color:${ok?'#e0c870':'#e8707a'}">${cashT(p)}</div><div class=small>You have ${cashT(fund)}${fund>G.money?' (with bank)':''}</div>
 <div style="margin-top:8px"><button class="gold" style="font-size:15px;padding:6px 22px" ${ok?'':'disabled'} onclick="shopBuy()">${ok?'Buy':'Can\'t afford'}</button> <button onclick="shopClose()">Close</button></div></div>`;}
function shopBuy(){if(!SHOPSEL||G.money+(typeof bankPay==='function'&&bankPay()?G.bank.bal:0)<SHOPSEL.p-1e-9)return;const {id,p}=SHOPSEL;(ITEMS[id]?buyItem:buyMat)(id,p);}
const _page26=page;page=function(...a){const prev=PG26;const r=_page26(...a);PG26=a[0]||PG26;if(a[0]&&a[0]!==prev)shopClose();else if(SHOPSEL){const el=[...document.querySelectorAll('.tile')].find(e=>(e.getAttribute('onclick')||'').includes(`shopPick('${SHOPSEL.id}'`));if(el){el.classList.add('shsel');shopDraw();}else shopClose();}return r;};let PG26=null;
(function(){const s=document.createElement('style');s.textContent=`#shopsel{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:min(720px,92vw);z-index:60;display:flex;gap:18px;align-items:center;background:#14121a;border:1px solid #c9a24a;padding:14px 18px;box-shadow:0 8px 30px #000c;animation:shIn .18s ease-out}@keyframes shIn{from{opacity:0;transform:translate(-50%,10px)}}.tile.shsel{outline:2px solid #c9a24a;outline-offset:1px}`;document.head.appendChild(s);})();

// ===== v27: bladework fixes — real 3-hit flurry, visible bleed, blade naming, new VFX =====
SKILLS.st_vein.tag='Blade · Bleed';SKILLS.st_vein.d='Dockside bladework: a deep cut. Bleeding 4';
SKILLS.st_flurry.tag='Blade · 3 hits';SKILLS.st_flurry.d='Three quick cuts';
STYLES.knife.n='Dockside Bladework';STYLES.knife.d='What the docks teach. Needs a knife, dagger, sword cane or sabre.';
let BLADEMV=null;
const _cm27=customMove;customMove=async function(a,k,...r){if(a&&a.custom==='wspec'&&(a.style==='knife'||a.id==='sp_ham'))BLADEMV=a;try{return await _cm27(a,k,...r);}finally{BLADEMV=null;}};
function bloodSpray(b,dir,n,big){for(let i=0;i<n;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*14,y:b.y-10+(Math.random()-.5)*20,vx:dir*(1+Math.random()*3)*(big?1.4:1),vy:1+Math.random()*1.5,life:20+Math.random()*12,col:Math.random()<.5?'#c01828':'#7a0a14'});}
const _wfx27=weaponFx;weaponFx=async function(Wp,src,dst,k,tg){const a=BLADEMV;if(!a||!dst)return _wfx27(Wp,src,dst,k,tg);
 const q=()=>{const v=U[tg]&&U[tg]._dmgQ;if(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
 const b=bodyOf(dst),dir=src.x<dst.x?1:-1,n=a.n2||1;lungeTo(src,dst,n>1?70:50,70);
 if(n>1){const T=[300,430,560];T.forEach((ms,i)=>at(ms,()=>{fx2({k:'slash',x:b.x-dir*6,y:b.y-8+(i-1)*14,a:(dir>0?0:Math.PI)+(i%2?.9:-.9),col:i===2?'#ffffff':'#d8d8e4',life:12,big:i===2});
   fx2({k:'star',x:b.x+(Math.random()-.5)*16,y:b.y-10+(i-1)*14,col:'#ffffff',life:8});bloodSpray(b,dir,4,0);shakeT=i===2?6:3;q();}));await wait(1250);}
 else{at(320,()=>{fx2({k:'slash',x:b.x,y:b.y-6,a:dir>0?.3:Math.PI-.3,col:'#e04050',life:16,big:1});shakeT=6;q();bloodSpray(b,dir,14,1);});
   at(380,()=>fx2({k:'slash',x:b.x,y:b.y+6,a:dir>0?.6:Math.PI-.6,col:'#801018',life:12}));await wait(1150);}
 const v=U[tg]&&U[tg]._dmgQ;while(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
// bleed: hits harder and leaves drops when it ticks
if(STATUS.bleed)STATUS.bleed.d='Loses 8% of max HP each round (at least 3).';

// ===== v28: weapon special VFX, Sonia Sea content, Rorsted removed =====
// ---- weapon specials: each gets its own animation ----
let SPECMV=null;
const _cm28=customMove;customMove=async function(a,k,...r){if(a&&a.custom==='wspec'&&/^sp_(trip|draw|fan|hook|sweep|buck)$/.test(a.id||''))SPECMV=a;try{return await _cm28(a,k,...r);}finally{SPECMV=null;}};
const sparks=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp*2,vy:(Math.random()-.5)*sp*2,life:12+Math.random()*10,col});};
const _wfx28=weaponFx;weaponFx=async function(Wp,src,dst,k,tg){const a=SPECMV;if(!a||!dst)return _wfx28(Wp,src,dst,k,tg);
 const q=()=>{const v=U[tg]&&U[tg]._dmgQ;if(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
 const drain=()=>{const v=U[tg]&&U[tg]._dmgQ;while(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
 const b=bodyOf(dst),hs=hd(src),dir=src.x<dst.x?1:-1,mz=()=>src._muzzle||{x:hs.x+dir*40,y:hs.y+56};
 switch(a.id){
  case 'sp_trip':{lungeTo(src,dst,50,80);at(300,()=>{fx2({k:'slash',x:b.x,y:b.y+34,a:dir>0?.9:Math.PI-.9,col:'#c8b898',life:12});for(let i=0;i<8;i++)fx2({k:'debris',x:b.x,y:b.y+40,vx:(Math.random()-.5)*6,vy:-1-Math.random()*3,life:24,col:'#5a5048',s:3});q();});
   at(380,()=>{fx2({k:'offs',u:dst,keys:[[0,0,0],[.25,dir*14,18],[.7,dir*14,18],[1,0,0]],life:40});shakeT=7;});await wait(1150);break;}
  case 'sp_draw':{lungeTo(src,dst,35,70);at(220,()=>{flash=.25;flashCol='255,255,255';});
   at(260,()=>{fx2({k:'slash',x:b.x,y:b.y-4,a:dir>0?-.1:Math.PI+.1,col:'#ffffff',life:14,big:1});fx2({k:'star',x:b.x,y:b.y-4,col:'#ffffff',life:12,big:1});shakeT=9;q();});
   at(330,()=>fx2({k:'slash',x:b.x+dir*4,y:b.y+2,a:dir>0?-.1:Math.PI+.1,col:'#c9a24a',life:12}));at(420,()=>sparks(b.x,b.y,10,'#f0f0ff',5));await wait(1100);break;}
  case 'sp_hook':{lungeTo(src,dst,45,70);at(300,()=>{fx2({k:'slash',x:b.x,y:b.y-20,a:-Math.PI/2+(dir>0?-.4:.4),col:'#e8c090',life:12,big:1});q();shakeT=8;
    fx2({k:'offs',u:dst,keys:[[0,0,0],[.2,dir*6,-16],[1,0,0]],life:26});const h=hd(dst);for(let i=0;i<3;i++)at(200+i*160,()=>fx2({k:'star',x:h.x+(i-1)*14,y:h.y-30,col:'#ffe080',life:18}));});await wait(1150);break;}
  case 'sp_sweep':{lungeTo(src,dst,50,90);const tgs=Object.keys(B.E).filter(e=>B.E[e].hp>0&&U[e]);
   at(300,()=>{for(const e of tgs){const bb=bodyOf(U[e]);fx2({k:'slash',x:bb.x,y:bb.y,a:dir>0?.2:Math.PI-.2,col:'#d8e0f0',life:14,big:1});sparks(bb.x,bb.y,5,'#ffffff');}shakeT=7;q();});await wait(1100);break;}
  case 'sp_fan':{const n=(U[tg]._dmgQ||[]).length||4,T=Array.from({length:n},(_,i)=>260+i*150);anim(src,'shoot',60,{shots:T.map(t=>Math.round(t/16))});
   T.forEach((t,i)=>at(t,()=>{const m=mz();flash=.18;flashCol='255,210,150';fx2({k:'pellets',x0:m.x,y0:m.y,x1:b.x+(Math.random()-.5)*20,y1:b.y+(Math.random()-.5)*30,life:10});sparks(m.x,m.y,5,'#ffd060',3);
    at(60,()=>{fx2({k:'star',x:b.x+(Math.random()-.5)*24,y:b.y+(Math.random()-.5)*30,col:'#ff9040',life:10});shakeT=4;q();});}));
   await wait(T[T.length-1]+700);break;}
  case 'sp_buck':{anim(src,'shoot',60,{shots:[20]});const tgs=Object.keys(B.E).filter(e=>B.E[e].hp>0&&U[e]);
   at(320,()=>{const m=mz();flash=.4;flashCol='255,200,140';shakeT=12;sparks(m.x,m.y,14,'#ffd060',5);
    for(const e of tgs){const bb=bodyOf(U[e]);fx2({k:'pellets',x0:m.x,y0:m.y,x1:bb.x,y1:bb.y,life:20});at(100,()=>{fx2({k:'star',x:bb.x,y:bb.y,col:'#ff6040',life:14,big:1});for(let i=0;i<5;i++)fx2({k:'debris',x:bb.x,y:bb.y,vx:dir*(1+Math.random()*4),vy:-2-Math.random()*3,life:26,col:'#5a2a2a',s:3});});}q();});
   await wait(1200);break;}
  default:return _wfx28(Wp,src,dst,k,tg);}
 drain();};
// ---- the Sonia Sea ----
Object.assign(MOBS,{
 drowned:{n:'Drowned Sailor',seq:8,hp:48,mind:40,atk:10,spd:7,moves:['strike','drag','wail'],look:{model:'wraith',hound:1,col:'#2a4a5a',eyec:'#a0ffff'},gold:14,drop:[['sirenrock',0.25]],undead:1},
 icegull:{n:'Frost Petrel',seq:8,hp:32,mind:30,atk:9,spd:14,moves:['peck','dive'],look:{model:'bird',hound:1,col:'#c8d8e8',eyec:'#40a0ff'},gold:10},
 whalecalf:{n:'Singing Beluga',seq:7,hp:110,mind:90,atk:12,spd:8,moves:['charge','tide','lull'],look:{model:'fish',hound:1,col:'#e0e8f0',eyec:'#305070',big:1},gold:24,drop:[['lavoscrys',0.3]]},
 bellkeeper:{n:'The Bell-Keeper of the Grey Chorus',seq:7,hp:320,mind:140,atk:17,spd:10,moves:['chime','wail','drag','tide','lull','curse'],look:{model:'wraith',hound:1,col:'#3a5a6a',eyec:'#ffe060',big:1},gold:40,boss:1,undead:1,
  drop:[['abyssblood',1],['sirenrock',1]],art:[['knell',0.2]]}});
REGIONS.sea.locs.push(
 {id:'gargas',n:'Gargas Ice Floes',d:'',pool:['icegull','drowned','siren','elderlavos'],cnt:[2,3],scene:'reef',dz:7,wmob:{fog:'drowned',storm:'whalecalf'}},
 {id:'bellwreck',n:'The Drowned Bell',d:'Boss.',boss:['bellkeeper'],scene:'reef',dz:7,open:()=>!!G.flags.bellwreck});
{const bl=REGIONS.sea.locs.find(l=>l.id==='beluga');if(bl){bl.pool=[...bl.pool,'whalecalf'];bl.wmob={fog:'drowned'};}}
const SONIAC={
 mercer:{r:'sea',c:{n:'Captain Ines Mercer',role:'Ship captain, Sonia Island',meet:'A one-eyed captain who hires Beyonders as "deck crew" and pays them like it.',req:()=>true,hint:''},
  p:{at:'bar',look:{coat:'#1a2a3a',trim:'#c9a24a',hat:'wide',hair:'#5a3a20',skin:'#d8b090',long:1,fem:1},likes:['watch','coin','sapphire'],
   bio:['Her ship is the Patience, and it has never lost a crewman to the sea. Only to pirates.','On foggy nights her crew hears a bell under the water. Nobody rings it twice.','She wants the bell silenced before her next run past Gargas.'],svc:[]},
  q:{im1:{t:0,n:'Clear the lanes',d:'Pirates have been shadowing the Patience out of Sonia Island.',need:{kind:'win',loc:'waters',n:3},rw:{money:40,tp:4}},
   im2:{t:1,after:'im1',n:'The ones who stayed down',d:'Drowned sailors climb the anchor chains in the fog. Put them back.',need:{kind:'kill',mob:'drowned',n:4},rw:{money:55,tp:4}},
   im3:{t:2,after:'im2',n:'The bell under Gargas',d:'Follow the ringing past the Gargas floes and find where it comes from.',need:{kind:'win',loc:'gargas',n:3},rw:{money:70,tp:3,flags:['bellwreck']},note:'Opens the Drowned Bell.'}}},
 halvard:{r:'sea',c:{n:'Old Halvard',role:'Whalebone carver, Sonia Island',meet:'He carves scrimshaw from whale bone and listens to it while he works.',req:()=>(G.wr.sea||0)>=2,hint:''},
  p:{at:'bar',look:{coat:'#4a4038',trim:'#d8d0c0',hat:'cap',hair:'#d8d8d8',skin:'#e0c0a0'},likes:['lavos','sirenrock','conch'],
   bio:['Sixty winters on Sonia Island.','He says the belugas sing the names of ships before they sink.','He will not carve bone from the Sea of Beluga Whales. He says it still sings.'],svc:[]},
  q:{oh1:{t:0,n:'Petrel feathers',d:'Frost Petrels nest on the Gargas floes. Their feathers make good quills.',need:{kind:'kill',mob:'icegull',n:4},rw:{money:35,tp:4}},
   oh2:{t:1,after:'oh1',n:'What the whales sing',d:'Listen to the Singing Belugas, and quiet the ones that sing too loud.',need:{kind:'kill',mob:'whalecalf',n:2},rw:{money:60,tp:4}}}}};
for(const [k,o] of Object.entries(SONIAC)){CONTACTS[k]={offers:[],...o.c};PEOPLE[k]=o.p;if(!REGIONS[o.r].contacts.includes(k))REGIONS[o.r].contacts.push(k);for(const [q,Q] of Object.entries(o.q))QUESTS[q]={by:k,...Q};}
// old saves standing in the removed archipelago
const _page28=page;page=function(...a){if(G&&G.region==='rorsted')G.region='bayam';return _page28(...a);};

// ===== v29: weapon specials & martial styles — one animation per move, hits land together, longer distinct VFX =====
const WS={};// choreographies: (c) => Promise; c has src, tg list, b(t)=body of target, hit(t), hitAll(), dir, mz()
const wsSparks=(x,y,n,col,sp=4,life=24)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp*2,vy:(Math.random()-.5)*sp*2,life:life*(.7+Math.random()*.6),col});};
const wsDust=(x,y,n=10)=>{for(let i=0;i<n;i++)fx2({k:'debris',x:x+(Math.random()-.5)*40,y,vx:(Math.random()-.5)*5,vy:-1-Math.random()*3,life:34+Math.random()*16,col:Math.random()<.5?'#6a6058':'#4a443c',s:3});};
const wsBlood=(x,y,dir,n)=>{for(let i=0;i<n;i++)fx2({k:'ember',x:x+(Math.random()-.5)*14,y:y+(Math.random()-.5)*20,vx:dir*(1+Math.random()*4),vy:.5+Math.random()*2,life:30+Math.random()*20,col:Math.random()<.5?'#c01828':'#7a0a14'});};
const wsWind=(src,col='#c8c0b0')=>{fx2({k:'speed',u:src,dir:faceOf(src),life:26});fx2({k:'halo',x:src.x,y:src.y-6,col,life:34});};
const wsLabel=(t,txt,col)=>num(t,txt,col||'#e8e2d4');
// ---- martial styles ----
WS.st_jab=async c=>{const t=c.tg[0],b=c.b(t),h=hd(U[t]);fx2({k:'offs',u:c.src,keys:[[0,0,0],[.5,-c.dir*18,0],[1,0,0]],life:22});
 at(250,()=>{fx2({k:'star',x:h.x-c.dir*10,y:h.y+10,col:'#c8c0b0',life:20});wsLabel(t,'Feint','#9a96a4');});
 at(450,()=>lungeTo(c.src,U[t],35,70));
 at(700,()=>{fx2({k:'shock',x:h.x,y:h.y+16,r0:6,r1:46,col:'#ffffff',w:6,life:22});fx2({k:'star',x:h.x,y:h.y+16,col:'#ffe080',life:26,big:1});wsSparks(h.x,h.y+16,12,'#ffffff',5);shakeT=8;c.hit(t);});
 at(800,()=>fx2({k:'cross',x:b.x,y:b.y,col:'#e8707a',life:46}));await wait(1500);};
WS.st_body=async c=>{const t=c.tg[0],b=c.b(t);wsWind(c.src,'#e8a070');at(300,()=>lungeTo(c.src,U[t],45,60));
 at(560,()=>{fx2({k:'shock',x:b.x,y:b.y+10,r0:4,r1:60,col:'#e8a070',w:6,flat:1,life:26});fx2({k:'offs',u:U[t],keys:[[0,0,0],[.2,c.dir*10,10],[.6,c.dir*8,8],[1,0,0]],life:40});shakeT=10;c.hit(t);
  wsSparks(b.x,b.y+10,10,'#ffd0a0',4);});
 at(700,()=>{for(let i=0;i<10;i++)at(i*60,()=>fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:b.y-30,vx:0,vy:1.2,life:34,col:'#a060c0'}));});await wait(1600);};
WS.st_sweep=async c=>{const t=c.tg[0],b=c.b(t);wsWind(c.src);at(250,()=>lungeTo(c.src,U[t],45,85));
 at(520,()=>{fx2({k:'line',x:b.x-c.dir*60,y:b.y+38,a:c.dir>0?0:Math.PI,d0:0,len:120,col:'#e8e2d4',life:18});fx2({k:'slash',x:b.x,y:b.y+30,a:c.dir>0?.9:Math.PI-.9,col:'#c8b898',life:30,big:1});c.hit(t);});
 at(600,()=>{fx2({k:'offs',u:U[t],keys:[[0,0,0],[.15,c.dir*18,-14],[.35,c.dir*26,22],[.85,c.dir*26,22],[1,0,0]],life:70});});
 at(780,()=>{shakeT=10;wsDust(b.x+c.dir*26,b.y+44,14);fx2({k:'crack',x:b.x+c.dir*26,y:b.y+44,life:60});});await wait(1700);};
WS.st_bind=async c=>{const t=c.tg[0],b=c.b(t);at(100,()=>lungeTo(c.src,U[t],50,50));
 at(380,()=>{fx2({k:'wind',x:b.x,y:b.y,life:40});wsLabel(t,'Locked','#c9a24a');});
 at(820,()=>{fx2({k:'offs',u:U[t],keys:[[0,0,0],[.2,0,-26],[.4,c.dir*16,26],[.9,c.dir*16,26],[1,0,0]],life:60});});
 at(1000,()=>{shakeT=12;flash=.15;flashCol='255,240,200';fx2({k:'shock',x:b.x+c.dir*16,y:b.y+46,r0:6,r1:80,col:'#c9a24a',w:6,flat:1,life:30});fx2({k:'crack',x:b.x+c.dir*16,y:b.y+46,life:70});wsDust(b.x,b.y+46,16);c.hit(t);});
 at(1100,()=>fx2({k:'cross',x:b.x,y:b.y,col:'#e8707a',life:46}));await wait(1800);};
WS.st_vein=async c=>{const t=c.tg[0],b=c.b(t);wsWind(c.src,'#c01828');at(250,()=>lungeTo(c.src,U[t],40,65));
 at(500,()=>{fx2({k:'slash',x:b.x,y:b.y-6,a:c.dir>0?.35:Math.PI-.35,col:'#e04050',life:34,big:1});fx2({k:'line',x:b.x-c.dir*40,y:b.y-30,a:c.dir>0?.6:Math.PI-.6,d0:0,len:100,col:'#ffffff',life:14});shakeT=8;c.hit(t);wsBlood(b.x,b.y,c.dir,22);});
 at(620,()=>fx2({k:'slash',x:b.x,y:b.y+6,a:c.dir>0?.6:Math.PI-.6,col:'#801018',life:30}));
 for(let i=0;i<6;i++)at(800+i*110,()=>wsBlood(b.x,b.y+10,0,3));await wait(1700);};
WS.st_flurry=async c=>{const t=c.tg[0],b=c.b(t);wsWind(c.src,'#d8d8e4');at(200,()=>lungeTo(c.src,U[t],70,60));
 const T=[420,600,780];T.forEach((ms,i)=>at(ms,()=>{fx2({k:'slash',x:b.x-c.dir*6,y:b.y-8+(i-1)*16,a:(c.dir>0?0:Math.PI)+(i%2?.9:-.9),col:i===2?'#ffffff':'#d8d8e4',life:26,big:i===2});
   fx2({k:'line',x:b.x-c.dir*50,y:b.y-8+(i-1)*16,a:c.dir>0?(i%2?.4:-.4):Math.PI-(i%2?.4:-.4),d0:0,len:90,col:'#ffffff',life:12});wsBlood(b.x,b.y,c.dir,5);shakeT=i===2?8:4;c.hit(t);}));
 at(900,()=>fx2({k:'burst',x:b.x,y:b.y,life:16}));await wait(1600);};
WS.st_aim=async c=>{const t=c.tg[0],b=c.b(t);fx2({k:'cross',x:b.x,y:b.y,col:'#ffe080',life:60});at(300,()=>fx2({k:'cross',x:b.x,y:b.y,col:'#ff4040',life:50}));
 fx2({k:'halo',x:c.src.x,y:c.src.y-6,col:'#ffe080',life:60});anim(c.src,'shoot',60,{shots:[52]});
 at(860,()=>{const m=c.mz();flash=.35;flashCol='255,230,180';shakeT=12;fx2({k:'pellets',x0:m.x,y0:m.y,x1:b.x,y1:b.y,life:16});wsSparks(m.x,m.y,10,'#ffd060',4);});
 at(920,()=>{fx2({k:'burst',x:b.x,y:b.y,life:18});fx2({k:'shock',x:b.x,y:b.y,r0:4,r1:56,col:'#ffe080',w:6,life:24});wsSparks(b.x,b.y,16,'#ff8040',6,30);c.hit(t);});await wait(1700);};
WS.st_cover=async c=>{const T=[240,360,480,600,720,840];anim(c.src,'shoot',60,{shots:T.map(x=>Math.round(x/16))});
 T.forEach((ms,i)=>at(ms,()=>{const t=c.tg[i%c.tg.length],b=c.b(t),m=c.mz();flash=.12;flashCol='255,210,150';fx2({k:'pellets',x0:m.x,y0:m.y,x1:b.x+(Math.random()-.5)*40,y1:b.y+(Math.random()-.5)*40,life:12});wsSparks(m.x,m.y,4,'#ffd060',3);
  at(60,()=>{fx2({k:'star',x:b.x+(Math.random()-.5)*40,y:b.y+(Math.random()-.5)*40,col:'#ff9040',life:16});wsDust(b.x,b.y+40,4);});}));
 at(900,()=>{c.hitAll();shakeT=6;for(const t of c.tg){const b=c.b(t);for(let i=0;i<10;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*50,y:b.y+(Math.random()-.5)*40,vx:(Math.random()-.5),vy:-.6,life:60+Math.random()*30,col:Math.random()<.5?'#8a8690':'#5a5660'});}});
 await wait(1700);};
// ---- weapon specials ----
WS.sp_trip=async c=>{const t=c.tg[0],b=c.b(t);at(100,()=>lungeTo(c.src,U[t],50,85));
 at(400,()=>{fx2({k:'slash',x:b.x,y:b.y+34,a:c.dir>0?.9:Math.PI-.9,col:'#c8b898',life:30,big:1});c.hit(t);});
 at(460,()=>fx2({k:'offs',u:U[t],keys:[[0,0,0],[.2,c.dir*10,-10],[.4,c.dir*18,20],[.85,c.dir*18,20],[1,0,0]],life:60}));
 at(640,()=>{shakeT=8;wsDust(b.x+c.dir*18,b.y+42,14);});await wait(1500);};
WS.sp_draw=async c=>{const t=c.tg[0],b=c.b(t);fx2({k:'halo',x:c.src.x,y:c.src.y-6,col:'#ffffff',life:40});at(400,()=>{flash=.3;flashCol='255,255,255';lungeTo(c.src,U[t],30,60);});
 at(560,()=>{fx2({k:'line',x:b.x-c.dir*140,y:b.y-4,a:c.dir>0?0:Math.PI,d0:0,len:260,col:'#ffffff',life:16});fx2({k:'slash',x:b.x,y:b.y-4,a:c.dir>0?-.1:Math.PI+.1,col:'#ffffff',life:34,big:1});shakeT=12;c.hit(t);});
 at(660,()=>{fx2({k:'slash',x:b.x+c.dir*4,y:b.y+4,a:c.dir>0?-.1:Math.PI+.1,col:'#c9a24a',life:30});wsSparks(b.x,b.y,16,'#f0f0ff',6,30);});await wait(1500);};
WS.sp_ham=async c=>{const t=c.tg[0],b=c.b(t);at(150,()=>lungeTo(c.src,U[t],40,65));
 at(420,()=>{fx2({k:'slash',x:b.x,y:b.y+30,a:c.dir>0?.2:Math.PI-.2,col:'#e04050',life:32,big:1});c.hit(t);shakeT=6;wsBlood(b.x,b.y+30,c.dir,16);
  fx2({k:'offs',u:U[t],keys:[[0,0,0],[.3,0,12],[.8,0,12],[1,0,0]],life:50});});await wait(1500);};
WS.sp_hook=async c=>{const t=c.tg[0],b=c.b(t),h=hd(U[t]);wsWind(c.src,'#e8c090');at(300,()=>lungeTo(c.src,U[t],45,65));
 at(560,()=>{fx2({k:'line',x:h.x,y:h.y+80,a:-Math.PI/2,d0:0,len:100,col:'#ffffff',life:16});fx2({k:'shock',x:h.x,y:h.y+16,r0:4,r1:50,col:'#e8c090',w:6,life:22});c.hit(t);shakeT=10;
  fx2({k:'offs',u:U[t],keys:[[0,0,0],[.2,c.dir*6,-24],[.6,c.dir*4,-6],[1,0,0]],life:40});});
 for(let i=0;i<3;i++)at(760+i*180,()=>fx2({k:'star',x:h.x+(i-1)*16,y:h.y-20,col:'#ffe080',life:30}));await wait(1600);};
WS.sp_sweep=async c=>{wsWind(c.src,'#d8e0f0');const t0=c.tg[0];at(250,()=>lungeTo(c.src,U[t0],50,90));
 at(520,()=>{for(const t of c.tg){const b=c.b(t);fx2({k:'slash',x:b.x,y:b.y,a:c.dir>0?.2:Math.PI-.2,col:'#d8e0f0',life:32,big:1});fx2({k:'line',x:b.x-c.dir*50,y:b.y+10,a:c.dir>0?-.2:Math.PI+.2,d0:0,len:100,col:'#ffffff',life:14});wsSparks(b.x,b.y,8,'#ffffff',5);}shakeT=10;c.hitAll();});
 await wait(1500);};
WS.sp_fan=async c=>{const t=c.tg[0],b=c.b(t),n=c.n,T=Array.from({length:n},(_,i)=>300+i*170);anim(c.src,'shoot',60,{shots:T.map(x=>Math.round(x/16))});
 T.forEach((ms,i)=>at(ms,()=>{const m=c.mz();flash=.2;flashCol='255,210,150';fx2({k:'pellets',x0:m.x,y0:m.y,x1:b.x+(Math.random()-.5)*20,y1:b.y+(Math.random()-.5)*30,life:14});wsSparks(m.x,m.y,6,'#ffd060',3);
   at(60,()=>{fx2({k:'star',x:b.x+(Math.random()-.5)*24,y:b.y+(Math.random()-.5)*30,col:'#ff9040',life:20,big:i===n-1});shakeT=5;c.hit(t);});}));
 at(T[n-1]+200,()=>{const m=c.mz();for(let i=0;i<8;i++)fx2({k:'ember',x:m.x,y:m.y,vx:(Math.random()-.5),vy:-.8,life:50,col:'#8a8690'});});await wait(T[n-1]+900);};
WS.sp_buck=async c=>{fx2({k:'halo',x:c.src.x,y:c.src.y-6,col:'#ffd060',life:30});anim(c.src,'shoot',60,{shots:[26]});
 at(420,()=>{const m=c.mz();flash=.45;flashCol='255,200,140';shakeT=14;wsSparks(m.x,m.y,18,'#ffd060',6);fx2({k:'shock',x:m.x,y:m.y,r0:4,r1:40,col:'#ffd060',w:6,life:18});
  for(const t of c.tg){const b=c.b(t);fx2({k:'pellets',x0:m.x,y0:m.y,x1:b.x,y1:b.y,life:22});}});
 at(520,()=>{for(const t of c.tg){const b=c.b(t);fx2({k:'star',x:b.x,y:b.y,col:'#ff6040',life:22,big:1});wsDust(b.x,b.y,8);}c.hitAll();});
 at(700,()=>{const m=c.mz();for(let i=0;i<10;i++)fx2({k:'ember',x:m.x,y:m.y,vx:(Math.random()-.5),vy:-.7,life:60,col:'#8a8690'});});await wait(1600);};
// ---- the move itself: roll every target first, one animation, then statuses ----
const _cm29=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(!a||a.custom!=='wspec'||!WS[a.id])return _cm29(a,k,tg,src,dst,tgs);
 const p=B.P[k],W=ITEMS[p.m.weapon];if(a.cd){p.cdn=p.cdn||{};p.cdn[a.id]=B.round+a.cd;}
 const base=a.fist?a.base:Math.max(2,Math.round(W.dmg*(a.wmul||1)));const list=(a.tg==='foes'?aliveE():[tg]).filter(t=>U[t]);const rolled={};
 for(const t of list){rolled[t]=Array.from({length:a.n2||1},()=>{if(!roll(a.acc>=999?100:hitChance(a.acc,W.kind,t,k)))return {txt:'Miss'};const cc=calc(base,'phys',W.kind,t,k);const o={h:cc.v,el:'phys',sub:cc.sub};if(W.mindHit)o.m=W.mindHit;return o;});queue(t,rolled[t]);}
 const s=U[k]||src,hs=hd(s),dir=list[0]&&U[list[0]]&&U[list[0]].x<s.x?-1:1;
 const hit=t=>{const v=U[t]&&U[t]._dmgQ;if(B&&!B.over&&v&&v.length)applyHit(t,v.shift());};
 const c={src:s,tg:list,dir,n:a.n2||1,b:t=>bodyOf(U[t]),hit,hitAll:()=>list.forEach(hit),mz:()=>s._muzzle||{x:hs.x+dir*40,y:hs.y+56}};
 if(list.length)await WS[a.id](c);
 for(const t of list){const v=U[t]&&U[t]._dmgQ;while(B&&!B.over&&v&&v.length)applyHit(t,v.shift());}
 if(a.st)for(const t of list){const S=ST(t);if(S&&S.hp>0&&!S.gone&&rolled[t].some(v=>!v.txt)){if(a.st.ch&&Math.random()>a.st.ch)num(t,'Resisted','#9a96a4');else{S.fx[a.st.k]=Math.max(S.fx[a.st.k]||0,a.st.v);num(t,a.st.lab||STATUS[a.st.k].n,STATUS[a.st.k].c);}}}
 return 'done';};

// v29b: flurry nerf (was .55×3, cd 2, 90%)
Object.assign(SKILLS.st_flurry,{wmul:.4,cd:3,acc:85});
// ===== v30: the parasite deal — Varre offers to live in your head, like the old man in Leonard's =====
function varreDeal(yes){if(G.flags.vdeal)return;G.flags.vdeal=yes?'host':'refused';
 if(yes){toast('You say yes. Something cold and patient settles behind your eyes. "Thank you, my friend. You won\'t regret it." His voice is still there when you leave the study, just quieter, and much closer.');}
 else{G.tp.varre=Math.max(0,(G.tp.varre||0)-4);toast('"Of course. Forgive an old man." He smiles, but the smile stays a moment too long.');}
 save();page();}
const _pContact30=pContact;pContact=function(){let h=_pContact30();if(CON!=='varre'||G.flags.betrayed)return h;let box='';
 if(!G.flags.vdeal&&trustOf('varre')>=2)box=`<div class="box" style="margin-top:12px;border-color:#8a6ac0"><b style="color:#c0a0ff">An offer</b>
  <p class="small">"${me()&&me().path?'You\'re a Beyonder now, and your road gets lonelier.':'You\'ve seen things ordinary people aren\'t meant to see, and you\'re walking toward more of them alone.'} I'm old. I know things, more than I've told you. Let me come with you. Not on the road: inside, where it's quiet. You'd never be alone with a problem again."</p>
  <p class="small" style="color:#9a96a4">While he's in your head: your potions digest 30% faster, and in most fights he whispers an enemy's weak point. He feeds on your Spirit at the start of every fight.</p>
  <button class="gold" onclick="varreDeal(1)">Let him in</button> <button onclick="varreDeal(0)">Refuse</button></div>`;
 else if(G.flags.vdeal==='host')box=`<div class="box" style="margin-top:12px;border-color:#8a6ac0"><b style="color:#c0a0ff">In your head</b><p class="small">He doesn't need the study any more. You hear him when it's quiet: a soft voice, very patient, always helpful.</p><p class="small" style="color:#9a96a4">Potions digest 30% faster · he points out weak points in most fights · he takes 15% of your Spirit when a fight starts</p></div>`;
 else if(G.flags.vdeal==='refused')box=`<div class="box" style="margin-top:12px"><p class="small">You refused his offer. He's as warm as ever. He watches you a little more closely.</p></div>`;
 if(!box)return h;const i=h.indexOf('</h2>');return i<0?box+h:h.slice(0,i+5)+box+h.slice(i+5);};
const _page30n=page;page=function(...a){const r=_page30n(...a);if(G&&G.met&&G.met.varre&&!G.flags.vdeal&&!G.flags.vofferN&&!G.flags.betrayed&&trustOf('varre')>=2){G.flags.vofferN=1;save();setTimeout(()=>toast('Mr. Varre sends a note: he would like a private word, at your convenience. (Connections → Mr. Varre)'),400);}return r;};
const hosting=()=>G&&G.flags&&G.flags.vdeal==='host'&&!G.flags.betrayed;
const _digest30=digest;digest=function(m,amt){return _digest30(m,hosting()&&m===me()?amt*1.3:amt);};
const _sf30=startFight;startFight=function(...a){const r=_sf30(...a);if(hosting())setTimeout(()=>{if(!B||B.over)return;const pk=Object.keys(B.P).find(k=>B.P[k].m===me());const P=pk&&B.P[pk];
  if(P&&P.sp!=null){const d=Math.max(1,Math.round((P.msp||P.sp)*.15));P.sp=Math.max(0,P.sp-d);num(pk,`−${d} Spirit`,'#8a6ac0');}
  const es=Object.keys(B.E).filter(k=>B.E[k].hp>0&&!B.E[k].boss);if(es.length&&Math.random()<.7){const k=rand(es);B.E[k].fx.exposed=Math.max(B.E[k].fx.exposed||0,2);num(k,'"There. The left side."','#c0a0ff');}},1600);return r;};
// the betrayal depends on the deal
const _cb30=checkBetrayal;checkBetrayal=function(){if(!G||G.flags.betrayed||!G.met.varre)return;const host=G.flags.vdeal==='host';
 if(!host&&trustOf('varre')<2)return;if(!G.party.some(m=>m.path&&m.seq<=6))return;
 if(!host){if(G.flags.vdeal==='refused'&&!G.flags.suspect){G.flags.betrayed=1;G.flags.raid_varre=1;const money=Math.round(G.money*.2*12)/12;G.money-=money;G.stolen={money,f:null};
   toast(`Mr. Varre is gone, and ${cash(money)} with him. Without a way inside you, that was all he could take.`);const T=REGIONS.tingen.contacts,i=T.indexOf('varre');if(i>=0)T.splice(i,1);save();return;}
  return _cb30();}
 G.flags.betrayed=1;G.flags.raid_varre=1;const M=me();
 if(G.flags.suspect){toast('The voice in your head starts to pull. You were ready: you hold on to everything, and tear him out. He leaves with nothing.');G.stolen=null;save();return;}
 const cands=Object.keys(G.formulas).filter(f=>{const s=+f.slice(-1);return G.party.some(m=>m.path&&f.startsWith(m.path)&&s<m.seq);});const f=cands.length?rand(cands):null;
 const money=Math.round(G.money*.5*12)/12;G.money-=money;if(f)delete G.formulas[f];const dig=M&&M.dig||0;if(M)M.dig=0;G.stolen={money,f};
 toast(`You wake up and the quiet in your head is gone. So is ${cash(money)}${f?`, your ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} formula`:''}, and everything you had digested. He fed on you the whole time.`);save();};

// a contact who vanished while you were on their page
const _pContact30b=pContact;pContact=function(){if(!Object.values(REGIONS).some(r=>r.contacts.includes(CON))){setTimeout(()=>page('people'),0);return '<p class="small">They are gone.</p>';}return _pContact30b();};
// ===== v31: the betrayal is a fight — Varre walks in, takes you apart, and takes what he came for =====
const _cb31=checkBetrayal;let BETRAYING=0;
function betrayReady(){if(!G||G.flags.betrayed||BETRAYING||!G.met.varre)return false;const host=G.flags.vdeal==='host';
 if(!host&&trustOf('varre')<2)return false;return G.party.some(m=>m.path&&m.seq<=6);}
checkBetrayal=function(){if(!betrayReady())return;if(G.flags.suspect)return _cb31();if(B&&!B.over)return;
 BETRAYING=1;setTimeout(()=>{if(B&&!B.over){BETRAYING=0;return;}
  toast(G.flags.vdeal==='host'?'The quiet in your head starts to laugh. Then it steps out of you, and it is wearing Mr. Varre\'s face.':'Mr. Varre is waiting in your room. "Don\'t be alarmed, my friend. This won\'t take long."');
  startFight({id:'betrayal',n:'Mr. Varre',boss:['varre'],scene:'chapel',dz:4,betray:1});setMode('battle');
  if(B)for(const E of Object.values(B.E)){E.atk=Math.round(E.atk*3);E.mmax=E.mind=E.mind*2;}render();},400);};
const _applyHit31=applyHit;applyHit=function(k,v){if(B&&B.loc&&B.loc.betray&&v&&!isFoe(k)){const P=B.P[k];if(P){v={...v};if(v.h)v.h=Math.min(v.h,Math.max(0,P.hp-1));if(v.m)v.m=Math.min(v.m,Math.max(0,(P.mind||0)-1));}}return _applyHit31(k,v);};
const VLINES=['"Don\'t struggle. You\'ll only tire yourself."','"You were such good company, you know."','"Thank you for keeping it all warm for me."'];
const _v9Round31=v9Round;v9Round=function(){_v9Round31();if(!B||B.over||!B.loc||!B.loc.betray)return;const vk=Object.keys(B.E)[0];
 if(B.round<=3&&vk)num(vk,VLINES[B.round-1],'#c0a0ff');
 if(B.round>=4||aliveP().every(k=>B.P[k].hp<=Math.max(2,B.P[k].max*.1))){B.over='betray';if(vk){num(vk,'"There. That\'s everything."','#ffe080');fxAura(U[vk],'#8a6ac0',900);}
  setTimeout(()=>{_cb31();BETRAYING=0;G.inFight=0;FIGHT_END=Date.now();setMode('page');page('explore');},2200);}};

// ===== v32: Backlund isn't empty for mundane parties; quest targets always show =====
for(const l of REGIONS.backlund.locs)if(l.id==='east2'||l.id==='sewer')delete l.rev;
const _locState32=locState;locState=function(l){const s=_locState32(l);if(s==='open'||!G||!G.q)return s;
 for(const id in G.q){const Q=QUESTS[id];if(G.q[id].st==='active'&&Q&&Q.need&&Q.need.loc===l.id)return 'open';}return s;};

// places that drop an ingredient for a formula you own show up too
function locHasNeeded(l){if(!G||!G.formulas)return false;const need=new Set();for(const f in G.formulas){const r=RECIPE[f];if(!r)continue;for(const k of Object.keys(r.main))need.add(k);if(r.extra)need.add(r.extra);}
 if(!need.size)return false;const mobs=[...(l.pool||[]),...(l.boss||[]),...Object.values(l.wmob||{})];return mobs.some(m=>MOBS[m]&&(MOBS[m].drop||[]).some(d=>need.has(d[0])));}
const _locState32b=locState;locState=function(l){const s=_locState32b(l);if(s==='open'||l.boss)return s;return locHasNeeded(l)?'open':s;};
// ===== v33: cleaner menus — index grid + detail, compact quests, sectioned abilities, battle grid, inventory select, party layout, formula selling =====
(function(){const s=document.createElement('style');s.textContent=`
.v33bar{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:8px 0}.v33bar .opt{font-size:11px}
.v33split{display:grid;grid-template-columns:1fr 340px;gap:12px;align-items:start}
.v33grid{display:grid;grid-template-columns:repeat(auto-fill,92px);gap:8px}
.v33t{width:92px;background:#1a1820;border:1px solid #2e2b36;cursor:pointer;text-align:center;padding:4px 2px 5px;transition:border-color .12s,background .12s}
.v33t:hover{border-color:#6a6070;background:#201e28}.v33t.on{border-color:#c9a24a;background:#24202a}
.v33t canvas{width:84px;height:84px;display:block;margin:0 auto;image-rendering:pixelated;background:#22242c}
.v33t .ic{height:84px;display:flex;align-items:center;justify-content:center}
.v33t .nm{font-size:11px;color:#e8e2d4;margin-top:3px;line-height:1.15;height:26px;overflow:hidden}
.v33t .ct{font-size:10px;color:#8d8697}
.v33d{position:sticky;top:8px;background:#16141c;border:1px solid #3a3440;padding:12px}
.v33d canvas{width:160px;height:160px;display:block;margin:0 auto 8px;image-rendering:pixelated;background:#22242c}
.v33d h3{margin:0 0 2px}.v33d .row{display:flex;justify-content:space-between;font-size:12px;border-bottom:1px solid #26232c;padding:3px 0}
.v33q{display:flex;align-items:center;gap:10px;padding:6px 8px;border-bottom:1px solid #26232c;cursor:pointer;font-size:13px}
.v33q:hover{background:#1e1c24}.v33q .nm{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#e8e2d4}
.v33q .by{font-size:11px;color:#8d8697;white-space:nowrap}.v33q .pr{font-size:11px;white-space:nowrap}
.v33qx{padding:4px 10px 10px;background:#18161e;border-bottom:1px solid #26232c}
.sk.skph{border:1px dashed #3a3640;background:transparent;color:#4a4652;font-size:11px;display:flex;align-items:center;justify-content:center;cursor:default;min-height:44px}
.v56sp b{color:#c9a24a}.v33mini{display:flex;gap:4px}.v33mini .sk{flex:1;padding:4px 3px;font-size:11px;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.v33mini .sk .tg,.v33mini .sk .k,.v33mini .sk .c{display:none}
#invsel{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:min(720px,92vw);z-index:60;display:flex;gap:18px;align-items:center;background:#14121a;border:1px solid #c9a24a;padding:14px 18px;box-shadow:0 8px 30px #000c;animation:shIn .18s ease-out}
.tile.invon{outline:2px solid #c9a24a;outline-offset:1px}
.v33btns{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.v33btns button{flex:1}
`;document.head.appendChild(s);})();

// ---------- shared ----------
const v33chip=(cur,val,label,set)=>`<span class="opt ${cur===val?'on':''}" onclick="${set}='${val}';page()">${label}</span>`;
function mobWhere(k){const out=[];for(const r of Object.values(REGIONS))for(const l of r.locs)if((l.pool||[]).includes(k)||(l.boss||[]).includes(k)||Object.values(l.wmob||{}).includes(k))out.push({r:r.n,l:l.n||l.id});return out;}
function mobPrev(cid,k,box){const c=$(cid);if(!c)return;const M=MOBS[k];if(!M||!M.look)return;const u={...M.look,flip:1};try{sizeUnit(u);}catch(e){}
 const Q=crisp(c),W=c.width,H=c.height,hh=u.hh||(u.model?80:78),ww=(u.ww||30)*2;
 const fit=Math.min((H*.86)/hh,(W*.9)/ww)/Q.k;const s2=Math.max(1,Math.floor(PX*fit*Q.k))/PX;
 u.x=W/2/s2;u.y=(H-H*.06)/s2;
 onCanvas(c,x=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#22242c';x.fillRect(0,0,W,H);x.fillStyle='#1a1b22';x.fillRect(0,H-H*.06,W,H);x.setTransform(s2,0,0,s2,0,0);try{person(u,false);}catch(e){}});}

// ---------- INDEX: grid of tiles, details on the right ----------
let IXSEL={},IXS={foes:'name',mats:'name',items:'rarity'},IXF={foes:'all',mats:'all',items:'all'},IXR='all';
const SEQSORT=m=>m.seq==null?10:m.seq;
function ixDetail(kind,k){
 if(kind==='foes'){const m=MOBS[k];const w=mobWhere(k);const won=G.kills[k]||0;
  const drops=(m.drop||[]).map(([d,c])=>`${MATS[d]?MATS[d].n:d} ${Math.round(c*100)}%`).concat(m.rogue?['its pathway\'s Seq 9 Characteristic 50%']:[],m.char9?['a Seq 9 Characteristic 25%']:[],(m.art||[]).map(([a,c])=>`${ITEMS[a].n} ${Math.round(c*100)}%`));
  AFTER.push(()=>mobPrev('ixbig',k));
  const R=(a,b)=>`<div class="row"><span class="small">${a}</span><span>${b}</span></div>`;
  return `<div class="v33d"><canvas id="ixbig" width="160" height="160"></canvas><h3 style="color:#e8a49a">${m.n}</h3>
   <div class="small">${SEQN(m.seq)}${m.boss?' · Boss':''}${m.undead?' · Undead':''}${m.raid?' · Raid':''}${m.weather?` · ${m.weather.split(' ').map(x=>WEATHER[x].n).join('/')} only`:''}</div>
   <div style="margin-top:8px">${R('HP',m.hp)}${R('Mind',m.mind)}${R('Attack',m.atk)}${R('Speed',m.spd)}${m.dodge?R('Dodge',m.dodge+'%'):''}${R('Defeated',won)}</div>
   <p class="small" style="margin-top:8px"><span style="color:#c9a24a">Moves</span><br>${[...new Set(m.moves)].map(x=>MOVES[x]?MOVES[x].n:x).join(', ')}</p>
   <p class="small"><span style="color:#c9a24a">Drops</span><br>${drops.join('<br>')||'—'}<br>${cashT(m.gold)}</p>
   <p class="small"><span style="color:#c9a24a">Found in</span><br>${w.length?w.map(o=>`${o.l} <span style="color:#6a6474">· ${o.r}</span>`).join('<br>'):'Somewhere special'}</p></div>`;}
 if(kind==='mats'){const m=MATS[k];const used=Object.entries(RECIPE).filter(([f,r])=>(r.main[k]||r.extra===k)&&G.formulas[f]).map(([f])=>PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]).join(', ')||(k==='water'?'every potion':m.cons?'used in battle':m.char?'its own potion':'a formula you don\'t know');
  return `<div class="v33d"><div style="text-align:center;margin-bottom:6px">${matIcon(k,64)}</div><h3>${m.n}</h3><div class="small">${m.char?'Beyonder Characteristic':m.cons?'Battle item':'Ingredient'}</div>
   <p class="small" style="margin-top:8px">${m.d||''}</p><div class="row"><span class="small">Carrying</span><span>${G.mats[k]||0}</span></div>
   ${m.price?`<div class="row"><span class="small">Price</span><span>${cashT(m.price)}</span></div>`:''}${m.sell?`<div class="row"><span class="small">Sells for</span><span>${cashT(m.sell)}</span></div>`:''}
   <p class="small" style="margin-top:8px"><span style="color:#c9a24a">Used in</span><br>${used}</p>
   <p class="small"><span style="color:#c9a24a">Where</span><br>${typeof matWhere==='function'?matWhere(k):''}</p></div>`;}
 if(kind==='items'){const it=ITEMS[k];const own=G.items.filter(x=>x===k).length+G.party.filter(m=>['weapon','body','acc','art'].some(s=>m[s]===k)).length;
  return `<div class="v33d"><div style="text-align:center;margin-bottom:6px">${itemIcon(k,64)}</div>${itemTip(k)}
   <div class="row" style="margin-top:8px"><span class="small">Rarity</span><span style="color:${RAR[it.r||0].c}">${RAR[it.r||0].n}</span></div>
   <div class="row"><span class="small">Price</span><span>${cashT(it.price||0)}</span></div><div class="row"><span class="small">You own</span><span>${own}</span></div></div>`;}
 return '';}
function ixPick(kind,k){IXSEL[kind]=k;page();}
const _pIndex33=pIndex;pIndex=function(){
 if(!['foes','mats','items'].includes(IDX))return _pIndex33();
 const cur=IDX;IDX='__';let h=_pIndex33();IDX=cur;h=h.replace(`class="opt " onclick="IDX='${cur}'`,`class="opt on" onclick="IDX='${cur}'`);
 let keys,tile,bar,unseen;
 if(cur==='foes'){const all=Object.keys(MOBS).filter(k=>!k.startsWith('duel_'));keys=all.filter(k=>G.seen[k]);unseen=all.length-keys.length;
  const regs=[...new Set(keys.flatMap(k=>mobWhere(k).map(o=>o.r)))];
  keys=keys.filter(k=>{const m=MOBS[k];if(IXF.foes==='boss'&&!m.boss)return false;if(IXF.foes==='undead'&&!m.undead)return false;if(IXF.foes==='beyonder'&&!(m.seq<10))return false;if(IXR!=='all'&&!mobWhere(k).some(o=>o.r===IXR))return false;return true;});
  const so={name:(a,b)=>MOBS[a].n.localeCompare(MOBS[b].n),sequence:(a,b)=>SEQSORT(MOBS[b])-SEQSORT(MOBS[a])||MOBS[a].n.localeCompare(MOBS[b].n),defeated:(a,b)=>(G.kills[b]||0)-(G.kills[a]||0),danger:(a,b)=>(MOBS[b].hp*pw(MOBS[b].seq))-(MOBS[a].hp*pw(MOBS[a].seq))}[IXS.foes]||(()=>0);keys.sort(so);
  bar=`<div class="v33bar"><span class="small">Sort</span>${['name','sequence','danger','defeated'].map(s=>v33chip(IXS.foes,s,s,'IXS.foes')).join('')}<span class="small" style="margin-left:10px">Show</span>${[['all','All'],['beyonder','Beyonders'],['boss','Bosses'],['undead','Undead']].map(([v,n])=>v33chip(IXF.foes,v,n,'IXF.foes')).join('')}</div>
   <div class="v33bar"><span class="small">Region</span>${v33chip(IXR,'all','Everywhere','IXR')}${regs.map(r=>`<span class="opt ${IXR===r?'on':''}" onclick="IXR=${esc(JSON.stringify(r))};page()">${r}</span>`).join('')}</div>`;
  AFTER.push(()=>keys.forEach(k=>mobPrev('ixm_'+k,k)));
  tile=k=>`<div class="v33t ${IXSEL.foes===k?'on':''}" onclick="ixPick('foes','${k}')"><canvas id="ixm_${k}" width="84" height="84"></canvas><div class="nm" style="color:${MOBS[k].boss?'#e8a49a':'#e8e2d4'}">${MOBS[k].n}</div><div class="ct">${SEQN(MOBS[k].seq)}${G.kills[k]?` · ×${G.kills[k]}`:''}</div></div>`;}
 if(cur==='mats'){const all=Object.keys(MATS).filter(k=>!ITEMS[k]);keys=all.filter(k=>G.km[k]||(G.mats[k]||0)>0);unseen=all.length-keys.length;
  keys=keys.filter(k=>{const m=MATS[k];if(IXF.mats==='char')return m.char;if(IXF.mats==='cons')return m.cons;if(IXF.mats==='ingr')return !m.char&&!m.cons;if(IXF.mats==='have')return (G.mats[k]||0)>0;return true;});
  const so={name:(a,b)=>MATS[a].n.localeCompare(MATS[b].n),carrying:(a,b)=>(G.mats[b]||0)-(G.mats[a]||0)||MATS[a].n.localeCompare(MATS[b].n)}[IXS.mats];keys.sort(so);
  bar=`<div class="v33bar"><span class="small">Sort</span>${['name','carrying'].map(s=>v33chip(IXS.mats,s,s,'IXS.mats')).join('')}<span class="small" style="margin-left:10px">Show</span>${[['all','All'],['have','Carrying'],['ingr','Ingredients'],['char','Characteristics'],['cons','Battle items']].map(([v,n])=>v33chip(IXF.mats,v,n,'IXF.mats')).join('')}</div>`;
  tile=k=>`<div class="v33t ${IXSEL.mats===k?'on':''}" onclick="ixPick('mats','${k}')"><div class="icw">${matIcon(k,48)}</div><div class="nm">${MATS[k].n}</div><div class="ct">${G.mats[k]?'×'+G.mats[k]:'&nbsp;'}</div></div>`;}
 if(cur==='items'){const all=Object.keys(ITEMS);keys=all.filter(k=>G.ki[k]);unseen=all.length-keys.length;
  keys=keys.filter(k=>IXF.items==='all'||ITEMS[k].slot===IXF.items);
  const so={rarity:(a,b)=>(ITEMS[b].r||0)-(ITEMS[a].r||0)||ITEMS[a].n.localeCompare(ITEMS[b].n),name:(a,b)=>ITEMS[a].n.localeCompare(ITEMS[b].n),price:(a,b)=>(ITEMS[b].price||0)-(ITEMS[a].price||0)}[IXS.items];keys.sort(so);
  bar=`<div class="v33bar"><span class="small">Sort</span>${['rarity','name','price'].map(s=>v33chip(IXS.items,s,s,'IXS.items')).join('')}<span class="small" style="margin-left:10px">Show</span>${Object.entries(ITYPE).map(([v,n])=>v33chip(IXF.items,v,n,'IXF.items')).join('')}</div>`;
  tile=k=>`<div class="v33t ${IXSEL.items===k?'on':''}" onclick="ixPick('items','${k}')"><div class="icw">${itemIcon(k,48)}</div><div class="nm" style="color:${RAR[ITEMS[k].r||0].c}">${ITEMS[k].n}</div><div class="ct">${SLOTN[ITEMS[k].slot]||''}</div></div>`;}
 if(!keys.includes(IXSEL[cur]))IXSEL[cur]=keys[0];
 const word={foes:'creatures you have never seen',mats:'materials you have never held',items:'items you have never owned'}[cur];
 return h+bar+(keys.length?`<div class="v33split"><div class="v33grid">${keys.map(tile).join('')}</div>${IXSEL[cur]?ixDetail(cur,IXSEL[cur]):''}</div>`:'<p class="small">Nothing here yet.</p>')+`<p class="small" style="margin-top:8px">${unseen} ${word}.</p>`;};

// ---------- QUESTS: compact rows, tabs, click to open ----------
let QTAB='active',QOPEN=null,QREG='all';
function qRegion(id){const by=QUESTS[id].by;const r=Object.entries(REGIONS).find(([k,R])=>(R.contacts||[]).includes(by));return r?r[1].n:'Elsewhere';}
function qToggle(id){QOPEN=QOPEN===id?null:id;page();}
pQuests=function(){const all=Object.keys(QUESTS);
 const act=all.filter(id=>G.q[id]&&G.q[id].st==='active'),av=all.filter(qAvail),dn=all.filter(id=>G.q[id]&&G.q[id].st==='done');
 const locked=all.filter(id=>G.met[QUESTS[id].by]&&!G.q[id]&&!qAvail(id)).length;
 if(QTAB==='active'&&!act.length&&av.length)QTAB='available';
 let list={active:act,available:av,done:dn}[QTAB];const regs=[...new Set(list.map(qRegion))];if(QREG!=='all'&&!regs.includes(QREG))QREG='all';
 if(QREG!=='all')list=list.filter(id=>qRegion(id)===QREG);
 if(QTAB==='active')list.sort((a,b)=>(qDone(b)?1:0)-(qDone(a)?1:0));
 const ready=act.filter(qDone).length;
 const row=id=>{const q=QUESTS[id],s=G.q[id],done=s&&s.st==='active'&&qDone(id),c=s?qCount(id):0;
  const pr=s&&s.st==='active'?`<span class="pr" style="color:${done?'#8ff0a0':'#c9a24a'}">${done?'Ready':`${Math.min(c,q.need.n)}/${q.need.n}`}</span>`:s&&s.st==='done'?'<span class="pr" style="color:#6a6474">✓</span>':'';
  const btn=!s?`<button onclick="event.stopPropagation();acceptQ('${id}')">Accept</button>`:done?`<button class="gold" onclick="event.stopPropagation();turnIn('${id}')">Turn in</button>`:'';
  return `<div class="v33q" onclick="qToggle('${id}')"><span style="color:#6a6474;font-size:10px">${QOPEN===id?'▾':'▸'}</span><span class="nm">${q.n}</span><span class="by">${CONTACTS[q.by]?CONTACTS[q.by].n:''}</span>${pr}${btn}</div>
   ${QOPEN===id?`<div class="v33qx"><p class="small" style="margin:4px 0">${q.d}</p><p class="small" style="margin:2px 0;color:#c9a24a">${qNeedT(q)}</p><p class="small" style="margin:2px 0">Reward: ${qRwT(q)}${q.note?` · ${q.note}`:''}</p></div>`:''}`;};
 const T=(k,n,c)=>`<span class="opt ${QTAB===k?'on':''}" onclick="QTAB='${k}';QOPEN=null;page()">${n} <span class="small">${c}</span></span>`;
 return `<h2>Quests</h2><p class="small">Only fights after you accept a quest count toward it. Click a quest to read it.</p>
 <div class="v33bar">${T('active','Active',act.length)}${T('available','Available',av.length)}${T('done','Completed',dn.length)}${ready?`<span class="small" style="color:#8ff0a0;margin-left:8px">${ready} ready to turn in</span>`:''}</div>
 ${regs.length>1?`<div class="v33bar"><span class="small">Region</span>${v33chip(QREG,'all','All','QREG')}${regs.map(r=>`<span class="opt ${QREG===r?'on':''}" onclick="QREG=${esc(JSON.stringify(r))};page()">${r}</span>`).join('')}</div>`:''}
 <div class="box" style="padding:0">${list.map(row).join('')||`<p class="small" style="padding:10px">${QTAB==='active'?'None. Take one from Available or from someone in Connections.':QTAB==='available'?'Nothing new. Meet more people, or earn more trust.':'Nothing finished yet.'}</p>`}</div>
 ${QTAB==='available'&&locked?`<p class="small" style="margin-top:6px">${locked} more open up as people trust you more.</p>`:''}`;};

// ---------- ABILITIES: sections ----------
let ABF='all';
function skKind(id,m){const s=SKILLS[id];if(!s)return 'other';if(s.style){return s.style==='marks'||(s.wk&&s.wk.some(k=>/rev|gun|rifle|shot|bow/.test(k)))?'ranged':'melee';}
 if(m.path&&PATHS[m.path].sk.some(a=>a.includes(id)))return 'seq';return s.wk&&s.wk.some(k=>/rev|gun|rifle|shot/.test(k))?'ranged':'melee';}
pAbil=function(){const m=G.party.find(x=>x.id===AB)||me();AB=m.id;const known=knownSkills(m),sl=slotsOf(m),n=nSlots(m);const art=m.art&&ITEMS[m.art]&&ITEMS[m.art].move;
 const spec=SPEC[m.weapon]&&!m.merc?SPEC[m.weapon]:null;
 const fixed=(t,sub,ic='')=>`<div class="tile" style="width:150px;height:auto;padding:8px;align-items:flex-start">${ic}<span style="color:#e8e2d4;font-size:13px">${t}</span><span class="small">${sub}</span></div>`;
 const empty=t=>`<div class="tile dis" style="width:150px;height:76px"><span class="n">${t}</span></div>`;
 const secs=[['seq','Sequence abilities'],['melee','Melee skills'],['ranged','Ranged skills'],['other','Other']];
 const by={};for(const s of known){const k=skKind(s,m);(by[k]=by[k]||[]).push(s);}
 for(const k in by)by[k].sort((a,b)=>{if(k==='seq'){const ia=PATHS[m.path].sk.findIndex(x=>x.includes(a)),ib=PATHS[m.path].sk.findIndex(x=>x.includes(b));if(ia!==ib)return ia-ib;}return SKILLS[a].n.localeCompare(SKILLS[b].n);});
 const secHTML=secs.filter(([k])=>by[k]&&(ABF==='all'||ABF===k)).map(([k,t])=>{let sub='';
  if(k==='seq'&&m.path)sub=`<span class="small"> · ${PATHS[m.path].n} Pathway</span>`;
  const items=k==='seq'&&m.path?by[k].map(s=>{const i=PATHS[m.path].sk.findIndex(x=>x.includes(s));return [s,`Seq ${9-i}`];}):by[k].map(s=>[s,SKILLS[s].style&&STYLES[SKILLS[s].style]?STYLES[SKILLS[s].style].n:'']);
  return `<div style="margin-top:10px"><b style="color:#c9a24a">${t}</b>${sub}<div class="inv" style="grid-template-columns:repeat(auto-fill,150px);margin-top:4px">${items.map(([s,lab])=>(t=>{const j=t.lastIndexOf('</div>');return t.slice(0,j)+(lab?`<span class="small" style="color:#6a6474">${lab}</span>`:'')+t.slice(j);})(skillTile(s,sl.includes(s),sl.includes(s)?'':`doSlot('${s}')`))).join('')}</div></div>`;}).join('');
 const F=(k,t)=>by[k]||k==='all'?`<span class="opt ${ABF===k?'on':''}" onclick="ABF='${k}';page()">${t}${k!=='all'?` <span class="small">${by[k].length}</span>`:''}</span>`:'';
 return `<h2>Abilities · ${m.name}</h2><p class="small">Weapon attack, weapon special, Guard and Flee are always there. Fill up to ${n} slots (5 from Sequence 7). A mystical item with a move adds its own slot. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:8px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="AB='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div>
 <div class="box"><b>Equipped</b> <span class="small">· click to remove</span><div class="inv" style="grid-template-columns:repeat(4,150px);margin-top:6px">
  ${fixed(ITEMS[m.weapon].n,'Weapon attack',itemIcon(m.weapon,20))}${spec&&SKILLS[spec]?fixed(SKILLS[spec].n,'Weapon special'):empty('no special')}${fixed('Guard','Built in')}${fixed('Flee','Built in')}
  ${[0,1,2,3].map(i=>i<n?(sl[i]?skillTile(sl[i],1,`unslot('${sl[i]}')`):empty('empty slot')):empty('locked')).join('')}
  ${n>=5?(sl[4]?skillTile(sl[4],1,`unslot('${sl[4]}')`):empty('empty slot')):empty('slot 5 · Seq 7')}${empty('slot 6 · soon')}${art&&SKILLS[art]?skillTile(art,0,''):empty('mystical item')}</div></div>
 <div class="box" style="margin-top:12px"><div class="v33bar" style="margin-top:0"><b>Known</b> <span class="small">· click to slot</span><span style="margin-left:10px"></span>${F('all','All')}${F('seq','Sequence')}${F('melee','Melee')}${F('ranged','Ranged')}${F('other','Other')}</div>
 ${known.length?secHTML:'<p class="small">Drink a potion or learn a fighting style to get abilities.</p>'}</div>`;};
doSlot=function(s){const m=G.party.find(x=>x.id===AB);slotsOf(m);if(m.slots.length>=nSlots(m)){toast(`All ${nSlots(m)} slots are full. Remove one first.`);return;}m.slots.push(s);save();page();};

// ---------- BATTLE: fixed move grid ----------
// row 1: weapon atk · weapon special · guard · flee
// row 2: slot 1-4 · row 3: slot 5 · slot 6 (soon) · mystical item · battle items
const V56B={};let V33POS=null,V56ITEMS=false,V56ACT=null,V56F=null;
function v56Tab(on){V56ITEMS=on;V56F=on?'back':'items';tipHide&&tipHide();render();}
function v33Grid(){const SK=$('skills');V33POS=null;if(!SK||!B||B.over||!B.actor||MODE!=='battle')return;const list=actorSkills(),btn=[...SK.children];if(!btn.length||btn.length!==list.length)return;
 const P=B.P[B.actor],m=P.m,sl=m.merc?[]:(slotsOf(m),m.slotPos||m.slots),n=m.merc?0:nSlots(m),art=m.art&&ITEMS[m.art]&&ITEMS[m.art].move,spec=!m.merc&&SPEC[m.weapon];
 const used=new Set();const idx=id=>{const i=list.findIndex((a,j)=>a.id===id&&!used.has(j));if(i>=0)used.add(i);return i;};
 const ph=t=>{const d=document.createElement('div');d.className='sk skph';d.textContent=t;return d;};
 const cell=(id,t)=>{const i=id?idx(id):-1;return i>=0?i:t;};
 const merc=m.merc?(m.slots||knownSkills(m)):[];
 const rows=[[cell('atk','—'),spec?cell(spec,'No special'):'No special',cell('guard','—'),cell('flee','—')],
  m.merc?[0,1,2,3].map(i=>merc[i]?cell(merc[i],'—'):'—'):[0,1,2,3].map(i=>i<n?(sl[i]?cell(sl[i],'Empty slot'):'Empty slot'):'Locked'),
  [m.merc?'—':n>=5?(sl[4]?cell(sl[4],'Empty slot'):'Empty slot'):'Slot 5 · Seq 7',m.merc?'—':'Slot 6 · soon',art?cell(art,'Mystical item'):'Mystical item',{sp:'items'}]];
 const items=list.map((a,i)=>a.custom==='item'&&!used.has(i)?i:-1).filter(i=>i>=0);items.forEach(i=>used.add(i));
 let rest=list.map((a,i)=>i).filter(i=>!used.has(i));
 if(V56ACT!==B.actor){V56ACT=B.actor;V56ITEMS=false;V56F=null;}
 if(V56ITEMS){rows.length=0;const all=[...items];for(let i=0;i<Math.max(1,Math.ceil((all.length+1)/4));i++)rows.push(all.slice(i*4,i*4+4));const last=rows[rows.length-1];while(last.length<3)last.push(rows.length===1&&!all.length&&!last.length?'No battle items':'');last.push({sp:'back'});rest=[];}
 const spBtn=(sp,ri,ci)=>{const b=V56B[sp]||(V56B[sp]=document.createElement('button'));b.className='sk v56sp'+(V56F===sp?' foc':'');b.disabled=!!B.busy;
  const html=sp==='items'?`<b>Items</b> <span class="small">${items.length?'×'+items.length:'none'}</span><div class="tg">Open your battle items</div>`:`<b>← Back</b><div class="tg">Return to abilities</div>`;if(b._h!==html){b.innerHTML=html;b._h=html;}
  b.onclick=()=>v56Tab(sp==='items');SK.appendChild(b);pos.push({i:-1,sp,el:b,r:ri,c:ci});lab(b,++no);};
 SK.innerHTML='';const pos=[];const lab=(b,no)=>{const k=b.querySelector('.k');if(k)k.textContent=no<=9?no:'';};let no=0;
 rows.forEach((r,ri)=>r.forEach((c,ci)=>{
  if(c&&c.sp){spBtn(c.sp,ri,ci);return;}
  if(typeof c==='number'){if(V56F)btn[c].classList.remove('foc');SK.appendChild(btn[c]);pos.push({i:c,r:ri,c:ci});lab(btn[c],++no);}else SK.appendChild(ph(c));}));
 SK.style.minHeight=V56ITEMS&&SK._h0?SK._h0+'px':'';
 if(V56ITEMS)for(let r=rows.length;r<3;r++)for(let c=0;c<4;c++){const d=ph('');d.style.visibility='hidden';SK.appendChild(d);}
 rest.forEach((i,j)=>{SK.appendChild(btn[i]);pos.push({i,r:3+Math.floor(j/4),c:j%4});lab(btn[i],++no);});
 if(!V56ITEMS)SK._h0=SK.getBoundingClientRect().height;V33POS=pos;}
const _render33=render;render=function(){_render33.apply(this,arguments);try{v33Grid();}catch(e){console.error(e);}};
addEventListener('keydown',ev=>{if(MODE!=='battle'||!B||B.over||B.busy||!B.actor||B.sel||!V33POS||!V33POS.length)return;const K=ev.key;
 const cur=V56F?V33POS.findIndex(p=>p.sp===V56F):V33POS.findIndex(p=>p.i===B.ai);const at=cur<0?0:cur;let to=null;
 if(V56F&&(K==='Enter'||K===' ')){ev.preventDefault();ev.stopImmediatePropagation();v56Tab(V56F==='items');return;}
 if(K==='Escape'&&V56ITEMS){ev.preventDefault();ev.stopImmediatePropagation();v56Tab(false);return;}
 if(K>='1'&&K<='9'){const p=V33POS[+K-1];if(p){ev.preventDefault();ev.stopImmediatePropagation();if(p.sp)v56Tab(p.sp==='items');else pickSkill(p.i);}return;}
 if(K==='ArrowRight')to=(at+1)%V33POS.length;else if(K==='ArrowLeft')to=(at-1+V33POS.length)%V33POS.length;
 else if(K==='ArrowDown'||K==='ArrowUp'){const me_=V33POS[at],rowsN=[...new Set(V33POS.map(p=>p.r))].sort((a,b)=>a-b);const ri=rowsN.indexOf(me_.r)+(K==='ArrowDown'?1:-1);
  const tr=rowsN[(ri+rowsN.length)%rowsN.length];let best=null,bd=1e9;V33POS.forEach((p,j)=>{if(p.r!==tr)return;const d=Math.abs(p.c-me_.c);if(d<bd){bd=d;best=j;}});to=best;}
 else return;
 ev.preventDefault();ev.stopImmediatePropagation();if(to!=null){const t=V33POS[to];if(t.sp){V56F=t.sp;}else{V56F=null;B.ai=t.i;}render();}},true);

// ---------- INVENTORY: select, then equip or discard ----------
let INVSEL=null,INVDEL=0;
function invPick(i){const id=G.items[i];if(id==null)return;INVSEL={i,id,mat:0};INVDEL=0;invDraw();}
function matPick(k){INVSEL={id:k,mat:1};INVDEL=0;invDraw();}
function invClose(){INVSEL=null;INVDEL=0;const d=$('invsel');if(d)d.remove();document.querySelectorAll('.tile.invon').forEach(e=>e.classList.remove('invon'));}
function invMark(){document.querySelectorAll('.tile.invon').forEach(e=>e.classList.remove('invon'));if(!INVSEL)return;
 const el=[...document.querySelectorAll('.tile')].find(e=>(e.getAttribute('onclick')||'')===(INVSEL.mat?`matPick('${INVSEL.id}')`:`invPick(${INVSEL.i})`));if(el)el.classList.add('invon');return el;}
function invDraw(){let d=$('invsel');if(!INVSEL){if(d)d.remove();return;}
 if(!INVSEL.mat&&G.items[INVSEL.i]!==INVSEL.id){invClose();return;}if(INVSEL.mat&&!(G.mats[INVSEL.id]>0)){invClose();return;}
 if(!d){d=document.createElement('div');d.id='invsel';document.body.appendChild(d);}invMark();
 const m=G.party.find(x=>x.id===EQM)||me(),id=INVSEL.id;
 if(INVSEL.mat){const M=MATS[id];d.innerHTML=`<div style="flex:1;min-width:0"><b>${M.n}</b><div class=small>${M.d||''}</div><div class=small>Carrying ${G.mats[id]}</div></div>
  <div style="text-align:center;min-width:190px">${INVDEL?`<div class=small style="color:#e8a49a;margin-bottom:6px">Throw away one ${M.n}? It's gone for good.</div><button class="gold" onclick="matDel()">Throw away</button> <button onclick="INVDEL=0;invDraw()">Keep</button>`:`<button onclick="INVDEL=1;invDraw()">Throw one away</button> <button onclick="invClose()">Close</button>`}</div>`;return;}
 const nm=m.name.split(' ')[0];
 d.innerHTML=`<div style="flex:1;min-width:0">${itemTip(id)}${statDelta(id,m)}</div><div style="text-align:center;min-width:200px">
  ${INVDEL?`<div class=small style="color:#e8a49a;margin-bottom:6px">Throw away ${ITEMS[id].n}? It's gone for good.</div><button class="gold" onclick="invDel()">Throw away</button> <button onclick="INVDEL=0;invDraw()">Keep</button>`
  :`<button class="gold" style="font-size:15px;padding:6px 18px" ${m.merc?'disabled':''} onclick="invEquip()">${m.merc?'Mercs use own gear':`Equip on ${nm}`}</button><div style="margin-top:8px"><button onclick="INVDEL=1;invDraw()">Throw away</button> <button onclick="invClose()">Close</button></div>`}</div>`;}
function invEquip(){if(!INVSEL||INVSEL.mat)return;const i=INVSEL.i;invClose();equip(i);}
function invDel(){if(!INVSEL||INVSEL.mat)return;const {i,id}=INVSEL;if(G.items[i]!==id)return;G.items.splice(i,1);save();toast(`Threw away ${ITEMS[id].n}.`);invClose();page();}
function matDel(){if(!INVSEL||!INVSEL.mat)return;const k=INVSEL.id;if(!(G.mats[k]>0))return;G.mats[k]--;save();toast(`Threw away one ${MATS[k].n}.`);INVDEL=0;page();if(G.mats[k]>0)invDraw();else invClose();}
const _pEquip33=pEquip;pEquip=function(){let h=_pEquip33();
 h=h.replace(/onclick="equip\((\d+)\)"/g,'onclick="invPick($1)"').replace(/<div class=small>Click to equip<\/div>/g,'').replace(/Hover to compare with what ([^<]*?) has on\. Click to equip\./,'Click an item to look at it, then equip or throw it away.');
 return h;};
// materials tab: make tiles clickable (tileMat has no onclick)
const _tileMat33=tileMat;tileMat=function(k,n,extra='',tipx=''){const t=_tileMat33(k,n,extra,tipx);return (typeof TAB!=='undefined'&&TAB==='equip'&&INV==='mats'&&n>0)?t.replace('<div class="tile',`<div onclick="matPick('${k}')" class="tile`):t;};
const _page33=page;page=function(...a){const prev=TAB;const r=_page33.apply(this,a);if((a[0]&&a[0]!==prev)||TAB!=='equip')invClose();else if(INVSEL)invDraw();return r;};

// ---------- APOTHECARY: battle items as tiles, same as water ----------
const _buyMat33=buyMat;buyMat=function(k,p){if(MATS[k]&&MATS[k].cons&&(G.mats[k]||0)>=3){toast('You can carry 3 of each battle item.');return;}return _buyMat33(k,p);};
const _pApoth33=pApoth;pApoth=function(){let h=_pApoth33();const i=h.indexOf('<div class="box" style="margin-top:12px"><b>For the road</b>');if(i<0)return h;
 const tail=h.slice(i);let depth=0,j=0;const re=/<div\b|<\/div>/g;let mm;while((mm=re.exec(tail))){if(mm[0]==='</div>'){depth--;if(depth===0){j=mm.index+6;break;}}else depth++;}
 h=h.slice(0,i)+h.slice(i+j);
 const tiles=CONS.map(c=>buyTile(c,MATS[c].price).replace('<span class="n">',`<span class="c" style="top:2px">${G.mats[c]||0}/3</span><span class="n">`)).join('');
 const s0=h.indexOf('<div class="inv">');if(s0<0)return h;const t2=h.slice(s0).replace(/data-tip="[^"]*"/g,m=>'x'.repeat(m.length));let d2=0,e2=-1;const r2=/<div\b|<\/div>/g;let m2;while((m2=r2.exec(t2))){if(m2[0]==='</div>'){d2--;if(d2===0){e2=s0+m2.index;break;}}else d2++;}if(e2<0)return h;
 return h.slice(0,s0)+'<div class="small" style="margin-bottom:4px">Potion base and battle items. Battle items are used from the fight menu; carry up to 3 of each.</div>'+h.slice(s0,e2)+tiles+h.slice(e2);};

// ---------- PARTY: buttons below the stats; edit looks for allies ----------
editLook=function(id){const m=(id&&G.party.find(x=>x.id===id))||me();CC={id:m.id,name:m.name,look:{...m.look},weapon:m.weapon};page('create');};
saveLook=function(){const m=(CC&&CC.id&&G.party.find(x=>x.id===CC.id))||me();m.name=(CC.name||'').trim()||m.name;m.look=CC.look;CC=null;save();page('party');};
pParty=function(){const line=actP(),res=G.party.filter(m=>!line.includes(m)),all=[...line,...res];
 AFTER.push(()=>all.forEach((m,i)=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('pv'+i,u);}));
 const card=(m,i)=>{const d=derived(m),on=line.includes(m);
  const pw_=PW===m.id?`<div class="box" style="margin-top:8px;border-color:#e8a49a"><b>Part ways with ${m.name.split(' ')[0]}?</b><p class="small">Leave peacefully and they hand back your gear. Or fight them: win, and you take their Beyonder Characteristic and everything they wear. Lose, and they walk away with it all.</p>
   <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button onclick="partWays('${m.id}')">Part peacefully</button><button class="gold" onclick="duel('${m.id}')">Fight them</button><button onclick="PW=null;page()">Cancel</button></div></div>`:'';
  const top=m.merc?'':`<div class="v33btns"><button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button><button onclick="AB='${m.id}';page('abil')">Abilities</button>${knowsPot()?`<button class="${m.seq<=6?'':'gold'}" onclick="PM='${m.id}';page('potion')">Potions</button>`:''}</div>`;
  const bot=`<div class="v33btns" style="border-top:1px solid #2a2730;padding-top:8px"><button class="${on?'':'gold'}" onclick="toLine('${m.id}')">${on?'Bench':'Add to lineup'}</button>${m.merc?'':`<button onclick="editLook('${m.id}')">Edit looks</button>`}
   ${m.merc?`<button onclick="dismiss('${m.id}')">End contract</button>`:m.ally?`<button onclick="PW='${m.id}';page()">Part ways</button>`:''}</div>`;
  return `<div class="box" style="${on?'border-color:#c9a24a55':''}"><canvas id="pv${i}" width="160" height="230" style="width:120px;display:block;margin:0 auto 8px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}${m.ally?' · Ally':''}${m.merc?` · <span style="color:${(m.left??5)<=2?'#e8a49a':'#e0c870'}">${m.left??5} fight${(m.left??5)===1?'':'s'} left</span>`:''}</div>
  <p class="small">${IC('hp',13)} ${d.hp} &nbsp; ${IC('mind',13)} ${d.mind}${d.sp?` &nbsp; ${IC('sp',13)} ${d.sp}`:''}</p>${m.merc?'':statBlock(m)}${top}${bot}${pw_}</div>`;};
 return `<h2>Party</h2><p class="small">Up to 3 fight at once; up to ${ROSTER} can travel with you. Beyonder allies come from deals at gatherings and stay for good. Mercenaries work on contracts counted in fights.</p>
 <h3>Lineup <span class="small">· ${line.length}/3</span></h3><div class="grid3">${line.map((m,i)=>card(m,i)).join('')}</div>
 ${res.length?`<h3>Reserve <span class="small">· not fighting</span></h3><div class="grid3">${res.map((m,i)=>card(m,i+line.length)).join('')}</div>`:''}`;};

// ---------- GATHERINGS: sell copies of formulas you know ----------
const FSELL={9:15,8:35,7:90,6:220,5:500};
function sellFormula(f){const s=+f.slice(-1),p=FSELL[s]||10;G.fsold=G.fsold||{};const key=VEN+':'+f;if(!G.formulas[f]||G.fsold[key]===rotation())return;
 G.fsold[key]=rotation();G.money+=p;save();toast(`You copy out the ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(s)]} formula and sell it. You keep your own.`);page();}
const _pVenue33=pVenue;pVenue=function(){let h=_pVenue33();const v=VENUES[VEN];if(!v||v.kind!=='gather')return h;G.fsold=G.fsold||{};
 const fs=Object.keys(G.formulas||{}).filter(f=>G.formulas[f]&&RECIPE[f]).sort((a,b)=>+b.slice(-1)-+a.slice(-1));
 const rows=fs.map(f=>{const path=f.replace(/\d/g,''),s=+f.slice(-1),sold=G.fsold[VEN+':'+f]===rotation();
  return `<div class="item"><span>${PATHS[path].seq[seqIdx(s)]} formula <span class="small">· ${PATHS[path].n} Seq ${s}</span></span>${sold?'<span class="small">sold here this round</span>':`<button onclick="sellFormula('${f}')">Sell a copy ${cash(FSELL[s]||10,12)}</button>`}</div>`;}).join('');
 return h+`<div class="box" style="margin-top:12px"><b>Sell formulas</b><p class="small">Beyonders here pay for copies of formulas. You keep yours. Each one sells once per restock.</p>${rows||'<p class="small">You know no formulas.</p>'}</div>`;};

// ===== v34: wiki-scale Beyonder economy, formula listings, selling ingredients =====
// money is kept in soli: £1 = 20 soli
const PND=20;
const FPRICE={9:215,8:425,7:850,6:2500,5:5750};          // formulas, pounds
const IPRICE={9:175,8:340,7:600,6:2000,5:4000};          // main ingredients, pounds
const CPRICE={9:350,8:650,7:1350,6:4000,5:7500};         // characteristics, pounds
const APRICE={1:150,2:400,3:1100,4:3000};                // mystical items by rarity, pounds
const hvar=(k,sp=.12)=>1+((hashS(k)%1000)/1000-.5)*2*sp;  // stable ±spread per thing
// v20's multipliers are replaced by flat tables
for(const k in FMUL)FMUL[k]=1;for(const k in MMUL)MMUL[k]=1;
const isMyst=id=>{const it=ITEMS[id];return it&&(it.slot==='art'||(it.r||0)>=2);};
const charSeq=k=>{const m=/^c_[a-z]+(\d)$/.exec(k);return m?+m[1]:null;};
function priceOf(id){
 if(ITEMS[id]){if(isMyst(id))return Math.round(APRICE[Math.max(1,ITEMS[id].r||1)]*PND*hvar(id));return null;}
 const cs=charSeq(id);if(cs)return Math.round((CPRICE[cs]||CPRICE[5])*PND*hvar(id,.08));
 if(MATS[id]&&!MATS[id].cons&&MATSEQ[id]&&id!=='water')return Math.round((IPRICE[MATSEQ[id]]||IPRICE[5])*PND*hvar(id));
 return null;}
for(const id in ITEMS)if(isMyst(id))ITEMS[id].price=priceOf(id);
for(const k in MATS){const cs=charSeq(k);if(cs)MATS[k].sell=Math.round(priceOf(k)*.8);}
const _buyTile34=buyTile;buyTile=function(id,p,...a){const q=priceOf(id);return _buyTile34(id,q!=null?q:p,...a);};
// formulas: the wiki table, a little different per seller
const _formulaRow34=formulaRow;formulaRow=function(f,p){const s=+f.slice(-1);return _formulaRow34(f,Math.round((FPRICE[s]||FPRICE[5])*PND*hvar(f+(VEN||CON||''),.07)));};
// a formula you effectively have (you or an ally drank it) counts as known
function syncFormulas(){if(!G||!G.party)return;G.formulas=G.formulas||{};for(const m of G.party)if(!m.merc&&m.path&&m.seq<10)for(let s=9;s>=m.seq;s--)if(RECIPE[m.path+s])G.formulas[m.path+s]=1;}

// ---------- income at the same scale ----------
const GOLDX={9:10,8:15,7:20,6:25,5:30,4:30};
for(const k in MOBS){const m=MOBS[k];if(m.seq<10&&!m._g34){m.gold=Math.round(m.gold*(GOLDX[m.seq]||10));m._g34=1;}}
for(const r of Object.values(RAIDS))if(r.rw&&r.rw.money)r.rw.money*=20;
for(const q of Object.values(QUESTS)){if(!q.rw||!q.rw.money)continue;const n=q.need||{};let by=false;
 if(n.mob&&MOBS[n.mob]&&MOBS[n.mob].seq<10)by=true;
 if(n.loc){for(const R of Object.values(REGIONS)){const l=R.locs.find(x=>x.id===n.loc);if(l&&(l.dz||10)<10)by=true;}}
 if(n.mat&&MATSEQ[n.mat])by=true;
 if(by)q.rw.money*=10;}
// Beyonder partners at gatherings cost pounds, not soli
const _allyOffers34=allyOffers;allyOffers=function(k){return _allyOffers34(k).map(o=>({...o,price:o.price*20}));};

// ---------- selling Beyonder ingredients: cheap if easy to find, better if rare ----------
function dropBest(k){let best=0;for(const m of Object.values(MOBS))for(const [d,c] of (m.drop||[]))if(d===k)best=Math.max(best,c);return best;}
function ingSell(k){const p=priceOf(k);if(!p)return 0;const b=dropBest(k);const div=b>=.5?10:b>=.25?7:b>0?4.5:3.5;return Math.max(1,Math.round(p/div));}
function sellIng(k){if(!(G.mats[k]>0))return;const v=ingSell(k);G.mats[k]--;G.money+=v;save();toast(`Sold ${MATS[k].n} for ${cashT(v)}.`);page();}
function ingSellBox(){const list=Object.entries(G.mats).filter(([k,n])=>n>0&&!MATS[k].char&&!MATS[k].cons&&MATSEQ[k]&&k!=='water').sort((a,b)=>ingSell(b[0])-ingSell(a[0]));
 return `<div class="box" style="margin-top:12px"><b>Sell ingredients</b><p class="small">Buyers pay far below market for what turns up every other fight. Rare ingredients fetch more.</p>
 ${list.map(([k,n])=>{const b=dropBest(k);return `<div class="item"><span>${matIcon(k,20)} ${MATS[k].n} ×${n} <span class="small">· ${b>=.5?'common':b>=.25?'uncommon':'rare'} · market ${cashT(priceOf(k))}</span></span><button onclick="sellIng('${k}')">Sell ${cash(ingSell(k),12)}</button></div>`;}).join('')||'<p class="small">You carry no Beyonder ingredients.</p>'}</div>`;}

// ---------- formula listings: put a copy up for this restock; it may or may not sell ----------
const FCHANCE={9:.8,8:.7,7:.6,6:.5,5:.4};
function listFormula(f){G.flist=G.flist||{};if(!G.formulas[f]||G.flist[f])return;const s=+f.slice(-1),rot=rotation(),end=(rot+1)*ROT,now=Date.now();
 const sells=Math.random()<(FCHANCE[s]||.4);const price=Math.round((FPRICE[s]||FPRICE[5])*PND*(.85+Math.random()*.3));
 const at=sells?now+Math.min(end-now-1000,30000+Math.random()*Math.max(0,end-now-30000)):end;
 G.flist[f]={ven:VEN,rot,at,price,sells};save();toast(`You leave a copy of the formula with the host. If someone wants it, you'll hear before the next restock.`);page();}
function unlistFormula(f){if(G.flist)delete G.flist[f];save();page();}
function tickListings(){if(!G||!G.flist)return;const now=Date.now();let ch=0;
 for(const [f,L] of Object.entries(G.flist)){if(now<L.at)continue;const nm=PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))];
  if(L.sells){G.money+=L.price;toast(`<b style="color:#e0c870">Formula sold.</b> A Beyonder at ${VENUES[L.ven]?VENUES[L.ven].n:'the gathering'} paid ${cashT(L.price)} for your ${nm} formula.`);}
  else toast(`Nobody bought your ${nm} formula this round. You can list it again.`);
  delete G.flist[f];ch=1;}
 if(ch){save();if(MODE==='page'&&['venue','party','explore','town'].includes(TAB))page();}}
setInterval(()=>{try{tickListings();}catch(e){}},4000);
const _pVenue34=pVenue;pVenue=function(){syncFormulas();let h=_pVenue34();const v=VENUES[VEN];if(!v)return h;
 // drop v33's instant formula sale box
 const i=h.indexOf('<div class="box" style="margin-top:12px"><b>Sell formulas</b>');if(i>=0)h=h.slice(0,i);
 if(v.kind==='gather'){G.flist=G.flist||{};
  const fs=Object.keys(G.formulas||{}).filter(f=>G.formulas[f]&&RECIPE[f]).sort((a,b)=>+a.slice(-1)-+b.slice(-1));
  const rows=fs.map(f=>{const path=f.replace(/\d/g,''),s=+f.slice(-1),L=G.flist[f];
   return `<div class="item"><span>${PATHS[path].seq[seqIdx(s)]} formula <span class="small">· ${PATHS[path].n} Seq ${s} · usually ${cashT(Math.round(FPRICE[s]*PND*.85))}–${cashT(Math.round(FPRICE[s]*PND*1.15))}</span></span>${L?`<span class="small">listed at ${VENUES[L.ven]?VENUES[L.ven].n:'a gathering'} · restock in <span data-until="${(L.rot+1)*ROT}">…</span></span>`:`<button onclick="listFormula('${f}')">List a copy</button>`}</div>`;}).join('');
  h+=`<div class="box" style="margin-top:12px"><b>Sell formulas</b><p class="small">Leave a copy with the host until the next restock. Not every formula finds a buyer, and higher Sequences find fewer, but they pay far more. You keep your own.</p>${rows||'<p class="small">You know no formulas.</p>'}</div>`;}
 return h+ingSellBox();};
const _page34=page;page=function(...a){syncFormulas();return _page34.apply(this,a);};

// ===== v35: abilities as draggable cards =====
(function(){const s=document.createElement('style');s.textContent=`
.akc{box-sizing:border-box;width:150px;min-height:84px;padding:8px;background:linear-gradient(#22202a,#18161e);border:1px solid #3a3540;position:relative;cursor:grab;user-select:none;display:flex;flex-direction:column;gap:2px;
 transition:transform .16s ease,box-shadow .16s ease,border-color .16s,opacity .16s;animation:akIn .28s ease-out both}
.akc:hover{transform:translateY(-3px);border-color:#c9a24a;box-shadow:0 6px 16px #000a}
.akc.art{border-color:#8a5ad0}.akc .n{color:#e8e2d4;font-size:13px}.akc .t{font-size:11px;color:#c9a24a}.akc .c{font-size:11px;color:#7ab4e8}.akc .l{font-size:10px;color:#6a6474;margin-top:auto}
.akc.lift{opacity:.25;transform:scale(.96)}
.akc.fixed{cursor:default;animation:none}.akc.fixed:hover{transform:none;border-color:#3a3540;box-shadow:none}
@keyframes akIn{from{opacity:0;transform:translateY(8px) scale(.96)}}
.aks{box-sizing:border-box;width:150px;min-height:84px;border:1px dashed #3a3640;display:flex;align-items:center;justify-content:center;position:relative;transition:border-color .15s,background .15s,transform .15s}
.aks>.akc{margin:-1px}.aks .e{font-size:11px;color:#4a4652}
.aks.lock{opacity:.5}.aks.hot{border-color:#c9a24a;background:#c9a24a14;transform:scale(1.04);box-shadow:0 0 18px #c9a24a33 inset}
.akpool{min-height:96px;transition:background .15s,outline-color .15s;outline:1px dashed transparent;outline-offset:4px}.akpool.hot{background:#7ab4e80c;outline-color:#7ab4e866}
.akghost{position:fixed;z-index:200;pointer-events:none;margin:0;box-shadow:0 18px 40px #000d,0 0 0 1px #c9a24a;border-color:#c9a24a;animation:none;transition:none}
.akdrop{animation:akDrop .32s ease-out}@keyframes akDrop{0%{box-shadow:0 0 0 0 #c9a24acc}60%{box-shadow:0 0 0 10px #c9a24a00;transform:scale(1.05)}100%{transform:none}}
.akgrid{display:grid;grid-template-columns:repeat(auto-fill,150px);gap:8px;margin-top:4px}
`;document.head.appendChild(s);})();
let AKDROP=null;
function akCard(id,from,lab,fixed){const s=SKILLS[id];if(!s)return '';
 return `<div class="akc ${s.art?'art':''} ${fixed?'fixed':''} ${AKDROP===id?'akdrop':''}" ${fixed?'':`data-sk="${id}" data-from="${from}"`} data-tip="${esc(`<b>${s.n}</b><div class=small style='color:#c9a24a'>${s.tag}</div><div class=small>${s.d}</div>`)}">
 <span class="n">${s.n}</span><span class="t">${s.tag}</span><span class="c">${s.sp?s.sp+' SP':'free'}</span>${lab?`<span class="l">${lab}</span>`:''}</div>`;}
const akFix=(t,sub,ic='')=>`<div class="akc fixed">${ic}<span class="n">${t}</span><span class="t" style="color:#8d8697">${sub}</span></div>`;
pAbil=function(){const m=G.party.find(x=>x.id===AB)||me();AB=m.id;const known=knownSkills(m),sl=slotsOf(m),n=nSlots(m),SP=m.slotPos||sl;const art=m.art&&ITEMS[m.art]&&ITEMS[m.art].move;
 const spec=SPEC[m.weapon]&&!m.merc?SPEC[m.weapon]:null;
 const labOf=s=>{const k=skKind(s,m);if(k==='seq'&&m.path){const i=PATHS[m.path].sk.findIndex(x=>x.includes(s));return `Seq ${9-i}`;}return SKILLS[s].style&&STYLES[SKILLS[s].style]?STYLES[SKILLS[s].style].n:'';};
 const slot=i=>i>=n?`<div class="aks lock"><span class="e">${i===4?'slot 5 · Seq 7':'locked'}</span></div>`:`<div class="aks" data-slot="${i}">${SP[i]?akCard(SP[i],i,labOf(SP[i])):`<span class="e">drag here</span>`}</div>`;
 const pool=known.filter(s=>!sl.includes(s));
 const secs=[['seq','Sequence abilities'],['melee','Melee skills'],['ranged','Ranged skills'],['other','Other']];
 const by={};for(const s of pool){const k=skKind(s,m);(by[k]=by[k]||[]).push(s);}
 const cnt={};for(const s of known){const k=skKind(s,m);cnt[k]=(cnt[k]||0)+1;}
 {const KO=m.kOrder||[];const oi=s=>{const i=KO.indexOf(s);return i<0?1e3:i;};for(const k in by)by[k].sort((a,b)=>oi(a)-oi(b)||labOf(a).localeCompare(labOf(b))||SKILLS[a].n.localeCompare(SKILLS[b].n));}
 const secHTML=secs.filter(([k])=>by[k]&&(ABF==='all'||ABF===k)).map(([k,t])=>`<div style="margin-top:10px"><b style="color:#c9a24a">${t}</b>${k==='seq'&&m.path?`<span class="small"> · ${PATHS[m.path].n} Pathway</span>`:''}<div class="akgrid">${by[k].map(s=>akCard(s,'pool',labOf(s))).join('')}</div></div>`).join('');
 const F=(k,t)=>cnt[k]||k==='all'?`<span class="opt ${ABF===k?'on':''}" onclick="ABF='${k}';page()">${t}${k!=='all'?` <span class="small">${cnt[k]}</span>`:''}</span>`:'';
 AFTER.push(akBind);setTimeout(()=>{AKDROP=null;},400);
 return `<h2>Abilities · ${m.name}</h2><p class="small">Drag a card into a slot to equip it, or drag it back down to remove it. Clicking works too. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:8px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="AB='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div>
 <div class="box"><b>Equipped</b> <span class="small">· ${sl.length}/${n} slots</span><div class="akgrid" style="grid-template-columns:repeat(4,150px);margin-top:6px">
  ${akFix(ITEMS[m.weapon].n,'Weapon attack',itemIcon(m.weapon,18))}${spec&&SKILLS[spec]?akFix(SKILLS[spec].n,'Weapon special'):akFix('—','No special')}${akFix('Guard','Built in')}${akFix('Flee','Built in')}
  ${[0,1,2,3,4].map(slot).join('')}<div class="aks lock"><span class="e">slot 6 · soon</span></div>${art&&SKILLS[art]?`<div class="aks">${akCard(art,'art','Mystical item',1)}</div>`:`<div class="aks lock"><span class="e">mystical item</span></div>`}</div></div>
 <div class="box akpool" data-pool="1" style="margin-top:12px"><div class="v33bar" style="margin-top:0"><b>Known</b> <span class="small">· ${pool.length} not equipped</span><span style="margin-left:10px"></span>${F('all','All')}${F('seq','Sequence')}${F('melee','Melee')}${F('ranged','Ranged')}${F('other','Other')}</div>
 ${known.length?(secHTML||'<p class="small">Everything you know is equipped.</p>'):'<p class="small">Drink a potion or learn a fighting style to get abilities.</p>'}</div>`;};
// move a skill: to slot i (number) or back to the pool (null)
function akMove(id,to){const m=G.party.find(x=>x.id===AB);if(!m)return false;slotsOf(m);const n=nSlots(m);const P=m.slotPos;const from=P.indexOf(id);
 if(to===null){if(from<0)return false;P[from]=null;}
 else{if(to>=n)return false;const o=P[to]||null;P[to]=id;if(from>=0&&from!==to)P[from]=o;}
 m.slots=P.filter(Boolean);
 AKDROP=id;save();return true;}
function akBind(){
 document.querySelectorAll('.akc[data-sk]').forEach(el=>{
  el.addEventListener('pointerdown',ev=>{if(ev.button!==0)return;ev.preventDefault();const id=el.dataset.sk,from=el.dataset.from;const r=el.getBoundingClientRect();
   const ox=ev.clientX-r.left,oy=ev.clientY-r.top;let g=null,lx=ev.clientX,rot=0,hot=null,moved=false;
   const zoneAt=(x,y)=>{const e=document.elementFromPoint(x,y);if(!e)return null;const c=from==='pool'&&e.closest('.akc[data-from="pool"]');if(c&&c!==el)return c;return e.closest('.aks[data-slot]')||e.closest('[data-pool]');};
   const move=e=>{if(!moved&&Math.hypot(e.clientX-ev.clientX,e.clientY-ev.clientY)<5)return;
    if(!moved){moved=true;tipHide&&tipHide();g=el.cloneNode(true);g.classList.add('akghost');g.style.width=r.width+'px';document.body.appendChild(g);el.classList.add('lift');}
    rot=Math.max(-14,Math.min(14,rot*.7+(e.clientX-lx)*.9));lx=e.clientX;
    g.style.left=(e.clientX-ox)+'px';g.style.top=(e.clientY-oy)+'px';g.style.transform=`rotate(${rot}deg) scale(1.08)`;
    const z=zoneAt(e.clientX,e.clientY);if(z!==hot){hot&&hot.classList.remove('hot');hot=z;hot&&hot.classList.add('hot');}};
   const up=e=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);
    if(!moved){el.classList.remove('lift');if(from==='pool'&&id.startsWith('pv:')){if(akMove(id,-1))page();}else if(from==='pool'){{const mm=G.party.find(x=>x.id===AB);slotsOf(mm);const fe=mm.slotPos.findIndex((x,i)=>!x&&i<nSlots(mm));if(fe<0)toast('All slots are full.');else if(akMove(id,fe))page();}}else if(from!=='art'){if(akMove(id,null))page();}return;}
    hot&&hot.classList.remove('hot');let ok=false,tr=null;
    if(hot&&hot.dataset.from==='pool'){ok=akReorder(id,hot.dataset.sk);tr=hot.getBoundingClientRect();}
    else if(hot&&hot.dataset.slot!=null){ok=akMove(id,+hot.dataset.slot);tr=hot.getBoundingClientRect();}
    else if(hot&&hot.dataset.pool&&from!=='pool'&&from!=='art'){ok=akMove(id,null);tr=hot.getBoundingClientRect();tr={left:tr.left+20,top:tr.top+40};}
    const dest=ok?tr:r;g.style.transition='left .2s ease-out,top .2s ease-out,transform .2s ease-out,opacity .2s';
    g.style.left=dest.left+'px';g.style.top=dest.top+'px';g.style.transform='rotate(0) scale(1)';if(ok)g.style.opacity='.6';
    setTimeout(()=>{g.remove();if(ok)page();else el.classList.remove('lift');},200);};
   addEventListener('pointermove',move);addEventListener('pointerup',up);});});}
// ===== v36: ability card polish, Guard from Endurance, Flee from Speed =====
(function(){const s=document.createElement('style');s.textContent=`.akgrid{gap:14px!important}.noanim .akc:not(.akdrop){animation:none}.akc.fixed{cursor:help}`;document.head.appendChild(s);})();
// Guard: base 50%, better the more your Endurance beats the attacker's strength (25%–80%)
const foeStr=k=>{const E=B&&B.E&&B.E[k];return E?E.atk/(pw(E.seq)||1)*.6:5;};
function guardPct(m,src){const end=statsOf(m).end||0;const str=src!=null?foeStr(src):6;return Math.max(.25,Math.min(.8,.5+(end-str)*.04));}
const _calc36=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc36(base,el,kind,tg,src,scale);const T=ST(tg);
 if(T&&T.fx&&T.fx.guard&&el==='phys'&&B.P[tg]){const g=guardPct(B.P[tg].m,src);r.v=Math.max(1,Math.round(r.v/.5*(1-g)));r.sub=(r.sub||'').replace('−50% guard',`−${Math.round(g*100)}% guard`);}return r;};
// Flee: your Speed against the foes' average Speed
function fleeCh(p){const es=aliveE();if(!es.length)return 90;const avg=es.reduce((a,k)=>a+(B.E[k].spd||0),0)/es.length;return Math.max(10,Math.min(90,50+((p.spd||0)-avg)*4-(es.length-1)*6));}
Object.assign(SKILLS.guard,{d:'Next physical hit is reduced: 50%, more if your Endurance beats the attacker\'s strength, less if not (25–80%). +6 Mind'});
Object.assign(SKILLS.flee,{d:'Run for it. The odds depend on your Speed against the foes\' average Speed; each extra foe makes it harder. Fails against bosses'});
const _actorSkills36=actorSkills;actorSkills=function(){const r=_actorSkills36();const p=B.P[B.actor];if(!p)return r;
 return r.map(a=>a.id==='flee'?{...a,d:a.d+`<br><span style='color:#e8e2d4'>Now: ${Math.round(fleeCh(p))}% chance</span>`}:a.id==='guard'?{...a,d:a.d+`<br><span style='color:#e8e2d4'>Your Endurance ${statsOf(p.m).end}: about ${Math.round(guardPct(p.m,aliveE()[0])*100)}% against ${B.E[aliveE()[0]]?B.E[aliveE()[0]].n:'them'}</span>`}:a);};
// ability page: tooltips on the built-in cards, no replayed entrance animation
let AKNOANIM=false;
const _akMove36=akMove;akMove=function(...a){const r=_akMove36(...a);if(r)AKNOANIM=true;return r;};
const _pAbil36=pAbil;pAbil=function(){let h=_pAbil36();const m=G.party.find(x=>x.id===AB)||me();const s=statsOf(m),d=derived(m),spec=SPEC[m.weapon]&&!m.merc?SPEC[m.weapon]:null;
 const tip=(name,html)=>{h=h.replace(new RegExp(`<div class="akc fixed">((?:(?!<div class="akc).)*?<span class="n">${name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}</span>)`,'s'),(a0,inner)=>`<div class="akc fixed" data-tip="${esc(html)}">${inner}`);};
 tip(ITEMS[m.weapon].n,itemTip(m.weapon));
 if(spec&&SKILLS[spec])tip(SKILLS[spec].n,`<b>${SKILLS[spec].n}</b><div class=small style='color:#c9a24a'>${SKILLS[spec].tag}</div><div class=small>${SKILLS[spec].d}</div>${SKILLS[spec].cd?`<div class=small>Cooldown ${SKILLS[spec].cd} rounds</div>`:''}`);
 tip('Guard',`<b>Guard</b><div class=small style='color:#c9a24a'>Defend · free</div><div class=small>${SKILLS.guard.d}</div><div class=small style='color:#e8e2d4'>Your Endurance: ${s.end} · about ${Math.round(Math.max(.25,Math.min(.8,.5+(s.end-6)*.04))*100)}% against an average foe</div>`);
 tip('Flee',`<b>Flee</b><div class=small style='color:#c9a24a'>Escape · free</div><div class=small>${SKILLS.flee.d}</div><div class=small style='color:#e8e2d4'>Your turn speed: ${d.spd}</div>`);
 if(AKNOANIM){h=h.replace('<div class="box"><b>Equipped</b>','<div class="noanim"><div class="box"><b>Equipped</b>')+'</div>';AKNOANIM=false;}
 return h;};

// ===== v37: slots keep their position, Known cards can be reordered =====
// m.slots stays the compact list everything else reads; m.slotPos keeps where each card sits (gaps allowed)
const _slotsOf37=slotsOf;slotsOf=function(m){const r=_slotsOf37(m);if(!m||m.merc)return r;const n=nSlots(m);
 let P=(m.slotPos||r.slice()).slice(0,n).map(x=>x&&r.includes(x)?x:null);while(P.length<n)P.push(null);
 for(const s of r)if(!P.includes(s)){const e=P.indexOf(null);if(e>=0)P[e]=s;}
 m.slotPos=P;m.slots=P.filter(Boolean);return m.slots;};
function akReorder(id,before){const m=G.party.find(x=>x.id===AB);if(!m||id===before)return false;const all=knownSkills(m);
 let K=(m.kOrder||[]).filter(x=>all.includes(x));for(const s of all)if(!K.includes(s))K.push(s);
 K=K.filter(x=>x!==id);const i=K.indexOf(before);K.splice(i<0?K.length:i,0,id);m.kOrder=K;AKDROP=id;save();return true;}
(function(){const s=document.createElement('style');s.textContent=`.akc.hot{border-color:#7ab4e8;box-shadow:-6px 0 0 -2px #7ab4e8;transform:translateX(6px)}`;document.head.appendChild(s);})();

// ===== v38: bestiary sprites fitted by measuring, the whole known world on the map =====
// ---------- bestiary: draw once offscreen, measure, then fit cleanly ----------
const MOBPV={};
function mobSprite(k){if(MOBPV[k])return MOBPV[k];const M=MOBS[k];if(!M||!M.look)return null;
 const S=640,o=document.createElement('canvas');o.width=S;o.height=S;const u={...M.look,flip:1,x:S/2,y:S-40};try{sizeUnit(u);}catch(e){}
 onCanvas(o,x=>{x.setTransform(1,0,0,1,0,0);try{if(u.hound&&!u.model)hound(u,false);else person(u,false);}catch(e){}});
 const d=o.getContext('2d').getImageData(0,0,S,S).data;let x0=S,y0=S,x1=-1,y1=-1;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++)if(d[(y*S+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 if(x1<0)return null;return MOBPV[k]={o,x0,y0,w:x1-x0+1,h:y1-y0+1};}
mobPrev=function(cid,k){const c=$(cid);if(!c)return;const s=mobSprite(k);const W=c.width,H=c.height,x=c.getContext('2d');x.imageSmoothingEnabled=false;
 x.fillStyle='#22242c';x.fillRect(0,0,W,H);x.fillStyle='#1a1b22';x.fillRect(0,H-6,W,6);if(!s)return;
 const fit=Math.min((H-10)/s.h,(W-10)/s.w);const sc=fit>=1?Math.min(3,Math.floor(fit)):1/Math.ceil(1/fit);
 const dw=Math.round(s.w*sc),dh=Math.round(s.h*sc);x.drawImage(s.o,s.x0,s.y0,s.w,s.h,Math.round((W-dw)/2),H-6-dh,dw,dh);};
(function(){const s=document.createElement('style');s.textContent=`.v33t .icw{height:84px;display:flex;align-items:center;justify-content:center}`;document.head.appendChild(s);})();

// ---------- the world map ----------
// shapes traced from the fan world map (reference px, 1200 wide); the game shows y 280..1240
const WX=(X)=>X/8,WY=(Y)=>(Y-280)/8;          // reference px -> map units (MW x MH = 150 x 120)
const WLAND=[
 {n:'main',p:[[150,470],[185,430],[215,415],[245,440],[270,425],[285,370],[300,330],[350,305],[400,300],[440,315],[470,290],[500,300],[520,330],[560,330],[600,345],[640,335],[680,360],[690,400],[675,440],[660,480],[690,520],[690,560],[665,600],[680,640],[692,680],[680,700],[686,730],[662,760],[640,790],[600,805],[570,820],[545,840],[520,880],[505,910],[470,920],[430,915],[390,905],[340,895],[300,880],[270,860],[255,830],[240,800],[225,770],[200,750],[170,720],[160,680],[165,620],[155,560]]},
 {n:'sonia',p:[[740,480],[770,462],[810,465],[845,485],[852,520],[830,555],[790,575],[755,565],[742,530]]},
 {n:'balam',p:[[495,1300],[512,1200],[540,1160],[600,1150],[650,1130],[690,1145],[720,1175],[750,1130],[790,1115],[830,1125],[880,1150],[920,1165],[960,1195],[990,1240],[1000,1300]]}];
const WWATER=[[[430,622],[455,590],[480,560],[520,540],[560,532],[600,548],[588,576],[555,600],[520,616],[490,630],[460,642]]];
const WISLE=[[1050,715,10],[1075,735,12],[1100,746,8],[1130,756,9],[1058,690,6],[820,895,10],[865,905,14],[905,890,9],[835,925,6],[870,925,8],[815,955,9],[968,860,9],[740,885,8],[1095,852,10],
 [790,745,6],[960,780,6],[705,835,8],[665,830,7],[650,768,5],[680,1015,9],[515,990,6],[445,985,7],[325,960,7],[552,905,6],[60,800,14],[90,830,12],[45,830,9],[80,775,8],[110,852,8],[190,425,9]];
const WCOL={feysac:['#3c6656','#42705e','#5a8a72'],intis:['#66662e','#6e6e34','#8a8a4a'],loen:['#5e5036','#665a3c','#8a7a56'],feyna:['#80461f','#8a4e24','#a86a3c'],
 lenburg:['#5e3846','#66404e','#82586a'],masin:['#56562c','#5e5e32','#7a7a48'],segar:['#566632','#5e6e38','#7a8a50'],balam:['#4c662c','#527032','#6e8a48'],sonia:['#3c6646','#42704c','#5a8a64'],isle:['#7a5e3c','#846640','#a8845a']};
function wNation(X,Y,land){if(land==='sonia')return 'sonia';if(land==='balam')return 'balam';if(land==='isle')return 'isle';
 if(Y<540||(X>620&&Y<575))return 'feysac';if(X>=330&&X<390&&Y>=725&&Y<785)return 'lenburg';if(X>=390&&X<455&&Y>=690&&Y<790)return 'masin';
 if(X<300&&Y>=770)return 'segar';if(Y>=785&&X<570)return 'feyna';if(X<455)return 'intis';return 'loen';}
function inPoly(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [xi,yi]=p[i],[xj,yj]=p[j];if(((yi>y)!==(yj>y))&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c;}return c;}
const GW=300,GH=240;let WGRID=null;   // 2 cells per map unit
function worldGrid(){if(WGRID)return WGRID;const g=new Array(GW*GH);
 for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){const h=((gx*73856093)^(gy*19349663))>>>0;const jx=(h%7)-3,jy=((h>>>3)%7)-3;
  const X=gx*4+2+jx,Y=280+gy*4+2+jy;let land=null;
  for(const L of WLAND)if(inPoly(X,Y,L.p)){land=L.n;break;}
  if(land==='main'&&WWATER.some(p=>inPoly(X,Y,p)))land=null;
  if(!land)for(const [ix,iy,r] of WISLE)if((X-ix)*(X-ix)+(Y-iy)*(Y-iy)<=r*r){land='isle';break;}
  g[gy*GW+gx]=land?wNation(X,Y,land):null;}
 return WGRID=g;}
// the regions where they really are
Object.assign(REGIONS.tingen,{x:WX(612),y:WY(683)});Object.assign(REGIONS.backlund,{x:WX(617),y:WY(733)});Object.assign(REGIONS.pritz,{x:WX(643),y:WY(756)});
Object.assign(REGIONS.hornacis,{x:WX(505),y:WY(668)});Object.assign(REGIONS.sea,{x:WX(1000),y:WY(650)});Object.assign(REGIONS.bayam,{x:WX(865),y:WY(905)});
MAPTOWNS.splice(0,MAPTOWNS.length,...[['Constant',505,656],['Enmat Harbor',657,681],['Stoen',632,664],['Winter County',556,600],['Desi County',562,800],['Awwa County',590,662],
 ['St. Millom',430,465],['Trier',335,695],['Feynapotter City',435,828],['Indaw Harbor',505,515],['Rolls Harbor',660,555],['Conant City',565,815],['Seville City',500,865],['Sonia Island',800,520],['Gargas Archipelago',1080,710]].map(([n,X,Y])=>[n,WX(X),WY(Y)]));
MAPWAY.splice(0,MAPWAY.length,['tingen','backlund',[[WX(614),WY(700)],[WX(615),WY(718)]]],['backlund','pritz',[[WX(630),WY(746)]]],
 ['tingen','hornacis',[[WX(585),WY(676)],[WX(545),WY(670)]]],['backlund','hornacis',[[WX(585),WY(722)],[WX(540),WY(690)]]]);
drawMap=function(id){const c=$(id);if(!c)return;const d=devicePixelRatio||1,cp=Math.max(2,Math.round(3*d));c.width=GW*cp;c.height=GH*cp;c.style.width='100%';c.style.height='auto';
 const x=c.getContext('2d'),g=worldGrid(),at=(X,Y)=>X<0||Y<0||X>=GW||Y>=GH?null:g[Y*GW+X],P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 // sea: plain blue, a little lighter by the coast
 P(0,0,'#2f4e6e',GW,GH);
 for(let Y=0;Y<GH;Y++)for(let X=0;X<GW;X++){if(at(X,Y))continue;let near=0;for(let r=1;r<=4&&!near;r++)if(at(X-r,Y)||at(X+r,Y)||at(X,Y-r)||at(X,Y+r))near=r;
  if(near===1)P(X,Y,'#4a6e92');else if(near===2)P(X,Y,'#426688');else if(near>=3)P(X,Y,'#385a7c');}
 // faint chart grid, like the old map
 for(let X=0;X<GW;X+=30)for(let Y=0;Y<GH;Y++)if(!at(X,Y))P(X,Y,'#35557a');
 for(let Y=0;Y<GH;Y+=30)for(let X=0;X<GW;X++)if(!at(X,Y))P(X,Y,'#35557a');
 // land by nation, borders darker, coast lighter
 for(let Y=0;Y<GH;Y++)for(let X=0;X<GW;X++){const v=at(X,Y);if(!v)continue;const C=WCOL[v];
  const coast=!at(X-1,Y)||!at(X+1,Y)||!at(X,Y-1)||!at(X,Y+1);
  const bord=[at(X-1,Y),at(X+1,Y),at(X,Y-1),at(X,Y+1)].some(o=>o&&o!==v);
  const n=(X*7+Y*13)%17;P(X,Y,coast?C[2]:bord?'#2a2620':n<2?C[1]:C[0]);}
 // mountains
 const peak=(X,Y)=>{const gx=Math.round(X/4),gy=Math.round((Y-280)/4);P(gx,gy,'#e8e4d8');P(gx-1,gy+1,'#a8a498');P(gx,gy+1,'#8a867a');P(gx+1,gy+1,'#5a564c');};

 // Tussock river

 // routes and sea lanes
 const line=(pts,col)=>{let k=0;for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2;for(let j=0;j<n;j++)if((k++)%4<3)P(Math.round((x0+(x1-x0)*j/n)*2),Math.round((y0+(y1-y0)*j/n)*2),col);}};
 for(const [a,b,pts] of MAPWAY){if(!REGIONS[a]||!REGIONS[b]||hiddenR(a)||hiddenR(b))continue;line([[REGIONS[a].x,REGIONS[a].y],...pts,[REGIONS[b].x,REGIONS[b].y]],'#e0d4b4');}
 const R=k=>[REGIONS[k].x,REGIONS[k].y];
 if(0)line([R('pritz'),[WX(690),WY(790)],[WX(770),WY(850)],R('bayam')],'#a8d0f0');
 if(0)line([R('bayam'),[WX(930),WY(850)],[WX(1000),WY(760)],R('sea')],'#a8d0f0');
 for(const [n,X,Y] of MAPTOWNS)P(Math.round(X*2),Math.round(Y*2),'#f0e6cc');
 // names
 const T=(t,X,Y,size,col,it)=>{x.font=`${it?'italic ':''}${Math.round(cp*size)}px Georgia,serif`;x.fillStyle=col;x.textAlign='center';x.fillText(t,X/4*cp,(Y-280)/4*cp);};
 T('North Sea',880,320,7,'#7a9cc0',1);T('Fog Sea',80,640,7,'#7a9cc0',1);T('Sonia Sea',1080,560,7,'#7a9cc0',1);T('Berserk Sea',640,1075,8,'#7a9cc0',1);T('Abyss Maelstrom',790,405,3.6,'#8ab0d4',1);
 T('Sea of Beluga Whales',1100,800,3.4,'#8ab0d4',1);T('Midseashire',520,585,3.4,'#8ab0d4',1);T('Rorsted Archipelago',860,870,3.4,'#e0d0b0',1);
 T('FEYSAC',520,440,6,'#cfe0d0');T('INTIS',300,640,6,'#e8e6b0');T('LOEN',560,760,5,'#f0e0c0');T('FEYNAPOTTER',420,870,4.4,'#f8d0a8');T('BALAM',760,1215,6,'#d8e8b0');
 T('Lenburg',360,760,2.6,'#e8c8d8');T('Masin',422,745,2.6,'#e0e0b0');T('Segar',265,815,2.6,'#e0e8c0');
 // compass and frame
 const cx=GW-20,cy=GH-26;P(cx,cy-8,'#c9a24a',1,17);P(cx-8,cy,'#c9a24a',17,1);P(cx,cy-9,'#f0e6cc');T('N',(cx+.5)*4,280+(cy-11)*4,3,'#c9a24a');
 x.strokeStyle='#c9a24a66';x.lineWidth=Math.max(1,cp/2);x.strokeRect(cp,cp,(GW-2)*cp,(GH-2)*cp);};
// deeper zoom, markers keep their size, and the map opens on where you are
mapClamp=function(){const w=$('mapwrap');if(!w)return;const W=w.clientWidth,H=w.clientHeight;MAPV.ts=Math.max(1,Math.min(9,MAPV.ts));
 MAPV.tx=Math.min(0,Math.max(W-W*MAPV.ts,MAPV.tx));MAPV.ty=Math.min(0,Math.max(H-H*MAPV.ts,MAPV.ty));};
mapZoom=function(f,cx,cy){const w=$('mapwrap');if(!w)return;if(cx==null){cx=w.clientWidth/2;cy=w.clientHeight/2;}const ns=Math.max(1,Math.min(9,MAPV.ts*f)),r=ns/MAPV.ts;
 MAPV.tx=cx-(cx-MAPV.tx)*r;MAPV.ty=cy-(cy-MAPV.ty)*r;MAPV.ts=ns;mapClamp();mapGo();};
const _mapApply38=mapApply;mapApply=function(){_mapApply38();const l=$('maplayer');if(!l)return;const k=String(1/MAPV.s);for(const e of l.children)if(e.tagName!=='CANVAS')e.style.scale=k;};
let MAPINIT=false;
const _pMap38=pMap;pMap=function(){const h=_pMap38();AFTER.push(()=>{if(MAPINIT)return;const w=$('mapwrap'),r=REGIONS[G.region];if(!w||!r)return;MAPINIT=true;
 const W=w.clientWidth,H=w.clientHeight,s=2;MAPV.ts=s;MAPV.tx=W/2-r.x/MW*W*s;MAPV.ty=H/2-r.y/MH*H*s;mapClamp();MAPV.s=MAPV.ts;MAPV.x=MAPV.tx;MAPV.y=MAPV.ty;mapApply();});return h;};

// ===== v39: map traced from the fan world map, plaque buttons, labels that make room =====
const WRLE='.99.99.99.99.23f.99.99.99.2f2.99.99.99f3.99.99.80f4.15f3.6f3.99.99.67f.3f5.14f4.4f4.21f4.99.99.40f14.11f5.3f5.6f.11f6.99.99.39f15.11f5.2f6.4f3.11f5.99.99.39f17.4f.5f14.2f5.12f4.99.99.35f.f24.3f15.f7.12f3.99.99.35f26.2f25.22f2.99.99.17f3.5f26.f30.19f3.99.99.10f.4f3.5f57.20f2.99.99.8f10.5f62.11f2.99.99.11f11.6f63.8f3.99.99.11f11.6f64.7f5.99.99.11f5.2f2.7f65.7f4.99.99.18f2.7f65.7f2.99.99.20f.f3.3f67.8f.99.99.18f6.3f69.4f5.99.99.3f.11f6.4f68.3f7.99.99.f3.11f5.4f68.6f4.99.99.f4.10f5.4f67.7f3.99.99.3f3.2f2.5f6.4f66.99.99.13f4.f6.2f6.4f66.99.99.13f18.6f62.f2.99.99.13f12.13f61.99.99.15f13.10f.f62.99.99.15f7.3f.9f4.f61.3f4.99.99.9f6.14f66.3f6.39o.99.65f6.7f73.3f7.37o3.99.65f5.7f74.3f6.40o.99.66f3.7f76.4f3.99.99.17f78.99.99.21f57.f15.f7.9f3.f3.99.78k.22f.f80.10f4.f4.99.76lk3.17f85.8f7.99.81k3.17f85.2f.6f6.99.80k4.19f86.7f6.99.79k4.18f79.18f4.99.78k4.18f79.21f.99.71k3.4k4.3i.14f78.99.93ki2k2.5lk.2i2.13f77.99.95i5l.7i3.l.11f76.6f4.99.85i6.7li4l.11f75.7f5.7f.99.75ki4kl.7li3.l.10f76.8f4.7f2.27o2.99.45li3l3.7li2.13f77.7f5.f.2f4.21o2.4o3.99.47l.i2.8i2l.11f83.2f5.f7.21o3.3o7.4o.99.40l.9i2.5l3.4f82.3f11.23o.o.3o12.99.49lil.4li3.4f82.4f4.2f3.30o14.99.46li2.5i4l.3f81.6f3.3f2.30o15.99.38il.3l3il.5i5l.2f82.5f3.35o16.99.32l.3i7l3.5li7f16l.f67.40o18.99.29li2l.2i7l2.5li8f14lil3f60.10f4.6f2.22o22.99.27li3l.l2i2l3.6li10f12i6lf57.12f13l.19o20.99.30li3l.3l3.6l2i11f11i8lf47.4f3.11f.2f15.16o23.99.29li2l.6l2.4li14f5sif2i10lf45.19f19.13o25.99.29l2.14li34sf44.20f20.10o28.99.43i35sf42.21f21.11o28.99.40si36lf41.21f21.13o27.o.99.30lsl.l2s2i37f32.2f7.20f23.13o29.99.29si45lf31.2f4.19f26.14o27.99.30li47lf31.2f2.21f25.15o26.99.29li49lf29.25f23l.16o27.99.29si49sf28.25f23.18o20.o5.99.30li50lf26.24f25.18o20.o5.99.30li51lf23.27f24.18o25.99.31li52f23.27f24.18o25.99.30li53f22.28f24.18o16.2o3.99.34si54l2fl2.f15.27f25.18o15.4o.99.35li57sl.4lf9.29f25l.17o3.4o7.99.42li58l.6f5.30f27.18o2.5o5.99.44i59l.40f28.23o6.99.43li61l.37l2f28.23o4.99.45i30lsi29l.36l6f25.23o3.99.46i30s2i30l.32l13f20.25o.99.46li62l.32l29.3l.99.72i63l.32l28.99.76i63l.32l29.99.76i63.33l29.99.63l.12i62.33l30.99.61l3.12i62.33l31.99.55l3.3l2.11i63.32l32.99.55l2.5l.11i63l.31l38.99.49l2.5l.11i64l.30l38.99.50l.5l.11i65l.29l38.99.55l2.12l2.l2i60l3i.8l2.15l37.99.74l2i63l.5l5.2l.3l5.l39.99.76li63l.3i3l54.99.76li64l.li4l53.99.79i69l51.99.81li67l52.99.82i67l52.99.82li66l52.99.84i65l52.99.84i65l52.99.84i65l51.99.85i65l50.99.87i64l51.99.87i63l51.99.87li52m4i6m3l47.99.89li50m7i2m5l47.99.90li49m15l46.99.91li47m17i4l43.99.90i31si14m17i6l42.99.90i31li13m15i9l42.99.91i25si18m14i10l43.95l.92li24sli18m14i10l43.94kl.93i23s2li17m14i11l44.93kl.93li22s2li16m14i11l44.99.90li40m15i11l41.99.3k4.87li39m16i4l2i4l40.29l.74k3.89i37m17i10l39.29k3.76k.88i24b6i2b4m17i11l39.29l5.70kl.2k2.87li22b14m15i12l38.30l4.70k4.k2.88i22b15m14i12l39.30l4.69k4.k2.74li.2l.5l.3i8li12b17m13i11l40.99.2k5.10lk.67i5l2.i2l.2i7l3i11b17k4m10i9l41.99.2k.2l.11l4.66li9.4li5li8k2i2lb15k6m10i7l41.99.17kl5.34k.31li8.5li13k4ib14k7m11i5l42.99.18l4k.33k3.31li7.6i14k4b13k8m14l41.l2.99.19l2.k.33k4.31i7.6i17kb8k7m2k5m14l40.l.99.21k.36k4.31i5l.6i18b7k7m4k5m14l39.99.61k4.31i3.8i18b6k6m6k6m13l40.99.60k4.31li2.6l3i17b6mk4m8nmk2m14l40.79l3.80k.32l2.6i.li17sb4nm2k3m7n7m11nml37.80l3.76k.38i2.5l.li18b3n35l36.80l3.75k4.36l2.7lsi4s3i9mn39m2nl31.99.60k2.2k2.43s10i3n49l30.99.60k.3k6.33l.4ls11in51l29.99.57k3.5k2.35ls.3ls13n52l27.99.50a11.43s11l2s5n52l25.99.57k3a3.43ls9l3s5n51l26.11l.99.45k3.45l2s9l2ks5in21ln16ln11l27.10l2.99.94s5is4li2s4in21lmbn14m2n10l9.l6k2l2k2l5.10l2.99.41k5.k2.2k2.41s4i3s3i4s3in23ln26b4l4.6lmb5l.2l3.11l.99.42k4.k7.40ls3i11n53kl.2l.9lkb2k2l.99.60k3.k3.46ls2i8n55l2.15bk4l.99.59k3.k3.48i3n61.19bkl.99.60k.2k4.4k.43lin62.99.86k5.2k2.43ln61l.99.87k8.44ln60.99.46k.43k5.46n60.99.17l.27k2.l.43k3.47n8.ln2l.n46.99.14kbl.27k3l2.92ln7.7n46.99.9b2lb2n2ml.26k2.kl.96n3.7ln40kn3.3k2.99.9lklb.27l.99.2l2.8ln39kn3.3k2.3lkl.99.99.48n42l.2lkl.3k3.99.99.38ln2l.8n39l.3l.5l2k.99.99.38n4l.8n37l.10l.99.99.39ln3l.10n36l.99.99.51ln2.12n35l.99.99.52n.13n36.96l3.99.68n33l.11k2.84k2.99.68ln32.10lk2l.68k.2l.2l.2k2.5l.99.70n30l.11k3.67m2k.2k.lk5.99.77n5.5n18.11k6.66lkl.k12.99.74ln3.5ln17.12k6.67l.2k12.99.75l.7ln7.3l.4l.13k2l.72k11.99.87ln4.21lkl.74k7l.99.93l.99.3l2.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.5l2.99.99.99.lmk.99.99.99.k2.99.99.99.99.82lkl.99.99.98k2l.99.99.99l2.99.99.99.99.99.99.37l.99.99.99.l3.99.99.98kl.99.99.99.kml.99.99.99kl.99.99.99.19k3l.99.99.98n2m.99.99.99.l2.35l2.99.99.99.lk.99.99.99.2lmk2.99.99.98lmn2.99.99.97kn4k.99.99.96lkn3k.99.99.98k2.l.99.99.99l.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.99.83B8.99.99.62B2.29B10.99.99.59B4.30B9.99.99.54B2.2B5.11B.18B8.99.99.51B26.18B10.99.99.47B28.13B14.99.99.46B29.13B15.99.99.45B29.16B13.99.99.44B28.16B14.99.99.42B28.18B14.99.99.40B29.18B16.15B4.99.99.19B29.17B20.B6.4B6.4B3.99.99.12B29.17B29.B9.2B8.99.99.8B28.16B40.3B5.99.99.7B33.13B40.4B5.99.99.7B34.11B42.5B3.B2.99.99.4B34.10B42.8B4.B2.99.99.2B33.8B44.6B8.99.99.3B35.2B.2B45.7B5.99.99.2B88.7B5.99.99.2B89.6B6.99.98B95.3B4.99.98B97.3B.99.99.B97.99.99.5B99B5.99.96B99B.B7.99.92B99B11.99.90B99B12.2B.99.87B99B13.B.99.87B15.B96.B4.99.82B99B15.B4.53';
const WCODE={f:'feysac',i:'intis',l:'loen',n:'feyna',b:'lenburg',m:'masin',s:'segar',k:'isle',a:'isle',B:'balam',o:'sonia'};
WGRID=(()=>{const g=new Array(GW*GH);let i=0;for(const [,c,n] of WRLE.matchAll(/(\D)(\d*)/g)){const k=n?+n:1,v=c==='.'?null:WCODE[c];for(let j=0;j<k;j++)g[i++]=v;}return g;})();
Object.assign(WCOL,{loen:['#625238','#6a5a3e','#8a7a56'],masin:['#5e5a30','#666236','#7e7a4a']});
// drawMap from v38 reads worldGrid(); redraw land without the heavy borders
drawMap=(function(_d){return function(id){_d(id);const c=$(id);if(!c)return;const cp=c.width/GW,x=c.getContext('2d'),g=WGRID,at=(X,Y)=>X<0||Y<0||X>=GW||Y>=GH?null:g[Y*GW+X];
 const P=(X,Y,col)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,cp,cp);};
 for(let Y=0;Y<GH;Y++)for(let X=0;X<GW;X++){const v=at(X,Y);if(!v)continue;const C=WCOL[v];
  const coast=!at(X-1,Y)||!at(X+1,Y)||!at(X,Y-1)||!at(X,Y+1);const bord=(at(X+1,Y)&&at(X+1,Y)!==v)||(at(X,Y+1)&&at(X,Y+1)!==v);
  const n=(X*7+Y*13)%17;P(X,Y,coast?C[2]:bord?'rgba(20,16,12,.55)':n<2?C[1]:C[0]);if(bord){x.fillStyle=C[0];x.globalAlpha=.45;x.fillRect(X*cp,Y*cp,cp,cp);x.globalAlpha=1;}}
 // redraw what sits on land: peaks, river, roads, towns (v38 drew them under the old land)
 _wOverlay(x,cp,at);};})(drawMap);
function _wOverlay(x,cp,at){const P=(X,Y,col,w=1,h=1)=>{x.fillStyle=col;x.fillRect(X*cp,Y*cp,w*cp,h*cp);};
 const peak=(X,Y)=>{const gx=Math.round(X/4),gy=Math.round((Y-280)/4);P(gx,gy,'#e8e4d8');P(gx-1,gy+1,'#a8a498');P(gx,gy+1,'#8a867a');P(gx+1,gy+1,'#5a564c');};


 const line=(pts,col)=>{let k=0;for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2;for(let j=0;j<n;j++)if((k++)%4<3)P(Math.round((x0+(x1-x0)*j/n)*2),Math.round((y0+(y1-y0)*j/n)*2),col);}};
 for(const [a,b,pts] of MAPWAY){if(!REGIONS[a]||!REGIONS[b]||hiddenR(a)||hiddenR(b))continue;line([[REGIONS[a].x,REGIONS[a].y],...pts,[REGIONS[b].x,REGIONS[b].y]],'#e0d4b4');}
 const R=k=>[REGIONS[k].x,REGIONS[k].y];
 if(0)line([R('pritz'),[WX(690),WY(790)],[WX(770),WY(850)],R('bayam')],'#a8d0f0');
 if(0)line([R('bayam'),[WX(930),WY(850)],[WX(1000),WY(760)],R('sea')],'#a8d0f0');
 for(const [n,X,Y] of MAPTOWNS)P(Math.round(X*2),Math.round(Y*2),'#f0e6cc');
 const T=(t,X,Y,size,col)=>{x.font=`${Math.round(cp*size)}px Georgia,serif`;x.fillStyle=col;x.textAlign='center';x.fillText(t,X/4*cp,(Y-280)/4*cp);};
 T('FEYSAC',520,440,6,'#e0f0e4');T('INTIS',290,640,6,'#f0eec0');T('LOEN',560,760,5,'#f4e8cc');T('FEYNAPOTTER',420,875,4.4,'#ffe0c0');T('BALAM',760,1215,6,'#e0f0c0');}
// region buttons: plaques with a pin, not circles
(function(){const s=document.createElement('style');s.textContent=`
#maplayer .node{transform:translate(-50%,calc(-100% - 3px))!important;display:flex;flex-direction:column;align-items:center;cursor:pointer;transform-origin:50% 100%!important}
#maplayer .node .dot{display:none!important}
#maplayer .node .lab{position:static!important;transform:none!important;margin:0!important;background:#16141ce8;border:1px solid #5a5464;padding:2px 8px;font-size:11px;line-height:1.3;color:#e8e2d4;white-space:nowrap;box-shadow:0 2px 6px #000a;transition:border-color .12s,background .12s}
#maplayer .node::after{content:'';width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid #5a5464}
#maplayer .node:hover .lab{border-color:#c9a24a;background:#221e28}#maplayer .node:hover::after{border-top-color:#c9a24a}
#maplayer .node.here .lab{border-color:#c9a24a;color:#e0c870}#maplayer .node.here::after{border-top-color:#c9a24a}
#maplayer .node.sel .lab{background:#2a2430}
#maplayer .node.mini .lab{font-size:0;padding:3px;width:6px;height:6px;border-radius:0;transform:rotate(45deg)!important}
#maplayer .node.mini::after{display:none}
#maplayer .wgone{visibility:hidden}`;document.head.appendChild(s);})();
// keep labels from overlapping: current place first, then the rest; towns hide, regions shrink to a pin
function mapDeclutter(){const l=$('maplayer');if(!l)return;const kids=[...l.children].filter(e=>e.tagName!=='CANVAS');
 kids.forEach(e=>{e.classList.remove('mini','wgone');});
 const nodes=kids.filter(e=>e.classList.contains('node')),towns=kids.filter(e=>!e.classList.contains('node'));
 const pr=e=>e.classList.contains('here')?0:(e.getAttribute('onclick')||'').includes(`'${MAPSEL}'`)?1:2;nodes.sort((a,b)=>pr(a)-pr(b));
 const placed=[],hit=r=>placed.some(q=>r.left<q.right+2&&r.right>q.left-2&&r.top<q.bottom+2&&r.bottom>q.top-2);
 for(const e of nodes){if(pr(e)===1)e.classList.add('sel');const r=e.getBoundingClientRect();if(hit(r)){e.classList.add('mini');placed.push(e.getBoundingClientRect());}else placed.push(r);}
 for(const e of towns){const r=e.getBoundingClientRect();if(hit(r))e.classList.add('wgone');else placed.push(r);}}
const _mapApply39=mapApply;mapApply=function(){_mapApply39();try{mapDeclutter();}catch(e){}};

// ===== v40: bigger map, flat country colours, no stray enclaves =====
(function(){const s=document.createElement('style');s.textContent=`#mapwrap{max-width:none!important;flex:1 1 auto!important}div:has(>#mapwrap){flex-wrap:nowrap}div:has(>#mapwrap)>:not(#mapwrap){flex:0 0 270px!important;width:270px!important}`;document.head.appendChild(s);})();
// merge small inland patches into the country around them; keep islands and the labelled small states
(function(){const g=WGRID,seen=new Uint8Array(GW*GH),KEEP={lenburg:1,masin:1,segar:1};
 const comps=[];for(let i=0;i<g.length;i++){if(!g[i]||seen[i])continue;const v=g[i],st=[i],c=[];seen[i]=1;let sea=0,nb={};
  while(st.length){const j=st.pop();c.push(j);const x=j%GW,y=(j/GW)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=GW||Y>=GH)continue;const k=Y*GW+X;
   if(!g[k]){sea++;continue;}if(g[k]!==v){nb[g[k]]=(nb[g[k]]||0)+1;continue;}if(!seen[k]){seen[k]=1;st.push(k);}}}
  comps.push({v,c,nb});}
 const biggest={};for(const C of comps)if(!biggest[C.v]||C.c.length>biggest[C.v].c.length)biggest[C.v]=C;
 for(const C of comps){const ns=Object.entries(C.nb);if(!ns.length)continue;          // an island on its own: keep
  const small=C.c.length<260&&!(KEEP[C.v]&&biggest[C.v]===C);if(!small)continue;
  const to=ns.sort((a,b)=>b[1]-a[1])[0][0];for(const j of C.c)g[j]=to;}})();

// ===== v41: clean country patches, labels for the small states =====
(function(){const g=WGRID,N=[[1,0],[-1,0],[0,1],[0,-1]];
 const comps=sameFn=>{const seen=new Uint8Array(GW*GH),out=[];for(let i=0;i<g.length;i++){if(!g[i]||seen[i])continue;const st=[i],c=[],nb={};seen[i]=1;
  while(st.length){const j=st.pop();c.push(j);const x=j%GW,y=(j/GW)|0;for(const [dx,dy] of N){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=GW||Y>=GH)continue;const k=Y*GW+X;if(!g[k])continue;
   if(!sameFn(g[k],g[i])){nb[g[k]]=(nb[g[k]]||0)+1;continue;}if(!seen[k]){seen[k]=1;st.push(k);}}}out.push({v:g[i],c,nb});}return out;};
 // islands and small landmasses: one colour each
 for(const L of comps(()=>true))if(L.c.length<400){const cnt={};for(const j of L.c)cnt[g[j]]=(cnt[g[j]]||0)+1;const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0][0];
  const v=top==='feysac'||top==='sonia'?top:(L.c.length>200?top:'isle');for(const j of L.c)g[j]=v;}
 // inland patches: merge into the neighbour until nothing small is left (the named small states keep their main piece)
 for(let pass=0;pass<12;pass++){const cs=comps((a,b)=>a===b),big={};for(const C of cs)if(!big[C.v]||C.c.length>big[C.v].c.length)big[C.v]=C;let ch=0;
  for(const C of cs){const ns=Object.entries(C.nb);if(!ns.length)continue;if(C.c.length>=260)continue;if((C.v==='lenburg'||C.v==='masin'||C.v==='segar')&&big[C.v]===C)continue;
   const to=ns.sort((a,b)=>b[1]-a[1])[0][0];for(const j of C.c)g[j]=to;ch=1;}if(!ch)break;}
 const cen={};const cs=comps((a,b)=>a===b);for(const C of cs){if(!cen[C.v]||C.c.length>cen[C.v].n){let sx=0,sy=0;for(const j of C.c){sx+=j%GW;sy+=(j/GW)|0;}cen[C.v]={n:C.c.length,x:sx/C.c.length,y:sy/C.c.length};}}
 window.WCEN=cen;})();
const _wOverlay41=_wOverlay;_wOverlay=function(x,cp,at){_wOverlay41(x,cp,at);x.textAlign='center';x.font=`${Math.round(cp*2.6)}px Georgia,serif`;x.fillStyle='#f0e6d8';
 for(const [k,n] of [['lenburg','Lenburg'],['masin','Masin'],['segar','Segar']]){const c=WCEN[k];if(c)x.fillText(n,(c.x+.5)*cp,(c.y+1)*cp);}};

// ===== v42: map names as crisp text over the map, not pixels =====
drawMap=(function(_d){return function(id){const c=$(id);if(!c)return _d(id);const x=c.getContext('2d'),ft=x.fillText;x.fillText=function(){};try{_d(id);}finally{x.fillText=ft;}};})(drawMap);
function wLabels(){const L=[];const sea=(t,X,Y,sz)=>L.push({t,x:WX(X),y:WY(Y),k:'sea',sz});const land=(t,X,Y,sz)=>L.push({t,x:WX(X),y:WY(Y),k:'land',sz});
 sea('North Sea',880,320,17);sea('Fog Sea',80,640,17);sea('Sonia Sea',1080,560,17);sea('Berserk Sea',640,1075,19);sea('Abyss Maelstrom',790,405,11);
 sea('Sea of Beluga Whales',1100,800,10);sea('Midseashire',520,585,11);sea('Rorsted Archipelago',860,870,10);
 land('FEYSAC',520,440,18);land('INTIS',290,640,18);land('LOEN',560,760,16);land('FEYNAPOTTER',420,875,14);land('BALAM',760,1215,18);
 for(const [k,n] of [['lenburg','Lenburg'],['masin','Masin'],['segar','Segar']]){const c=WCEN&&WCEN[k];if(c)L.push({t:n,x:(c.x+.5)/2,y:(c.y+.5)/2,k:'land',sz:10});}
 return L.map(o=>`<div class="wlab ${o.k}" style="left:${o.x/MW*100}%;top:${o.y/MH*100}%;font-size:${o.sz}px">${o.t}</div>`).join('');}
(function(){const s=document.createElement('style');s.textContent=`#maplayer .wlab{position:absolute;transform:translate(-50%,-50%);pointer-events:none;white-space:nowrap;font-family:Georgia,serif;line-height:1;transform-origin:50% 50%}
#maplayer .wlab.sea{color:#9cc0e0;font-style:italic;text-shadow:0 1px 3px #0a1a2a}
#maplayer .wlab.land{color:#f2e8d4;letter-spacing:.08em;text-shadow:0 1px 3px #000,0 0 6px #0008}`;document.head.appendChild(s);})();
const _pMap42=pMap;pMap=function(){const h=_pMap42();return h.replace('<div id="maplayer" style="position:relative;transform-origin:0 0;will-change:transform">',m=>m+wLabels());};
// country names don't push towns around
mapDeclutter=(function(_m){return function(){const l=$('maplayer');if(!l)return;const w=[...l.querySelectorAll('.wlab')];w.forEach(e=>e.remove());try{_m();}finally{w.forEach(e=>l.appendChild(e));}};})(mapDeclutter);

// ===== v43: no route lines; everything but Loen greyed out (no content there yet) =====
drawMap=(function(_d){return function(id){const keep=MAPWAY.splice(0),xs={};for(const k in REGIONS){xs[k]=REGIONS[k].x;REGIONS[k].x=NaN;}try{_d(id);}finally{MAPWAY.push(...keep);for(const k in xs)REGIONS[k].x=xs[k];}
 const c=$(id);if(!c)return;const x=c.getContext('2d'),cp=c.width/GW,img=x.getImageData(0,0,c.width,c.height),d=img.data;
 for(let py=0;py<c.height;py++){const gy=Math.floor(py/cp);for(let px=0;px<c.width;px++){const gx=Math.floor(px/cp),v=WGRID[gy*GW+gx];if(!v||v==='loen'||wLive(gx,gy,v))continue;
  const i=(py*c.width+px)*4,l=d[i]*.3+d[i+1]*.59+d[i+2]*.11,g=l*.5+28;d[i]=g;d[i+1]=g;d[i+2]=g+4;}}
 x.putImageData(img,0,0);};})(drawMap);

// places with content keep their colour: the Rorsted islands (Bayam) and the Sonia Sea islands
function wLive(gx,gy,v){const X=gx*4,Y=280+gy*4;if(v==='sonia')return true;if(v!=='isle')return false;return (X>=700&&X<=1000&&Y>=830&&Y<=985)||(X>=1020&&X<=1185&&Y>=660&&Y<=880);}
(function(){const s=document.createElement('style');s.textContent=`#maplayer .wlab.land.grey{color:#9a96a0}`;document.head.appendChild(s);})();
wLabels=(function(_w){return function(){return _w().replace(/class="wlab land"([^>]*)>(?!LOEN<)/g,'class="wlab land grey"$1>');};})(wLabels);

// ===== v44: town dots belong to their names, no stray specks =====
// fill tiny pockets of 'sea' stranded inland
(function(){const g=WGRID,seen=new Uint8Array(GW*GH);for(let i=0;i<g.length;i++){if(g[i]||seen[i])continue;const st=[i],c=[];seen[i]=1;let edge=0;const nb={};
 while(st.length){const j=st.pop();c.push(j);const x=j%GW,y=(j/GW)|0;if(x===0||y===0||x===GW-1||y===GH-1)edge=1;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=GW||Y>=GH)continue;const k=Y*GW+X;
  if(g[k]){nb[g[k]]=(nb[g[k]]||0)+1;continue;}if(!seen[k]){seen[k]=1;st.push(k);}}}
 if(!edge&&c.length<12){const to=Object.entries(nb).sort((a,b)=>b[1]-a[1])[0];if(to)for(const j of c)g[j]=to[0];}}})();
// no town dots in the picture; each name carries its own dot
drawMap=(function(_d){return function(id){const keep=MAPTOWNS.splice(0);try{_d(id);}finally{MAPTOWNS.push(...keep);}};})(drawMap);
(function(){const s=document.createElement('style');s.textContent=`#maplayer>div:not(.node):not(.wlab){transform:translate(-4px,-50%)!important;display:flex;align-items:center;gap:5px}
#maplayer>div:not(.node):not(.wlab)::before{content:'';width:5px;height:5px;background:#f0e6cc;box-shadow:0 0 0 1px #0008;flex:none}`;document.head.appendChild(s);})();

// ===== v45: tidier Loen on the map =====
Object.assign(REGIONS.hornacis,{x:WX(468),y:WY(642)});
{const drop=['Constant','Enmat Harbor','Stoen','Winter County','Desi County','Awwa County','Conant City'];for(let i=MAPTOWNS.length-1;i>=0;i--)if(drop.includes(MAPTOWNS[i][0]))MAPTOWNS.splice(i,1);}

// ===== v46: DEMO — creature shading pass (does not change the game yet) =====
// works on the sprite's pixel blocks: calmer colours, one light from the top-left, rim light, dark outline like the humans
function shadeSprite(s){const B=PX,W=Math.ceil(s.w/B)+2,H=Math.ceil(s.h/B)+2;const sx=s.o.getContext('2d').getImageData(s.x0,s.y0,s.w,s.h).data;
 const cell=new Array(W*H).fill(null);
 for(let by=0;by<H-2;by++)for(let bx=0;bx<W-2;bx++){let r=0,g=0,b=0,n=0,hot=null;
  for(let y=by*B;y<Math.min(s.h,(by+1)*B);y++)for(let x=bx*B;x<Math.min(s.w,(bx+1)*B);x++){const i=(y*s.w+x)*4;if(sx[i+3]<128)continue;r+=sx[i];g+=sx[i+1];b+=sx[i+2];n++;
   const mx=Math.max(sx[i],sx[i+1],sx[i+2]),mn=Math.min(sx[i],sx[i+1],sx[i+2]);if(mx>200&&mx-mn>90)hot=[sx[i],sx[i+1],sx[i+2]];}
  if(n>B*B*.4)cell[(by+1)*W+bx+1]={c:[r/n,g/n,b/n],hot};}
 const at=(x,y)=>x<0||y<0||x>=W||y>=H?null:cell[y*W+x];
 // calmer colours: blend each block toward its neighbours (kills the procedural noise)
 let sm=cell;for(let pass=0;pass<3;pass++){const src=sm,A=(x,y)=>x<0||y<0||x>=W||y>=H?null:src[y*W+x];sm=src.map((c,i)=>{if(!c||c.hot)return c;const x=i%W,y=(i/W)|0;let r=c.c[0],g=c.c[1],b=c.c[2],n=1;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const o=A(x+dx,y+dy);if(o&&!o.hot){const d=Math.abs(o.c[0]-c.c[0])+Math.abs(o.c[1]-c.c[1])+Math.abs(o.c[2]-c.c[2]);if(d<110){r+=o.c[0];g+=o.c[1];b+=o.c[2];n++;}}}
  return {c:[r/n,g/n,b/n]};});}
 // bounds for the overall gradient
 sm=sm.map(c=>c&&!c.hot?{c:c.c.map(v=>Math.round(v/10)*10)}:c);
 let y0=H,y1=0;sm.forEach((c,i)=>{if(c){const y=(i/W)|0;y0=Math.min(y0,y);y1=Math.max(y1,y);}});
 const o=document.createElement('canvas');o.width=W*B;o.height=H*B;const x=o.getContext('2d');
 const put=(bx,by,col)=>{x.fillStyle=col;x.fillRect(bx*B,by*B,B,B);};
 // flat colour bands like the humans: shadow / base / light, chosen by distance to the top-left and bottom-right edges
 const dTL=(bx,by)=>{for(let r=1;r<=3;r++)if(!at(bx-r,by)||!at(bx,by-r))return r;return 9;},dBR=(bx,by)=>{for(let r=1;r<=3;r++)if(!at(bx+r,by)||!at(bx,by+r))return r;return 9;};
 for(let by=0;by<H;by++)for(let bx=0;bx<W;bx++){const c=sm[by*W+bx];
  if(!c){const n=[at(bx-1,by),at(bx+1,by),at(bx,by-1),at(bx,by+1)].find(Boolean);if(n){const [r,g,b]=(n.hot||n.c).map(v=>Math.round(v*.28+4));put(bx,by,`rgb(${r},${g},${b+3})`);}continue;}
  if(c.hot){put(bx,by,`rgb(${c.hot})`);continue;}
  const t=(by-y0)/Math.max(1,y1-y0),br=dBR(bx,by),tl=dTL(bx,by);
  let k=1;if(br===1)k=.72;else if(br===2||t>.82)k=.86;else if(tl===1&&br>2)k=1.13;
  const [r,g,b]=c.c.map(v=>Math.max(0,Math.min(255,Math.round(v*k))));put(bx,by,`rgb(${r},${g},${b})`);}
 return o;}
function shadeDemo(list){list=list||['wraith','spiriteater','evileye','paperdemon','bellkeeper','owl','hound','shadowh','squid','treant','marshm','mdragon','gemworm','spider'].filter(k=>MOBS[k]);
 let d=$('shdemo');if(d)d.remove();d=document.createElement('div');d.id='shdemo';
 d.style.cssText='position:fixed;inset:20px;z-index:300;background:#121016;border:1px solid #c9a24a;overflow:auto;padding:16px;font-family:Georgia,serif;color:#e8e2d4';
 d.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">Shading pass demo</b><button onclick="$('shdemo').remove()">Close</button></div>
 <p class="small">Left: now. Right: with the shading pass. The human on the far left is the reference.</p>
 <div id="shgrid" style="display:grid;grid-template-columns:repeat(auto-fill,280px);gap:14px;margin-top:10px"></div>`;document.body.appendChild(d);
 const grid=$('shgrid');const cell=(title,a,b)=>{const w=document.createElement('div');w.style.cssText='background:#1a1820;border:1px solid #2e2b36;padding:8px';
  w.innerHTML=`<div style="font-size:12px;margin-bottom:6px">${title}</div><div style="display:flex;gap:8px"></div>`;const row=w.lastChild;for(const [lab,cv] of [['now',a],['shaded',b]]){if(!cv)continue;const box=document.createElement('div');box.style.cssText='text-align:center;font-size:10px;color:#8d8697';
   const c=document.createElement('canvas');c.width=128;c.height=150;c.style.cssText='width:128px;height:150px;image-rendering:pixelated;background:#2a2d35;display:block';
   const x=c.getContext('2d');x.imageSmoothingEnabled=false;const f=Math.min(1,140/cv.height,120/cv.width);const s=f>=1?1:1/Math.ceil(1/f);const dw=cv.width*s,dh=cv.height*s;x.fillStyle='#1e2026';x.fillRect(0,144,128,6);x.drawImage(cv,Math.round((128-dw)/2),Math.round(144-dh),dw,dh);
   box.appendChild(c);box.append(lab);row.appendChild(box);}grid.appendChild(w);};
 // human reference
 const hu=document.createElement('canvas');hu.width=200;hu.height=260;onCanvas(hu,x=>{x.setTransform(1,0,0,1,0,0);person({...partyUnit(me(),0),x:100,y:250,flip:1},false);});cell('Reference: your character',hu,null);
 for(const k of list){const s=mobSprite(k);if(!s)continue;const a=document.createElement('canvas');a.width=s.w;a.height=s.h;a.getContext('2d').drawImage(s.o,s.x0,s.y0,s.w,s.h,0,0,s.w,s.h);cell(MOBS[k].n,a,shadeSprite(s));}}
// open the demo from the Bestiary
const _pIndex46=pIndex;pIndex=function(){const h=_pIndex46();return IDX==='foes'?h.replace('<div class="v33bar"><span class="small">Sort</span>','<div class="v33bar"><button onclick="shadeDemo()" style="margin-right:10px">Creature art demo</button><span class="small">Sort</span>'):h;};

// ===== v47: creature shading in fixed steps + redrawn spirits =====
// --- colour helpers (hex <-> hsl) ---
function hx2hsl(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(v=>v+v).join('');const r=parseInt(c.slice(0,2),16)/255,g=parseInt(c.slice(2,4),16)/255,b=parseInt(c.slice(4,6),16)/255;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return [h,s,l];}
function hsl2hx(h,s,l){h=((h%360)+360)%360;s=Math.max(0,Math.min(1,s));l=Math.max(0,Math.min(1,l));const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));
 return '#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');}
// shadows lean cool, lights lean warm; every colour gets the same visible gap between steps
const hueTo=(h,t,a)=>{let d=((t-h+540)%360)-180;return h+d*a;};
const CRAMP={};
const CDARK={};
function cRamp(c){if(CRAMP[c])return CRAMP[c];const [h,s,l0]=hx2hsl(c),dk=CDARK[c],l=dk?l0:Math.max(.24,Math.min(.68,l0)),k=dk?.45:1;
 return CRAMP[c]=[hsl2hx(hueTo(h,250,.18),s*.9+.04,l-.2*k),hsl2hx(hueTo(h,250,.08),s,l-.1*k),hsl2hx(h,s,l),hsl2hx(hueTo(h,45,.1),s*.95,l+.11*k),hsl2hx(h,s,l+.09*k)];}
// same as paintGrid, but: no edge wobble, no checker dither, fixed steps, soft tinted outline
function paintGridC(W,H,caps,o={}){
 const g=Array.from({length:H},()=>Array(W).fill(null)),own=Array.from({length:H},()=>Array(W).fill(null));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let best=null;const cx=x+.5,cy=y+.5;
  for(const q of caps){const ax=q.a[0],ay=q.a[1],dx=q.b[0]-ax,dy=q.b[1]-ay,l2=dx*dx+dy*dy||1,tt=Math.max(0,Math.min(1,((cx-ax)*dx+(cy-ay)*dy)/l2)),px=ax+dx*tt,py=ay+dy*tt,r=q.r0+(q.r1-q.r0)*tt;
   const d=Math.hypot(cx-px,cy-py)-r,z=q.z||0;
   if(d<0&&(!best||z>best.z||(z===best.z&&d<best.d)))best={z,d,q,nx:(cx-px)/Math.max(r,.5),ny:(cy-py)/Math.max(r,.5)};}
  if(!best||best.q.erase)continue;const q=best.q;own[y][x]=q.col;if(q.flat){g[y][x]=q.col;continue;}
  const R=cRamp(q.col),l=(-best.nx*.6-best.ny*.8)*.5+.5+(q.lit||0);
  const i=l<.2?0:l<.4?1:l<.72?2:l<.9?3:3;g[y][x]=R[i];}
 // a 1px light edge only where the body faces the top-left and open air
 const s0=g.map(r=>r.slice());
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const q=own[y][x];if(!q||!s0[y][x])continue;if(!(s0[y-1]||[])[x]&&!s0[y][x-1]&&s0[y][x]!==q)g[y][x]=cRamp(q)[4];}
 const put=(x,y,c,free)=>{x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<W&&y<H&&(free||g[y][x]))g[y][x]=c;};
 for(const L of o.lines||[]){const [x0,y0,x1,y1,c,free]=L,n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)put(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,free);}
 for(const D of o.dots||[])put(D[0],D[1],D[2],1);
 // soft outline: a very dark tone of the colour next to it, not flat black
 const s=g.map(r=>r.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(s[y][x])continue;let nb=null;
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const v=(s[y+b]||[])[x+a];if(v){nb=(own[y+b]||[])[x+a]||v;break;}}
  if(nb){const [h,sa]=hx2hsl(nb);g[y][x]=hsl2hx(hueTo(h,250,.2),Math.min(.5,sa),.07);}}
 return g;}
const SPIRITM=['wraith','eye','paper','scroll','drowned','sleeper','shepherd','bellghost'];const OLDSPRITE=sprite,OLDWRAITH=MODELS.wraith;
// all creatures use the cleaner painter (people are drawn elsewhere and stay as they are)
sprite=function(u,f){const key=['C',u.model,u.col,u.eyec,u.horn,u.bill,u.big,u.legs,u.shell,u.candles,u.v,u.face,u.brain,u.kind,f].join('|');if(SPR[key])return SPR[key];
 if(!SPIRITM.includes(u.model))return OLDSPRITE(u,f);const d=MODELS[u.model](u,f),g=paintGridC(d.w,d.h,d.c,{lines:d.lines,dots:d.dots});return SPR[key]={d,n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};

// ---------------- spirits ----------------
const SHROUD=c=>shade(c,-.28);
// hooded ghost: real hood edge, shoulders, reaching clawed arms, torn hem
MODELS.wraith=(u,f)=>{const col=u.col,dk=SHROUD(col),void_='#08070c',c=[];
 c.push(Cp([14,9],[15,10],4.8,4.8,col,{z:2}));                          // hood
 c.push(Cp([12,3],[14,5],1.4,2.6,col,{z:2}));                           // hood peak
 c.push(Cp([12,11],[12,11],3.2,3.4,void_,{z:3,flat:1}));                // face in shadow
 c.push(Cp([15,16],[15,28],5,6.5,col,{z:0}));                             // robe
 c.push(Cp([11,15],[19,15],2.6,2.6,col,{z:1}));                          // shoulders
 c.push(Cp([9,17],[3,22+f],2.2,1.5,col,{z:3}),Cp([19,17],[23,23-f],1.8,1.2,dk,{z:-1})); // arms
 for(let i=0;i<5;i++){const x=10+i*2.4,len=33+(i%2?2:0)+(i===2?1:0);c.push(Cp([x,28],[x+(f?1:-1)*(i%2?.8:-.8),len],1.7,.5,i%2?dk:col,{z:i%2?-1:0}));}
 const dots=[[10,11,u.eyec],[13,11,u.eyec],[2,23+f,BONE],[1,22+f,BONE],[3,24+f,BONE]];
 const lines=[[15,17,15,27,dk],[18,18,19,27,dk]];
 if(u.kind==='chain')lines.push([7,20,22,24,'#6a6a72'],[6,26,22,29,'#6a6a72']);
 if(u.kind==='skin'){c.push(Cp([17,12],[22,26],2.4,3.2,'#c8a890',{z:4}));lines.push([19,15,20,24,'#8a6050'],[21,18,21,25,'#8a6050']);}
 if(u.kind==='book')c.push(Cp([5,22+f],[8,22+f],2,2.2,'#5a3a28',{z:4,flat:1}));
 return {w:30,h:37,lift:5,c,lines,dots};};
// floating evil eye: a great eyeball trailing nerves
MODELS.eye=(u,f)=>{const col=u.col,c=[Cp([14,12],[14,12],8.5,8.5,col),Cp([10,12],[10,12],5,5.2,'#e6dccb',{z:1}),Cp([8,12],[8,12],2.8,2.8,u.eyec,{z:2,flat:1})];
 for(let i=0;i<3;i++){const x=11+i*4;c.push(Cp([x,20],[x+(i%2?2:-2)*(f?1:-1),27+(i%2)*3],.7,.25,shade(col,.1),{z:-1}));}
 return {w:28,h:33,lift:9,c,lines:[[6,8,4,6,'#a03040'],[12,17,13,19,'#a03040'],[14,8,16,6,'#a03040']],dots:[[7,12,OUT],[8,12,OUT],[7,13,OUT],[8,11,'#ffffff']]};};
// paper demon: a cut-out paper figure with folds and a single drawn eye
MODELS.paper=(u,f)=>{const col=u.col,dk=shade(col,-.2),c=[];
 c.push(Cp([13,6],[13,6],4.2,4.2,col,{z:2,flat:0}));
 c.push(Cp([10,12],[16,12],2.2,2.2,col,{z:1}),Cp([12,13],[14,27],4,5.5,col));
 c.push(Cp([9,13],[3,17+f],1.2,.8,col,{z:3}),Cp([17,13],[23,18-f],1.2,.8,dk,{z:-1}));
 c.push(Cp([10,27],[8,34],1.6,1,col),Cp([16,27],[18,34],1.6,1,dk));
 const lines=[[13,10,13,30,dk],[9,18,17,20,dk],[9,24,17,22,dk],[10,4,16,8,dk]];
 for(let x=7;x<=19;x+=3)lines.push([x,31,x+1,33,'#08070c',1]);
 return {w:26,h:36,lift:3,c,lines,dots:[[11,6,'#08070c'],[12,6,'#08070c'],[12,5,u.eyec==='#202020'?'#a01010':u.eyec],[10,7,'#08070c'],[13,7,'#08070c']]};};
// human-skin scroll: a half-unrolled scroll that hangs in the air, with an eye drawn on it
MODELS.scroll=(u,f)=>{const col=u.col,wd='#5a3a28',c=[Cp([4,5],[24,5],1.8,1.8,wd,{z:2}),Cp([6,6],[22,6],.1,.1,col),Cp([7,6],[21,28],6.5,6.5,col,{flat:0}),Cp([5,29+f],[23,29+f],2,2,wd,{z:2})];
 c[2]=Cp([14,8],[14,26],7,7,col);
 return {w:28,h:33,lift:8,c,lines:[[9,12,19,12,shade(col,-.3)],[9,22,19,22,shade(col,-.3)],[10,15,10,19,shade(col,-.3)],[18,15,18,19,shade(col,-.3)]],
  dots:[[13,17,u.eyec],[14,17,u.eyec],[15,17,u.eyec],[14,16,OUT],[14,18,OUT],[12,17,shade(col,-.4)],[16,17,shade(col,-.4)]]};};
// drowned sailor: a bloated body in a sailor's coat, weed hanging off it
MODELS.drowned=(u,f)=>{const col=u.col,coat='#24384a',weed='#3a5a2a',c=[];
 c.push(Cp([13,8],[13,9],4.2,4.4,col,{z:2}),Cp([9,4],[17,4],1.6,1,'#1a2632',{z:3}));
 c.push(Cp([13,15],[13,25],5,5.4,coat),Cp([7,15],[3,24+f],2,1.7,col,{z:3}),Cp([19,15],[22,24-f],2,1.7,shade(coat,-.1),{z:-1}));
 c.push(Cp([10,29],[9,38],2.2,1.8,coat),Cp([16,29],[17,38],2.2,1.8,shade(coat,-.1)));
 c.push(Cp([16,6],[19,14],.8,.5,weed,{z:4}),Cp([8,18],[6,27],.8,.5,weed,{z:4}),Cp([16,22],[18,30],.8,.5,weed,{z:4}));
 return {w:26,h:40,lift:0,c,lines:[[13,16,13,28,'#d8d0b8']],dots:[[11,8,u.eyec],[14,8,u.eyec],[12,11,OUT],[13,11,OUT],[9,20,'#c9a24a'],[9,24,'#c9a24a']]};};
// deep-sleeper: a long wrapped body floating on its back, skull head
MODELS.sleeper=(u,f)=>{const col=u.col,dk=shade(col,-.22),c=[Cp([9,14],[33,15],3.6,3.2,col),Cp([5,13],[5,13],3.6,3.6,BONE,{z:1})];
 const lines=[];for(let x=11;x<=31;x+=4)lines.push([x,10,x-2,19,dk]);
 for(let i=0;i<3;i++)c.push(Cp([14+i*7,18],[15+i*7+(f?1:-1),21+i%2],.5,.2,shade(col,.15),{z:-1}));
 return {w:38,h:27,lift:10,c,lines,dots:[[4,12,OUT],[6,12,OUT],[4,13,u.eyec],[6,13,u.eyec],[5,15,OUT]]};};
// rotten shepherd: a hunched robed figure with a crook, fungus on the back
MODELS.shepherd=(u,f)=>{const col=u.col,dk=shade(col,-.25),c=[];
 c.push(Cp([11,9],[13,11],4.4,4.6,col,{z:2}),Cp([10,11],[10,11],2.6,2.6,'#08070c',{z:3,flat:1}));
 c.push(Cp([15,14],[16,30],4.6,6,col),Cp([20,13],[23,20],3,2.5,col,{z:1}));
 c.push(Cp([10,16],[5,22+f],2,1.5,col,{z:4}));
 for(let i=0;i<4;i++)c.push(Cp([19+i%2*3,12+i*3],[19+i%2*3,12+i*3],1.4,1.4,'#a8c060',{z:3}));
 return {w:28,h:38,lift:0,c,lines:[[4,6,4,37,'#5a4028',1],[4,6,7,3,'#5a4028',1],[7,3,9,5,'#5a4028',1]],dots:[[9,11,u.eyec],[11,11,u.eyec]]};};
// the Bell-Keeper: a tall grey choir robe holding a great bell, chains trailing
MODELS.bellghost=(u,f)=>{const col=u.col,dk=SHROUD(col),brass='#a8843a',c=[];
 c.push(Cp([18,9],[19,10],6.4,6.4,col,{z:2}),Cp([16,3],[18,5],1.6,3,col,{z:2}),Cp([16,11],[16,11],3.8,4,'#08070c',{z:3,flat:1}));
 c.push(Cp([19,18],[19,38],7,9,col),Cp([13,17],[25,17],3.4,3.4,col,{z:1}));
 c.push(Cp([11,20],[6,27],2.4,1.8,col,{z:4}),Cp([5,27],[5,27],1.6,1.6,BONE,{z:5}));
 c.push(Cp([5,30],[5,36],3,5,brass,{z:5}),Cp([5,28],[5,28],1.4,1.4,brass,{z:5}));
 for(let i=0;i<6;i++){const x=9+i*3.4;c.push(Cp([x,38],[x+(f?1:-1)*(i%2?.8:-.8),44+(i%2)*2],2,.6,i%2?dk:col,{z:i%2?-1:0}));}
 return {w:38,h:47,lift:4,c,lines:[[2,37,8,37,shade(brass,-.4)],[19,20,19,37,dk],[23,21,24,37,dk],[25,24,34,34,'#6a6a72'],[26,30,33,40,'#6a6a72']],
  dots:[[14,11,u.eyec],[17,11,u.eyec],[5,38,'#08070c']]};};
// the ghost models fade slightly, like the wraith always has
drawModel=(function(_d){return function(u,sil){const g=['eye','paper','scroll','sleeper','bellghost'].includes(u.model)&&!sil;if(g){CX.save();CX.globalAlpha*=.92;}try{return _d(u,sil);}finally{if(g)CX.restore();}};})(drawModel);

// who gets which body
const OLDLOOK={};(function(){const set=(id,model,extra)=>{const M=MOBS[id];if(!M||!M.look)return;OLDLOOK[id]=M.look;M.look={...M.look,model,...(extra||{})};delete M.look.big;};
 set('evileye','eye');set('spiriteye','eye');
 set('paperdemon','paper',{eyec:'#a01010'});set('skinscroll','scroll');
 set('drowned','drowned');set('deepsleeper','sleeper');set('rotshepherd','shepherd');set('bellkeeper','bellghost');
 set('ancientwraith','wraith',{kind:'chain'});set('skinshadow','wraith',{kind:'skin'});set('libshade','wraith',{kind:'book'});
 for(const k in MOBPV)delete MOBPV[k];})();
// demo: old sprite and body on the left, the new one on the right
function snapMob(k){const s=mobSprite(k);if(!s)return null;const a=document.createElement('canvas');a.width=s.w;a.height=s.h;a.getContext('2d').drawImage(s.o,s.x0,s.y0,s.w,s.h,0,0,s.w,s.h);return a;}
shadeDemo=function(){const list=['wraith','spiriteater','restless','ancientwraith','skinshadow','libshade','evileye','spiriteye','paperdemon','skinscroll','drowned','deepsleeper','rotshepherd','bellkeeper','owl','hound','squid','marshm'].filter(k=>MOBS[k]);
 const NEW=sprite,cur={};for(const k in OLDLOOK){cur[k]=MOBS[k].look;MOBS[k].look=OLDLOOK[k];}sprite=OLDSPRITE;const NW=MODELS.wraith;MODELS.wraith=OLDWRAITH;for(const k in MOBPV)delete MOBPV[k];
 const old={};try{for(const k of list)old[k]=snapMob(k);}finally{sprite=NEW;MODELS.wraith=NW;for(const k in cur)MOBS[k].look=cur[k];for(const k in MOBPV)delete MOBPV[k];}
 let d=$('shdemo');if(d)d.remove();d=document.createElement('div');d.id='shdemo';
 d.style.cssText='position:fixed;inset:20px;z-index:300;background:#121016;border:1px solid #c9a24a;overflow:auto;padding:16px;font-family:Georgia,serif;color:#e8e2d4';
 d.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">Creature art: before and after</b><button onclick="$('shdemo').remove()">Close</button></div>
 <p class="small">Left: the old sprite. Right: what the game now shows.</p><div id="shgrid" style="display:grid;grid-template-columns:repeat(auto-fill,280px);gap:14px;margin-top:10px"></div>`;document.body.appendChild(d);
 const grid=$('shgrid');const cell=(title,pairs)=>{const w=document.createElement('div');w.style.cssText='background:#1a1820;border:1px solid #2e2b36;padding:8px';
  w.innerHTML=`<div style="font-size:12px;margin-bottom:6px">${title}</div><div style="display:flex;gap:8px"></div>`;const row=w.lastChild;for(const [lab,cv] of pairs){if(!cv)continue;const box=document.createElement('div');box.style.cssText='text-align:center;font-size:10px;color:#8d8697';
   const c=document.createElement('canvas');c.width=128;c.height=150;c.style.cssText='width:128px;height:150px;image-rendering:pixelated;background:#2a2d35;display:block';
   const x=c.getContext('2d');x.imageSmoothingEnabled=false;const f=Math.min(1,140/cv.height,120/cv.width);const s=f>=1?1:1/Math.ceil(1/f);const dw=cv.width*s,dh=cv.height*s;x.fillStyle='#1e2026';x.fillRect(0,144,128,6);x.drawImage(cv,Math.round((128-dw)/2),Math.round(144-dh),dw,dh);
   box.appendChild(c);box.append(lab);row.appendChild(box);}grid.appendChild(w);};
 const hu=document.createElement('canvas');hu.width=200;hu.height=260;onCanvas(hu,x=>{x.setTransform(1,0,0,1,0,0);person({...partyUnit(me(),0),x:100,y:250,flip:1},false);});cell('Reference: your character',[['human',hu]]);
 for(const k of list)cell(MOBS[k].n,[['before',old[k]],['now',snapMob(k)]]);};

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

// ===== v49: Grave Warden taken 1:1 from the concept sheet's idle frame =====
const WARDENPX={"pal": ["#b8b2d4", "#2d2a3e", "#6f6893", "#676246", "#948eb0", "#49436a", "#2a263e", "#010103", "#1e1818", "#0a071f", "#1b172f", "#0b0912", "#17142a", "#2a2640", "#050408"], "rows": ["...........lllllll.........", "...........lllllll.........", "..........llnnnnlll........", "..........llnnnnmll........", "..........llbbnllll........", "..........lllllllllll......", ".........llllllbbblll......", "........llbbbbbbbblll......", "........llllllllllll.......", "..........laaaaaall........", "..........laoaaoall........", "..........laoaaoall........", ".........llbeeeebl...ll....", "........lllllccfll..lll....", ".......llllllffllmm.llll...", "......llllllfccblmmmnnlll..", "......llmmmlfcflmmmnnnlll..", "......llmmmbffmllmmmnllll..", "......llmmmffffllmmmlllll..", ".......llllffcclmmmlllmml..", ".......llllfccclmmllllmmll.", "...llllllllfccflllllllmmll.", "...llllllllfccflllllllmmml.", "...lllllllmlcflllllllllmmml", "....llllllmlffmlllmllllmmml", "...lllllmmmbddlllmmmlllmmmm", "...lllllmmlldbllmmmmlllmmmm", "...lllllmmllllllmmmmllmmmmm", "...lllllmmlllllmmmmmllmmmmm", "...lllllmmlllllmmmmmlllmmmm", ".....llmmllllllmmmmmlllbbmm", "......lmmllllllmmmmmllfcecf", "......lmmllllllmmmmmllflecf", ".....llmmllllllmmmmmmllfblm", ".....llmmllllllmmmmmmmllllm", ".....lmmlllllllmmmmmmmlllll", ".....lmmlllllllmmmmmmmlllll", ".....lmmlllllllmmmmmmmlllll", "....llmmlllllllmmmmmmmlllll", "....lmmmlllllllmmmmmmmmllll", "....lmmmlllllllmmmmmmmmllll", "....lmmmlllllllmmmmmmmmllll", "...llmmmlllllllmmmmmmmmllll", "mmllmmmmlllllllmmmmmmmmmlll", "mmllmmmmlllllllmmllmmmmmlll", "mmmmmmmmlllllllmmllmmmmmlll", "mmllllmllllllllllllmmllllll", "mmllllllllllllllllllllllmll", "mmllmmmllllllllllllllllllll", "mmmmmmmllllllllllllllllmmml", "mmmmmllllllllllllllllllllmm"]};
const _sprite49=sprite;sprite=function(u,f){if(u.model!=='wardenpx')return _sprite49(u,f);const key='WPX';if(SPR[key])return SPR[key];
 const P=WARDENPX.pal,R=WARDENPX.rows,ch='abcdefghijklmnop',g=R.map(r=>[...r].map(c=>c==='.'?null:P[ch.indexOf(c)]));
 return SPR[key]={d:{w:R[0].length,h:R.length,lift:0,c:[]},n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};
MODELS.wardenpx=()=>({w:WARDENPX.rows[0].length,h:WARDENPX.rows.length,lift:0,c:[]});
if(MOBS.warden)MOBS.warden.look={hound:1,model:'wardenpx',col:'#14131a',eyec:'#aba9b5'};
for(const k in MOBPV)delete MOBPV[k];

// ===== v50: Grave Warden attack frame (Eternal Chains pose from the concept sheet) =====
const WARDENATK={"pal": ["#0b0912", "#17142a", "#2a2640", "#5a5578", "#948eb0", "#c8c2e4", "#b8b2d4", "#a08a48"], "rows": ["............................................eeee...............", "...........................................e..ee...............", "..........................................ee...e...ee..........", "...................................................ee..........", "...................................................eeeee.......", "...............................................................", "......................................................e.e......", "......................................................e.ee.....", "......................................................ee.e.....", ".......................................................eee.....", "........................................................ee.....", ".........................................................ee....", "...............................................................", ".........................................................e..e..", "...................................bbaab.................ee.e..", "............................cc....babbbbb.................eee..", "...........................cbabcccbabcccb..................e...", "...........................ccbabccbaabbab...................e..", "...........................cccaacccbbcbabddda.............eeee.", "...........................cbbbaaacccddccccab..............eeee", "........................baaaabbbbaaaccdcccbc...............ee.f", "....................aaaaaaaaaabcbaaeeecbabcc...............ee.f", ".................aaaabbbabcccbacbaaeffeebccc................ff.", "...............aaabcbbcbbbbccccccbabfffaabcc.................e.", ".............aaabbbbbbbcbbbbbbccbadcbbcaaabc...............eee.", "...........baabbbbbbbbbbbbbbaaccbbeedaaabcc................ff.e", "..........aabbbbbbbaaaaaaaaaabcbbddebaaaaac................eeee", ".........baabbbbbaaaabaaaaaaabbadeddaaaaaaa................effe", "........babbbbbabbbbaaaaaaaababddedcaaaaabc.................ee.", ".......babbbbaaabbbaaaaaaaabbcddddcaaaaaac...............e..ee.", "......aaaaaaaaabbbaaaaaaaabbcddddcaaaaabbc.............eeffff..", ".....baaaaaaaabbbbaaaaaabbbcddddcaaaaabbbb............ff.ffee..", "...cbaaaaaaaaabbbbaaaaabbbcccccaaaaaabbbbb............ff..ee...", "...caaaaaaaaabbbbaaaaabbcccbaaabaaaabbbbbbb.......eff.ffefe....", "..cbaaaaaaaaabbbbaaaabbccbbaabbbaaabbbccbba......fff...eff.....", "ccbaaaaaaaaaabbbaaaaabcccccccbbaaabaaccccbb...fff..efff........", "ccbaaababbaaabbbaaaacccccccbbbaaaadfecbcbade.feffe.fff.........", "cbaaabbbbbaaabbaaaacccccccbbbbaaaceffeacbad.feeefff............", "cbaaccccbaaabbaaaaccccccbabbbaaaadefeeabbbc...efff.............", "cbabcccccabbbaaaaccccccaaccbaaaaaacdbbbb.......................", "cbaccccccbbbaaaacccccbbbccbaaaaaaaaacc.........................", "cbaccccccccbbabccccccbccccaaaaabbbaabc.........................", "..bccccccccbabcccccccccccaaaaaabbbbbac.........................", "......cccccabccccbccccccaaaaaaaaabbbac.........................", ".......cccbbccccbbcccccbaaaaabcaabbbba.........................", ".......cccaccbbbbcccccbaaaaaaccaabbbba.........................", "........ccababbbbccccaaaaaaaacccabbbba.........................", "..........acbbbbbcccbaaaaaaacccabbbbb..........................", "..........bccbbbaccbaaaaaaabdcaabbbb...........................", "...........cccbbacaaaaaaaabdddabbbbc...........................", ".............ccaaaaaaaaaaccdddabbbb............................", ".............ccabbaaaaaaa....babbb.............................", ".............cbbbbaaaaaa.....abbb..............................", "...............ccaaaaab......abbc..............................", "...............cbaaaaac......bbcd.............................."]};
const _sprite50=sprite;sprite=function(u,f){if(u.model!=='wardenpx'||!CURMV)return _sprite50(u,f);
 const key='WPXA';if(SPR[key])return SPR[key];const P=WARDENATK.pal,R=WARDENATK.rows,ch='abcdefghijklmnop',g=R.map(r=>[...r].reverse().map(c=>c==='.'?null:P[ch.indexOf(c)]));
 return SPR[key]={d:{w:R[0].length,h:R.length,lift:0,c:[]},n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};

// ===== v51: Grave Warden attack: windup, lunge, live chain lash =====
// the chain is drawn live, so it's cut out of the lunge image (the hand stays)
WARDENATK.rows=WARDENATK.rows.map(r=>r.slice(0,43));delete SPR.WPXA;
const WCH={wind:.28,lash:.6};   // seconds: windup on the idle pose, then the lunge with the lash
const wPhase=()=>{if(!CURMV)return null;const now=performance.now()/1000;if(CURMV._t0==null)CURMV._t0=now;return now-CURMV._t0;};
const _sprite51=sprite;sprite=function(u,f){if(u.model==='wardenpx'&&CURMV&&CURMV.mv!=='chainlash'){const s=CURMV;CURMV=null;try{return _sprite51(u,f);}finally{CURMV=s;}}if(u.model==='wardenpx'&&CURMV){const e=wPhase();if(e<WCH.wind){const s=CURMV;CURMV=null;try{return _sprite51(u,f);}finally{CURMV=s;}}}return _sprite51(u,f);};
function wChain(u){const e=wPhase();if(e==null||e<WCH.wind)return;const pc=(e-WCH.wind)/WCH.lash;if(pc>1)return;
 const ext=pc<.35?pc/.35:pc<.6?1:1-(pc-.6)/.4;if(ext<=0)return;
 const p=PX,ps=pose(u),R=WARDENATK.rows,w=R[0].length,h=R.length,x=Math.round((u.x+(ps.ox||0))/p)*p,X0=x-Math.floor(w/2)*p,Y0=u.y-h*p;
 const hx=X0+(w-1-35)*p,hy=Y0+37*p;
 const foes=Object.values(U).filter(v=>v&&v!==u&&typeof v.x==='number'&&v.x<u.x-60&&!v.dead);
 for(const [fi,tg] of (foes.length?foes:[null]).entries()){
 const ex=tg?tg.x+30:hx-380,ey=tg?tg.y-(tg.hh||200)*.55:hy-40,cx=(hx+ex)/2,cy=Math.min(hy,ey)-110-fi*25;
 const n=Math.max(6,Math.round(Math.hypot(ex-hx,ey-hy)/(p*2))),m=Math.round(n*ext);let lx,ly;
 for(let i=0;i<=m;i++){const s=i/n,a=(1-s)*(1-s),b=2*(1-s)*s,c=s*s,X=Math.round((a*hx+b*cx+c*ex)/p)*p,Y=Math.round((a*hy+b*cy+c*ey)/p)*p;
  if(i%2){rect(X,Y,p*2,p,'#c8c2e4');rect(X,Y+p,p*2,p,'#5a5578');}else{rect(X,Y-p,p,p*2,'#948eb0');rect(X+p,Y-p,p,p*2,'#2a2640');}lx=X;ly=Y;}
 if(lx!=null){rect(lx-p,ly-p,p*3,p*3,'#e8e4f8');rect(lx,ly,p,p,'#5a5578');
  if(ext>=.98)for(let k=0;k<8;k++){const a=k/8*6.283,r=p*(3+((performance.now()/50)|0)%2);rect(Math.round((lx+Math.cos(a)*r)/p)*p,Math.round((ly+Math.sin(a)*r)/p)*p,p,p,'#c8c2e4');}}}}
// Eternal Chains: a rare lash at the whole party's Mind
MOVES.chainlash={n:'Eternal Chains',g:'⛓☾',el:'mind',m:1.5,all:1,d:'Chains of the grave lash every foe at once, tearing at the mind.'};
const _enemyAct51=enemyAct;enemyAct=async function(k){const e=B.E[k],u=U[k];
 if(e&&u&&u.model==='wardenpx'&&e.q&&e.q.length){if(e.q[0]==='chainlash'&&e._lastLash)e.q[0]='strike';
  else if(e.q[0]!=='chainlash'&&!e._lastLash&&Math.random()<.14)e.q[0]='chainlash';e._lastLash=e.q[0]==='chainlash';}
 return await _enemyAct51(k);};
drawModel=(function(_d){return function(u,sil){const r=_d(u,sil);if(u&&u.model==='wardenpx'&&CURMV&&CURMV.mv==='chainlash'&&!sil)try{wChain(u);}catch(e){artErr(e);}return r;};})(drawModel);

// ===== v52: Tingen bank =====
// account money is safe from defeat, fleeing and robbery. ordinary shops in a town with a branch take it
// directly (cash first, then the account). Beyonder dealings stay cash only.
const BANKT=[{cap:25,up:0},{cap:50,up:5},{cap:100,up:10},{cap:250,up:25},{cap:1000,up:100}];   // pounds
const BANK_OPEN=5,BANK_FEE=.01,BANK_TOWNS=['tingen'],BANK_TABS=['shop','apoth','train'];
const bankHere=()=>BANK_TOWNS.includes(G.region);
const bankCap=()=>G.bank?BANKT[G.bank.tier].cap*PND:0;
const bankBal=()=>G.bank?G.bank.bal:0;
// buildings: Tingen gets the bank
const _townB52=townBuildings;townBuildings=function(){const b=_townB52();if(bankHere())b.push({id:'bank',n:'Loen Savings Bank',sign:'BANK',col:'#4a4636',roof:'#24221a',awn:['#6a5a2a','#d8ccb0'],go:"page('bank')"});return b;};
function pBank(){const B_=G.bank,back=`<button onclick="page('town')" style="margin-left:10px">Back to town</button>`;
 const head=`<h2>Loen Savings Bank</h2><p class="small"><i>Brass rails, a ticking clock, and a clerk who counts twice.</i>${back}</p>`;
 if(!B_)return head+`<div class="box" style="max-width:560px"><p>Money in an account is safe if you lose a fight, flee, or get robbed. Ordinary shops in Tingen take it directly.</p>
  <p class="small">Beyonder gatherings, the black market and private deals are <b>cash only</b>. Withdrawals cost ${BANK_FEE*100}%.</p>
  <p>Opening an account costs ${cash(BANK_OPEN*PND)}. Starting limit ${cash(BANKT[0].cap*PND)}.</p>
  <button ${can(BANK_OPEN*PND)?'':'disabled'} onclick="bankOpen()">Open an account</button> <span class="small">You carry ${cash(G.money)}</span></div>`;
 const cap=bankCap(),room=Math.max(0,cap-B_.bal),nx=BANKT[B_.tier+1];
 const amt=(fn,lbl,max)=>`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><b style="width:86px">${lbl}</b>${[1,5,25].map(p=>`<button ${max>=p*PND?'':'disabled'} onclick="${fn}(${p*PND})">${cash(p*PND)}</button>`).join('')}<button ${max>0?'':'disabled'} onclick="${fn}(${max})">All (${cash(max)})</button></div>`;
 return head+`<div class="box" style="max-width:620px;display:grid;gap:12px">
  <div style="display:flex;gap:28px"><div><span class="small">In your account</span><br><b style="font-size:20px">${cash(B_.bal)}</b> <span class="small">of ${cash(cap)}</span></div><div><span class="small">You carry</span><br><b style="font-size:20px">${cash(G.money)}</b></div></div>
  <div style="height:6px;background:#2a2630;border-radius:3px"><div style="height:6px;width:${Math.min(100,B_.bal/cap*100)}%;background:#c9a24a;border-radius:3px"></div></div>
  ${amt('bankDep','Deposit',Math.min(G.money,room))}
  ${amt('bankWd','Withdraw',B_.bal)}
  <p class="small" style="margin:0">Withdrawals cost ${BANK_FEE*100}%. Paying at a Tingen shop straight from the account is free.</p>
  <div style="border-top:1px solid #2e2b36;padding-top:10px">${nx?`<b>Upgrade plan</b> <span class="small">· limit ${cash(cap)} → ${cash(nx.cap*PND)}</span> <button ${can(nx.up*PND)?'':'disabled'} onclick="bankUp()" style="margin-left:8px">Upgrade for ${cash(nx.up*PND)}</button>`:'<span class="small">Your plan is at the highest limit.</span>'}</div>
 </div>`;}
function bankOpen(){if(G.bank||!can(BANK_OPEN*PND))return;G.money-=BANK_OPEN*PND;G.bank={bal:0,tier:0};save();toast('Account opened.');page();}
function bankUp(){const nx=G.bank&&BANKT[G.bank.tier+1];if(!nx||!can(nx.up*PND))return;G.money-=nx.up*PND;G.bank.tier++;save();toast(`Limit raised to ${cashT(bankCap())}.`);page();}
function bankDep(v){if(!G.bank)return;v=Math.min(v,G.money,bankCap()-G.bank.bal);if(v<=0)return;G.money-=v;G.bank.bal+=v;save();toast(`Deposited ${cashT(v)}.`);page();}
function bankWd(v){if(!G.bank)return;v=Math.min(v,G.bank.bal);if(v<=0)return;const fee=Math.round(v*BANK_FEE*12)/12;G.bank.bal-=v;G.money+=v-fee;save();toast(`Withdrew ${cashT(v-fee)}${fee?` (fee ${cashT(fee)})`:''}.`);page();}
// shops: count the account while drawing and buying, then take cash first and the account second
let BANKINF=0;
const bankPay=()=>G&&G.bank&&G.bank.bal>0&&bankHere()&&BANK_TABS.includes(TAB)&&!BANKINF;
function withAcct(fn){const c0=G.money,a0=G.bank.bal;BANKINF=1;G.money=c0+a0;G.bank.bal=0;let r;
 try{r=fn();}finally{const spent=c0+a0-G.money;if(spent>0){const fromCash=Math.min(c0,spent);G.money=c0-fromCash;G.bank.bal=a0-(spent-fromCash);}else{G.bank.bal=a0;G.money-=a0;}BANKINF=0;save();}
 page();return r;}
for(const n of ['buyItem','buyMat','buyCons','train','learnStyle']){if(typeof window[n]!=='function')continue;const f=window[n];window[n]=function(...a){return bankPay()?withAcct(()=>f.apply(this,a)):f.apply(this,a);};}
// page: the bank screen, the balance in the top bar, and shop prices checked against cash + account
const plainCash=v=>{const p=Math.round(v*12),L=Math.floor(p/240),s=Math.floor(p%240/12),d=p%12;return [L?'£'+L:'',s?s+'s':'',d||(!L&&!s)?d+'d':''].filter(Boolean).join(' ');};
const _page52=page;page=function(tab){const T=tab||TAB;if(tab)TAB=tab;
 if(T==='bank'){_page52('bank');$('page').innerHTML=pBank();}
 else if(bankPay()&&BANK_TABS.includes(T)){const c0=G.money,a0=G.bank.bal;BANKINF=1;G.money=c0+a0;G.bank.bal=0;try{_page52(tab);}finally{G.money=c0;G.bank.bal=a0;BANKINF=0;}
  const p=$('page');if(p)p.insertAdjacentHTML('afterbegin',`<p class="small" style="margin:0 0 6px;color:#c9a24a">Paying from cash first, then your bank account (${cash(a0)}).</p>`);}
 else _page52(tab);
 const m=document.querySelector('#nav .money');if(m&&G&&G.bank&&TAB!=='create'){m.title=`Cash on hand. Bank account: ${plainCash(G.bank.bal)} (safe if you lose a fight).`;}};
// the town's building list has a line for each building
const _page52b=page;page=function(tab){_page52b(tab);if(TAB==='town'){const p=$('page');if(p)p.querySelectorAll('p.small').forEach(e=>{if(e.textContent==='undefined')e.textContent='Keep money safe. Limit grows with your plan.';});}};

// ======================= v53: Sequence 5, potions as items, advancement rituals (LotM wiki) =======================
// ---- power and digestion ----
PWR[5]=4.3;
pw=function(s){return PWR[Math.max(5,Math.min(10,s|0))]||1;};
const _digest53=digest;digest=(m,amt)=>_digest53(m,m&&m.seq===5?amt*.32:amt);
// ---- new statuses (each one does something no other status does) ----
Object.assign(STATUS,{
 weakpt:{g:'✕',c:'#ff9a3c',n:'Weak Point',d:'Each stack: +8% damage taken from your party. Up to 5.',u:'stacks'},
 songwar:{g:'♪',c:'#ff7050',n:'War Song',d:'Your party deals +20% damage while it plays.'},
 songcalm:{g:'♪',c:'#80d0ff',n:'Calm Song',d:'+6 Mind each round, −15% damage taken.'},
 songstorm:{g:'♪',c:'#c0e0ff',n:'Storm Song',d:'Lightning strikes a foe at the end of each round.'},
 spirits:{g:'❂',c:'#a0a8ff',n:'Bound Spirits',d:'Spirits orbit you. Release them to strike.',u:'spirits'},
 holyground:{g:'☀',c:'#ffe090',n:'Holy Ground',d:'Heals 6% max HP each round. Undead foes burn in it.',u:'rounds'},
 plague:{g:'☣',c:'#80c040',n:'Plague',d:'Loses 3% max HP per stack each round, and can spread to its allies.',u:'stacks'},
 stars:{g:'✦',c:'#c0c8ff',n:'Star Chart',d:'Stars set in the sky. Star Pillar releases them all.',u:'stars'},
 foresight:{g:'◎',c:'#e0d0ff',n:'Foresight',d:'50%: an attack is seen coming, dodged, and countered.',u:'rounds'},
 disorder:{g:'✺',c:'#8ab0a0',n:'Disorder',d:'The rules of the fight change every round.',u:'rounds'},
 scarred:{g:'✗',c:'#a04050',n:'Scarred',d:'Lost control and came back. −15% max HP and Mind for a few fights.'}});
// ---- Seq 5 for the 13 pathways (wiki: abilities, ingredients, rituals) ----
const S5={
 fool:{d:'Marionettist: they see the Spirit Body Threads of every living thing, and pull them.',
  sk:{marionette:{n:'Marionette',sp:10,tg:'foe',tag:'Control · Shield',d:'Pull its Spirit Body Threads. Below half HP it is yours for 3 rounds, and takes half the blows meant for you',custom:'marionette',vfx:'marionette'},
   threads:{n:'Spirit Body Threads',sp:9,tg:'foes',tag:'Medium Mind · All · Bind',d:'Threads through every foe at once: 40% each is bound for a turn',hit:{el:'mind',base:12,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.4,lab:'Bound'},vfx:'threads'}},
  acts:[['Direct the play: make 4 marionettes','skill:marionette',4],['Bind 5 foes in threads','skill:threads',5],['Win 3 fights in Amantha','amantha',3]],
  main:{wraithdust:['Dust of Ancient Wraiths','ash','#9a9ab8','ancientwraith'],gargcore:['Six-Winged Gargoyle Core Crystal','crystal','#8a8a9a','gargoyle']},extra:['gargeyes','Six-Winged Gargoyle Eyes','eye','#c0c0d0','gargoyle']},
 red:{d:'Reaper: culling. Find the weak point, cut it open, harvest what falls out.',
  sk:{reap:{n:'Reap',sp:9,tg:'foe',tag:'Execute · Heavy Physical',d:'Below 25% HP it simply dies (bosses take triple). Otherwise a heavy cut, and one more Weak Point',custom:'reap',vfx:'reap'},
   weakinv:{n:'Weakness Investigation',sp:6,tg:'foe',tag:'Weak Point ×3 · Reveal',d:'Find every flaw in its guard: 3 Weak Points, revealed 2',custom:'weakinv',vfx:'weakinv'}},
  acts:[['Cull: Reap 4 foes','skill:reap',4],['Investigate 5 weaknesses','skill:weakinv',5],['Win a boss fight','boss',1]],
  main:{wolfclaw:['Gray Demonic Wolf Front Claws','bone','#8a8a90','graywolf'],huntertongue:['Forest Hunter Tongue','organ','#a04050','foresthunter']},extra:['wolfblood','Gray Demonic Wolf Blood','vial','#7a2a30','graywolf']},
 vis:{d:'Dreamwalker: they step into dreams, and whoever wins in there wins out here.',
  sk:{dreamwalk:{n:'Dreamwalk',sp:10,tg:'foe',tag:'Dream Duel · Mind',d:'Pull it into a dream. Three exchanges, Mind against Mind. If it breaks, it wakes up dazed and wide open',custom:'dreamwalk',vfx:'dreamwalk'},
   placate:{n:'Placate',sp:8,tg:'party',tag:'Restore Mind · Cleanse',d:'Calm everyone down: party +20 Mind, and daze, blindness and weakness lift',heal:{mind:20},custom:'cleanse',vfx:'placate'}},
  acts:[['Walk in 4 dreams','skill:dreamwalk',4],['Placate your party 3 times','skill:placate',3],['Win 3 fights without losing any HP','clean',3]],
  main:{catcherheart:['Dream Catcher Heart','organ','#a080e0','dreamcatcher'],mindcrystal:['Mind Illusion Crystal','crystal','#e0a0ff',null]},extra:['breathgrass','Off-White Dragon\'s Breath Grass','plant','#d8d8c8',null]},
 tyrant:{d:'Ocean Songster: their songs stir storms and hearts. Illusory scales, lightning arrows.',
  sk:{oceansong:{n:'Change the Song',sp:4,tg:'party',tag:'Stance · Party',d:'War, then Calm, then Storm. The song holds until you change it',custom:'oceansong',vfx:'oceansong'},
   boltarrow:{n:'Lightning Bolt Arrow',sp:9,tg:'foe',tag:'Heavy Spirit',d:'An arrow made of lightning. ×1.5 while the Storm Song plays',hit:{el:'spirit',base:22,acc:100,sc:'spi'},vfx:'boltarrow'}},
  acts:[['Sing: change the song 6 times','skill:oceansong',6],['Loose 5 Lightning Bolt Arrows','skill:boltarrow',5],['Win 3 fights at sea','sea',3]],
  main:{sirenthroat:['Siren Throat','organ','#2a8a8a','sirenqueen'],jellycluster:['Crystal Jellyfish Crystal Cluster','crystal','#a0e0ff','jellyfish']},extra:['tideshell','Tide-Shell','organ','#c8b8a0','jellyfish']},
 dark:{d:'Spirit Warlock: spirits sealed in their teeth, let loose one at a time or all at once.',
  sk:{bindspirit:{n:'Bind Spirit',sp:6,tg:'foe',tag:'Medium Mind · +2 Spirits',d:'Rip a spirit loose from the air and keep it: 2 Bound Spirits orbit you (up to 6)',custom:'bindspirit',vfx:'bindspirit'},
   releasespirits:{n:'Release the Spirits',sp:7,tg:'foes',tag:'Spirit · 1 Hit per Spirit',d:'Every bound spirit flies at a foe. Foes that die near you give you a spirit back',custom:'releasespirits',vfx:'releasespirits'}},
  acts:[['Bind 5 spirits','skill:bindspirit',5],['Release the spirits 4 times','skill:releasespirits',4],['Put 5 undead to rest','undead',5]],
  main:{maddream:['Source of Mad Dreams','orb','#6a3a8a','maddreams'],spiritnest:['Spirit Nest','orb','#8090c0','spiritnest']},extra:['dissspirit','Near-Dissipated Spirit','vial','#b0b8e0','maddreams']},
 door:{d:'Traveler: they open a door in the air and step out somewhere else.',
  sk:{blink:{n:'Blink',sp:7,tg:'foe',tag:'Heavy Physical · Pierce',d:'Step past its guard and strike from behind. Ignores Guard and dodge; leaves an afterimage that dodges for you',custom:'blink',vfx:'blink'},
   travdoor:{n:'Traveler\'s Door',sp:9,tg:'party',tag:'Escape · Party Evasion',d:'Through the Spirit World and out. A sure escape; against a boss, the party dodges the next attack',custom:'travdoor',vfx:'travdoor'}},
  acts:[['Blink 5 times','skill:blink',5],['Travel: open 3 doors out','skill:travdoor',3],['Win 3 fights in Amantha','amantha',3]],
  main:{siskun:['Siskun Demon Worm','insect','#6a4a8a','siskun'],wolfheart:['Shadowless Demonic Wolf Heart','organ','#30303a','shadowlesswolf']},extra:['ghostpowder','Trapped Ghost Residue Powder','ash','#a0a0c0','icewraith']},
 error:{d:'Dream Stealer: theft becomes a concept. Steal a thought, an intent, a power.',
  sk:{stealpower:{n:'Steal Power',sp:8,tg:'foe',tag:'Steal a Move',d:'Take the move it was about to use. It can\'t use it again this fight, and you can',custom:'stealpower',vfx:'stealpower'},
   stealintent:{n:'Steal Intent',sp:7,tg:'foe',tag:'Daze · Steal Buffs',d:'Take what it meant to do: 85% it loses its turn, and its buffs are yours',st:{k:'panic',v:1,ch:.85,lab:'Intent stolen'},custom:'prometh',vfx:'stealintent'}},
  acts:[['Steal 4 powers','skill:stealpower',4],['Use stolen powers 4 times','skill:stolenmv',4],['Steal 3 intentions','skill:stealintent',3]],
  main:{ratheart:['Dream-Eating Rat Heart','organ','#8a6a7a','dreamrat'],depravedspirit:['Spirit of Depraved Breath','orb','#5a6a4a','depraved']},extra:['celestine','Celestine','crystal','#a0c8ff',null]},
 sun:{d:'Priest of Light: divine spells of the Sun. The undead have nowhere to stand.',
  sk:{holylight:{n:'Light of Holiness',sp:10,tg:'foe',tag:'Huge Spirit · ×2 Undead',d:'A pillar of blazing light from the sky. Twice as deadly to the dead',hit:{el:'spirit',base:24,acc:100,sc:'spi'},vfx:'holylight'},
   purehalo:{n:'Purification Halo',sp:9,tg:'party',tag:'Holy Ground · 3 Rounds',d:'The ground turns holy: your party heals each round, the undead burn',custom:'purehalo',vfx:'purehalo'}},
  acts:[['Call down Light of Holiness 5 times','skill:holylight',5],['Make holy ground 4 times','skill:purehalo',4],['Destroy 6 undead','undead',6]],
  main:{roostercomb:['King of Dawn Roosters Red Comb','organ','#e04030','dawnrooster'],whiterock:['Pure White Brilliant Rock','crystal','#f4f4ff','blizzwraith']},extra:['citron','Fingered Citron Juice','vial','#e0d040',null]},
 dem:{d:'Affliction: Lady of Diseases. Pain and plague, passed from one body to the next.',
  sk:{spreadplague:{n:'Spread Plague',sp:8,tg:'foes',tag:'Plague ×2 · All',d:'Sickness for everyone. 2 Plague each; it grows and spreads on its own',custom:'spreadplague',vfx:'spreadplague'},
   agony:{n:'Agony',sp:7,tg:'foe',tag:'Burst · Consumes Plague',d:'All its sickness at once: heavy damage and Mind loss for every Plague stack',custom:'agony',vfx:'agony'}},
  acts:[['Spread plague 4 times','skill:spreadplague',4],['Bring agony 4 times','skill:agony',4],['Win 3 fights in a Blizzard','blizzard',3]],
  main:{batface:['Flower-Faced Bat Head','organ','#c06080','flowerbat'],snakegall:['Two-Tailed Black Snake Gallbladder','organ','#2a3a2a','twotailsnake']},extra:['illblood','A Seriously Ill Person\'s Blood','vial','#6a2020',null]},
 hermit:{d:'Constellations Master: they hang stars in the air, one by one, and bring the sky down.',
  sk:{chartstar:{n:'Chart a Star',sp:5,tg:'self',tag:'+1 Star · Ward',d:'Set one more star in the sky (up to 3). Each one wards you a little',custom:'chartstar',vfx:'chartstar'},
   starpillar:{n:'Star Pillar',sp:9,tg:'foes',tag:'Spirit · All · Scales with Stars',d:'Bring every star down as one pillar. With 3 stars it also cages them',custom:'starpillar',vfx:'starpillar'}},
  acts:[['Chart 6 stars','skill:chartstar',6],['Raise 3 Star Pillars','skill:starpillar',3],['Solve 2 investigations','case',2]],
  main:{starbrain:['Star Patterned Monster Cerebrum','organ','#a0a8e0','starmonster'],destiny:['Destiny Crystal','crystal','#e0c0ff',null]},extra:['starpus','Star Patterned Monster Pus','vial','#8090c0','starmonster']},
 para:{d:'Astronomer: the stars tell them what comes next, and starlight bends to them.',
  sk:{predict:{n:'Prediction',sp:8,tg:'party',tag:'Foresight · Reveal All',d:'Read the sky: every foe revealed, and your party sees blows coming (dodge and counter, 50%)',custom:'predict',vfx:'predict'},
   starcurse:{n:'Star of Curses',sp:8,tg:'foe',tag:'Heavy Spirit · Weaken',d:'A ray of cursed starlight: Weakened 2',hit:{el:'spirit',base:18,acc:100,sc:'spi'},st:{k:'weak',v:2},vfx:'starcurse'}},
  acts:[['Predict 4 fights','skill:predict',4],['Fire 5 Stars of Curses','skill:starcurse',5],['Win 3 fights in Amantha','amantha',3]],
  main:{elephanteyes:['Star-Marked Elephant Man Eyes','eye','#c0b0ff','elephantman'],turtlecrystal:['Dancing Giant Turtle Crystal Shell','crystal','#80e0c0','danceturtle']},extra:['lenses','A Set of Convex and Concave Lenses','crystal','#e0f0ff',null]},
 hang:{d:'Shepherd: they graze on souls, and the souls keep working for them.',
  sk:{graze:{n:'Graze',sp:9,tg:'foe',tag:'Take a Soul',d:'A foe below 30% HP is swallowed whole. You keep one of its moves until you graze again',custom:'graze',vfx:'graze'},
   soulguide:{n:'Soul Guidance',sp:10,tg:'party',tag:'Revive',d:'Lead a lost soul back: a fallen ally stands at 30%. If no one has fallen, party +12 Mind',custom:'soulguide',vfx:'soulguide'}},
  acts:[['Graze 3 souls','skill:graze',3],['Guide 2 souls back','skill:soulguide',2],['Use a grazed soul 4 times','skill:grazed',4]],
  main:{scarecrow:['Crystallized Bloody Scarecrow','crystal','#a02030','scarecrow'],keeperbrain:['Herd Keeper Brain','organ','#c09080','herdkeeper']},extra:['oldwhip','A Whip That Has Flogged a Hundred','plant','#5a3a2a',null]},
 emp:{d:'Mentor of Disorder: they break the rules of a place and teach others to do it too.',
  sk:{disorder:{n:'Sow Disorder',sp:9,tg:'foes',tag:'Chaos · 3 Rounds',d:'For 3 rounds a new rule each round: foes turn on each other, damage doubles up, minds drain, or Spirit costs vanish',custom:'disorder',vfx:'disorder'},
   tilt:{n:'Tilt the Scale',sp:6,tg:'party',tag:'Bend the Rule',d:'Push the chaos your way: the rule changes to one that favours you, +1 round',custom:'tilt',vfx:'tilt'}},
  acts:[['Sow disorder 4 times','skill:disorder',4],['Tilt the scale 3 times','skill:tilt',3],['Win 5 fights','win',5]],
  main:{fairyspark:['Fairy Spark','orb','#e0ff80','fairyspark'],childhead:['Child of the Forest Head','organ','#2a3a1a','forestchild']},extra:['traitorear','A Serial Traitor\'s Ear','organ','#c09080','smugglerf']}};
// stat caps (×1.4 the Seq 6 peak), skills, recipes, characteristics, acting
for(const [p,o] of Object.entries(S5)){const P=PATHS[p];if(!P)continue;P.d[4]=o.d;P.caps[4]={};for(const s in STATS)P.caps[4][s]=Math.round((P.caps[3]||P.caps[2])[s]*1.4);
 P.sk[4]=Object.keys(o.sk);Object.assign(SKILLS,o.sk);
 const main={};for(const [id,[n,ic,col]] of Object.entries(o.main)){MATS[id]=NM7(n,ic,col,'');main[id]=n;}
 const [xid,xn,xic,xcol]=o.extra;MATS[xid]=NM7(xn,xic,xcol,'');RECIPE[p+5]={main,extra:xid};
 MATS['c_'+p+5]={n:`${P.seq[4]} Characteristic`,ic:['orb',P.eye],d:`Left behind by a Sequence 5 ${P.n} Beyonder. Replaces the main ingredients of the ${P.seq[4]} potion.`,char:1,sell:3200};
 ACTS[p][4]=o.acts.map(a=>AE(...a));}
// dynamic skills: a stolen move, a grazed soul, and a potion to drink mid-fight
Object.assign(SKILLS,{
 stolenmv:{n:'Stolen Power',sp:5,tg:'foe',tag:'Stolen',d:'Use the move you took',custom:'usestolen',vfx:'stolenuse'},
 grazed:{n:'Grazed Soul',sp:6,tg:'foe',tag:'Soul Power',d:'A grazed soul fights for you',custom:'usegrazed',vfx:'grazeduse'},
 use_potion:{n:'Drink a Potion',sp:0,tg:'self',tag:'Item · Advance',d:'Drink a potion you brewed, here and now',custom:'drinkpot'}});
// ---- the ritual conditions (checked the moment you drink) ----
const inFight=()=>!!(typeof MODE!=='undefined'&&MODE==='battle'&&B&&!B.over);
function ritCtx(m){const b=inFight(),P=b?B.P[m.id]:null;const foes=b?aliveE().map(k=>B.E[k]):[];
 return {m,b,P:b&&P?P:null,foes,alone:b&&P?aliveP().filter(x=>x!==m.id).length===0:false,loc:b?B.loc:null};}
function togetherMax(m){const t=(G.tog||{})[m.id]||{};return Math.max(0,...Object.values(t));}
const RIT={
 fool:[['In a fight against a singing sea creature (a Siren), or with an Ocean Songster singing beside you',c=>c.b&&(c.foes.some(e=>/siren/.test(e.id))||G.party.some(x=>x.id!==c.m.id&&x.path==='tyrant'&&x.seq<=5&&B.P[x.id]&&B.P[x.id].hp>0))]],
 red:[['In a fight against a foe of a higher Sequence than you',c=>c.b&&c.foes.some(e=>e.seq<c.m.seq)],['That foe is below 25% HP, and knows it lost',c=>c.b&&c.foes.some(e=>e.seq<c.m.seq&&e.hp<e.max*.25)]],
 vis:[['Carry a Harpy Tail Feather (a contract with a harpy)',c=>hasMat('harpyfeather')],['Intense feeling: your Mind is below half, in a fight',c=>c.b&&c.P&&c.P.mind<c.P.mmax*.5]],
 tyrant:[['In a fight against an Obninsk (drink it in the belly of the beast)',c=>c.b&&c.foes.some(e=>e.id==='obninsk')]],
 dark:[['In a fight against a spirit',c=>c.b&&c.foes.some(e=>SPIRITY(e.id))],['Alone: no living allies',c=>c.alone]],
 door:[['Coordinates set: you have won fights in 4 different regions',c=>Object.keys(G.wr||{}).filter(k=>G.wr[k]>0).length>=4],['Carry a Spirit-Blood Star Chart',c=>hasMat('starchart')]],
 error:[['In a fight where 2 or more foes are asleep or dazed: you are in their dreams',c=>c.b&&c.foes.filter(e=>e.fx.panic).length>=2]],
 sun:[['In the Glacier Caves of Amantha: never-melting ice',c=>c.b&&c.loc&&c.loc.id==='aglacier'],['During a Blizzard',c=>c.b&&weather==='blizzard']],
 dem:[['You are Burning or Bleeding, in a fight',c=>c.b&&c.P&&c.P.fx.bleed>0],['At or below half HP, and still sane (Mind above half)',c=>c.b&&c.P&&c.P.hp<=c.P.max*.5&&c.P.mind>c.P.mmax*.5]],
 hermit:[['Carry a Complete Star Map',c=>hasMat('starmap')],['Under a clear night sky in Amantha, in a fight',c=>c.b&&G.region==='amantha'&&weather==='clear']],
 para:[['Under a Crimson Moon, in a fight',c=>c.b&&weather==='crimson']],
 hang:[['Your soul is half out: Mind at or below 20%, in a fight',c=>c.b&&c.P&&c.P.mind<=c.P.mmax*.2]],
 emp:[['Backlund\'s underground is yours: 25 wins in Backlund',c=>(G.wr.backlund||0)>=25],['Drink it in Backlund',c=>G.region==='backlund']]};
function ritOf(f){const p=f.replace(/\d/g,''),s=+f.slice(-1);return s<=5?(s===5?RIT[p]||[]:[]):[];}
function ritState(f,m){const c=ritCtx(m);return ritOf(f).map(([d,fn])=>{let ok=false;try{ok=!!fn(c);}catch(e){}return {d,ok};});}
const ritOK=(f,m)=>ritState(f,m).every(x=>x.ok);
const ritHTML=(f,m)=>{const R=ritState(f,m);if(!R.length)return '';return `<div class="small" style="color:#e8e2d4;margin-top:6px">Ritual</div>${R.map(r=>`<div class="small" style="color:${r.ok?'#8ff0a0':'#e8a49a'}">${r.ok?'✓':'✗'} ${r.d}</div>`).join('')}`;};
// ---- potions are items now: brew at the apothecary, drink from the Inventory or in a fight ----
const potName=f=>`${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} Potion`;
const nextSeqOf=m=>!m.path?9:m.seq>5?m.seq-1:null;
const potFor=(f,m)=>{const p=f.replace(/\d/g,''),s=+f.slice(-1);return !m.merc&&(m.path?m.path===p&&m.seq-1===s:s===9);};
function brewPot(f){const r=RECIPE[f],ch='c_'+f;if(!r)return;const mainOK=Object.keys(r.main).every(x=>hasMat(x));if(!(mainOK||hasMat(ch))||!hasMat('water')||!hasMat(r.extra))return;
 if(mainOK)Object.keys(r.main).forEach(x=>G.mats[x]--);else G.mats[ch]--;G.mats.water--;G.mats[r.extra]--;G.pots=G.pots||[];G.pots.push({f,t:Date.now()});save();
 toast(`You brew the <b>${potName(f)}</b>. It's in your Inventory, under Potions.`);page();}
function grantRecipe(f){const r=RECIPE[f];for(const x of Object.keys(r.main))addMat(x);addMat('water');addMat(r.extra);}
let NOPAGE=0;
function quietDrink(f){const pg=page;NOPAGE=1;page=function(){};try{drink(f);}finally{page=pg;NOPAGE=0;}}
function scar(m,n=5){G.scar=G.scar||{};G.scar[m.id]=Math.max(G.scar[m.id]||0,n);}
function drinkPot(i,mid){const m=G.party.find(x=>x.id===(mid||PM));const pot=(G.pots||[])[i];if(!m||!pot||!potFor(pot.f,m))return;
 const f=pot.f,s=+f.slice(-1),rit=ritOf(f),ok=ritOK(f,m),b=inFight();G.pots.splice(i,1);PM=m.id;const was=m.seq;
 if(rit.length&&!ok&&Math.random()<.65){// losing control
  if(b){grantRecipe(f);const keep=m.dig;m.dig=100;quietDrink(f);if(m.seq===was)m.dig=keep;else m.dig=0;scar(m,6);const P=B.P[m.id];
   if(P){refreshP(m);P.hp=Math.max(1,Math.round(P.hp-P.max*.4));P.mind=Math.max(1,Math.round(P.mmax*.25));P.fx.panic=2;P.fx.scarred=1;const u=U[m.id];fxAura(u,'#ff2040',1600);shakeT=16;flash=.4;flashCol='120,0,40';
    num(m.id,'Losing Control!','#ff3060');banner(`${m.name} is losing control!`,'#ff3060');}
   save();return 'lost';}
  mirrorFight(m,f);return 'mirror';}
 grantRecipe(f);if(b)quietDrink(f);else drink(f);
 if(m.seq!==was&&rit.length&&ok){m.dig=Math.max(m.dig,15);setTimeout(()=>toast(`The ritual holds. ${m.name} starts the ${seqName(m)} already 15% digested.`),700);}
 if(b)refreshP(m);save();if(!b&&!NOPAGE)page();return m.seq!==was?'ok':'fail';}
function refreshP(m){const P=B&&B.P[m.id];if(!P)return;const d=derived(m);const dh=d.hp-P.max,dm=d.mind-P.mmax,ds=d.sp-P.msp;
 Object.assign(P,{...d,hp:Math.max(1,P.hp+Math.max(0,dh)),max:d.hp,mind:Math.max(1,P.mind+Math.max(0,dm)),mmax:d.mind,msp:d.sp,sp:Math.min(d.sp,P.sp+Math.max(0,ds)),seq:seqOf(m)});
 if(m.seq<=5){const u=U[m.id];if(u){fxAura(u,'#ffe0a0',1400);const b=bodyOf(u);for(let i=0;i<24;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*50,y:b.y+30,vx:(Math.random()-.5)*2,vy:-2-Math.random()*3,life:40,col:i%2?'#ffffff':PATHS[m.path].eye});}}}
// mirror fight: your corrupted self
function mirrorFight(m,f){const d=derived(m),R=REGIONS[G.region],ef=pw(5)*(R.pow||1);
 MOBS.mirror5=MB(`${m.name.split(' ')[0]}, Losing Control`,5,Math.round(d.hp*1.15/ef),Math.round(d.mind*1.1/ef),Math.max(4,Math.round(d.hp*.1/ef*10)/10),Math.round(d.spd*.9+4),['strike','curse','smash','wave','pounce'],
  {...P_('#1a0a10','#a01020'),...(m.look||{}),coat:'#1a0a10',trim:PATHS[f.replace(/\d/g,'')].eye,eye:'#ff2040'},{boss:1,gold:0,drop:[],nolist:1,mirror:1});
 G.mirror={id:m.id,f};save();toast(`<b style="color:#ff3060">The potion fights back.</b> ${m.name} is losing control. Bring them back, or lose them to it.`);
 setTimeout(()=>startFight({id:'mirror',n:'Losing Control',d:'',boss:['mirror5'],scene:'chapel',dz:5,mirror:1}),600);}
const _victory53=victory;victory=function(){const mir=B&&B.loc&&B.loc.mirror&&G.mirror;
 // fights shared with companions (Guardian ritual), Amantha and Blizzard acting
 if(B&&!mir){G.tog=G.tog||{};const ids=Object.values(B.P).map(p=>p.m.id);for(const a of ids){G.tog[a]=G.tog[a]||{};for(const c of ids)if(c!==a)G.tog[a][c]=(G.tog[a][c]||0)+1;}
  for(const p of Object.values(B.P)){if(p.m.merc)continue;if(G.region==='amantha')actEv(p.m,'amantha');if(weather==='blizzard')actEv(p.m,'blizzard');}}
 tickScars();const r=_victory53();
 if(mir){const m=G.party.find(x=>x.id===G.mirror.id),f=G.mirror.f;G.mirror=null;if(m){PM=m.id;grantRecipe(f);m.dig=100;quietDrink(f);m.dig=3;scar(m,6);save();
   setTimeout(()=>toast(`${m.name} comes back. They are a <b>${seqName(m)}</b> now, but the potion left a mark: Scarred for 6 fights, and barely digested.`),900);}}
 return r;};
const _defeat53=defeat;defeat=function(){const mir=B&&B.loc&&B.loc.mirror&&G.mirror;tickScars();const r=_defeat53();
 if(mir){const m=G.party.find(x=>x.id===G.mirror.id);G.mirror=null;if(m){m.dig=Math.floor(m.dig/2);scar(m,8);save();setTimeout(()=>toast(`${m.name} pulls back from the edge, but the potion is gone. Digestion halved, Scarred for 8 fights.`),900);}}
 return r;};
function tickScars(){if(G&&G.seen)delete G.seen.mirror5;if(!G.scar||!B)return;for(const p of Object.values(B.P)){const id=p.m.id;if(G.scar[id]>0&&--G.scar[id]<=0)delete G.scar[id];}}
const _derived53=derived;derived=function(m){const d=_derived53(m);if(G&&G.scar&&G.scar[m.id]>0){d.hp=Math.max(1,Math.round(d.hp*.85));d.mind=Math.max(1,Math.round(d.mind*.85));}return d;};
const _startFight53=startFight;startFight=function(l){const r=_startFight53(l);if(B&&G.scar)for(const [k,p] of Object.entries(B.P))if(G.scar[k]>0)p.fx.scarred=1;return r;};
const _statBlock53=statBlock;statBlock=m=>_statBlock53(m)+(G.scar&&G.scar[m.id]>0?`<div class="small" style="color:#e8707a;margin-top:4px">✗ Scarred: −15% HP and Mind for ${G.scar[m.id]} more fights</div>`:'');
// ---- the Potions page: brew, then drink ----
pPotion=function(){if(!knowsPot()){TAB='party';return pParty();}
 const m=G.party.find(x=>x.id===PM&&!x.merc)||me();PM=m.id;const target=nextSeqOf(m);
 const opts=target===null?[]:m.path?[m.path]:PK.filter(k=>G.kp&&G.kp[k]);
 const chance=!m.path?100:m.dig>=100?100:Math.round(30+m.dig*.6);
 const mine=(G.pots||[]).map((p,i)=>[p,i]);
 const potTile=([p,i])=>{const ok=potFor(p.f,m),R=ritOf(p.f),rok=ritOK(p.f,m);
  return `<div class="box"><b style="color:#c9a24a">${IMG('vial',palOf(PATHS[p.f.replace(/\d/g,'')].eye),18)} ${potName(p.f)}</b><div class="small">${PATHS[p.f.replace(/\d/g,'')].n} Pathway · Sequence ${+p.f.slice(-1)}</div><div style="margin-top:3px">${typeof roleTag==='function'?roleTag(p.f.replace(/\d/g,'')):''}</div>${ritHTML(p.f,m)}
  ${R.length&&!rok?'<p class="small" style="color:#e8707a;margin-top:4px">Without the ritual, it will most likely try to take them over.</p>':''}
  ${ok?`<button style="margin-top:8px" class="${!R.length||rok?'gold':''}" onclick="drinkPot(${i})">${R.length&&!rok?'Drink without the ritual':'Drink'}</button>`:`<p class="small" style="margin-top:6px">${m.name.split(' ')[0]} can't drink this one.</p>`}</div>`;};
 return `<h2>Potions</h2><p class="small">Brew a potion from its main ingredients (or a matching Beyonder Characteristic), Purified Water and one monster drop. It goes into your Inventory. Drink it any time, or in a fight from the item list. From Sequence 5 on, a potion needs its ritual. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:10px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="PM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <p>${m.name}: ${seqLabel(m)}${m.path?` · ${Math.floor(m.dig)}% digested`:''}</p>
 ${target===null?'<p class="small">Sequence 4 potions are not in the game yet.</p>':`<p class="small">${m.path?`Success chance: <span style="color:${chance>=100?'#8ff0a0':'#e8a49a'}">${chance}%</span>. Digest fully for a guaranteed advance. Failing wastes the potion and half your digestion.`:'Choosing a pathway is permanent. The first potion always works, but your stat caps only rise a little until you digest it.'}</p>`}
 ${mine.length?`<h3>Brewed</h3><div class="grid3">${mine.map(potTile).join('')}</div>`:''}
 <h3>Brew</h3><div class="grid3" style="margin-top:12px">${opts.map(k=>{const p=PATHS[k],f=k+target,r=RECIPE[f];if(!r)return '';const known=G.formulas[f],ch='c_'+f;
  const mainOK=Object.keys(r.main).every(x=>hasMat(x))||hasMat(ch);const ok=mainOK&&hasMat('water')&&hasMat(r.extra);
  const line=(x,txt)=>`<div class="small" style="color:${hasMat(x)?'#8ff0a0':'#e8a49a'}">${matIcon(x,14)} ${hasMat(x)?'✓':'✗'} ${txt}</div>${hasMat(x)?'':`<div class="small" style="color:#8d8697;margin:0 0 4px 22px;font-size:12px">${matWhere(x)}</div>`}`;
  return `<div class="box"><b style="color:#c9a24a">${p.seq[seqIdx(target)]}</b><div class="small">${p.n} Pathway · Sequence ${target}</div><div style="margin-top:3px">${typeof roleTag==='function'?roleTag(k):''}</div><p class="small" style="margin:6px 0">${p.d[seqIdx(target)]||''}</p>
  <p class="small">Peak: ${Object.entries(p.caps[seqIdx(target)]).map(([s,v])=>`${IC(s,12)}${v}`).join(' ')}</p>
  ${known?`<div class="small" style="color:#e8e2d4;margin-top:6px">Main</div>${Object.entries(r.main).map(([x,t])=>line(x,t)).join('')}<div class="small">or ${matIcon(ch,14)} ${hasMat(ch)?'✓':'✗'} ${MATS[ch].n}</div>
  <div class="small" style="color:#e8e2d4;margin-top:6px">Also</div>${line('water','Purified Water')}${line(r.extra,MATS[r.extra].n)}${ritHTML(f,m)}
  <button style="margin-top:10px" ${ok?'':'disabled'} class="${ok?'gold':''}" onclick="brewPot('${f}')">Brew</button> <button style="margin-top:10px" ${G.track===f?'class="gold"':''} onclick="trackF('${f}')">${G.track===f?'Tracked':'Track'}</button>`:'<p class="small" style="color:#e8a49a">Formula unknown. Contacts and gatherings sell formulas.</p>'}</div>`;}).join('')}</div>`;};
// Inventory: a Potions tab
const _pEquip53=pEquip;pEquip=function(){if(INV==='pots'){const T=(id,n)=>`<span class="opt ${INV===id?'on':''}" onclick="INV='${id}';page()">${n}</span>`;const pots=G.pots||[];
  return `<h2>Inventory</h2><div style="margin:10px 0">${T('gear','Gear')}${T('mats','Materials')}${T('pots','Potions')}</div><div class="box"><b>Potions</b> <span class="small">· brewed at the Potions page. They don't stack.</span>
  <div class="grid3" style="margin-top:8px">${pots.length?pots.map((p,i)=>{const who=G.party.filter(x=>potFor(p.f,x));return `<div class="box"><b style="color:#c9a24a">${IMG('vial',palOf(PATHS[p.f.replace(/\d/g,'')].eye),18)} ${potName(p.f)}</b><div class="small">Sequence ${+p.f.slice(-1)}</div>
   ${who.map(x=>`${ritHTML(p.f,x)}<button style="margin-top:6px" onclick="PM='${x.id}';drinkPot(${i},'${x.id}')">${x.name.split(' ')[0]} drinks${ritOf(p.f).length&&!ritOK(p.f,x)?' (no ritual)':''}</button>`).join('')||'<p class="small">No one in your party can drink it yet.</p>'}
   <button style="margin-top:6px" onclick="sellPot(${i})">Sell · ${cash(potPrice(p.f))}</button></div>`;}).join(''):'<p class="small">No potions. Brew one on the Potions page.</p>'}</div></div>`;}
 return _pEquip53().replace(/(<span class="opt[^"]*" onclick="INV='mats';page\(\)">Materials<\/span>)/,`$1<span class="opt" onclick="INV='pots';page()">Potions${(G.pots||[]).length?' ('+G.pots.length+')':''}</span>`);};
const potPrice=f=>{const s=+f.slice(-1);return {9:40,8:90,7:200,6:480,5:1400}[s]||40;};
function sellPot(i){const p=(G.pots||[])[i];if(!p)return;G.pots.splice(i,1);G.money+=potPrice(p.f);save();toast(`Sold the ${potName(p.f)}.`);page();}
// potions can be stolen on a defeat, like other carried things
const _defeat53b=defeat;defeat=function(){const r=_defeat53b();if(G.pots&&G.pots.length&&Math.random()<.35){const p=G.pots.splice(Math.floor(Math.random()*G.pots.length),1)[0];save();setTimeout(()=>toast(`While you were down, someone took your ${potName(p.f)}.`),1600);}return r;};
// ---- in a fight: the potion shows up as an item, and glows when its ritual is met ----
const _skillsOf53=skillsOf;skillsOf=function(m){const s=_skillsOf53(m);if(!inFight()||!B.P[m.id]||m.merc)return s;const extra=[];
 if(B.P[m.id].stolen)extra.push('stolenmv');if(G.graze&&G.graze[m.id])extra.push('grazed');if((G.pots||[]).some(p=>potFor(p.f,m)))extra.push('use_potion');
 if(!extra.length)return s;const i=s.indexOf('flee');if(i>=0)s.splice(i,0,...extra);else s.push(...extra);return s;};
const _actorSkills53=actorSkills;actorSkills=function(){const list=_actorSkills53();const P=B.P[B.actor],m=P&&P.m;if(!m)return list;
 return list.map(a=>{if(a.id==='use_potion'){const i=(G.pots||[]).findIndex(p=>potFor(p.f,m));if(i<0)return a;const f=G.pots[i].f,R=ritState(f,m),ok=R.every(r=>r.ok);
   return {...a,n:potName(f),d:R.length?R.map(r=>`${r.ok?'✓':'✗'} ${r.d}`).join(' · '):'No ritual needed',tag:R.length?(ok?'Ritual ready':'Ritual not met'):'Item · Advance',art:ok&&R.length?1:a.art};}
  if(a.id==='stolenmv'&&P.stolen){const M=MOVES[P.stolen.mv]||MOVES.strike;return {...a,n:'Stolen: '+M.n,tag:`${M.el==='mind'?'Mind':'Physical'}${M.all?' · All':''}`,tg:M.all?'foes':'foe',d:`The ${P.stolen.from}'s own move, in your hands`};}
  if(a.id==='grazed'&&G.graze[m.id]){const g=G.graze[m.id],M=MOVES[g.mv]||MOVES.strike;return {...a,n:'Soul: '+M.n,tag:`${M.el==='mind'?'Mind':'Physical'}${M.all?' · All':''} · Grazed`,tg:M.all?'foes':'foe',d:`The soul of a ${g.from} works for you`};}
  return a;});};
// ---- the Seq 5 mechanics ----
const dz5=(k)=>B&&B.E[k]&&B.E[k].hp>0&&!B.E[k].gone;
const _calc53=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc53(base,el,kind,tg,src,scale);if(!B)return r;const T=ST(tg),S=src&&ST(src),sub=[];
 if(src&&B.P[src]&&T&&T.fx.weakpt){r.v*=1+.08*T.fx.weakpt;sub.push(`+${T.fx.weakpt*8}% weak point`);}
 if(src&&B.P[src]&&aliveP().some(x=>B.P[x].fx.songwar)){r.v*=1.2;sub.push('+20% war song');}
 if(B.P[tg]&&T.fx.songcalm){r.v*=.85;sub.push('−15% calm song');}
 if(B.rule==='double'){r.v*=1.4;sub.push('×1.4 disorder');}
 if(src&&B.P[src]&&CURSK==='boltarrow'&&S.fx.songstorm){r.v*=1.5;sub.push('×1.5 storm');}
 if(src&&B.P[src]&&CURSK==='holylight'&&isFoe(tg)&&SPIRITY(B.E[tg].id)){r.v*=2;sub.push('×2 undead');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
const _perform53=perform;perform=async function(a,tg){if(a&&B&&B.rule==='free'&&a.sp)a={...a,sp:0};return _perform53(a,tg);};
// marionettes take half the blows meant for their master; foresight counters; spirits come back from the dead
const _applyHit53=applyHit;applyHit=function(k,v){if(!B||!v)return _applyHit53(k,v);const S=ST(k);
 if(S&&B.P[k]&&CURMV&&B.E[CURMV.k]&&!v.dot&&(v.h||v.m)&&S.fx.foresight&&Math.random()<.5){const ek=CURMV.k,back=Math.max(1,Math.round((v.h||v.m)*.6));num(k,'Foreseen','#e0d0ff');
  const a=hd(U[k]),b=hd(U[ek]);fx2({k:'beam',x0:a.x,y0:a.y,x1:b.x,y1:b.y,col:'#e0d0ff',life:12});setTimeout(()=>{if(B&&!B.over&&dz5(ek))_applyHit53(ek,{h:back,el:'spirit',sub:'counter'});},250);return;}
 if(S&&B.P[k]&&v.h&&!v.dot){const pk=aliveE().find(x=>B.E[x].fx.frenzy&&B.E[x].puppetOf===k);if(pk){const half=Math.round(v.h/2);v={...v,h:v.h-half};num(pk,'Marionette','#c9a24a');
  const a=hd(U[k]),b=hd(U[pk]);fx2({k:'ribbon',x0:a.x,y0:a.y,x1:b.x,y1:b.y,col:'#e8d8a0',life:24});setTimeout(()=>{if(B&&!B.over&&dz5(pk))_applyHit53(pk,{h:half,el:'phys',sub:'for its master'});},200);}}
 const was=S&&S.hp>0;const r=_applyHit53(k,v);
 if(was&&isFoe(k)&&S.hp<=0){for(const q of aliveP()){const Q=B.P[q];if(Q.m.path==='dark'&&Q.m.seq<=5){Q.fx.spirits=Math.min(6,(Q.fx.spirits||0)+1);num(q,'+1 spirit',STATUS.spirits.c);}}}
 return r;};
// end of each round: songs, holy ground, plague, disorder
const RULES={frenzy:['Turncoat Hour','Every foe may turn on its own side.'],double:['Bloody Accounts','All damage ×1.4, theirs and yours.'],drain:['Bankrupt Minds','Foes lose 10% Mind, your party gains it.'],free:['Free of Charge','Abilities cost no Spirit.']};
function setRule(r,fav){B.rule=r;const [n,d]=RULES[r];banner(`Disorder: ${n}`,'#8ab0a0');setTimeout(()=>{if(B)toast(`<b>${n}</b>: ${d}`);},300);}
const _v9Round53=v9Round;v9Round=function(){_v9Round53();if(!B||B.over)return;for(const p of Object.values(B.P))if(p.fx.foresight&&--p.fx.foresight<=0)delete p.fx.foresight;const P=aliveP().map(k=>[k,B.P[k]]),E=aliveE().map(k=>[k,B.E[k]]);
 if(P.some(([k,p])=>p.fx.songcalm))for(const [k,p] of P){p.mind=Math.min(p.mmax,p.mind+6);}
 if(P.some(([k,p])=>p.fx.songstorm)&&E.length){const [ek,e]=rand(E),src=P.find(([k,p])=>p.fx.songstorm);const b=bodyOf(U[ek]);fx2({k:'beam',x0:b.x+(Math.random()-.5)*30,y0:0,x1:b.x,y1:b.y,col:'#e0f0ff',life:10});flash=.25;flashCol='200,220,255';
  setTimeout(()=>{if(B&&!B.over&&dz5(ek))applyHit(ek,{h:calc(9,'spirit','',ek,src[0]).v,el:'spirit',sub:'storm song',dot:1});},150);}
 const holy=P.find(([k,p])=>p.fx.holyground>0);
 if(holy){for(const [k,p] of P){const g=Math.round(p.max*.06);p.hp=Math.min(p.max,p.hp+g);num(k,'+'+g,EL.heal,'holy ground');}
  for(const [ek,e] of E){const und=SPIRITY(e.id),v=Math.max(1,Math.round(e.max*(und?.1:.03)));const b=bodyOf(U[ek]);for(let i=0;i<8;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:U[ek].y-4,vx:0,vy:-2-Math.random()*2,life:26,col:i%2?'#fff0b0':'#ffd060'});applyHit(ek,{h:v,el:'spirit',sub:und?'holy ground ×undead':'holy ground',dot:1});}
  for(const [k,p] of P)if(p.fx.holyground&&--p.fx.holyground<=0)delete p.fx.holyground;}
 for(const [ek,e] of E){if(!(e.fx.plague>0)||e.hp<=0)continue;const v=Math.max(1,Math.round(e.max*.03*e.fx.plague));applyHit(ek,{h:v,el:'phys',sub:`plague ×${e.fx.plague}`,dot:1});const b=bodyOf(U[ek]);
  for(let i=0;i<5;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:b.y,vx:(Math.random()-.5)*1.5,vy:-.6,life:30,col:i%2?'#80c040':'#405a20'});
  const others=E.filter(([k2,e2])=>k2!==ek&&e2.hp>0);if(others.length&&Math.random()<.5){const [k2,e2]=rand(others);e2.fx.plague=Math.min(8,(e2.fx.plague||0)+1);const a=bodyOf(U[ek]),c=bodyOf(U[k2]);fx2({k:'orb',x0:a.x,y0:a.y,x1:c.x,y1:c.y,arc:30,r:1,at:.7,pal:['#c0ff80','#80c040','#304a10'],life:22});setTimeout(()=>num(k2,'Plague spreads',STATUS.plague.c),300);}}
 if(B.rule){const dis=P.find(([k,p])=>p.fx.disorder>0);
  if(B.rule==='frenzy')for(const [ek,e] of E)if(aliveE().length>1&&Math.random()<.35){e.fx.frenzy=Math.max(e.fx.frenzy||0,1);num(ek,'Turns','#ff4060');}
  if(B.rule==='drain')for(const [ek,e] of E){const v=Math.round(e.mmax*.1);e.mind=Math.max(0,e.mind-v);num(ek,'-'+v,EL.mind,'drained');for(const [k,p] of P)p.mind=Math.min(p.mmax,p.mind+Math.round(v/P.length));}
  if(dis){if(--dis[1].fx.disorder<=0){delete dis[1].fx.disorder;B.rule=null;toast('The disorder settles. Rules are rules again.');}else setRule(rand(Object.keys(RULES)));}else B.rule=null;}};
// ---- the moves ----
const _custom53=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k],E=B.E[tg];
 const fx=async(kind,t2)=>{const v=playVfx(kind,src,t2?U[t2]:dst,a,t2?[t2]:tgs);return v;};
 if(a.custom==='marionette'){const v=await fx('marionette');await wait(v.impact?v.impact[0]:700);if(!dz5(tg))return 'done';
  if(E.boss){num(tg,'Its threads are too thick','#9a96a4');applyHit(tg,{m:calc(14,'mind','',tg,k).v,sub:'threads'});}
  else if(E.hp<E.max*.5||Math.random()<.3){E.fx.frenzy=3;E.puppetOf=k;num(tg,'Marionette',STATUS.frenzy.c);}else{num(tg,'Resisted','#9a96a4');applyHit(tg,{m:calc(10,'mind','',tg,k).v,sub:'threads'});}
  await wait(Math.max(200,v.ms-(v.impact?v.impact[0]:700)));return 'done';}
 if(a.custom==='reap'){const v=await fx('reap');await wait(v.impact[0]);if(!dz5(tg))return 'done';
  if(E.hp<E.max*.25&&!E.boss){applyHit(tg,{h:E.hp,el:'phys',sub:'reaped'});num(tg,'Reaped','#ff6040');}
  else{const c=calc(18,'phys','blade',tg,k,'phy');const mul=E.boss&&E.hp<E.max*.25?3:1;applyHit(tg,{h:c.v*mul,el:'phys',sub:mul>1?'×3 reaping':c.sub});if(dz5(tg)){E.fx.weakpt=Math.min(5,(E.fx.weakpt||0)+1);num(tg,'Weak Point',STATUS.weakpt.c);}}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='weakinv'){const v=await fx('weakinv');await wait(v.ms);if(!dz5(tg))return 'done';E.fx.weakpt=Math.min(5,(E.fx.weakpt||0)+3);E.fx.revealed=Math.max(E.fx.revealed||0,2);num(tg,`Weak Point ×${E.fx.weakpt}`,STATUS.weakpt.c);return 'done';}
 if(a.custom==='dreamwalk'){const v=await fx('dreamwalk');await wait(500);let mine=Math.round(p.mind*.4+p.spiM*20),theirs=E.mind;banner('The dream','#a080e0');
  for(let i=0;i<3&&dz5(tg);i++){const hit=calc(14,'mind','',tg,k).v,back=Math.round(E.atk*.8);theirs-=hit;mine-=back;
   applyHit(tg,{m:hit,sub:'dream'});await wait(380);p.mind=Math.max(1,p.mind-back);num(k,'-'+back,EL.mind,'dream');await wait(380);if(theirs<=0)break;}
  if(dz5(tg)&&(E.mind<=0||theirs<=0||E.mind<E.mmax*.25)){E.fx.panic=Math.max(E.fx.panic||0,2);E.fx.exposed=Math.max(E.fx.exposed||0,3);applyHit(tg,{h:Math.round(E.max*(E.boss?.08:.2)),el:'phys',sub:'woke up wrong'});num(tg,'Lost in the dream','#c0a0ff');}
  else if(dz5(tg))num(tg,'Wakes up','#9a96a4');await wait(400);return 'done';}
 if(a.custom==='cleanse'){for(const t of tgs){const S=ST(t);if(!S)continue;for(const s of ['panic','blind','weak','unlucky','frenzy','exposed'])delete S.fx[s];}return null;}
 if(a.custom==='oceansong'){const order=['songwar','songcalm','songstorm'];const cur=order.findIndex(s=>aliveP().some(x=>B.P[x].fx[s]));const nx=order[(cur+1)%3];
  for(const x of Object.keys(B.P)){for(const s of order)delete B.P[x].fx[s];B.P[x].fx[nx]=1;}const v=await fx('oceansong');num(k,STATUS[nx].n,STATUS[nx].c);await wait(v.ms);return 'done';}
 if(a.custom==='bindspirit'){const v=await fx('bindspirit');await wait(v.impact[0]);if(dz5(tg))applyHit(tg,{m:calc(11,'mind','',tg,k).v,sub:'spirit torn loose'});p.fx.spirits=Math.min(6,(p.fx.spirits||0)+2);num(k,`Spirits ×${p.fx.spirits}`,STATUS.spirits.c);await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='releasespirits'){const n=p.fx.spirits||0;delete p.fx.spirits;const v=await fx('releasespirits');const list=aliveE();if(!n){await wait(500);if(list[0])applyHit(rand(list),{m:calc(6,'mind','',list[0],k).v,sub:'no spirits'});return 'done';}
  for(let i=0;i<n;i++){await wait(150);const al=aliveE();if(!al.length)break;const t=rand(al);const b=bodyOf(U[t]),s=hd(src);fx2({k:'orb',x0:s.x,y0:s.y-30,x1:b.x,y1:b.y,arc:60,r:2,at:.7,pal:['#ffffff','#a0a8ff','#30306a'],life:18});
   setTimeout(()=>{if(B&&!B.over&&dz5(t))applyHit(t,{h:calc(10,'spirit','',t,k).v,el:'spirit',sub:'spirit'});},260);}await wait(600);return 'done';}
 if(a.custom==='blink'){const v=await fx('blink');await wait(v.impact[0]);if(dz5(tg)){delete E.fx.guard;const c=calc(17,'phys','blade',tg,k,'phy');applyHit(tg,{h:c.v,el:'phys',sub:'from behind '+c.sub});}p.fx.sense=1;num(k,'Afterimage',STATUS.sense.c);await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='travdoor'){const v=await fx('travdoor');await wait(v.ms);if(B.loc&&B.loc.boss){for(const x of aliveP())B.P[x].fx.sense=1;num(k,'Doors for everyone',STATUS.sense.c);return 'done';}
  B.over='fled';G.inFight=0;num(k,'Through the door','#b0e0ff');save();setTimeout(()=>{toast('You step out of the Spirit World somewhere quiet. No rewards, no losses.');page('explore');},900);return 'end';}
 if(a.custom==='stealpower'){const mv=E.q[0]&&MOVES[E.q[0]]&&!MOVES[E.q[0]].self?E.q[0]:E.moves.find(x=>MOVES[x]&&!MOVES[x].self)||'strike';const v=await fx('stealpower');await wait(v.impact[0]);
  if(dz5(tg)){p.stolen={mv,from:E.n};if(E.moves.length>1)E.moves=E.moves.filter(x=>x!==mv);E.q=E.q.map(x=>x===mv?(E.moves[0]||'strike'):x);applyHit(tg,{m:calc(8,'mind','',tg,k).v,sub:'stolen'});num(k,'Stole '+(MOVES[mv]||MOVES.strike).n,'#e0e0a0');}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='usestolen'||a.custom==='usegrazed'){const g=a.custom==='usestolen'?p.stolen:G.graze[p.m.id];if(!g)return 'done';const M=MOVES[g.mv]||MOVES.strike;const list=M.all?aliveE():[tg];
  const v=playVfx(a.custom==='usestolen'?'stolenuse':'grazeduse',src,dst,a,list);await wait(v.impact[0]);
  for(const t of list){if(!dz5(t))continue;const c=calc(13*(M.m||1),M.el==='mind'?'mind':'phys','',t,k,'spi');applyHit(t,M.el==='mind'?{m:c.v,sub:M.n}:{h:c.v,el:'phys',sub:M.n,...(M.mind?{m:Math.round(c.v*.4)}:{})});}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='purehalo'){for(const x of aliveP())B.P[x].fx.holyground=3;const v=await fx('purehalo');num(k,'Holy Ground',STATUS.holyground.c);await wait(v.ms);return 'done';}
 if(a.custom==='spreadplague'){const v=await fx('spreadplague');await wait(v.impact[0]);for(const t of aliveE()){const S=B.E[t];S.fx.plague=Math.min(8,(S.fx.plague||0)+2);applyHit(t,{m:calc(5,'mind','',t,k).v,sub:'fever'});num(t,`Plague ×${S.fx.plague}`,STATUS.plague.c);}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='agony'){const n=E.fx.plague||0;const v=await fx('agony');await wait(v.impact[0]);if(dz5(tg)){delete E.fx.plague;const c=calc(n?7*n:10,'spirit','',tg,k);applyHit(tg,{h:c.v,el:'spirit',m:n?Math.round(4*n*(p.pow||1)):0,sub:n?`agony ×${n}`:'agony'});}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='chartstar'){p.fx.stars=Math.min(3,(p.fx.stars||0)+1);p.fx.ward=(p.fx.ward||0)+Math.round(5*(p.pow||1));const v=await fx('chartstar');num(k,`Stars ×${p.fx.stars}`,STATUS.stars.c);await wait(v.ms);return 'done';}
 if(a.custom==='starpillar'){const n=p.fx.stars||0;delete p.fx.stars;a._stars=n;const v=await fx('starpillar');await wait(v.impact[0]);
  for(const t of aliveE()){const c=calc(7*(1+n),'spirit','',t,k);applyHit(t,{h:c.v,el:'spirit',sub:n?`${n} stars`:'no stars'});if(n>=3&&dz5(t)&&Math.random()<.6){B.E[t].fx.panic=Math.max(B.E[t].fx.panic||0,1);num(t,'Starlight Cage',STATUS.panic.c);}}
  await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='predict'){for(const x of aliveP())B.P[x].fx.foresight=2;for(const t of aliveE())B.E[t].fx.revealed=Math.max(B.E[t].fx.revealed||0,2);const v=await fx('predict');num(k,'Foresight',STATUS.foresight.c);await wait(v.ms);return 'done';}
 if(a.custom==='graze'){const v=await fx('graze');await wait(v.impact[0]);if(!dz5(tg))return 'done';
  if(E.hp<=E.max*.3&&!E.boss){const mv=E.moves.filter(x=>MOVES[x]&&!MOVES[x].self).sort((x,y)=>(MOVES[y].m||1)-(MOVES[x].m||1))[0]||'strike';G.graze=G.graze||{};G.graze[p.m.id]={mv,from:E.n};
   applyHit(tg,{h:E.hp,el:'spirit',sub:'grazed'});num(k,'Soul: '+(MOVES[mv]||MOVES.strike).n,'#c02838');p.hp=Math.min(p.max,p.hp+Math.round(p.max*.15));save();}
  else{applyHit(tg,{m:calc(14,'mind','',tg,k).v,sub:'the soul holds on'});}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='soulguide'){const down=Object.keys(B.P).find(x=>B.P[x].hp<=0);const v=await fx('soulguide',down||k);await wait(v.ms);
  if(down){const D=B.P[down];D.hp=Math.round(D.max*.3);D.mind=Math.max(D.mind,Math.round(D.mmax*.3));delete U[down].down;U[down].dying=0;U[down].gone=0;num(down,'Back on their feet','#8ff0a0');}
  else for(const x of aliveP()){const Q=B.P[x];Q.mind=Math.min(Q.mmax,Q.mind+Math.round(12*(p.pow||1)));num(x,'+Mind',EL.mind);}return 'done';}
 if(a.custom==='disorder'){p.fx.disorder=3;const v=await fx('disorder');setRule(rand(Object.keys(RULES)));await wait(v.ms);return 'done';}
 if(a.custom==='tilt'){const v=await fx('tilt');const d=aliveP().map(x=>B.P[x]).find(q=>q.fx.disorder>0);if(d)d.fx.disorder++;else p.fx.disorder=2;setRule(rand(['frenzy','drain','free']));await wait(v.ms);return 'done';}
 return _custom53(a,k,tg,src,dst,tgs);};
// potion in a fight
const _custom53b=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(a.custom!=='drinkpot')return _custom53b(a,k,tg,src,dst,tgs);const m=B.P[k].m;const i=(G.pots||[]).findIndex(p=>potFor(p.f,m));if(i<0){num(k,'No potion','#9a96a4');return 'done';}
 const f=G.pots[i].f,b=bodyOf(src);fx2({k:'pix',r:'plus',pal:{g:PATHS[f.replace(/\d/g,'')].eye},x:b.x,y:b.y-50,life:30,s:4});anim(src,'mind',80);await wait(500);
 const was=m.seq,r=drinkPot(i,m.id);if(r==='mirror'){B.over='fled';return 'end';}
 if(r==='ok'){num(k,`${seqName(m)}!`,'#ffe0a0');banner(`${m.name} becomes a ${seqName(m)}`,PATHS[m.path].eye);}else if(r==='fail'){num(k,'The potion burns','#e8a49a');}
 await wait(900);return 'done';};
// ---- the pixel VFX for every Seq 5 ability ----
const _playVfx53=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src||!dst)return _playVfx53(kind,src,dst,a,tgs);
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst);
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 switch(kind){
  case 'marionette':{anim(src,'mind',90);fx2({k:'dim',v:.4,life:80});for(let i=0;i<5;i++)at(i*70,()=>fx2({k:'ribbon',x0:hs.x+(i-2)*8,y0:hs.y-60,x1:h.x+(i-2)*10,y1:h.y-20+i*14,col:i%2?'#f0e0b0':'#c9a24a',life:40}));
   at(420,()=>{fx2({k:'shock',x:bd.x,y:dst.y-2,col:'#c9a24a',r0:50,r1:8,life:24,w:3,flat:1});burst(h.x,h.y,10,['#f0e0b0','#c9a24a'],3);});return {ms:1000,impact:[460]};}
  case 'threads':{anim(src,'mind',90);each((u,i)=>{const hh=hd(u);for(let j=0;j<3;j++)at(i*60+j*60,()=>fx2({k:'ribbon',x0:hs.x,y0:hs.y-40,x1:hh.x+(j-1)*12,y1:hh.y+j*20,col:'#f0e0b0',life:34}));at(300+i*60,()=>burst(hh.x,hh.y+20,6,'#f0e0b0',2));});return {ms:950,impact:[340]};}
  case 'reap':{lungeTo(src,dst,40,70);at(260,()=>{for(let i=0;i<9;i++)fx2({k:'line',x:bd.x,y:bd.y,a:-.9+i*.05*dr,len:90,d0:10,life:12,col:i%2?'#ff6040':'#ffffff'});fx2({k:'shock',x:bd.x,y:bd.y,col:'#ff4020',r0:10,r1:80,life:18,w:5});burst(bd.x,bd.y,14,['#ff4020','#2a0a0a','#ffffff'],6);shakeT=10;});return {ms:900,impact:[280]};}
  case 'weakinv':{anim(src,'mind',70);for(let i=0;i<3;i++)at(i*120,()=>fx2({k:'cross',x:bd.x+(i-1)*18,y:bd.y-20+i*20,life:30,col:'#ff9a3c'}));at(200,()=>fx2({k:'shock',x:h.x,y:h.y,col:'#ff9a3c',r0:60,r1:10,life:24,w:2}));return {ms:800};}
  case 'dreamwalk':{anim(src,'mind',110);fx2({k:'dim',v:.65,life:150});for(let i=0;i<8;i++)at(i*60,()=>fx2({k:'orb',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,arc:40+i*10,r:1,at:.6,pal:['#ffffff','#c0a0ff','#4a3a7a'],life:28}));
   at(500,()=>{fx2({k:'shock',x:h.x,y:h.y,col:'#c0a0ff',r0:10,r1:140,life:40,w:3});fx2({k:'shock',x:hs.x,y:hs.y,col:'#c0a0ff',r0:10,r1:100,life:40,w:2});});return {ms:900,impact:[500]};}
  case 'placate':{anim(src,'mind',80);each((u,i)=>{const hh=hd(u);at(i*90,()=>{fx2({k:'halo',x:hh.x,y:hh.y-30,col:'#c0d8ff',life:50});for(let j=0;j<5;j++)fx2({k:'ember',x:hh.x+(Math.random()-.5)*30,y:hh.y,vx:0,vy:-1,life:36,col:'#e0e8ff'});});});return {ms:900};}
  case 'oceansong':{anim(src,'mind',100);for(let i=0;i<4;i++)at(i*120,()=>fx2({k:'shock',x:bs.x,y:bs.y-20,col:i%2?'#80d0ff':'#2a8aa0',r0:20,r1:260,life:36,w:3}));
   for(let i=0;i<10;i++)at(i*60,()=>fx2({k:'text',x:bs.x+(Math.random()-.5)*80,y:bs.y-60,t:'♪',col:'#a0e0ff',life:50,vy:-.8,size:14+i%3*4}));return {ms:900};}
  case 'boltarrow':{anim(src,'mind',60);at(220,()=>{fx2({k:'beam',x0:hs.x+dr*20,y0:hs.y,x1:h.x,y1:h.y,col:'#e0f0ff',life:12});fx2({k:'beam',x0:hs.x+dr*20,y0:hs.y+3,x1:h.x,y1:h.y+3,col:'#6ab0ff',life:16});flash=.35;flashCol='200,220,255';});
   at(300,()=>{fx2({k:'shock',x:h.x,y:h.y,col:'#c0e0ff',r0:8,r1:90,life:20,w:4});burst(h.x,h.y,12,['#ffffff','#80c0ff'],7);shakeT=8;});return {ms:850,impact:[310]};}
  case 'bindspirit':{anim(src,'curse',90);fx2({k:'dim',v:.4,life:70});at(200,()=>{fx2({k:'ribbon',x0:h.x,y0:h.y,x1:hs.x,y1:hs.y-20,col:'#a0a8ff',life:30});burst(h.x,h.y,8,['#ffffff','#a0a8ff'],3);});
   for(let i=0;i<2;i++)at(400+i*120,()=>fx2({k:'halo',x:hs.x+(i?20:-20),y:hs.y-50,col:'#a0a8ff',life:40}));return {ms:850,impact:[260]};}
  case 'releasespirits':{anim(src,'curse',100);fx2({k:'dim',v:.5,life:100});fx2({k:'shock',x:bs.x,y:bs.y-30,col:'#a0a8ff',r0:10,r1:120,life:30,w:3});return {ms:700,impact:[200]};}
  case 'blink':{fx2({k:'fade',u:src,life:16});for(let i=0;i<4;i++)at(i*40,()=>fx2({k:'ghostcopy',u:src,x:src.x+(dst.x-src.x)*i/4,y:src.y,life:18}));
   at(200,()=>{fx2({k:'shock',x:bd.x-dr*30,y:bd.y,col:'#b0e0ff',r0:40,r1:6,life:16,w:3});for(let i=0;i<6;i++)fx2({k:'line',x:bd.x,y:bd.y,a:i*1.05,len:50,d0:10,life:12,col:'#e0f4ff'});shakeT=8;});return {ms:750,impact:[240]};}
  case 'travdoor':{anim(src,'mind',90);each((u,i)=>{const b=bodyOf(u);at(i*80,()=>{fx2({k:'shock',x:b.x,y:b.y,col:'#b0e0ff',r0:90,r1:10,life:34,w:4});fx2({k:'halo',x:b.x,y:b.y-40,col:'#e0f4ff',life:40});});});return {ms:900};}
  case 'stealpower':case 'stealintent':{anim(src,'mind',80);at(150,()=>fx2({k:'shock',x:h.x,y:h.y,col:'#e0e0a0',r0:50,r1:6,life:22,w:3}));
   for(let i=0;i<6;i++)at(220+i*50,()=>fx2({k:'orb',x0:h.x,y0:h.y,x1:hs.x,y1:hs.y-10,arc:20+i*6,r:1,at:.7,pal:['#ffffff','#e0e0a0','#6a6a30'],life:22}));return {ms:900,impact:[260]};}
  case 'stolenuse':case 'grazeduse':{const col=kind==='stolenuse'?'#e0e0a0':'#c02838';anim(src,'curse',80);each((u,i)=>{const hh=hd(u);at(200+i*60,()=>{fx2({k:'orb',x0:hs.x,y0:hs.y,x1:hh.x,y1:hh.y,arc:40,r:2,at:.7,pal:['#ffffff',col,'#2a1a1a'],life:20});});
   at(400+i*60,()=>{fx2({k:'shock',x:hh.x,y:hh.y,col,r0:8,r1:70,life:18,w:3});burst(hh.x,hh.y,8,['#ffffff',col],5);});});return {ms:850,impact:[420]};}
  case 'holylight':{anim(src,'mind',100);fx2({k:'dim',v:.5,life:90});at(250,()=>{fx2({k:'flamecol',u:dst,w:30,h:200,life:34,col:'#ffe080'});for(let i=0;i<3;i++)fx2({k:'beam',x0:bd.x+(i-1)*10,y0:0,x1:bd.x+(i-1)*10,y1:dst.y,col:i===1?'#ffffff':'#ffe080',life:26});flash=.5;flashCol='255,240,190';});
   at(330,()=>{fx2({k:'shock',x:bd.x,y:dst.y-2,col:'#ffe080',r0:10,r1:120,life:26,w:6,flat:1});burst(bd.x,bd.y,16,['#ffffff','#ffd060'],6);shakeT=12;});return {ms:1000,impact:[340]};}
  case 'purehalo':{anim(src,'mind',100);for(let i=0;i<3;i++)at(i*150,()=>fx2({k:'shock',x:540,y:500,col:'#ffe090',r0:40,r1:520,life:40,w:4,flat:1}));
   each((u,i)=>{const hh=hd(u);at(200+i*80,()=>fx2({k:'halo',x:hh.x,y:hh.y-34,col:'#ffe090',life:60}));});return {ms:950};}
  case 'spreadplague':{anim(src,'curse',90);fx2({k:'dim',v:.35,life:90});each((u,i)=>{const b=bodyOf(u);at(150+i*80,()=>{fx2({k:'orb',x0:hs.x,y0:hs.y,x1:b.x,y1:b.y,arc:50,r:2,at:.7,pal:['#c0ff80','#80c040','#304a10'],life:24});});
   at(360+i*80,()=>{for(let j=0;j<10;j++)fx2({k:'ember',x:b.x+(Math.random()-.5)*40,y:b.y+(Math.random()-.5)*40,vx:(Math.random()-.5),vy:-.5,life:40,col:j%2?'#80c040':'#3a5a1a'});});});return {ms:950,impact:[380]};}
  case 'agony':{anim(src,'curse',80);at(200,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col:'#80c040',r0:80,r1:6,life:22,w:5});});at(380,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col:'#c02040',r0:6,r1:110,life:24,w:6});burst(bd.x,bd.y,18,['#80c040','#c02040','#ffffff'],7);shakeT=12;});return {ms:900,impact:[400]};}
  case 'chartstar':{anim(src,'mind',80);const n=(B&&B.P[src.key]&&B.P[src.key].fx.stars)||1;for(let i=0;i<n;i++)at(i*90,()=>{fx2({k:'star',x:bs.x-60+i*60,y:bs.y-150,col:'#c0c8ff',life:60,big:1});fx2({k:'beam',x0:bs.x-60+i*60,y0:bs.y-150,x1:bs.x,y1:bs.y-40,col:'#8090e0',life:14});});return {ms:800};}
  case 'starpillar':{const n=Math.max(1,(a&&a._stars)||1);anim(src,'mind',110);fx2({k:'dim',v:.6,life:120});each((u,i)=>{const b=bodyOf(u);at(200+i*80,()=>{for(let j=0;j<n+1;j++)fx2({k:'beam',x0:b.x+(j-n/2)*10,y0:0,x1:b.x+(j-n/2)*10,y1:u.y,col:j%2?'#ffffff':'#a0a8ff',life:24});
   fx2({k:'shock',x:b.x,y:u.y-2,col:'#c0c8ff',r0:10,r1:60+n*20,life:26,w:5,flat:1});burst(b.x,b.y,8+n*4,['#ffffff','#a0a8ff'],6);});});at(260,()=>{shakeT=6+n*3;flash=.2+n*.1;flashCol='200,210,255';});return {ms:1000,impact:[300]};}
  case 'predict':{anim(src,'mind',90);for(let i=0;i<7;i++)at(i*50,()=>fx2({k:'star',x:200+i*120,y:60+((i*37)%50),col:'#e0d0ff',life:60}));each((u,i)=>{const hh=hd(u);at(250+i*80,()=>fx2({k:'shock',x:hh.x,y:hh.y,col:'#e0d0ff',r0:40,r1:8,life:22,w:2}));});return {ms:850};}
  case 'starcurse':{anim(src,'mind',70);at(120,()=>fx2({k:'star',x:hs.x,y:hs.y-70,col:'#c080ff',life:30,big:1}));at(260,()=>{fx2({k:'beam',x0:hs.x,y0:hs.y-70,x1:h.x,y1:h.y,col:'#c080ff',life:16});fx2({k:'beam',x0:hs.x,y0:hs.y-68,x1:h.x,y1:h.y+2,col:'#ffffff',life:10});});
   at(330,()=>{fx2({k:'shock',x:h.x,y:h.y,col:'#c080ff',r0:8,r1:80,life:20,w:4});burst(h.x,h.y,10,['#ffffff','#c080ff','#4a2a6a'],5);});return {ms:850,impact:[340]};}
  case 'graze':{anim(src,'curse',100);fx2({k:'dim',v:.5,life:100});at(250,()=>{for(let i=0;i<10;i++)fx2({k:'orb',x0:bd.x+(Math.random()-.5)*30,y0:bd.y,x1:hs.x,y1:hs.y,arc:20+i*5,r:1,at:.8,pal:['#ffffff','#e08090','#6a1020'],life:30});});return {ms:1000,impact:[300]};}
  case 'soulguide':{anim(src,'mind',100);at(200,()=>{fx2({k:'beam',x0:bd.x,y0:0,x1:bd.x,y1:dst.y,col:'#e0e8ff',life:30});fx2({k:'halo',x:h.x,y:h.y-30,col:'#ffffff',life:60});for(let i=0;i<12;i++)fx2({k:'ember',x:bd.x+(Math.random()-.5)*30,y:dst.y,vx:0,vy:-2,life:40,col:'#e0e8ff'});});return {ms:1000};}
  case 'disorder':case 'tilt':{anim(src,'curse',90);fx2({k:'dim',v:.35,life:80});for(let i=0;i<8;i++)at(i*60,()=>fx2({k:'text',x:200+Math.random()*700,y:120+Math.random()*200,t:['?','!','✺','§'][i%4],col:i%2?'#8ab0a0':'#e0e0e0',life:40,vy:-.6,size:18}));
   at(300,()=>fx2({k:'shock',x:540,y:420,col:'#8ab0a0',r0:20,r1:400,life:30,w:3}));return {ms:850};}
 }
 return _playVfx53(kind,src,dst,a,tgs);};
// a few Seq 5 creatures live outside Amantha
Object.assign(MOBS,{
 dreamrat:MB('Dream-Eating Rat',5,330,320,24,18,['bite','curse','lull'].filter(x=>MOVES[x]),LK('rabbit',{col:'#5a4a5a',eyec:'#e0a0ff'}),{drop:[['ratheart',.5]],gold:110,dodge:20}),
 danceturtle:MB('Enchanted Dancing Giant Turtle',5,460,260,22,8,['bite','ward','wave'],{model:'mound',hound:1,col:'#2a6a5a',eyec:'#80ffe0'},{drop:[['turtlecrystal',.5]],gold:110}),
 sirenqueen:MB('Siren Matriarch',5,320,380,24,15,['wail','curse','bite'],{model:'bird',hound:1,col:'#1a5a6a',eyec:'#a0ffff'},{drop:[['sirenthroat',.5]],gold:110,dodge:15}),
 jellyfish:MB('Crystal Jellyfish',5,300,340,23,12,['wave','curse','ward'],LK('wraith',{col:'#80c0e0',eyec:'#ffffff'}),{drop:[['jellycluster',.5],['tideshell',.6]],gold:110,dodge:15}),
 obninsk:MB('Obninsk',5,640,300,27,7,['bite','smash','drag'],LK(MOBS.marlin?'marlin':'squid',{col:'#1a2a3a',eyec:'#ff4020'}),{drop:[['jellycluster',.3]],gold:160})});
if(MOBS.ancientwraith)MOBS.ancientwraith.drop.push(['wraithdust',.4]);
REGIONS.sea.locs.push({id:'sea5',n:'The Singing Deep',d:'Far past the whale roads, where the sea gets louder than the wind. Sequence 5 waters.',pool:['sirenqueen','jellyfish','obninsk'],cnt:[2,3],scene:'reef',dz:5,open:()=>actP().some(m=>m.path&&m.seq<=6),rumor:'Sailors won\'t talk about the waters past the whales. (Reach Sequence 6.)'});
{const l=REGIONS.backlund.locs.find(x=>x.id==='b6');if(l)l.pool.push('dreamrat');}
{const l=REGIONS.pritz.locs.find(x=>x.id==='p6');if(l)l.pool.push('danceturtle');}
// formulas: the Backlund gathering's rare stock now reaches Seq 5
for(const p of PK)VENUES.gather_backlund.rare[p+5]=5750;
// groups give formulas up to Seq 5 now
facGift=function(f){const F=FACS[f.id];const p=F.path||(me()&&me().path);if(!p)return null;
 const m=G.party.find(x=>x.path===p&&!x.merc),s=(m?m.seq:10)-1;if(!F.path&&G.fac.mi<2)return null;
 if(s<5||!facF(p,s)||G.formulas[p+s])return null;G.formulas[p+s]=1;knowPath(p);return `the ${PATHS[p].seq[seqIdx(s)]} formula`;};

// ======================= v54: Twilight Giant, Death and Justiciar (Seq 9-5, LotM wiki) =======================
const cpCaps=k=>PATHS[k].caps.map(c=>({...c}));
PATHS.giant={n:'Twilight Giant',alias:'Warrior Pathway',eye:'#e0b050',seq:['Warrior','Pugilist','Weapon Master','Dawn Paladin','Guardian','Demon Hunter','Silver Knight','Glory','Hand of God','Twilight Giant'],
 d:['Combat Mastery: no weapon or armour is beyond them. A body far past any human\'s.','Pugilist: the body itself shrugs off Beyonder powers. Close combat like no one else.','Weapon Master: the more dangerous the weapon, the better they use it.',
  'Dawn Paladin: the Sword and Armor of Dawn, and sacred light over the whole field.','Guardian: kneel, plant the sword, and nothing gets past. Strength of Giants.'],
 sk:[['tgstrike','tgbrace'],['pugcombo','ironbody'],['wmastery','disarm'],['dawnsword','dawnarmor'],['protection','giantstr']],caps:cpCaps('tyrant')};
PATHS.death={n:'Death',alias:'Corpse Collector Pathway',eye:'#9ab8b0',seq:['Corpse Collector','Gravedigger','Spirit Medium','Spirit Guide','Gatekeeper','Undying','Ferryman','Death Consul','Pale Emperor','Death'],
 d:['They know the undead: what they are, and how to put them down. A cold, gloomy presence.','Spirit Communication: the spirits nearby help them.','Spirit Channeling: they speak with natural spirits and the restless dead.',
  'Language of the Dead pulls a spirit out of its body. Corpses rise and fight for them.','Gatekeeper: the Door to the Underworld, carried on the palm. It pulls.'],
 sk:[['undeadlore','coldtouch'],['spiritcall','gravespade'],['channel','possess'],['langdead','raisedead'],['underdoor','deathmark']],caps:cpCaps('dark')};
PATHS.just={n:'Justiciar',alias:'Arbiter Pathway',eye:'#e0d8a0',seq:['Arbiter','Sheriff','Interrogator','Judge','Disciplinary Paladin','Imperative Mage','Chaos Hunter','Balancer','Hand of Order','Justiciar'],
 d:['Authority: people believe them and obey. They keep the order of a place.','Jurisdiction: a place that is theirs. They never forget a face.','Illusory torture devices, Psychic Lashing and Psychic Piercing: lightning that strikes the spirit.',
  'A Judge\'s verdicts bind. Some things are simply not allowed near them.','Punishment: choose a target, glow like dawn, and carry out the sentence.'],
 sk:[['authority','order'],['jurisdiction','recognize'],['psylash','torture'],['verdict','sentence'],['punish','execution']],caps:cpCaps('emp')};
const NEWP2=['giant','death','just'];
// their own lean: giants are bodies, Death is spirit, Justiciars are mind
for(const c of PATHS.giant.caps){c.phy=Math.round(c.phy*1.1);c.end=Math.round(c.end*1.15);c.spi=Math.round(c.spi*.85);}
for(const c of PATHS.death.caps){c.spi=Math.round(c.spi*1.05);c.spd=Math.round(c.spd*.9);}
for(const c of PATHS.just.caps){c.mnd=Math.round(c.mnd*1.12);c.spi=Math.round(c.spi*1.1);c.phy=Math.round(c.phy*.92);}
for(const k of NEWP2){PK.push(k);const P=PATHS[k];P.caps.length=4;P.caps[4]={};for(const s in STATS)P.caps[4][s]=Math.round(P.caps[3][s]*1.4);}
for(let i=FUTURE.length-1;i>=0;i--)if(['Death','Twilight Giant','Justiciar'].includes(FUTURE[i][0]))FUTURE.splice(i,1);
// ---- statuses ----
Object.assign(STATUS,{
 thrall:{g:'☠',c:'#c8d0c0',n:'Risen Dead',d:'A skeleton fights at your side: it strikes a foe each round.',u:'rounds'},
 jurisd:{g:'⚖',c:'#e0d8a0',n:'Under Jurisdiction',d:'Loses Ward, Guard and Rage each round, and 4% Mind.',u:'rounds'},
 banmind:{g:'⊘',c:'#c8a0ff',n:'Forbidden: Mind',d:'Its Mind attacks fail.',u:'rounds'},
 banphys:{g:'⊘',c:'#e6e6ea',n:'Forbidden: Physical',d:'Its physical attacks fail.',u:'rounds'},
 punished:{g:'☀',c:'#ffd080',n:'Punished',d:'Chosen for Punishment: your Disciplinary Paladin deals +60% to it.'}});
// ---- skills ----
Object.assign(SKILLS,{
 tgstrike:{n:'Warrior\'s Strike',sp:3,tg:'foe',tag:'Heavy Physical',d:'Any weapon, used well',hit:{el:'phys',base:12,acc:95,sc:'phy'},vfx:'tgstrike'},
 tgbrace:{n:'Shield Up',sp:3,tg:'self',tag:'Guard · Ward',d:'Brace behind your guard: Guard, Ward 6',st:{k:'guard',v:1},also:{k:'ward',v:6},vfx:'tgbrace'},
 pugcombo:{n:'Pugilist\'s Combo',sp:4,tg:'foe',tag:'Light Physical ×3',d:'Jab, jab, hook',hit:{el:'phys',base:5,n:3,acc:95,sc:'phy'},vfx:'pugcombo'},
 ironbody:{n:'Supernatural Resistance',sp:4,tg:'self',tag:'Ward · Cleanse',d:'The body shrugs it off: Ward 12, and daze, blindness and weakness lift',st:{k:'ward',v:12},custom:'cleanse',vfx:'ironbody'},
 wmastery:{n:'Weapon Mastery',sp:6,tg:'foe',tag:'Heavy · Scales with Weapon',d:'Whatever you hold, you hold like a master. The heavier the weapon, the harder it lands',custom:'tgweapon',vfx:'wmastery'},
 disarm:{n:'Disarm',sp:5,tg:'foe',tag:'Weaken · Expose',d:'Knock the weapon aside: Weakened 3, exposed 1',st:{k:'weak',v:3},also:{k:'exposed',v:1},vfx:'disarm'},
 dawnsword:{n:'Sword of Dawn',sp:8,tg:'foe',tag:'Heavy Physical',d:'A greatsword of morning light, swung like a train',hit:{el:'phys',base:22,acc:95,sc:'phy'},vfx:'dawnsword'},
 dawnarmor:{n:'Armor of Dawn',sp:7,tg:'self',tag:'Ward · Guard',d:'Silver armour of light, weightless: Ward 24, Guard',st:{k:'ward',v:24},also:{k:'guard',v:1},vfx:'dawnarmor'},
 protection:{n:'Protection',sp:9,tg:'party',tag:'Party Guard · Ward · Taunt',d:'Kneel and plant the sword. A wall of dawn: party Guard and Ward 16, and every foe must come at you',custom:'protection',vfx:'protection'},
 giantstr:{n:'Strength of Giants',sp:9,tg:'foe',tag:'Huge Physical · Stagger',d:'A blow no human body could throw: 40% it loses its turn',hit:{el:'phys',base:28,acc:90,sc:'phy'},st:{k:'panic',v:1,ch:.4,lab:'Staggered'},vfx:'giantstr'},
 undeadlore:{n:'Knowledge of the Dead',sp:3,tg:'foe',tag:'Reveal · Expose',d:'You know what killed it, and what keeps it moving: revealed 2, exposed 2',st:{k:'revealed',v:2},also:{k:'exposed',v:2},vfx:'undeadlore'},
 coldtouch:{n:'Corpse-Cold Touch',sp:3,tg:'foe',tag:'Medium Physical · Weaken',d:'Hands as cold as the ones you wash: Weakened 1',hit:{el:'phys',base:9,acc:95,sc:'phy'},st:{k:'weak',v:1},vfx:'coldtouch'},
 spiritcall:{n:'Spirit Communication',sp:5,tg:'foes',tag:'Light Mind · All · Blind',d:'Ask the dead nearby for help. They cover every foe\'s eyes: Blinded 1',hit:{el:'mind',base:7,acc:100,sc:'spi'},st:{k:'blind',v:1},vfx:'spiritcall'},
 gravespade:{n:'Gravedigger\'s Spade',sp:4,tg:'foe',tag:'Heavy Physical · ×2 Undead',d:'Put it back in the ground',hit:{el:'phys',base:13,acc:95,sc:'phy'},vfx:'gravespade'},
 channel:{n:'Spirit Channeling',sp:6,tg:'foe',tag:'Heavy Spirit',d:'Let a dead soul speak through you, and scream',hit:{el:'spirit',base:16,acc:100,sc:'spi'},vfx:'channel'},
 possess:{n:'Possession',sp:6,tg:'foe',tag:'Turn · 2 Rounds',d:'A loitering spirit climbs inside it: 55% it fights its own side for 2 rounds',st:{k:'frenzy',v:2,ch:.55,lab:'Possessed'},vfx:'possess'},
 langdead:{n:'Language of the Dead',sp:8,tg:'foe',tag:'Heavy Mind · Daze',d:'A word that tells its spirit to leave the body: 30% it goes still',hit:{el:'mind',base:20,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.3,lab:'Spirit loosened'},vfx:'langdead'},
 raisedead:{n:'Raise the Dead',sp:9,tg:'self',tag:'Summon · 4 Rounds',d:'A skeleton climbs out of the floor and fights beside you for 4 rounds',custom:'raisedead',vfx:'raisedead'},
 underdoor:{n:'Door to the Underworld',sp:11,tg:'foes',tag:'Heavy · All · Pull Under',d:'Open the door on your palm. Everything is pulled toward it; the weakest go through',custom:'underdoor',vfx:'underdoor'},
 deathmark:{n:'Underworld Mark',sp:7,tg:'foe',tag:'Expose · Weaken',d:'The door\'s mark, pressed onto it: exposed 3, Weakened 2',st:{k:'exposed',v:3},also:{k:'weak',v:2},vfx:'deathmark'},
 authority:{n:'Authority',sp:4,tg:'foe',tag:'Command',d:'"Stop." 60% it obeys and loses its turn',st:{k:'panic',v:1,ch:.6,lab:'Obeys'},vfx:'authority'},
 order:{n:'Order',sp:4,tg:'foes',tag:'Weaken · All',d:'Keep the peace: nobody strikes hard while you watch. Every foe Weakened 1',st:{k:'weak',v:1},vfx:'order'},
 jurisdiction:{n:'Jurisdiction',sp:6,tg:'foes',tag:'Zone · 3 Rounds',d:'This street is yours. Foes in it lose Ward, Guard and Rage each round, and 4% Mind',st:{k:'jurisd',v:3},vfx:'jurisdiction'},
 recognize:{n:'Recognition',sp:4,tg:'foe',tag:'Reveal · Expose',d:'You never forget a face, or its tells: revealed 3, exposed 2',st:{k:'revealed',v:3},also:{k:'exposed',v:2},vfx:'recognize'},
 psylash:{n:'Psychic Lashing',sp:6,tg:'foe',tag:'Mind ×2',d:'Lightning on the whip. It strikes the spirit, not the body',hit:{el:'mind',base:9,n:2,acc:100,sc:'spi'},vfx:'psylash'},
 torture:{n:'Illusory Torture',sp:6,tg:'foe',tag:'Medium Mind · Daze · Expose',d:'A branding iron that isn\'t there: 50% it breaks for a turn, exposed 2',hit:{el:'mind',base:11,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.5,lab:'Interrogated'},also:{k:'exposed',v:2},vfx:'torture'},
 verdict:{n:'Verdict: Forbid',sp:8,tg:'foe',tag:'Ban · 2 Rounds',d:'Whatever it was about to do, physical or mental, is forbidden for 2 rounds',custom:'verdict',vfx:'verdict'},
 sentence:{n:'Sentence',sp:7,tg:'foe',tag:'Heavy · Scales with its Statuses',d:'Read out every charge. Each status on it adds to the sentence',custom:'sentence',vfx:'sentence'},
 punish:{n:'Punishment',sp:8,tg:'foe',tag:'Heavy Physical · Mark',d:'Choose it for Punishment. You glow like dawn, and deal +60% to it for the rest of the fight',hit:{el:'phys',base:15,acc:100,sc:'phy'},st:{k:'punished',v:99},vfx:'punish'},
 execution:{n:'Execution',sp:10,tg:'foe',tag:'Huge Physical · ×2 Punished & Low',d:'Carry out the sentence. Double on a Punished foe below 40% HP',hit:{el:'phys',base:24,acc:95,sc:'phy'},vfx:'execution'}});
// ---- ingredients and formulas (LotM wiki) ----
const R54={
 giant9:[{blackbeareyes:['A Mutant Black Bear\'s Eyes','eye','#2a2020','blackbear'],bloodhorn:['A Bloodthirsty Rhinoceros Horn','bone','#c04030','bloodrhino']},['onyx','Onyx','crystal','#1a1a20',null]],
 giant8:[{bearheart:['Heart of a Giant Black Bear','organ','#6a2020','giantbear'],wfinger:['Middle Finger of a Forest Wanderer','bone','#b08040','forestwanderer']},['amethyst','Amethyst','crystal','#9a60d0',null]],
 giant7:[{ironpaw:['Left Paw of an Iron Bear','bone','#6a6a70','ironbear'],apeear:['Ear of a Six-Armed Gray Ape','organ','#8a8a8a','grayape']},['arrows','Ten Arrows Dug Up from a Battlefield','bone','#8a7050',null]],
 giant6:[{dawnbreast:['Breastbone of a Dawn Bird','bone','#ffe0a0','dawnbird'],silverpaw:['Right Paw of a Silver Bear','bone','#d0d8e0','silverbear']},['opal','Opal','crystal','#e0f0ff',null]],
 giant5:[{stonecore:['Core of a Stone Giant','orb','#8a8478','stonegiant'],guardears:['Ears of a Forest Guardian','organ','#5a7a3a','forestguardian']},['pungentoil','An Essential Oil with a Pungent Odor','vial','#a0a040',null]],
 death9:[{blackfrog:['A Desiccated Black-Spotted Frog','organ','#3a3a2a','blackfrog'],clothcrystal:['Crystal of a Cloth-Wrapped Person','crystal','#c8c0a8','clothwrapped']},['shroud','A Used Burial Shroud','plant','#d8d0c0',null]],
 death8:[{croweye:['Eyeball of a Death-Calling Crow','eye','#1a1a1a','deathcrow'],bloodrose:['A Cemetery Blood Rose','plant','#8a1020','bloodrose']},['crowfeather','Death-Calling Crow Feathers','plant','#202024','deathcrow']],
 death7:[{catpaw:['Forepaw of a Phantom Cat','bone','#c0c8e0','phantomcat'],swcrystal:['Spirit World Crystal','crystal','#b080ff','crystalspirit']},['soil',null]],
 death6:[{deathshadow:['Shadow of Death','orb','#10101a','deathshadow'],lichsoul:['Soul of a Pale Lich','orb','#d0e0e0','palelich']},['lichbone','Fragmented Bones of a Pale Lich','bone','#e0e0d8','palelich']],
 death5:[{wandererskull:['Skull of an Underworld Wanderer','bone','#a8a8a0','underwanderer'],thousandcore:['Crystal Core of a Thousand-Armed Wraith','crystal','#8090a0','thousandwraith']},['spiderlily','Red Spider Lily Essential Oil','vial','#c01020',null]],
 just9:[{maneskin:['Facial Skin of a White-Maned Hunter','organ','#e0d0b0','whitemane'],falconfeathers:['Tail Feathers of an Imperial Crown Falcon','plant','#e0c060','crownfalcon']},['olive','A Green Olive','plant','#6a8a3a',null]],
 just8:[{wormeyes:['Eyes of a Fear Demon Worm','eye','#6a2040','fearworm'],warbearpaw:['Right Paw of a Silver War Bear','bone','#c0c8d0','warbear']},['designation','A Sheriff\'s Letter of Designation','plant','#e0d8c0',null]],
 just7:[{snakehorn:['Horn of a Flash-Patterned Black Snake','bone','#202838','flashsnake'],lakedust:['Dust of a Lake Spirit','ash','#80a0c0','lakespirit']},['tourmaline','Tourmaline','crystal','#202020',null]],
 just6:[{feudalscalp:['Scalp of a Black Domain Feudal Lord','organ','#3a2a3a','feudallord'],tigertail:['Tail of a Strange-Patterned Giant Tiger','plant','#d08030','giantiger']},['gavel','A Gavel Used for Over Ten Years','bone','#6a4a2a',null]],
 just5:[{apeheart:['Heart of a Metal Giant Ape','organ','#7a7a80','metalape'],stonespikes:['Forehead Spikes of a Vengeful Stone Spirit','crystal','#6a6a60','stonespirit']},['lambtail','Tail of a Black Lamb','plant','#1a1a1a',null]]};
for(const [f,[mains,[xid,xn,xic,xcol]]] of Object.entries(R54)){const main={};for(const [id,[n,ic,col]] of Object.entries(mains)){MATS[id]=NM7(n,ic,col,'');main[id]=n;}if(xn)MATS[xid]=NM7(xn,xic,xcol,'');RECIPE[f]={main,extra:xid};
 const p=f.replace(/\d/g,''),s=+f.slice(-1),P=PATHS[p];MATS['c_'+f]={n:`${P.seq[seqIdx(s)]} Characteristic`,ic:['orb',P.eye],d:`Left behind by a Sequence ${s} ${P.n} Beyonder. Replaces the main ingredients of the ${P.seq[seqIdx(s)]} potion.`,char:1,sell:{9:60,8:160,7:420,6:1100,5:3200}[s]};}
// ---- acting ----
Object.assign(ACTS,{
 giant:[[AE('Fight: use Warrior\'s Strike 5 times','skill:tgstrike',5),AE('Win 3 fights in the wilds','wild',3)],[AE('Box: throw 4 combos','skill:pugcombo',4),AE('Win 2 fights without losing any HP','clean',2)],[AE('Master the weapon: use Weapon Mastery 5 times','skill:wmastery',5),AE('Disarm 3 foes','skill:disarm',3)],
  [AE('Swing the Sword of Dawn 5 times','skill:dawnsword',5),AE('Win a boss fight','boss',1)],[AE('Protect: use Protection 4 times','skill:protection',4),AE('Strength of Giants 4 times','skill:giantstr',4),AE('Win 3 fights in Amantha','amantha',3)]],
 death:[[AE('Study the dead: use Knowledge of the Dead 4 times','skill:undeadlore',4),AE('Put 4 undead to rest','undead',4)],[AE('Talk to spirits 4 times','skill:spiritcall',4),AE('Bury 5 undead','undead',5)],[AE('Channel 4 spirits','skill:channel',4),AE('Possess 3 foes','skill:possess',3)],
  [AE('Speak the Language of the Dead 4 times','skill:langdead',4),AE('Raise the dead 3 times','skill:raisedead',3)],[AE('Open the Door 4 times','skill:underdoor',4),AE('Mark 3 foes','skill:deathmark',3),AE('Put 8 undead to rest','undead',8)]],
 just:[[AE('Command: use Authority 4 times','skill:authority',4),AE('Keep Order 3 times','skill:order',3)],[AE('Claim your jurisdiction 4 times','skill:jurisdiction',4),AE('Recognise 4 foes','skill:recognize',4)],[AE('Interrogate: Illusory Torture 4 times','skill:torture',4),AE('Psychic Lashing 4 times','skill:psylash',4)],
  [AE('Pass 4 verdicts','skill:verdict',4),AE('Sentence 4 foes','skill:sentence',4)],[AE('Punish 4 foes','skill:punish',4),AE('Carry out 3 executions','skill:execution',3),AE('Win a boss fight','boss',1)]]});
// ---- their creatures ----
Object.assign(MOBS,{
 blackbear:MB('Mutant Black Bear',9,52,18,8,7,['strike','smash','bite'],LK('lostb',{col:'#1a1614',eyec:'#ff4020'}),{drop:[['blackbeareyes',.5]]}),
 bloodrhino:MB('Bloodthirsty Rhinoceros',9,58,16,8,6,['strike','pounce','smash'],LK('lostb',{col:'#7a4a40',eyec:'#ff2020'}),{drop:[['bloodhorn',.5]]}),
 giantbear:MB('Giant Black Bear',8,88,26,12,8,['strike','smash','roar'],LK('lostb',{col:'#201a18',eyec:'#ff6020'}),{drop:[['bearheart',.5]]}),
 forestwanderer:MB('Forest Wanderer',8,66,30,11,13,['strike','pounce','bite'],LK('lostb',{col:'#a07040',eyec:'#ffe060'}),{drop:[['wfinger',.5]],dodge:10}),
 ironbear:MB('Iron Bear',7,170,70,15,8,['strike','smash','ward'],LK('lostb',{col:'#5a5a62',eyec:'#ffb040'}),{drop:[['ironpaw',.5]]}),
 grayape:MB('Six-Armed Gray Ape',7,140,90,16,14,['strike','pounce','strike'],LK('lostb',{col:'#7a7a80',eyec:'#ff3030'}),{drop:[['apeear',.5]],dodge:10}),
 dawnbird:MB('Dawn Bird',6,190,170,21,20,['dive','shriek','dive'].filter(x=>MOVES[x]),LK('parrot',{col:'#e0c070',eyec:'#ffffff'}),{drop:[['dawnbreast',.5]],gold:60,dodge:20}),
 silverbear:MB('Silver Bear',6,300,150,23,10,['strike','smash','roar'],LK('lostb',{col:'#c8d0d8',eyec:'#203040'}),{drop:[['silverpaw',.5]],gold:60}),
 stonegiant:MB('Stone Giant',5,560,220,27,6,['smash','strike','ward'],LK('lostb',{col:'#6a6458',eyec:'#e0d0a0'}),{drop:[['stonecore',.5]],gold:110}),
 forestguardian:MB('Forest Guardian',5,420,300,24,11,['lash','spore','ward'].filter(x=>MOVES[x]),LK('bramble',{col:'#3a5a2a',eyec:'#c0ff80'}),{drop:[['guardears',.5]],gold:110}),
 blackfrog:MB('Black-Spotted Frog',9,26,22,5,9,['bite','curse','bite'],{model:'mound',hound:1,col:'#2a3a2a',eyec:'#e0ff60'},{drop:[['blackfrog',.5]],gold:5}),
 clothwrapped:MB('Cloth-Wrapped Person',9,40,34,7,7,['strike','wail','drag'],LK('wraith',{col:'#c8c0a8',eyec:'#202020'}),{drop:[['clothcrystal',.5]],undead:1}),
 deathcrow:MB('Death-Calling Crow',8,44,52,9,16,['bite','wail','curse'],LK('parrot',{col:'#141418',eyec:'#e0e0ff'}),{drop:[['croweye',.5],['crowfeather',.6]],dodge:20}),
 bloodrose:MB('Cemetery Blood Rose',8,62,44,9,7,['lash','spore','drag'].filter(x=>MOVES[x]),LK('bramble',{col:'#6a1020',eyec:'#ff4060'}),{drop:[['bloodrose',.6]]}),
 phantomcat:MB('Phantom Cat',7,110,130,14,17,['bite','curse','pounce'],LK('rabbit',{col:'#a0a8c8',eyec:'#ffffff'}),{drop:[['catpaw',.5]],dodge:25}),
 crystalspirit:MB('Spirit World Crystal Wisp',7,90,160,13,14,['curse','wave','ward'],LK('wraith',{col:'#9a70e0',eyec:'#ffffff'}),{drop:[['swcrystal',.5],['soil',.5]],dodge:15}),
 deathshadow:MB('Shadow of Death',6,200,280,22,16,['drain','curse','wail'].filter(x=>MOVES[x]),LK('wraith',{col:'#0c0c14',eyec:'#c0c0c0'}),{drop:[['deathshadow',.5]],gold:60,dodge:20,undead:1}),
 palelich:MB('Pale Lich',6,240,260,21,11,['curse','drain','ward'].filter(x=>MOVES[x]),LK('wraith',{col:'#c8d0d0',eyec:'#40ffc0'}),{drop:[['lichsoul',.5],['lichbone',.6]],gold:60,undead:1}),
 underwanderer:MB('Underworld Wanderer',5,420,380,26,12,['drag','curse','strike'],LK('wraith',{col:'#3a3a40',eyec:'#a0ffe0'}),{drop:[['wandererskull',.5]],gold:110,undead:1}),
 thousandwraith:MB('Thousand-Armed Wraith',5,380,440,27,14,['drag','wail','drain'].filter(x=>MOVES[x]),LK('wraith',{col:'#6a7a8a',eyec:'#ffffff'}),{drop:[['thousandcore',.5]],gold:110,undead:1,dodge:10}),
 whitemane:MB('White-Maned Hunter',9,44,24,8,12,['bite','pounce','roar'],LK('panther',{col:'#c8a060',eyec:'#ffe060'}),{drop:[['maneskin',.5]]}),
 crownfalcon:MB('Imperial Crown Falcon',9,28,22,7,17,['bite','pounce','bite'],LK('parrot',{col:'#a07020',eyec:'#ffe040'}),{drop:[['falconfeathers',.5]],dodge:20}),
 fearworm:MB('Fear Demon Worm',8,64,50,10,9,['bite','wail','drag'],LK('gemworm',{col:'#4a1a2a',eyec:'#ff2060'}),{drop:[['wormeyes',.5]]}),
 warbear:MB('Silver War Bear',8,92,26,12,8,['strike','smash','roar'],LK('lostb',{col:'#b8c0c8',eyec:'#203040'}),{drop:[['warbearpaw',.5]]}),
 flashsnake:MB('Flash-Patterned Black Snake',7,120,100,16,15,['bite','spit','bite'].filter(x=>MOVES[x]),LK('gemworm',{col:'#141820',eyec:'#80c0ff'}),{drop:[['snakehorn',.5]],dodge:15}),
 lakespirit:MB('Lake Spirit',7,100,150,13,12,['wave','curse','ward'],LK('wraith',{col:'#5a80a0',eyec:'#e0ffff'}),{drop:[['lakedust',.5]],dodge:15}),
 feudallord:MB('Black Domain Feudal Lord',6,230,260,22,17,['curse','strike','wave'],{...P_('#1a141c','#6a4a8a'),hat:'none',hair:'#0a0a0a',skin:'#7a8a7a',long:1},{drop:[['feudalscalp',.5]],gold:60,dodge:15}),
 giantiger:MB('Strange-Patterned Giant Tiger',6,280,160,24,18,['bite','pounce','roar'],LK('panther',{col:'#c07028',eyec:'#ffffff'}),{drop:[['tigertail',.5]],gold:60,dodge:10}),
 metalape:MB('Metal Giant Ape',5,520,240,28,12,['smash','strike','pounce'],LK('lostb',{col:'#7a7a84',eyec:'#ff6020'}),{drop:[['apeheart',.5]],gold:110}),
 stonespirit:MB('Vengeful Stone Spirit',5,360,400,25,10,['curse','smash','ward'],LK('wraith',{col:'#6a6a60',eyec:'#ff4030'}),{drop:[['stonespikes',.5]],gold:110,dodge:10})});
for(const k of ['blackbear','bloodrhino','giantbear','forestwanderer','ironbear','grayape','silverbear','warbear'])if(MOBS[k].look)MOBS[k].look.big=0;
for(const [f,[mains,x]] of Object.entries(R54)){for(const [id,a] of Object.entries(mains))if(a[3]&&MOBS[a[3]])MATS[id].d=MOBS[a[3]].n+'s.';if(x[1]&&x[4]&&MOBS[x[4]])MATS[x[0]].d=MOBS[x[4]].n+'s.';}
// ---- where they live in Loen ----
const AddPool=(r,id,...m)=>{const l=REGIONS[r]&&REGIONS[r].locs.find(x=>x.id===id);if(l)l.pool.push(...m.filter(x=>MOBS[x]));};
AddPool('hornacis','hfoot','blackbear','bloodrhino');AddPool('hornacis','hpass','giantbear','forestwanderer','warbear');AddPool('hornacis','hruin','ironbear','grayape');AddPool('hornacis','h6','giantiger');
AddPool('tingen','marsh','blackfrog');AddPool('tingen','cemetery','clothwrapped','deathcrow','bloodrose');AddPool('tingen','woods','whitemane','crownfalcon');AddPool('tingen','t6','deathshadow','palelich');
AddPool('hornacis','hdeep','phantomcat','crystalspirit','flashsnake','lakespirit');AddPool('backlund','sewer','fearworm');AddPool('backlund','b6','feudallord');
// ---- shops for the extra ingredients ----
const VP=(v,o)=>{if(VENUES[v])Object.assign(VENUES[v].pool,o);};
VP('market_tingen',{onyx:12,amethyst:30,shroud:6});VP('market_backlund',{arrows:60,olive:4,gavel:160});VP('market_sea',{tourmaline:70});VP('gather_backlund',{designation:45});
if(VENUES.gather_backlund)VENUES.gather_backlund.formulas=Object.assign(VENUES.gather_backlund.formulas||{},{giant9:75});
if(VENUES.gather_tingen)VENUES.gather_tingen.formulas=Object.assign(VENUES.gather_tingen.formulas||{},{death9:70});
for(const p of NEWP2){VENUES.gather_backlund.rare[p+7]=180;VENUES.gather_backlund.rare[p+6]=480;VENUES.gather_backlund.rare[p+5]=5750;}
// ---- people who teach them ----
CONTACTS.corwin={n:'Mr. Corwin Ash',role:'Undertaker, Tingen',meet:'He buries Raphael Cemetery\'s dead, and makes sure they stay buried.',req:()=>(G.kills.warden||0)>=1,hint:'Someone at Raphael Cemetery has been waiting for the Warden to fall. (Defeat the Grave Warden.)'};
PEOPLE.corwin={at:'bar',look:{coat:'#1a1a1c',trim:'#9ab8b0',hat:'top',hair:'#c8c8c8',skin:'#d8c8b8',long:1},likes:['shroud','clothcrystal','bloodrose'],
 bio:['An undertaker with clean hands and very cold ones.','He talks to the graves while he works. Sometimes they answer.','He has a formula, and he has been looking for someone the dead don\'t frighten.'],
 svc:[{t:1,kind:'formula',f:'death9',price:30},{t:3,kind:'formula',f:'death8',price:80}]};
REGIONS.tingen.contacts.push('corwin');
CONTACTS.whitlock={n:'Judge Whitlock',role:'Magistrate, Backlund',meet:'He has sat on the bench for thirty years and has never once been interrupted.',req:()=>(G.wr.backlund||0)>=3,hint:'A Backlund magistrate notices people who keep the peace. (Win 3 fights in Backlund.)'};
PEOPLE.whitlock={at:'bar',look:{coat:'#2a2a2a',trim:'#e0d8a0',hat:'top',hair:'#e0e0e0',skin:'#e2c4a6',long:1},likes:['olive','gavel','designation'],
 bio:['A magistrate whose verdicts nobody seems able to disobey.','People stand up straighter when he walks in, and don\'t know why.','The Crown\'s own Beyonders came from courts like his, long ago.'],
 svc:[{t:1,kind:'formula',f:'just9',price:30},{t:2,kind:'formula',f:'just8',price:80},{t:3,kind:'formula',f:'just7',price:190},{t:4,kind:'formula',f:'just6',price:480},{t:5,kind:'formula',f:'just5',price:1400}]};
REGIONS.backlund.contacts.push('whitlock');
// ---- the mechanics ----
const _calc54=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc54(base,el,kind,tg,src,scale);if(!B||!src||!B.P[src])return r;const T=ST(tg),S=B.P[src],sub=[];
 if(T&&T.fx.punished&&S.m.path==='just'&&S.m.seq<=5){r.v*=1.6;sub.push('+60% punished');}
 if(CURSK==='execution'&&T&&T.fx.punished&&T.hp<T.max*.4){r.v*=2;sub.push('×2 execution');}
 if(CURSK==='gravespade'&&isFoe(tg)&&SPIRITY(B.E[tg].id)){r.v*=2;sub.push('×2 undead');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
const _enemyAct54=enemyAct;enemyAct=async function(k){const e=B.E[k],mv=e.q[0],M=MOVES[mv];
 if(M&&!M.self&&!e.fx.frenzy&&!e.fx.panic&&((M.el==='mind'&&e.fx.banmind)||(M.el!=='mind'&&e.fx.banphys))){e.q.shift();e.q.push(rand(e.moves));num(k,`${M.n}: forbidden`,'#e0d8a0');fx2({k:'cross',x:hd(U[k]).x,y:hd(U[k]).y+20,life:30,col:'#e0d8a0'});await wait(800);return;}
 return _enemyAct54(k);};
const _v9Round54=v9Round;v9Round=function(){_v9Round54();if(!B||B.over)return;
 for(const [k,e] of Object.entries(B.E)){if(e.hp<=0||e.gone)continue;
  if(e.fx.jurisd>0){const gone=['ward','guard','rage','sense'].filter(s=>e.fx[s]);gone.forEach(s=>delete e.fx[s]);const v=Math.round(e.mmax*.04);e.mind=Math.max(0,e.mind-v);num(k,gone.length?'Jurisdiction: '+gone.map(s=>STATUS[s].n).join(', '):'-'+v+' Mind','#e0d8a0');if(--e.fx.jurisd<=0)delete e.fx.jurisd;}
  for(const s of ['banmind','banphys'])if(e.fx[s]&&--e.fx[s]<=0)delete e.fx[s];}
 for(const [k,p] of Object.entries(B.P)){if(p.hp<=0||!(p.fx.thrall>0))continue;const t=aliveE();if(t.length&&U[k]){const tg=rand(t);if(!U[tg])continue;const b=bodyOf(U[tg]),x0=U[k].x-faceOf(U[k])*60;
   fx2({k:'pix',r:'face',pal:{k:'#2a2a24',w:'#e8e0d0'},x:x0,y:U[k].y-60,life:30,s:3});at(150,()=>{fx2({k:'line',x:b.x,y:b.y,a:-.7,len:60,d0:6,life:12,col:'#e8e0d0'});fx2({k:'shock',x:b.x,y:b.y,col:'#c8d0c0',r0:6,r1:40,life:14,w:3});});
   at(220,()=>{if(B&&!B.over&&B.E[tg].hp>0)applyHit(tg,{h:p.thrallD||10,el:'phys',sub:'risen dead'});});}
  if(--p.fx.thrall<=0)delete p.fx.thrall;}};
const _custom54=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k],E=B.E[tg];
 if(a.custom==='tgweapon'){const W=ITEMS[p.m.weapon]||{dmg:4,kind:'blunt'};const v=playVfx('wmastery',src,dst,a,[tg]);await wait(v.impact[0]);
  if(E&&E.hp>0){const c=calc(Math.round((W.dmg||4)*2.2+6),'phys',W.kind,tg,k,'phy');applyHit(tg,{h:c.v,el:'phys',sub:(W.n||'weapon')+' '+c.sub});}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='protection'){for(const x of aliveP()){const Q=B.P[x];Q.fx.guard=1;Q.fx.ward=(Q.fx.ward||0)+16;}p.fx.taunt=2;const v=playVfx('protection',src,dst,a,tgs);num(k,'Protection','#ffe0a0');await wait(v.ms);return 'done';}
 if(a.custom==='raisedead'){p.fx.thrall=4;p.thrallD=calc(10,'phys','',aliveE()[0]||tg,k,'spi').v;const v=playVfx('raisedead',src,src,a,[k]);await wait(v.ms);num(k,'The dead rise',STATUS.thrall.c);return 'done';}
 if(a.custom==='underdoor'){const v=playVfx('underdoor',src,dst,a,tgs);await wait(v.impact[0]);
  for(const t of aliveE()){const S=B.E[t];const c=calc(16,'spirit','',t,k);applyHit(t,{h:c.v,el:'spirit',m:Math.round(c.v*.4),sub:'the door pulls'});
   if(S.hp>0&&!S.boss&&S.hp<S.max*.2){num(t,'Pulled through','#9ab8b0');applyHit(t,{h:S.hp,el:'spirit',sub:'gone'});}}await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='verdict'){const mv=E&&E.q[0],M=MOVES[mv]||MOVES.strike,s=M.el==='mind'?'banmind':'banphys';const v=playVfx('verdict',src,dst,a,[tg]);await wait(v.ms);if(E&&E.hp>0){E.fx[s]=2;num(tg,STATUS[s].n,STATUS[s].c);}return 'done';}
 if(a.custom==='sentence'){const n=E?Object.keys(E.fx).filter(s=>STATUS[s]).length:0;a._n=n;const v=playVfx('sentence',src,dst,a,[tg]);await wait(v.impact[0]);if(E&&E.hp>0){const c=calc(10+6*n,'phys','',tg,k,'phy');applyHit(tg,{h:c.v,el:'phys',sub:`${n} charges `+c.sub});}await wait(v.ms-v.impact[0]);return 'done';}
 return _custom54(a,k,tg,src,dst,tgs);};
// ---- their pixel VFX ----
const _playVfx54=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src||!dst)return _playVfx54(kind,src,dst,a,tgs);
 const h=hd(dst),hs=hd(src),bd=bodyOf(dst),bs=bodyOf(src),dr=src===dst?faceOf(src):dirTo(src,dst);
 const each=fn=>(tgs&&tgs.length?tgs:[dst.key]).forEach((t2,i)=>U[t2]&&fn(U[t2],i));
 const burst=(x,y,n,col,sp=4)=>{for(let i=0;i<n;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp*.6,life:28,col:Array.isArray(col)?col[i%col.length]:col});};
 const slash=(x,y,col,n=7,a0=-.8)=>{for(let i=0;i<n;i++)fx2({k:'line',x,y,a:a0+i*.06*dr,len:80,d0:8,life:12,col:i%2?col:'#ffffff'});};
 switch(kind){
  case 'tgstrike':case 'wmastery':{lungeTo(src,dst,44,80);at(280,()=>{slash(bd.x,bd.y,kind==='wmastery'?'#c0c8d0':'#e0b050',kind==='wmastery'?11:7);fx2({k:'shock',x:bd.x,y:bd.y,col:'#e0b050',r0:10,r1:kind==='wmastery'?110:70,life:18,w:5});burst(bd.x,bd.y,10,['#ffffff','#e0b050','#5a4a3a'],6);shakeT=kind==='wmastery'?12:8;});return {ms:850,impact:[300]};}
  case 'pugcombo':{lungeTo(src,dst,30,60);for(let i=0;i<3;i++)at(220+i*130,()=>{fx2({k:'shock',x:bd.x+(i-1)*10,y:bd.y-10+i*10,col:'#ffffff',r0:6,r1:40+i*14,life:12,w:3});burst(bd.x,bd.y,5,['#ffffff','#e0b050'],5);shakeT=4+i*2;});return {ms:900,impact:[230,360,490]};}
  case 'tgbrace':case 'ironbody':{anim(src,'mind',60);fx2({k:'shield',x:src.x+faceOf(src)*50,y:bs.y-10,dir:faceOf(src),life:46});fx2({k:'shock',x:bs.x,y:bs.y,col:kind==='ironbody'?'#c0c0c8':'#e0b050',r0:70,r1:20,life:24,w:3});return {ms:750};}
  case 'disarm':{lungeTo(src,dst,36,70);at(260,()=>{fx2({k:'debris',x:bd.x,y:bd.y,vx:dr*4,vy:-6,life:40,col:'#c0c8d0',s:5});fx2({k:'cross',x:h.x,y:h.y+20,life:26,col:'#e0b050'});shakeT=6;});return {ms:800,impact:[280]};}
  case 'dawnsword':{fxAura(src,'#ffe0a0',700);lungeTo(src,dst,50,90);at(340,()=>{for(let i=0;i<12;i++)fx2({k:'line',x:bd.x,y:bd.y,a:-1+i*.08*dr,len:130,d0:10,life:14,col:i%3?'#ffe0a0':'#ffffff'});impact(bd.x,bd.y,'#ffe0a0',0);burst(bd.x,bd.y,14,['#ffffff','#ffe0a0'],7);});return {ms:1000,impact:[360]};}
  case 'dawnarmor':{anim(src,'mind',80);fxAura(src,'#ffe0a0',900);for(let i=0;i<3;i++)at(i*120,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:i%2?'#ffffff':'#ffe0a0',r0:90,r1:20,life:24,w:3}));burst(bs.x,bs.y,14,['#ffffff','#ffe0a0'],3);return {ms:850};}
  case 'protection':{anim(src,'mind',100);at(200,()=>{fx2({k:'beam',x0:src.x+faceOf(src)*40,y0:0,x1:src.x+faceOf(src)*40,y1:src.y,col:'#ffe0a0',life:30});fx2({k:'shock',x:src.x+faceOf(src)*40,y:src.y-2,col:'#ffe0a0',r0:10,r1:300,life:34,w:6,flat:1});shakeT=8;});
   each((u,i)=>{at(320+i*70,()=>fx2({k:'shield',x:u.x+faceOf(u)*50,y:bodyOf(u).y-10,dir:faceOf(u),life:50}));});return {ms:1000};}
  case 'giantstr':{fxAura(src,'#e0b050',800);at(400,()=>lungeTo(src,dst,44,70));at(720,()=>{impact(hd(dst).x,hd(dst).y+60,'#e0b050',1);});return {ms:1300,impact:[730]};}
  case 'undeadlore':case 'recognize':{anim(src,'mind',70);const col=kind==='undeadlore'?'#9ab8b0':'#e0d8a0';at(150,()=>{fx2({k:'shock',x:h.x,y:h.y,col,r0:60,r1:8,life:24,w:2});fx2({k:'cross',x:bd.x,y:bd.y,life:30,col});});return {ms:750};}
  case 'coldtouch':{lungeTo(src,dst,36,60);at(260,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col:'#c0e0e0',r0:8,r1:60,life:18,w:3});for(let i=0;i<10;i++)fx2({k:'ember',x:bd.x+(Math.random()-.5)*30,y:bd.y,vx:(Math.random()-.5),vy:.6,life:30,col:i%2?'#e0f0f0':'#80a0a8'});});return {ms:800,impact:[280]};}
  case 'spiritcall':case 'channel':case 'possess':{anim(src,'curse',90);fx2({k:'dim',v:.45,life:90});each((u,i)=>{const hh=hd(u);at(150+i*70,()=>fx2({k:'orb',x0:hs.x,y0:hs.y-40,x1:hh.x,y1:hh.y,arc:50,r:2,at:.7,pal:['#ffffff','#9ab8b0','#2a3a3a'],life:24}));
   at(350+i*70,()=>{fx2({k:'shock',x:hh.x,y:hh.y,col:'#9ab8b0',r0:8,r1:kind==='channel'?90:50,life:18,w:3});burst(hh.x,hh.y,8,['#ffffff','#9ab8b0'],4);});});return {ms:900,impact:[370]};}
  case 'gravespade':{lungeTo(src,dst,40,70);at(300,()=>{fx2({k:'line',x:bd.x,y:bd.y-60,a:1.57,len:90,d0:4,life:12,col:'#a08060'});for(let i=0;i<10;i++)fx2({k:'debris',x:bd.x,y:dst.y,vx:(Math.random()-.5)*6,vy:-2-Math.random()*4,life:30,col:'#4a3a2a',s:3});shakeT=9;});return {ms:850,impact:[310]};}
  case 'langdead':{anim(src,'curse',100);fx2({k:'dim',v:.6,life:110});for(let i=0;i<5;i++)at(i*80,()=>fx2({k:'text',x:hs.x+dr*(30+i*40),y:hs.y-20-((i*13)%20),t:['ᛞ','ᚦ','ᛉ','ᚨ','ᛟ'][i],col:'#9ab8b0',life:40,vy:-.3,size:18}));
   at(450,()=>{fx2({k:'ghostcopy',u:dst,x:dst.x,y:dst.y-20,life:30});fx2({k:'shock',x:h.x,y:h.y,col:'#9ab8b0',r0:10,r1:90,life:24,w:3});});return {ms:1000,impact:[460]};}
  case 'raisedead':{anim(src,'curse',100);const x0=src.x-faceOf(src)*60;fx2({k:'shock',x:x0,y:src.y-2,col:'#9ab8b0',r0:60,r1:6,life:30,w:4,flat:1});for(let i=0;i<12;i++)at(i*30,()=>fx2({k:'debris',x:x0,y:src.y,vx:(Math.random()-.5)*4,vy:-3-Math.random()*3,life:30,col:i%2?'#e8e0d0':'#3a3a2a',s:3}));
   at(380,()=>fx2({k:'pix',r:'face',pal:{k:'#2a2a24',w:'#e8e0d0'},x:x0,y:src.y-60,life:50,s:4}));return {ms:1000};}
  case 'underdoor':{anim(src,'curse',120);fx2({k:'dim',v:.7,life:140});const px=src.x+faceOf(src)*60,py=bs.y;for(let i=0;i<5;i++)at(i*100,()=>fx2({k:'shock',x:px,y:py,col:i%2?'#0a0a10':'#9ab8b0',r0:200,r1:10,life:34,w:6}));
   each((u,i)=>{const b=bodyOf(u);for(let j=0;j<6;j++)at(200+j*60+i*40,()=>fx2({k:'orb',x0:b.x+(Math.random()-.5)*40,y0:b.y+(Math.random()-.5)*40,x1:px,y1:py,arc:10,r:1,at:.9,pal:['#ffffff','#9ab8b0','#0a0a10'],life:22}));});at(560,()=>{shakeT=14;});return {ms:1200,impact:[600]};}
  case 'deathmark':case 'punish':{const col=kind==='punish'?'#ffd080':'#9ab8b0';if(kind==='punish'){fxAura(src,'#ffd080',900);lungeTo(src,dst,44,80);}else anim(src,'curse',70);
   at(300,()=>{fx2({k:'shock',x:bd.x,y:bd.y,col,r0:70,r1:6,life:26,w:4});fx2({k:'cross',x:h.x,y:h.y+20,life:40,col});if(kind==='punish'){slash(bd.x,bd.y,'#ffd080',9);shakeT=10;}});return {ms:900,impact:[320]};}
  case 'authority':case 'order':case 'jurisdiction':{anim(src,'mind',80);const col='#e0d8a0';if(kind==='jurisdiction')fx2({k:'shock',x:540,y:500,col,r0:20,r1:520,life:40,w:4,flat:1});
   each((u,i)=>{const hh=hd(u);at(150+i*70,()=>{fx2({k:'text',x:hh.x,y:hh.y-40,t:kind==='authority'?'!':'⚖',col,life:40,vy:-.4,size:22});fx2({k:'shock',x:hh.x,y:hh.y,col,r0:50,r1:8,life:20,w:2});});});return {ms:850};}
  case 'psylash':{anim(src,'mind',60);for(let i=0;i<2;i++)at(200+i*180,()=>{fx2({k:'beam',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,col:'#a0c0ff',life:10});fx2({k:'beam',x0:hs.x,y0:hs.y+4,x1:h.x+6,y1:h.y-4,col:'#ffffff',life:8});flash=.2;flashCol='180,200,255';burst(h.x,h.y,6,['#ffffff','#a0c0ff'],4);});return {ms:850,impact:[220,400]};}
  case 'torture':{anim(src,'curse',80);at(200,()=>{fx2({k:'pix',r:'plus',pal:{g:'#ff6030'},x:h.x,y:h.y-30,life:26,s:4});fx2({k:'shock',x:h.x,y:h.y,col:'#ff6030',r0:8,r1:60,life:18,w:3});for(let i=0;i<8;i++)fx2({k:'ember',x:h.x,y:h.y,vx:(Math.random()-.5)*3,vy:-1.5,life:24,col:i%2?'#ffb040':'#ff3020'});});return {ms:850,impact:[240]};}
  case 'verdict':case 'sentence':case 'execution':{const n=(a&&a._n)||0;anim(src,'mind',80);at(150,()=>fx2({k:'text',x:h.x,y:h.y-50,t:kind==='verdict'?'⊘':'⚖',col:'#e0d8a0',life:40,vy:-.3,size:26}));
   if(kind!=='verdict'){at(200,()=>lungeTo(src,dst,40,80));at(480,()=>{slash(bd.x,bd.y,'#e0d8a0',kind==='execution'?13:7+n);fx2({k:'shock',x:bd.x,y:bd.y,col:'#ffd080',r0:10,r1:kind==='execution'?140:70+n*10,life:22,w:5});shakeT=kind==='execution'?16:8+n;});return {ms:1050,impact:[500]};}
   at(300,()=>fx2({k:'shock',x:h.x,y:h.y,col:'#e0d8a0',r0:60,r1:8,life:24,w:3}));return {ms:800};}
 }
 return _playVfx54(kind,src,dst,a,tgs);};

// ======================= v55: the Amantha Mountains (Winter County, the Feysac border), Blizzard, two bosses, a 5th group rank =======================
// wiki: the Amantha range in Winter County borders the Feysac Empire. The Evernight Goddess's church keeps its headquarters there, the Cathedral of Serenity.
// ---- Blizzard ----
WEATHER.blizzard={n:'Blizzard',d:'Hit −15% · Mind drains · Fire +25%'};
const _hitChance55=hitChance;hitChance=function(base,kind,tg,src){let c=_hitChance55(base,kind,tg,src);if(weather==='blizzard'&&src&&B&&B.P[src])c=Math.max(5,c-15);return c;};
const FIRE55=/fire|flame|burn|match|ember/i;
const _calc55=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc55(base,el,kind,tg,src,scale);if(weather==='blizzard'&&CURSK&&SKILLS[CURSK]&&FIRE55.test(SKILLS[CURSK].n+' '+(SKILLS[CURSK].vfx||''))){r.v=Math.round(r.v*1.25);r.sub=(r.sub?r.sub+' ':'')+'+25% blizzard fire';}return r;};
const SNOW=Array.from({length:140},()=>({x:Math.random()*1100,y:Math.random()*560,v:.6+Math.random()*1.6,s:Math.random()<.2?2:1}));
const _drawFX255=drawFX2;drawFX2=function(){if(weather==='blizzard'&&typeof X!=='undefined'&&MODE==='battle'){X.save();X.fillStyle='rgba(200,215,235,.10)';X.fillRect(0,0,2000,1000);X.fillStyle='rgba(240,246,255,.85)';
  for(const p of SNOW){p.y+=p.v;p.x-=p.v*2.2;if(p.y>560||p.x<-10){p.y=-6;p.x=Math.random()*1300;}X.fillRect(Math.round(p.x/3)*3,Math.round(p.y/3)*3,3*p.s,3*p.s);}X.restore();}return _drawFX255.apply(this,arguments);};
// ---- ritual items and the Hermitage's ingredients ----
Object.assign(MATS,{
 harpyfeather:NM7('Harpy Tail Feather','plant','#a08060','Harpies, the Glacier Caves. Proof of a contract.'),
 starmap:NM7('A Complete Star Map','plant','#c0c8ff','The Quiet Hermitage, Amantha.'),
 starchart:NM7('A Star Chart Drawn in Spirit Blood','plant','#a02040','The Quiet Hermitage, Amantha.')});
// ---- the creatures of Amantha ----
const H5=(n,hp,mind,atk,spd,moves,look,drop,o={})=>MB(n,5,hp,mind,atk,spd,moves.filter(x=>MOVES[x]),look,{drop,gold:110,...o});
const H6=(n,hp,mind,atk,spd,moves,look,drop,o={})=>MB(n,6,hp,mind,atk,spd,moves.filter(x=>MOVES[x]),look,{drop,gold:70,...o});
Object.assign(MOBS,{
 frostpetrel:H6('Frost Petrel',170,150,21,21,['dive','shriek','bite'],LK('parrot',{col:'#c8d8e8',eyec:'#203040'}),[['snowblood',.3]],{dodge:20}),
 smugglerf:H6('Feysac Smuggler',230,200,22,15,['strike','curse','strike'],P_('#3a3a44','#a0a0b0',{hat:'cap',robe:0,hair:'#5a4030',skin:'#d8b898'}),[['traitorear',.5]],{human:1,gold:90}),
 deserter:H6('Feysac Deserter',290,180,24,13,['strike','smash','strike'],P_('#4a4a52','#e0b050',{hat:'none',robe:0,hair:'#a08060',skin:'#c8a890'}),[['c_giant8',.2],['c_giant7',.12]],{human:1,gold:90}),
 snowwolf:H6('Snow Wolf',210,120,22,19,['bite','pounce','bite'],LK('hound',{col:'#d8e0e8',eyec:'#4080ff'}),[['snowblood',.3]],{dodge:10}),
 icewraith:H6('Ice-Crusted Wraith',200,260,21,15,['drain','wail','curse'],LK('wraith',{col:'#a0c0d8',eyec:'#ffffff'}),[['ghostpowder',.6]],{undead:1,dodge:15}),
 graywolf:H5('Gray Demonic Wolf',360,240,26,18,['bite','pounce','roar'],LK('hound',{col:'#6a6a70',eyec:'#ff3030'}),[['wolfclaw',.5],['wolfblood',.6]],{dodge:10}),
 shadowlesswolf:H5('Shadowless Demonic Wolf',320,280,26,20,['bite','pounce','curse'],LK('hound',{col:'#101014',eyec:'#c0c0ff'}),[['wolfheart',.5]],{dodge:20}),
 twotailsnake:H5('Two-Tailed Black Snake',330,240,25,16,['bite','spit','drag'],LK('gemworm',{col:'#141a14',eyec:'#c0ff40'}),[['snakegall',.5]],{dodge:10}),
 herdkeeper:H5('Herd Keeper',380,300,25,15,['strike','curse','pounce'],LK('lostb',{col:'#8a6a50',eyec:'#ffe0a0'}),[['keeperbrain',.5]]),
 foresthunter:H5('Forest Hunter',340,240,26,19,['bite','pounce','claw'],LK('panther',{col:'#3a4a2a',eyec:'#ffe040'}),[['huntertongue',.5]],{dodge:15}),
 dawnrooster:H5('King of Dawn Roosters',300,280,24,17,['dive','shriek','bite'],LK('parrot',{col:'#e04030',eyec:'#ffe080'}),[['roostercomb',.5]],{dodge:15}),
 elephantman:H5('Star-Marked Elephant Man',460,320,25,10,['smash','strike','wave'],LK('lostb',{col:'#8a8aa0',eyec:'#c0b0ff'}),[['elephanteyes',.5]]),
 scarecrow:H5('Bloody Scarecrow',360,300,24,12,['lash','curse','drag'],LK('bramble',{col:'#a02030',eyec:'#ffe060'}),[['scarecrow',.5]],{undead:1}),
 forestchild:H5('Child of the Forest',340,260,25,18,['claw','shriek','pounce'],LK('lostb',{col:'#1a2a14',eyec:'#ff4040'}),[['childhead',.5]],{dodge:10}),
 gargoyle:H5('Six-Winged Gargoyle',420,260,26,15,['dive','smash','ward'],LK('parrot',{col:'#6a6a72',eyec:'#ff8040'}),[['gargcore',.5],['gargeyes',.6]],{dodge:10}),
 dreamcatcher:H5('Dream Catcher',320,420,24,14,['lull','curse','wave'],LK('wraith',{col:'#8060c0',eyec:'#ffffff'}),[['catcherheart',.5]],{dodge:15}),
 siskun:H5('Siskun Demon Worm',400,300,25,12,['bite','burrow','drag'],LK('gemworm',{col:'#5a3a7a',eyec:'#ffe0ff'}),[['siskun',.5]]),
 flowerbat:H5('Flower-Faced Bat',280,300,24,20,['bite','wail','curse'],LK('parrot',{col:'#a04060',eyec:'#ffe0f0'}),[['batface',.5]],{dodge:20}),
 starmonster:H5('Star Patterned Monster',400,400,25,13,['wave','curse','smash'],LK('lostb',{col:'#2a2a5a',eyec:'#c0c8ff'}),[['starbrain',.5],['starpus',.6]]),
 fairyspark:H5('Fairy Spark',240,360,24,22,['curse','wave','dive'],LK('wraith',{col:'#c0e060',eyec:'#ffffff'}),[['fairyspark',.5]],{dodge:25}),
 harpy:H5('Harpy',300,320,25,19,['dive','shriek','curse'],{model:'bird',hound:1,col:'#6a5a4a',eyec:'#ffe0a0'},[['harpyfeather',.5]],{dodge:20}),
 maddreams:H5('Source of Mad Dreams',340,460,25,14,['wave','lull','curse'],LK('wraith',{col:'#4a2a6a',eyec:'#ff60ff'}),[['maddream',.5],['dissspirit',.6]],{dodge:15}),
 spiritnest:H5('Spirit Nest',420,420,23,9,['wail','drain','ward'],LK('wraith',{col:'#8090c0',eyec:'#e0e8ff'}),[['spiritnest',.5]]),
 depraved:H5('Spirit of Depraved Breath',300,440,25,16,['drain','curse','wail'],LK('wraith',{col:'#4a5a3a',eyec:'#c0ff60'}),[['depravedspirit',.5]],{dodge:15}),
 blizzwraith:H5('Blizzard Wraith',360,400,26,17,['wail','drain','curse'],LK('wraith',{col:'#e8f0ff',eyec:'#4080ff'}),[['whiterock',.5]],{weather:'blizzard',dodge:15}),
 rogue5:MB('Rogue Beyonder',5,380,380,27,16,['strike','curse','strike','smash'],P_('#14141a','#707080'),{rogue:5,gold:160,human:1})});
for(const k of ['herdkeeper','elephantman','forestchild','starmonster'])if(MOBS[k].look)MOBS[k].look.big=0;
// what drops where, for the Seq 5 ingredients
for(const [p,o] of Object.entries(S5)){for(const [id,a] of Object.entries(o.main)){if(a[3]&&MOBS[a[3]])MATS[id].d=MOBS[a[3]].n+'s.';}const x=o.extra;if(x[4]&&MOBS[x[4]])MATS[x[0]].d=MOBS[x[4]].n+'s.';}
// ---- the bosses ----
Object.assign(MOVES,{
 dawnblade:{n:'Dawn Blade',g:'⚔⚔',el:'phys',m:2},avalanche:{n:'Avalanche Roar',g:'⚔⚔',el:'phys',m:1,all:1,b5:1},dawnshield:{n:'Shield of Dawn',g:'⛨',self:1,b5:1},
 lastlight:{n:'Last Light',g:'☀',self:1,b5:1},lastlight2:{n:'Last Light',g:'☀☀☀',el:'phys',m:3.2},
 turnkey:{n:'Turn the Key',g:'⚿',self:1,b5:1},tolldead:{n:'Toll of the Dead',g:'☾☾',el:'mind',m:1.1,all:1},spirithands:{n:'Spirit Hands',g:'⚔☾',el:'phys',m:1.2,mind:.5,b5:1},
 lastrites:{n:'Last Rites',g:'☾☾☾',el:'mind',m:2.2,b5:1},closedoor:{n:'Close the Door',g:'⚿',self:1,b5:1}});
Object.assign(STATUS,{
 dawnshield:{g:'⛨',c:'#ffe0a0',n:'Shield of Dawn',d:'Blocks the next hit and sends a third of it back.'},
 slowed:{g:'≋',c:'#a0c0e0',n:'Slowed',d:'−25% turn speed for the rest of the fight.'},
 sealing:{g:'⚿',c:'#9ab8b0',n:'Closing the Door',d:'On its next turn it heals 20%. Deal 10% of its HP before then to keep the door open.'},
 coldwind:{g:'❄',c:'#c0e0ff',n:'Cold Wind',d:'The gate is open. Everyone loses 4% HP and 5% Mind each round.'}});
Object.assign(MOBS,{
 hrolf:MB('Hrolf the Frost-Bound',6,700,380,24,14,['dawnblade','strike','avalanche','dawnshield','dawnblade'],P_('#d8dce0','#ffd070',{hat:'none',robe:0,hair:'#c8c0b0',skin:'#c8a890',big:1,long:1,acc:'#ffd070'}),
  {boss:1,human:1,gold:400,drop:[['c_giant6',1],['silverpaw',.6],['dawnbreast',.6]]}),
 gatekeeper:MB('The Gatekeeper',5,1100,800,27,13,['turnkey','tolldead','spirithands','strike','spirithands'],P_('#4a4a52','#9ab8b0',{hat:'hood',robe:1,long:1,big:1,skin:'#a8b0a8',hair:'#2a2a2a'}),
  {boss:1,human:1,gold:700,drop:[['c_death5',1],['thousandcore',.6],['wandererskull',.6]]})});
SKILLS.lockkey={n:'Turn the Key',sp:4,tg:'foe',tag:'Seal · 2 Turns',d:'Lock it where it stands: it loses its next 2 turns. Costs 8 Mind',st:{k:'panic',v:2,lab:'Locked'},selfMind:8,vfx:'lockkey',art:1};
ITEMS.keyring={slot:'art',n:'Ring of Iron Keys',ic:['coin',{a:'#6a6a70',b:'#2a2a30',c:'#c0c8d0',d:'#9ab8b0'}],mind:6,move:'lockkey',price:0,r:4,myst:1,draw:'Turn the Key costs 8 Mind.',lore:'Every key fits a door that is no longer there. One of them is warm.',glow:'#9ab8b0'};
const _enemyAct55=enemyAct;enemyAct=async function(k){const e=B.E[k];if(!e||e.fx.frenzy||e.fx.panic)return _enemyAct55(k);
 if(e.id==='hrolf'&&!e.usedLL&&e.hp<e.max*.3&&e.q[0]!=='lastlight2'){e.usedLL=1;e.q.unshift('lastlight');}
 if(e.fx.sealing){delete e.fx.sealing;const src=U[k],b=bodyOf(src);if((e.sealDmg||0)>=e.max*.1){num(k,'The door is held open','#e0e0e0');await wait(700);}
  else{const g=Math.round(e.max*.2);e.hp=Math.min(e.max,e.hp+g);num(k,'+'+g,EL.heal,'the door closes');fx2({k:'shock',x:b.x,y:b.y,col:'#9ab8b0',r0:120,r1:10,life:30,w:6});shakeT=8;await wait(900);}return;}
 const mv=e.q[0],M=MOVES[mv];if(!M||!M.b5)return _enemyAct55(k);
 e.q.shift();e.q.push(rand(e.moves));const prev=CURMV;CURMV={k,mv};try{await boss5(k,e,mv);}finally{CURMV=prev;}};
async function boss5(k,e,mv){const src=U[k],b=bodyOf(src),hs=hd(src),M=MOVES[mv];
 const hitOn=(tk,m,el)=>{const tp=B.P[tk];if(!tp)return null;if(tp.fx.sense&&!M.all){delete tp.fx.sense;return {txt:'Dodged!'};}const c=calc(e.atk*m,el,'',tk,k);return el==='mind'?{m:c.v,sub:c.sub}:{h:c.v,el:'phys',sub:c.sub,...(M.mind?{m:Math.round(e.atk*M.mind)}:{})};};
 if(mv==='dawnshield'){e.fx.dawnshield=1;fxAura(src,'#ffe0a0',900);fx2({k:'shield',x:src.x+faceOf(src)*50,y:b.y-10,dir:faceOf(src),life:60});num(k,'Shield of Dawn',STATUS.dawnshield.c);await wait(900);return;}
 if(mv==='lastlight'){e.fx.charging=1;e.q.unshift('lastlight2');banner('Last Light','#ffe0a0');fxAura(src,'#ffe0a0',1400);for(let i=0;i<3;i++)at(i*200,()=>fx2({k:'shock',x:b.x,y:src.y-4,col:'#ffe0a0',r0:140,r1:10,life:30,w:5,flat:1}));
  num(k,'Gathering the last light',STATUS.charging.c);await wait(1200);return;}
 if(mv==='avalanche'){anim(src,'curse',80);for(let i=0;i<4;i++)setTimeout(()=>fx2({k:'shock',x:src.x,y:src.y-90,col:'#e0f0ff',r0:20,r1:460,life:34,w:6}),i*130);shakeT=18;
  for(let i=0;i<30;i++)at(i*20,()=>fx2({k:'debris',x:200+Math.random()*500,y:0,vx:(Math.random()-.5)*2,vy:4+Math.random()*4,life:50,col:i%2?'#ffffff':'#c8d8e8',s:4}));await wait(700);
  for(const tk of aliveP()){const v=hitOn(tk,1,'phys');if(v)applyHit(tk,v);const P=B.P[tk];if(P.hp>0&&!P.fx.slowed){P.fx.slowed=1;P.spd=Math.round(P.spd*.75);}}await wait(600);return;}
 if(mv==='turnkey'){const who=aliveP().filter(x=>!B.P[x].m.merc&&(B.P[x].m.slots||[]).length);const tk=who.length?rand(who):pickTarget();if(!tk)return;const P=B.P[tk];P.cdn=P.cdn||{};
  const sl=(P.m.slots||[]).filter(s=>!(P.cdn[s]>B.round));const ht=hd(U[tk]);fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:ht.x,y1:ht.y,col:'#9ab8b0',life:30});fx2({k:'text',x:ht.x,y:ht.y-40,t:'⚿',col:'#c0c8d0',life:50,vy:-.3,size:24});
  await wait(500);if(sl.length){const s=rand(sl);P.cdn[s]=B.round+2;num(tk,'Locked: '+SKILLS[s].n,'#9ab8b0');}else{applyHit(tk,{m:Math.round(e.atk),sub:'the key turns'});}await wait(700);return;}
 if(mv==='spirithands'){const tk=pickTarget();if(!tk)return;const u=U[tk],bb=bodyOf(u);for(let i=0;i<5;i++)at(i*70,()=>fx2({k:'tendril',x:u.x-30+i*15,y:u.y+4,h:110,col:'#1a2420',tip:'#c0d8d0',life:40}));await wait(450);
  const v=hitOn(tk,1.2,'phys');if(v){applyHit(tk,v);if(!v.txt&&B.P[tk].hp>0&&Math.random()<.4){B.P[tk].fx.panic=1;num(tk,'Dragged under',STATUS.panic.c);}}await wait(600);return;}
 if(mv==='lastrites'){const al=aliveP().sort((a,c)=>B.P[a].hp/B.P[a].max-B.P[c].hp/B.P[c].max);const tk=al[0];if(!tk)return;anim(src,'curse',100);fx2({k:'dim',v:.6,life:100});
  const ht=hd(U[tk]);at(300,()=>{fx2({k:'beam',x0:ht.x,y0:0,x1:ht.x,y1:U[tk].y,col:'#9ab8b0',life:30});fx2({k:'text',x:ht.x,y:ht.y-50,t:'✝',col:'#c0d8d0',life:60,vy:-.2,size:26});});await wait(600);
  const v=hitOn(tk,2.2,'mind');if(v)applyHit(tk,v);await wait(700);return;}
 if(mv==='closedoor'){e.fx.sealing=1;e.sealDmg=0;banner('The Gatekeeper closes the door','#9ab8b0');for(let i=0;i<3;i++)at(i*150,()=>fx2({k:'shock',x:b.x,y:b.y,col:'#9ab8b0',r0:30,r1:150,life:30,w:4}));num(k,'Closing the Door',STATUS.sealing.c);await wait(1000);return;}
 return _enemyAct55(k);}
const _applyHit55=applyHit;applyHit=function(k,v){if(!B||!v)return _applyHit55(k,v);const S=ST(k);
 if(S&&isFoe(k)&&S.fx.dawnshield&&v.h&&!v.dot){delete S.fx.dawnshield;const atk=B.actor,back=Math.max(1,Math.round(v.h/3));num(k,'Blocked',STATUS.dawnshield.c);const b=bodyOf(U[k]);fx2({k:'shock',x:b.x,y:b.y,col:'#ffe0a0',r0:20,r1:90,life:20,w:5});
  if(atk&&B.P[atk]&&B.P[atk].hp>0)setTimeout(()=>{if(B&&!B.over)_applyHit55(atk,{h:back,el:'phys',sub:'dawn reflects',dot:1});},250);return;}
 if(S&&isFoe(k)&&S.fx.sealing&&v.h)S.sealDmg=(S.sealDmg||0)+v.h;
 const r=_applyHit55(k,v);
 if(S&&isFoe(k)&&S.fx.charging&&S.q[0]==='lastlight2'&&v.h&&!v.dot&&v.h>=S.max*.12){delete S.fx.charging;S.q.shift();setTimeout(()=>num(k,'Staggered! The light goes out','#ffe080'),300);}
 if(S&&isFoe(k)&&S.id==='gatekeeper'&&S.fx.enraged&&!S.phase2&&S.hp>0){S.phase2=1;S.moves=['lastrites','closedoor','tolldead','spirithands','strike'];S.q=['closedoor',rand(S.moves)];setTimeout(()=>{if(B)banner('The gate opens','#9ab8b0');},400);for(const x of Object.keys(B.P))B.P[x].fx.coldwind=1;}
 return r;};
const _v9Round55=v9Round;v9Round=function(){_v9Round55();if(!B||B.over)return;
 for(const e of Object.values(B.E))if(e.hp>0&&e.q[0]==='lastlight2'){if(e.fx.panic){e.q.shift();delete e.fx.charging;}else e.fx.charging=1;}
 if(weather==='blizzard')for(const [k,s] of [...Object.entries(B.P),...Object.entries(B.E)])if(s.hp>0){s.mind=Math.max(1,s.mind-Math.max(1,Math.round(s.mmax*.03)));}
 if(Object.values(B.E).some(e=>e.id==='gatekeeper'&&e.phase2&&e.hp>0)){for(let i=0;i<20;i++)fx2({k:'line',x:1000-Math.random()*200,y:200+Math.random()*300,a:3.14,len:60+Math.random()*60,d0:0,life:20,col:'rgba(200,230,240,.6)'});
  for(const [k,p] of Object.entries(B.P))if(p.hp>0){const v=Math.max(1,Math.round(p.max*.04));applyHit(k,{h:v,m:Math.max(1,Math.round(p.mmax*.05)),el:'phys',sub:'cold wind',dot:1});}}};
const _victory55=victory;victory=function(){const ids=B?Object.values(B.E).map(e=>e.id):[];const r=_victory55();
 if(ids.includes('hrolf')&&!G.formulas.giant9){G.formulas.giant9=1;knowPath('giant');save();setTimeout(()=>toast('In Hrolf\'s pack: a Feysac field manual. Inside, the <b>Warrior</b> formula.'),1200);}
 if(ids.includes('gatekeeper')){if(!G.formulas.death9){G.formulas.death9=1;knowPath('death');}if(!G.items.includes('keyring'))G.items.push('keyring');save();setTimeout(()=>toast('The Gatekeeper leaves a <b style="color:#e0b040">Ring of Iron Keys</b>, and a page in the Corpse Collector\'s hand.'),1200);}
 return r;};
// ---- the region ----
REGIONS.amantha={n:'Amantha Mountains',d:'Winter County\'s northern range, on the Feysac border. The Evernight Church keeps its Cathedral of Serenity up here, and everything it watches. Sequence 6 and 5 dangers.',x:WX(560),y:WY(590),
 weather:{blizzard:15,fog:4,crimson:2},
 locs:[{id:'afoot',n:'Amantha Foothills',d:'Snowfields below the passes. Smugglers cross from Feysac at night, and the animals up here are not animals.',pool:['frostpetrel','smugglerf','silverbear','dawnbird','snowwolf','dawnrooster','elephantman','scarecrow','forestchild','forestguardian','foresthunter'],cnt:[2,3],scene:'marsh',dz:6,wmob:{blizzard:'blizzwraith'}},
  {id:'apass',n:'The Frozen Border Pass',d:'The road into Feysac. Deserters hold it, and things that froze in the war still walk it.',pool:['deserter','snowwolf','icewraith','graywolf','shadowlesswolf','twotailsnake','herdkeeper','smugglerf'],cnt:[2,3],scene:'marsh',dz:6,wmob:{blizzard:'blizzwraith'}},
  {id:'ahrolf',n:'Hrolf\'s Camp',d:'A paladin\'s camp at the top of the pass. The fire is still lit. Boss.',boss:['hrolf'],scene:'marsh',dz:6,open:()=>G.flags.hrolfc,rumor:'Sister Ingrid knows who holds the high camp. (Help the Quiet Hermitage.)'},
  {id:'aglacier',n:'The Glacier Caves',d:'Blue ice older than Loen. Things live in it that should have died out in the Fourth Epoch.',pool:['gargoyle','dreamcatcher','siskun','flowerbat','starmonster','fairyspark','harpy','stonegiant','metalape','stonespirit','rogue5'],cnt:[2,3],scene:'chapel',dz:5,wmob:{blizzard:'blizzwraith'},open:()=>G.flags.aglacier,rumor:'The caves above Hrolf\'s Camp. (Defeat Hrolf.)'},
  {id:'aruins',n:'The Frozen Ruins',d:'A Fourth Epoch city under the glacier. The dead here never got to leave.',pool:['maddreams','spiritnest','depraved','underwanderer','thousandwraith','icewraith','rogue5'],cnt:[2,3],scene:'chapel',dz:5,open:()=>G.flags.aglacier,rumor:'Beneath the caves. (Defeat Hrolf.)'},
  {id:'agate',n:'The Shuttered Gate',d:'A door the dead used to pass through. Something keeps it shut now, against everyone. Boss.',boss:['gatekeeper'],scene:'chapel',dz:5,open:()=>G.flags.agate,rumor:'Sister Ingrid speaks of a gate under the ice. (Her trust, and the Frozen Ruins.)'}],
 contacts:['ingrid'],town:{sky:'#46505e',bld:['#3a3e48','#34383e','#3a3a40','#30343c','#383a42'],fog:1}};
MENTORS.amantha=MENTORS.backlund;
DIRECT['tingen-amantha']=ROUTES['tingen-amantha']={cost:24,n:'Train north to Winter County, then a sledge'};
LOEN_R.push('amantha');rebuildRoutes();
MAPWAY.push(['tingen','amantha',[[WX(590),WY(640)]]]);
// the Quiet Hermitage is Amantha's town
const _townB55=townBuildings;townBuildings=function(){const b=_townB55();if(G.region!=='amantha')return b;const N={bar:'The Hermitage Refectory',shop:'Hermitage Stores',apoth:'Hermitage Herbarium',train:'The Sparring Yard'};
 return b.map(x=>N[x.id]?{...x,n:N[x.id]}:x);};
VENUES.hermit_amantha={n:'The Quiet Hermitage',region:'amantha',kind:'market',host:'Sister Agnes',say:['"Speak softly. The snow listens."','"The Goddess keeps what the night hides. We only keep the stores."'],
 pool:{mindcrystal:900,breathgrass:220,celestine:260,citron:120,destiny:1100,starmap:600,starchart:450,opal:180,pungentoil:90,spiderlily:240,lambtail:200,water:4}};
VP('market_backlund',{illblood:300,oldwhip:350});VP('market_tingen',{lenses:140});
const _page55=page;page=function(t){if(G&&G.region==='amantha'&&G.unlocked&&!G.unlocked.hermit_amantha)G.unlocked.hermit_amantha=1;return _page55(t);};
// ---- Sister Ingrid, and her work ----
CONTACTS.ingrid={n:'Sister Ingrid',role:'Hermit, the Quiet Hermitage',meet:'An Evernight hermit who keeps the Hermitage gate, and an eye on the passes.',req:()=>G.region==='amantha'||!!G.met.ingrid,hint:'Someone at the Quiet Hermitage, high in the Amantha Mountains.'};
PEOPLE.ingrid={at:'bar',look:{coat:'#1a1a2a',trim:'#7a8ac8',hat:'hood',hair:'#d8d8d8',skin:'#e0c8b0',long:1,fem:1},likes:['opal','celestine','starmap'],
 bio:['She has kept the Hermitage gate for twenty winters, and never once asked a traveller their name.','The Church sent her north after something in Tingen. She doesn\'t say what.','She knows what sleeps under the glacier, and why the Cathedral pretends not to.'],
 svc:[{t:1,kind:'formula',f:'giant8',price:80},{t:2,kind:'formula',f:'giant7',price:190},{t:2,kind:'formula',f:'death7',price:190},{t:3,kind:'formula',f:'giant6',price:480},{t:3,kind:'formula',f:'death6',price:480},
  {t:4,kind:'formula',f:'dark5',price:1400},{t:5,kind:'formula',f:'giant5',price:1400},{t:5,kind:'formula',f:'death5',price:1400}]};
Object.assign(QUESTS,{
 am1:{by:'ingrid',t:0,n:'Wolves at the wall',d:'"Snow wolves circle the Hermitage every night now. Thin them out, and I\'ll tell you who holds the high camp."',need:{kind:'kill',mob:'snowwolf',n:4},rw:{money:200,tp:3,flags:['hrolfc']},note:'Opens Hrolf\'s Camp.'},
 am2:{by:'ingrid',t:1,after:'am1',n:'The paladin in the snow',d:'"His name was Hrolf. A Feysac Dawn Paladin. He deserted in the war, came north, and the cold got into him. Whatever he is now, he guards that road."',need:{kind:'kill',mob:'hrolf',n:1},rw:{money:600,tp:3,flags:['aglacier']},note:'Opens the Glacier Caves and the Frozen Ruins.'},
 am3:{by:'ingrid',t:2,after:'am2',n:'The door under the ice',d:'"Below the caves there is a gate the dead once passed through. Walk the ruins first. Then come back, and I\'ll tell you how to find it."',need:{kind:'win',loc:'aruins',n:3},rw:{money:900,tp:3,flags:['agate']},note:'Opens the Shuttered Gate.'}});
// ---- a 5th rank for every group, and its order ----
const R5={night:['Red Glove','thousandwraith'],storm:['Bishop','sirenqueen'],psy:['Council Member','dreamcatcher'],dem:['Matriarch','flowerbat'],aurora:['Elder','herdkeeper'],know:['Keeper of Secrets','starmonster'],steam:['Archdeacon','metalape']};
for(const [f,F] of Object.entries(FACS)){const [rn,mob]=R5[f]||['Elder','graywolf'];if(F.ranks.length<5)F.ranks.push(rn);
 if(MOBS[mob])F.m.push({n:'The northern work',d:`You are one of the ${F.ranks[4]}s now. The Amantha Mountains need you: bring down two ${MOBS[mob].n}s.`,mob,c:2});}
// ---- VFX ----
const _playVfx55=playVfx;playVfx=function(kind,src,dst,a,tgs){if(kind==='lockkey'&&src&&dst){const h=hd(dst),hs=hd(src);anim(src,'mind',70);fx2({k:'ribbon',x0:hs.x,y0:hs.y,x1:h.x,y1:h.y,col:'#9ab8b0',life:30});
  at(250,()=>{fx2({k:'text',x:h.x,y:h.y-40,t:'⚿',col:'#c0c8d0',life:50,vy:-.3,size:26});fx2({k:'shock',x:h.x,y:h.y,col:'#9ab8b0',r0:60,r1:8,life:24,w:3});});return {ms:850};}
 return _playVfx55(kind,src,dst,a,tgs);};

// ===== v57 balance: every Sequence's stat caps at least 30% above the one before (Seq 6 caps used to be lower than Seq 7) =====
for(const p of PK){const c=PATHS[p].caps;for(let i=1;i<c.length;i++)if(c[i]&&c[i-1])for(const s in STATS)c[i][s]=Math.max(c[i][s],Math.round(c[i-1][s]*1.3));}
// Seq 6 and 5 creatures: their base HP already doubles each Sequence, on top of the power curve; trim it so fights last as long as at Seq 7
const MOBHP={6:.6,5:.5},BOSSHP={6:.6,5:.6},MOBATK={6:1,5:1.15};
const _newRound57=newRound;newRound=function(){if(B&&B.E)for(const e of Object.values(B.E)){if(e._b57)continue;e._b57=1;const s=e.seq;if(!(s in MOBHP))continue;
 const f=(e.boss?BOSSHP:MOBHP)[s]*(e.boss?1+.75*Math.max(0,Object.keys(B.P).length-1):1);e.max=Math.max(1,Math.round(e.max*f));e.hp=Math.min(e.hp,e.max);if(e.hp<=0)e.hp=e.max;e.hp=e.max;e.atk=Math.round(e.atk*MOBATK[s]*10)/10;}
 return _newRound57.apply(this,arguments);};
// ===== v58: Amantha backdrops (snow, ice cave, the Shuttered Gate) and the Gatekeeper's pixel sprite =====
const GATEPX={"pal": ["#828086", "#4d4a59", "#2a293d", "#1c1b2d", "#151423", "#0f0e1c", "#0b0a16", "#08060f", "#05050b", "#04020c", "#030307", "#020207", "#020107", "#000005", "#000000"], "rows": ["................ookiknnoooo................", "..............knnllmnnmlnoo................", "..............lnhedddddfjm.................", "...............ljddddddfmj.................", "...............mjeddddegjm.................", "...............kkgeccdegjj.................", "...............jjedccceghjllo..............", "..........kllnnffffgfghhhjnnoo.............", "..........onllkjnjggfffklnnno..............", ".............iiklbbbbbbgkii................", "...............kkaiaajagkh.................", ".............oillaaaaaafkiikki.............", "............knnliaaaaaaglnlool.............", "......llnmmmmjhkljaaaacklnighln............", "......llgdddfggjmlebbbiijhhhhll............", "......ooidcccdfjllcbbbfjhghhllk............", ".......lnldccccgllbbbbbjheghlni............", "........lmmdcccfndaaaabnhccggnnn...........", ".........llllcchkbaaaabkjccccchmn..........", ".........lmfddchibaaabbmmdcccccdklk........", "........klgccccilbbaabbjndccccccell........", "........ondcccckkbbbabanmdcccccglll........", "........njccccckibabbbanjcccccjklkl........", ".......nlgdcccdlkibbbbkkjcccchjglmk........", ".......mkfecccdjkkhbagkijcccgngffjjk.......", "......lnfffdccdjmooaahhihdcejlffffmlk......", "......mjfffdccdjmdabaaaijddhjlhfffgllk.....", ".....kmhffeddddmmbaaaabkjdegklgeeeefjkl....", ".....kkgffddeedjjkfaacokjddgjjfddeeeikl....", ".....lkgfdcceedijjiikmjjjcdhgeddddgmn......", ".....nligdcdfecjijhhhghjjcdhgeedejmi.......", "......klliedgecjjgffffgjjcdhheeejmm........", ".......mlkkjfdcjjggeefgjjcdgjjfjjmj........", ".......iiccjidcmmhgeeefjmccgljfegmi........", "......hlgaafjecnmhgeeeehjbcfjjeefml........", "......kkaaaaiecnmjheeeehjbbdimeeegni.......", "......kiaaacnecnjihgeeehkbbcdlfeefmj.......", ".....ikleaahndcmihhheeeikbbccjngffhjk......", "....kklklbhifcdjihhjhffhkabcccjljjhjkn.....", "....nnhfiljgccfjigghjfghkabcccddhjhhkn.....", "...iniedejjcbcfjhggjjgghkabcccccejhhjn.....", "...nnfddehcbbeejhgghjgggkaabccbcchkhik.....", "..inndddfdcabhejggggjhggkaabccbccchjijk....", "..llddddfccachejggfgjhfgkbabccbbccchhil....", "..njddcfgcbaigejggffjhffgkbbccbbcccehhji...", ".nngdddgccbahfdjggfgjiffgibabbbabcccghili..", ".nldccegccbahfdjggfgjigffibaahibaacccgill..", ".nlcccfgccaafedjggggjkgffibabookaabccchlnk.", "inecccgcbbahhedjggggjkjffinliikooaabccclll.", "nmcccfobbaaiheemggfgikjffhjjjghkkkcaabcckk.", "lfccjmocaaaigdengfffikjfffhmfffhikmoaabccjk", "ngdjmmmmkcaifddngffgikjfffhjgeffhjmohhigkkl", "okmmkkkmnooifddmgffhkljeefglheefgmmkihknoon", "lki.....nnoheddjffghjljfefgjheeffjkih......", "........nngedfihgfgjjkjfeeeijheeegkh.......", ".......ilheddgmggggmmligeeehjjeeeekh.......", ".......mmfeddfjhgghjjkmjeefjjjjheehm.......", "......mmheeeejjgggjljjjiffgjjkijheem.......", ".....mmmhffghjhgggjjjkkiggggjl..mhhm.......", "....lnnmmnllmhggghjiikkkihghjl...ikkl......", "..........mmlihijm....llljjiilm...lkl......", "...........nmlljj........mmmlm............."]},GATEATK={"pal": ["#77737c", "#434154", "#29263a", "#161422", "#0b0a15", "#07060e", "#04050c", "#05030a", "#030209", "#020208", "#020204", "#010107", "#020006", "#000004", "#000000"], "rows": ["..............................................", "..............................................", "..............................................", "...............jiijllmkk......................", "...............jfdeeeijk......................", "...............ledddddfn......................", "...............jgdddddfm......................", "...............ljdcccdnj......................", "..............hfdcccccegll....................", "............inmfddddddeemln...................", ".............nmjgbbbbbfmlm....................", "..............fhfacbbbdgf.....................", "..............fihadaaacg......................", "..............fljaaaaagg......................", ".........kkkllmlibaaabgiih....................", ".........lkleeghgfbbegggghf......jk...........", ".........hlldddeffcdflgddeh.....hgdj..........", "..........jlgddddlbabdiddgg.....jbafi.........", "..........iigfddcnaaacjedgg.....gaabm.........", ".........lleeeedckbaabgedejj....jibjk.........", "........lmfccdedckcaabdeddnn.....lij..........", ".......iiedcccedckcaabcgddejj....fl...........", "....hkkjdddcccgdchbbbbckeddiid.jknl...........", "...kihfcccccccgecfbacabkeeddihhfejm...........", "...kjdddccccccgechhbaagieeddekgbafj...........", "...kjjieddcccdgecjkhbekeefdddlaaabl...........", ".....hnljgcccggedikkacjeeheddlaaagk...........", ".......hjliddgifdleacaefeofddidagll...........", "........llgdegjfdleacadfenfeeijnokl...........", "........lledgjjedgkkaboedjihhjjlkh............", ".......jldddijedcgjkkmledfjj..................", ".......kgdddgiedcggefefdceiig.................", "......jkedddhiedcgeeedddcdhil.................", "......ngdddehiddcieeeccdddghjl................", "......ljedegifdccfeeeccdedhhhjm...............", ".......mjdfiidcccheeeccdeciighl...............", "........mjjifccccifeecceecggghi...............", "........miiicccbbiieeccfecdfffhi..............", ".......iliigcccbblifdccgfccggfhjk.............", "......lihhidcccbbjifdcdghcceihilj.............", "......jhfgeccccbbihfdcdihcbciiil..............", ".....iiffgcccccbbihfddfihcbcehil..............", "....hiheheccccbbbihfddhffbacchjll.............", "...jigeeicbcccbbdkjgcdfeecaccjjjig............", "...kieeigbccbbbbkkjgcdfeehabccjigii...........", "..jkeeelcbccbbabkhhgcfeeekaaccggggjl..........", ".klieefgbbccbbabhhhgcifeenaaccdigfgjlh........", ".mjeeegcbbcbbbaahgfgckgeeiaabccgigffgmk.......", ".kfeefhbbbbbbbaaffffckgeegkabccdgfffffin......", "kkeefjibbbbbbbaaffffdngeefhaacccgggfffffjll...", "kjeejlbbbbaabbabiffidffeeembaccceihjhfffhhjk..", "kkjjlkbbbbhcaaabjfhlefgeeekfacccciiffjlihhhjk.", "kokihofbckkhdaahhfhlffgedefeabbccgm..iiiiiikkk", ".....kkflihfhbchfeijhggeddhfaabbccn....hknlkkk", "......iihffhjmhifehijiidddiibbdcccfh..........", "......hfffegjjhfeeihilidddehhhfglcfl..........", ".....jieeffhiigeeii..liedddij...nlll..........", ".....jheefihiiheei...iieddeij.....ln..........", "....ijeeff...iifei....jleeegl.................", "....kkjni....jhfhj.....mfeefll................", "....kkl.....jjffhg.....mmfeehih...............", "............kknkl.......kkkkljll.............."]};
const _sceneDraw58=sceneDraw;sceneDraw=function(){if(MODE!=='battle'||!['snow','ice','gate'].includes(SCENE))return _sceneDraw58();
 const peaks=(base,step,col,cap,sp,amp)=>{for(let i=-1;i<Math.ceil(W/step)+2;i++){const x0=i*step-((t*sp)%step),h=amp+((i*53+7)%5)*26;for(let k=0;k<h;k+=12){const w=Math.round(step*(1-k/h))+12;rect(x0+(step-w)/2,base-k-12,w,12,col);if(k>h-40)rect(x0+(step-w)/2+4,base-k-12,w-8,6,cap);}}};
 if(SCENE==='snow'){sky('#4e5a6a','#8a98a8','#b8c4d0');
  peaks(GY-60,210,'#6e7c8e','#dce4ee',.6,240);peaks(GY-20,150,'#465464','#c8d2de',1.6,150);
  for(let i=0;i<12;i++){const x=i*96+((i*41)%60)-((t*4)%96),h=110+(i*37%3)*30,by=GY+4;
   for(let k=0;k<5;k++){const w=60-k*11,y=by-30-k*(h/6);rect(x-w/2,y,w,h/6+4,'#1c2828');rect(x-w/2+4,y,w-8,5,'#d8e2ec');}rect(x-4,by-30,8,30,'#2a1e18');}
  rect(0,GY,W,H-GY,'#c8d2dc');rect(0,GY,W,6,'#e6eef6');
  for(let i=0;i<9;i++){X.fillStyle=i%2?'#dfe7ef':'#b4c0cc';X.beginPath();X.ellipse(60+i*130,GY+26+(i%3)*34,70,10,0,0,7);X.fill();}
  for(let i=0;i<14;i++)rect((i*83)%W,GY+18+(i*29)%96,i%3?6:12,i%3?4:6,'#4a5462');
  for(let i=0;i<60;i++){const x=((i*97+t*(14+i%5*4))%(W+40))-20,y=((i*61+t*(24+i%7*5))%H);rect(Math.round(x/3)*3,Math.round(y/3)*3,3,3,'rgba(240,246,255,.7)');}
 }else{sky('#06080e','#101a2a','#0a101a');
  for(let i=0;i<14;i++){const x=i*80-((t*2)%80),w=50+(i*17)%30,h=160+(i*41)%120;rect(x,GY-h,w,h,i%2?'#14202e':'#18283a');rect(x+6,GY-h,6,h,'#2a4a64');rect(x+w-10,GY-h+20,4,h-20,'#3a6a8a');}
  for(let i=0;i<30;i++){const x=(i*37)%W,h=20+(i*23)%60;for(let k=0;k<h;k+=6)rect(x+k/12,k,Math.max(2,10-k/6),6,k<h-6?'#2a4a64':'#9ac8e0');}
  if(SCENE==='gate'){const gx=W/2+120,gy=GY;rect(gx-150,gy-330,300,330,'#0a0e16');for(let k=0;k<330;k+=12)rect(gx-170,gy-k-12,20,12,k%24?'#1c2634':'#223040'),rect(gx+150,gy-k-12,20,12,k%24?'#1c2634':'#223040');
   rect(gx-170,gy-350,340,24,'#26344a');const pulse=.18+.08*Math.sin(t*2);X.fillStyle=`rgba(154,184,176,${pulse})`;X.fillRect(gx-150,gy-330,300,330);
   for(let i=0;i<8;i++)rect(gx-140+i*38,gy-320,6,320,'#141c28');for(let i=0;i<6;i++){const y=gy-60-((t*40+i*60)%300);rect(gx-120+(i*47)%240,y,4,4,'rgba(200,240,230,.7)');}}
  rect(0,GY,W,H-GY,'#1a2836');rect(0,GY,W,4,'#4a7a9a');for(let i=0;i<9;i++){rect(40+i*130,GY+20+(i%3)*34,90,3,'rgba(150,200,230,.35)');}
  for(let i=0;i<25;i++){const x=(i*91+t*8)%W,y=GY-40-((i*53+t*12)%(GY-40));rect(Math.round(x/3)*3,Math.round(y/3)*3,3,3,'rgba(160,220,255,.35)');}}
 if(dim){X.fillStyle=`rgba(5,4,12,${dim})`;X.fillRect(0,0,W,H);}return true;};
for(const l of REGIONS.amantha.locs)l.scene={afoot:'snow',apass:'snow',ahrolf:'snow',aglacier:'ice',aruins:'ice',agate:'gate'}[l.id]||l.scene;
// the Gatekeeper: idle (from the concept sheet), and raising the key while he acts
const gGrid=(D,rev)=>{const ch='abcdefghijklmnop';return D.rows.map(r=>(rev?[...r].reverse():[...r]).map(c=>c==='.'?null:D.pal[ch.indexOf(c)]));};
const _sprite58=sprite;sprite=function(u,f){if(u.model!=='gatepx')return _sprite58(u,f);const atk=CURMV&&CURMV.k===u.key,key=atk?'GPXA':'GPX';if(SPR[key])return SPR[key];
 const g=gGrid(atk?GATEATK:GATEPX,atk);return SPR[key]={d:{w:g[0].length,h:g.length,lift:0,c:[]},n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};
MODELS.gatepx=()=>({w:GATEPX.rows[0].length,h:GATEPX.rows.length,lift:0,c:[]});
MOBS.gatekeeper.look={hound:1,model:'gatepx',col:'#14131a',eyec:'#aba9b5'};
// his halo: a ring of shards around the hat, brighter when the gate is open
const _drawModel58=drawModel;drawModel=function(u,sil){if(u&&u.model==='gatepx'&&!sil&&!u.dying){const e=B&&B.E[u.key],p2=e&&e.phase2,cx=u.x,cy=u.y-GATEPX.rows.length*PX+70,r=p2?92:78;
  CX.save();CX.globalAlpha*=p2?1:.85;for(let a=0;a<64;a++){if(a%16===15)continue;const an=a/64*6.283;rect(Math.round((cx+Math.cos(an)*r)/3)*3,Math.round((cy+Math.sin(an)*r)/3)*3,6,6,p2?'#b8b8ff':'#7a7ac8');}
  rect(cx-3,cy-r-40,6,40,p2?'#b8b8ff':'#7a7ac8');
  for(let i=0;i<6;i++){const an=t*.6+i*1.047,x=cx+Math.cos(an)*(r+40),y=cy+60+Math.sin(an*1.3)*90;rect(Math.round(x/6)*6,Math.round(y/6)*6,12,24,'#4a4a9a');rect(Math.round(x/6)*6+6,Math.round(y/6)*6,6,12,'#a0a0e8');}
  CX.restore();}return _drawModel58(u,sil);};
for(const k in SPR)if(/^GPX/.test(k))delete SPR[k];
const _rollWeather58=rollWeather;rollWeather=function(R,loc){const w=_rollWeather58(R,loc);return w==='blizzard'&&loc&&['ice','gate'].includes(loc.scene)&&!NEXTWX?'clear':w;};
// ===== v59: the Tyrant pathway as the party's tank: more endurance, taunts at every Sequence, Undertow (−25% damage taken while Provoking) =====
for(const c of PATHS.tyrant.caps){c.end=Math.round(c.end*1.25);c.spd=Math.round(c.spd*.88);c.spi=Math.round(c.spi*.92);}
const _derived59=derived;derived=function(m){const d=_derived59(m);d.defP=Math.min(.6,d.defP);if(m.path==='tyrant'&&!m.merc)d.hp=Math.round(d.hp*1.15);return d;};
Object.assign(STATUS,{breakwater:{g:'≋',c:'#60c0e0',n:'Breakwater',d:'Every hit it takes sends 35% back at the attacker.',u:'rounds'}});
Object.assign(SKILLS,{
 holddeck:{n:'Hold the Deck',sp:4,tg:'self',tag:'Taunt · Ward',d:'Plant your feet and shout them down. Every foe must attack you for 2 rounds · Ward 8',st:{k:'taunt',v:2},also:{k:'ward',v:8},vfx:'holddeck'},
 rageroar:{n:'Furious Roar',sp:5,tg:'foes',tag:'Taunt · All · Weaken',d:'A bellow that makes them angry at you, and only you. You Provoke for 2 rounds, every foe Weakened 1, you gain Rage',st:{k:'weak',v:1},custom:'rageroar',vfx:'rageroar'},
 anchor:{n:'Drop Anchor',sp:7,tg:'self',tag:'Taunt · Ward · Guard',d:'Heavy as an anchor, and as hard to move. Provoke 2 rounds · Ward 22 · Guard',st:{k:'ward',v:22},also:{k:'guard',v:1},custom:'anchor',vfx:'anchor'},
 stormwall:{n:'Wall of Wind',sp:8,tg:'party',tag:'Party Ward · Taunt',d:'The wind folds around your crew and pushes every blade toward you. Party Ward 12 · you Provoke 2 rounds',custom:'stormwall',vfx:'stormwall'},
 breakwater:{n:'Breakwater',sp:9,tg:'self',tag:'Taunt · Counter · 3 Rounds',d:'Become the rock the sea breaks on. Provoke 3 rounds, Ward 30, and every hit you take sends 35% back',custom:'breakwater',vfx:'breakwater'}});
PATHS.tyrant.sk[0]=['haymaker','holddeck'];PATHS.tyrant.sk[1]=['fury','ragingblow','rageroar'];PATHS.tyrant.sk[2]=['waterwhip','callrain','anchor'];PATHS.tyrant.sk[3]=['windblades','stormwall','tidalwave'];PATHS.tyrant.sk[4]=['oceansong','boltarrow','breakwater'];
PATHS.tyrant.d[0]=PATHS.tyrant.d[0]+' Stands in front so the crew doesn\'t have to.';
// Undertow: a Provoking Tyrant takes 25% less damage
const _calc59=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc59(base,el,kind,tg,src,scale);const T=B&&B.P[tg];
 /* Undertow moved to the Tyrant's Seq 9 passive card (v60) */return r;};
const _applyHit59=applyHit;applyHit=function(k,v){const r=_applyHit59(k,v);const T=B&&B.P[k],a=B&&B.E[B.actor]?B.actor:(typeof CURMV!=='undefined'&&CURMV&&CURMV.k);
 if(T&&T.fx.breakwater&&v&&v.h&&!v.dot&&a&&B.E[a]&&B.E[a].hp>0){const back=Math.max(1,Math.round(v.h*.35));setTimeout(()=>{if(B&&!B.over&&B.E[a]&&B.E[a].hp>0){_applyHit59(a,{h:back,el:'phys',sub:'breakwater',dot:1});const b=bodyOf(U[a]);fx2({k:'shock',x:b.x,y:b.y,col:'#60c0e0',r0:10,r1:60,life:16,w:3});}},250);}return r;};
const _v9Round59=v9Round;v9Round=function(){_v9Round59();if(!B)return;for(const p of Object.values(B.P))if(p.fx.breakwater&&--p.fx.breakwater<=0)delete p.fx.breakwater;};
const _custom59=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='rageroar'){const v=playVfx('rageroar',src,dst,a,tgs);await wait(v.impact[0]);p.fx.taunt=2;p.fx.rage=Math.max(p.fx.rage||0,2);for(const t of aliveE()){B.E[t].fx.weak=Math.max(B.E[t].fx.weak||0,1);}num(k,'Provoking',STATUS.taunt.c);await wait(v.ms-v.impact[0]);return 'done';}
 if(a.custom==='anchor'){p.fx.taunt=2;return null;}
 if(a.custom==='stormwall'){for(const x of aliveP())B.P[x].fx.ward=(B.P[x].fx.ward||0)+12;p.fx.taunt=2;const v=playVfx('stormwall',src,dst,a,tgs);num(k,'Provoking',STATUS.taunt.c);await wait(v.ms);return 'done';}
 if(a.custom==='breakwater'){p.fx.taunt=3;p.fx.breakwater=3;p.fx.ward=(p.fx.ward||0)+30;const v=playVfx('breakwater',src,src,a,[k]);num(k,'Breakwater',STATUS.breakwater.c);await wait(v.ms);return 'done';}
 return _custom59(a,k,tg,src,dst,tgs);};
const _playVfx59=playVfx;playVfx=function(kind,src,dst,a,tgs){if(!src)return _playVfx59(kind,src,dst,a,tgs);const bs=bodyOf(src),hs=hd(src),f=faceOf(src);
 const flag=()=>{fx2({k:'text',x:hs.x,y:hs.y-50,t:'⚑',col:'#ff9a3c',life:44,vy:-.4,size:24});};
 const rings=(col,n=3,r=120)=>{for(let i=0;i<n;i++)at(i*110,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:i%2?'#ffffff':col,r0:r,r1:16,life:24,w:4}));};
 switch(kind){
  case 'holddeck':{anim(src,'mind',70);rings('#ff9a3c',2,90);flag();at(120,()=>{fx2({k:'shield',x:src.x+f*50,y:bs.y-10,dir:f,life:46});shakeT=5;});return {ms:800};}
  case 'rageroar':{anim(src,'curse',90);flag();for(let i=0;i<4;i++)at(i*100,()=>fx2({k:'shock',x:hs.x+f*20,y:hs.y+10,col:i%2?'#ff6040':'#ffb060',r0:16,r1:420,life:30,w:5}));at(200,()=>{shakeT=12;});
   (tgs||[]).forEach((t,i)=>U[t]&&at(300+i*60,()=>{const h=hd(U[t]);fx2({k:'text',x:h.x,y:h.y-30,t:'!',col:'#ff6040',life:36,vy:-.4,size:22});}));return {ms:950,impact:[320]};}
  case 'anchor':{anim(src,'mind',80);flag();fx2({k:'beam',x0:src.x,y0:0,x1:src.x,y1:src.y,col:'#4a7aa0',life:20});at(220,()=>{fx2({k:'shock',x:src.x,y:src.y-2,col:'#60c0e0',r0:10,r1:200,life:30,w:6,flat:1});shakeT=14;
   for(let i=0;i<14;i++)fx2({k:'debris',x:src.x,y:src.y,vx:(Math.random()-.5)*7,vy:-2-Math.random()*4,life:30,col:i%2?'#c8e0f0':'#4a6a80',s:4});fx2({k:'shield',x:src.x+f*50,y:bs.y-10,dir:f,life:50});});return {ms:900};}
  case 'stormwall':{anim(src,'mind',90);flag();(tgs&&tgs.length?tgs:aliveP()).forEach((t,i)=>{const u=U[t];if(!u)return;const b=bodyOf(u);for(let j=0;j<10;j++)at(i*80+j*30,()=>fx2({k:'line',x:b.x+(Math.random()-.5)*60,y:b.y-60+j*12,a:f>0?0:3.14,len:70,d0:0,life:14,col:j%2?'#ffffff':'#a0e0ff'}));
   at(i*80+240,()=>fx2({k:'shield',x:u.x+faceOf(u)*50,y:b.y-10,dir:faceOf(u),life:44}));});return {ms:1000};}
  case 'breakwater':{anim(src,'mind',100);flag();fxAura(src,'#60c0e0',1000);for(let i=0;i<5;i++)at(i*90,()=>fx2({k:'shock',x:bs.x,y:bs.y,col:i%2?'#ffffff':'#3a8ac0',r0:150-i*20,r1:20,life:26,w:5}));
   at(400,()=>{for(let i=0;i<18;i++)fx2({k:'ember',x:src.x+f*40,y:src.y-10,vx:f*(1+Math.random()*4),vy:-3-Math.random()*4,life:30,col:i%2?'#e0f4ff':'#60c0e0'});shakeT=10;});return {ms:1050};}
 }return _playVfx59(kind,src,dst,a,tgs);};
// ======================= v60: roles and passive cards =======================
// 6 roles; every pathway has a primary and a secondary. One passive slot, a second at Sequence 5. Cards unlock at Seq 9, 7 and 5.
const ROLES={vanguard:{n:'Vanguard',ic:'🛡',c:'#6ab0e0',d:'Takes the hits: taunts, guards, protects allies.'},
 striker:{n:'Striker',ic:'⚔',c:'#e86a5a',d:'Raw damage: burst, executes, weak points.'},
 controller:{n:'Controller',ic:'✦',c:'#b88ae8',d:'Stops enemies from acting: stuns, sleep, bans, mind damage.'},
 support:{n:'Support',ic:'✚',c:'#8ae0a0',d:'Keeps the team going: heals, cleanses, buffs, setups.'},
 saboteur:{n:'Saboteur',ic:'☠',c:'#c8d050',d:'Weakens enemies: debuffs, damage over time, theft, bent rules.'},
 summoner:{n:'Summoner',ic:'⚇',c:'#e0b060',d:'Fights with extra bodies: marionettes, the risen dead, spirits.'}};
const PROLE={fool:['summoner','striker'],death:['summoner','controller'],tyrant:['vanguard','striker'],giant:['vanguard','striker'],red:['striker','saboteur'],hermit:['striker','support'],
 hang:['striker','saboteur'],vis:['controller','support'],dark:['controller','summoner'],just:['controller','vanguard'],sun:['support','striker'],para:['support','controller'],
 door:['support','controller'],error:['saboteur','striker'],dem:['saboteur','controller'],emp:['saboteur','controller']};
const roleTag=(p,big)=>{const r=PROLE[p];if(!r)return '';const a=ROLES[r[0]],b=ROLES[r[1]];
 return `<span title="${a.d}" style="color:${a.c};font-size:${big?15:12}px;font-weight:bold">${a.ic} ${a.n}</span> <span title="${b.d}" style="color:${b.c};font-size:${big?12:11}px;opacity:.85">/ ${b.ic} ${b.n}</span>`;};
// [id, pathway, Sequence it unlocks at, role it serves, name, description]
const PASV={};
[['f9','fool',9,'striker','Clown\'s Balance','15% chance to slip out of any single attack.'],
 ['f7','fool',7,'summoner','Paper Double','Once a fight, a paper figurine takes the hit that would have dropped you.'],
 ['f5','fool',5,'summoner','Puppet Strings','Each round, 20% chance a random foe becomes your marionette and turns on its side for a round.'],
 ['r9','red',9,'striker','Hunter\'s Eye','+25% damage to foes below half HP.'],
 ['r7','red',7,'saboteur','Provocation','+20% damage to foes that are Bleeding, Exposed or Weakened.'],
 ['r5','red',5,'striker','Reaper\'s Due','Killing a foe restores 20% of your Spirit and gives you Rage.'],
 ['v9','vis',9,'controller','Spectator\'s Eye','At the start of a fight, every foe is Revealed.'],
 ['v7','vis',7,'support','Calm Presence','Each round, the party recovers 4% Mind.'],
 ['v5','vis',5,'controller','Hypnotic Gaze','Your Mind damage +30%.'],
 ['t9','tyrant',9,'vanguard','Undertow','While Provoking, you take 25% less damage.'],
 ['t7','tyrant',7,'striker','Rage of the Sea','Each hit you take gives you Rage.'],
 ['t5','tyrant',5,'vanguard','Tidal Fortress','While Provoking, you heal 5% of your HP each round.'],
 ['d9','dark',9,'controller','Sleepless','Half the time, you shake off a daze at the end of the round.'],
 ['d7','dark',7,'controller','Midnight Verse','Foes that are Dazed lose 6% of their HP each round.'],
 ['d5','dark',5,'summoner','Spirit Warden','Each foe that dies leaves a spirit bound to you. Every round, each spirit strikes a foe.'],
 ['dr9','door',9,'support','Apprentice\'s Step','+25% speed.'],
 ['dr7','door',7,'support','Astrologer\'s Warning','Each round, 25% chance a random ally foresees the next attack and dodges it.'],
 ['dr5','door',5,'support','Traveler\'s Door','Once a fight, an ally who falls below 30% HP steps through a door and heals 25%.'],
 ['e9','error',9,'saboteur','Sticky Fingers','Your hits have a 30% chance to steal 3 Spirit.'],
 ['e7','error',7,'saboteur','Loophole','Foes that are Weakened, Exposed or Blinded have a 20% chance to lose their turn each round.'],
 ['e5','error',5,'striker','Parasite\'s Due','When a foe dies, you take its Ward, Guard and Rage, and heal 10%.'],
 ['s9','sun',9,'support','Bard\'s Hymn','Each round, the party heals 3% HP.'],
 ['s7','sun',7,'support','Purifying Light','Each round, every ally loses one debuff.'],
 ['s5','sun',5,'striker','Unshadowed','+35% damage to undead and spirits. The party deals +10% while at full HP.'],
 ['dm9','dem',9,'controller','Charm','Foes that hit you are Weakened for a round.'],
 ['dm7','dem',7,'saboteur','Witch\'s Malice','Foes with 2 or more statuses take +20% damage from the whole party.'],
 ['dm5','dem',5,'saboteur','Plague Bearer','Each round, every foe with a debuff loses 3% of its HP.'],
 ['h9','hermit',9,'support','Hoarded Secrets','Your skills cost 15% less Spirit.'],
 ['h7','hermit',7,'striker','Opening Verse','Your first skill each fight deals ×1.5.'],
 ['h5','hermit',5,'striker','Constellations Align','Every third skill you use deals +40%.'],
 ['pa9','para',9,'support','Savant','The party has +8% hit chance.'],
 ['pa7','para',7,'support','Foresight','Each round, the ally with the lowest HP readies to dodge the next attack.'],
 ['pa5','para',5,'controller','Prepared','At the start of a fight, every ally gains Ward equal to 10% of their HP.'],
 ['hm9','hang',9,'striker','Blood Offering','You heal for 10% of the damage you deal.'],
 ['hm7','hang',7,'striker','Shadow Ascetic','+20% damage while you are below half HP.'],
 ['hm5','hang',5,'saboteur','Shepherd of Souls','When a foe dies, the party heals 8%.'],
 ['be9','emp',9,'saboteur','Loophole Lawyer','Your hits strip a foe\'s Ward.'],
 ['be7','emp',7,'controller','Bribery','At the start of a fight, the strongest foe is Weakened and Exposed for 2 rounds.'],
 ['be5','emp',5,'saboteur','Disorder','Foes with a debuff deal 15% less damage.'],
 ['g9','giant',9,'vanguard','Warrior\'s Stance','You take 12% less damage.'],
 ['g7','giant',7,'striker','Weapon Master','Your basic weapon attacks deal +25%.'],
 ['g5','giant',5,'vanguard','Guardian\'s Oath','When an ally is hit, you take 30% of it for them.'],
 ['dt9','death',9,'controller','Corpse Collector','+30% damage to undead and spirits.'],
 ['dt7','death',7,'summoner','Spirit Medium','When a foe dies, its corpse rises and fights for you for 2 rounds.'],
 ['dt5','death',5,'summoner','Door of the Dead','Your risen dead hit twice as hard. Foes below 15% HP are pulled under at the end of the round (not bosses).'],
 ['j9','just',9,'controller','Authority','At the start of a fight, every foe is Weakened.'],
 ['j7','just',7,'controller','Interrogator','+25% damage to foes that are Dazed or Forbidden.'],
 ['j5','just',5,'vanguard','Disciplinary Verdict','Each round, the foe with the most statuses is struck for a Mind and spirit sentence.']
].forEach(([id,p,s,r,n,d])=>PASV[id]={id,p,s,r,n,d});
const pasKnown=m=>!m||m.merc||!m.path?[]:Object.values(PASV).filter(x=>x.p===m.path&&m.seq<=x.s).map(x=>x.id);
const nPas=m=>!m||m.merc||!m.path?0:m.seq<=5?2:1;
function pasOf(m){if(!m||m.merc)return [];const k=pasKnown(m);if(!m.pas){m.pas=k.slice(-nPas(m));}m.pas=m.pas.filter(x=>k.includes(x)).slice(0,nPas(m));return m.pas;}
function pasToggle(mid,id){const m=G.party.find(x=>x.id===mid);if(!m)return;pasOf(m);const i=m.pas.indexOf(id);if(i>=0)m.pas.splice(i,1);else{if(m.pas.length>=nPas(m))m.pas.shift();m.pas.push(id);}save();page();}
// ---- in battle ----
const hasPv=(k,id)=>{const p=B&&B.P[k];return !!(p&&p.hp>0&&(p.m.pas||[]).includes(id));};
const whoPv=id=>B?Object.keys(B.P).find(k=>hasPv(k,id)):null;
const DEBUFFS=['weak','exposed','blind','bleed','panic','frenzy','jurisd','banmind','banphys','plague','disorder'];
const pct=(e,f)=>Math.max(1,Math.round(Math.min(e.max*f,e.boss?e.max*f*.4:1e9)));
const _calc60=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc60(base,el,kind,tg,src,scale);if(!B)return r;const sub=[];const mul=(f,t)=>{r.v*=f;sub.push(t);};
 const S=B.P[src],E=B.E[tg];
 if(S&&E){const n=Object.keys(E.fx).filter(s=>STATUS[s]).length,und=SPIRITY(E.id);
  if(hasPv(src,'r9')&&E.hp<E.max*.5)mul(1.25,'+25% hunter');
  if(hasPv(src,'r7')&&(E.fx.bleed||E.fx.exposed||E.fx.weak))mul(1.2,'+20% provoked');
  if(hasPv(src,'v5')&&el==='mind')mul(1.3,'+30% gaze');
  if(und&&(hasPv(src,'s5')||hasPv(src,'dt9')))mul(hasPv(src,'s5')?1.35:1.3,'+ vs the dead');
  if(whoPv('s5')&&S.hp>=S.max)mul(1.1,'+10% unshadowed');
  if(whoPv('dm7')&&n>=2)mul(1.2,'+20% malice');
  if(hasPv(src,'hm7')&&S.hp<S.max*.5)mul(1.2,'+20% ascetic');
  if(hasPv(src,'g7')&&CURA60==='atk')mul(1.25,'+25% weapon master');
  if(hasPv(src,'j7')&&(E.fx.panic||E.fx.banmind||E.fx.banphys))mul(1.25,'+25% interrogated');
  if(hasPv(src,'h7')&&CURA60&&CURA60!=='atk'&&!S._h7){mul(1.5,'×1.5 opening verse');}
  if(hasPv(src,'h5')&&CURA60&&CURA60!=='atk'&&S._h5n%3===2)mul(1.4,'+40% aligned');}
 const T=B.P[tg],A=B.E[src];
 if(T&&A){if(hasPv(tg,'t9')&&T.fx.taunt)mul(.75,'−25% undertow');if(hasPv(tg,'g9'))mul(.88,'−12% stance');
  if(whoPv('be5')&&DEBUFFS.some(s=>A.fx[s]))mul(.85,'−15% disorder');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
let CURA60=null;
const _perform60=perform;perform=async function(a,tg){const k=B.actor,p=B.P[k];CURA60=a.id;
 if(p&&hasPv(k,'h9')&&a.sp>0)p.sp=Math.min(p.msp,p.sp+Math.round(a.sp*.15));
 try{return await _perform60(a,tg);}finally{CURA60=null;if(p&&a.id!=='atk'&&a.id!=='guard'&&a.id!=='flee'){p._h7=1;p._h5n=(p._h5n||0)+1;}}};
const _derived60=derived;derived=function(m){const d=_derived60(m);if((m.pas||[]).includes('dr9'))d.spd=Math.round(d.spd*1.25);return d;};
const _hitChance60=hitChance;hitChance=function(base,kind,tg,src){let c=_hitChance60(base,kind,tg,src);if(B&&B.P[src]&&whoPv('pa9'))c=Math.min(100,c+8);return c;};
const _applyHit60=applyHit;applyHit=function(k,v){if(!B||!v)return _applyHit60(k,v);const T=ST(k),foeHit=isFoe(k),atk=typeof CURMV!=='undefined'&&CURMV&&CURMV.k;
 // incoming, on the party
 if(!foeHit&&T&&v.h&&!v.dot&&atk&&B.E[atk]){
  if(hasPv(k,'f9')&&Math.random()<.15){num(k,'Slipped away','#f4efe4');return;}
  if(hasPv(k,'f7')&&!T._f7&&v.h>=T.hp){T._f7=1;const u=U[k];num(k,'Paper figurine','#f4efe4');fx2({k:'ghostcopy',u,x:u.x,y:u.y,life:20});return;}
  const g=whoPv('g5');if(g&&g!==k&&v.h>2){const part=Math.round(v.h*.3);v={...v,h:v.h-part};setTimeout(()=>{if(B&&!B.over&&B.P[g].hp>0)_applyHit60(g,{h:part,el:'phys',sub:'guardian\'s oath',dot:1});},200);}
  if(hasPv(k,'dm9')){const A=B.E[atk];A.fx.weak=Math.max(A.fx.weak||0,1);}
  if(hasPv(k,'t7'))T.fx.rage=Math.max(T.fx.rage||0,2);}
 const before=T?T.hp:0;const r=_applyHit60(k,v);
 // outgoing, on foes
 if(foeHit&&T&&v.h&&B.P[B.actor]){const me_=B.actor,P=B.P[me_];
  if(hasPv(me_,'hm9')&&!v.dot){const g=Math.max(1,Math.round(Math.min(v.h,before)*.1));P.hp=Math.min(P.max,P.hp+g);}
  if(hasPv(me_,'be9')&&T.fx.ward)delete T.fx.ward;
  if(hasPv(me_,'e9')&&Math.random()<.3){P.sp=Math.min(P.msp,P.sp+3);}}
 if(foeHit&&T&&before>0&&T.hp<=0)pvKill(k,T);
 // a falling ally may step through Traveler's Door
 if(!foeHit&&T&&T.hp>0&&T.hp<T.max*.3){const d=whoPv('dr5');if(d&&!B._dr5){B._dr5=1;const g=Math.round(T.max*.25);T.hp=Math.min(T.max,T.hp+g);setTimeout(()=>num(k,'+'+g+' through a door',EL.heal),300);}}
 return r;};
function pvKill(k,E){const heal=(x,f)=>{const P=B.P[x];if(P&&P.hp>0)P.hp=Math.min(P.max,P.hp+Math.round(P.max*f));};
 const a=B.actor&&B.P[B.actor]?B.actor:null;
 if(a&&hasPv(a,'r5')){const P=B.P[a];P.sp=Math.min(P.msp,P.sp+Math.round(P.msp*.2));P.fx.rage=Math.max(P.fx.rage||0,2);}
 const e5=whoPv('e5');if(e5){const P=B.P[e5];for(const s of ['ward','guard','rage'])if(E.fx[s])P.fx[s]=Math.max(P.fx[s]||0,E.fx[s]);heal(e5,.1);}
 if(whoPv('hm5'))for(const x of aliveP())heal(x,.08);
 const d5=whoPv('d5');if(d5)B.P[d5]._spir=(B.P[d5]._spir||0)+1;
 const dt=whoPv('dt7');if(dt){const P=B.P[dt];P.fx.thrall=Math.max(P.fx.thrall||0,2);P.thrallD=Math.max(P.thrallD||0,calc(10,'phys','',k,dt,'spi').v)*(hasPv(dt,'dt5')?2:1);}}
const _newRound60=newRound;newRound=function(){if(B&&B.round===0){const al=Object.keys(B.E);
  if(whoPv('v9'))for(const e of Object.values(B.E))e.fx.revealed=Math.max(e.fx.revealed||0,2);
  if(whoPv('j9'))for(const e of Object.values(B.E))e.fx.weak=Math.max(e.fx.weak||0,1);
  if(whoPv('be7')&&al.length){const s=al.map(k=>B.E[k]).sort((a,b)=>b.max-a.max)[0];s.fx.weak=Math.max(s.fx.weak||0,2);s.fx.exposed=Math.max(s.fx.exposed||0,2);}
  if(whoPv('pa5'))for(const p of Object.values(B.P))p.fx.ward=(p.fx.ward||0)+Math.round(p.max*.1);}
 return _newRound60.apply(this,arguments);};
const _v9Round60=v9Round;v9Round=function(){_v9Round60();if(!B||B.over)return;const P=Object.entries(B.P).filter(([k,p])=>p.hp>0),Ek=aliveE();
 const heal=(p,f)=>{p.hp=Math.min(p.max,p.hp+Math.max(1,Math.round(p.max*f)));};
 if(whoPv('f5')&&Ek.length&&Math.random()<.2){const t=rand(Ek);if(!B.E[t].boss){B.E[t].fx.frenzy=1;num(t,'Marionette','#e0b060');}}
 if(whoPv('v7'))for(const [k,p] of P)p.mind=Math.min(p.mmax,p.mind+Math.round(p.mmax*.04));
 for(const [k,p] of P){if(hasPv(k,'t5')&&p.fx.taunt)heal(p,.05);if(hasPv(k,'d9')&&p.fx.panic&&Math.random()<.5){delete p.fx.panic;num(k,'Sleepless','#8a9ad8');}}
 if(whoPv('d7'))for(const k of Ek){const e=B.E[k];if(e.fx.panic)applyHit(k,{h:pct(e,.06),el:'mind',sub:'midnight verse',dot:1});}
 const d5=whoPv('d5');if(d5&&B.P[d5]._spir)for(let i=0;i<B.P[d5]._spir;i++){const al=aliveE();if(!al.length)break;const t=rand(al);applyHit(t,{h:calc(10,'spirit','',t,d5,'spi').v,el:'spirit',sub:'bound spirit',dot:1});}
 if(whoPv('dr7')&&Math.random()<.25&&P.length){const [k,p]=rand(P);p.fx.sense=1;num(k,'Foreseen','#a0e0ff');}
 if(whoPv('e7'))for(const k of Ek){const e=B.E[k];if((e.fx.weak||e.fx.exposed||e.fx.blind)&&Math.random()<.2&&!e.fx.panic){e.fx.panic=1;num(k,'Loophole','#c8d050');}}
 if(whoPv('s9'))for(const [k,p] of P)heal(p,.03);
 if(whoPv('s7'))for(const [k,p] of P){const d=DEBUFFS.find(s=>p.fx[s]);if(d)delete p.fx[d];}
 if(whoPv('dm5'))for(const k of Ek){const e=B.E[k];if(DEBUFFS.some(s=>e.fx[s]))applyHit(k,{h:pct(e,.03),el:'phys',sub:'plague bearer',dot:1});}
 if(whoPv('pa7')&&P.length){const [k,p]=P.sort((a,b)=>a[1].hp/a[1].max-b[1].hp/b[1].max)[0];p.fx.sense=1;}
 const j=whoPv('j5');if(j){const al=aliveE().sort((a,b)=>Object.keys(B.E[b].fx).length-Object.keys(B.E[a].fx).length);if(al[0]){const t=al[0];applyHit(t,{h:calc(14,'spirit','',t,j,'spi').v,m:calc(8,'mind','',t,j,'spi').v,el:'spirit',sub:'disciplinary verdict',dot:1});}}
 if(whoPv('dt5'))for(const k of aliveE()){const e=B.E[k];if(!e.boss&&e.hp<e.max*.15){num(k,'Pulled under','#9ab8b0');applyHit(k,{h:e.hp,el:'spirit',sub:'the door',dot:1});}}};
// the Tyrant's Undertow is now its Seq 9 card (it used to be always on)
// ---- the abilities page: passive slots ----
const _pAbil60=pAbil;pAbil=function(){let h=_pAbil60();const m=G.party.find(x=>x.id===AB)||me();if(!m||m.merc||!m.path)return h;
 const k=pasKnown(m),eq=pasOf(m),n=nPas(m),R=ROLES;
 const card=(id,from,lock)=>{const P=PASV[id],r=R[P.r];const tip=esc(`<b>${P.n}</b><div class=small style='color:${r.c}'>${r.ic} ${r.n} passive</div><div class=small>${P.d}</div>`);
  return `<div class="akc pvc ${lock?'fixed':''} ${AKDROP==='pv:'+id?'akdrop':''}" style="${from!=='pool'&&!lock?'border-color:'+r.c:''};${lock?'opacity:.45':''}" ${lock?'':`data-sk="pv:${id}" data-from="${from}"`} data-tip="${tip}"><span class="n">${P.n}</span><span class="t" style="color:${r.c}">${r.ic} ${r.n}</span><span class="c" style="color:#8d8697">Passive</span><span class="l">${lock?'Unlocks at Seq '+P.s:'Seq '+P.s}</span></div>`;};
 const slots=[0,1].map(i=>i<n?`<div class="aks" data-slot="${100+i}">${eq[i]?card(eq[i],String(100+i)):'<span class="e">drag a passive here</span>'}</div>`:'<div class="aks lock"><span class="e">passive 2 · Seq 5</span></div>').join('');
 const row=`<div style="grid-column:1/-1;margin-top:6px" class="small">Passives · always on <span style="margin-left:6px">${roleTag(m.path)}</span></div>${slots}`;
 const a='</div></div>\n <div class="box akpool"';if(h.includes(a))h=h.replace(a,row+a);
 // filter tab
 const vb=h.indexOf('<div class="v33bar"');if(vb>=0){const e=h.indexOf('</div>',vb);h=h.slice(0,e)+`<span class="opt ${ABF==='pas'?'on':''}" onclick="ABF='pas';page()">Passive <span class="small">${k.length}</span></span>`+h.slice(e);}
 // passive section inside Known
 const pool=k.filter(x=>!eq.includes(x)).map(x=>card(x,'pool')).join('')+Object.values(PASV).filter(x=>x.p===m.path&&!k.includes(x.id)).map(x=>card(x.id,'pool',1)).join('');
 const sec=ABF==='all'||ABF==='pas'?`<div style="margin-top:10px"><b style="color:#c9a24a">Passives</b><span class="small"> · ${PATHS[m.path].n} Pathway</span><div class="akgrid">${pool||'<span class="small">All equipped.</span>'}</div></div>`:'';
 if(ABF==='pas')h=h.replace('<p class="small">Everything you know is equipped.</p>','');
 const st=h.indexOf('<div class="box akpool"');if(st>=0&&sec){let d=0,i=st;const re=/<div\b|<\/div>/g;re.lastIndex=st;let mt;while((mt=re.exec(h))){if(mt[0]==='</div>'){d--;if(d===0){i=mt.index;break;}}else d++;}h=h.slice(0,i)+sec+h.slice(i);}
 return h;};
// passives ride on the ability drag-and-drop: ids "pv:<card>", slots 100 and 101
const _akMove60=akMove;akMove=function(id,to){const pv=typeof id==='string'&&id.startsWith('pv:');
 if(!pv){if(typeof to==='number'&&to>=100)return false;return _akMove60(id,to);}
 const m=G.party.find(x=>x.id===AB);if(!m)return false;const eq=pasOf(m),n=nPas(m),c=id.slice(3),from=eq.indexOf(c);
 if(to===null){if(from<0)return false;eq.splice(from,1);}
 else{let j=to>=100?to-100:-1;if(j<0||j>=n){j=eq.length<n?eq.length:0;}if(from>=0){const o=eq[j];eq[j]=c;if(o!==undefined&&from!==j)eq[from]=o;}else{if(j<eq.length)eq[j]=c;else eq.push(c);}}
 m.pas=eq.filter(Boolean).slice(0,n);AKDROP=id;save();return true;};
const _akReorder60=akReorder;akReorder=function(a,b){if(String(a).startsWith('pv:')||String(b).startsWith('pv:'))return false;return _akReorder60(a,b);};
(()=>{const st=document.createElement('style');st.textContent='.pvc{cursor:pointer}.pvc.fixed{cursor:default}';document.head.appendChild(st);})();
// ---- role tags on the pathway Index ----
const _page60=page;page=function(t){const r=_page60(t);try{if(TAB==='index'&&IDX==='paths'){const pg=$('page');if(pg)for(const [k,P] of Object.entries(PATHS))for(const h3 of pg.querySelectorAll('h3'))if(h3.textContent.startsWith(P.n+' Pathway')&&!h3.dataset.role){h3.dataset.role=1;h3.insertAdjacentHTML('beforeend',` <span style="margin-left:8px">${roleTag(k)}</span>`);}}}catch(e){}return r;};
// ======================= VFX GALLERY (vfx-demo.html) =======================
const GAL=[
 ['Weapons & basics',[['atk_cane','Walking Cane'],['atk_gun','Revolver'],['atk_axe','Axe of Hurricane'],['atk_knell','Death Knell'],['guard','Guard'],['patch','Patch Up']]],
 ['Seer → Clown',[['vision','Spirit Vision'],['sense','Danger Sense'],['cards','Paper Daggers'],['acro','Acrobatics']]],
 ['Hunter → Provoker',[['trap','Set Trap'],['track','Track Prey'],['provoke','Provoke'],['mock','Mockery']]],
 ['Spectator → Telepathist',[['observe','Observe'],['reassure','Reassure'],['readmind','Read Minds'],['soothe','Soothe']]],
 ['Sailor → Folk of Rage',[['haymaker','Haymaker'],['sealegs','Sea Legs'],['fury','Fury'],['ragingblow','Raging Blow']]],
 ['Sleepless → Midnight Poet',[['nightwatch','Night Watch'],['darkvision','Spirit Vision (Sleepless)'],['lullaby','Lullaby'],['verse','Calming Verse']]],
 ['Apprentice → Trickmaster',[['opendoor','Open Door'],['slip','Slip Through'],['spark','Electric Shock'],['flash','Flash']]],
 ['Marauder → Swindler',[['pilfer','Pilfer'],['weakspot','Opportunity'],['deceive','Deceive'],['silver','Silver Tongue']]],
 ['Sequence 7 I',[['paperfig','Paper Figurine Substitute'],['airbullet','Air Bullet'],['fireball7','Fireball'],['firewall','Wall of Fire'],['frenzy','Frenzy'],['cue','Psychological Cue'],['waterwhip','Water Whip']]],
 ['Sequence 7 II',[['callrain','Call Rain'],['dreaminv','Dream Invasion'],['nightlimb','Nightmare Limbs'],['astro','Astrology'],['crystalball','Crystal Ball'],['decrypt','Decryption'],['superobs','Superior Observation']]],
 ['Sun',[['courage','Song of Courage'],['hymn','Hymn'],['lightburst','Burst of Light'],['holywater','Holy Water'],['holyoath','Holy Oath'],['sunlight','Holy Light Summoning']]],
 ['Demoness',[['mightyblow','Mighty Blow'],['shadowhide','Shadow Concealment'],['instigate','Instigation'],['discord','Sow Discord'],['blackflame','Black Flames'],['frost','Frost']]],
 ['Mystical items',[['messenger',"Azik's Messenger"],['holylight','Holy Light (Sun Brooch)'],['graze','Graze (Creeping Hunger)'],['steal','Steal Power (Tinder)'],['purify','Purify (Sun Emblem)']]],
 ['Mystical items II',[['bugle','Sleep Melody'],['pacify','Pacify (Hair Strands)'],['misfortune','Misfortune (Puppet)'],['keyphase','Master Key'],['wine','Bottomless Wine'],['travel','Travel (Bracelet)']]]
];
const GALSRC={sun:'a1',dem:'a2',fool:'a0',red:'a1',vis:'a2',tyrant:'a1',dark:'a2',door:'a0',error:'a2'};
// ---- gallery ----
GALSRC.hermit='a0';GALSRC.para='a1';GALSRC.hang='a2';GALSRC.emp='a1';
GAL.push(['Hermit',[['pry','Mystery Prying'],['hex','Witchcraft Hex'],['combatpry','Combat Prying'],['scholarguard','Studied Stance'],['arcanebolt','Arcane Bolt'],['wardsigil','Ward Sigil']]],
 ['Paragon',[['recall','Recall'],['nitro','Nitroglycerin'],['survival','Survival Kit'],['taboo','Ruin Taboo'],['appraise','Appraisal'],['relic','Relic Activation']]],
 ['Hanged Man',[['whisper','Secret Prayer'],['aurasense','Aura Sense'],['listen','Listen'],['madwhisper','Mad Whispers'],['shadowsummon','Summon Shadows'],['shadowcurse','Shadow Curse']]],
 ['Black Emperor',[['eloquence','Eloquence'],['loophole','Loophole'],['barbarian','Barbarous Blow'],['unbowed','Unbowed'],['bribeweak','Bribe: Weaken'],['bribecharm','Bribe: Charm']]]);
GAL.push(['Sequence 6 I',[['thousandfaces','Thousand Faces'],['facelessstep','Faceless'],['fireravens','Flame Ravens'],['conspiracy','Conspiracy'],['hypnosis','Hypnosis'],['masssuggest','Mass Suggestion'],['windblades','Wind Blades'],['galestep','Ride the Wind'],['requiem','Requiem'],['soulward','Soul Assurance'],['record','Record'],['mirrorrec','Transcribe'],['stolenfire','Stolen Fire']]],
 ['Sequence 6 II',[['theftstr','Theft of Strength'],['notarize','Notarize: Strength'],['voidseal','Notarize: Void'],['rapture','Rapture'],['widowsilk','Black Widow Silk'],['scrollbarrage','Scroll Barrage'],['sealedscroll','Sealed Scroll'],['turret','Clockwork Turret'],['overclock','Overclock'],['bloodthorns','Blood Thorns'],['fleshgraft','Flesh Transfer'],['corrupt','Corrupt'],['decay','Decay']]]);

function vfxGallery(){
 G=blankGame();save=()=>{};for(const k in U)delete U[k];FX2.length=0;weather='clear';SCENE='chapel';
 const looks=[{coat:'#2f4a6e',trim:'#c9c3b4',hat:'top',hair:'#3a2418',skin:'#e2c4a6',long:1},{coat:'#3a4a5a',trim:'#c8c8c8',hat:'cap',hair:'#1c1820',skin:'#c99a78',long:0},{coat:'#5a3a6e',trim:'#e0a0c0',hat:'bowler',hair:'#8a6a3a',skin:'#f0d0b0',long:1}];
 const ws=['cane','knife','revolver'];B={E:{},P:{},nums:[],over:null,order:[],oi:0,actor:null,loot:{money:0,mats:{},items:[]},round:1};
 looks.forEach((L,i)=>{const k='a'+i,pos=[[130,512],[250,500],[370,518]][i];U[k]=Object.assign(lookUnit(L,ws[i],pos[0],pos[1]),{key:k});B.P[k]={hp:40,max:40,mind:30,mmax:30,sp:20,msp:20,fx:{},m:{name:['Seer','Sailor','Spectator'][i],path:null}};});
 [['cultist','e0'],['murloc','e1'],['lostb','e2']].forEach(([id,k],i)=>{const M=MOBS[id],pos=[[690,506],[820,516],[960,502]][i];U[k]=Object.assign({x:pos[0],y:pos[1],flip:1,key:k},M.look);sizeUnit(U[k]);B.E[k]={id,n:M.n,seq:M.seq,hp:M.hp,max:M.hp,mind:M.mind,mmax:M.mind,atk:M.atk,spd:M.spd,fx:{},q:['strike','strike'],moves:M.moves};});
 setMode('battle');$('bbar').style.display='none';
 let g=$('gal');if(!g){g=document.createElement('div');g.id='gal';$('battle').appendChild(g);}
 g.innerHTML=`<div class="gtop"><b>VFX Gallery</b> <span class="small">Click any move. Numbers are for show; nobody gets hurt.</span> <select id="galScene" onchange="SCENE=this.value"><option>chapel</option><option>street</option><option>marsh</option><option>deck</option><option>reef</option><option>sewer</option></select> <button onclick="galAll()">Play all</button></div>`+
  GAL.map(([n,list])=>`<div class="grp"><div class="gn">${n}</div>${list.map(([id,l])=>`<button onclick="galPlay('${id}')">${l}</button>`).join('')}</div>`).join('');
 banner('VFX Gallery','#c9a24a');
}
let GALBUSY=false;
async function galPlay(id){if(GALBUSY)return;GALBUSY=true;try{
 for(const k in U){const u=U[k];u.down=0;u.dying=0;u.gone=0;u.fadeA=1;}for(const k in B.E)B.E[k].fx={};for(const k in B.P)B.P[k].fx={};
 if(id==='atk_cane'){const s=U.a0;melee(s,U.e1,'cane');await wait(1000);return;}
 if(id==='atk_gun'){const s=U.a2;revolver(s,U.e1);await wait(1150);return;}
 if(id==='atk_axe'){playVfx('axe',U.a1,U.e1);at(330,()=>{num('e1','9',EL.phys,'',1);U.e1.hurt=16;});await wait(1150);playVfx('axebolt',U.a1,U.e1);at(150,()=>num('e1','10',EL.spirit,'lightning',1));await wait(700);return;}
 if(id==='atk_knell'){playVfx('knell',U.a2,U.e1);[800,860,920].forEach((ms,j)=>at(ms,()=>{num('e1',String(6+j),EL.phys,'',1);U.e1.hurt=16;}));await wait(1400);return;}
 const a={id,...SKILLS[id]},path=Object.keys(PATHS).find(p=>PATHS[p].sk.flat().includes(id)),sk=path?GALSRC[path]:'a1';
 const src=id==='patch'?'a2':a.art?'a1':sk;B.actor=src;
 const tgs=a.tg==='foes'?['e0','e1','e2']:a.tg==='party'?['a0','a1','a2']:a.tg==='ally'?[src==='a0'?'a1':'a0']:a.tg==='self'?[src]:['e1'];
 const dst=tgs[0],v=playVfx(a.vfx,U[src],U[dst],a,tgs);
 if(a.hit){const times=v.impact||[v.ms*.6];tgs.forEach(t2=>times.forEach((ms,j)=>at(ms,()=>{const c=a.hit.el==='mind';num(t2,String(a.hit.base+(j*2)),EL[a.hit.el],'',1);U[t2].hurt=c?10:16;})));}
 if(a.st)at(v.ms-150,()=>tgs.forEach(t2=>num(t2,a.st.lab||STATUS[a.st.k].n,STATUS[a.st.k].c)));
 if(a.heal)at(v.ms-200,()=>tgs.forEach(t2=>num(t2,'+'+(a.heal.hp||a.heal.mind),a.heal.hp?EL.heal:EL.mind)));
 banner(a.n,'#c9a24a');await wait(v.ms+250);}finally{GALBUSY=false;}}
async function galAll(){for(const [,list] of GAL)for(const [id] of list){await galPlay(id);await wait(300);}}

if(window.VFXDEMO)vfxGallery();else titleScreen();requestAnimationFrame(frame);
