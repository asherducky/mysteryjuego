// ======================= DEBUG PANEL: tabs and a search box, docked on the right =======================
let DBG=false;
// your own copy opened from disk (or the address ending in #debug) has it; a published copy on the web doesn't
const canDebug=()=>typeof location!=='undefined'&&(location.hash==='#debug'||!/^https?:$/.test(location.protocol)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname));
const DB={tab:'party',q:'',who:null,path:'fool',seq:7,item:'',n:1,region:null,loc:null,mob:'',cnt:1,msg:'',run:[],sure:null};
const dbWho=()=>G.party.find(m=>m.id===DB.who)||me(),dbAll=f=>{for(const m of G.party)if(!m.merc)f(m);},dbMax=m=>{const c=capsOf(m);for(const k in STATS)m.st[k]=c[k];};
const dbFind=(T,s)=>{const q=s.trim().toLowerCase();return q&&(Object.keys(T).find(k=>T[k].n&&T[k].n.toLowerCase()===q)||Object.keys(T).find(k=>T[k].n&&T[k].n.toLowerCase().includes(q)));};
const dbB=f=>()=>{if(!B||B.over||MODE!=='battle')return 'Only works during a fight.';f();};
const dbGo=f=>()=>{if(MODE==='battle')page('explore');return f()||'-';};
// tab: sections of [title, [button, what it does], ...]. A returned text is shown instead of "Done"; '-' means it redraws by itself
const DBT={
 party:['Party',()=>[['This person',['Max stats',()=>dbMax(dbWho())],['Digest 100%',()=>{if(!dbWho().path)return 'No pathway to digest.';dbWho().dig=100;}],['Finish acting',()=>{const m=dbWho(),r=actRec(m);actsOf(m).forEach((a,i)=>{if(!r.done[i]){r.c[i]=a.n;r.done[i]=1;digest(m,20);}});}],
   ['Next potion',()=>{const m=dbWho(),f=m.path+(m.seq-1);if(!m.path||!RECIPE[f])return 'There is no next potion.';(G.pots=G.pots||[]).push({f,t:Date.now()});G.formulas[f]=1;return potName(f)+' is in the Inventory.';}],['Man / woman',()=>{const L=dbWho().look;L.fem=L.fem?0:1;L.hs=L.fem?'long':'short';}]],
  ['Whole party',...[9,8,7,6,5].map(s=>['Sequence '+s,()=>dbAll(m=>dbgSeq(m,m.path||'fool',s))]),['Max stats for all',()=>dbAll(dbMax)],['Digest all',()=>dbAll(m=>{if(m.path)m.dig=100;})]]]],
 items:['Items',()=>[['Money',['+£10',()=>{G.money+=200;}],['+£100',()=>{G.money+=2000;}],['+£1000',()=>{G.money+=20000;}],['Empty pockets',()=>{G.money=0;}]],
  ['Bundles',['Every material ×5',()=>{for(const k in MATS)addMat(k,5);}],['Every item',()=>{G.items.push(...Object.keys(ITEMS).filter(i=>i!=='wool'));}],['Mystical items',()=>{G.items.push(...Object.keys(ITEMS).filter(i=>ITEMS[i].myst||i==='axe'||i==='knell'));}],['Every formula',()=>{for(const f in RECIPE)G.formulas[f]=1;}]]]],
 world:['World',()=>[['Open up',['All areas and the map',()=>{for(const r in REGIONS)for(const l of REGIONS[r].locs)G.flags[l.id]=1;G.flags.map=1;}],['Seas',()=>{G.flags.seaOpen=1;}],['Venues',()=>{for(const v in VENUES)G.unlocked[v]=1;}],['Training passes',()=>{for(const r in HALLS)G.flags['tp_'+r]=1;}],['Raids',()=>{for(const R of Object.values(RAIDS))G.flags[R.lead]=1;}],['Bank, everything',()=>{G.bank=Object.assign({bal:0,w:G.wins},G.bank,{v:2,tier:BANKT.length-1,acct:1,front:1,credit:1});G.flags.bcredit=1;}],['+10 wins everywhere',()=>{G.wins+=10;for(const r in REGIONS){G.wr[r]=(G.wr[r]||0)+10;for(const l of REGIONS[r].locs)G.locw[l.id]=(G.locw[l.id]||0)+5;}}]],
  ['Timers',['Clear cooldowns',()=>{G.cd={};}],['Reset raid week',()=>{for(const k in G.raid||{})G.raid[k].wk=0;}]]]],
 fight:['Fight',()=>[['During a fight',['Win now',dbB(()=>{for(const k in B.E){B.E[k].hp=0;B.E[k].gone=1;if(U[k])U[k].dying=1;}checkEnd();})],['Enemies to 1 HP',dbB(()=>{for(const e of Object.values(B.E))if(e.hp>0)e.hp=1;})],['Heal party',dbB(()=>{for(const p of Object.values(B.P)){p.hp=p.max;p.mind=p.mmax;p.sp=p.msp;}})],['Leave fight',dbB(()=>page('explore'))]]]],
 story:['Story',()=>[['People',['Meet everyone',()=>{for(const c in CONTACTS)G.met[c]=1;}],['Max trust',()=>{for(const c in CONTACTS){G.met[c]=1;G.tp[c]=15;}}],['Groups let you in',()=>{for(const F of Object.values(FACS))F.req=()=>true;return 'Done, until you reload the page.';}]],
  ['Quests',['Finish active quests',()=>dbgQuests()],['Varre betrays you',()=>{G.met.varre=1;G.tp.varre=Math.max(G.tp.varre||0,6);G.flags.betrayed=0;const m=G.party.find(x=>x.path);if(!m)return 'Someone needs a pathway first.';if(m.seq>6)m.seq=6;checkBetrayal();}],['Police suspect you',()=>{G.flags.suspect=1;}]],
  ['Index',['Fill the Index',()=>{for(const k in MOBS){G.seen[k]=1;G.kills[k]=(G.kills[k]||0)+1;}for(const k in MATS)G.km[k]=1;for(const k in ITEMS)G.ki[k]=1;for(const p of PK)G.kp[p]=1;}],['Creatures only',()=>{for(const k in MOBS)G.seen[k]=1;}],['Where materials come from',()=>{G.mwk={};for(const k in MATS)G.mwk[k]=1;}]],
  ['Danger',[DB.sure==='wipe'?'Click again to delete':'Delete this save',()=>{if(DB.sure!=='wipe'){DB.sure='wipe';return 'This deletes the character you are playing.';}localStorage.removeItem(SAVE);location.reload();return '-';}]]]]};
