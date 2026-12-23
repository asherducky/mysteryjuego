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
 bandage:{n:'Bandages',price:3,cons:1,ic:['sachet',{a:'#e8e2d4',b:'#a8a294',c:'#ffffff'}],d:'Battle item: +35% HP'},
 salts:{n:'Smelling Salts',price:4,cons:1,ic:['sachet',{a:'#a0c8a0',b:'#507050',c:'#e0ffe0'}],d:'Battle item: +40% Mind'},
 holywater:{n:'Holy Water',price:8,cons:1,ic:['pendant',{a:'#a0d0ff',b:'#4a7ab0',c:'#ffffff'}],d:'Battle item: spirit damage, ×2 to the dead and corrupted'},
 candle:{n:'Blessed Candle',price:10,cons:1,ic:['match',{a:'#e8e0c0',b:'#a09870',d:'#ffd060'}],d:'Battle item: party Ward and Mind, 12% each'},
 charmpaper:{n:'Evernight Charm Paper',price:12,cons:1,ic:['sachet',{a:'#2a2a4a',b:'#14142a',c:'#c0c0ff'}],d:'Battle item: 50% a foe loses its turn, ×2 vs spirits'},
 flash:{n:'Flash Powder',price:6,cons:1,ic:['sachet',{a:'#f0f0f0',b:'#a0a0a0',c:'#ffffa0'}],d:'Battle item: all foes Blinded 1'}});
const CONS=['bandage','salts','holywater','candle','charmpaper','flash'];
Object.assign(SKILLS,{
 use_bandage:{n:'Bandages',sp:0,tg:'self',tag:'Item · Heal',d:'+35% HP',custom:'item',it:'bandage'},
 use_salts:{n:'Smelling Salts',sp:0,tg:'self',tag:'Item · Mind',d:'+40% Mind',custom:'item',it:'salts'},
 use_holywater:{n:'Holy Water',sp:0,tg:'foe',tag:'Item · Holy',d:'Spirit damage, double to the dead',custom:'item',it:'holywater'},
 use_candle:{n:'Blessed Candle',sp:0,tg:'party',tag:'Item · Ward',d:'Party Ward and Mind, 12% each',custom:'item',it:'candle'},
 use_charmpaper:{n:'Charm Paper',sp:0,tg:'foe',tag:'Item · Seal',d:'50% it loses its turn (always vs spirits)',custom:'item',it:'charmpaper'},
 use_flash:{n:'Flash Powder',sp:0,tg:'foes',tag:'Item · Blind',d:'All foes Blinded 1',custom:'item',it:'flash'}});
