// ======================= elites: marked, optional, never stronger than your party's Sequence =======================
const ELT={plate:{n:'Thick hide',d:'Takes 40% less physical damage. Its mind is unprotected.'},sealed:{n:'Empty eyes',d:'Takes 60% less Mind damage.'},nitro:{n:'Frenzied',d:'Hits 12% harder every round.'},mend:{n:'Knitting flesh',d:'Heals 4% of its HP each round, unless it is Bleeding.'},thorn:{n:'Barbed',d:'Part of the damage you deal comes back.'}};
const ELN=['Old','Scarred','Gravefed','Moon-Touched','Hollow','Drowned','Twice-Born','Nameless'];
const ELWAIT=720000;                                  // 12 minutes between elites in a region
function elites(){if(!G)return null;G.el=G.el||{};const R=REGIONS[G.region],e=G.el[G.region];if(e&&e.l){if(LOC(G.region,e.l)&&MOBS[e.mob]&&partySeq()<=MOBS[e.mob].seq)return e;}
 if(e&&e.t>Date.now())return null;if((G.wr[G.region]||0)<4)return null;const ps=partySeq(),L=[];
 for(const l of R.locs)if(!l.boss&&l.dz!=null&&locState(l)==='open')for(const m of l.pool||[])if(MOBS[m]&&!MOBS[m].boss&&!MOBS[m].rogue&&MOBS[m].seq>=ps&&MOBS[m].seq<=ps+1&&G.seen[m])L.push([l.id,m]);
 if(!L.length)return null;const [l,mob]=rand(L);G.el[G.region]={l,mob,g:rand(Object.keys(ELT)),n:rand(ELN)+' '+MOBS[mob].n};save();return G.el[G.region];}
const eliteAt=id=>{const e=elites();return e&&e.l===id?e:null;};
function fightElite(){const e=elites(),l=e&&LOC(G.region,e.l);if(!e)return;startFight({id:'elite',n:e.n,d:'',boss:[e.mob],scene:l.scene,bg:l.id,dz:l.dz,elite:{...e}});}
const _startFightEl=startFight;startFight=function(l){const r=_startFightEl(l);const e=B&&B.loc&&B.loc.elite;if(!e||!B.E.e0)return r;
 const E=B.E.e0;E.n=e.n;E.max=E.hp=Math.round(E.max*2);E.mmax=E.mind=Math.round(E.mmax*1.7);E.atk=Math.round(E.atk*1.15*10)/10;if(e.g==='thorn')E.fx.thorns=1;
 if(U.e0){U.e0.eyec='#ff3040';U.e0.eye=U.e0.eye&&'#ff3040';}setTimeout(()=>{if(B&&!B.over)banner(ELT[e.g].n,'#ff8080');},1500);render();return r;};
const _victoryEl=victory;victory=function(){const e=B&&B.loc&&B.loc.elite;if(!e)return _victoryEl.apply(this,arguments);
 const M=MOBS[e.mob],m0=G.money;G.el[G.region]={t:Date.now()+ELWAIT};const r=_victoryEl.apply(this,arguments);G.money+=Math.max(0,G.money-m0)*3;const got=[];
 for(const [k] of M.drop||[]){addMat(k,1);got.push(MATS[k].n);}const s=Math.min(9,M.seq);
 if(Math.random()<.3){const k='c_'+rand(PK)+s;if(MATS[k]){addMat(k,1);got.push(MATS[k].n);}}
 if(Math.random()<.35){const X={s,items:[]};if(exItem(X)){G.items.push(...X.items);G.ki[X.items[0]]=1;got.push(ITEMS[X.items[0]].n);}}
 G.eln=(G.eln||0)+1;save();setTimeout(()=>toast(`<b style="color:#ffb0b0">Elite slain.</b> ${got.join(' · ')}`),1300);return r;};
