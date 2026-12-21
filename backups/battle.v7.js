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
 if(L)o.push(`${IC('pound',sz)}${L}`);if(s)o.push(`${IC('soli',sz)}${s}`);if(d||!o.length)o.push(`${IC('pence',sz)}${d}`);return `<span class="cash">${o.join(' ')}</span>`;}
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
 deceive:{n:'Deceive',sp:6,tg:'foe',tag:'Daze',d:'A convincing lie: 75% it loses its next turn',st:{k:'panic',v:1,ch:.75,lab:'Deceived'},vfx:'mock'},
 silver:{n:'Silver Tongue',sp:5,tg:'foe',tag:'Medium Mind',d:'Words that cut deeper than knives',hit:{el:'mind',base:12,acc:95,sc:'spi'},vfx:'mind'},
 // artifact moves
 glare:{n:'Mirror Glare',sp:0,tg:'foes',tag:'Blind · All',d:'Costs 6 Mind. Foes −30% hit for 2 rounds',st:{k:'blind',v:2},selfMind:6,vfx:'flash',art:1},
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
 if(m.trait&&c[m.trait])c[m.trait]*=1.1;
 for(const k in c)c[k]=Math.floor(c[k]*10)/10;return c;
}
function peakOf(m){const t=m.path?PATHS[m.path].caps[m.seq===9?0:1]:HUMAN;const c={...t};if(m.trait)c[m.trait]=Math.floor(c[m.trait]*1.1*10)/10;return c;}
function statsOf(m){return m.merc?{...MERCS[m.cls].st}:m.st;}
function derived(m){
 const s=statsOf(m),d={hp:20+s.end*5,mind:14+s.mnd*5,sp:Math.round(s.spi*2)+(m.path?6:0),spd:s.spd*2,accB:s.spd*1.5,phyB:s.phy*.6,spiM:.6+s.spi*.06,defP:s.end*.018,defM:s.mnd*.018,dmgB:0};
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
const addMat=(k,n=1)=>{G.mats[k]=(G.mats[k]||0)+n;};
function grow(m,k,amt){if(m.merc)return 0;const c=capsOf(m)[k];const b=m.st[k];m.st[k]=Math.max(b,Math.min(c,b+amt));return m.st[k]-b;}
function digest(m,amt){if(m.merc||!m.path)return 0;const b=m.dig;m.dig=Math.min(100,m.dig+amt);return m.dig-b;}

// ======================= VIEW SWITCHING =======================
let MODE='title';
function setMode(m){MODE=m;$('app').style.display=m==='page'?'block':'none';$('battle').style.display=m==='page'?'none':'flex';$('title').style.display=m==='title'?'block':'none';
 $('bov').style.display=m==='battle'?'':'none';$('bbar').style.display=m==='battle'?'':'none';$('bresult').style.display='none';tip.style.display='none';fitStage();}
function fitStage(){const bar=MODE==='battle'?100:0;const w=Math.min(W,innerWidth-24,(innerHeight-bar-24)*W/H);const s=$('stage');s.style.width=w+'px';s.style.height=(w*H/W)+'px';$('bbar').style.width=w+'px';}
addEventListener('resize',fitStage);
let TAB='explore';const AFTER=[];
function page(tab){if(tab)TAB=tab;if(B&&!B.over)B.over='left';setMode('page');for(const k in U)delete U[k];
 const tabs=[['explore','Explore'],['map','Map'],['party','Party'],['equip','Inventory'],['people','Connections'],['index','Index']];
 $('nav').innerHTML=TAB==='create'?`<span class="brand">BEYOND THE FOG</span>`:`<span class="brand">BEYOND THE FOG</span>${tabs.map(([k,n])=>`<span class="tab ${TAB===k?'on':''}" onclick="page('${k}')">${n}</span>`).join('')}
 <span class="right"><span>${REGIONS[G.region].n}</span><span class="money">${cash(G.money)}</span><button onclick="toggleDebug()" title="Debug panel (\`)">⚙</button><button onclick="save();titleScreen()">Menu</button></span>`;
 const F={explore:pExplore,town:pTown,map:pMap,party:pParty,abil:pAbil,equip:pEquip,people:pPeople,index:pIndex,venue:pVenue,shop:pShop,apoth:pApoth,potion:pPotion,create:pCreate,train:pTrain,bar:pBar,alley:pAlley}[TAB];
 AFTER.length=0;$('page').innerHTML=F();AFTER.forEach(f=>f());if(DBG)drawDebug();
}
function toast(msg){const d=document.createElement('div');d.innerHTML=msg;d.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#17131c;border:1px solid #c9a24a;padding:10px 18px;z-index:30;color:#e8e2d4;max-width:640px';document.body.appendChild(d);setTimeout(()=>d.remove(),3400);}
const cdLeft=k=>Math.max(0,(G.cd[k]||0)-Date.now());
const cdSpan=k=>`<span data-until="${G.cd[k]||0}">${Math.ceil(cdLeft(k)/1000)}s</span>`;
setInterval(()=>{if(MODE!=='page')return;let refresh=false;document.querySelectorAll('[data-until]').forEach(e=>{const s=Math.ceil((+e.dataset.until-Date.now())/1000);if(s>0)e.textContent=s>=60?`${Math.floor(s/60)}m ${s%60}s`:s+'s';else if(!e.dataset.done){e.dataset.done=1;refresh=true;}});if(refresh&&document.activeElement.tagName!=='INPUT')page();},1000);
// hover tooltips for anything with data-tip (pages and battle HUD)
document.addEventListener('mouseover',ev=>{if(MODE==='title')return;const el=ev.target.closest&&ev.target.closest('[data-tip]');if(!el){if(ev.target!==cv)tip.style.display='none';return;}
 tip.innerHTML=el.dataset.tip;tip.style.display='block';const r=el.getBoundingClientRect();tip.style.left=Math.min(innerWidth-260,r.right+8)+'px';tip.style.top=Math.min(innerHeight-180,r.top)+'px';});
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
 ${CC.fresh?`<h3>Birth trait</h3><div class="item"><span>${IC(CC.trait,20)} <span style="color:#e8e2d4">Gifted ${STATS[CC.trait]}</span><br><span class="small">+10% to your ${STATS[CC.trait]} cap at every Sequence${CC.trait==='spi'?' (from Sequence 9 on, since humans have none)':''}.</span></span><button onclick="CC.trait=rollTrait();page()">Reroll</button></div>`:''}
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
function drawPreview(id,u,sc=1){const c=$(id);if(!c)return;onCanvas(c,x=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#2a2d35';x.fillRect(0,0,c.width,c.height);
 x.setTransform(sc,0,0,sc,0,0);x.fillStyle='#1e2026';x.fillRect(0,u.y,c.width,60);person(u,false);});}
function finishCreator(){const m=me();m.name=(CC.name||'').trim()||'Nameless';m.look=CC.look;m.weapon=CC.weapon;m.trait=CC.trait;CC=null;save();page('explore');}
function saveLook(){const m=me();m.name=(CC.name||'').trim()||m.name;m.look=CC.look;save();page('party');}

// ======================= EXPLORE =======================
function pExplore(){
 const R=REGIONS[G.region];
 const Wt=Object.entries(R.weather).map(([w,c])=>`${WEATHER[w].n} ${c}%`).join(' · ');
 AFTER.push(()=>drawTown('tprev',true));
 return `<h2>${R.n}</h2><p class="small">${R.d}</p>
 <div class="box click" style="margin-top:12px;padding:0;overflow:hidden" onclick="page('town')"><canvas id="tprev" width="1128" height="150" style="width:100%;display:block;image-rendering:pixelated"></canvas>
  <div style="padding:10px 14px"><b>Go into town</b> <span class="small">· shops, the apothecary, training, the bar${Object.values(VENUES).some(v=>v.region===G.region)?' and places only some people know about':''}</span></div></div>
 <h3>Go out</h3><div class="grid3">${R.locs.map(l=>`<div class="box click" onclick="startFight('${l.id}')"><b>${l.n}</b><p class="small">${l.d}</p>
  ${l.wmob?`<p class="small">${Object.entries(l.wmob).map(([w,m])=>`${WEATHER[w].n}: ${G.seen[m]?MOBS[m].n:'???'}`).join(' · ')}</p>`:''}</div>`).join('')}</div>
 <p class="small" style="margin-top:6px">Weather when you go out: usually calm · ${Wt}</p>`;
}
// ======================= TOWN =======================
function townBuildings(){const r=G.region;return [
 {id:'bar',n:r==='sea'?'The Salt Barrel':'The Brave Bar',sign:'BAR',col:'#5a3a26',roof:'#2a1a14',awn:['#8a2a22','#d8ccb0'],go:"page('bar')"},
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
 return `<div style="margin-top:8px;display:grid;gap:5px">${Object.keys(STATS).filter(k=>c[k]>0).map(k=>`<div class="statrow" data-tip="${esc(`<b>${STATS[k]}</b><div class=small>${STATD[k]}<br>Now ${s[k].toFixed(1)} · current cap ${c[k]}${m.path?` · Seq ${m.seq} peak ${top[k]}`:''}${m.trait===k?'<br>Birth trait: +10% cap':''}</div>`)}"><span>${IC(k,14)} ${STATS[k]}${m.trait===k?' <span style="color:#c9a24a">★</span>':''}</span><div class="bar st"><i style="width:${Math.min(100,s[k]/c[k]*100)}%"></i></div><span>${Math.floor(s[k])} / ${Math.floor(c[k])}</span></div>`).join('')}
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
  ${m.merc?'':`<button onclick="AB='${m.id}';page('abil')">Abilities</button><button class="${m.seq===8?'':'gold'}" onclick="PM='${m.id}';page('potion')">Potions</button><button onclick="EQM='${m.id}';INV='gear';page('equip')">Gear</button>`}</div></div>`;}).join('')}</div>`;
}
let AB='me';
function skillTile(id,on,click){const s=SKILLS[id];return `<div class="tile ${on?'r2':''} ${s.art?'r3':''}" style="width:150px;height:auto;padding:8px;align-items:flex-start" ${click?`onclick="${click}"`:''} data-tip="${esc(`<b>${s.n}</b><div class=small style='color:#c9a24a'>${s.tag}</div><div class=small>${s.d}</div>`)}"><span style="color:#e8e2d4;font-size:13px">${s.n}</span><span class="small">${s.tag}</span><span class="small" style="color:#7ab4e8">${s.sp?s.sp+' SP':'free'}</span></div>`;}
function pAbil(){const m=G.party.find(x=>x.id===AB)||me();AB=m.id;const known=knownSkills(m),sl=slotsOf(m);
 const art=m.art&&ITEMS[m.art].move;
 return `<h2>Abilities · ${m.name}</h2><p class="small">Your weapon attack and Guard are always available. Fill up to 4 ability slots from what your Sequences know. A sealed artifact with a move adds its own slot. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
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
  ${gather?`<div class="box"><b>Requests</b><p class="small">Beyonders looking for a partner. Make the deal and they join your party for good.</p>${allies}${G.party.length>=3?'<p class="small" style="color:#e8a49a">Your party is full.</p>':''}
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
  return `<div class="item"><span>${itemIcon(c.weapon,18)} Hire a ${c.n} <span class="small">· ${ITEMS[c.weapon].n} · ${c.skills.map(s=>SKILLS[s].n).join(', ')}</span>${here?'':'<br><span class="small">Only while you are in this region.</span>'}</span><button ${!here||!can(c.cost)||G.party.length>=3?'disabled':''} onclick="hire('${o.cls}')">${cash(c.cost,12)}</button></div>`;}
 const v=VENUES[o.id];if(G.unlocked[o.id])return `<div class="item"><span>${v.n}</span><span class="small">open · ${REGIONS[v.region].n} town</span></div>`;
 return `<div class="item"><span>${v.n}${ok?'':`<br><span class="small">${o.reqd}</span>`}</span><button ${ok?'':'disabled'} onclick="unlockVenue('${o.id}')">${ok?'Get access':'Locked'}</button></div>`;
}
function unlockVenue(id){G.unlocked[id]=1;save();toast(`${VENUES[id].n} is now open in ${REGIONS[VENUES[id].region].n}'s town.`);page();}
// ======================= POTIONS =======================
let PM='me';
function pPotion(){
 const m=G.party.find(x=>x.id===PM&&!x.merc)||me();PM=m.id;const target=m.path?(m.seq===9?8:null):9;
 const opts=target===null?[]:m.path?[m.path]:PK;
 const chance=!m.path?100:m.dig>=100?100:Math.round(30+m.dig*.6);
 return `<h2>Potions</h2><p class="small">Each potion needs its novel main ingredients (or a matching Beyonder Characteristic), Purified Water, and one monster drop. You also need the formula. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:10px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="PM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <p>${m.name}: ${seqLabel(m)}${m.path?` · ${Math.floor(m.dig)}% digested`:''}</p>
 ${target===null?'<p class="small">Sequence 7 potions are not in the game yet.</p>':`<p class="small">${m.path?`Success chance: <span style="color:${chance>=100?'#8ff0a0':'#e8a49a'}">${chance}%</span>. Digest fully for a guaranteed advance. Failing wastes the ingredients and half your digestion.`:'Choosing a pathway is permanent. The first potion always works, but your stat caps only rise a little until you digest it.'}</p>`}
 <div class="grid3" style="margin-top:12px">${opts.map(k=>{const p=PATHS[k],f=k+target,r=RECIPE[f],known=G.formulas[f],ch='c_'+f;
  const mainOK=Object.keys(r.main).every(x=>hasMat(x))||hasMat(ch);const ok=mainOK&&hasMat('water')&&hasMat(r.extra);
  const line=(x,txt)=>`<div class="small" style="color:${hasMat(x)?'#8ff0a0':'#e8a49a'}">${matIcon(x,14)} ${hasMat(x)?'✓':'✗'} ${txt}</div>`;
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
 const R=REGIONS[G.region],loc=R.locs.find(l=>l.id===locId);weather=rollWeather(R,loc);SCENE=loc.scene||'street';
 let list=loc.boss?[...loc.boss]:Array.from({length:loc.cnt[0]+(Math.random()*(loc.cnt[1]-loc.cnt[0]+1)|0)},()=>rand(loc.pool));
 const wm=loc.wmob&&loc.wmob[weather];if(wm)list[list.length-1]=wm;
 for(const k in U)delete U[k];FX2.length=0;
 B={loc,round:0,order:[],oi:-1,actor:null,sel:null,ai:0,busy:false,over:null,target:null,P:{},E:{},nums:[],loot:{money:0,mats:{},items:[]},hover:null};
 G.party.forEach((m,i)=>{const d=derived(m);U[m.id]=partyUnit(m,i);B.P[m.id]={...d,m,hp:d.hp,max:d.hp,mind:d.mind,mmax:d.mind,sp:d.sp,msp:d.sp,fx:{},used:{},took:{},seq:seqOf(m),art:m.art&&ITEMS[m.art]};});
 const slots=[[690,506],[820,516],[950,502]];
 list.forEach((id,i)=>{const M=MOBS[id],key='e'+i;G.seen[id]=1;let n=M.n,path=null,look={...M.look};
  if(M.rogue){path=rand(PK);n=`Rogue ${PATHS[path].seq[0]}`;look.eye=PATHS[path].eye;look.coat=rand(COATS2);}
  U[key]=Object.assign({x:slots[i][0],y:slots[i][1],flip:1,key},look);sizeUnit(U[key]);
  B.E[key]={id,n,path,seq:M.seq,hp:M.hp,max:M.hp,mind:M.mind,mmax:M.mind,atk:M.atk,spd:M.spd,boss:M.boss,dodge:M.dodge||0,moves:[...M.moves],fx:{},q:[rand(M.moves),rand(M.moves)]};});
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
function endRound(){
 for(const p of Object.values(B.P))if(p.hp>0)p.sp=Math.min(p.msp,p.sp+3);
 for(const e of [...Object.values(B.E),...Object.values(B.P)])for(const s of ['revealed','exposed','blind','taunt','rage'])if(e.fx[s]&&--e.fx[s]<=0)delete e.fx[s];
 newRound();
}
function checkEnd(){if(!B||B.over)return true;if(!aliveE().length){B.over='win';victory();return true;}if(!aliveP().length){B.over='lose';defeat();return true;}return false;}
function num(k,txt,col,sub,big){const u=U[k];if(!u)return;const h=head(u);B.nums.push({x:h.x+(Math.random()-.5)*30,y:h.y-10,txt,col,sub,life:70,big});}
function hitChance(base,kind,tg,src){let c=base+(src&&B.P[src]?B.P[src].accB:0);
 if(weather==='fog')c-=kind==='gun'?25:15;if(weather==='rain'&&kind==='gun')c-=20;if(weather==='storm'&&kind==='gun')c-=25;
 if(isFoe(tg)&&B.E[tg].fx.revealed)c+=15;if(isFoe(tg)&&B.E[tg].dodge)c-=B.E[tg].dodge;return Math.max(5,Math.min(100,c));}
const roll=c=>Math.random()*100<c;
function calc(base,el,kind,tg,src,scale){let v=base;const sub=[];const S=src&&B.P[src];
 if(S){if(el==='phys')v+=S.phyB*(scale==='phy'?1.5:1)+S.dmgB;else v*=S.spiM;if(S.fx.rage){v*=1.3;sub.push('+30% rage');}}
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
 if(v.txt){num(k,v.txt,'#9a96a4');render();return;}
 if(st.fx.ward&&v.h){const a=Math.min(st.fx.ward,v.h);st.fx.ward-=a;v.h-=a;if(!st.fx.ward)delete st.fx.ward;if(a)num(k,'Ward −'+a,'#c4ecff');}
 if(v.h){st.hp=Math.max(0,st.hp-v.h);U[k].hurt=16;num(k,String(v.h),EL[v.el||'phys'],v.sub,1);if(st.fx.guard)delete st.fx.guard;if(st.took)st.took.hp=1;}
 if(v.m){st.mind=Math.max(0,st.mind-v.m);if(!v.h)U[k].hurt=10;num(k,String(v.m),EL.mind,v.h?'':v.sub,!v.h);if(st.took)st.took.mind=1;}
 if(st.hp<=0&&!isFoe(k)&&st.art&&st.art.passive==='lastbreath'&&!st.usedLB){st.usedLB=1;st.hp=1;num(k,'The doll melts','#f0e0a0');}
 if(st.hp<=0){if(isFoe(k)){st.gone=1;U[k].dying=1;}else U[k].down=1;}
 else if(st.mind<=0){if(isFoe(k)){st.gone=1;st.fled=1;U[k].dying=1;num(k,'Flees!',EL.mind);}else{st.fx.panic=1;st.mind=Math.round(st.mmax*.5);num(k,'Panic!',EL.mind);}}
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
function playVfx(kind,src,dst,a,tgs){
 const h=hd(dst),hs=hd(src);
 switch(kind){
  case 'melee':melee(src,dst,'knife');return {ms:1000,q:1};
  case 'mind':anim(src,'mind',110);mindThread(src,dst);return {ms:1900,q:1};
  case 'divine':anim(src,'cast',140);divine(dst);return {ms:2300};
  case 'eye':anim(src,'cast',50);P({kind:'eye',x:h.x,y:h.y-30,life:60,col:'#c9a24a'});return {ms:900};
  case 'ring':P({kind:'ring',x:src.x,y:src.y,life:30,col:'#8ab8e8'});fx2({k:'shock',x:src.x,y:src.y-70,col:'#8ab8e8',r0:20,r1:70,life:22,w:3});return {ms:600};
  case 'motes':anim(src,'mind',60);for(const t of tgs){const q=hd(U[t]);for(let i=0;i<18;i++)P({kind:'mote',x:q.x+(Math.random()-.5)*60,y:q.y+60+Math.random()*60,vy:-1-Math.random(),life:60,col:'#8ff0a0'});}return {ms:1000};
  case 'haymaker':{lungeTo(src,dst,46,70);anim(src,'lunge',46,{dist:(dst.x-src.x)-(src.flip?-1:1)*(dst.hound?130:70)});
   fxAura(src,'#ffffff',400);at(330,()=>impact(h.x-20,h.y+50,'#ffe8a0'));return {ms:1050,impact:[330]};}
  case 'raging':{fxAura(src,'#ff3020',900);shakeT=6;at(300,()=>{shakeT=8;});
   for(let i=0;i<20;i++)at(i*35,()=>fx2({k:'ember',x:src.x+(Math.random()-.5)*60,y:src.y-Math.random()*40,vy:-2-Math.random()*2,life:30,col:Math.random()<.5?'#ff5020':'#ffb040'}));
   at(700,()=>lungeTo(src,dst,44,60));at(1020,()=>{impact(h.x-10,h.y+60,'#ff4020',1);fx2({k:'crack',x:dst.x,y:dst.y,life:70});});return {ms:1700,impact:[1020]};}
  case 'cards':{anim(src,'throw',70,{rel:14});const times=[300,440,580];times.forEach((ms,i)=>at(ms-260,()=>fx2({k:'card',x0:hs.x+20,y0:hs.y+40,x1:h.x+(i-1)*10,y1:h.y+40+(i-1)*24,life:16,rot:0,i})));
   times.forEach(ms=>at(ms,()=>{fx2({k:'slash',x:h.x,y:h.y+40,life:12,col:'#ffffff',a:Math.random()*3});shakeT=4;}));return {ms:1000,impact:times};}
  case 'flip':{anim(src,'throw',40,{rel:10});fx2({k:'flip',u:src,life:36});return {ms:800};}
  case 'trap':{anim(src,'lunge',40,{dist:0});fx2({k:'trap',x:dst.x,y:dst.y,life:60});for(let i=0;i<10;i++)P({kind:'mote',x:dst.x+(Math.random()-.5)*60,y:dst.y-4,vy:-.3,life:50,col:'#a08060'});return {ms:800};}
  case 'cross':{anim(src,'mind',50);fx2({k:'cross',x:h.x,y:h.y+40,life:50,col:'#ff7050'});return {ms:850};}
  case 'provoke':{anim(src,'curse',60);shakeT=10;for(let i=0;i<3;i++)at(i*140,()=>fx2({k:'shock',x:src.x,y:src.y-80,col:'#ff9a3c',r0:20,r1:260,life:30,w:5}));
   for(const e of aliveE())at(300,()=>{const q=hd(U[e]);fx2({k:'text',x:q.x,y:q.y-20,t:'!',col:'#ff7040',life:50,vy:-.4,size:34});});return {ms:1000};}
  case 'mock':{anim(src,'mind',80);mindThread(src,dst);at(200,()=>fx2({k:'text',x:h.x,y:h.y-10,t:'?!',col:'#c8a0ff',life:60,vy:-.6,size:28}));return {ms:1900,q:1};}
  case 'eyes':{anim(src,'cast',90);for(const e of tgs)at(200,()=>{const q=hd(U[e]);P({kind:'eye',x:q.x,y:q.y-30,life:70,col:'#c8a0ff'});fx2({k:'shock',x:q.x,y:q.y+20,col:'#c8a0ff',r0:10,r1:60,life:24,w:2});});return {ms:1200,impact:[500]};}
  case 'wave':{anim(src,'mind',50);for(let i=0;i<3;i++)at(i*90,()=>fx2({k:'shock',x:src.x,y:src.y-6,col:'#60c0e0',r0:20,r1:110,life:24,w:3,flat:1}));return {ms:700};}
  case 'fury':{anim(src,'curse',70);fxAura(src,'#ff3020',1100);shakeT=12;at(300,()=>{fx2({k:'shock',x:src.x,y:src.y-80,col:'#ff4020',r0:30,r1:180,life:30,w:8});flash=.3;flashCol='255,60,40';});
   for(let i=0;i<24;i++)at(i*30,()=>fx2({k:'ember',x:src.x+(Math.random()-.5)*70,y:src.y-Math.random()*60,vy:-2-Math.random()*3,life:34,col:Math.random()<.5?'#ff3020':'#ffb040'}));return {ms:1100};}
  case 'dark':{fx2({k:'fade',u:src,life:40});at(380,()=>{fx2({k:'slash',x:h.x,y:h.y+40,life:16,col:'#8a6aff',a:-.6,big:1});fx2({k:'slash',x:h.x,y:h.y+50,life:16,col:'#1a1030',a:.6,big:1});shakeT=8;flash=.2;flashCol='60,30,120';});return {ms:900,impact:[380]};}
  case 'song':{anim(src,'cast',100);const tg=tgs.length?tgs:[src.key];tg.forEach((t,j)=>{const q=hd(U[t]);for(let i=0;i<5;i++)at(i*120+j*60,()=>fx2({k:'note',x0:hs.x+20,y0:hs.y,x1:q.x,y1:q.y+20,life:50,t:i%2?'♪':'♫'}));});return {ms:1400,impact:[900]};}
  case 'door':{anim(src,'cast',60);fx2({k:'door',x:dst.x,y:dst.y,life:70});return {ms:1100};}
  case 'spark':{anim(src,'cast',60);at(350,()=>{for(let i=0;i<3;i++)at(i*70,()=>fx2({k:'bolt',x0:hs.x+30,y0:hs.y+40,x1:h.x,y1:h.y+40,life:8}));flash=.5;flashCol='200,220,255';shakeT=8;
    for(let i=0;i<20;i++)fx2({k:'ember',x:h.x,y:h.y+40,vx:(Math.random()-.5)*8,vy:(Math.random()-.5)*8,life:22,col:'#e8f0ff'});});return {ms:1000,impact:[400]};}
  case 'flash':{anim(src,'cast',50);at(300,()=>{fx2({k:'burst',x:hs.x,y:hs.y+20,life:26});flash=1;flashCol='255,255,240';for(const e of tgs)at(200,()=>{const q=hd(U[e]);fx2({k:'stars',x:q.x,y:q.y-10,life:60});});});return {ms:1000,impact:[500]};}
  case 'pilfer':{lungeTo(src,dst,36,60);at(260,()=>{fx2({k:'slash',x:h.x,y:h.y+60,life:10,col:'#ffffff',a:.3});for(let i=0;i<6;i++)fx2({k:'coin',x0:h.x,y0:h.y+40,x1:hs.x,y1:hs.y+40,life:30+i*3});});return {ms:850,impact:[260]};}
  case 'toll':{anim(src,'cast',80);for(let i=0;i<3;i++)at(i*220,()=>{fx2({k:'shock',x:hs.x,y:hs.y,col:'#80d0d0',r0:20,r1:420,life:40,w:4});shakeT=6;});return {ms:1200,impact:[500]};}
  case 'chain':{anim(src,'throw',60,{rel:12});fx2({k:'chain',x0:hs.x+20,y0:hs.y+60,x1:h.x,y1:h.y+50,life:50});at(420,()=>impact(h.x,h.y+50,'#c08050'));return {ms:950,impact:[420]};}
  case 'noose':{anim(src,'cast',60);fx2({k:'noose',x:h.x,y:h.y+30,life:70});at(820,()=>{shakeT=6;fx2({k:'text',x:h.x,y:h.y-10,t:'!',col:'#e8a49a',life:40,vy:-.4,size:26});});return {ms:1300,impact:[820]};}
  case 'fire':{anim(src,'throw',60,{rel:12});fx2({k:'fire',x0:hs.x+24,y0:hs.y+50,x1:h.x,y1:h.y+50,life:34});at(570,()=>impactFire(h.x,h.y+50));return {ms:1000,impact:[570]};}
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
 }}catch(e){artErr(e);p.f=p.life+999;}finally{X.restore();}}
 for(let i=FX2.length-1;i>=0;i--)if(FX2[i].f>=FX2[i].life+(FX2[i].delay||0)){if(FX2[i].k==='fade'&&FX2[i].u)FX2[i].u.fadeA=1;FX2.splice(i,1);}}

async function perform(a,tg){
 const k=B.actor,p=B.P[k];B.busy=true;p.sp-=a.sp;render();const src=U[k],dst=U[tg];
 if(a.id==='atk'){const Wp=ITEMS[a.w];p.used.atk=1;
  const vals=Array.from({length:Wp.shots||1},()=>{if(!roll(hitChance(Wp.acc,Wp.kind,tg,k)))return {txt:'Miss'};const c=calc(Wp.dmg,'phys',Wp.kind,tg,k);const o={h:c.v,el:'phys',sub:c.sub};if(Wp.mindHit)o.m=Wp.mindHit;return o;});
  queue(tg,vals);if(Wp.fx==='gun'){revolver(src,dst);await wait(1150);}else{melee(src,dst,Wp.fx);await wait(1000);}}
 else{
  if(a.id!=='guard'&&a.id!=='patch'&&!a.art)p.used.skill=(p.used.skill||0)+1;
  if(a.selfHp){p.hp=Math.max(1,p.hp-a.selfHp);num(k,'-'+a.selfHp,EL.phys,'artifact');}
  if(a.selfMind){p.mind=Math.max(1,p.mind-a.selfMind);num(k,'-'+a.selfMind,EL.mind,'artifact');}
  if(a.partyMind)for(const q of aliveP()){const Q=B.P[q];Q.mind=Math.max(1,Q.mind-a.partyMind);}
  const tgs=a.tg==='foes'?aliveE():a.tg==='party'?aliveP():[tg];
  if(a.special==='trap'){const E=B.E[tg],d=E.seq-p.seq,ch=d>0?1:d===0?.5:.25;E.fx.trap=calc(10,'phys','trap',tg,k,'phy').v;E.trapCh=ch;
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
    if(a.heal){if(a.heal.hp){S.hp=Math.min(S.max,S.hp+a.heal.hp);num(t,'+'+a.heal.hp,EL.heal,'HP');}if(a.heal.mind){S.mind=Math.min(S.mmax,S.mind+a.heal.mind);num(t,'+'+a.heal.mind,EL.mind,'Mind');}}});
   if(a.money&&hits&&hits[0].some(x=>x.h)){const g=Math.round((1+Math.random()*3)*12)/12;B.loot.money+=g;num(k,'+'+cashT(g),'#e0c870');}
  }
 }
 render();B.busy=false;if(checkEnd())return;nextTurn();
}
async function enemyAct(k){
 const e=B.E[k],mv=e.q.shift();e.q.push(rand(e.moves));const M=MOVES[mv];const src=U[k];
 if(e.fx.trap){const d=e.fx.trap,ch=e.trapCh||1;delete e.fx.trap;
  if(Math.random()<ch){shakeT=8;fx2({k:'trap',x:src.x,y:src.y,life:30});for(let i=0;i<16;i++)P({kind:'mote',x:src.x,y:src.y-20,vx:(Math.random()-.5)*5,vy:-2-Math.random()*3,g:.15,life:35,col:'#c8a070'});
   applyHit(k,{h:d,el:'phys',sub:'trap'});num(k,'Trapped!','#d8b070');await wait(900);return;}
  num(k,'Sees through the trap','#9a96a4');await wait(600);}
 if(M.self){e.fx.ward=(e.fx.ward||0)+8;P({kind:'ring',x:src.x,y:src.y,life:30,col:'#c4ecff'});num(k,'Ward','#c4ecff');await wait(700);return;}
 const taunter=aliveP().find(x=>B.P[x].fx.taunt);
 const targets=M.all?aliveP():[taunter||rand(aliveP())];if(!targets[0])return;
 const vals=targets.map(tk=>{const tp=B.P[tk];if(tp.fx.sense){delete tp.fx.sense;return {txt:'Dodged!'};}
  const hc=(weather==='fog'?75:90)-(e.fx.blind?30:0)-tp.spd*.6;if(!roll(hc))return {txt:'Miss'};const c=calc(e.atk*M.m,M.el,'',tk,k);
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
  const chars=[[e.path&&'c_'+e.path+'9',.5],[M.char9&&'c_'+rand(PK)+'9',M.char9]];
  for(const [id,c] of chars)if(id&&Math.random()<c)B.loot.mats[id]=(B.loot.mats[id]||0)+1;}
 G.money+=B.loot.money;for(const [m,n] of Object.entries(B.loot.mats))addMat(m,n);G.items.push(...B.loot.items);G.wins++;G.wr[G.region]=(G.wr[G.region]||0)+1;G.locw[B.loc.id]=(G.locw[B.loc.id]||0)+1;
 const lines=[];for(const p of Object.values(B.P)){const m=p.m;if(m.merc)continue;const g={};
  if(p.used.atk)g.phy=grow(m,'phy',.25);if(p.took.hp)g.end=grow(m,'end',.2);if(p.took.mind)g.mnd=grow(m,'mnd',.2);if(p.used.skill)g.spi=grow(m,'spi',.15);g.spd=grow(m,'spd',.1);
  const dg=digest(m,(B.loc.boss?10:6)+Math.min(6,(p.used.skill||0)*2));
  const parts=Object.entries(g).filter(([s,v])=>v>0).map(([s,v])=>`${IC(s,12)} +${v.toFixed(2)}`);if(dg)parts.push(`digestion +${dg}%`);
  if(parts.length)lines.push(`<span style="color:#c9a24a">${m.name}</span> <span class="small">${parts.join(' · ')}</span>`);}
 save();
 setTimeout(()=>{$('bresult').style.display='flex';$('bresult').innerHTML=`<div class="box"><h2>Victory</h2><p class="money">+${cash(B.loot.money,16)}</p><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0">${Object.entries(B.loot.mats).map(([m,n])=>tileMat(m,n)).join('')}${B.loot.items.map(i=>tileItem(i,null,null)).join('')}</div>${!Object.keys(B.loot.mats).length&&!B.loot.items.length?'<p class="small">No materials this time.</p>':''}${lines.length?`<div style="margin-top:10px;font-size:13px">${lines.join('<br>')}</div>`:''}<button class="gold" style="margin-top:14px" onclick="page('explore')">Continue</button></div>`;},1200);
}
function defeat(){const lost=Math.round(G.money*.25*12)/12;G.money-=lost;save();
 setTimeout(()=>{$('bresult').style.display='flex';$('bresult').innerHTML=`<div class="box"><h2 style="color:#e8a49a">Defeated</h2><p>You wake up somewhere safe, pockets lighter.</p><p class="money">−${cash(lost,16)}</p><button style="margin-top:12px" onclick="page('explore')">Continue</button></div>`;},1200);}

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
 SK.innerHTML=actorSkills().map((a,i)=>`<button class="sk ${B.ai===i?'foc':''} ${a.art?'artk':''}" ${B.busy||B.P[B.actor].sp<a.sp?'disabled':''} onclick="pickSkill(${i})" onmouseenter="tipSkill(event,${i})" onmouseleave="tip.style.display='none'"><span class="k">${i+1}</span>${a.id==='atk'?itemIcon(a.w,16)+' ':''}${a.n}<span class="c ${a.sp?'':'free'}">${a.sp?a.sp+' SP':'free'}</span><span class="tg">${a.tag}</span></button>`).join('');
 $('hint').textContent=B.sel?`${B.sel.a.n} → choose ${B.sel.a.tg==='ally'?'an ally':'a target'}`:`${NM(B.actor)}'s turn`;
}
const tip=$('tip');
function tipSkill(ev,i){const a=actorSkills()[i];tip.innerHTML=`<b>${a.n}</b><div class="small" style="color:#c9a24a">${a.tag}</div><div class="small">${a.d}</div>`;const r=ev.currentTarget.getBoundingClientRect();tip.style.display='block';tip.style.left=r.left+'px';tip.style.top=(r.top-84)+'px';}
addEventListener('keydown',ev=>{if(ev.key==='`'){toggleDebug();return;}if(MODE!=='battle'||!B||B.over||B.busy||!B.actor)return;const K=ev.key,n=actorSkills().length;
 if(B.sel){if(K==='ArrowLeft'||K==='ArrowUp')moveSel(-1);else if(K==='ArrowRight'||K==='ArrowDown')moveSel(1);else if(K==='Enter'||K===' ')confirmSel();else if(K==='Escape'){B.sel=null;render();}else return;}
 else{if(K>='1'&&K<=String(n))pickSkill(+K-1);else if(K==='ArrowLeft'||K==='ArrowUp'){B.ai=(B.ai+n-1)%n;render();}else if(K==='ArrowRight'||K==='ArrowDown'){B.ai=(B.ai+1)%n;render();}else if(K==='Enter'||K===' ')pickSkill(B.ai);else return;}
 ev.preventDefault();});
