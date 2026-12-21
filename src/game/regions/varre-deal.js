// ===== v30: the parasite deal — Varre offers to live in your head, like the old man in Leonard's =====
function varreDeal(yes){if(G.flags.vdeal)return;G.flags.vdeal=yes?'host':'refused';
 if(yes){toast('You say yes. Something cold and patient settles behind your eyes. "Thank you, my friend. You won\'t regret it." His voice is still there when you leave the study, just quieter, and much closer.');}
 else{G.tp.varre=Math.max(0,(G.tp.varre||0)-4);toast('"Of course. Forgive an old man." He smiles, but the smile stays a moment too long.');}
 save();page();}
const _pContact30=pContact;pContact=function(){let h=_pContact30();if(CON!=='varre'||G.flags.betrayed)return h;let box='';
 if(!G.flags.vdeal&&trustOf('varre')>=2)box=`<div class="box" style="margin-top:12px;border-color:#8a6ac0"><b style="color:#c0a0ff">An offer</b>
  <p class="small">"${me()&&me().path?'You\'re a Beyonder now, and your road gets lonelier.':'You\'ve seen things ordinary people aren\'t meant to see, and you\'re walking toward more of them alone.'} I'm old. I know things, more than I've told you. Let me come with you. Not on the road: inside, where it's quiet. You'd never be alone with a problem again."</p>
  <p class="small" style="color:#9a96a4">While he's in your head: your potions digest 30% faster, and in most fights he whispers an enemy's weak point. He feeds on your Spirit at the start of every fight.</p>
  <button class="gold" onclick="varreDeal(1)">Let him in</button> <button onclick="varreDeal(0)">Refuse</button></div>`;
 else if(G.flags.vdeal==='host')box=`<div class="box" style="margin-top:12px;border-color:#8a6ac0"><b style="color:#c0a0ff">In your head</b><p class="small">He doesn't need the study any more. You hear him when it's quiet: a soft voice, very patient, always helpful.</p><p class="small" style="color:#9a96a4">Potions digest 30% faster · he points out weak points in most fights · he takes 15% of your Spirit when a fight starts</p></div>`;
 else if(G.flags.vdeal==='refused')box=`<div class="box" style="margin-top:12px"><p class="small">You refused his offer. He's as warm as ever. He watches you a little more closely.</p></div>`;
 if(!box)return h;const i=h.indexOf('</h2>');return i<0?box+h:h.slice(0,i+5)+box+h.slice(i+5);};
const _page30n=page;page=function(...a){const r=_page30n(...a);if(G&&G.met&&G.met.varre&&!G.flags.vdeal&&!G.flags.vofferN&&!G.flags.betrayed&&trustOf('varre')>=2){G.flags.vofferN=1;save();setTimeout(()=>toast('Mr. Varre sends a note: he would like a private word, at your convenience. (Connections → Mr. Varre)'),400);}return r;};
const hosting=()=>G&&G.flags&&G.flags.vdeal==='host'&&!G.flags.betrayed;
const _digest30=digest;digest=function(m,amt){return _digest30(m,hosting()&&m===me()?amt*1.3:amt);};
const _sf30=startFight;startFight=function(...a){const r=_sf30(...a);if(hosting())setTimeout(()=>{if(!B||B.over)return;const pk=Object.keys(B.P).find(k=>B.P[k].m===me());const P=pk&&B.P[pk];
  if(P&&P.sp!=null){const d=Math.max(1,Math.round((P.msp||P.sp)*.15));P.sp=Math.max(0,P.sp-d);num(pk,`−${d} Spirit`,'#8a6ac0');}
  const es=Object.keys(B.E).filter(k=>B.E[k].hp>0&&!B.E[k].boss);if(es.length&&Math.random()<.7){const k=rand(es);B.E[k].fx.exposed=Math.max(B.E[k].fx.exposed||0,2);num(k,'"There. The left side."','#c0a0ff');}},1600);return r;};
