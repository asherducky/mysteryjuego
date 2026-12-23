// ======================= Sequence 4, the first Saints: the groundwork =======================
// A pathway reaches Sequence 4 once addSeq4 has been called for it. Until then it stops at 5, so nobody can get stuck.
// o: {d, sk:{id:{...}}, acts:[[text,event,n]], main:{id:[name,icon,colour]}, extra:[id,name,icon,colour], rit:[[text,check]], form:{n,d,sk:{...one move...}}}
const FORM4={};
function addSeq4(p,o){const P=PATHS[p];if(!P)return;P.d[4+1]=o.d;P.caps[5]={};for(const s in STATS)P.caps[5][s]=Math.round(P.caps[4][s]*1.4);
 P.sk[5]=Object.keys(o.sk);Object.assign(SKILLS,o.sk);const main={};
 for(const [id,[n,ic,col]] of Object.entries(o.main)){if(!MATS[id])MATS[id]=NM7(n,ic,col,'');main[id]=n;MATSEQ[id]=MATSEQ[id]||4;}
 const [xid,xn,xic,xcol]=o.extra;if(!MATS[xid])MATS[xid]=NM7(xn,xic,xcol,'');MATSEQ[xid]=MATSEQ[xid]||4;RECIPE[p+4]={main,extra:xid};
 MATS['c_'+p+4]={n:`${P.seq[5]} Characteristic`,ic:['orb',P.eye],d:`Left behind by a Sequence 4 ${P.n} Beyonder. Replaces the main ingredients of the ${P.seq[5]} potion.`,char:1,sell:9000};
 ACTS[p][5]=o.acts.map(a=>AE(...a));if(o.rit)RIT4[p]=o.rit;
 if(o.form){const [id,sk]=Object.entries(o.form.sk)[0];SKILLS[id]={...sk,form:p};FORM4[p]={...o.form,mv:id};}
 // someone has to carry the formula
 if(!MOBS.rogue4)MOBS.rogue4={...MOBS.rogue5,seq:4,rogue:4,gold:420,look:{...MOBS.rogue5.look},moves:[...MOBS.rogue5.moves]};}
const RIT4={};
const _ritOf4=ritOf;ritOf=f=>+f.slice(-1)===4?(RIT4[f.replace(/\d/g,'')]||[]):_ritOf4(f);
const _digest4=digest;digest=(m,amt)=>_digest4(m,m&&m.seq<=4?amt*.22:amt);
// ---- the Mythical form: half your Spirit, once a fight, three rounds ----
const FORMR=3,FORMSP=.5;
STATUS.mythic={g:'✵',c:'#ffe0a0',n:'Mythical Form',d:'+40% damage, 25% less damage taken, and one move only this form has.',u:'rounds'};
SKILLS.mythform={n:'Mythical Form',sp:1,tg:'self',tag:'Form · 3 Rounds · Once a fight',d:'Half your Spirit. +40% damage, −25% damage taken, and a move only the form has',custom:'mythform',art:1};
// ---- the Demon of Hanth. His moves are in combat/hanth.js ----
MOBS.hanth=MB('The Demon of Hanth',4,2430,1600,80,22,['curse','rend','desire','strike','smash'],P_('#1a1424','#c49a6c',{hat:'none',robe:1,long:1,big:1,skin:'#d8c8d8',hair:'#1a1424'}),
 {boss:1,nolist:1,gold:900,drop:[],human:1});
