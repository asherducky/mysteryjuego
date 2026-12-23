// ======================= ability cooldowns: cd 2 means it is ready again two rounds later =======================
// Sequence 9 and cheap abilities have none, so there is always something to press. At Sequence 8 only control has one. After that, strong hits, control, and anything on a whole side: 2. The biggest ones: 3.
const COOLX={oceansong:0,bindspirit:0,wormtide:2};
function coolOf(id,seq){if(id in COOLX)return COOLX[id];const a=SKILLS[id],T=a.tag||'';if(seq>=9||!(a.sp>4))return 0;
 if(seq===8)return /\d Rounds|Summon/.test(T)?3:/Sleep|Turn|Daze/.test(T)?2:0;   // the first potions stay light
 if(seq<=4||a.sp>=10||/Huge|Revive|\d Rounds|Summon|Transform/.test(T))return 3;
 if(a.sp>=7||a.tg==='foes'||a.tg==='party'||/Heavy|Sleep|Turn|Daze|Bind|Freeze|Charm|Heal|Strip|Substitute|Unseen/.test(T))return 2;return 0;}
const COOLS=new Set();
for(const p in PATHS)(PATHS[p].sk||[]).forEach((L,i)=>(L||[]).forEach(id=>{const n=SKILLS[id]&&coolOf(id,9-i);if(n){SKILLS[id].cd=n;COOLS.add(id);}}));
for(const p in FORM4){const id=FORM4[p].mv;SKILLS[id].cd=id in COOLX?COOLX[id]:2;COOLS.add(id);}
const _performCd=perform;perform=function(a,tg){const p=B&&B.P[B.actor],rd=B&&B.round,go=p&&a&&!a.cdL&&!B.busy&&COOLS.has(a.id);
 if(go){p.cdn=p.cdn||{};p.cdn[a.id]=Math.max(p.cdn[a.id]||0,rd+SKILLS[a.id].cd);}return _performCd(a,tg);};
