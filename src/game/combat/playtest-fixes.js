// ======================= v17: playtest fixes =======================
(()=>{const st=document.createElement('style');st.textContent='.brand{white-space:nowrap}';document.head.appendChild(st);})();
// nav tabs leave sub-pages
const _pageV17=page;page=function(tab){if(tab&&tab!==TAB&&tab!=='contact'){FACV=null;}const r=_pageV17(tab);if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();return r;};
// keys pressed as a fight ends don't carry into the next page
let FIGHT_END=0;
const _victoryV17=victory;victory=function(){FIGHT_END=Date.now();return _victoryV17();};
const _defeatV17=defeat;defeat=function(){FIGHT_END=Date.now();return _defeatV17();};
addEventListener('keydown',ev=>{if(MODE!=='battle'&&Date.now()-FIGHT_END<1500&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();ev.stopImmediatePropagation();}},true);
// floating numbers stack instead of overlapping
num=(function(_n){return function(k,txt,col,sub,big){const before=B?B.nums.length:0;_n(k,txt,col,sub,big);if(B&&B.nums.length>before){const n=B.nums[B.nums.length-1];const near=B.nums.filter(o=>o!==n&&o.life>52&&Math.abs(o.x-n.x)<60&&Math.abs(o.y-n.y)<40).length;n.y-=near*15;}};})(num);
// thorns hurt visibly
function thornFx(k){const u=U[k];if(!u)return;const b=bodyOf(u);for(let i=0;i<12;i++)fx2({k:'debris',x:b.x,y:b.y,vx:(Math.random()-.5)*7,vy:-1-Math.random()*4,life:26,col:i%3?'#6a8a3a':'#c8a060',s:2});
 fx2({k:'shock',x:b.x,y:b.y,col:'#a0c060',r0:8,r1:44,life:14,w:2});fx2({k:'offs',u,keys:[[0,0,0],[.2,-6,0],[.4,6,0],[1,0,0]],life:20});num(k,'Thorns!','#a0c060');}
// slower digestion: acting is the main way to digest
const _digestV17=digest;
// fight digestion is patched in the victory text; training gives none (patched)
// weather acting: any heavy weather or a foggy place counts as fog
// guarantee quest targets show up where they live, and bigger parties draw bigger fights
const _startFightV17=startFight;startFight=function(l){const R=REGIONS[G.region],loc=typeof l==='object'?l:R.locs.find(x=>x.id===l);let keep=null,keepC=null;
 if(loc&&loc.pool&&!loc.boss){keep=loc.pool;const want=Object.entries(G.q||{}).filter(([id,q])=>q.st==='active'&&QUESTS[id]&&QUESTS[id].need.kind==='kill'&&loc.pool.includes(QUESTS[id].need.mob)).map(([id])=>QUESTS[id].need.mob);
  // creatures a Sequence stronger than the place are a rare meeting, not half the pool
  if(loc.dz&&Math.random()<.75){const fit=loc.pool.filter(x=>want.includes(x)||!MOBS[x]||MOBS[x].seq>=loc.dz);if(fit.length>1)loc.pool=fit;}
  if(want.length)loc.pool=[...loc.pool,...want,...want];
  const n=actP().length;if(n>=3&&loc.cnt){keepC=loc.cnt;loc.cnt=[Math.min(3,loc.cnt[0]+1),3];}}
 try{return _startFightV17(l);}finally{if(keep)loc.pool=keep;if(keepC)loc.cnt=keepC;}};
// another way to meet people: they notice you after a win
const _victoryMeet=victory;victory=function(){const r=_victoryMeet();try{const R=REGIONS[G.region];const ready=R.contacts.filter(c=>!G.met[c]&&CONTACTS[c].req());
 if(ready.length&&Math.random()<.25){const c=rand(ready);G.met[c]=1;save();setTimeout(()=>toast(`Word of the fight gets around. ${CONTACTS[c].n} wants to meet you. ${CONTACTS[c].meet}`),1200);}}catch(e){}return r;};
// quests: say the rule
const _pQuestsV17=pQuests;pQuests=function(){return _pQuestsV17().replace('</h2>','</h2><p class="small">Only fights after you accept a quest count toward it.</p>');};
if(QUESTS.m3)QUESTS.m3.note='Opens the Riverside Docks and the Map, if you haven\'t found them yet.';
{const rv=REGIONS.tingen.locs.find(l=>l.id==='river');if(rv)rv.scene='deck';}
const _townB17=townBuildings;townBuildings=function(){const b=_townB17();if(G.region==='backlund')b[0]={...b[0],n:'The Old Smith\'s Arms'};return b;};

