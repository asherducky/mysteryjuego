// ======================= what fights pay: money on creatures, and what their materials sell for =======================
// Runs after every pathway and region has added its creatures and recipes.
// A material is worth its weakest use: the lowest potion that takes it, or the weakest creature that carries it.
const MATLOW={};
{const W={};const see=(k,s)=>{if(k)W[k]=Math.max(W[k]||0,s);};
 for(const [f,r] of Object.entries(RECIPE))for(const k of [...Object.keys(r.main),r.extra])see(k,+f.slice(-1));
 for(const m of Object.values(MOBS))if(!m.raid)for(const [k] of m.drop||[])see(k,m.seq);
 for(const k in W){const m=MATS[k];if(!m||m.char||m.cons||k==='water')continue;MATSEQ[k]=Math.min(9,W[k]);if(W[k]>=10)MATLOW[k]=1;}}
// buyers pay a share of the market price, less for what is common, half again for what any stray dog carries,
// and little for what every market already stocks (FOUND, finds.js)
ingSell=function(k){const m=MATS[k],s=MATSEQ[k];if(!m||m.char||m.cons||!s||k==='water')return 0;const b=dropBest(k),div=FOUND[k]?20:b>=.5?10:b>=.25?7:b>0?4.5:3.5;return Math.max(1,Math.round((IPRICE[s]||IPRICE[5])*PND*hvar(k)/div*(MATLOW[k]?.5:1)));};
// creatures added after the first money pass never got it. Sequence 5 gets a smaller one: its materials already sell for hundreds
for(const m of Object.values(MOBS))if(m.seq<10&&!m._g34&&!m.raw){m.gold=Math.round((m.gold||0)*(m.seq<=5?20:GOLDX[m.seq]||10));m._g34=1;}
