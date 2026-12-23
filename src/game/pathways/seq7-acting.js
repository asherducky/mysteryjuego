// ---- acting methods: role-fitting goals, a big digestion boost each ----
const AE=(d,ev,n)=>({d,ev,n});
const ACTS={
 fool:[[AE('Divine for others: use Spirit Vision 4 times','skill:vision',4),AE('Solve 2 investigations','case',2)],[AE('Make foes miss you 4 times','dodge',4),AE('Perform: use Acrobatics 3 times','skill:acro',3)],[AE('Fool death: use Paper Figurine Substitute 3 times','skill:paperfig',3),AE('Win 2 fights without losing any HP','clean',2)]],
 red:[[AE('Hunt: win 3 fights in the wilds','wild',3),AE('Catch 2 foes in traps','trapped',2)],[AE('Provoke 3 times','skill:provoke',3),AE('Mock 3 foes','skill:mock',3)],[AE('Burn: throw 4 Fireballs','skill:fireball',4),AE('Win a boss fight','boss',1)]],
 vis:[[AE('Watch people: Observe 4 times','skill:observe',4),AE('Read the papers 3 times','read',3)],[AE('Read minds 3 times','skill:readmind',3),AE('Visit people 3 times','visit',3)],[AE('Treat: Soothe 3 times','skill:soothe',3),AE('Plant 3 Psychological Cues','skill:cue',3)]],
 tyrant:[[AE('Win 2 fights at sea','sea',2),AE('Work 3 day jobs','job',3)],[AE('Win 2 fights in rain or storm','wet',2),AE('Give in to Wrath 3 times','skill:fury',3)],[AE('Wander the sea: win 3 fights at sea','sea',3),AE('Call Rain twice','skill:callrain',2)]],
 dark:[[AE('Keep watch: Night Watch 3 times','skill:nightwatch',3),AE('Win 2 fights in fog','fog',2)],[AE('Sing 3 Lullabies','skill:lullaby',3),AE('Calming Verse 3 times','skill:verse',3)],[AE('Walk into 3 dreams','skill:dreaminv',3),AE('Put 4 undead to rest','undead',4)]],
 door:[[AE('Open 3 doors','skill:opendoor',3),AE('Slip through 3 walls','skill:slip',3)],[AE('Perform tricks: Flash 3 times','skill:flash',3),AE('Electric Shock 4 times','skill:spark',4)],[AE('Read the stars 3 times','skill:astro',3),AE('Use the Crystal Ball 3 times','skill:crystalball',3)]],
 error:[[AE('Steal: Pilfer 4 times','skill:pilfer',4),AE('Investigate twice','case',2)],[AE('Deceive 3 times','skill:deceive',3),AE('Silver Tongue 3 times','skill:silver',3)],[AE('Decrypt 3 times','skill:decrypt',3),AE('Solve 3 investigations','case',3)]],
 sun:[[AE('Sing the Song of Courage 3 times','skill:courage',3),AE('Sing 3 Hymns','skill:hymn',3)],[AE('Bless with Holy Water 3 times','skill:holywater',3),AE('Destroy 4 undead','undead',4)],[AE('Swear the Holy Oath 3 times','skill:holyoath',3),AE('Summon Holy Light 3 times','skill:sunlight',3)]],
 dem:[[AE('Assassinate: win 2 fights without losing HP','clean',2),AE('Land 4 Mighty Blows','skill:mightyblow',4)],[AE('Instigate 3 times','skill:instigate',3),AE('Sow Discord 3 times','skill:discord',3)],[AE('Burn with Black Flames 4 times','skill:blackflame',4),AE('Freeze 3 foes','skill:frost',3)]]
};
function actsOf(m){return m.path&&!m.merc?ACTS[m.path][9-m.seq]||[]:[];}
function actRec(m){G.acting=G.acting||{};let r=G.acting[m.id];if(!r||r.seq!==m.seq||r.path!==m.path)r=G.acting[m.id]={seq:m.seq,path:m.path,c:{},done:{}};return r;}
function actEv(m,ev,n=1){if(!m||m.merc||!m.path||!G)return;const r=actRec(m);actsOf(m).forEach((a,i)=>{if(r.done[i]||a.ev!==ev)return;r.c[i]=(r.c[i]||0)+n;if(r.c[i]>=a.n){r.done[i]=1;const d=digest(m,m.seq<=6?30:m.seq===7?25:20);setTimeout(()=>toast(`<b>${m.name} acts the part</b>: ${a.d}. Digestion +${Math.round(d)}%.`),400);}});}
function actBlock(m){const A=actsOf(m);if(!A.length)return '';const r=actRec(m);
 return `<div style="margin-top:8px"><div class="small" style="color:#c9a24a">Acting the ${seqName(m)}</div>${A.map((a,i)=>`<div class="small" style="color:${r.done[i]?'#8ff0a0':'#c8c0b8'}">${r.done[i]?'✓':'·'} ${a.d} ${r.done[i]?'':`(${Math.min(r.c[i]||0,a.n)}/${a.n})`}</div>`).join('')}</div>`;}
