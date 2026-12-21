// ===== v48: the Grave Warden, drawn after the concept sheet =====
// long black coat, wide hat, pale mask-like face, lavender tie, gold chain, a grave chain in his hand
MODELS.warden=(u,f)=>{const coat='#16161f',coat2='#262636',skin='#b8bcc8',lav='#8a8ab8',gold='#b08a48',iron='#9a9eb8',c=[],dots=[],lines=[];
 c.push(Cp([18,20],[18,41],5.6,8.4,coat));                                   // long coat
 c.push(Cp([11,18],[25,18],3.4,3.4,coat,{z:1}));                              // shoulders
 c.push(Cp([14,17],[11,25],1.6,1,coat2,{z:2}),Cp([22,17],[25,25],1.6,1,coat2,{z:2})); // lapels
 c.push(Cp([18,12],[18,13],3,3.2,skin,{z:3}));                                // face
 c.push(Cp([13,4],[22,5],3,3,coat,{z:4}),Cp([7,8],[29,8],.7,.7,coat,{z:4}));    // hat crown + brim
 c.push(Cp([11,20],[8,30+f],2,1.6,coat,{z:5}),Cp([7,31+f],[7,31+f],1.6,1.6,skin,{z:6})); // front arm, hand with chain
 c.push(Cp([25,20],[27,30-f],2,1.6,shade(coat,-.1),{z:-1}),Cp([27,31-f],[27,31-f],1.4,1.4,shade(skin,-.15),{z:-1}));
 for(let i=0;i<6;i++){const x=12+i*2.4;c.push(Cp([x,40],[x+(f?1:-1)*(i%2?.8:-.8),45+(i%2)],1.5,.5,i%2?coat2:coat,{z:i%2?-1:0}));} // torn hem
 lines.push([18,16,18,24,lav],[19,16,19,23,shade(lav,-.25)],[15,22,21,24,gold,0],[21,27,22,39,coat2],[15,27,14,39,coat2]);
 dots.push([16,12,'#0e0e12'],[17,12,u.eyec],[20,12,'#0e0e12'],[19,12,u.eyec],[17,15,'#6a6e80'],[18,15,'#6a6e80'],[19,15,'#6a6e80']);
 // the chain: links swinging down from the hand to the ground
 for(let i=0;i<5;i++){const x=6-Math.round(i*.6)+(f&&i%2?1:0),y=34+i*2.6;if(i%2)lines.push([x,y,x,y+2,iron,1],[x+1,y,x+1,y+2,shade(iron,-.4),1]);else lines.push([x-1,y,x-1,y+2,iron,1],[x+2,y,x+2,y+2,shade(iron,-.4),1],[x,y,x+1,y,iron,1],[x,y+2,x+1,y+2,shade(iron,-.4),1]);}
 return {w:32,h:48,lift:0,c,lines,dots};};
SPIRITM.push('warden');CDARK['#16161f']=1;CDARK['#262636']=1;
if(MOBS.warden)MOBS.warden.look={hound:1,model:'warden',col:'#1e1e2a',eyec:'#c0c4ff'};
for(const k in MOBPV)delete MOBPV[k];