// the parts of a tab that need choosing something first
const dbOpt=(L,v)=>L.map(([k,n])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${n}</option>`).join(''),dbSel=(k,L,lab)=>`<select aria-label="${lab}" onchange="DB.${k}=this.value;drawDebug()">${dbOpt(L,DB[k])}</select>`;
const dbList=(id,T)=>`<datalist id="${id}">${[...new Set(Object.values(T).map(x=>x.n).filter(Boolean))].sort().map(n=>`<option value="${esc(n)}">`).join('')}</datalist>`;
const DBP={
 party:()=>{DB.who=dbWho().id;return `<div class="dbr">${dbSel('who',G.party.map(m=>[m.id,m.name]),'Person')}</div><div class="dbr">${dbSel('path',PK.map(p=>[p,PATHS[p].n]).sort((a,b)=>a[1].localeCompare(b[1])),'Pathway')}${dbSel('seq',[9,8,7,6,5].map(s=>[s,'Seq '+s]),'Sequence')}${dbBtn('Become',()=>{dbgSeq(dbWho(),DB.path,+DB.seq);})}</div>`;},
 items:()=>`<div class="dbr"><input list="dbitems" placeholder="Item or material" aria-label="Item or material" value="${esc(DB.item)}" oninput="DB.item=this.value"><input class="num" type="number" min="1" max="99" aria-label="How many" value="${DB.n}" oninput="DB.n=this.value">${dbBtn('Give',()=>{const n=Math.max(1,Math.min(99,+DB.n||1)),i=dbFind(ITEMS,DB.item),m=dbFind(MATS,DB.item),x=m&&(!i||MATS[m].n.toLowerCase()===DB.item.trim().toLowerCase())?m:i;if(!x)return 'Nothing by that name.';if(x===m)addMat(m,n);else for(let j=0;j<n;j++)G.items.push(i);return `${(MATS[x]||ITEMS[x]).n} ×${n} added.`;})}</div>${dbList('dbitems',{...ITEMS,...MATS})}`,
 world:()=>{if(!REGIONS[DB.region])DB.region=G.region;return `<div class="dbr">${dbSel('region',Object.entries(REGIONS).map(([k,r])=>[k,r.n]),'Region')}${dbBtn('Go there',dbGo(()=>{G.region=DB.region;page('explore');return 'You are in '+REGIONS[G.region].n+'.';}))}</div>`;},
 fight:()=>{if(!REGIONS[DB.region])DB.region=G.region;const L=REGIONS[DB.region].locs;if(!L.some(l=>l.id===DB.loc))DB.loc=L[0].id;
  return `<div class="dbr"><label>Weather</label><select aria-label="Weather" onchange="NEXTWX=this.value||null">${dbOpt([['','Random'],...Object.keys(WEATHER).map(w=>[w,WEATHER[w].n])],NEXTWX||'')}</select></div>
  <div class="dbr">${dbSel('region',Object.entries(REGIONS).map(([k,r])=>[k,r.n]),'Region')}${dbSel('loc',L.map(l=>[l.id,l.n]),'Place')}${dbBtn('Fight',dbGo(()=>{G.region=DB.region;startFight(DB.loc);}))}</div>
  <div class="dbr"><input list="dbmobs" placeholder="Any creature" aria-label="Creature" value="${esc(DB.mob)}" oninput="DB.mob=this.value">${dbSel('cnt',[1,2,3].map(n=>[n,'×'+n]),'How many')}${dbBtn('Fight',()=>{const k=dbFind(MOBS,DB.mob);if(!k)return 'No creature by that name.';if(MODE==='battle')page('explore');const l=REGIONS[G.region].locs[0];startFight({id:'dbg',n:'Test fight',d:'',boss:Array(+DB.cnt).fill(k),scene:l.scene,bg:l.id,dz:MOBS[k].seq});return '-';})}</div>${dbList('dbmobs',MOBS)}`;}};
function dbBtn(t,f){DB.run.push([t,f]);return `<button onclick="dbRun(${DB.run.length-1})">${t}</button>`;}
function dbRun(i){const [t,f]=DB.run[i],s=DB.sure;let r;try{r=f();}catch(e){r='That failed: '+e.message;}if(DB.sure===s)DB.sure=null;DB.msg=r&&r!=='-'?r:t+': done.';if(r==='-'){drawDebug();return;}dbgDone();}
function dbBody(){DB.run=[];const q=DB.q.trim().toLowerCase(),sec=S=>S.map(([h,...b])=>`<h4>${h}</h4><div class="dbb">${b.map(x=>dbBtn(...x)).join('')}</div>`).join('');
 if(q){const S=Object.values(DBT).map(([n,f])=>[n,...f().flatMap(([h,...b])=>b.filter(x=>(h+' '+x[0]).toLowerCase().includes(q)))]).filter(s=>s.length>1);return S.length?sec(S):'<p class="small">No button matches that.</p>';}
 return DBP[DB.tab]?DBP[DB.tab]()+sec(DBT[DB.tab][1]()):sec(DBT[DB.tab][1]());}
function toggleDebug(){if(!canDebug()||!G||MODE==='title')return;DBG=!DBG;drawDebug();}
function drawDebug(){let d=$('dbg');if(!d){d=document.createElement('div');d.id='dbg';document.body.appendChild(d);
  // typing here must not press the fight's number keys
  d.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'||e.key==='`'){e.preventDefault();toggleDebug();}});}
 if(!DBG||!G||MODE==='title'){d.style.display='none';return;}const top=$('dbgl')?$('dbgl').scrollTop:0;d.style.display='flex';
 d.innerHTML=`<div class="dbh"><b>Debug</b><input id="dbgq" type="search" placeholder="Search" aria-label="Search debug buttons" value="${esc(DB.q)}" oninput="DB.q=this.value;$('dbgl').innerHTML=dbBody()"><button onclick="toggleDebug()" aria-label="Close debug panel">✕</button></div>
 <div class="dbt">${Object.entries(DBT).map(([k,[n]])=>`<button class="${DB.tab===k&&!DB.q?'on':''}" onclick="DB.tab='${k}';DB.q='';DB.msg='';DB.sure=null;drawDebug();$('dbgl').scrollTop=0">${n}</button>`).join('')}</div><div id="dbgl">${dbBody()}</div><div class="dbm" role="status">${DB.msg||'Press ` to open or close'}</div>`;$('dbgl').scrollTop=top;}
function dbgDone(){save();if(MODE==='page')page();else{render();drawDebug();}}
{const s=document.createElement('style');s.textContent=`#dbg{display:none;flex-direction:column;box-sizing:border-box;top:64px;right:10px;width:330px;max-width:calc(100vw - 20px);max-height:calc(100vh - 80px);padding:0;overflow:hidden;z-index:70;font-size:14px;background:#15161af7;border:1px solid #8a6a3c;box-shadow:0 8px 28px #000b}
#dbg .dbh{display:flex;align-items:center;gap:10px;padding:10px 12px}#dbg .dbh b{color:#d0a955;font-size:16px}#dbg input,#dbg select{background:#0f1013;color:#eee3cc;border:1px solid #46342f;padding:6px 8px;font:inherit;font-size:13px;min-width:0;flex:1 1 0;box-sizing:border-box}#dbg input.num{flex:0 0 52px}
#dbg button{font-size:13px;padding:6px 10px;background:#24262c;border:1px solid #46342f;border-radius:2px;box-shadow:none}#dbg button:hover{background:#30323a;border-color:#8a6a3c}
#dbg .dbt{display:flex;border-bottom:1px solid #46342f;padding:0 6px}#dbg .dbt button{flex:1;background:none;border:0;border-bottom:2px solid transparent;padding:8px 2px;color:#a3958c}#dbg .dbt button.on{color:#d0a955;border-bottom-color:#d0a955}
#dbgl{overflow:auto;padding:12px;scrollbar-width:thin}#dbg h4{margin:14px 0 6px;font-size:13px;font-weight:normal;color:#a3958c}#dbg h4:first-child{margin-top:0}#dbg .dbb{display:flex;flex-wrap:wrap;gap:6px}#dbg .dbr{display:flex;gap:6px;align-items:center;margin-bottom:8px}#dbg .dbr button{flex:none;color:#d0a955}
#dbg .dbm{padding:8px 12px;border-top:1px solid #46342f;font-size:12.5px;color:#a3958c}`;document.head.appendChild(s);}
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
