// ======================= charms, trinkets, weapons at the bench; infusing; ritual magic =======================
// ---- the shape of a charm: a silver slip with a mark on it ----
ICONS.slip=p=>({c:[Cp([8,4],[8,12],3.6,3.6,'#c8ccd8',{lit:.12})],lines:[[8,1,8,3,'#8a8e9a']],dots:[[8,5,p.a],[7,6,p.a],[9,6,p.a],[8,7,p.a],[8,8,p.a],[6,9,p.a],[10,9,p.a],[8,10,p.a],[8,11,p.a],[5,4,HI]]});
Object.assign(MATS,{
 ch_sleep:{n:'Slumber Charm',price:20,cons:1,craft:1,ic:['slip','#4a4a9a'],d:'Battle item: a foe loses its next turn. Bosses shake it off half the time'},
 ch_requiem:{n:'Requiem Charm',price:20,cons:1,craft:1,ic:['slip','#2a6a7a'],d:'Battle item: Mind damage to one foe, double against spirits and the dead'},
 ch_sun:{n:'Flaming Sun Charm',price:28,cons:1,craft:1,ic:['slip','#e09020'],d:'Battle item: holy light on every foe, double against spirits and the dead'},
 ch_storm:{n:'Thunder Charm',price:28,cons:1,craft:1,ic:['slip','#3080d0'],d:'Battle item: lightning on one foe, Weakened 2'},
 ch_ward:{n:'Guardian Charm',price:28,cons:1,craft:1,ic:['slip','#7a8a5a'],d:'Battle item: the whole party gains a Ward worth 15% of their HP'}});
const CHARM5=['ch_sleep','ch_requiem','ch_sun','ch_storm','ch_ward'];CONS.push(...CHARM5);
for(const [k,n,tg,tag] of [['ch_sleep','Slumber Charm','foe','Charm · Control'],['ch_requiem','Requiem Charm','foe','Charm · Mind'],['ch_sun','Flaming Sun Charm','foes','Charm · Holy · All'],['ch_storm','Thunder Charm','foe','Charm · Lightning'],['ch_ward','Guardian Charm','self','Charm · Ward']])SKILLS['use_'+k]={n,sp:0,tg,tag:'Item · '+tag,d:MATS[k].d.replace('Battle item: ',''),custom:'item',it:k};
Object.assign(SUPPLY,{ch_sleep:{n:1,need:{candle:1,soil:1},cash:20},ch_requiem:{n:1,need:{holywater:1,soil:1},cash:20},ch_sun:{n:1,need:{holywater:1,ash:2},cash:30},ch_storm:{n:1,need:{charmpaper:1,scale:1},cash:30},ch_ward:{n:1,need:{charmpaper:1,fang:1},cash:30}});
// charms grow with whoever holds them: damage goes through calc like any skill
const _customCh=customMove;customMove=async function(a,k,tg,src,dst,tgs){if(a.custom!=='item'||!CHARM5.includes(a.it))return _customCh(a,k,tg,src,dst,tgs);
 const it=a.it,p=B.P[k],s=bodyOf(src);if(!(G.mats[it]>0)){num(k,'None left','#9a96a4');return 'done';}G.mats[it]--;save();const col=MATS[it].ic[1];
 fx2({k:'halo',x:s.x,y:s.y,col,life:34});for(let i=0;i<10;i++)fx2({k:'ember',x:s.x+(Math.random()-.5)*20,y:s.y-20,vx:(Math.random()-.5)*3,vy:-1-Math.random()*2,life:30,col:i%2?'#e8ecf4':col});await wait(380);
 if(it==='ch_ward'){for(const q of aliveP()){const P=B.P[q],w=Math.max(2,Math.round(P.max*.15));P.fx.ward=(P.fx.ward||0)+w;num(q,'Ward +'+w,'#c4ecff');fx2({k:'halo',x:bodyOf(U[q]).x,y:bodyOf(U[q]).y,col:'#c4ecff',life:34});}await wait(600);return 'done';}
 const T=it==='ch_sun'?aliveE():[tg];for(const e of T){const b=bodyOf(U[e]);fx2({k:'orb',x0:s.x,y0:s.y-10,x1:b.x,y1:b.y,col,life:22});}await wait(360);
 for(const e of T){const E=B.E[e];if(!E||E.hp<=0)continue;const b=bodyOf(U[e]),un=SPIRITY(E.id)?2:1;fx2({k:'shock',x:b.x,y:b.y,r0:6,r1:70,col,w:6,life:20});
  if(it==='ch_sleep'){if(E.boss&&Math.random()<.5)num(e,'Resists','#e8e2d4');else{E.fx.panic=Math.max(E.fx.panic||0,1);num(e,'Asleep','#a0a0ff');}continue;}
  const c=calc(it==='ch_storm'?15:it==='ch_sun'?8:13,it==='ch_requiem'?'mind':'spirit','',e,k),v=Math.round(c.v*(it==='ch_storm'?1:un));if(it==='ch_storm'){shakeT=8;flash=.25;flashCol='190,215,255';}
  applyHit(e,it==='ch_requiem'?{m:v,sub:un>1?'×2 undead':''}:{h:v,el:'spirit',sub:un>1&&it==='ch_sun'?'×2 undead':''});if(it==='ch_storm'&&E.hp>0){E.fx.weak=Math.max(E.fx.weak||0,2);num(e,'Weakened',STATUS.weak.c);}}
 await wait(650);return 'done';};
