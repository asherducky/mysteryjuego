// ======================= v60: roles and passive cards =======================
// 6 roles; every pathway has a primary and a secondary. One passive slot, a second at Sequence 5. Cards unlock at Seq 9, 7 and 5.
const ROLES={vanguard:{n:'Vanguard',ic:'🛡',c:'#6ab0e0',d:'Takes the hits: taunts, guards, protects allies.'},
 striker:{n:'Striker',ic:'⚔',c:'#e86a5a',d:'Raw damage: burst, executes, weak points.'},
 controller:{n:'Controller',ic:'✦',c:'#b88ae8',d:'Stops enemies from acting: stuns, sleep, bans, mind damage.'},
 support:{n:'Support',ic:'✚',c:'#8ae0a0',d:'Keeps the team going: heals, cleanses, buffs, setups.'},
 saboteur:{n:'Saboteur',ic:'☠',c:'#c8d050',d:'Weakens enemies: debuffs, damage over time, theft, bent rules.'},
 summoner:{n:'Summoner',ic:'⚇',c:'#e0b060',d:'Fights with extra bodies: marionettes, the risen dead, spirits.'}};
const PROLE={fool:['summoner','striker'],death:['summoner','controller'],tyrant:['vanguard','striker'],giant:['vanguard','striker'],red:['striker','saboteur'],hermit:['striker','support'],
 hang:['striker','saboteur'],vis:['controller','support'],dark:['controller','summoner'],just:['controller','vanguard'],sun:['support','striker'],para:['support','controller'],
 door:['support','controller'],error:['saboteur','striker'],dem:['saboteur','controller'],emp:['saboteur','controller']};
const roleTag=(p,big)=>{const r=PROLE[p];if(!r)return '';const a=ROLES[r[0]],b=ROLES[r[1]];
 return `<span title="${a.d}" style="color:${a.c};font-size:${big?15:12}px;font-weight:bold">${a.ic} ${a.n}</span> <span title="${b.d}" style="color:${b.c};font-size:${big?12:11}px;opacity:.85">/ ${b.ic} ${b.n}</span>`;};