const SPIRITY=id=>{const M=MOBS[id];return M&&(M.undead||/wraith|specter|ghost|shade|spirit|shadow|zombie|corpse|ghoul|skeleton|eye/i.test(id+' '+M.n));};
// ---- skill list: attack, weapon special, guard, slots, items, flee ----
knownSkills=(function(_k){return function(m){const s=_k(m);if(!m.merc)for(const st of m.styles||[])for(const mv of STYLES[st].moves)if(!s.includes(mv))s.push(mv);return s;};})(knownSkills);
skillsOf=function(m){const s=['atk'];const sp=specOf(m);if(sp)s.push(sp);s.push('guard',...slotsOf(m));if(m.art&&ITEMS[m.art].move)s.push(ITEMS[m.art].move);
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
  if(it==='bandage'){const g=Math.max(5,Math.round(p.max*.35));p.hp=Math.min(p.max,p.hp+g);num(k,'+'+g,EL.heal);fx2({k:'halo',x:bs.x,y:bs.y,col:'#e8e2d4',life:30});}
  else if(it==='salts'){const g=Math.max(5,Math.round(p.mmax*.4));p.mind=Math.min(p.mmax,p.mind+g);num(k,'+'+g+' Mind',EL.mind);fx2({k:'halo',x:bs.x,y:bs.y,col:'#a0e0a0',life:30});}
  else if(it==='candle'){for(const q of aliveP()){const Q=B.P[q];Q.fx.ward=(Q.fx.ward||0)+Math.max(2,Math.round(Q.max*.12));Q.mind=Math.min(Q.mmax,Q.mind+Math.max(2,Math.round(Q.mmax*.12)));const b=bodyOf(U[q]);fx2({k:'halo',x:b.x,y:b.y,col:'#ffe090',life:40});}num(k,'Blessed','#ffe090');}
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
const _pTrainV16=pTrain;pTrain=function(){const h=_pTrainV16();const here=Object.entries(STYLES).filter(([k,s])=>s.where===G.region);if(!here.length||!hasPass())return h;
 const rows=here.map(([k,s])=>{const who=G.party.filter(m=>!m.merc);return `<div class="item"><span><b>${s.n}</b> <span class="small">· ${s.d} · ${s.moves.map(x=>SKILLS[x].n).join(', ')}</span></span><span>${who.map(m=>(m.styles||[]).includes(k)?`<span class="small">${m.name}: learned</span>`:`<button ${can(s.cost)?'':'disabled'} onclick="learnStyle('${m.id}','${k}')">${m.name} · ${cash(s.cost)}</button>`).join(' ')}</span></div>`;}).join('');
 return h+`<div class="box" style="margin-top:12px"><b>Fighting styles</b> <span class="small">· slot their moves on the Abilities page. Beyonders can use them too.</span>${rows}</div>`;};
function learnStyle(id,k){const m=G.party.find(x=>x.id===id),s=STYLES[k];if(!m||!can(s.cost)||!hasPass())return;G.money-=s.cost;m.styles=[...(m.styles||[]),k];if(!m.path&&(m.slots||[]).length<nSlots(m))m.slots=[...(m.slots||[]),...s.moves].slice(0,nSlots(m));save();toast(`${m.name} learned ${s.n}.`);page();}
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
const consTile=(id,p)=>`<div class="item"><span>${IMG(MATS[id].ic[0],MATS[id].ic[1],18)} <b>${MATS[id].n}</b> <span class="small">· ${MATS[id].d} · carrying ${G.mats[id]||0}/${CARRY}</span></span><button ${!can(p)||(G.mats[id]||0)>=CARRY?'disabled':''} onclick="buyCons('${id}',${p})">Buy · ${cash(p)}</button></div>`;
function buyCons(id,p){if(!can(p)||(G.mats[id]||0)>=CARRY)return;G.money-=p;G.mats[id]=(G.mats[id]||0)+1;save();toast(`Bought ${MATS[id].n}.`);page();}
const shopPage=(title,line,stock,scene)=>{AFTER.push(()=>drawRoom('vscene',scene||'shop'));return `<h2>${title}</h2><p class="small">${cash(G.money)} · click an item to look at it ${backT}</p>
 <canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas><div class="say">${line}</div>
 <div class="box" style="margin-top:10px"><div class="inv">${Object.entries(stock).map(([id,p])=>buyTile(id,p)).join('')}</div></div>`;};
const _pShopV16=pShop;pShop=function(){
 if(G.region==='tingen')return shopPage('Cutler & Gunsmith','<span style="color:#c9a24a;font-style:normal">Gunsmith:</span> "Canes for gentlemen, knives for the docks, and a revolver if you\'ve the papers."',WEAPONSHOP);
 if(G.region==='backlund')return shopPage('Clothier','<span style="color:#c9a24a;font-style:normal">Tailor:</span> "Backlund judges the coat before the man. Let\'s give it something to judge."',CLOTHIER);
 return _pShopV16();};
const _pApothV16=pApoth;pApoth=function(){const h=_pApothV16();return h+`<div class="box" style="margin-top:12px"><b>For the road</b> <span class="small">· battle items. Use them from the fight menu. Carry up to 5 of each.</span>${CONS.filter(c=>!MATS[c].craft).map(c=>consTile(c,MATS[c].price)).join('')}</div>`;};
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