// ---- trinkets and weapons ----
const TRINK={pendant:{need:{water:1,fang:1},cash:16},signet:{need:{sapphire:1},cash:40},watch:{need:{scale:1,ash:1},cash:40},nightring:{need:{soil:2,sapphire:1,nshadow:1},cash:500},monocle:{need:{sapphire:2,spiriteye:1},cash:500},ashlocket:{need:{furnaceash:2,ash:2},cash:2200},quietear:{need:{sirenrock:2,specterattach:1},cash:2200}};
const SMITH={leadcane:{need:{fang:1},cash:12},silverdagger:{need:{fang:2,holywater:1},cash:40},morningstar:{need:{fang:3,scale:1},cash:60},crossbow:{need:{scale:2,antler:1},cash:160},ritualknife:{need:{ink:1,fang:1},cash:80},scythe:{need:{antler:2,shadowworm:1},cash:800},lantern:{need:{candle:2,spiriteye:1},cash:800},sunmace:{need:{roostercomb:2,holywater:2},cash:900},stormrod:{need:{lavoscrys:2,scale:2},cash:900},dreamcutter:{need:{succubushair:2,skinshadow:1},cash:3200},skull:{need:{sleeperskull:1,wraithcurse:1},cash:3200}};
const _itemSrc={trinkets:TRINK,weapons:SMITH};
function craftGear(cat,id){const r=_itemSrc[cat]&&_itemSrc[cat][id];if(!r||!hasNeed(r))return;payNeed(r);G.items.push(id);G.ki[id]=1;save();toast(`Made the <b>${ITEMS[id].n}</b>. It's in your Inventory.`);page();}
// ======================= INFUSING: a Characteristic hammered into a weapon =======================
const INFQ={9:1,8:1.3,7:1.6,6:2,5:2.5},INFCASH={9:15,8:40,7:100,6:300,5:800};
const INF={ // numbers are Sequence 9; q scales them
 fool:{n:'Sleight',st:['exposed',1,14],acc:4},red:{n:'Ember',dmg:9,st:['bleed',1,10]},vis:{n:'Whisper',mind:16},tyrant:{n:'Stormbound',arc:15},dark:{n:'Nightfall',mind:9,st:['weak',1,12]},door:{n:'Threshold',first:22},error:{n:'Pilfering',sp:3,gold:1},sun:{n:'Purifying',und:24,dmg:4},
 dem:{n:'Black Flame',dmg:4,st:['bleed',2,18]},hermit:{n:'Inscribed',mind:7,st:['revealed',2,18]},para:{n:'Calibrated',dmg:6,acc:6},hang:{n:'Shadowed',st:['weak',1,20]},emp:{n:'Sentencing',high:16},giant:{n:'Dawnforged',boss:12},death:{n:'Gravecold',und:14,leech:4},just:{n:'Judging',st:['exposed',1,10],high:8},
 moon:{n:'Bloodthirst',leech:7},mother:{n:'Budding',mend:6},chain:{n:'Fettered',low:22},abyss:{n:'Depraved',dmg:14,cost:2},wheel:{n:'Loaded Dice',luck:9},tower:{n:'Analysed',boss:7,st:['revealed',2,16]}};
