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

