// ======================= bounty posters: take one, search where they were last seen, corner them =======================
const btyNeed=b=>(b.s>=8?2:3)-(stDone('rook')?1:0),HOLD=2;
const btyHeld=()=>bounties().filter(b=>b.held&&!b.done);
// a poster you hold stays yours past midnight
const _bountiesTr=bounties;bounties=function(){const k=dayKey(),old=G.bty&&G.bty.day!==k?(G.bty.list||[]).filter(b=>b.held&&!b.done):null,L=_bountiesTr();if(old&&old.length&&!old.every(b=>L.includes(b))){L.unshift(...old.filter(b=>!L.some(x=>x.n===b.n)));L.splice(6);save();}return L;};
function takeBounty(id){const b=bounties().find(x=>x.id===id);if(!b||b.done||b.held)return;if(btyHeld().length>=HOLD)return toast(`You can follow ${HOLD} trails at once. Put one back first.`);b.held=1;b.tr=0;b.found=0;save();
 toast(`You fold the poster into your coat. <b>${b.n}</b> was last seen at ${LOC(b.r,b.l).n}, ${REGIONS[b.r].n}.`);page('bounty');}
function dropBounty(id){const b=bounties().find(x=>x.id===id);if(!b)return;b.held=0;b.tr=0;b.found=0;save();page('bounty');}
const BCLUE=['A landlady remembers the coat. She remembers paying to have the room cleaned, too.','A boot print, deep at the heel. They are carrying something heavy, or someone.','A pawn ticket, dated yesterday, in a name that isn\'t theirs.','Candle wax and chalk on the floor. A ritual, and not a tidy one.','A child points down the lane without being asked.','Two men who won\'t talk, and one who does once the others have left.','A half-eaten supper, still warm.','Your Spirit Perception catches the edge of a colour that shouldn\'t be there.'];
const BMOVE=['The bed is cold. A neighbour heard a cab called for','They have moved on. The ash in the grate is a train timetable, open at','Somebody warned them. The trail turns toward'];
function btyClue(b){b.tr=(b.tr||0)+1;const L=REGIONS[b.r].locs.filter(l=>!l.boss&&l.id!==b.l&&locState(l)==='open'&&l.dz!=null&&Math.abs(l.dz-b.s)<=2);
 if(b.tr>=btyNeed(b)){b.found=1;return `<b style="color:#e0c870">You have found ${b.n}.</b> They are holed up at ${LOC(b.r,b.l).n}. Go in when you're ready.`;}
 if(!b.mv&&L.length&&Math.random()<.4){b.mv=1;b.l=rand(L).id;return `<b>${b.n}.</b> ${rand(BMOVE)} ${LOC(b.r,b.l).n}.`;}
 return `<b>${b.n}.</b> ${rand(BCLUE)} <span class="small">Clues ${b.tr}/${btyNeed(b)}</span>`;}
const _victoryTr=victory;victory=function(){const loc=B&&B.loc,at=loc&&!loc.bty&&!loc.ex&&!loc.raid?loc.id:null,r=_victoryTr.apply(this,arguments);if(!at)return r;
 const b=btyHeld().find(b=>b.r===G.region&&b.l===at&&!b.found);if(b){const m=btyClue(b);save();setTimeout(()=>toast(m),1500);}return r;};
// the fight itself: the face on the poster is the face you meet
const COATHASH=s=>COATS2[[...s].reduce((a,c)=>a+c.charCodeAt(0),0)%COATS2.length];
const _huntTr=huntBounty;huntBounty=function(id){const b=bounties().find(x=>x.id===id);if(!b||!b.found)return;_huntTr(id);if(B&&B.loc.bty&&U.e0)U.e0.coat=COATHASH(b.n);};
// ---- a question before going out: someone is here ----
let GOASK=null;
function goAsk(id){const b=btyHeld().find(b=>b.r===G.region&&b.l===id&&b.found),e=eliteAt(id);if(GOASK===id||(!b&&!e))return false;GOASK=id;WARN=null;page();const x=$('goask');if(x)x.scrollIntoView({block:'center'});return true;}
const goOn=id=>{GOASK=id;goOut(id);GOASK=null;};
function goAskBox(){const id=GOASK,l=id&&LOC(G.region,id);if(!l)return '';const b=btyHeld().find(b=>b.r===G.region&&b.l===id&&b.found),e=eliteAt(id);if(!b&&!e){GOASK=null;return '';}
 return `<div class="box" id="goask" style="margin-top:12px;border-color:var(--gold)"><b style="font-size:17px">${l.n}</b>
 ${b?`<div class="item"><span><b style="color:#e0c870">${b.n}</b>, ${b.e} <span class="small">· Sequence ${b.s} · ${BGIM[b.g].n}</span><br><span class="small">${BGIM[b.g].d}</span></span><button class="gold" onclick="GOASK=null;huntBounty('${b.id}')">Corner them</button></div>`:''}
 ${e?`<div class="item"><span><b style="color:#ffb0b0">${e.n}</b> <span class="small">· ${dzT(MOBS[e.mob].seq)} · Elite · ${ELT[e.g].n}</span><br><span class="small">${ELT[e.g].d} About twice the HP of its kind. You can flee. Reward: every ingredient it can drop, ×4 money, and a chance at gear or a Characteristic.</span></span><button onclick="GOASK=null;fightElite()">Fight the elite</button></div>`:''}
 <div style="margin-top:8px"><button onclick="goOn('${id}')">Go in quietly: a normal fight</button> <button onclick="GOASK=null;page()">Stay</button></div></div>`;}