const INFD=[['hp','−5% HP',{hp:.95}],['mind','−8% Mind',{mind:.92}],['spd','−1 Speed',{spd:-1}],['sp','−8% Spirit',{sp:.92}]];
const infDraw=p=>INFD[[...p].reduce((a,c)=>a+c.charCodeAt(0),0)%4];
const infP=x=>Math.min(60,Math.round(x));
function infText(p,s){const I=INF[p],q=INFQ[s];if(!I)return '';const L=[];if(I.dmg)L.push(`+${infP(I.dmg*q)}% weapon damage`);if(I.und)L.push(`+${infP(I.und*q)}% against spirits and the dead`);if(I.boss)L.push(`+${infP(I.boss*q)}% against bosses`);if(I.high)L.push(`+${infP(I.high*q)}% against foes above 70% HP`);if(I.low)L.push(`+${infP(I.low*q)}% while you are below half HP`);if(I.first)L.push(`+${infP(I.first*q)}% on your first weapon attack each fight`);
 if(I.mind)L.push(`${infP(I.mind*q)}% of the damage also hits the mind`);if(I.arc)L.push(`lightning jumps to another foe for ${infP(I.arc*q)}% of the damage`);if(I.luck)L.push(`${infP(I.luck*q)}% chance to double the hit`);if(I.leech)L.push(`heals you for ${infP(I.leech*q)}% of the damage`);if(I.mend)L.push(`heals your most hurt ally for ${infP(I.mend*q)}% of the damage`);
 if(I.sp)L.push(`gives back ${infP(I.sp*q)}% Spirit an attack`);if(I.acc)L.push(`+${infP(I.acc*q)} Accuracy`);if(I.st)L.push(`${infP(I.st[2]*q)}% chance: ${STATUS[I.st[0]].n} ${I.st[1]}`);if(I.gold)L.push('a few coppers fall out of every wound');if(I.cost)L.push(`costs you ${I.cost}% Mind an attack`);return L.join(' · ');}
