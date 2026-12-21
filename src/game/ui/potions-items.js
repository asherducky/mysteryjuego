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
 const chance=drinkCh(m);
 const mine=(G.pots||[]).map((p,i)=>[p,i]);
 const potTile=([p,i])=>{const ok=potFor(p.f,m),R=ritOf(p.f),rok=ritOK(p.f,m);
  return `<div class="box"><b style="color:#c9a24a">${IMG('vial',palOf(PATHS[p.f.replace(/\d/g,'')].eye),18)} ${potName(p.f)}</b><div class="small">${PATHS[p.f.replace(/\d/g,'')].n} Pathway · Sequence ${+p.f.slice(-1)}</div><div style="margin-top:3px">${typeof roleTag==='function'?roleTag(p.f.replace(/\d/g,'')):''}</div>${ritHTML(p.f,m)}
  ${R.length&&!rok?'<p class="small" style="color:#e8707a;margin-top:4px">Without the ritual, it will most likely try to take them over.</p>':''}
  ${ok?`<button style="margin-top:8px" class="${!R.length||rok?'gold':''}" onclick="drinkPot(${i})">${R.length&&!rok?'Drink without the ritual':'Drink'}</button>`:`<p class="small" style="margin-top:6px">${m.name.split(' ')[0]} can't drink this one.</p>`}</div>`;};
 return `<h2>Potions</h2><p class="small">Brew a potion from its main ingredients (or a matching Beyonder Characteristic), Purified Water and one monster drop. It goes into your Inventory. Drink it any time, or in a fight from the item list. From Sequence 5 on, a potion needs its ritual. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div style="margin:10px 0">${G.party.filter(x=>!x.merc).map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="PM='${x.id}';page()">${x.name}</span>`).join('')}</div>
 <p>${m.name}: ${seqLabel(m)}${m.path?` · ${Math.floor(m.dig)}% digested`:''}</p>
 ${target===null?'<p class="small">Sequence 4 potions are not in the game yet.</p>':`<p class="small">${m.path?`Success chance: <span style="color:${chance>=100?'#8ff0a0':'#e8a49a'}">${chance}%</span>. At 100% digestion it cannot fail. The last 5% comes only from finishing your acting goals and trial. Failing wastes the potion and half your digestion.`:'Choosing a pathway is permanent. The first potion always works, but your stat caps only rise a little until you digest it.'}</p>`}
 ${mine.length?`<h3>Brewed</h3><div class="grid3">${mine.map(potTile).join('')}</div>`:''}
 <h3>Brew</h3><div class="grid3" style="margin-top:12px">${opts.map(k=>{const p=PATHS[k],f=k+target,r=RECIPE[f];if(!r)return '';const known=G.formulas[f],ch='c_'+f;
  const mainOK=Object.keys(r.main).every(x=>hasMat(x))||hasMat(ch);const ok=mainOK&&hasMat('water')&&hasMat(r.extra);
  const line=(x,txt)=>`<div class="small" style="color:${hasMat(x)?'#8ff0a0':'#e8a49a'}">${matIcon(x,14)} ${hasMat(x)?'✓':'✗'} ${txt}</div>${hasMat(x)?'':`<div class="small" style="color:#8d8697;margin:0 0 4px 22px;font-size:12px">${matWhere(x)}</div>`}`;
  return `<div class="box"><b style="color:#c9a24a">${p.seq[seqIdx(target)]}</b><div class="small">${p.n} Pathway · Sequence ${target}</div><div style="margin-top:3px">${typeof roleTag==='function'?roleTag(k):''}</div><p class="small" style="margin:6px 0">${p.d[seqIdx(target)]||''}</p>
  <p class="small">Peak: ${Object.entries(p.caps[seqIdx(target)]).map(([s,v])=>`${IC(s,12)}${v}`).join(' ')}</p>
  ${known?`<div class="small" style="color:#e8e2d4;margin-top:6px">Main</div>${Object.entries(r.main).map(([x,t])=>line(x,t)).join('')}<div class="small">or ${matIcon(ch,14)} ${hasMat(ch)?'✓':'✗'} ${MATS[ch].n}</div>
  <div class="small" style="color:#e8e2d4;margin-top:6px">Also</div>${line('water','Purified Water')}${line(r.extra,MATS[r.extra].n)}${ritHTML(f,m)}
  <button style="margin-top:10px" ${ok?'':'disabled'} class="${ok?'gold':''}" onclick="brewPot('${f}')">Brew</button> <button style="margin-top:10px" ${G.track===f?'class="gold"':''} onclick="trackF('${f}')">${G.track===f?'Tracked':'Track'}</button>`:'<p class="small" style="color:#e8a49a">Formula unknown. Contacts and gatherings sell some; bosses, rogue Beyonders and bounties carry others.</p>'}</div>`;}).join('')}</div>`;};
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
