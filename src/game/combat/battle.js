// ======================= BATTLE =======================
let B=null;
function rollWeather(R,loc){if(NEXTWX){const w=NEXTWX;NEXTWX=null;return w;}let r=Math.random()*100;const w={...R.weather};if(loc.foggy)w.fog=(w.fog||0)+14;for(const [k,c] of Object.entries(w)){if(r<c)return k;r-=c;}return 'clear';}
// ---- how many foes: [chance of one, of two, of three]. A place above your party's Sequence sends fewer ----
const aboveUs=loc=>loc.dz!=null&&loc.dz<partySeq();
function groupOdds(loc){const [a,b]=loc.cnt,n=actP().length;if(a===b||loc.ex)return [1,2,3].map(k=>k>=a&&k<=b?1/(b-a+1):0);
 if(aboveUs(loc))return n>=3?[.45,.45,.1]:[.65,.35,0];if(n>=3)return a>=2?[.15,.45,.4]:[.2,.5,.3];return [1,2,3].map(k=>k>=a&&k<=b?1/(b-a+1):0);}
function groupSize(loc){let r=Math.random();const o=groupOdds(loc);for(let i=0;i<3;i++){r-=o[i];if(r<0)return i+1;}return loc.cnt[1];}
function startFight(locId){
 const R=REGIONS[G.region],loc=typeof locId==='object'?locId:R.locs.find(l=>l.id===locId);weather=rollWeather(R,loc);SCENE=loc.scene||'street';
 let list=loc.boss?[...loc.boss]:Array.from({length:groupSize(loc)},()=>rand(loc.pool));
 if(!loc.boss)list.forEach((m,i)=>{for(let n=0;n<3&&list.indexOf(list[i])<i;n++)list[i]=rand(loc.pool);}); // a group is rarely the same creature twice
 const lone=!loc.boss&&!loc.ex&&list.length===1&&loc.cnt[1]>1&&actP().length>=3&&!aboveUs(loc);
 const wm=loc.wmob&&loc.wmob[weather];if(wm)list[list.length-1]=wm;list=v9Extra(list,loc);
 for(const k in U)delete U[k];FX2.length=0;
 B={loc,round:0,order:[],oi:-1,actor:null,sel:null,ai:0,busy:false,over:null,target:null,P:{},E:{},nums:[],loot:{money:0,mats:{},items:[]},hover:null};
 actP().forEach((m,i)=>{const d=derived(m);U[m.id]=partyUnit(m,i);B.P[m.id]={...d,m,hp:d.hp,max:d.hp,mind:d.mind,mmax:d.mind,sp:d.sp,msp:d.sp,fx:{},used:{},took:{},seq:seqOf(m),art:m.art&&ITEMS[m.art]};});
 const slots=[[690,506],[820,516],[950,502]];
 list.forEach((id,i)=>{const M=MOBS[id],key='e'+i;G.seen[id]=1;let n=M.n,path=null,look={...M.look};
  if(M.rogue){path=loc.roguePath||roguePick();n=`Rogue ${PATHS[path].seq[M.rogue>1?9-M.rogue:0]}`;look.eye=PATHS[path].eye;look.coat=rand(COATS2);}
  U[key]=Object.assign({x:slots[i][0],y:slots[i][1],flip:1,key},look);sizeUnit(U[key]);
  const N=foeNums(M,R,Object.keys(B.P).length);B.E[key]={id,n,path,seq:M.seq,hp:N.hp,max:N.hp,mind:N.mind,mmax:N.mind,atk:N.atk,spd:M.spd,boss:M.boss,dodge:M.dodge||0,moves:[...M.moves],fx:{},q:[rand(M.moves),rand(M.moves)]};});
 // alone against a full party, at your own level: a stronger one, and it drops more
 if(lone&&list.length===1){const e=B.E.e0;e.n='Lone '+e.n;e.max=e.hp=Math.round(e.max*1.4);e.mmax=e.mind=Math.round(e.mmax*1.4);e.atk=Math.round(e.atk*11.5)/10;B.lone=1;}
 // two or more foes: shrink the big ones until the row fits under the name cards, then share out the space by width
 {const es=Object.keys(B.E),n=es.length,big=es.filter(k=>U[k].redraw);if(n>1&&big.length){const mw=n===2?300:250;
  for(const k of big){const g=sprite(U[k],0),h=g.d.h+g.d.lift;U[k].px=[6,5,4].find(p=>g.d.w*p<=mw&&h*p<=290)||4;sizeUnit(U[k]);}
  const w=es.map(k=>U[k].ww||48),L=n===2?500:450,R=W-12,free=R-L-2*w.reduce((a,b)=>a+b,0),gap=Math.min(40,free/(n-1));let x=free>0?L+(free-gap*(n-1))*.6:L;
  if(big.some(k=>U[k].px<6||U[k].ww>90))es.forEach((k,i)=>{U[k].x=Math.round((x+w[i])/6)*6;U[k].y=492+i*12;x+=2*w[i]+gap;});}}
 {const es=Object.keys(B.E),u=es.length===1&&U[es[0]];if(u&&u.redraw&&!u.px){const g=sprite(u,0),h=g.d.h+(g.d.lift||0);if(!u.px&&h*PX>420){u.px=h*5<=420?5:4;sizeUnit(u);}} // alone and very tall: small enough that the enemy panel does not cover its face
  if(u&&u.redraw){const w=sprite(u,0).n.width*(u.px||PX)/2;if(w>150)u.x=Math.round(Math.max(u.x,Math.min(810,W-14-w))/6)*6;}}
 if(Object.values(B.P).some(p=>p.art&&p.art.passive==='revealall'))for(const e of Object.values(B.E))e.fx.revealed=2;
 B.target='e0';setMode('battle');
 banner(`${loc.n}${weather!=='clear'?` · ${WEATHER[weather].n}`:''}`,weather==='crimson'?'#ff5060':weather==='clear'?'#c9a24a':'#c8d0e0');
 newRound();
}
const aliveE=()=>Object.keys(B.E).filter(k=>B.E[k].hp>0&&!B.E[k].gone);
const aliveP=()=>Object.keys(B.P).filter(k=>B.P[k].hp>0);
const isFoe=k=>!!(B&&B.E[k]);
const ST=k=>isFoe(k)?B.E[k]:B&&B.P[k];
const NM=k=>isFoe(k)?B.E[k].n:B.P[k].m.name;
function newRound(){B.round++;B.order=[...aliveP(),...aliveE()].map(k=>[k,ST(k).spd+Math.random()*4]).sort((a,b)=>b[1]-a[1]).map(a=>a[0]);B.order=bossTwice(B.order);B.oi=-1;nextTurn();}
// Seq 6-5 bosses act twice a round: a second turn halfway through the order
function bossTwice(o){const out=[...o];for(const k of o){const e=B.E[k];if(e&&e.boss&&e.seq<=6){const i=out.indexOf(k);const j=(i+Math.ceil(o.length/2))%out.length;out.splice(j===i?out.length:j,0,k);}}return out;}
async function nextTurn(){
 if(B.over)return;B.actor=null;B.sel=null;
 for(;;){B.oi++;if(B.oi>=B.order.length)return endRound();
  const k=B.order[B.oi],st=ST(k);if(!st||st.hp<=0||st.gone)continue;
  if(st.fx.panic&&(st.boss||isFoe(k)&&st.seq<=4)&&(st._ctrl||0)>=B.round){delete st.fx.panic;num(k,'Resists','#e8e2d4');}
  if(st.fx.panic){if(st.boss||isFoe(k)&&st.seq<=4)st._ctrl=B.round+1;if(--st.fx.panic<=0)delete st.fx.panic;num(k,isFoe(k)?'Skips turn':'Panicked','#c8a0ff');if(isFoe(k))fxZzz(U[k]);render();await wait(650);continue;}
  if(isFoe(k)){B.busy=true;render();await enemyAct(k);B.busy=false;if(checkEnd())return;continue;}
  B.actor=k;B.ai=0;B.busy=false;if(!aliveE().includes(B.target))B.target=aliveE()[0];render();return;}
}
function endRound(){v9Round();
 for(const p of Object.values(B.P))if(p.hp>0)p.sp=Math.min(p.msp,p.sp+3);
 for(const e of [...Object.values(B.E),...Object.values(B.P)])for(const s of ['revealed','exposed','blind','taunt','rage'])if(e.fx[s]&&--e.fx[s]<=0)delete e.fx[s];
 newRound();
}
function checkEnd(){if(!B||B.over)return true;
 for(const k of aliveE())if(B.E[k].mind<=0&&B.E[k].mmax>0){const e=B.E[k];e.mind=1;applyHit(k,{m:9999});e.hp=Math.min(e.hp,0);} // drained, not struck: the mind still goes out
 if(!aliveE().length){B.over='win';victory();return true;}if(!aliveP().length){B.over='lose';defeat();return true;}return false;}