const infOf=m=>m&&!m.merc&&m.inf&&m.inf[m.weapon];
const infName=x=>`${INF[x.p].n}, Sequence ${x.s}`;
let INFM=null;
const infMs=s=>G.party.filter(m=>!m.merc&&m.path&&m.seq<=s);
function infuse(k){const [,p,s]=/^c_([a-z]+)(\d)$/.exec(k),m=infMs(+s).find(x=>x.id===INFM)||infMs(+s)[0];if(!m||!hasMat(k)||!can(INFCASH[s]*PND))return;G.mats[k]--;G.money-=INFCASH[s]*PND;m.inf=m.inf||{};m.inf[m.weapon]={p,s:+s};save();toast(`The ${ITEMS[m.weapon].n} drinks it in. <b>${INF[p].n}</b>. It answers to ${m.name.split(' ')[0]} now, and to nobody else.`);page();}
const _derivedInf=derived;derived=function(m){const d=_derivedInf(m),x=infOf(m);if(x){const D=infDraw(x.p)[2];for(const k of ['hp','mind','sp'])if(D[k])d[k]=Math.max(1,Math.round(d[k]*D[k]));if(D.spd)d.spd+=D.spd;}return riteDerived(m,d);};
const _rollWInf=rollW;rollW=function(W,o,t,k){const P=B.P[k],x=P&&infOf(P.m);if(!x)return _rollWInf(W,o,t,k);const I=INF[x.p],q=INFQ[x.s],E=B.E[t];
 const o2=I.acc&&(o.acc||W.acc)<999?{...o,acc:(o.acc||W.acc)+infP(I.acc*q)}:o,H=_rollWInf(W,o2,t,k);if(!E)return H;let mul=1;
 if(I.dmg)mul+=infP(I.dmg*q)/100;if(I.und&&SPIRITY(E.id))mul+=infP(I.und*q)/100;if(I.boss&&E.boss)mul+=infP(I.boss*q)/100;if(I.high&&E.hp>E.max*.7)mul+=infP(I.high*q)/100;if(I.low&&P.hp<P.max/2)mul+=infP(I.low*q)/100;if(I.first&&!P.inf1)mul+=infP(I.first*q)/100;P.inf1=1;if(I.luck&&roll(infP(I.luck*q))){mul*=2;num(k,'Lucky',EL.crit||'#ffe080');}
 let tot=0;for(const h of H){if(h.txt)continue;if(h.h)h.h=Math.max(1,Math.round(h.h*mul));else if(h.m)h.m=Math.max(1,Math.round(h.m*mul));tot+=(h.h||0)+(h.h?0:h.m||0);if(I.mind&&h.h)h.m=(h.m||0)+Math.max(1,Math.round(h.h*infP(I.mind*q)/100));}
 if(!tot)return H;const first=H.find(h=>!h.txt);if(first)first.sub=[first.sub,INF[x.p].n.toLowerCase()].filter(Boolean).join(' ');const B0=B,eye=PATHS[x.p]?PATHS[x.p].eye:'#ffffff';
 const after=()=>{if(B!==B0||B.over)return;const b=U[t]&&bodyOf(U[t]);if(b)for(let i=0;i<9;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*34,y:b.y+(Math.random()-.5)*40,vx:(Math.random()-.5)*4,vy:-1-Math.random()*2.5,life:28,col:i%3?eye:'#ffffff'});
  if(I.st&&E.hp>0&&roll(infP(I.st[2]*q))){E.fx[I.st[0]]=Math.max(E.fx[I.st[0]]||0,I.st[1]);num(t,STATUS[I.st[0]].n,STATUS[I.st[0]].c);}
  if(I.arc){const o3=aliveE().find(e=>e!==t);if(o3){const c=bodyOf(U[o3]);if(b)fx2({k:'beam',x0:b.x,y0:b.y,x1:c.x,y1:c.y,col:eye,life:18});applyHit(o3,{h:Math.max(1,Math.round(tot*infP(I.arc*q)/100)),el:'spirit',sub:'arc'});}}
  const heal=(w,a)=>{const Q=B.P[w];if(!Q||Q.hp<=0||Q.hp>=Q.max)return;a=Math.min(Q.max-Q.hp,Math.max(1,Math.round(a)));Q.hp+=a;num(w,'+'+a,EL.heal);};if(I.leech)heal(k,tot*infP(I.leech*q)/100);if(I.mend){const w=aliveP().sort((a,b)=>B.P[a].hp/B.P[a].max-B.P[b].hp/B.P[b].max)[0];if(w)heal(w,tot*infP(I.mend*q)/100);}
  if(I.sp)P.sp=Math.min(P.msp,P.sp+Math.max(1,Math.round(P.msp*infP(I.sp*q)/100)));if(I.gold)B.loot.money+=.25*q;if(I.cost)P.mind=Math.max(1,P.mind-Math.max(1,Math.round(P.mmax*I.cost/100)));if(typeof render==='function')render();};
 setTimeout(after,typeof ImageData==='undefined'?0:720);return H;};
