// ======================= buffs and debuffs worth a turn =======================
// A status loses a round at the end of the round it was cast in, so "1 round" was often over before anyone could use it.
// Moves that deal no damage get one round more (Revealed: at least 3). Riders on attacks stay as they were.
const SUPNAME={exposed:'Exposed',revealed:'Revealed',blind:'Blinded',weak:'Weakened',rage:'Rage'};
const supLonger=(k,v)=>k==='revealed'?Math.max(3,v+1):k==='weak'?Math.max(v,Math.min(3,v+1)):v+1;
for(const p in PATHS)for(const id of (PATHS[p].sk||[]).flat()){const a=SKILLS[id];if(!a||a.hit||a._sup)continue;a._sup=1;
 for(const f of ['st','also'])if(a[f]&&SUPNAME[a[f].k])a[f]={...a[f],v:supLonger(a[f].k,a[f].v)};}
SKILLS.illusion2.sp=5;SKILLS.illusion2.st={k:'blind',v:3};   // the same bargain as Door's Flash
// the words say what the numbers do
for(const [id,ls] of Object.entries({
 track:[['Exposed 2','Exposed 3']],observe:[['weak point exposed','Revealed 3, Exposed 2']],weakspot:[['Exposed 2','Exposed 3']],pry:[['Exposed 1','Exposed 2'],['Revealed 3','Revealed 4']],
 crystalball:[['Revealed 2, Exposed 1','Revealed 3, Exposed 2']],undeadlore:[['Revealed 2, Exposed 2','Revealed 3, Exposed 3']],recognize:[['Revealed 3, Exposed 2','Revealed 4, Exposed 3']],deathmark:[['Exposed 3, Weakened 2','Exposed 4, Weakened 3']],
 disarm:[['exposed 1','Exposed 2']],nightwatch:[['Revealed 1','Revealed 3']],darkvision:[['Revealed 3','Revealed 4']],recall:[['Revealed 2','Revealed 3']],aurasense:[['Revealed 2','Revealed 3']],superobs:[['Revealed 3','Revealed 4']],
 vision:[['See its next moves · +15% hit on it','Revealed 3: see its next moves, and your party hits it more often and 15% harder']],
 illusion2:[['Blinded 1','Blinded 3']],flash:[['Blinded 2','Blinded 3']],interfere:[['Blinded 2','Blinded 3']],stormwall:[['Blinded 1','Blinded 2']],
 eloquence:[['Weakened 2','Weakened 3']],bribeweak:[['Weakened 2','Weakened 3']],order:[['Weakened 1','Weakened 2']],conspiracy:[['Exposed 2, Revealed 2','Exposed 3, Revealed 3']],weakinv:[['revealed 2','Revealed 3']],rageroar:[['Weakened 1','Weakened 2'],['Rage 2','Rage 3']],beastgaze:[['Weakened 1','Weakened 2']],analysis:[['Weakened 2','Weakened 3']],
 slowpress:[['exposed 2','Exposed 3']],swampcall:[['exposed 2','Exposed 3']],decrypt:[['Exposed 2','Exposed 3']],appraise:[['Exposed 2, Revealed 1','Exposed 3, Revealed 3']],
 fury:[['Rage 3','Rage 4']],callrain:[['Rage 2','Rage 3']],theftstr:[['Rage 2','Rage 3']],shadowhide:[['Rage 1','Rage 2']],scholarguard:[['Rage 1','Rage 2']],moontonic:[['Rage 2','Rage 3']],
 courage:[['for 2 rounds','for 3 rounds']],holyoath:[['damage 3 rounds','damage 4 rounds']],notarize:[['Rage 2','Rage 3']],overclock:[['Rage 2','Rage 3']],predict:[['Revealed 2','Revealed 3']]}))
 for(const [x,y] of ls){const a=SKILLS[id];if(!a.d.includes(x))console.warn('support text',id,a.d);a.d=a.d.replace(x,y);}
STATUS.revealed.d='Next moves visible. Your party hits it 15% more often, and 15% harder.';STATUS.blind.d='−30% hit.';
const _calcSup=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcSup(base,el,kind,tg,src,scale);
 if(B&&B.P[src]&&B.E[tg]&&B.E[tg].fx.revealed){r.v=Math.max(1,Math.round(r.v*1.15));r.sub=(r.sub?r.sub+' ':'')+'+15% revealed';}return r;};