// [id, pathway, Sequence it unlocks at, role it serves, name, description]
const PASV={};
[['f9','fool',9,'striker','Clown\'s Balance','15% chance to slip out of any single attack.'],
 ['f7','fool',7,'summoner','Paper Double','Once a fight, a paper figurine takes the hit that would have dropped you.'],
 ['f5','fool',5,'summoner','Puppet Strings','Each round, 20% chance a random foe becomes your marionette and turns on its side for a round.'],
 ['r9','red',9,'striker','Hunter\'s Eye','+25% damage to foes below half HP.'],
 ['r7','red',7,'saboteur','Provocation','+20% damage to foes that are Bleeding, Exposed or Weakened.'],
 ['r5','red',5,'striker','Reaper\'s Due','Killing a foe restores 20% of your Spirit and gives you Rage.'],
 ['v9','vis',9,'controller','Spectator\'s Eye','At the start of a fight, every foe is Revealed.'],
 ['v7','vis',7,'support','Calm Presence','Each round, the party recovers 4% Mind.'],
 ['v5','vis',5,'controller','Hypnotic Gaze','Your Mind damage +30%.'],
 ['t9','tyrant',9,'vanguard','Undertow','While Provoking, you take 25% less damage.'],
 ['t7','tyrant',7,'striker','Rage of the Sea','Each hit you take gives you Rage.'],
 ['t5','tyrant',5,'vanguard','Tidal Fortress','While Provoking, you heal 5% of your HP each round.'],
 ['d9','dark',9,'controller','Sleepless','Half the time, you shake off a daze at the end of the round.'],
 ['d7','dark',7,'controller','Midnight Verse','Foes that are Dazed lose 6% of their HP each round.'],
 ['d5','dark',5,'summoner','Spirit Warden','Each foe that dies leaves a spirit bound to you. Every round, each spirit strikes a foe.'],
 ['dr9','door',9,'support','Apprentice\'s Step','+25% speed.'],
 ['dr7','door',7,'support','Astrologer\'s Warning','Each round, 25% chance a random ally foresees the next attack and dodges it.'],
 ['dr5','door',5,'support','Traveler\'s Door','Once a fight, an ally who falls below 30% HP steps through a door and heals 25%.'],
 ['e9','error',9,'saboteur','Sticky Fingers','Your hits have a 30% chance to steal 3 Spirit.'],
 ['e7','error',7,'saboteur','Loophole','Foes that are Weakened, Exposed or Blinded have a 20% chance to lose their turn each round.'],
 ['e5','error',5,'striker','Parasite\'s Due','When a foe dies, you take its Ward, Guard and Rage, and heal 10%.'],
 ['s9','sun',9,'support','Bard\'s Hymn','Each round, the party heals 3% HP.'],
 ['s7','sun',7,'support','Purifying Light','Each round, every ally loses one debuff.'],
 ['s5','sun',5,'striker','Unshadowed','+35% damage to undead and spirits. The party deals +10% while at full HP.'],
 ['dm9','dem',9,'controller','Charm','Foes that hit you are Weakened for a round.'],
 ['dm7','dem',7,'saboteur','Witch\'s Malice','Foes with 2 or more statuses take +20% damage from the whole party.'],
 ['dm5','dem',5,'saboteur','Plague Bearer','Each round, every foe with a debuff loses 3% of its HP.'],
 ['h9','hermit',9,'support','Hoarded Secrets','Your skills cost 15% less Spirit.'],
 ['h7','hermit',7,'striker','Opening Verse','Your first skill each fight deals ×1.5.'],
 ['h5','hermit',5,'striker','Constellations Align','Every third skill you use deals +40%.'],
 ['pa9','para',9,'support','Savant','The party has +8% hit chance.'],
 ['pa7','para',7,'support','Foresight','Each round, the ally with the lowest HP readies to dodge the next attack.'],
 ['pa5','para',5,'controller','Prepared','At the start of a fight, every ally gains Ward equal to 10% of their HP.'],
 ['hm9','hang',9,'striker','Blood Offering','You heal for 10% of the damage you deal.'],
 ['hm7','hang',7,'striker','Shadow Ascetic','+20% damage while you are below half HP.'],
 ['hm5','hang',5,'saboteur','Shepherd of Souls','When a foe dies, the party heals 8%.'],
 ['be9','emp',9,'saboteur','Loophole Lawyer','Your hits strip a foe\'s Ward.'],
 ['be7','emp',7,'controller','Bribery','At the start of a fight, the strongest foe is Weakened and Exposed for 2 rounds.'],
 ['be5','emp',5,'saboteur','Disorder','Foes with a debuff deal 15% less damage.'],
 ['g9','giant',9,'vanguard','Warrior\'s Stance','You take 12% less damage.'],
 ['g7','giant',7,'striker','Weapon Master','Your basic weapon attacks deal +25%.'],
 ['g5','giant',5,'vanguard','Guardian\'s Oath','When an ally is hit, you take 30% of it for them.'],
 ['dt9','death',9,'controller','Corpse Collector','+30% damage to undead and spirits.'],
 ['dt7','death',7,'summoner','Spirit Medium','When a foe dies, its corpse rises and fights for you for 2 rounds.'],
 ['dt5','death',5,'summoner','Door of the Dead','Your risen dead hit twice as hard. Foes below 15% HP are pulled under at the end of the round (not bosses).'],
 ['j9','just',9,'controller','Authority','At the start of a fight, every foe is Weakened.'],
 ['j7','just',7,'controller','Interrogator','+25% damage to foes that are Dazed or Forbidden.'],
 ['j5','just',5,'vanguard','Disciplinary Verdict','Each round, the foe with the most statuses is struck for a Mind and spirit sentence.']
].forEach(([id,p,s,r,n,d])=>PASV[id]={id,p,s,r,n,d});
const pasKnown=m=>!m||m.merc||!m.path?[]:Object.values(PASV).filter(x=>x.p===m.path&&m.seq<=x.s).map(x=>x.id);
const nPas=m=>!m||m.merc||!m.path?0:m.seq<=5?2:1;
function pasOf(m){if(!m||m.merc)return [];const k=pasKnown(m);if(!m.pas){m.pas=k.slice(-nPas(m));}m.pas=m.pas.filter(x=>k.includes(x)).slice(0,nPas(m));return m.pas;}
function pasToggle(mid,id){const m=G.party.find(x=>x.id===mid);if(!m)return;pasOf(m);const i=m.pas.indexOf(id);if(i>=0)m.pas.splice(i,1);else{if(m.pas.length>=nPas(m))m.pas.shift();m.pas.push(id);}save();page();}
// ---- in battle ----
const hasPv=(k,id)=>{const p=B&&B.P[k];return !!(p&&p.hp>0&&(p.m.pas||[]).includes(id));};
const whoPv=id=>B?Object.keys(B.P).find(k=>hasPv(k,id)):null;
const DEBUFFS=['weak','exposed','blind','bleed','panic','frenzy','jurisd','banmind','banphys','plague','disorder'];
const pct=(e,f)=>Math.max(1,Math.round(Math.min(e.max*f,e.boss?e.max*f*.4:1e9)));
const _calc60=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc60(base,el,kind,tg,src,scale);if(!B)return r;const sub=[];const mul=(f,t)=>{r.v*=f;sub.push(t);};
 const S=B.P[src],E=B.E[tg];
 if(S&&E){const n=Object.keys(E.fx).filter(s=>STATUS[s]).length,und=SPIRITY(E.id);
  if(hasPv(src,'r9')&&E.hp<E.max*.5)mul(1.25,'+25% hunter');
  if(hasPv(src,'r7')&&(E.fx.bleed||E.fx.exposed||E.fx.weak))mul(1.2,'+20% provoked');
  if(hasPv(src,'v5')&&el==='mind')mul(1.3,'+30% gaze');
  if(und&&(hasPv(src,'s5')||hasPv(src,'dt9')))mul(hasPv(src,'s5')?1.35:1.3,'+ vs the dead');
  if(whoPv('s5')&&S.hp>=S.max)mul(1.1,'+10% unshadowed');
  if(whoPv('dm7')&&n>=2)mul(1.2,'+20% malice');
  if(hasPv(src,'hm7')&&S.hp<S.max*.5)mul(1.2,'+20% ascetic');
  if(hasPv(src,'g7')&&CURA60==='atk')mul(1.25,'+25% weapon master');
  if(hasPv(src,'j7')&&(E.fx.panic||E.fx.banmind||E.fx.banphys))mul(1.25,'+25% interrogated');
  if(hasPv(src,'h7')&&CURA60&&CURA60!=='atk'&&!S._h7){mul(1.5,'×1.5 opening verse');}
  if(hasPv(src,'h5')&&CURA60&&CURA60!=='atk'&&S._h5n%3===2)mul(1.4,'+40% aligned');}
 const T=B.P[tg],A=B.E[src];
 if(T&&A){if(hasPv(tg,'t9')&&T.fx.taunt)mul(.75,'−25% undertow');if(hasPv(tg,'g9'))mul(.88,'−12% stance');
  if(whoPv('be5')&&DEBUFFS.some(s=>A.fx[s]))mul(.85,'−15% disorder');}
 if(sub.length){r.v=Math.max(1,Math.round(r.v));r.sub=(r.sub?r.sub+' ':'')+sub.join(' ');}return r;};
