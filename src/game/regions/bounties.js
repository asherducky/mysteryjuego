// ======================= the bounty board: named rogue Beyonders, three at a time, new every ten minutes =======================
const BGIM={
 plate:{n:'Plate under the coat',d:'Takes 40% less physical damage. Nothing covers the mind.'},
 sealed:{n:'Sealed mind',d:'Someone locked this one\'s thoughts away. Takes 60% less Mind damage.'},
 nitro:{n:'Living on borrowed time',d:'Hits 12% harder every round. End it quickly.'},
 mend:{n:'Won\'t stay hurt',d:'Heals 4% of its HP each round, unless it is Bleeding.'},
 decoy:{n:'Paper decoys',d:'Every third hit tears up a paper figurine instead.'},
 thorn:{n:'Cursed blood',d:'Hurting it hurts you. Part of the damage comes back.'},
 ambush:{n:'Knows you\'re coming',d:'Your party starts the fight Exposed.'},
 runner:{n:'One foot out the door',d:'Slips away at the end of round 8. The bounty stays up.'}};
const BFIRST=['Edgar','Silas','Morwen','Hester','Ambrose','Odile','Cormac','Isolde','Barnaby','Thessaly','Gideon','Lavinia','Rufus','Perpetua','Alaric','Wilhelmina'],BLAST=['Crane','Voss','Harrow','Quill','Marlowe','Finch','Dray','Sallow','Penhallow','Gast','Thorne','Wick','Rooke','Amory'];
const BEPI={fool:['the Ragged Clown','the Second Face'],red:['the Match-Girl\'s Ghost','Cinders'],vis:['the Good Listener','the Doctor'],tyrant:['the Drowned Man','Black Squall'],dark:['the Lamplighter','Hush'],door:['the Lodger','No-Such-Address'],error:['Light Fingers','the Borrower'],sun:['the False Bishop','Noon'],dem:['the Widow','Sweet Ruin'],hermit:['the Marginalist','Old Ink'],para:['the Tinker','Clockwork'],hang:['the Penitent','the Whisperer'],emp:['the Barrister','Clause Nine'],giant:['the Wall','Gatebreaker'],death:['the Sexton','Cold Hands'],just:['the Hanging Judge','the Bailiff'],moon:['the Night Chemist','Red-Eyes'],mother:['the Grafter','Doctor Compost'],chain:['the Quiet Lodger','Sunday\'s Wolf'],abyss:['the Collector','Mr. Brimstone'],tower:['the Footnote','the Consulting Gentleman'],wheel:['Seven-Sevens','the Bad Penny']};
const BCRIME=['Three tenants vanished from one stairwell.','Robbed a Church courier and left the courier alive, which was worse.','Sold a potion that wasn\'t what the label said. Nine people drank it.','Wanted by two Churches, who disagree about who gets the body.','Took a contract on a child. The Machinery Hivemind would like a word.','Has been advancing without rituals, and it shows.','Killed their own teacher for the notes.','Held a boarding house for a week. Nobody outside noticed.'];
const BPAY={9:30,8:65,7:130,6:350,5:750,4:1900};           // pounds
const shuf=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const BTIME=600000,BCOUNT=3;                           // a new board every ten minutes
const BSPOT=new Set();   // places already used on this board
// the board follows the people you are out with: the average of the lineup, hired hands not counted
const avgSeq=()=>{const L=actP().filter(m=>!m.merc);return Math.min(9,Math.max(topSeq(),Math.round(L.reduce((a,m)=>a+Math.min(10,seqOf(m)),0)/Math.max(1,L.length))));};
function bountySpots(s){const seen=Object.keys(REGIONS).filter(r=>r===G.region||(G.wr&&G.wr[r]&&!regLock(r)));const L=[];for(const r of seen)for(const l of REGIONS[r].locs)if(!l.boss&&l.dz!=null&&l.dz<10&&locState(l)==='open')L.push([r,l,Math.abs(l.dz-s)]);
 if(!L.length)return [G.region,REGIONS[G.region].locs[0]];const b=Math.min(...L.map(x=>x[2]));const C=L.filter(x=>x[2]<=b+1),F=C.filter(x=>!BSPOT.has(x[1].id)),W=F.length?F:L.filter(x=>x[2]<=b+2&&!BSPOT.has(x[1].id)),o=rand(W.length?W:C);BSPOT.add(o[1].id);return o;}
