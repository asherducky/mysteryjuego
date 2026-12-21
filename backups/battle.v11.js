// ===================== Beyond the Fog: game layer =====================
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
 panic:{g:'✺',c:'#c8a0ff',n:'Dazed',d:'Loses its next turn.'},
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
const matIcon=(k,sz=36)=>{const m=MATS[k];return IMG(m.ic[0],palOf(m.ic[1]),sz);};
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
const SEQN=s=>s>=10?'Mundane':G&&!knowsPot()?'Uncanny':`Sequence ${s}`;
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
  pool:{star:70,illusion:65,mbflower:55,goathorn:80,c_fool9:110,c_red9:110,c_dark9:110},formulas:{fool8:60,red8:60,vis8:60,dark8:60},allies:['fool','red','dark','vis']},
 gather_backlund:{n:'Backlund Gathering',region:'backlund',kind:'gather',host:'Mr. Glass',
  say:['"Welcome back. The fog keeps our secrets."','"Several of our guests are looking for partners."'],
  pool:{star:55,illusion:55,goathorn:70,salamander:75,mbflower:50,lavos:45,blackfish:45,c_vis9:110,c_door9:110,c_fool8:280,c_tyrant9:110,c_error9:110,glasseye:120},
  formulas:{fool8:55,red8:55,vis8:55,tyrant8:55,dark8:55,door8:55,error8:55,dark9:40,door9:40,error9:40,tyrant9:40},allies:PK},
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
 const s=statsOf(m),d={hp:20+s.end*5,mind:14+s.mnd*5,sp:Math.round(s.spi*2)+(m.path?6:0),spd:s.spd*2,accB:s.spd*1.5,phyB:s.phy*.9,spiM:.5+s.spi*.075,defP:s.end*.018,defM:s.mnd*.018,dmgB:0};
 for(const i of eq(m)){d.hp+=i.hp||0;d.mind+=i.mind||0;d.sp+=i.sp||0;d.spd+=i.spd||0;d.accB+=i.accB||0;d.dmgB+=i.dmgB||0;}
 d.hp=Math.max(1,Math.round(d.hp));d.mind=Math.max(1,Math.round(d.mind));d.sp=Math.max(0,d.sp);d.spd=Math.round(d.spd);return d;
}
// known skills (from Sequences) and the 4 ability slots
function knownSkills(m){if(m.merc)return [...MERCS[m.cls].skills.filter(s=>s!=='guard')];const s=[];if(m.path){s.push(...PATHS[m.path].sk[0]);if(m.seq===8)s.push(...PATHS[m.path].sk[1]);}return s;}
function slotsOf(m){if(m.merc)return knownSkills(m);const k=knownSkills(m);m.slots=(m.slots||[]).filter(x=>k.includes(x)).slice(0,4);return m.slots;}
function autoSlot(m){m.slots=m.slots||[];for(const s of knownSkills(m))if(m.slots.length<4&&!m.slots.includes(s))m.slots.push(s);}
function skillsOf(m){const s=['atk','guard',...slotsOf(m)];if(m.art&&ITEMS[m.art].move)s.push(ITEMS[m.art].move);return s;}
const seqName=m=>PATHS[m.path].seq[seqIdx(m.seq)];
function seqLabel(m){return m.merc?'Mercenary':m.path?`Sequence ${m.seq} · ${seqName(m)}`:'Not a Beyonder';}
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
 $('nav').innerHTML=TAB==='create'?`<span class="brand">BEYOND THE FOG</span>`:`<span class="brand">BEYOND THE FOG</span>${tabs.map(([k,n])=>`<span class="tab ${TAB===k?'on':''}" onclick="page('${k}')">${n}</span>`).join('')}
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
 $('title').innerHTML=`<h1>BEYOND THE FOG</h1><div class="sub">A LORD OF THE MYSTERIES FAN PROTOTYPE</div><div class="menu">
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
 G.money-=t.cost;G.cd[key]=Date.now()+TRAIN_CD;const g=grow(m,t.stat,t.gain);const d=digest(m,3);save();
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
  ${m.merc?'':`<button onclick="AB='${m.id}';page('abil')">Abilities</button><button class="${m.seq===7?'':'gold'}" onclick="PM='${m.id}';page('potion')">Potions</button><button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button>`}</div></div>`;}).join('')}</div>`;
}
let AB='me';
function skillTile(id,on,click){const s=SKILLS[id];return `<div class="tile ${on?'r2':''} ${s.art?'r3':''}" style="width:150px;height:auto;padding:8px;align-items:flex-start" ${click?`onclick="${click}"`:''} data-tip="${esc(`<b>${s.n}</b><div class=small style='color:#c9a24a'>${s.tag}</div><div class=small>${s.d}</div>`)}"><span style="color:#e8e2d4;font-size:13px">${s.n}</span><span class="small">${s.tag}</span><span class="small" style="color:#7ab4e8">${s.sp?s.sp+' SP':'free'}</span></div>`;}
function pAbil(){const m=G.party.find(x=>x.id===AB)||me();AB=m.id;const known=knownSkills(m),sl=slotsOf(m);
 const art=m.art&&ITEMS[m.art].move;
 return `<h2>Abilities · ${m.name}</h2><p class="small">Your weapon attack and Guard are always available. Fill up to 4 ability slots from what your Sequences know. A mystical item with a move adds its own slot. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div class="box" style="margin-top:12px"><b>Equipped</b><div class="inv" style="grid-template-columns:repeat(auto-fill,150px)">
  <div class="tile" style="width:150px;height:auto;padding:8px;align-items:flex-start">${itemIcon(m.weapon,20)}<span style="color:#e8e2d4;font-size:13px">${ITEMS[m.weapon].n}</span><span class="small">Weapon · fixed</span></div>
  <div class="tile" style="width:150px;height:auto;padding:8px;align-items:flex-start"><span style="color:#e8e2d4;font-size:13px">Guard</span><span class="small">Built in · fixed</span></div>
  ${[0,1,2,3].map(i=>sl[i]?skillTile(sl[i],1,`unslot('${sl[i]}')`):'<div class="tile dis" style="width:150px;height:76px"><span class="n">empty slot</span></div>').join('')}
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
function buyTile(id,p){const isItem=!!ITEMS[id];const price=`<span class="p">${cashT(p)}</span>`;
 const t=isItem?tileItem(id,null,null,price):tileMat(id,G.mats[id]||null,price);
 return t.replace('<div class="tile',`<div onclick="${isItem?`buyItem('${id}',${p})`:`buyMat('${id}',${p})`}" class="tile${!can(p)?' dis':''}`);}
function pShop(){AFTER.push(()=>drawRoom('vscene','shop'));return `<h2>General Store</h2><p class="small">${cash(G.money)} · click to buy ${backT}</p>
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
 for(let i=0;i<2;i++){const p=v.allies[Math.floor(r()*v.allies.length)];const nm=NAMES[Math.floor(r()*NAMES.length)];const mat=want[Math.floor(r()*want.length)];
  out.push({id:`${k}:${rotation()}:${i}`,p,name:nm,price:40+Math.floor(r()*5)*10,mat,dig:20+Math.floor(r()*40),look:{coat:COATS2[Math.floor(r()*COATS2.length)],trim:TRIMS2[Math.floor(r()*TRIMS2.length)],hat:HATS2[Math.floor(r()*HATS2.length)],hair:HAIRS[Math.floor(r()*HAIRS.length)],skin:SKINS[Math.floor(r()*SKINS.length)],long:r()<.5?1:0}});}
 return out;}
function pVenue(){const v=VENUES[VEN],gather=v.kind==='gather',stock=venueStock(VEN),next=(rotation()+1)*ROT;
 const say=v.say[rotation()%v.say.length];AFTER.push(()=>drawRoom('vscene',gather?'gather':'market'));
 const forms=Object.entries(v.formulas||{}).map(([f,p])=>formulaRow(f,p)).join('');
 const sell=gather?Object.entries(G.mats).filter(([k,n])=>n>0&&MATS[k].char).map(([k,n])=>`<div class="item"><span>${matIcon(k,20)} ${MATS[k].n} ×${n}</span><button onclick="sellChar('${k}')">Sell ${cash(MATS[k].sell,12)}</button></div>`).join(''):'';
 const allies=gather?allyOffers(VEN).map(o=>{const done=G.deals[o.id];const P=PATHS[o.p];const ok=can(o.price)&&hasMat(o.mat)&&G.party.length<3;
  return `<div class="item"><span><span style="color:#e8e2d4">${o.name}</span>, a Sequence 9 ${P.seq[0]}<br><span class="small">"I'll join you for ${cash(o.price,12)} and one ${MATS[o.mat].n}." · ${o.dig}% digested · you have ${G.mats[o.mat]||0}</span></span>${done?'<span class="small">agreed</span>':`<button ${ok?'':'disabled'} onclick="makeDeal('${o.id}')">Agree</button>`}</div>`;}).join(''):'';
 return `<h2>${v.n}</h2><p class="small">${cash(G.money)} · New stock and requests in <span data-until="${next}">…</span> ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say"><span style="color:#c9a24a;font-style:normal">${v.host}:</span> ${say}</div>
 <div class="grid2" style="margin-top:12px;grid-template-columns:${gather?'1fr 1fr':'1fr'}">
  <div class="box"><b>For sale</b> <span class="small">· click to buy</span><div class="inv">${stock.map(id=>buyTile(id,v.pool[id])).join('')}</div>${forms?`<h3>Formulas</h3>${forms}`:''}</div>
  ${gather?`<div class="box"><b>Requests</b><p class="small">Beyonders looking for a partner. Make the deal and they join your party for good.</p>${allies}${G.party.length>=ROSTER?'<p class="small" style="color:#e8a49a">Your roster is full.</p>':''}
   <h3>Sell characteristics</h3><p class="small">Only gatherings buy Beyonder Characteristics.</p>${sell||'<p class="small">You have none.</p>'}</div>`:''}</div>`;}
function formulaRow(f,p){const path=f.replace(/\d/g,''),s=+f.slice(-1);const nm=PATHS[path].seq[seqIdx(s)];
 return `<div class="item"><span>${nm} formula <span class="small">· ${PATHS[path].n} Seq ${s}</span></span>${G.formulas[f]?'<span class="small">known</span>':`<button ${!can(p)?'disabled':''} onclick="buyFormula('${f}',${p})">${cash(p,12)}</button>`}</div>`;}
function buyFormula(f,c){if(!can(c))return;G.money-=c;G.formulas[f]=1;save();const path=f.replace(/\d/g,'');toast(`You learned the ${PATHS[path].seq[seqIdx(+f.slice(-1))]} formula.`);page();}
function sellChar(k){if(!hasMat(k))return;G.mats[k]--;G.money+=MATS[k].sell;save();page();}
function makeDeal(id){const o=allyOffers(VEN).find(x=>x.id===id);if(!o||G.party.length>=3||!can(o.price)||!hasMat(o.mat))return;
 G.money-=o.price;G.mats[o.mat]--;G.deals[id]=1;G.merc++;
 const m={id:'a'+G.merc,name:o.name,ally:1,look:o.look,weapon:rand(['cane','knife','revolver']),body:'wool',acc:null,art:null,path:o.p,seq:9,dig:o.dig,slots:[],trait:rollTrait(),st:{phy:3,end:3,mnd:3,spi:0,spd:3}};
 const c=capsOf(m);for(const k in STATS)m.st[k]=Math.max(0,c[k]-1-Math.random());autoSlot(m);
 G.party.push(m);save();toast(`${o.name} the ${PATHS[o.p].seq[0]} joins your party.`);page();}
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
 const m=G.party.find(x=>x.id===PM&&!x.merc)||me();PM=m.id;const target=m.path?(m.seq>7?m.seq-1:null):9;
 const opts=target===null?[]:m.path?[m.path]:PK.filter(k=>G.kp&&G.kp[k]);
 const chance=!m.path?100:m.dig>=100?100:Math.round(30+m.dig*.6);
 return `<h2>Potions</h2><p class="small">Each potion needs its novel main ingredients (or a matching Beyonder Characteristic), Purified Water, and one monster drop. You also need the formula. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:10px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="PM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <p>${m.name}: ${seqLabel(m)}${m.path?` · ${Math.floor(m.dig)}% digested`:''}</p>
 ${target===null?'<p class="small">Sequence 6 potions are not in the game yet.</p>':`<p class="small">${m.path?`Success chance: <span style="color:${chance>=100?'#8ff0a0':'#e8a49a'}">${chance}%</span>. Digest fully for a guaranteed advance. Failing wastes the ingredients and half your digestion.`:'Choosing a pathway is permanent. The first potion always works, but your stat caps only rise a little until you digest it.'}</p>`}
 <div class="grid3" style="margin-top:12px">${opts.map(k=>{const p=PATHS[k],f=k+target,r=RECIPE[f],known=G.formulas[f],ch='c_'+f;
  const mainOK=Object.keys(r.main).every(x=>hasMat(x))||hasMat(ch);const ok=mainOK&&hasMat('water')&&hasMat(r.extra);
  const line=(x,txt)=>`<div class="small" style="color:${hasMat(x)?'#8ff0a0':'#e8a49a'}">${matIcon(x,14)} ${hasMat(x)?'✓':'✗'} ${txt}</div>${hasMat(x)?'':`<div class="small" style="color:#8d8697;margin:0 0 4px 22px;font-size:12px">${matWhere(x)}</div>`}`;
  return `<div class="box"><b style="color:#c9a24a">${p.seq[seqIdx(target)]}</b><div class="small">${p.n} Pathway · Sequence ${target}</div><p class="small" style="margin:6px 0">${p.d[seqIdx(target)]}</p>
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
  if(M.rogue){path=rand(PK);n=`Rogue ${PATHS[path].seq[M.rogue===8?1:0]}`;look.eye=PATHS[path].eye;look.coat=rand(COATS2);}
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
function newRound(){B.round++;B.order=[...aliveP(),...aliveE()].map(k=>[k,ST(k).spd+Math.random()*4]).sort((a,b)=>b[1]-a[1]).map(a=>a[0]);B.oi=-1;nextTurn();}
async function nextTurn(){
 if(B.over)return;B.actor=null;B.sel=null;
 for(;;){B.oi++;if(B.oi>=B.order.length)return endRound();
  const k=B.order[B.oi],st=ST(k);if(!st||st.hp<=0||st.gone)continue;
  if(st.fx.panic){delete st.fx.panic;num(k,isFoe(k)?'Skips turn':'Panicked','#c8a0ff');if(isFoe(k))fxZzz(U[k]);render();await wait(650);continue;}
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
function queue(tg,vals){U[tg]._dmgQ=vals;}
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
 else if(st.mind<=0){if(isFoe(k)){st.gone=1;st.fled=1;U[k].dying=1;num(k,'Flees!',EL.mind);}else if(st.art&&st.art.passive==='lucid'){st.mind=1;num(k,'Clear-headed','#e0d090');}else{st.fx.panic=1;st.mind=Math.round(st.mmax*.5);num(k,'Panic!',EL.mind);}}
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
  if(a.selfHp){p.hp=Math.max(1,p.hp-a.selfHp);num(k,'-'+a.selfHp,EL.phys,'artifact');}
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
    const S=ST(t);if(!S||S.gone||S.hp<=0)return;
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
 const targets=M.all?aliveP():[taunter||rand(aliveP())];if(!targets[0])return;
 const vals=targets.map(tk=>{const tp=B.P[tk];if(tp.fx.sense){delete tp.fx.sense;actEv(tp.m,'dodge');return {txt:'Dodged!'};}
  const hc=(weather==='fog'?75:90)-(e.fx.blind?30:0)-(e.fx.unlucky?25:0)-tp.spd*.6;if(!roll(hc)){actEv(tp.m,'dodge');return {txt:'Miss'};}const c=calc(e.atk*M.m,M.el,'',tk,k);
  if(M.el==='mind')return {m:c.v,sub:c.sub};const o={h:c.v,el:'phys',sub:c.sub};if(M.mind)o.m=Math.round(e.atk*M.mind);return o;});
 if(mv==='smash'){const d=U[targets[0]];fxAura(src,'#ff3020',700);await wait(500);lungeTo(src,d,44,70);await wait(330);impact(hd(d).x,hd(d).y+60,'#ff4020',1);applyHit(targets[0],vals[0]);await wait(700);return;}
 if(mv==='roar'){anim(src,'curse',60);for(let i=0;i<3;i++)setTimeout(()=>fx2({k:'shock',x:src.x,y:src.y-90,col:'#ff5030',r0:20,r1:420,life:34,w:6}),i*150);shakeT=14;await wait(600);targets.forEach((tk,i)=>applyHit(tk,vals[i]));await wait(500);return;}
 if(M.el==='mind'){if(!src.hound&&!src.model)anim(src,'curse',100);queue(targets[0],[vals[0]]);curse(src,U[targets[0]]);await wait(1350);targets.slice(1).forEach((tk,i)=>applyHit(tk,vals[i+1]));await wait(400);}
 else{queue(targets[0],[vals[0]]);melee(src,U[targets[0]],'knife');await wait(1000);}
}
function victory(){
 const mult=weather==='crimson'?2:1;
 for(const e of Object.values(B.E)){const M=MOBS[e.id];B.loot.money+=(M.gold+Math.floor(Math.random()*12)/12)*mult;
  for(const [m,c] of M.drop||[])if(Math.random()<c)B.loot.mats[m]=(B.loot.mats[m]||0)+mult;
  for(const [a,c] of M.art||[])if(Math.random()<c)B.loot.items.push(a);
  const chars=[[e.path&&'c_'+e.path+(M.rogue===8?'8':'9'),.5],[M.char9&&'c_'+rand(PK)+'9',M.char9]];
  for(const [id,c] of chars)if(id&&Math.random()<c)B.loot.mats[id]=(B.loot.mats[id]||0)+1;}
 G.money+=B.loot.money;for(const [m,n] of Object.entries(B.loot.mats))addMat(m,n);G.items.push(...B.loot.items);G.wins++;v9Win();G.wr[G.region]=(G.wr[G.region]||0)+1;G.locw[B.loc.id]=(G.locw[B.loc.id]||0)+1;
 const lines=[];for(const p of Object.values(B.P)){const m=p.m;if(m.merc)continue;const g={};
  if(p.used.atk)g.phy=grow(m,'phy',.25);if(p.took.hp)g.end=grow(m,'end',.2);if(p.took.mind)g.mnd=grow(m,'mnd',.2);if(p.used.skill)g.spi=grow(m,'spi',.15);g.spd=grow(m,'spd',.1);
  const dg=digest(m,(B.loc.boss?10:6)+Math.min(6,(p.used.skill||0)*2));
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
 SK.innerHTML=actorSkills().map((a,i)=>`<button class="sk ${B.ai===i?'foc':''} ${a.art?'artk':''}" ${B.busy||B.P[B.actor].sp<a.sp?'disabled':''} onclick="pickSkill(${i})" onmouseenter="tipSkill(event,${i})" onmouseleave="tipHide()"><span class="k">${i+1}</span>${a.id==='atk'?itemIcon(a.w,16)+' ':''}${a.n}<span class="c ${a.sp?'':'free'}">${a.sp?a.sp+' SP':'free'}</span><span class="tg">${a.tag}</span></button>`).join('');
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
 <div class="small" style="margin-top:6px">Become</div><select id="dbgp">${PK.map(p=>`<option value="${p}">${PATHS[p].n}</option>`).join('')}</select> <select id="dbgs"><option>9</option><option>8</option><option>7</option></select> ${btn('Apply',"dbgSeq(me(),$('dbgp').value,+$('dbgs').value)")}
 <div class="dg" style="margin-top:6px">${btn('Party to Seq 7',"for(const m of G.party)if(!m.merc)dbgSeq(m,m.path||'fool',7)")}${btn('Open all areas',"for(const r in REGIONS)for(const l of REGIONS[r].locs)G.flags[l.id]=1;G.flags.map=1")}
 ${btn('Max trust everyone',"for(const c in CONTACTS){G.met[c]=1;G.tp[c]=15}")}${btn('Finish active quests',"dbgQuests()")}${btn('Finish acting goals',"for(const m of G.party)if(!m.merc){const r=actRec(m);actsOf(m).forEach((a,i)=>{if(!r.done[i]){r.c[i]=a.n;r.done[i]=1;digest(m,20)}})}")}
 ${btn('All mystical items',"G.items.push(...Object.keys(ITEMS).filter(i=>ITEMS[i].myst||i==='axe'||i==='knell'))")}${btn('Learn whole Index',"for(const k in MOBS)G.kills[k]=(G.kills[k]||0)+1;for(const k in MATS)G.km[k]=1;for(const k in ITEMS)G.ki[k]=1;for(const p of PK)G.kp[p]=1")}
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
 const tabs=[['explore','Explore'],...(showMap()?[['map','Map']]:[]),['party','Party'],['equip','Inventory'],['people','Connections'],['quests','Quests'],['index','Index']];
 const qReady=Object.keys(G.q).filter(id=>G.q[id].st==='active'&&qDone(id)).length;
 $('nav').innerHTML=TAB==='create'?`<span class="brand">BEYOND THE FOG</span>`:`<span class="brand">BEYOND THE FOG</span>${tabs.map(([k,n])=>`<span class="tab ${TAB===k||(k==='people'&&TAB==='contact')?'on':''}" onclick="page('${k}')">${n}${k==='quests'&&qReady?` <span style="color:#8ff0a0">●</span>`:''}</span>`).join('')}
 <span class="right"><span>${REGIONS[G.region].n}</span><span class="money">${cash(G.money)}</span><button onclick="page('settings')">Settings</button><button onclick="toggleDebug()" title="Debug panel (\`)">⚙</button><button onclick="save();titleScreen()">Menu</button></span>`;
 const F={explore:pExplore,town:pTown,map:pMap,party:pParty,abil:pAbil,equip:pEquip,people:pPeople,contact:pContact,quests:pQuests,index:pIndex,venue:pVenue,shop:pShop,apoth:pApoth,potion:pPotion,create:pCreate,train:pTrain,bar:pBar,alley:pAlley,case:pCase,settings:pSettings}[TAB]||pExplore;
 AFTER.length=0;$('page').innerHTML=F();AFTER.forEach(f=>f());if(DBG)drawDebug();}
// ---------- explore ----------
let WARN=null;
const dzT=dz=>!knowsPot()?(dz>=10?'Calm':dz>=9?'Uncanny':'Deadly'):dz>=10?'Mundane':`Seq ${dz}`;
function pExplore(){
 const R=REGIONS[G.region],ps=partySeq();
 const Wt=Object.entries(R.weather).map(([w,c])=>`${WEATHER[w].n} ${c}%`).join(' · ');AFTER.push(()=>drawTown('tprev',false));
 const locs=R.locs.map(l=>[l,locState(l)]).filter(([l,s])=>s!=='hidden');
 const card=([l,s])=>{const hard=l.dz!=null&&l.dz<ps-0;const col=l.dz==null?'#9a96a4':l.dz<ps?'#e8707a':l.dz===ps?'#e0c870':'#8ff0a0';
  if(s==='rumor')return `<div class="box lock"><b style="color:#5a5262">${l.n}</b> <span class="small">· ${dzT(l.dz)}</span><p class="small">${l.rumor}</p></div>`;
  return `<div class="box click" onclick="goOut('${l.id}')"><b>${l.n}</b> <span class="small" style="color:${col}">· ${dzT(l.dz)}${hard?' · dangerous':''}</span><p class="small">${l.d}</p>
  ${l.wmob?`<p class="small">${Object.entries(l.wmob).map(([w,m])=>`${WEATHER[w].n}: ${G.seen[m]?MOBS[m].n:'???'}`).join(' · ')}</p>`:''}</div>`;};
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
  ${here===REGIONS[G.region]?`<button onclick="${P.at==='bar'?"page('bar')":P.at==='shop'?"page('shop')":P.at==='train'?"page('train')":"page('apoth')"}">Go there</button>`:''}</div></div>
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
const _digest=digest;digest=(m,amt)=>_digest(m,m.seq===7?amt*.6:amt);
// ---- statuses ----
Object.assign(STATUS,{subst:{g:'❖',c:'#f4efe4',n:'Substitute',d:'The next hit lands on a paper figurine instead.'},frenzy:{g:'✹',c:'#ff4060',n:'Frenzied',d:'Attacks one of its own allies next.'},cue:{g:'❢',c:'#7fd0ff',n:'Cue',d:'Loses a turn when the cue fires.',u:'rounds'}});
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
function actEv(m,ev,n=1){if(!m||m.merc||!m.path||!G)return;const r=actRec(m);actsOf(m).forEach((a,i)=>{if(r.done[i]||a.ev!==ev)return;r.c[i]=(r.c[i]||0)+n;if(r.c[i]>=a.n){r.done[i]=1;const d=digest(m,m.seq===7?25:20);setTimeout(()=>toast(`<b>${m.name} acts the part</b>: ${a.d}. Digestion +${Math.round(d)}%.`),400);}});}
function actBlock(m){const A=actsOf(m);if(!A.length)return '';const r=actRec(m);
 return `<div style="margin-top:8px"><div class="small" style="color:#c9a24a">Acting the ${seqName(m)}</div>${A.map((a,i)=>`<div class="small" style="color:${r.done[i]?'#8ff0a0':'#c8c0b8'}">${r.done[i]?'✓':'·'} ${a.d} ${r.done[i]?'':`(${Math.min(r.c[i]||0,a.n)}/${a.n})`}</div>`).join('')}</div>`;}
const _statBlock=statBlock;statBlock=m=>_statBlock(m)+actBlock(m);
for(const [fn,ev] of [['dayJob','job'],['readPapers','read']]){const o=window[fn];window[fn]=function(){const had=cdLeft(ev==='job'?'job':'read');o();if(!had)G.party.forEach(m=>actEv(m,ev));save();};}
const _resolve=resolveCase;resolveCase=function(i){G.party.forEach(m=>actEv(m,'case'));_resolve(i);};
const _visit=visit;visit=function(k){if(!cdLeft('visit:'+k))G.party.forEach(m=>actEv(m,'visit'));_visit(k);};
const _v9Win=v9Win;v9Win=function(){_v9Win();const reg=G.region,wild=['marsh','woods','jungle'].includes(B.loc.id);
 for(const p of Object.values(B.P)){const m=p.m;if(m.merc)continue;actEv(m,'win');if(reg==='sea')actEv(m,'sea');if(wild)actEv(m,'wild');if(weather==='fog')actEv(m,'fog');if(weather==='rain'||weather==='storm')actEv(m,'wet');if(B.loc.boss)actEv(m,'boss');if(!p.took.hp)actEv(m,'clean');
  const und=Object.values(B.E).filter(e=>e.hp<=0&&MOBS[e.id].undead).length;if(und)actEv(m,'undead',und);}};
// ---- battle: frenzy, cue, substitute, rain, dream, decrypt ----
async function frenzyAct(k){const e=B.E[k];delete e.fx.frenzy;const others=aliveE().filter(x=>x!==k);if(!others.length)return false;const t2=rand(others),src=U[k];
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
const _seqLabelV10=seqLabel;seqLabel=function(m){if(!m.merc&&!m.path&&!knowsPot())return 'Ordinary person';return _seqLabelV10(m);};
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
  ${m.merc?'':`<button onclick="AB='${m.id}';page('abil')">Abilities</button>${knowsPot()?`<button class="${m.seq===7?'':'gold'}" onclick="PM='${m.id}';page('potion')">Potions</button>`:''}<button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button>`}</div>${pw_}</div>`;};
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
  if(!d||!Array.isArray(d.party)||!d.party[0]||!d.region){alert('That file is not a Beyond the Fog save.');return;}
  localStorage.setItem(slotKey(n),JSON.stringify(d));titleScreen();};r.readAsText(f);};i.click();}
titleScreen=function(){setMode('title');for(const k in U)delete U[k];weather='clear';SCENE='street';
 const slot=n=>{const s=load(n);if(!s)return `<div class="svs"><div class="sh">Slot ${n}</div><div class="sd">Empty</div><div class="sb"><button class="gold" onclick="newSlot(${n})">New game</button><button onclick="importSave(${n})">Import</button></div></div>`;
  const m=s.party[0],lab=m.path?`Seq ${m.seq} · ${PATHS[m.path]?PATHS[m.path].seq[seqIdx(m.seq)]:''}`:'Ordinary person',when=s.saved?new Date(s.saved).toLocaleString([], {dateStyle:'medium',timeStyle:'short'}):'';
  return `<div class="svs"><div class="sh">Slot ${n}${n===SLOT?' · last played':''}</div><div class="sn">${m.name}</div><div class="sd">${lab} · ${(REGIONS[s.region]||{}).n||''} · ${s.party.length} in party${when?`<br>${when}`:''}</div>
  <div class="sb"><button class="gold" onclick="playSlot(${n})">Continue</button><button onclick="exportSave(${n})">Export</button><button onclick="importSave(${n})">Import</button><button onclick="delSlot(${n})" style="${DELS===n?'border-color:#e8707a;color:#e8707a':''}">${DELS===n?'Really delete?':'Delete'}</button></div></div>`;};
 $('title').innerHTML=`<h1>BEYOND THE FOG</h1><div class="sub">A LORD OF THE MYSTERIES FAN PROTOTYPE</div><div class="svw">${[1,2,3].map(slot).join('')}</div>`;};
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
 const F=FACS[f.id],p=F.path||me().path;const s=[9,8,7].find(s=>facF(p,s)&&!G.formulas[p+s]);
 if(p&&s){G.formulas[p+s]=1;knowPath(p);return `the ${PATHS[p].seq[seqIdx(s)]} formula`;}
 if(!F.path){const k=PK.find(k=>!G.formulas[k+9]);if(k){G.formulas[k+9]=1;knowPath(k);return `the ${PATHS[k].seq[0]} formula`;}}return null;}
