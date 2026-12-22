// ======================= DEBUG PANEL =======================
let DBG=false;
// players never see this: it only opens when the address ends in #debug
const canDebug=()=>typeof location!=='undefined'&&location.hash==='#debug';
function toggleDebug(){if(!canDebug())return;DBG=!DBG;drawDebug();}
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