let CURA60=null;
const _perform60=perform;perform=async function(a,tg){const k=B.actor,p=B.P[k];CURA60=a.id;
 if(p&&hasPv(k,'h9')&&a.sp>0)p.sp=Math.min(p.msp,p.sp+Math.round(a.sp*.15));
 try{return await _perform60(a,tg);}finally{CURA60=null;if(p&&a.id!=='atk'&&a.id!=='guard'&&a.id!=='flee'){p._h7=1;p._h5n=(p._h5n||0)+1;}}};
const _derived60=derived;derived=function(m){const d=_derived60(m);if((m.pas||[]).includes('dr9'))d.spd=Math.round(d.spd*1.25);return d;};
const _hitChance60=hitChance;hitChance=function(base,kind,tg,src){let c=_hitChance60(base,kind,tg,src);if(B&&B.P[src]&&whoPv('pa9'))c=Math.min(100,c+8);return c;};
const _applyHit60=applyHit;applyHit=function(k,v){if(!B||!v)return _applyHit60(k,v);const T=ST(k),foeHit=isFoe(k),atk=typeof CURMV!=='undefined'&&CURMV&&CURMV.k;
 // incoming, on the party
 if(!foeHit&&T&&v.h&&!v.dot&&atk&&B.E[atk]){
  if(hasPv(k,'f9')&&Math.random()<.15){num(k,'Slipped away','#f4efe4');return;}
  if(hasPv(k,'f7')&&!T._f7&&v.h>=T.hp){T._f7=1;const u=U[k];num(k,'Paper figurine','#f4efe4');fx2({k:'ghostcopy',u,x:u.x,y:u.y,life:20});return;}
  const g=whoPv('g5');if(g&&g!==k&&v.h>2){const part=Math.round(v.h*.3);v={...v,h:v.h-part};setTimeout(()=>{if(B&&!B.over&&B.P[g].hp>0)_applyHit60(g,{h:part,el:'phys',sub:'guardian\'s oath',dot:1});},200);}
  if(hasPv(k,'dm9')){const A=B.E[atk];A.fx.weak=Math.max(A.fx.weak||0,1);}
  if(hasPv(k,'t7'))T.fx.rage=Math.max(T.fx.rage||0,2);}
 const before=T?T.hp:0;const r=_applyHit60(k,v);
 // outgoing, on foes
 if(foeHit&&T&&v.h&&B.P[B.actor]){const me_=B.actor,P=B.P[me_];
  if(hasPv(me_,'hm9')&&!v.dot){const g=Math.max(1,Math.round(Math.min(v.h,before)*.1));P.hp=Math.min(P.max,P.hp+g);}
  if(hasPv(me_,'be9')&&T.fx.ward)delete T.fx.ward;
  if(hasPv(me_,'e9')&&Math.random()<.3){P.sp=Math.min(P.msp,P.sp+3);}}
 if(foeHit&&T&&before>0&&T.hp<=0)pvKill(k,T);
 // a falling ally may step through Traveler's Door
 if(!foeHit&&T&&T.hp>0&&T.hp<T.max*.3){const d=whoPv('dr5');if(d&&!B._dr5){B._dr5=1;const g=Math.round(T.max*.25);T.hp=Math.min(T.max,T.hp+g);setTimeout(()=>num(k,'+'+g+' through a door',EL.heal),300);}}
 return r;};
