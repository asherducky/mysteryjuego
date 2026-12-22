// ======================= POTIONS =======================
let PM='me';
function pPotion(){return pCraft();} // replaced by ui/crafting.js
function drink(f){const m=G.party.find(x=>x.id===PM);const r=RECIPE[f],path=f.replace(/\d/g,''),s=+f.slice(-1),ch='c_'+f;
 if(Object.keys(r.main).every(x=>hasMat(x)))Object.keys(r.main).forEach(x=>G.mats[x]--);else G.mats[ch]--;G.mats.water--;G.mats[r.extra]--;
 const chance=drinkCh(m);
 if(Math.random()*100>=chance){m.dig=Math.floor(m.dig/2);save();toast(`The potion burns. ${m.name} barely keeps control. Ingredients lost, digestion halved.`);page();return;}
 m.path=path;m.seq=s;m.dig=0;{const c=capsOf(m);for(const k in STATS)m.st[k]=Math.max(m.st[k],Math.floor(c[k]*.7*10)/10);}autoSlot(m);save();
 toast(`${m.name} is now a ${PATHS[path].seq[seqIdx(s)]}. New abilities: ${PATHS[path].sk[seqIdx(s)].map(x=>SKILLS[x].n).join(', ')}.`);page('party');}