// ======================= RITUAL MAGIC: ask someone above for something small =======================
const RITE={
 night:{n:'Evernight Goddess',t:'Lady of Crimson, Mother of Concealment',p:'dark',need:{candle:2,soil:1},d:'+12% Mind, and the first Panic each fight slides off',c:'#8a5ad0'},
 storm:{n:'Lord of Storms',t:'Emperor of the Sea, God of the Spirit World\'s Tempests',p:'tyrant',need:{candle:2,scale:1},d:'+8% damage with everything',c:'#4a90e0'},
 sun:{n:'Eternal Blazing Sun',t:'The Undying Light, Embodiment of Order',p:'sun',need:{candle:2,holywater:1},d:'+25% damage against spirits and the dead',c:'#f0b030'},
 steam:{n:'God of Steam and Machinery',t:'Embodiment of Essence, Guardian of Craftsmen',p:'para',need:{candle:2,fang:1},d:'+6 Accuracy, and 6% less physical damage taken',c:'#c08a50'},
 lore:{n:'God of Knowledge and Wisdom',t:'Embodiment of Reason, Lord of the All-Knowing',p:'hermit',need:{candle:2,ink:1},d:'+25% digestion from fights',c:'#60c0d0'},
 earth:{n:'Earth Mother',t:'Origin of All Life, Mother of All Things',p:'mother',need:{candle:2,chestnut:1},d:'+10% HP',c:'#7ab050'},
 fool:{n:'The Fool',t:'The Fool that doesn\'t belong to this era, the mysterious ruler above the gray fog, the King of Yellow and Black who wields good luck',p:'fool',need:{candle:4},d:'+30% money, and ingredients drop more often',c:'#a0a0c0',req:()=>!!G.flags.tarot,reqd:'A name you have not been told'}};
const riteOn=k=>!!(G&&G.rite&&G.rite.id===k&&G.rite.n>0),riteBad=()=>!!(G&&G.rite&&G.rite.id==='bad'&&G.rite.n>0);
let RITEM=null;
const riteMs=()=>G.party.filter(m=>!m.merc&&m.path);
const riteCh=(k,m)=>Math.min(98,56+(9-m.seq)*8+(m.path===RITE[k].p?18:0)+(hasRoom(m)?6:0));
function castRite(k){const R=RITE[k],m=riteMs().find(x=>x.id===RITEM)||riteMs()[0];if(!R||!m||(R.req&&!R.req())||!hasNeed(R))return;payNeed(R);
 if(Math.random()*100<riteCh(k,m)){const n=m.path===R.p?5:4;G.rite={id:k,n};toast(`The candle flames stand up straight. <b style="color:${R.c}">${R.n}</b> has heard you. ${R.d}, for ${n} fights.`);actEv(m,'rite');}
 else{G.rite={id:'bad',n:2};toast(`The flames lean toward ${m.name.split(' ')[0]}, all at once. <b style="color:#e8a49a">Something else answered.</b> −10% Mind for everyone, 2 fights.`);}save();page();}
