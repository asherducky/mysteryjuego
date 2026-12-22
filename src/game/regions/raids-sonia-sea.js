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
  if(mv==='kindword'){e.hp=Math.min(e.max,e.hp+Math.round(e.max*.02));for(const t of aliveP()){const P=B.P[t];P.mind=Math.min(P.mmax,P.mind+Math.round(P.mmax*.06));}num(k,'"You\'re doing so well."','#e0e0ff');}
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

