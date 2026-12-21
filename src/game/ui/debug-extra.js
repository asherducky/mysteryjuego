// ---------- debug menu: everything new ----------
const _drawDebugV20=drawDebug;drawDebug=function(){_drawDebugV20();const d=$('dbg');if(!d||d.querySelector('.v20'))return;const b=(t,c)=>`<button onclick="${c};save();page()">${t}</button>`;
 d.insertAdjacentHTML('beforeend',`<div class="v20" style="margin-top:8px"><b style="color:#c9a24a">v18–v20</b><div class="dg">
 ${b('Unlock all raids',"for(const R of Object.values(RAIDS))G.flags[R.lead]=1")}${b('Reset raid week',"for(const k in (G.raid||{}))G.raid[k].wk=0")}
 ${b('Varre betrays now',"G.met.varre=1;G.tp.varre=Math.max(G.tp.varre||0,6);G.flags.betrayed=0;const m=G.party.find(x=>x.path);if(m&&m.seq>6)m.seq=6;checkBetrayal()")}${b('Set suspect',"G.flags.suspect=1")}
 ${b('Know all ingredient sources',"G.mwk={};for(const k in MATS)G.mwk[k]=1")}${b('Meet new contacts',"for(const k in NEWC)G.met[k]=1")}
 ${b('Open the seas',"G.flags.seaOpen=1")}${b('Go to Sonia Sea',"G.region='sea'")}${b('Go to Bayam',"G.region='bayam'")}
 ${b('Join any group (reqs off)',"for(const F of Object.values(FACS))F.req=()=>true")}${b('+500 soli',"G.money+=500")}</div></div>`);};