function unitAt(ev){const r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
 for(const k in U){const u=U[k],st=ST(k);if(!st||st.gone||u.gone>=1)continue;const w=u.ww||(u.hound?90:55);if(Math.abs(x-u.x)<w&&y>u.y-(u.hh||(u.hound?190:250))&&y<u.y+12)return k;}return null;}
cv.addEventListener('click',ev=>{if(MODE!=='battle'||!B||B.over)return;const k=unitAt(ev);if(!k)return;if(B.sel){if(B.sel.list.includes(k))confirmSel(k);return;}if(isFoe(k)){B.target=k;render();}});
cv.addEventListener('mousemove',ev=>{if(MODE!=='battle'||!B)return;const k=unitAt(ev);if(k!==B.hover){B.hover=k;if(B.sel&&k&&B.sel.list.includes(k))B.sel.i=B.sel.list.indexOf(k);render();}
 if(!k){tip.style.display='none';return;}const st=ST(k),foe=isFoe(k);
 const info=foe?[`${SEQN(st.seq)} · Attack ${st.atk} · Speed ${st.spd}${st.dodge?` · Dodge ${st.dodge}%`:''}`,st.fx.revealed?`Next: ${st.q.map(x=>MOVES[x].n).join(' → ')}`:'Next: ?','At 0 Mind it flees']:[seqLabel(st.m),`Turn speed ${st.spd}`,'At 0 Mind: panics, loses a turn'];
 tip.innerHTML=`<b>${NM(k)}</b>${bar('hp',st.hp,st.max)}<div class="row2"><span>${IC('hp',11)} HP</span><span>${st.hp}/${st.max}</span></div>${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>${IC('mind',11)} Mind</span><span>${st.mind}/${st.mmax}</span></div><div class="small" style="margin-top:4px">${info.join('<br>')}</div><div class="icons">${icons(st)}</div>`;
 tip.style.display='block';tip.style.left=Math.min(innerWidth-260,ev.clientX+16)+'px';tip.style.top=(ev.clientY+16)+'px';});
cv.addEventListener('mouseleave',()=>{tip.style.display='none';if(B){B.hover=null;render();}});

// ======================= ART: gear on characters =======================
const basePerson=person;
person=function(u,sil){
 if(u.model){try{drawModel(u,sil);}catch(e){artErr(e);}return;}if(!u.coat)return;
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
 CX.globalAlpha=ga;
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
 <div class="small" style="margin-top:6px">Become</div><select id="dbgp">${PK.map(p=>`<option value="${p}">${PATHS[p].n}</option>`).join('')}</select> <select id="dbgs"><option>9</option><option>8</option></select> ${btn('Apply',"me().path=$('dbgp').value;me().seq=+$('dbgs').value;me().slots=[];autoSlot(me())")}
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
titleScreen();requestAnimationFrame(frame);