function pvKill(k,E){const heal=(x,f)=>{const P=B.P[x];if(P&&P.hp>0)P.hp=Math.min(P.max,P.hp+Math.round(P.max*f));};
 const a=B.actor&&B.P[B.actor]?B.actor:null;
 if(a&&hasPv(a,'r5')){const P=B.P[a];P.sp=Math.min(P.msp,P.sp+Math.round(P.msp*.2));P.fx.rage=Math.max(P.fx.rage||0,2);}
 const e5=whoPv('e5');if(e5){const P=B.P[e5];for(const s of ['ward','guard','rage'])if(E.fx[s])P.fx[s]=Math.max(P.fx[s]||0,E.fx[s]);heal(e5,.1);}
 if(whoPv('hm5'))for(const x of aliveP())heal(x,.08);
 const d5=whoPv('d5');if(d5)B.P[d5]._spir=(B.P[d5]._spir||0)+1;
 const dt=whoPv('dt7');if(dt){const P=B.P[dt];P.fx.thrall=Math.max(P.fx.thrall||0,2);P.thrallD=Math.max(P.thrallD||0,calc(10,'phys','',k,dt,'spi').v)*(hasPv(dt,'dt5')?2:1);}}
const _newRound60=newRound;newRound=function(){if(B&&B.round===0){const al=Object.keys(B.E);
  if(whoPv('v9'))for(const e of Object.values(B.E))e.fx.revealed=Math.max(e.fx.revealed||0,2);
  if(whoPv('j9'))for(const e of Object.values(B.E))e.fx.weak=Math.max(e.fx.weak||0,1);
  if(whoPv('be7')&&al.length){const s=al.map(k=>B.E[k]).sort((a,b)=>b.max-a.max)[0];s.fx.weak=Math.max(s.fx.weak||0,2);s.fx.exposed=Math.max(s.fx.exposed||0,2);}
  if(whoPv('pa5'))for(const p of Object.values(B.P))p.fx.ward=(p.fx.ward||0)+Math.round(p.max*.1);}
 return _newRound60.apply(this,arguments);};