// ---- the board ----
{const st=document.createElement('style');st.textContent=`
.bboard{margin-top:12px;padding:26px 22px;border:10px solid #3a2616;background:#6b4a2d;background-image:radial-gradient(#5a3c22 1px,transparent 1.5px),radial-gradient(#7d5a3a 1px,transparent 1.5px);background-size:9px 9px,13px 13px;background-position:0 0,4px 6px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px;box-shadow:inset 0 0 60px #1a0e06}@media(max-width:900px){.bboard{grid-template-columns:1fr 1fr;padding:14px;gap:14px}}
.post{position:relative;background:#d9caa4;color:#2a2018;padding:16px 14px 12px;box-shadow:3px 5px 0 #0005;text-align:center;font-size:13.5px;line-height:1.35;display:flex;flex-direction:column}.post:before{content:'';position:absolute;top:5px;left:50%;width:10px;height:10px;margin-left:-5px;background:#a02a24;box-shadow:2px 2px 0 #0006}
.post h4{margin:4px 0 6px;font-size:22px;letter-spacing:5px;font-weight:bold;color:#4a1a14}.post canvas{width:132px;height:104px;margin:0 auto 6px;background:#b9a67c;border:2px solid #4a3a28;image-rendering:pixelated}.post .nm2{font-size:18px;font-weight:bold}.post .purse{font-size:17px;font-weight:bold;color:#4a1a14;margin:6px 0}
.post p{margin:4px 0;color:#4a3c2c}.post hr{border:0;border-top:1px solid #8a7650;width:100%;margin:8px 0}.post .ft{margin-top:auto;padding-top:8px}.post.done{filter:grayscale(.6) brightness(.72)}.post.held{outline:3px solid #e0c870}
.post .stamp{position:absolute;top:92px;left:50%;transform:translateX(-50%) rotate(-12deg);border:4px solid #a02a24;color:#a02a24;font-size:24px;letter-spacing:3px;padding:2px 12px;font-weight:bold;background:#d9caa4d0}`;document.head.appendChild(st);}
function posterFace(id,b){const c=$(id);if(!c||typeof ImageData==='undefined')return;const mob=b.s===9?'rogue':'rogue'+b.s,u={x:0,y:0,flip:1,key:'poster',...MOBS[mob].look,eye:PATHS[b.p].eye,coat:COATHASH(b.n)};sizeUnit(u);const g=sprite(u,0).n,x=c.getContext('2d'),w=Math.min(g.width,44),h=Math.round(w*104/132);c.width=w;c.height=h;x.imageSmoothingEnabled=false;x.fillStyle='#b9a67c';x.fillRect(0,0,w,h);
 const d=g.getContext('2d').getImageData(0,0,g.width,g.height).data;let top=0;for(let i=3;i<d.length;i+=4)if(d[i]>40){top=Math.floor(i/4/g.width);break;}x.drawImage(g,-Math.round((g.width-w)/2),2-top);x.globalCompositeOperation='color';x.fillStyle='#8a6a3a';x.globalAlpha=.55;x.fillRect(0,0,w,h);}
pBounty=function(){const L=bounties(),need=new Set(partyNeeds()),ps=partySeq(),mid=new Date();mid.setHours(24,0,0,0);const hr=Math.ceil((mid-Date.now())/36e5),held=btyHeld();AFTER.push(()=>L.forEach((b,i)=>posterFace('bp'+i,b)));
 return `<h2>Notice Board</h2><p class="small">Take a poster, fight your way through the place they were last seen, and corner them once you have enough clues. ${held.length}/${HOLD} taken · new posters in ${hr} hour${hr===1?'':'s'} ${REGIONS[G.region].notown?`<button onclick="page('explore')">Back</button>`:backT}</p>
 <div class="bboard">${L.map((b,i)=>{const P=PATHS[b.p],l=LOC(b.r,b.l)||{n:'parts unknown'},own=G.formulas[b.f],here=b.r===G.region;
  return `<div class="post ${b.done?'done':''} ${b.held&&!b.done?'held':''}"><h4>WANTED</h4><canvas id="bp${i}"></canvas>${b.done?'<span class="stamp">PAID</span>':''}<div class="nm2">${b.n}</div><div>"${b.e.replace(/^the /,'The ')}"</div><div class="purse">${cash(BPAY[b.s]*PND*(own?1.5:1))}</div>
  <p>${b.c}</p><hr><div>${P.seq[seqIdx(b.s)]} · ${P.n} Pathway<br><b style="color:${b.s<ps?'#a02a24':'#2a2018'}">Sequence ${b.s}${b.s<ps?', stronger than you':''}</b></div><p><b>${BGIM[b.g].n}.</b> ${BGIM[b.g].d}</p>
  <p>Carries: <b>${fName(b.f)}</b>${own?' (you have it, so the purse is bigger)':need.has(b.f)?'<br><b style="color:#2a5a2a">Your party needs this</b>':''}</p>
  <div class="ft"><hr><b>Last seen: ${l.n}, ${REGIONS[b.r].n}</b>${b.done?'':b.held?`<div style="margin:4px 0 8px">${b.found?'Cornered. Go there when you\'re ready.':`Clues ${b.tr||0} of ${btyNeed(b)}`}</div>${here?`<button class="gold" onclick="page('explore')">Go looking</button>`:`<span>Travel to ${REGIONS[b.r].n} first. </span>`} <button onclick="dropBounty('${b.id}')">Put it back</button>`:`<div style="margin-top:8px"><button class="gold" onclick="takeBounty('${b.id}')">Take the poster</button></div>`}</div></div>`;}).join('')}</div>`;};