const _statBlock=statBlock;statBlock=m=>_statBlock(m)+actBlock(m);
for(const [fn,ev] of [['dayJob','job'],['readPapers','read']]){const o=window[fn];window[fn]=function(){const had=cdLeft(ev==='job'?'job':'read');o();if(!had)G.party.forEach(m=>actEv(m,ev));save();};}
const _resolve=resolveCase;resolveCase=function(i){G.party.forEach(m=>actEv(m,'case'));_resolve(i);};
const _visit=visit;visit=function(k){if(!cdLeft('visit:'+k))G.party.forEach(m=>actEv(m,'visit'));_visit(k);};
const _v9Win=v9Win;v9Win=function(){_v9Win();const reg=G.region,wild=['marsh','woods','jungle'].includes(B.loc.id);
 for(const p of Object.values(B.P)){const m=p.m;if(m.merc)continue;actEv(m,'win');if(reg==='sea')actEv(m,'sea');if(wild)actEv(m,'wild');if(weather!=='clear'||B.loc.foggy)actEv(m,'fog');if(weather==='rain'||weather==='storm'||weather==='fog')actEv(m,'wet');if(B.loc.boss)actEv(m,'boss');if(!p.took.hp)actEv(m,'clean');
  const und=Object.values(B.E).filter(e=>e.hp<=0&&MOBS[e.id].undead).length;if(und)actEv(m,'undead',und);}};
// ---- battle: frenzy, cue, substitute, rain, dream, decrypt ----
async function frenzyAct(k){const e=B.E[k];if(--e.fx.frenzy<=0)delete e.fx.frenzy;const others=aliveE().filter(x=>x!==k);if(!others.length)return false;const t2=rand(others),src=U[k];
 num(k,'Frenzied!',STATUS.frenzy.c);await wait(300);melee(src,U[t2],'knife');queue(t2,[{h:Math.round(e.atk*1.2),el:'phys',sub:'frenzy'}]);await wait(1000);return true;}
const _v9Round=v9Round;v9Round=function(){_v9Round();for(const [k,e] of Object.entries(B.E))if(e.fx.cue&&e.hp>0){if(--e.fx.cue<=0){delete e.fx.cue;e.fx.panic=1;num(k,'The cue fires',STATUS.cue.c);fx2({k:'pix',r:'bang',pal:{k:'#7fd0ff'},x:hd(U[k]).x,y:hd(U[k]).y-80,life:40,vy:-.4});}}};
const _custom=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='rain'){const v=playVfx('callrain',src,src,a,[k]);await wait(v.ms*.6);weather='rain';banner('Rain','#c8d0e0');await wait(v.ms*.4);p.fx.rage=Math.max(p.fx.rage||0,2);num(k,'Rage',STATUS.rage.c);return 'done';}
 if(a.custom==='dream'){const E=B.E[tg],asleep=!!E.fx.panic;const h=mkHits(a.hit,tg,k)[0];if(asleep&&h.m){h.m*=2;h.sub=(h.sub?h.sub+' ':'')+'×2 asleep';}const v=playVfx('dreaminv',src,dst,a,[tg]);at(v.impact[0],()=>{if(B&&!B.over)applyHit(tg,h);});await wait(v.ms);return 'done';}
 if(a.custom==='decrypt'){const E=B.E[tg];const v=playVfx('decrypt',src,dst,a,[tg]);await wait(v.ms);const took=Object.keys(E.fx).filter(s=>['ward','rage','enraged','sense','guard','trap'].includes(s)&&s!=='trap');for(const s of took)delete E.fx[s];E.fx.exposed=Math.max(E.fx.exposed||0,3);E.fx.revealed=Math.max(E.fx.revealed||0,3);
  num(tg,took.length?`Decoded: ${took.map(s=>STATUS[s].n).join(', ')}`:'Decoded','#e0e0a0');num(tg,'Exposed',STATUS.exposed.c);return 'done';}
 return _custom(a,k,tg,src,dst,tgs);};