const _v9Round60=v9Round;v9Round=function(){_v9Round60();if(!B||B.over)return;const P=Object.entries(B.P).filter(([k,p])=>p.hp>0),Ek=aliveE();
 const heal=(p,f)=>{p.hp=Math.min(p.max,p.hp+Math.max(1,Math.round(p.max*f)));};
 if(whoPv('f5')&&Ek.length&&Math.random()<.2){const t=rand(Ek);if(!B.E[t].boss){B.E[t].fx.frenzy=1;num(t,'Marionette','#e0b060');}}
 if(whoPv('v7'))for(const [k,p] of P)p.mind=Math.min(p.mmax,p.mind+Math.round(p.mmax*.04));
 for(const [k,p] of P){if(hasPv(k,'t5')&&p.fx.taunt)heal(p,.05);if(hasPv(k,'d9')&&p.fx.panic&&Math.random()<.5){delete p.fx.panic;num(k,'Sleepless','#8a9ad8');}}
 if(whoPv('d7'))for(const k of Ek){const e=B.E[k];if(e.fx.panic)applyHit(k,{h:pct(e,.06),el:'mind',sub:'midnight verse',dot:1});}
 const d5=whoPv('d5');if(d5&&B.P[d5]._spir)for(let i=0;i<B.P[d5]._spir;i++){const al=aliveE();if(!al.length)break;const t=rand(al);applyHit(t,{h:calc(10,'spirit','',t,d5,'spi').v,el:'spirit',sub:'bound spirit',dot:1});}
 if(whoPv('dr7')&&Math.random()<.25&&P.length){const [k,p]=rand(P);p.fx.sense=1;num(k,'Foreseen','#a0e0ff');}
 if(whoPv('e7'))for(const k of Ek){const e=B.E[k];if((e.fx.weak||e.fx.exposed||e.fx.blind)&&Math.random()<.2&&!e.fx.panic){e.fx.panic=1;num(k,'Loophole','#c8d050');}}
 if(whoPv('s9'))for(const [k,p] of P)heal(p,.03);
 if(whoPv('s7'))for(const [k,p] of P){const d=DEBUFFS.find(s=>p.fx[s]);if(d)delete p.fx[d];}
 if(whoPv('dm5'))for(const k of Ek){const e=B.E[k];if(DEBUFFS.some(s=>e.fx[s]))applyHit(k,{h:pct(e,.03),el:'phys',sub:'plague bearer',dot:1});}
 if(whoPv('pa7')&&P.length){const [k,p]=P.sort((a,b)=>a[1].hp/a[1].max-b[1].hp/b[1].max)[0];p.fx.sense=1;}
 const j=whoPv('j5');if(j){const al=aliveE().sort((a,b)=>Object.keys(B.E[b].fx).length-Object.keys(B.E[a].fx).length);if(al[0]){const t=al[0];applyHit(t,{h:calc(14,'spirit','',t,j,'spi').v,m:calc(8,'mind','',t,j,'spi').v,el:'spirit',sub:'disciplinary verdict',dot:1});}}
 if(whoPv('dt5'))for(const k of aliveE()){const e=B.E[k];if(!e.boss&&e.hp<e.max*.15){num(k,'Pulled under','#9ab8b0');applyHit(k,{h:e.hp,el:'spirit',sub:'the door',dot:1});}}};
