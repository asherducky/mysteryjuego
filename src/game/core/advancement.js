// ======================= formulas you fight for, and advancement you earn =======================
// ---- a Sequence 7 rogue, so every step has someone who carries its formula ----
MOBS.rogue7={...MOBS.rogue8,seq:7,hp:105,mind:95,atk:14,spd:13,rogue:7,gold:900,look:{...MOBS.rogue8.look},moves:['strike','curse','strike','pounce','conceal']};
if(typeof NEWART!=='undefined'&&NEWART.rogue8&&!NEWART.rogue7)NEWART.rogue7=NEWART.rogue8;
for(const R of Object.values(REGIONS))for(const l of R.locs)if(l.pool&&l.dz===7&&!l.boss&&!l.pool.includes('rogue7'))l.pool.push('rogue7');
// the pathways your party walks turn up more often among rogues
function roguePick(){const mine=[...new Set(G.party.filter(m=>m.path&&!m.merc).map(m=>m.path))];return mine.length&&Math.random()<.4?rand(mine):rand(PK);}
const fName=f=>`${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} formula`;
const partyNeeds=()=>G.party.filter(m=>!m.merc&&m.path&&RECIPE[m.path+(m.seq-1)]&&!G.formulas[m.path+(m.seq-1)]).map(m=>m.path+(m.seq-1));
function giveFormula(f,how){if(!f||!RECIPE[f]||G.formulas[f])return false;G.formulas[f]=1;knowPath(f.replace(/\d/g,''));save();setTimeout(()=>toast(`<b style="color:#e0c870">Formula: ${fName(f).replace(' formula','')}</b><br>${how}`),900);return true;}
// bosses: the first kill always gives a formula of their Sequence or lower down, one you need if there is one; later kills sometimes do
const BOSSF={warden:8,lostb:8,mdragon:7,pcaptain:7,bellkeeper:7,hrolf:6,gatekeeper:5,hanth:4,banprince:4,deadserpent:4};
function bossFormula(s){const need=partyNeeds().filter(f=>+f.slice(-1)>=s).sort((a,b)=>+a.slice(-1)-+b.slice(-1));if(need.length)return need[0];const un=PK.map(p=>p+s).filter(f=>RECIPE[f]&&!G.formulas[f]);return un.length?rand(un):null;}
const _victoryAdv=victory;victory=function(){const foes=B?Object.values(B.E).filter(e=>e.hp<=0).map(e=>({id:e.id,n:e.n,path:e.path})):[],bty=B&&B.loc&&B.loc.bty,first={};for(const e of foes)if(BOSSF[e.id])first[e.id]=!(G.kills[e.id]>0);
 trialWin();const r=_victoryAdv.apply(this,arguments);
 for(const e of foes){const M=MOBS[e.id];if(!M)continue;
  if(BOSSF[e.id]&&(first[e.id]||Math.random()<.15))giveFormula(bossFormula(BOSSF[e.id]),`Taken from ${e.n}.`);
  else if(M.rogue&&e.path&&!bty&&Math.random()<.22)giveFormula(e.path+(M.rogue>1?M.rogue:9),'Sewn into the lining of the rogue\'s coat.');}
 return r;};
