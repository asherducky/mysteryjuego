// ---------- battle hooks ----------
function v9Extra(list,loc){for(const m of G.party){const it=m.art&&ITEMS[m.art];if(it&&it.extraFoe&&list.length<3&&!loc.boss&&Math.random()<it.extraFoe[1])list.push(it.extraFoe[0]);}
 for(const id of list){const M=MOBS[id];if(M.rogue);}return list;}
function v9Round(){if(!B)return;for(const [k,p] of Object.entries(B.P)){if(p.hp<=0)continue;const pa=p.art&&p.art.passive;
 if(pa==='regen'){const g3=Math.max(1,Math.round(p.max*.07)),l1=Math.max(1,Math.round(p.max*.02));p.hp=Math.min(p.max,p.hp+g3);num(k,'+'+g3,EL.heal,'Green Essence');setTimeout(()=>{if(B&&!B.over&&p.hp>1){p.hp=Math.max(1,p.hp-l1);num(k,'-'+l1,EL.phys,'mosquitoes');}},300);}
 if(pa==='heat'){const h2=Math.max(1,Math.round(p.mmax*.05));p.mind=Math.max(1,p.mind-h2);num(k,'-'+h2,EL.mind,'heat');for(const e of aliveE())if(MOBS[B.E[e].id].undead){applyHit(e,{h:Math.max(1,Math.round(B.E[e].max*.06)),el:'spirit',sub:'holy aura'});}}}
 for(const e of Object.values(B.E))if(e.fx.unlucky&&--e.fx.unlucky<=0)delete e.fx.unlucky;for(const p of Object.values(B.P))if(p.fx.unlucky&&--p.fx.unlucky<=0)delete p.fx.unlucky;}
function v9Win(){for(const e of Object.values(B.E))if(e.hp<=0&&!e.fled){G.kills[e.id]=(G.kills[e.id]||0)+1;if(e.path)knowPath(e.path);}
 for(const i of B.loot.items)G.ki[i]=1;
 if(Object.values(B.P).some(p=>p.art&&p.art.passive==='thief')){const x=B.loot.money*.5;B.loot.money+=x;G.money+=x;}
 if(Object.values(B.P).some(p=>p.art&&p.art.passive==='lucky')){for(const k in B.loot.mats)if(Math.random()<.25){B.loot.mats[k]++;addMat(k);}}
 const ready=Object.keys(G.q).filter(id=>G.q[id].st==='active'&&qDone(id)&&!G.q[id].told);for(const id of ready){G.q[id].told=1;setTimeout(()=>toast(`Quest ready to turn in: ${QUESTS[id].n}`),1500);}}
// derived stats: sea cufflink, crimson bracelet, Tinder locks a slot
const _derived=derived;derived=function(m){const d=_derived(m);const a=m.art&&ITEMS[m.art];if(a&&a.passive==='sea'){if(G.region==='sea')d.spd+=3;else d.spd-=1;}return d;};
const _slotsOf=slotsOf;slotsOf=function(m){const s=_slotsOf(m);if(m.art==='tinder'&&s.length>3){m.slots=s.slice(0,3);return m.slots;}return s;};
async function customMove(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='travel'){const v=playVfx('travel',src,src,a,[k]);await wait(v.ms);B.over='fled';setMode('page');toast('You step out through the spirit world.');page('explore');return 'end';}
 if(a.custom==='wine'){p.wine=(p.wine||0)+1;const v=playVfx('wine',src,src,a,[k]);await wait(v.ms);p.sp=Math.min(p.msp,p.sp+8);const w1=Math.round(p.mmax*.25);p.mind=Math.min(p.mmax,p.mind+w1);num(k,'+8',EL.spirit,'Spirit');num(k,'+'+w1,EL.mind,'Mind');
  if(p.wine===2){p.spd=Math.round(p.spd*.6);num(k,'Drunk: −40% Speed','#e8a49a');}return 'done';}
 if(a.custom==='steal'){const E=B.E[tg];const v=playVfx('steal',src,dst,a,[tg]);await wait(v.ms);const took=Object.keys(E.fx).filter(s=>['ward','rage','enraged','sense','guard'].includes(s));
  for(const s of took)delete E.fx[s];p.fx.rage=Math.max(p.fx.rage||0,2);num(tg,took.length?`Stolen: ${took.map(s=>STATUS[s].n).join(', ')}`:'Nothing to steal','#ff9040');num(k,'Rage','#ff5040');return 'done';}
 if(a.custom==='hungergraze'){const fed=Object.values(B.E).some(e=>e.hp<=0);if(!fed){const c6=Math.max(1,Math.round(p.max*.12));p.hp=Math.max(1,p.hp-c6);num(k,'-'+c6,EL.phys,'it feeds on you');}
  const hits=mkHits(a.hit,tg,k);const v=playVfx('graze',src,dst,a,[tg]);at(v.impact[0],()=>{if(!B||B.over)return;applyHit(tg,hits[0]);const g=hits[0].m||0;if(g){p.hp=Math.min(p.max,p.hp+Math.ceil(g/2));num(k,'+'+Math.ceil(g/2),EL.heal,'soul');}});await wait(v.ms);return 'done';}
 if(a.custom==='holy'){
  const v=playVfx(a.vfx,src,dst,a,tgs);const times=v.impact||[v.ms*.6];tgs.forEach((t2,i)=>{const h=mkHits(a.hit,t2,k)[0];if(h.h&&MOBS[B.E[t2].id].undead){h.h*=2;h.sub=(h.sub?h.sub+' ':'')+'×2 undead';}at(times[0]+i*80,()=>{if(B&&!B.over)applyHit(t2,h);});});await wait(v.ms);return 'done';}
 if(a.custom==='misfortune'){const v=playVfx('misfortune',src,dst,a,tgs);await wait(v.ms);for(const t2 of tgs){B.E[t2].fx.unlucky=2;num(t2,'Unlucky',STATUS.unlucky.c);}p.fx.unlucky=1;num(k,'Unlucky too',STATUS.unlucky.c);return 'done';}
 if(a.custom==='pacify'){if(Math.random()<.3){p.fx.panic=1;setTimeout(()=>num(k,'Pacified too',STATUS.panic.c),1200);}return null;}
 return null;}
async function weaponFx(Wp,src,dst,k,tg){const q=()=>{const v=U[tg]&&U[tg]._dmgQ;if(B&&!B.over&&v&&v.length)applyHit(tg,v.shift());};
 if(Wp.fx==='axe'){playVfx('axe',src,dst);at(330,q);await wait(1150);const E=B.E[tg];if(!E||E.hp<=0)return;
  if(Math.random()<.15){E.fx.panic=1;num(tg,'Numbed',STATUS.panic.c);}
  if(Math.random()<(weather==='storm'?.5:.05)){playVfx('axebolt',src,dst);await wait(600);applyHit(tg,{h:calc(10,'spirit','',tg,k).v,el:'spirit',sub:'lightning'});await wait(300);}return;}
 if(Wp.fx==='knell'){playVfx('knell',src,dst);at(800,q);at(860,q);at(920,q);await wait(1300);const E=B.E[tg];if(E&&E.hp>0){E.fx.exposed=Math.max(E.fx.exposed||0,1);num(tg,'Weak point',STATUS.exposed.c);}return;}
 if(Wp.fx==='gun'){revolver(src,dst);await wait(1150);}else{melee(src,dst,Wp.fx);await wait(1000);}}
// enemies: unlucky lowers their hit