// ===== v49: Grave Warden taken 1:1 from the concept sheet's idle frame =====
const WARDENPX={"pal": ["#b8b2d4", "#2d2a3e", "#6f6893", "#676246", "#948eb0", "#49436a", "#2a263e", "#010103", "#1e1818", "#0a071f", "#1b172f", "#0b0912", "#17142a", "#2a2640", "#050408"], "rows": ["...........lllllll.........", "...........lllllll.........", "..........llnnnnlll........", "..........llnnnnmll........", "..........llbbnllll........", "..........lllllllllll......", ".........llllllbbblll......", "........llbbbbbbbblll......", "........llllllllllll.......", "..........laaaaaall........", "..........laoaaoall........", "..........laoaaoall........", ".........llbeeeebl...ll....", "........lllllccfll..lll....", ".......llllllffllmm.llll...", "......llllllfccblmmmnnlll..", "......llmmmlfcflmmmnnnlll..", "......llmmmbffmllmmmnllll..", "......llmmmffffllmmmlllll..", ".......llllffcclmmmlllmml..", ".......llllfccclmmllllmmll.", "...llllllllfccflllllllmmll.", "...llllllllfccflllllllmmml.", "...lllllllmlcflllllllllmmml", "....llllllmlffmlllmllllmmml", "...lllllmmmbddlllmmmlllmmmm", "...lllllmmlldbllmmmmlllmmmm", "...lllllmmllllllmmmmllmmmmm", "...lllllmmlllllmmmmmllmmmmm", "...lllllmmlllllmmmmmlllmmmm", ".....llmmllllllmmmmmlllbbmm", "......lmmllllllmmmmmllfcecf", "......lmmllllllmmmmmllflecf", ".....llmmllllllmmmmmmllfblm", ".....llmmllllllmmmmmmmllllm", ".....lmmlllllllmmmmmmmlllll", ".....lmmlllllllmmmmmmmlllll", ".....lmmlllllllmmmmmmmlllll", "....llmmlllllllmmmmmmmlllll", "....lmmmlllllllmmmmmmmmllll", "....lmmmlllllllmmmmmmmmllll", "....lmmmlllllllmmmmmmmmllll", "...llmmmlllllllmmmmmmmmllll", "mmllmmmmlllllllmmmmmmmmmlll", "mmllmmmmlllllllmmllmmmmmlll", "mmmmmmmmlllllllmmllmmmmmlll", "mmllllmllllllllllllmmllllll", "mmllllllllllllllllllllllmll", "mmllmmmllllllllllllllllllll", "mmmmmmmllllllllllllllllmmml", "mmmmmllllllllllllllllllllmm"]};
const _sprite49=sprite;sprite=function(u,f){if(u.model!=='wardenpx')return _sprite49(u,f);const key='WPX';if(SPR[key])return SPR[key];
 const P=WARDENPX.pal,R=WARDENPX.rows,ch='abcdefghijklmnop',g=R.map(r=>[...r].map(c=>c==='.'?null:P[ch.indexOf(c)]));
 return SPR[key]={d:{w:R[0].length,h:R.length,lift:0,c:[]},n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};
MODELS.wardenpx=()=>({w:WARDENPX.rows[0].length,h:WARDENPX.rows.length,lift:0,c:[]});
if(MOBS.warden)MOBS.warden.look={hound:1,model:'wardenpx',col:'#14131a',eyec:'#aba9b5'};
for(const k in MOBPV)delete MOBPV[k];

// ===== v50: Grave Warden attack frame (Eternal Chains pose from the concept sheet) =====
const WARDENATK={"pal": ["#0b0912", "#17142a", "#2a2640", "#5a5578", "#948eb0", "#c8c2e4", "#b8b2d4", "#a08a48"], "rows": ["............................................eeee...............", "...........................................e..ee...............", "..........................................ee...e...ee..........", "...................................................ee..........", "...................................................eeeee.......", "...............................................................", "......................................................e.e......", "......................................................e.ee.....", "......................................................ee.e.....", ".......................................................eee.....", "........................................................ee.....", ".........................................................ee....", "...............................................................", ".........................................................e..e..", "...................................bbaab.................ee.e..", "............................cc....babbbbb.................eee..", "...........................cbabcccbabcccb..................e...", "...........................ccbabccbaabbab...................e..", "...........................cccaacccbbcbabddda.............eeee.", "...........................cbbbaaacccddccccab..............eeee", "........................baaaabbbbaaaccdcccbc...............ee.f", "....................aaaaaaaaaabcbaaeeecbabcc...............ee.f", ".................aaaabbbabcccbacbaaeffeebccc................ff.", "...............aaabcbbcbbbbccccccbabfffaabcc.................e.", ".............aaabbbbbbbcbbbbbbccbadcbbcaaabc...............eee.", "...........baabbbbbbbbbbbbbbaaccbbeedaaabcc................ff.e", "..........aabbbbbbbaaaaaaaaaabcbbddebaaaaac................eeee", ".........baabbbbbaaaabaaaaaaabbadeddaaaaaaa................effe", "........babbbbbabbbbaaaaaaaababddedcaaaaabc.................ee.", ".......babbbbaaabbbaaaaaaaabbcddddcaaaaaac...............e..ee.", "......aaaaaaaaabbbaaaaaaaabbcddddcaaaaabbc.............eeffff..", ".....baaaaaaaabbbbaaaaaabbbcddddcaaaaabbbb............ff.ffee..", "...cbaaaaaaaaabbbbaaaaabbbcccccaaaaaabbbbb............ff..ee...", "...caaaaaaaaabbbbaaaaabbcccbaaabaaaabbbbbbb.......eff.ffefe....", "..cbaaaaaaaaabbbbaaaabbccbbaabbbaaabbbccbba......fff...eff.....", "ccbaaaaaaaaaabbbaaaaabcccccccbbaaabaaccccbb...fff..efff........", "ccbaaababbaaabbbaaaacccccccbbbaaaadfecbcbade.feffe.fff.........", "cbaaabbbbbaaabbaaaacccccccbbbbaaaceffeacbad.feeefff............", "cbaaccccbaaabbaaaaccccccbabbbaaaadefeeabbbc...efff.............", "cbabcccccabbbaaaaccccccaaccbaaaaaacdbbbb.......................", "cbaccccccbbbaaaacccccbbbccbaaaaaaaaacc.........................", "cbaccccccccbbabccccccbccccaaaaabbbaabc.........................", "..bccccccccbabcccccccccccaaaaaabbbbbac.........................", "......cccccabccccbccccccaaaaaaaaabbbac.........................", ".......cccbbccccbbcccccbaaaaabcaabbbba.........................", ".......cccaccbbbbcccccbaaaaaaccaabbbba.........................", "........ccababbbbccccaaaaaaaacccabbbba.........................", "..........acbbbbbcccbaaaaaaacccabbbbb..........................", "..........bccbbbaccbaaaaaaabdcaabbbb...........................", "...........cccbbacaaaaaaaabdddabbbbc...........................", ".............ccaaaaaaaaaaccdddabbbb............................", ".............ccabbaaaaaaa....babbb.............................", ".............cbbbbaaaaaa.....abbb..............................", "...............ccaaaaab......abbc..............................", "...............cbaaaaac......bbcd.............................."]};
const _sprite50=sprite;sprite=function(u,f){if(u.model!=='wardenpx'||!CURMV)return _sprite50(u,f);
 const key='WPXA';if(SPR[key])return SPR[key];const P=WARDENATK.pal,R=WARDENATK.rows,ch='abcdefghijklmnop',g=R.map(r=>[...r].reverse().map(c=>c==='.'?null:P[ch.indexOf(c)]));
 return SPR[key]={d:{w:R[0].length,h:R.length,lift:0,c:[]},n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};

// ===== v51: Grave Warden attack: windup, lunge, live chain lash =====
// the chain is drawn live, so it's cut out of the lunge image (the hand stays)
WARDENATK.rows=WARDENATK.rows.map(r=>r.slice(0,43));delete SPR.WPXA;
const WCH={wind:.28,lash:.6};   // seconds: windup on the idle pose, then the lunge with the lash
const wPhase=()=>{if(!CURMV)return null;const now=performance.now()/1000;if(CURMV._t0==null)CURMV._t0=now;return now-CURMV._t0;};
const _sprite51=sprite;sprite=function(u,f){if(u.model==='wardenpx'&&CURMV&&CURMV.mv!=='chainlash'){const s=CURMV;CURMV=null;try{return _sprite51(u,f);}finally{CURMV=s;}}if(u.model==='wardenpx'&&CURMV){const e=wPhase();if(e<WCH.wind){const s=CURMV;CURMV=null;try{return _sprite51(u,f);}finally{CURMV=s;}}}return _sprite51(u,f);};
function wChain(u){const e=wPhase();if(e==null||e<WCH.wind)return;const pc=(e-WCH.wind)/WCH.lash;if(pc>1)return;
 const ext=pc<.35?pc/.35:pc<.6?1:1-(pc-.6)/.4;if(ext<=0)return;
 const p=PX,ps=pose(u),R=WARDENATK.rows,w=R[0].length,h=R.length,x=Math.round((u.x+(ps.ox||0))/p)*p,X0=x-Math.floor(w/2)*p,Y0=u.y-h*p;
 const hx=X0+(w-1-35)*p,hy=Y0+37*p;
 const foes=Object.values(U).filter(v=>v&&v!==u&&typeof v.x==='number'&&v.x<u.x-60&&!v.dead);
 for(const [fi,tg] of (foes.length?foes:[null]).entries()){
 const ex=tg?tg.x+30:hx-380,ey=tg?tg.y-(tg.hh||200)*.55:hy-40,cx=(hx+ex)/2,cy=Math.min(hy,ey)-110-fi*25;
 const n=Math.max(6,Math.round(Math.hypot(ex-hx,ey-hy)/(p*2))),m=Math.round(n*ext);let lx,ly;
 for(let i=0;i<=m;i++){const s=i/n,a=(1-s)*(1-s),b=2*(1-s)*s,c=s*s,X=Math.round((a*hx+b*cx+c*ex)/p)*p,Y=Math.round((a*hy+b*cy+c*ey)/p)*p;
  if(i%2){rect(X,Y,p*2,p,'#c8c2e4');rect(X,Y+p,p*2,p,'#5a5578');}else{rect(X,Y-p,p,p*2,'#948eb0');rect(X+p,Y-p,p,p*2,'#2a2640');}lx=X;ly=Y;}
 if(lx!=null){rect(lx-p,ly-p,p*3,p*3,'#e8e4f8');rect(lx,ly,p,p,'#5a5578');
  if(ext>=.98)for(let k=0;k<8;k++){const a=k/8*6.283,r=p*(3+((performance.now()/50)|0)%2);rect(Math.round((lx+Math.cos(a)*r)/p)*p,Math.round((ly+Math.sin(a)*r)/p)*p,p,p,'#c8c2e4');}}}}
// Eternal Chains: a rare lash at the whole party's Mind
MOVES.chainlash={n:'Eternal Chains',g:'⛓☾',el:'mind',m:1.5,all:1,d:'Chains of the grave lash every foe at once, tearing at the mind.'};
const _enemyAct51=enemyAct;enemyAct=async function(k){const e=B.E[k],u=U[k];
 if(e&&u&&u.model==='wardenpx'&&e.q&&e.q.length){if(e.q[0]==='chainlash'&&e._lastLash)e.q[0]='strike';
  else if(e.q[0]!=='chainlash'&&!e._lastLash&&Math.random()<.14)e.q[0]='chainlash';e._lastLash=e.q[0]==='chainlash';}
 return await _enemyAct51(k);};
drawModel=(function(_d){return function(u,sil){const r=_d(u,sil);if(u&&u.model==='wardenpx'&&CURMV&&CURMV.mv==='chainlash'&&!sil)try{wChain(u);}catch(e){artErr(e);}return r;};})(drawModel);