// ---- the last of the digestion is earned: every acting goal, and one trial, per Sequence ----
const actsDone=m=>{const A=actsOf(m);if(!A.length)return true;const r=actRec(m);return A.every((a,i)=>r.done[i]);};
const digCap=m=>m&&m.path&&!m.merc&&!actsDone(m)?95:100;
const drinkCh=m=>!m.path||m.dig>=100?100:Math.round(Math.min(65,25+m.dig*.42));
const HARDER=[1,1.5,2,2,2,2],SCALES=/^(skill:|dodge|trapped|undead|wild|sea|wet|fog)/;
for(const p of PK)(ACTS[p]||[]).forEach((A,i)=>A.forEach(a=>{if(SCALES.test(a.ev)&&!a._h){a._h=1;const n=Math.ceil(a.n*HARDER[i]);if(n!==a.n){const w=new RegExp('\\b'+a.n+'\\b','g');a.d=a.d.search(w)>=0?a.d.replace(w,n):a.n===2&&/\btwice\b/.test(a.d)?a.d.replace(/\btwice\b/,n+' times'):a.d+` (${n} times)`;a.n=n;}}}));
// trials: checked when a fight is won. c: u(id) times you used a move, foes, alone, hp share left, rounds, took damage, atk used, boss, up (a foe of a higher Sequence), minds broken
const TR={fool:{8:['Win a fight without being hit once, and without using your weapon',c=>c.clean&&!c.atk],7:['Be brought below a quarter of your HP, and win with a trick: Paper Figurine Substitute or Flaming Jump',c=>c.low<.25&&(c.u('paperfig')||c.u('flamejump'))],6:['Beat a boss wearing someone else: use Thousand Faces or Faceless Step 3 times in that fight',c=>c.boss&&c.u('thousandfaces')+c.u('facelessstep')>=3]},
 red:{8:['Provoke three foes at once, and be the last one standing',c=>c.foes>=3&&(c.u('provoke')||c.u('mock'))],7:['Burn down three foes in two rounds or less',c=>c.foes>=3&&c.rounds<=2],6:['Plan it all: win against a higher Sequence, using Conspiracy',c=>c.up&&c.u('conspiracy')]},
 vis:{8:['Win a fight by breaking every mind, not one body',c=>c.minds>=c.foes],7:['Break the mind of a boss',c=>c.boss&&c.minds],6:['Win without ever lifting your weapon, against three foes',c=>c.foes>=3&&!c.atk]},
 tyrant:{8:['Win a fight in a rage, below a third of your HP',c=>c.low<.34&&c.u('fury')],7:['Win at sea in a storm or rain',c=>c.region==='sea'&&['storm','rain'].includes(c.wx)],6:['Stand alone against a foe of a higher Sequence',c=>c.alone&&c.up]},
 dark:{8:['Win a fight at the crypt or cemetery without taking damage',c=>/crypt|cemetery/.test(c.loc)&&c.clean],7:['Walk into the dreams of three foes in one fight',c=>c.u('dreaminv')>=3],6:['Lay a boss or three undead to rest with Requiem',c=>c.u('requiem')&&(c.boss||c.undead>=3)]},
 door:{8:['Win a fight using five different abilities',c=>c.kinds>=5],7:['Win a fight without being hit, against a foe of your own Sequence or higher',c=>c.clean&&c.eq],6:['Record and use three powers in one fight',c=>c.u('record')>=3]},
 error:{8:['Deceive, then win with your pockets fuller: use Deceive and Pilfer in the same fight 3 times each',c=>c.u('deceive')>=3&&c.u('pilfer')>=3],7:['Win against a boss without using your weapon',c=>c.boss&&!c.atk],6:['Take fire from a foe of a higher Sequence, and win',c=>c.up&&c.u('stolenfire')+c.u('theftstr')>=2]},
 sun:{8:['Destroy three undead in one fight',c=>c.undead>=3],7:['Win a fight at night\'s worst: under a Crimson Moon or in fog, with Holy Light',c=>['crimson','fog'].includes(c.wx)&&c.u('sunlight')],6:['Beat a boss with nobody in your party falling',c=>c.boss&&c.allUp]},
 dem:{8:['Make a foe strike its own side, and win untouched',c=>c.u('discord')&&c.clean&&c.foes>=2],7:['Kill three foes that were burning or frozen',c=>c.foes>=3&&c.u('blackflame')&&c.u('frost')],6:['Beat a boss below half your HP',c=>c.boss&&c.low<.5]},
 hermit:{8:['Win a fight using five different abilities',c=>c.kinds>=5],7:['Win a fight with spells alone, against a foe of your Sequence or higher',c=>c.eq&&!c.atk&&c.kinds>=3],6:['Empty your scrolls into a boss: 3 Scroll Barrages in one fight',c=>c.boss&&c.u('scrollbarrage')>=3]},
 para:{8:['Survive ten rounds in one fight, and win it',c=>c.rounds>=10],7:['Beat a foe of a higher Sequence with a relic\'s help',c=>c.up&&c.u('relic')],6:['Win a boss fight with two turrets built',c=>c.boss&&c.u('turret')>=2]},
 hang:{8:['Listen four times in one fight, and stay sane',c=>c.u('listen')+c.u('madwhisper')>=4&&c.mindLeft>.2],7:['Win alone, with only your shadow',c=>c.alone&&c.u('shadowsummon')],6:['Beat a boss below a third of your HP',c=>c.boss&&c.low<.34]},
 emp:{8:['Stand below a quarter of your HP, unbowed, and win',c=>c.low<.25&&c.u('unbowed')],7:['Bribe your way through a boss fight: 3 Bribes, no weapon',c=>c.boss&&!c.atk&&c.u('bribeweak')+c.u('bribecharm')>=3],6:['Corrupt, decay and distort in one fight against a higher Sequence',c=>c.up&&c.u('corrupt')&&c.u('decay')&&c.u('distortion')]},
 giant:{8:['Fight three foes alone and win',c=>c.alone&&c.foes>=3],7:['Beat a boss with your weapon only',c=>c.boss&&c.atk&&!c.kinds],6:['Guard your party through a boss fight: nobody falls',c=>c.boss&&c.allUp&&c.u('dawnarmor')]},
 death:{8:['Call spirits in a graveyard, and win',c=>/crypt|cemetery|gate|ruin/.test(c.loc)&&c.u('spiritcall')>=2],7:['Win with your own HP below a quarter, speaking for the dead',c=>c.low<.25&&c.u('channel')],6:['Raise the dead three times in a boss fight',c=>c.boss&&c.u('raisedead')>=3]},
 just:{8:['Judge a rogue Beyonder',c=>c.rogue&&c.u('jurisdiction')],7:['Break three minds in one fight',c=>c.minds>=3],6:['Pass Verdict and Sentence on a foe of a higher Sequence',c=>c.up&&c.u('verdict')&&c.u('sentence')]},
 moon:{8:['Win with a tamed beast, without using your weapon',c=>c.u('tamebeast')&&!c.atk],7:['Drink your way back: fall below a third of your HP, and win with Corrosive Claw',c=>c.low<.34&&c.u('bloodclaw')>=2],6:['Beat a boss with nobody in your party falling',c=>c.boss&&c.allUp&&c.u('profelixir')]},
 mother:{8:['Bring everyone home from a fight against three foes',c=>c.foes>=3&&c.allUp&&c.u('treatment')],7:['Win a fight with seeds alone: no weapon, three foes',c=>c.foes>=3&&!c.atk&&c.u('seedburst')>=2],6:['Beat a boss beside something you made',c=>c.boss&&c.u('crossbreed')]},
 chain:{8:['Hold it in four times, then let it all out, and win',c=>c.u('temperance')>=4&&c.u('berserk')],7:['Win alone, as a wolf',c=>c.alone&&c.u('wolfform')],6:['Stand as a Zombie against a foe of a higher Sequence',c=>c.up&&c.u('zombieform')]},
 abyss:{8:['Beat a rogue Beyonder without being hit',c=>c.rogue&&c.clean],7:['Cross three names off in one fight',c=>c.foes>=3&&c.u('serialkill')>=3],6:['Tell a foe of a higher Sequence to die, and win',c=>c.up&&c.u('worddie')>=2]},
 tower:{8:['Win a fight using four different abilities',c=>c.kinds>=4],7:['Solve a boss: 3 Ratiocinations or more in one fight',c=>c.boss&&c.u('ratiocinate')>=3],6:['Beat a foe of a higher Sequence with its own power',c=>c.up&&c.u('imitation')>=2]},
 wheel:{8:['Win a fight without being hit, without using your weapon',c=>c.clean&&!c.atk],7:['Fall below a quarter of your HP, and win anyway',c=>c.low<.25&&c.u('luckystrike')],6:['Call two calamities on a boss',c=>c.boss&&c.u('calamitycall')>=2]}};