// the betrayal depends on the deal
const _cb30=checkBetrayal;checkBetrayal=function(){if(!G||G.flags.betrayed||!G.met.varre)return;const host=G.flags.vdeal==='host';
 if(!host&&trustOf('varre')<2)return;if(!G.party.some(m=>m.path&&m.seq<=6))return;
 if(!host){if(G.flags.vdeal==='refused'&&!G.flags.suspect){G.flags.betrayed=1;G.flags.raid_varre=1;const money=Math.round(G.money*.2*12)/12;G.money-=money;G.stolen={money,f:null};
   toast(`Mr. Varre is gone, and ${cash(money)} with him. Without a way inside you, that was all he could take.`);const T=REGIONS.tingen.contacts,i=T.indexOf('varre');if(i>=0)T.splice(i,1);save();return;}
  return _cb30();}
 G.flags.betrayed=1;G.flags.raid_varre=1;const M=me();
 if(G.flags.suspect){toast('The voice in your head starts to pull. You were ready: you hold on to everything, and tear him out. He leaves with nothing.');G.stolen=null;save();return;}
 const cands=Object.keys(G.formulas).filter(f=>{const s=+f.slice(-1);return G.party.some(m=>m.path&&f.startsWith(m.path)&&s<m.seq);});const f=cands.length?rand(cands):null;
 const money=Math.round(G.money*.5*12)/12;G.money-=money;if(f)delete G.formulas[f];const dig=M&&M.dig||0;if(M)M.dig=0;G.stolen={money,f};
 toast(`You wake up and the quiet in your head is gone. So is ${cash(money)}${f?`, your ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} formula`:''}, and everything you had digested. He fed on you the whole time.`);save();};

// a contact who vanished while you were on their page
const _pContact30b=pContact;pContact=function(){if(!Object.values(REGIONS).some(r=>r.contacts.includes(CON))){setTimeout(()=>page('people'),0);return '<p class="small">They are gone.</p>';}return _pContact30b();};
// ===== v31: the betrayal is a fight — Varre walks in, takes you apart, and takes what he came for =====
const _cb31=checkBetrayal;let BETRAYING=0;
function betrayReady(){if(!G||G.flags.betrayed||BETRAYING||!G.met.varre)return false;const host=G.flags.vdeal==='host';
 if(!host&&trustOf('varre')<2)return false;return G.party.some(m=>m.path&&m.seq<=6);}
checkBetrayal=function(){if(!betrayReady())return;if(G.flags.suspect)return _cb31();if(B&&!B.over)return;
 BETRAYING=1;setTimeout(()=>{if(B&&!B.over){BETRAYING=0;return;}
  toast(G.flags.vdeal==='host'?'The quiet in your head starts to laugh. Then it steps out of you, and it is wearing Mr. Varre\'s face.':'Mr. Varre is waiting in your room. "Don\'t be alarmed, my friend. This won\'t take long."');
  startFight({id:'betrayal',n:'Mr. Varre',boss:['varre'],scene:'chapel',dz:4,betray:1});setMode('battle');
  if(B)for(const E of Object.values(B.E)){E.atk=Math.round(E.atk*3);E.mmax=E.mind=E.mind*2;}render();},400);};
const _applyHit31=applyHit;applyHit=function(k,v){if(B&&B.loc&&B.loc.betray&&v&&!isFoe(k)){const P=B.P[k];if(P){v={...v};if(v.h)v.h=Math.min(v.h,Math.max(0,P.hp-1));if(v.m)v.m=Math.min(v.m,Math.max(0,(P.mind||0)-1));}}return _applyHit31(k,v);};
const VLINES=['"Don\'t struggle. You\'ll only tire yourself."','"You were such good company, you know."','"Thank you for keeping it all warm for me."'];
const _v9Round31=v9Round;v9Round=function(){_v9Round31();if(!B||B.over||!B.loc||!B.loc.betray)return;const vk=Object.keys(B.E)[0];
 if(B.round<=3&&vk)num(vk,VLINES[B.round-1],'#c0a0ff');
 if(B.round>=4||aliveP().every(k=>B.P[k].hp<=Math.max(2,B.P[k].max*.1))){B.over='betray';if(vk){num(vk,'"There. That\'s everything."','#ffe080');fxAura(U[vk],'#8a6ac0',900);}
  setTimeout(()=>{_cb31();BETRAYING=0;G.inFight=0;FIGHT_END=Date.now();setMode('page');page('explore');},2200);}};

