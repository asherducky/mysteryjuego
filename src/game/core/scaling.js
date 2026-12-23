// ======================= the numbers: one table for every Sequence =======================
// hp: a person's own HP and Mind, before gear: [just advanced, digested and trained]. foe / boss: HP of an ordinary foe and of a boss facing a party of 3.
// atk: what an ordinary foe's plain hit is worth before armour; batk: a boss hits this much harder (Seq 6 and up act twice a round, so less per hit). pow: multiplies the damage people deal. fix: a flat amount written for "about 45 HP" is scaled by it.
const SCALE={
 10:{hp:[10,15],   foe:12,  atk:2.8, boss:42,   batk:1.25,pow:.60},
 9: {hp:[20,35],   foe:28,  atk:6,   boss:230,  batk:1.6, pow:.62},
 8: {hp:[50,70],   foe:62,  atk:15,  boss:390,  batk:1.35,pow:1.12},
 7: {hp:[120,160], foe:145, atk:42,  boss:1050, batk:1.25,pow:1.6},
 6: {hp:[300,400], foe:400, atk:135, boss:2900, batk:.7,pow:2.6},
 5: {hp:[700,1000],foe:1000,atk:360, boss:6000, batk:.45,pow:4.6},
 4: {hp:[1800,2600],foe:2300,atk:760,boss:15000,batk:.5,pow:9}};
const scOf=s=>SCALE[Math.max(4,Math.min(10,s|0))]||SCALE[10];
// Endurance gives HP and Mental gives Mind. A stat at the last Sequence's peak is the low end; at this Sequence's peak, the high end. Untrained people start a little below it.
function lifeOf(m,k){const T=scOf(m.path?m.seq:10),[lo,hi]=T.hp,v=statsOf(m)[k]||0;if(!m.path)return Math.max(6,lo+(hi-lo)*(v-3)/2);
 const C=PATHS[m.path].caps,i=9-m.seq,peak=C[i]?C[i][k]:v,prev=i>0&&C[i-1]?C[i-1][k]:HUMAN[k],t=Math.max(-.15,Math.min(1.35,(v-prev)/Math.max(1,peak-prev)));
 return (lo+(hi-lo)*t)*leanOf(m.path,i,k);}
// a pathway with more Endurance than most is tougher, a frail one less so
const LEANC={};function leanOf(p,i,k){const key=p+i+k;if(LEANC[key])return LEANC[key];const a=PK.map(q=>(PATHS[q].caps[i]||{})[k]||0).sort((x,y)=>x-y),mid=a[a.length>>1]||1;return LEANC[key]=Math.max(.85,Math.min(1.25,1+(((PATHS[p].caps[i]||{})[k]||mid)/mid-1)*.45));}
// gear: armour gives flat HP and Mind, accessories a share. Armour made for a stronger body than yours can't do all its work.
function gearLife(m,base){let hp=0,mind=0,hpp=0,mp=0;for(const i of eq(m)){hp+=i.hp||0;mind+=i.mind||0;hpp+=i.hpp||0;mp+=i.mindp||0;}
 return {hp:Math.min(hp,base.hp*.5)+base.hp*hpp,mind:Math.min(mind,base.mind*.5)+base.mind*mp};}
// hpK / atkK: a creature's own multiplier on top, for a boss that is the only one of its Sequence
// foes: how a creature compares with others of its Sequence (from its own HP and attack), placed on the table
const FOEMID={};function foeMid(s,b){const k=s+(b?'b':'');if(FOEMID[k])return FOEMID[k];const L=Object.values(MOBS).filter(M=>M.seq===s&&!!M.boss===!!b&&!M.raw&&!M.raid),md=f=>{const a=L.map(f).sort((x,y)=>x-y);return a[a.length>>1]||1;};return FOEMID[k]={n:L.length,hp:md(M=>M.hp),atk:md(M=>M.atk)};}
function foeNums(M,R,party=3){if(M.raw)return {hp:M.hp,mind:M.mind,atk:M.atk};
 const T=scOf(M.seq),mid=foeMid(M.seq,M.boss),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rg=Math.sqrt((R&&R.pow)||1);
 const hp=Math.max(1,Math.round((M.boss?T.boss*(.4+.2*party):T.foe)*cl(Math.pow(M.hp/mid.hp,.6),.65,1.7)*rg*(M.hpK||1)));
 const lean=cl(Math.pow(M.mind/M.hp,1.35),M.boss?.65:.4,M.boss?1.2:1.9);
 return {hp,mind:Math.max(1,Math.round(hp*lean)),atk:Math.round(T.atk*(M.boss?T.batk:1)*cl(Math.pow(M.atk/mid.atk,.6),.75,1.35)*rg*(M.atkK||1)*10)/10};}
// flat amounts in skills and items grow with the one using them
const fixOf=p=>(p&&p.hpw)||1;

// ---------- armour and accessories: what they give, and who can get them ----------
// [HP, Mind, lowest Sequence that sells or finds it]
const ARMOUR={wool:[0,0,10],greatcoat:[2,0,10],duster:[3,0,10],jerkin:[4,0,10],tailcoat:[1,2,10],gown:[0,3,10],robe:[1,4,10],
 dancer:[2,2,9],vest:[7,0,9],mail:[9,0,9],stormcoat:[6,3,9],nightcoat:[4,7,9],
 divesuit:[18,0,8],harness:[13,0,8],vestments:[3,18,8],furs:[14,8,8],
 mirrorcoat:[20,10,7],bramblecoat:[36,0,7],spiritsilk:[12,34,7],
 gargoylehide:[95,0,6],shroud:[-15,100,6],hrolfmail:[75,45,6],
 titanplate:[200,0,5],vigilcoat:[110,120,5],starrobe:[40,200,5]};
const ACCP={pendant:{mindp:.08},signet:{mindp:.04},jetbrooch:{mindp:.06},monocle:{mindp:-.05},nightring:{hpp:.05,mindp:.1},quietear:{mindp:-.08},keyring:{mindp:.06},nemesis:{hpp:-.1,mindp:.15},masterkey:{mindp:-.08},shackle:{hpp:.12}};
function gearNumbers(){
 for(const [id,[hp,mind,sq]] of Object.entries(ARMOUR))if(ITEMS[id])Object.assign(ITEMS[id],{hp,mind,sq});
 for(const [id,o] of Object.entries(ACCP))if(ITEMS[id]){const it=ITEMS[id];delete it.hp;delete it.mind;Object.assign(it,o);
  if(it.draw)it.draw=it.draw.replace(/−\d+ max Mind/,`−${Math.round(-100*(o.mindp||0))}% max Mind`).replace(/−\d+ max HP/,`−${Math.round(-100*(o.hpp||0))}% max HP`);}
 if(ITEMS.shroud)ITEMS.shroud.draw='Cold: −15 max HP.';}
const armourOK=id=>{const s=ITEMS[id]&&ITEMS[id].slot==='body'&&ITEMS[id].sq;return !s||partySeqBest()<=s;};
const partySeqBest=()=>Math.min(...G.party.map(m=>m.merc?10:seqOf(m)));