function joinFac(id){const F=FACS[id];if(G.fac){toast(`Leave the ${FACS[G.fac.id].n} first.`);return;}if(!F.req())return;
 G.fac={id,rank:0,mi:0,base:G.kills[F.m[0].mob]||0};const g=facGift(G.fac);G.money+=0;save();
 toast(`<b style="color:${F.col}">You join the ${F.n}.</b> ${F.ranks[0]}.${g?` They give you ${g}.`:''}`);page();}
function leaveFac(){if(!G.fac)return;const F=FACS[G.fac.id];G.flags['left_'+G.fac.id]=1;delete G.fac;save();toast(F.kind==='evil'?'They let you go. For now.':`You hand back your badge. The ${F.n} won't take you again.`);page();}
const facMis=()=>{if(!G.fac)return null;return FACS[G.fac.id].m[G.fac.mi]||null;};
const facProg=()=>{const m=facMis();return m?Math.min(m.c,(G.kills[m.mob]||0)-G.fac.base):0;};
function facTurnIn(){const F=FACS[G.fac.id],m=facMis();if(!m||facProg()<m.c)return;const pay=[12,30,60][G.fac.mi]||20;G.money+=pay;G.fac.mi++;G.fac.rank=Math.min(F.ranks.length-1,G.fac.rank+1);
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
 <div class="grid2" style="margin-top:12px">${nodes.map(([k,r])=>{const rt=route(G.region,k);return `<div class="box"><b>${r.n}</b><p class="small">${r.d}</p>${G.region===k?'<p class="small">You are here.</p>':rt?`<button style="margin-top:6px" onclick="travel('${k}')" ${!can(rt.cost)?'disabled':''}>${rt.n} · ${cash(rt.cost)}</button>`:'<p class="small">No direct route from here.</p>'}</div>`;}).join('')}</div>`;};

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
 h=h.replace(/Joining gets you the [^.;]*?formula; each rank brings the next\./,`Each order you complete earns the next formula: ${PATHS[F.path]?[9,8,7].map(s=>PATHS[F.path].seq[seqIdx(s)]).join(', then '):''}.`).replace('They will give you a formula you are missing, and sell Beyonder Characteristics.','Each order earns a formula you are missing. They sell Beyonder Characteristics.');
 if(mine){const g=Object.entries(FGEAR[FACV]||{}).filter(([i])=>ITEMS[i]).filter((e,i)=>i<=G.fac.rank);
  if(g.length){const i=h.lastIndexOf('</div></div>');h=h.slice(0,i)+`<div style="margin-top:10px"><b>Gear</b><div class="inv">${g.map(([i,p])=>buyTile(i,p)).join('')}</div></div>`+h.slice(i);}
  const m=facMis();if(m){const p=F.path||me().path,s=[9,8,7].find(s=>p&&RECIPE[p+s]&&!G.formulas[p+s]);if(p&&s)h=h.replace('Report back</button>',`Report back</button><span class="small" style="margin-left:8px">Reward: the ${PATHS[p].seq[seqIdx(s)]} formula</span>`);}}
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