function num(k,txt,col,sub,big){const u=U[k];if(!u)return;const h=head(u);B.nums.push({x:h.x+(Math.random()-.5)*30,y:h.y-10,txt,col,sub,life:70,big});}
function hitChance(base,kind,tg,src){let c=base+(src&&B.P[src]?B.P[src].accB:0);
 if(weather==='fog')c-=kind==='gun'?25:15;if(weather==='rain'&&kind==='gun')c-=20;if(weather==='storm'&&kind==='gun')c-=25;
 if(isFoe(tg)&&B.E[tg].fx.revealed)c+=15;if(src&&B.P[src]&&B.P[src].fx.unlucky)c-=25;if(isFoe(tg)&&B.E[tg].dodge)c-=B.E[tg].dodge;return Math.max(5,Math.min(100,c));}
const roll=c=>Math.random()*100<c;
// Body moves add your strength, Spirit moves multiply by your Spirit, whatever the damage looks like when it lands.
// hit.w is how much of your strength one hit carries (set in cooldowns.js): a flurry shares it out, a move with a cooldown gets more
let HITW=1;
const calcHit=(h,mul,tg,k)=>{HITW=h.w||1;try{return calc(h.base*mul,h.el,'',tg,k,h.sc);}finally{HITW=1;}};
function calc(base,el,kind,tg,src,scale){let v=base;const sub=[];const S=src&&B.P[src];
 if(S){if(el==='phys')v=scale==='spi'?v*S.spiM+S.dmgB*HITW:v+(S.phyB*(scale==='phy'?1.5:1)+S.dmgB)*HITW;else v*=S.spiM;v*=S.pow||1;if(S.fx.rage){v*=1.3;sub.push('+30% rage');}}
 if(el==='phys'&&weather==='rain'&&(kind==='blade'||kind==='blunt')){v*=1.2;sub.push('+20% rain');}
 if(el==='mind'&&weather==='fog'){v*=1.3;sub.push('+30% fog');}
 if(weather==='storm'){v*=1.15;sub.push('+15% storm');}
 if(src&&isFoe(src)&&weather==='crimson'){v*=1.25;sub.push('+25% moon');}
 if(src&&isFoe(src)&&B.E[src].fx.enraged){v*=1.3;sub.push('+30% rage');}
 const T=ST(tg);if(T.fx.exposed){v*=1.25;sub.push('+25% exposed');}if(T.fx.guard&&el==='phys'){v*=.5;sub.push('−50% guard');}
 if(B.P[tg]){const d=el==='phys'?T.defP:T.defM;if(d>.01){v*=1-d;sub.push(`−${Math.round(d*100)}% ${el==='phys'?'END':'MND'}`);}}
 return {v:Math.max(1,Math.round(v)),sub:sub.join(' ')};}
