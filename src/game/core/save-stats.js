// ======================= SAVE / STATS =======================
let G=null;
const SAVE='btf_save4';
function save(){try{localStorage.setItem(SAVE,JSON.stringify(G));}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem(SAVE));}catch(e){return null;}}
const me=()=>G.party[0];
const isBeyonder=()=>!!me().path;
const can=c=>G.money>=c-1e-9;
function eq(m){return [m.weapon,m.body,m.acc,m.art].filter(Boolean).map(i=>ITEMS[i]);}
function capsOf(m){
 let c;if(m.merc)return {...MERCS[m.cls].st};
 if(!m.path)c={...HUMAN};
 else{const P=PATHS[m.path],i=m.seq===9?0:1,prev=i===0?HUMAN:P.caps[0],peak=P.caps[i],f=.25+.75*m.dig/100;c={};for(const k in STATS)c[k]=prev[k]+(peak[k]-prev[k])*f;}
 if(m.trait==='all')for(const k in c)c[k]*=1.05;else if(m.trait&&c[m.trait])c[m.trait]*=1.2;
 for(const k in c)c[k]=Math.floor(c[k]*10)/10;return c;
}
function peakOf(m){const t=m.path?PATHS[m.path].caps[m.seq===9?0:1]:HUMAN;const c={...t};if(m.trait==='all'){for(const k in c)c[k]=Math.floor(c[k]*1.05*10)/10;}else if(m.trait)c[m.trait]=Math.floor(c[m.trait]*1.2*10)/10;return c;}
function statsOf(m){return m.merc?{...MERCS[m.cls].st}:m.st;}
function derived(m){
 const s=statsOf(m),d={hp:16+Math.floor(s.end*3.5),mind:12+s.mnd*3,sp:Math.round(s.spi*2)+(m.path?6:0),spd:s.spd*2,accB:s.spd*1.5,phyB:s.phy*.9,spiM:.5+s.spi*.075,defP:s.end*.012,defM:s.mnd*.018,dmgB:0};
 for(const i of eq(m)){d.hp+=i.hp||0;d.mind+=i.mind||0;d.sp+=i.sp||0;d.spd+=i.spd||0;d.accB+=i.accB||0;d.dmgB+=i.dmgB||0;}
 d.hp=Math.max(1,Math.round(d.hp));d.mind=Math.max(1,Math.round(d.mind));d.sp=Math.max(0,d.sp);d.spd=Math.round(d.spd);return d;
}
// known skills (from Sequences) and the 4 ability slots
function knownSkills(m){if(m.merc)return [...MERCS[m.cls].skills.filter(s=>s!=='guard')];const s=[];if(m.path){s.push(...PATHS[m.path].sk[0]);if(m.seq===8)s.push(...PATHS[m.path].sk[1]);}return s;}
function slotsOf(m){if(m.merc)return knownSkills(m);const k=knownSkills(m);m.slots=(m.slots||[]).filter(x=>k.includes(x)).slice(0,4);return m.slots;}
function autoSlot(m){m.slots=m.slots||[];for(const s of knownSkills(m))if(m.slots.length<4&&!m.slots.includes(s))m.slots.push(s);}
function skillsOf(m){const s=['atk','guard',...slotsOf(m)];if(m.art&&ITEMS[m.art].move)s.push(ITEMS[m.art].move);return s;}
const seqName=m=>PATHS[m.path].seq[seqIdx(m.seq)];
function seqLabel(m){return m.merc?'Mercenary':m.path?`Sequence ${m.seq} · ${seqName(m)}`:'Mundane';}
const seqOf=m=>m.path?m.seq:10;
const hasMat=(k,n=1)=>(G.mats[k]||0)>=n;
let addMat=(k,n=1)=>{G.mats[k]=(G.mats[k]||0)+n;};
function grow(m,k,amt){if(m.merc)return 0;const c=capsOf(m)[k];const b=m.st[k];m.st[k]=Math.max(b,Math.min(c,b+amt));return m.st[k]-b;}
function digest(m,amt){if(m.merc||!m.path)return 0;const b=m.dig;m.dig=Math.round(Math.max(b,Math.min(digCap(m),m.dig+amt))*10)/10;return Math.round((m.dig-b)*10)/10;}