function makeBounty(f,i){const p=f.replace(/\d/g,''),s=+f.slice(-1),[r,l]=bountySpots(s);return {id:Date.now().toString(36)+'_'+i,f,p,s,e:rand(BEPI[p]),r,l:l.id};}
function bounties(){if(G.bty&&G.bty.at&&Date.now()-G.bty.at<BTIME)return G.bty.list;
 // posters you hold stay up; the rest are replaced. Two at the party's average Sequence, one a step stronger
 const keep=((G.bty&&G.bty.list)||[]).filter(b=>b.held&&!b.done).slice(0,BCOUNT);BSPOT.clear();keep.forEach(b=>BSPOT.add(b.l));
 const av=avgSeq(),need=partyNeeds(),fs=[],has=f=>fs.includes(f)||keep.some(b=>b.f===f),want=[av,av,Math.max(topSeq(),av-1)].slice(keep.length);
 for(let s of want){if(s<5&&!PK.some(p=>RECIPE[p+s]&&!has(p+s)))s=5;const n=need.filter(f=>+f.slice(-1)===s&&!has(f)),un=PK.map(p=>p+s).filter(f=>RECIPE[f]&&!has(f)),nw=un.filter(f=>!G.formulas[f]);if(un.length)fs.push(rand(n.length?n:nw.length?nw:un));}
 const names=keep.map(b=>b.n).join(' '),F=shuf(BFIRST.filter(x=>!names.includes(x))),N=shuf(BLAST),Q=shuf(Object.keys(BGIM)),C=shuf(BCRIME);
 G.bty={at:Date.now(),list:[...keep,...fs.map((f,i)=>({...makeBounty(f,i),n:F[i]+' '+N[i],g:Q[i],c:C[i]}))]};G.cd.bty=G.bty.at+BTIME;save();return G.bty.list;}
function huntBounty(id){const b=bounties().find(x=>x.id===id);if(!b||b.done||b.r!==G.region)return;const l=REGIONS[b.r].locs.find(x=>x.id===b.l),mob=b.s===9?'rogue':'rogue'+b.s;
 startFight({id:'bounty',n:`${b.n}, ${b.e}`,d:'',boss:[mob],roguePath:b.p,scene:l.scene,bg:l.id,dz:b.s,bty:b});if(!B||!B.loc.bty)return;
 const e=B.E.e0;e.n=b.n;e.boss=1;e.max=e.hp=Math.round(e.max*2);e.mmax=e.mind=Math.round(e.mmax*1.9);e.atk=Math.round(e.atk*10)/10;
 if(b.g==='thorn')e.fx.thorns=1;if(b.g==='ambush')for(const P of Object.values(B.P))P.fx.exposed=1;
 setTimeout(()=>{if(B&&!B.over)banner(BGIM[b.g].n,PATHS[b.p].eye);},1500);render();}
const btyNow=()=>B&&!B.over&&B.loc&&(B.loc.bty||B.loc.elite);
const _applyHitBty=applyHit;applyHit=function(k,v){const b=btyNow();if(b&&k==='e0'&&v&&!v.txt&&(v.h||v.m)){const e=B.E.e0;
  if(b.g==='plate'&&v.h&&v.el==='phys')v={...v,h:Math.max(1,Math.round(v.h*.6))};
  if(b.g==='sealed'&&v.m)v={...v,m:Math.max(1,Math.round(v.m*.4))};
  if(b.g==='decoy'&&!v.dot){e.dc=(e.dc||0)+1;if(e.dc%3===0){const h=hd(U.e0);for(let i=0;i<14;i++)fx2({k:'ember',x:h.x+(Math.random()-.5)*50,y:h.y+30+Math.random()*50,vx:(Math.random()-.5)*4,vy:-1-Math.random()*2,life:36,col:i%2?'#e8dcc0':'#b8a888'});v={txt:'Paper'};}}}
 return _applyHitBty(k,v);};
const _newRoundBty=newRound;newRound=function(){const b=btyNow(),e=b&&B.E.e0;if(e&&e.hp>0&&B.round>0){
  if(b.g==='nitro'){e.atk=Math.round(e.atk*11.2)/10;num('e0','Faster','#ff9a50');}
  if(b.g==='mend'&&!e.fx.bleed){const g=Math.round(e.max*.04);e.hp=Math.min(e.max,e.hp+g);num('e0','+'+g,EL.heal);}
  if(b.g==='runner'&&B.round===7)banner('Last round before they run','#ff9a50');
  if(b.g==='runner'&&B.round>=8){B.over='fled';G.inFight=0;save();num('e0','Gone','#e8e2d4');setTimeout(()=>{toast(`${b.n} slips away. The bounty is still up.`);page('bounty');},1000);return;}}
 return _newRoundBty.apply(this,arguments);};
const _victoryBty=victory;victory=function(){const b=B&&B.loc&&B.loc.bty,r=_victoryBty.apply(this,arguments);if(!b||b.done)return r;
 b.done=1;const own=G.formulas[b.f],pay=BPAY[b.s]*PND*(own?1.5:1);G.money+=pay;G.btyN=(G.btyN||0)+1;if(!own)giveFormula(b.f,`${b.n} had it on them.`);save();setTimeout(()=>toast(`Bounty paid: <b>${b.n}</b> · +${cash(pay)}`),1200);return r;};
function pBounty(){return '';} // the board itself is in bounty-trail.js
