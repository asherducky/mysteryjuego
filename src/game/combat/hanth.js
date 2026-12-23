// ======================= the Demon of Hanth: how he fights =======================
const HNM=(n,g,el,m,vfx,at,o={})=>({n,g,el,m,vfx,at,hanth:1,...o});
Object.assign(MOVES,{
 hn_palm:HNM('Burning Palm','✋','phys',1.1,'hn_palm',[26]),
 hn_hellfire:HNM('Hellfire','🜏','spirit',1.7,'hn_hellfire',[76,98],{mind:.5}),
 hn_illusion:HNM('Filthy Illusion','☾☾','mind',.95,'hn_illusion',[92],{all:1}),
 hn_word:HNM('Words of Foulness','☾','mind',1,'hn_word',[66],{fx:{weak:2,exposed:2},lab:'Befouled'}),
 hn_cloaks:HNM('Storm of Cloaks','⚔⚔','phys',1.15,'hn_cloaks',[50,62,74,94],{all:1}),
 hn_crown:HNM('Crown of Thorns','⚔⚔','spirit',2,'hn_crown',[62,70,78,102],{low:1}),
 hn_sulfur:HNM('The Sulfur Sea','🜏🜏','spirit',1.25,'hn_sulfur',[84,112],{all:1,mind:.35})});
Object.assign(MOBS.hanth,{phases:null,moves:['hn_hellfire','hn_palm','hn_illusion','hn_word','hn_palm']});
const HN2=['hn_cloaks','hn_crown','hn_sulfur','hn_word','hn_cloaks'];
const _enemyActHn=enemyAct;enemyAct=async function(k){const e=B.E[k];if(!e||e.id!=='hanth')return _enemyActHn(k);
 // at half health the man comes off. It takes his whole turn, and nothing stops it
 if(!e.shed&&e.hp<=e.max*.5){banner('He sheds the man','#e0b078');const v=playFoe('hn_shed',k,aliveP());await wait(v.ms*.42);e.shed=1;e.moves=[...HN2];e.q=['hn_sulfur','hn_cloaks'];for(const s of ['weak','blind','exposed','panic','frenzy'])delete e.fx[s];await wait(v.ms*.58);return;}
 if(!bigReady(e))return _enemyActHn(k);return bigMove(k,e);};
// one of the great bosses' own moves: its effect, and the damage in time with it. o.only: who it is aimed at. o.k(target): extra strength. o.done(target): after the last hit
const bigReady=e=>{const M=MOVES[e.q[0]];return !!(M&&M.hanth&&!e.fx.frenzy&&!e.fx.panic);};
async function bigMove(k,e,o={}){const mv=e.q[0],M=MOVES[mv];
 e.q.shift();const L=e.moves.filter(x=>x!==mv&&x!==e.q[0]);e.q.push(rand(L.length?L:e.moves));const prev=CURMV;CURMV={k,mv};
 try{const tks=M.all?aliveP():[o.only||(M.low?aliveP().sort((a,b)=>B.P[a].hp/B.P[a].max-B.P[b].hp/B.P[b].max)[0]:pickTarget())].filter(Boolean);if(!tks.length)return;num(k,M.n,o.col||'#ffb0a0');
  const v=playFoe(M.vfx,k,tks),n=M.at.length;let was=0;for(let i=0;i<n;i++){const T=v.at?v.at(M.at[i]):i+1;await wait(Math.max(1,T-was));was=T;const last=i===n-1,share=n===1?1:last?.4:.6/(n-1);
   for(const tk of tks){const P=B&&B.P[tk];if(!P||P.hp<=0||B.over)continue;if(!M.all&&P.fx.sense){if(last)delete P.fx.sense;applyHit(tk,{txt:'Dodged!'});continue;}
    const c=calc(e.atk*M.m*share*(o.k?o.k(tk):1),M.el,'',tk,k);applyHit(tk,M.el==='mind'?{m:c.v,sub:c.sub}:{h:c.v,el:M.el,sub:c.sub,...(M.mind?{m:Math.max(1,Math.round(e.atk*M.mind*share))}:{})});
    if(last&&M.fx&&P.hp>0){for(const s in M.fx)P.fx[s]=Math.max(P.fx[s]||0,M.fx[s]);num(tk,M.lab,'#d8ff90');}if(last&&o.done)o.done(tk,P);}}
  await wait(Math.max(1,v.ms-was));}finally{CURMV=prev;}}
