// ---- armour by Sequence: three new coats for the top, then the numbers from core/scaling.js go in ----
ARM('hrolfmail','Hrolf\'s Cast-off Mail','vest',{a:'#5a6a7a',b:'#2e3844',c:'#a8c0d4',d:'#e8f4ff'},0,2,{red:.08,warm:1,note:'Warm: Blizzards don\'t wear down your Mind',lore:'He outgrew it. You will not.'},{coat:'#4e5e6e',trim:'#c8dcec',long:1,plates:1});
ARM('vigilcoat','Evernight Vigil Coat','coat',{a:'#1a1a2c',b:'#0c0c18',c:'#4a4a7a',d:'#e0d8ff'},0,3,{red:.06,mred:.06,lore:'Worn by those who sit with the dead until morning.'},{coat:'#1a1a2c',trim:'#a8a0d8',long:1});
ARM('starrobe','Robe of Fixed Stars','robe',{a:'#1c2a54',b:'#0e1630',c:'#5a78c0',d:'#fff0b0'},0,3,{sp:20,mred:.12,lore:'The constellations on it are correct for a night that has not happened yet.'},{coat:'#1c2a54',trim:'#fff0b0',long:1,robe:1});
gearNumbers();
ARMS.pritz.push('mail','vest');ARMS.bayam.push('divesuit');ARMS.amantha.push('hrolfmail','vigilcoat','starrobe','titanplate');
// shops keep armour for people strong enough to wear it
const _buyTileSc=buyTile;buyTile=function(id,p,...a){if(armourOK(id))return _buyTileSc(id,p,...a);
 return `<div class="tile dis" data-tip="${esc(itemTip(id)+`<div class=small style='color:#e8a49a'>Kept under the counter until someone in your party is Sequence ${ITEMS[id].sq}.</div>`)}">${itemIcon(id)}<span class="n">${ITEMS[id].n}</span><span class="p" style="color:#e8a49a">Sequence ${ITEMS[id].sq}</span></div>`;};
const _buyItemSc=buyItem;buyItem=function(id,p){if(!armourOK(id))return toast(`Not for you yet. Sequence ${ITEMS[id].sq} or better.`);return _buyItemSc(id,p);};
const _itemDescSc=itemDesc;itemDesc=function(id){const i=ITEMS[id],P=v=>(v>0?'+':'−')+Math.abs(Math.round(v*100))+'%',s=[];if(i.hpp)s.push(P(i.hpp)+' HP');if(i.mindp)s.push(P(i.mindp)+' Mind');if(i.sq&&i.sq<10)s.push(`Made for Sequence ${i.sq}`);return [_itemDescSc(id),...s].filter(Boolean).join(' · ');};
// descriptions show the amount this person would really get: "+14 HP" and "Ward 18" grow with the Sequence
const fixText=(d,f)=>String(d).replace(/\+(\d+) (HP|Mind)\b/g,(m,n,w)=>`+${Math.max(1,Math.round(n*f))} ${w}`).replace(/\bWard (\d+)\b/g,(m,n)=>`Ward ${Math.max(1,Math.round(n*f))}`);
const _actorSkillsSc=actorSkills;actorSkills=function(){const p=B.P[B.actor],r=_actorSkillsSc();return p?r.map(a=>a.d&&/^use_/.test(a.id)===false?{...a,d:fixText(a.d,fixOf(p))}:a):r;};
const _pAbilSc=pAbil;pAbil=function(){const h=_pAbilSc(),m=G.party.find(x=>x.id===AB);return m?fixText(h,fixOf(derived(m))):h;};

// ---- hits raised after the bots' first pass: these pathways finished fights slowest ----
for(const [id,b] of Object.entries({relic:21,starcurse:23,nitro:11,shadowsummon:19,shadowcurse:15,bloodthorns:13,fleshbomb:18,dawnsword:32,stolenfire:19,silver:14,psylash:12,torture:14}))if(SKILLS[id]&&SKILLS[id].hit)SKILLS[id].hit.base=b;
