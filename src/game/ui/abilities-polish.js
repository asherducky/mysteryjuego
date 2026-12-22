// ===== v36: ability card polish, Guard from Endurance, Flee from Speed =====
(function(){const s=document.createElement('style');s.textContent=`.akgrid{gap:14px!important}.noanim .akc:not(.akdrop){animation:none}.akc.fixed{cursor:help}`;document.head.appendChild(s);})();
// Guard: base 50%, better the more your Endurance beats the attacker's strength (25%–80%)
const foeStr=k=>{const E=B&&B.E&&B.E[k];return E&&MOBS[E.id]&&!MOBS[E.id].raw?MOBS[E.id].atk*.6:5;};
function guardPct(m,src){const end=statsOf(m).end||0;const str=src!=null?foeStr(src):6;return Math.max(.25,Math.min(.8,.5+(end-str)*.04));}
const _calc36=calc;calc=function(base,el,kind,tg,src,scale){const r=_calc36(base,el,kind,tg,src,scale);const T=ST(tg);
 if(T&&T.fx&&T.fx.guard&&el==='phys'&&B.P[tg]){const g=guardPct(B.P[tg].m,src);r.v=Math.max(1,Math.round(r.v/.5*(1-g)));r.sub=(r.sub||'').replace('−50% guard',`−${Math.round(g*100)}% guard`);}return r;};
// Flee: your Speed against the foes' average Speed
function fleeCh(p){const es=aliveE();if(!es.length)return 90;const avg=es.reduce((a,k)=>a+(B.E[k].spd||0),0)/es.length;return Math.max(10,Math.min(90,50+((p.spd||0)-avg)*4-(es.length-1)*6));}
Object.assign(SKILLS.guard,{d:'Next physical hit is reduced: 50%, more if your Endurance beats the attacker\'s strength, less if not (25–80%). +6 Mind'});
Object.assign(SKILLS.flee,{d:'Run for it. The odds depend on your Speed against the foes\' average Speed; each extra foe makes it harder. Fails against bosses'});
const _actorSkills36=actorSkills;actorSkills=function(){const r=_actorSkills36();const p=B.P[B.actor];if(!p)return r;
 return r.map(a=>a.id==='flee'?{...a,d:a.d+`<br><span style='color:#e8e2d4'>Now: ${Math.round(fleeCh(p))}% chance</span>`}:a.id==='guard'?{...a,d:a.d+`<br><span style='color:#e8e2d4'>Your Endurance ${statsOf(p.m).end}: about ${Math.round(guardPct(p.m,aliveE()[0])*100)}% against ${B.E[aliveE()[0]]?B.E[aliveE()[0]].n:'them'}</span>`}:a);};
// ability page: tooltips on the built-in cards, no replayed entrance animation
let AKNOANIM=false;
const _akMove36=akMove;akMove=function(...a){const r=_akMove36(...a);if(r)AKNOANIM=true;return r;};
const _pAbil36=pAbil;pAbil=function(){let h=_pAbil36();const m=G.party.find(x=>x.id===AB)||me();const s=statsOf(m),d=derived(m),spec=SPEC[m.weapon];
 const tip=(name,html)=>{h=h.replace(new RegExp(`<div class="akc fixed">((?:(?!<div class="akc).)*?<span class="n">${name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}</span>)`,'s'),(a0,inner)=>`<div class="akc fixed" data-tip="${esc(html)}">${inner}`);};
 tip(ITEMS[m.weapon].n,itemTip(m.weapon));
 if(spec&&SKILLS[spec])tip(SKILLS[spec].n,`<b>${SKILLS[spec].n}</b><div class=small style='color:#c9a24a'>${SKILLS[spec].tag}</div><div class=small>${SKILLS[spec].d}</div>${SKILLS[spec].cd?`<div class=small>Cooldown ${SKILLS[spec].cd} rounds</div>`:''}<div class=small style='color:#e0c870'>${wmText(m)}</div><div class=small>1: the special · 2: +10% damage · 3: special a round sooner</div>`);
 tip('Guard',`<b>Guard</b><div class=small style='color:#c9a24a'>Defend · free</div><div class=small>${SKILLS.guard.d}</div><div class=small style='color:#e8e2d4'>Your Endurance: ${s.end} · about ${Math.round(Math.max(.25,Math.min(.8,.5+(s.end-6)*.04))*100)}% against an average foe</div>`);
 tip('Flee',`<b>Flee</b><div class=small style='color:#c9a24a'>Escape · free</div><div class=small>${SKILLS.flee.d}</div><div class=small style='color:#e8e2d4'>Your turn speed: ${d.spd}</div>`);
 if(AKNOANIM){h=h.replace('<div class="box"><b>Equipped</b>','<div class="noanim"><div class="box"><b>Equipped</b>')+'</div>';AKNOANIM=false;}
 return h;};

// ===== v37: slots keep their position, Known cards can be reordered =====
// m.slots stays the compact list everything else reads; m.slotPos keeps where each card sits (gaps allowed)
const _slotsOf37=slotsOf;slotsOf=function(m){const r=_slotsOf37(m);if(!m||m.merc)return r;const n=nSlots(m);
 let P=(m.slotPos||r.slice()).slice(0,n).map(x=>x&&r.includes(x)?x:null);while(P.length<n)P.push(null);
 for(const s of r)if(!P.includes(s)){const e=P.indexOf(null);if(e>=0)P[e]=s;}
 m.slotPos=P;m.slots=P.filter(Boolean);return m.slots;};
function akReorder(id,before){const m=G.party.find(x=>x.id===AB);if(!m||id===before)return false;const all=knownSkills(m);
 let K=(m.kOrder||[]).filter(x=>all.includes(x));for(const s of all)if(!K.includes(s))K.push(s);
 K=K.filter(x=>x!==id);const i=K.indexOf(before);K.splice(i<0?K.length:i,0,id);m.kOrder=K;AKDROP=id;save();return true;}
(function(){const s=document.createElement('style');s.textContent=`.akc.hot{border-color:#7ab4e8;box-shadow:-6px 0 0 -2px #7ab4e8;transform:translateX(6px)}`;document.head.appendChild(s);})();