function riteDerived(m,d){if(riteBad())d.mind=Math.max(1,Math.round(d.mind*.9));if(riteOn('night'))d.mind=Math.round(d.mind*1.12);if(riteOn('earth'))d.hp=Math.round(d.hp*1.1);if(riteOn('steam')){d.accB=(d.accB||0)+6;d.defP=Math.min(.75,(d.defP||0)+.06);}return d;}
const _calcRite=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcRite(base,el,kind,tg,src,scale);if(src&&B.P[src]&&isFoe(tg)){let q=0;if(riteOn('storm'))q=8;if(riteOn('sun')&&SPIRITY(B.E[tg].id))q=25;if(q){r.v=Math.max(1,Math.round(r.v*(1+q/100)));r.sub=[r.sub,`+${q}% rite`].filter(Boolean).join(' ');}}return r;};
const _digestRite=digest;digest=function(m,a){return _digestRite(m,riteOn('lore')?Math.round(a*12.5)/10:a);};
const _newRoundRite=newRound;newRound=function(){if(B&&riteOn('night')&&!B.rn)for(const P of Object.values(B.P))if(P.fx.panic&&!P.rn1){P.rn1=1;delete P.fx.panic;num(P.m.id,'Concealed','#b090f0');}return _newRoundRite.apply(this,arguments);};
const riteTick=()=>{if(G&&G.rite&&--G.rite.n<=0){const b=G.rite.id==='bad';G.rite=null;setTimeout(()=>toast(b?'The whispering stops.':'The blessing has faded.'),2200);}};
const _victoryRite=victory;victory=function(){const f=riteOn('fool'),m0=G.money;if(f&&B)for(const e of Object.values(B.E))for(const [k,c] of MOBS[e.id].drop||[])if(Math.random()<c*.3)B.loot.mats[k]=(B.loot.mats[k]||0)+1;riteTick();const r=_victoryRite.apply(this,arguments);if(f&&G.money>m0)G.money+=(G.money-m0)*.3;return r;};
const _defeatRite=defeat;defeat=function(){riteTick();return _defeatRite.apply(this,arguments);};
// ======================= the Crafting page: new tabs =======================
const _crRowsM=crRows;crRows=function(cat){
 if(cat==='trinkets'||cat==='weapons')return Object.entries(_itemSrc[cat]).filter(([k])=>ITEMS[k]).map(([k,r])=>{const need=Object.entries(r.need),lack=need.filter(([x,n])=>!hasMat(x,n)).length+(can(r.cash||0)?0:1);return {id:k,cat,n:ITEMS[k].n,sub:itemDesc(k),seq:9-(ITEMS[k].r||0),icon:z=>itemIcon(k,z),need,cash:r.cash||0,miss:lack,known:true,ready:!lack,who:[],have:G.items.filter(x=>x===k).length};});
 if(cat==='infuse')return Object.keys(G.mats).filter(k=>/^c_[a-z]+\d$/.test(k)&&G.mats[k]>0&&INF[k.slice(2,-1)]).map(k=>{const p=k.slice(2,-1),s=+k.slice(-1),c=INFCASH[s]*PND,ms=infMs(s);return {id:k,cat,n:INF[p].n,sub:infText(p,s),seq:s,icon:z=>matIcon(k,z),need:[[k,1]],cash:c,miss:can(c)?0:1,known:true,locked:!ms.length,ready:can(c)&&ms.length>0,who:[],have:0};});
 if(cat==='rites')return Object.entries(RITE).map(([k,R])=>{const need=Object.entries(R.need),lack=need.filter(([x,n])=>!hasMat(x,n)).length,ok=!R.req||R.req();return {id:k,cat,n:ok?R.n:'???',sub:ok?R.d:R.reqd,seq:9,icon:z=>IMG('candle_',{a:'#e8e0c0',b:'#a09870',d:R.c},z),need:ok?need:[],cash:0,miss:lack,known:ok,ready:ok&&!lack&&riteMs().length>0,who:[],have:0};});
 return _crRowsM(cat);};
