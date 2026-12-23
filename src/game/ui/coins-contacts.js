// ======================= v19: coin icons in prices, contact counters, auto-filter =======================
// ---- money text: "6" then the coin icon (cashTxt keeps the plain version for canvas text) ----
const cashTxt=cashT;
cashT=function(soli){const p=Math.round(soli*12);const L=Math.floor(p/240),s=Math.floor(p%240/12),d=p%12;
 const f=(n,k)=>`<span style="white-space:nowrap">${n}<span style="vertical-align:-3px;margin-left:1px">${IC(k,16)}</span></span>`;
 if(p>=BIGCASH)return f(L,'pound');
 return [L?f(L,'pound'):'',s?f(s,'soli'):'',d||(!L&&!s)?f(d,'pence'):''].filter(Boolean).join(' ');};
const _numV19=num;num=function(k,txt,...a){if(typeof txt==='string'&&txt.includes('<'))txt=txt.replace(/<[^>]*>/g,'');return _numV19(k,txt,...a);};
// ---- contacts: (met/total) per region, gold when complete; auto-filter to a newly met contact's region ----
const conTotal=r=>(REGIONS[r].contacts||[]).filter(k=>CONTACTS[k]);
const conCount=r=>{const t=conTotal(r);const m=t.filter(k=>G.met[k]).length;const done=t.length&&m===t.length;
 return `<span style="color:${done?'var(--gold)':'#8d8697'};font-size:12px;margin-left:4px">(${m}/${t.length})</span>`;};
let SEENMET=null;
const _pPeopleV19=pPeople;pPeople=function(){
 if(!FACV){const met=Object.keys(CONTACTS).filter(k=>G.met[k]);
  if(SEENMET){const fresh=met.filter(k=>!SEENMET.includes(k));if(fresh.length)CONREG=conRegion(fresh[fresh.length-1]);}
  SEENMET=met;}
 let h=_pPeopleV19();if(FACV)return h;
 const regs=[...new Set(Object.keys(CONTACTS).filter(k=>G.met[k]).map(conRegion))];
 if(regs.length<2){// v18 shows no chips with one region: still show its counter
  const r=regs[0];if(r)h=h.replace('<div class="grid3" style="margin-top:12px">',`<div style="margin-top:8px" class="small">${REGIONS[r].n}${conCount(r)}</div><div class="grid3" style="margin-top:12px">`);return h;}
 return h.replace(/<button ([^>]*)onclick="CONREG='([a-z0-9_]+)';page\(\)">([^<]*)<\/button>/g,(m0,a,r,n)=>r==='all'?m0:`<button ${a}onclick="CONREG='${r}';page()">${n}${conCount(r)}</button>`);};