function queue(tg,vals){U[tg]._dmgQ=[...vals];}
function hurtHook(u,d,col){const q=u._dmgQ;const v=q&&q.length?q.shift():null;if(v===null)return;applyHit(u.key,v);}
// the artifact or accessory someone wears that has this passive, if any
const wears=(st,p)=>st.m&&[st.m.art,st.m.acc].find(i=>i&&ITEMS[i]&&ITEMS[i].passive===p);
// foes with their own rules for being hit and for dying. They live here, inside the one function every hit ends in, so no follow-up hit can go round them
const FOERULE={};
function applyHit(k,v){
 const st=ST(k);if(!st||!B)return;
 if(v.h&&st.fx.subst&&!isFoe(k)){delete st.fx.subst;const u=U[k],b=bodyOf(u);num(k,'Paper figurine','#f4efe4');fx2({k:'ghostcopy',u,x:u.x,y:u.y,life:20});for(let i=0;i<12;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*5,vy:-2-Math.random()*3,life:34,col:'#f4efe4',s:3});return;}
 if(v.txt){num(k,v.txt,'#9a96a4');render();return;}
 if(st.fx.ward&&v.h){const a=Math.min(st.fx.ward,v.h);st.fx.ward-=a;v.h-=a;if(!st.fx.ward)delete st.fx.ward;if(a)num(k,'Ward −'+a,'#c4ecff');}
 const own=isFoe(k)&&FOERULE[st.id];if(own&&own.hit(k,st,v))return;
 if(v.h){st.hp=Math.max(0,st.hp-v.h);U[k].hurt=16;num(k,String(v.h),EL[v.el||'phys'],v.sub,1);if(st.fx.guard)delete st.fx.guard;if(st.took)st.took.hp=1;}
 if(v.m){st.mind=Math.max(0,st.mind-v.m);if(!v.h)U[k].hurt=10;num(k,String(v.m),EL.mind,v.h?'':v.sub,!v.h);if(st.took)st.took.mind=1;}
 if(own&&(st.hp<=0||st.mind<=0)&&own.fall(k,st)){render();return;}
 if(st.hp<=0&&!isFoe(k)&&wears(st,'lastbreath')&&!st.usedLB){st.usedLB=1;st.hp=1;num(k,({templelamp:'The lamp gutters, and holds',moonfig:'The paper figurine tears'})[wears(st,'lastbreath')]||'Held at 1 HP','#e0e0ff');}
 if(st.hp<=0){if(isFoe(k)){st.gone=1;U[k].dying=1;}else U[k].down=1;}
 else if(st.mind<=0){if(wears(st,'lucid')){st.mind=1;num(k,'Clear-headed','#e0d090');}else if(isFoe(k)||!st.m||!st.m.path){if(isFoe(k)){st.gone=1;st.mindKill=1;}st.hp=0;st.mind=0;U[k].dying=1;num(k,'Mind Shattered!','#ff3060');shakeT=10;}else{st.breaks=(st.breaks||0)+1;if(st.breaks>=2){st.hp=0;st.mind=0;U[k].dying=1;num(k,'Lost Control!','#ff3060');shakeT=12;flash=.3;flashCol='120,0,40';}
  else{st.brokeR=B.round;st.fx.panic=2;st.fx.exposed=Math.max(st.fx.exposed||0,3);st.sp=Math.floor(st.sp/2);st.mind=Math.round(st.mmax*.25);num(k,'Mind Broken!',EL.mind);setTimeout(()=>num(k,'Exposed · half Spirit lost','#ff8090'),500);}}}
 if(isFoe(k)&&st.boss&&!st.fx.enraged&&st.hp>0&&st.hp<st.max/2){st.fx.enraged=1;st.moves.push('smash','roar');banner(`${st.n} loses all control!`,'#ff3040');shakeT=20;fxAura(U[k],'#ff4020',1600);}
 if(!B.over&&(!aliveE().length||!aliveP().length))endWatch();
 render();
}
const ATKSP=.1; // a basic attack gives back this share of your Spirit
function actorSkills(){const m=B.P[B.actor].m;return skillsOf(m).map(s=>s==='atk'?{...ITEMS[m.weapon],id:'atk',w:m.weapon,sp:0,tg:'foe',d:itemDesc(m.weapon)+(B.P[B.actor].msp?` · restores ${Math.round(ATKSP*100)}% Spirit`:'')}:{id:s,...SKILLS[s]});}
function pickSkill(i){if(!B||B.busy||B.over||!B.actor)return;const a=actorSkills()[i];if(!a||B.P[B.actor].sp<a.sp)return;
 if(a.tg==='self'||a.tg==='foes'||a.tg==='party'){B.ai=i;return perform(a,a.tg==='foes'?(aliveE().includes(B.target)?B.target:aliveE()[0]):B.actor);}
 const list=a.tg==='ally'?aliveP():aliveE();const start=a.tg==='ally'?list.indexOf(B.actor):list.indexOf(B.target);
 B.sel={a,list,i:Math.max(0,start)};B.ai=i;render();}
function moveSel(d){if(!B.sel)return;B.sel.i=(B.sel.i+d+B.sel.list.length)%B.sel.list.length;render();}
function confirmSel(k){if(!B.sel)return;const tg=k||B.sel.list[B.sel.i];const a=B.sel.a;B.sel=null;if(isFoe(tg))B.target=tg;perform(a,tg);}
function mkHits(h,tg,k){return Array.from({length:h.n||1},()=>{if(!roll(hitChance(h.acc,h.el==='phys'?'blade':'mind',tg,k)))return {txt:h.el==='phys'?'Miss':'Resisted'};const c=calcHit(h,1,tg,k);return h.el==='mind'?{m:c.v,sub:c.sub}:{h:c.v,el:h.el,sub:c.sub};});}