const _crDetM=crDetail;crDetail=function(r){if(!r&&CR.cat==='infuse')return '<div class="v33d"><p class="small">You need a Beyonder Characteristic. Rogue Beyonders leave them behind, wanted ones most of all, and elites sometimes do.</p></div>';if(!r||!['trinkets','weapons','infuse','rites'].includes(r.cat))return _crDetM(r);
 const line=([k,n])=>{const ok=hasMat(k,n);return `<div class="crline">${matIcon(k,32)}<div><div style="color:${ok?'#e8e2d4':'#e8a49a'}">${MATS[k].n}</div>${ok?'':`<div class="small" style="font-size:12px">${MATS[k].craft||MATS[k].cons?'Made under Supplies':matWhere(k)}</div>`}</div><b style="color:${ok?'#8ff0a0':'#e8a49a'}">${G.mats[k]||0}/${n}</b></div>`;};
 const coin=r.cash?`<div class="crline">${IC('soli',32)}<div>Coin</div><b style="color:${can(r.cash)?'#8ff0a0':'#e8a49a'}">${cash(r.cash,12)}</b></div>`:'';let h='';
 if(r.cat==='infuse'){const p=r.id.slice(2,-1),ms=infMs(r.seq),m=ms.find(x=>x.id===INFM)||ms[0],o=infOf(m);
  h=`<h3>${INF[p].n}</h3><div class="small">${MATS[r.id].n}</div><p style="margin:8px 0">${infText(p,r.seq)}</p><p class="small" style="color:#e8a49a">Every mystical item takes something back: ${infDraw(p)[1]} while you hold it.</p>
  ${m?`<div style="margin:8px 0">${ms.map(x=>`<span class="opt ${x===m?'on':''}" onclick="INFM='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div><div class="crline">${itemIcon(m.weapon,32)}<div>${ITEMS[m.weapon].n}<div class="small">${o?`Holds ${infName(o)}. That will be lost.`:'Nothing in it yet'}</div></div><span></span></div>`:`<p class="small" style="color:#e8a49a">Only a Beyonder of Sequence ${r.seq} or stronger can hold this without it holding them.</p>`}
  ${r.need.map(line).join('')}${coin}<div style="margin-top:12px"><button class="${r.ready?'gold':''}" ${r.ready?'':'disabled'} onclick="infuse('${r.id}')">Infuse</button></div>`;}
 else if(r.cat==='rites'){const R=RITE[r.id],ms=riteMs(),m=ms.find(x=>x.id===RITEM)||ms[0];
  h=!r.known?`<p class="small">${R.reqd}.</p>`:`<h3>${R.n}</h3><p class="small" style="font-style:italic">"${R.t}."</p><p style="margin:8px 0">${R.d}</p><p class="small">Lasts 4 fights, or 5 when the caster walks the matching Pathway. One blessing at a time.</p>${m?`<div style="margin:8px 0">${ms.map(x=>`<span class="opt ${x===m?'on':''}" onclick="RITEM='${x.id}';page()">${x.name.split(' ')[0]}</span>`).join('')}</div><p>Chance it goes right: <b style="color:${riteCh(r.id,m)>=80?'#8ff0a0':'#e0c870'}">${riteCh(r.id,m)}%</b></p><p class="small">Otherwise something else listens: −10% Mind for 2 fights.</p>`:'<p class="small" style="color:#e8a49a">Someone in the party must be a Beyonder.</p>'}
  ${r.need.map(line).join('')}<div style="margin-top:12px"><button class="${r.ready?'gold':''}" ${r.ready?'':'disabled'} onclick="castRite('${r.id}')">Begin the ritual</button></div>`;}
 else h=`<div style="margin:6px 0">${itemTip(r.id)}</div>${r.need.map(line).join('')}${coin}<div style="margin-top:12px"><button class="${r.ready?'gold':''}" ${r.ready?'':'disabled'} onclick="craftGear('${r.cat}','${r.id}')">Make</button></div>`;
 return `<div class="v33d"><div style="text-align:center;margin-bottom:6px">${r.icon(64)}</div>${h}</div>`;};
const _pCraftM=pCraft;pCraft=function(){const h=_pCraftM();return h.replace(/<\/p>/,`</p>${G.rite?`<p class="small" style="color:${G.rite.id==='bad'?'#e8a49a':RITE[G.rite.id].c}">${G.rite.id==='bad'?'Something is whispering: −10% Mind':`Blessing of ${RITE[G.rite.id].n}: ${RITE[G.rite.id].d}`} · ${G.rite.n} fight${G.rite.n===1?'':'s'} left</p>`:''}`);};pPotion=pCraft;