for(const p in TR)for(const s in TR[p]){const A=ACTS[p]&&ACTS[p][9-s];if(A&&!A.some(a=>a.tr))A.push({d:TR[p][s][0],ev:'trial:'+p+s,n:1,tr:TR[p][s][1]});}
const _actBlockAdv=actBlock;actBlock=function(m){let h=_actBlockAdv(m);const A=actsOf(m),t=A.find(a=>a.tr);if(!h)return h;if(t)h=h.replace(t.d,`<b>Trial:</b> ${t.d}`);
 if(!actsDone(m))h=h.replace(/<\/div>$/,`<div class="small" style="color:#8d8697">Digestion stops at 95% until ${A.length>1?'all of these are':'this is'} done.</div></div>`);return h;};
const _performAdv=perform;perform=async function(a,tg){const p=B&&B.P[B.actor];if(p&&a){p.ids=p.ids||{};p.ids[a.id]=(p.ids[a.id]||0)+1;}return _performAdv(a,tg);};
const _applyHitAdv=applyHit;applyHit=function(k,v){const r=_applyHitAdv(k,v),p=B&&B.P[k];if(p)p.low=Math.min(p.low==null?1:p.low,p.hp/p.max);return r;};
function trialWin(){if(!B)return;const E=Object.values(B.E),P=Object.values(B.P);for(const p of P){const m=p.m;if(m.merc||!m.path||p.hp<=0)continue;const ids=p.ids||{},own=new Set(knownSkills(m));
  const c={u:id=>ids[id]||0,kinds:Object.keys(ids).filter(i=>own.has(i)).length,atk:Object.keys(ids).some(i=>i==='atk'||/^s[pt]_/.test(i)),clean:!p.took.hp,low:p.low==null?1:p.low,mindLeft:p.mind/p.mmax,rounds:B.round,foes:E.length,minds:E.filter(e=>e.mindKill).length,undead:E.filter(e=>MOBS[e.id].undead).length,rogue:E.some(e=>MOBS[e.id].rogue),
   boss:!!(B.loc.boss&&!B.loc.bty)||E.some(e=>e.boss),up:E.some(e=>e.seq<m.seq),eq:E.some(e=>e.seq<=m.seq),alone:P.length===1,allUp:P.every(q=>q.hp>0),loc:String(B.loc.id),region:G.region,wx:weather};
  for(const a of actsOf(m))if(a.tr){let ok=false;try{ok=!!a.tr(c);}catch(e){}if(ok)actEv(m,a.ev);}}}