// the Tyrant's Undertow is now its Seq 9 card (it used to be always on)
// ---- the abilities page: passive slots ----
const _pAbil60=pAbil;pAbil=function(){let h=_pAbil60();const m=G.party.find(x=>x.id===AB)||me();if(!m||m.merc||!m.path)return h;
 const k=pasKnown(m),eq=pasOf(m),n=nPas(m),R=ROLES;
 const card=(id,from,lock)=>{const P=PASV[id],r=R[P.r];const tip=esc(`<b>${P.n}</b><div class=small style='color:${r.c}'>${r.ic} ${r.n} passive</div><div class=small>${P.d}</div>`);
  return `<div class="akc pvc ${lock?'fixed':''} ${AKDROP==='pv:'+id?'akdrop':''}" style="${from!=='pool'&&!lock?'border-color:'+r.c:''};${lock?'opacity:.45':''}" ${lock?'':`data-sk="pv:${id}" data-from="${from}"`} data-tip="${tip}"><span class="n">${P.n}</span><span class="t" style="color:${r.c}">${r.ic} ${r.n}</span><span class="c" style="color:#8d8697">Passive</span><span class="l">${lock?'Unlocks at Seq '+P.s:'Seq '+P.s}</span></div>`;};
 const slots=[0,1].map(i=>i<n?`<div class="aks" data-slot="${100+i}">${eq[i]?card(eq[i],String(100+i)):'<span class="e">drag a passive here</span>'}</div>`:'<div class="aks lock"><span class="e">passive 2 · Seq 5</span></div>').join('');
 const row=`<div style="grid-column:1/-1;margin-top:6px" class="small">Passives · always on <span style="margin-left:6px">${roleTag(m.path)}</span></div>${slots}`;
 const a='</div></div>\n <div class="box akpool"';if(h.includes(a))h=h.replace(a,row+a);
 // filter tab
 const vb=h.indexOf('<div class="v33bar"');if(vb>=0){const e=h.indexOf('</div>',vb);h=h.slice(0,e)+`<span class="opt ${ABF==='pas'?'on':''}" onclick="ABF='pas';page()">Passive <span class="small">${k.length}</span></span>`+h.slice(e);}
 // passive section inside Known
 const pool=k.filter(x=>!eq.includes(x)).map(x=>card(x,'pool')).join('')+Object.values(PASV).filter(x=>x.p===m.path&&!k.includes(x.id)).map(x=>card(x.id,'pool',1)).join('');
 const sec=ABF==='all'||ABF==='pas'?`<div style="margin-top:10px"><b style="color:#c9a24a">Passives</b><span class="small"> · ${PATHS[m.path].n} Pathway</span><div class="akgrid">${pool||'<span class="small">All equipped.</span>'}</div></div>`:'';
 if(ABF==='pas')h=h.replace('<p class="small">Everything you know is equipped.</p>','');
 const st=h.indexOf('<div class="box akpool"');if(st>=0&&sec){let d=0,i=st;const re=/<div\b|<\/div>/g;re.lastIndex=st;let mt;while((mt=re.exec(h))){if(mt[0]==='</div>'){d--;if(d===0){i=mt.index;break;}}else d++;}h=h.slice(0,i)+sec+h.slice(i);}
 return h;};
// passives ride on the ability drag-and-drop: ids "pv:<card>", slots 100 and 101
const _akMove60=akMove;akMove=function(id,to){const pv=typeof id==='string'&&id.startsWith('pv:');
 if(!pv){if(typeof to==='number'&&to>=100)return false;return _akMove60(id,to);}
 const m=G.party.find(x=>x.id===AB);if(!m)return false;const eq=pasOf(m),n=nPas(m),c=id.slice(3),from=eq.indexOf(c);
 if(to===null){if(from<0)return false;eq.splice(from,1);}
 else{let j=to>=100?to-100:-1;if(j<0||j>=n){j=eq.length<n?eq.length:0;}if(from>=0){const o=eq[j];eq[j]=c;if(o!==undefined&&from!==j)eq[from]=o;}else{if(j<eq.length)eq[j]=c;else eq.push(c);}}
 m.pas=eq.filter(Boolean).slice(0,n);AKDROP=id;save();return true;};
const _akReorder60=akReorder;akReorder=function(a,b){if(String(a).startsWith('pv:')||String(b).startsWith('pv:'))return false;return _akReorder60(a,b);};
(()=>{const st=document.createElement('style');st.textContent='.pvc{cursor:pointer}.pvc.fixed{cursor:default}';document.head.appendChild(st);})();
// ---- role tags on the pathway Index ----
const _page60=page;page=function(t){const r=_page60(t);try{if(TAB==='index'&&IDX==='paths'){const pg=$('page');if(pg)for(const [k,P] of Object.entries(PATHS))for(const h3 of pg.querySelectorAll('h3'))if(h3.textContent.startsWith(P.n+' Pathway')&&!h3.dataset.role){h3.dataset.role=1;h3.insertAdjacentHTML('beforeend',` <span style="margin-left:8px">${roleTag(k)}</span>`);}}}catch(e){}return r;};
