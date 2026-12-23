// ======================= TOWN =======================
function townBuildings(){const r=G.region;return [
 {id:'bar',n:r==='sea'||r==='pritz'?'The Salt Barrel':'The Brave Bar',sign:'BAR',col:'#5a3a26',roof:'#2a1a14',awn:['#8a2a22','#d8ccb0'],go:"page('bar')"},
 {id:'shop',n:'General Store',sign:'STORE',col:'#3a4656',roof:'#1e242c',awn:['#2a4a6a','#d8ccb0'],go:"page('shop')"},
 {id:'apoth',n:'Apothecary',sign:'APOTHECARY',col:'#2e4a3a',roof:'#16241c',awn:['#2a6a4a','#d8ccb0'],go:"page('apoth')"},
 {id:'train',n:r==='sea'?'The Docks':'Training Hall',sign:r==='sea'?'DOCKS':'TRAINING',col:'#4a3a46',roof:'#241c24',go:"page('train')"}];}
const bldName=id=>(townBuildings().find(b=>b.id===id)||{}).n||'';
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
 return `<h2>${bldName('bar')}</h2><p class="small">${cash(G.money)} <button onclick="page('town')" style="margin-left:10px">Back to town</button></p>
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
