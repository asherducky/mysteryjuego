// ======================= weapons, mastery and armour =======================
// Every weapon has a basic attack and one special. The special unlocks at Mastery 1, by fighting with that weapon.
// dmg/acc as before. shots: separate bullets, each its own hit (hf: share of a full hit each one carries).
// pel: one shot split into that many pellets, tot: their damage together. el: 'mind' hits the Mind bar, 'spirit' is mystical damage to HP; both grow with Spirit.
// mindHit: extra Mind damage on every hit. style: how the attack is animated (vfx/arsenal.js).
const WMAST=[12,45,120];
const wmOf=(m,w)=>{if(!m||m.merc)return 0;if(!m.wm)m.wm=m===me()&&!G.wins?{}:{[m.weapon]:WMAST[0]};return m.wm[w||m.weapon]||0;};
const wmRank=(m,w)=>{const n=wmOf(m,w);return WMAST.filter(x=>n>=x).length;};
const specOf=m=>m&&!m.merc&&SPEC[m.weapon]&&wmRank(m)>=1?SPEC[m.weapon]:null;
function wmGain(m,n=1){if(!m||m.merc)return;const w=m.weapon,b=wmRank(m);wmOf(m);m.wm[w]=(m.wm[w]||0)+n;const r=wmRank(m);if(r>b)setTimeout(()=>toast(`<b style="color:#e0c870">${m.name} · ${ITEMS[w].n} Mastery ${r}</b><br>${r===1?`New special: ${SKILLS[SPEC[w]].n}. ${SKILLS[SPEC[w]].d}`:r===2?'+10% damage with it.':'Its special comes back a round sooner.'}`),500);}
const wmText=m=>{const n=wmOf(m),r=wmRank(m);return r>=3?'Mastery 3':`Mastery ${r} · ${n}/${WMAST[r]}`;};

const WPN=(id,n,dmg,acc,kind,style,price,r,o={},sp)=>{const old=ITEMS[id]||{};ITEMS[id]={...old,slot:'weapon',n,dmg,acc,kind,style,r,ic:['w_'+id,{a:'#888888'}],fx:kind==='gun'?'gun':'arsenal',price:old.myst?old.price:price,...o};
 if(!old.myst&&!o.note)delete ITEMS[id].note;
 const el=ITEMS[id].el,q=dmg>=15?'Heavy':dmg>=8?'Medium':'Light';ITEMS[id].tag=`${q} ${el==='mind'?'Mind':el==='spirit'?'Spirit':'Physical'}${ITEMS[id].mindHit?' + Mind':''}${ITEMS[id].shots?` ×${ITEMS[id].shots}`:''}${ITEMS[id].pel?` · ${ITEMS[id].pel} pellets`:''}`;
 if(sp){const sid='sp_'+(sp.id||id);SPEC[id]=sid;SKILLS[sid]={sp:0,cd:3,tg:'foe',acc:92,wmul:1,...sp,id:undefined,custom:'warts',tag:'Weapon · '+sp.tag};delete SKILLS[sid].id;}
 if((ITEMS[id].r||0)>=2)ITEMS[id].price=priceOf(id)||ITEMS[id].price;};
const X_=(n,tag,d,o)=>({n,tag,d,...o});
// ---- sticks ----
WPN('cane','Walking Cane',6,92,'blunt','swing',6,0,{},X_('Trip','Trip','Hook its legs: 50% it loses its next turn',{ch:'trip',wmul:.9,cd:2,st:{k:'panic',v:1,ch:.5,lab:'Tripped'}}));
WPN('leadcane','Reinforced Cane',9,88,'blunt','smash',18,0,{},X_('Kneecap','Weaken','The lead head, at knee height. Weakened 2',{ch:'low',wmul:1.2,st:{k:'weak',v:2}}));
WPN('morningstar','Morning Star',13,82,'blunt','smash',64,1,{spd:-1},X_('Shatter','Expose','Spikes find the gap in the plate and make it wider. Exposed 3',{ch:'slam',wmul:1.2,st:{k:'exposed',v:3}}));
WPN('sledge','Sledgehammer',17,76,'blunt','smash',70,1,{spd:-3},X_('Ground Slam','All · Daze','Bring it down on the street itself. All foes, 30% dazed',{ch:'quake',tg:'foes',wmul:.8,cd:4,st:{k:'panic',v:1,ch:.3,lab:'Dazed'}}));
WPN('whip','Coachman\'s Whip',6,97,'blunt','whip',12,0,{mindHit:2},X_('Crack of the Whip','Mind · Weaken','The sound alone makes grown men flinch. Heavy Mind damage, Weakened 1',{ch:'crack',el:'mind',wmul:1.9,st:{k:'weak',v:1}}));
WPN('knuckles','Brass Knuckles',5,96,'blunt','punch',8,0,{shots:2,hf:.62},X_('Uppercut','Daze','Under the chin: 35% it loses its next turn',{ch:'upper',wmul:1.5,cd:2,st:{k:'panic',v:1,ch:.35,lab:'Dazed'}}));
// ---- blades ----
WPN('knife','Hunting Knife',5,96,'blade','slash',5,0,{},X_('Hamstring','Bleed','A low cut behind the knee. Bleeding 3',{ch:'low',wmul:.9,cd:2,st:{k:'bleed',v:3}}));
WPN('punchdag','Punch Daggers',5,92,'blade','punch',34,1,{shots:3,hf:.45},X_('Pincushion','5 Hits','Five short stabs, all in the same place',{ch:'flurry',shots:5,hf:.42,acc:90}));
WPN('silverdagger','Silver Dagger',7,95,'blade','thrust',34,1,{mindHit:5,holy:1.4},X_('Pin the Shadow','Mind · Bind Spirits','Nail its shadow to the ground. Half Mind damage; spirits and undead lose a turn',{ch:'pin',wmul:.8,mindMul:3,after:'pin'}));
WPN('swordcane','Sword Cane',8,92,'blade','thrust',28,1,{},X_('Draw and Cut','Heavy','The blade leaves the cane already moving',{ch:'draw',wmul:1.9,cd:2}));
WPN('rapier','Duelling Rapier',9,98,'blade','thrust',52,1,{spd:1},X_('Riposte','Stance · Counter','The next blow against you is turned aside, and answered',{ch:'stance',tg:'self',after:'riposte'}));
WPN('cutlass','Sailor\'s Cutlass',10,88,'blade','slash',38,0,{},X_('Boarding Rush','2 Hits','Shoulder first, then the blade twice',{ch:'cross',shots:2,hf:.85}));
WPN('sabre','Cavalry Sabre',11,87,'blade','slash',48,1,{},X_('Sweeping Cut','All','One wide arc through all of them',{ch:'sweep',tg:'foes',wmul:.75}));
WPN('cleaver','Butcher\'s Cleaver',10,84,'blade','chop',16,0,{},X_('Carve','×2 vs Bleeding','A foe already bleeding takes double. Otherwise it starts: Bleeding 2',{ch:'chop',wmul:1.1,mod:'carve',st:{k:'bleed',v:2}}));
WPN('hatchet','Boarding Axe',12,84,'blade','chop',44,0,{},X_('Split the Guard','Break Ward','Strips Ward and Guard before it lands',{ch:'chop',wmul:1.5,before:'split'}));
WPN('harpoon','Whaling Harpoon',14,82,'blade','thrust',60,1,{},X_('Reel In','Expose','Throw, hook, haul. Exposed 2, and it acts last this round',{ch:'reel',wmul:1.3,after:'last',st:{k:'exposed',v:2}}));
WPN('scythe','Reaping Scythe',15,84,'blade','slash',0,2,{},X_('Harvest','×2 Below 40% HP','Corn is cut when it is ready',{ch:'harvest',wmul:1.2,mod:'harvest'}));
WPN('greatsword','Feysac Greatsword',18,80,'blade','chop',0,2,{spd:-2},X_('Overhead Cleave','Huge · Exposes You','Everything into one swing. You are Exposed 1',{ch:'cleave',wmul:1.9,cd:4,after:'open'}));
WPN('axe','Axe of Hurricane',14,87,'blade','axe',0,2,{note:'+2 Speed · 15% numb · 5% lightning (50% in a storm)'},X_('Hurricane Throw','2 Hits · All','The axe goes round the room and comes back to your hand',{ch:'throw',tg:'foes',shots:2,hf:.45,acc:90,cd:4}));
// ---- guns ----
WPN('derringer','Pocket Derringer',9,88,'gun','gun',30,0,{},X_('Up the Sleeve','Sure Hit','It was in your hand the whole time. Cannot miss',{ch:'quick',wmul:1.9,acc:999,cd:4}));
WPN('revolver','Revolver',6,82,'gun','gun',24,0,{shots:2,hf:.66},X_('Fan the Hammer','6 Shots','Empty the cylinder. Wild, but a lot of lead',{ch:'fan',shots:6,hf:.42,acc:66,cd:4}));
WPN('heavyrev','Heavy Revolver',9,78,'gun','gun',60,1,{shots:2,hf:.68},X_('Through and Through','Pierce · 2 Foes','A round heavy enough to need two people to stop it',{ch:'pierce',tg:'foes',max:2,wmul:1.25}));
WPN('shotgun','Hunting Shotgun',14,80,'gun','gun',58,1,{pel:6,tot:1.15},X_('Both Barrels','12 Pellets · All','Twelve pellets shared among whoever is in front of you',{ch:'blast',tg:'foes',pel:12,tot:1.7,acc:78,cd:4}));
WPN('rifle','Bolt-Action Rifle',12,90,'gun','gun',95,1,{spd:-1},X_('Called Shot','Huge','Breathe out. Wait. Now',{ch:'snipe',wmul:2,acc:105,cd:4}));
WPN('crossbow','Repeating Crossbow',7,86,'gun','bolt',72,1,{shots:3,hf:.46},X_('Barbed Bolts','3 Bolts · Bleed','Barbs go in easier than they come out. Bleeding 3',{ch:'fan',shots:3,hf:.6,st:{k:'bleed',v:3}}));
WPN('repeater','Steam Repeater',10,74,'gun','gun',0,2,{shots:5,hf:.24,spd:-2,lore:'Backlund engineering. It hisses between bursts.'},X_('Empty the Drum','10 Shots · All','Hold the trigger until it stops',{ch:'spray',tg:'foes',shots:10,hf:.25,share:1,acc:70,cd:4}));
WPN('knell','Death Knell',14,86,'gun','gun',0,3,{pel:8,tot:1.2},X_('Slaughter','16 Pellets · Costs HP','The gun wants this more than you do. −8% HP',{ch:'blast',pel:16,tot:2.3,acc:84,cd:4,before:'blood'}));
// ---- weapons that strike the mind ----
WPN('fork','Silver Tuning Fork',9,95,'focus','wave',30,1,{el:'mind'},X_('Dissonance','All · Mind','One wrong note, held until something gives',{ch:'waves',tg:'foes',el:'mind',wmul:.85}));
WPN('ritualknife','Ritual Knife',6,93,'blade','slash',55,1,{mindHit:7},X_('Cut the Thread','Mind','Not the body. The thing holding it up',{ch:'thread',el:'mind',wmul:2.2}));
WPN('lantern','Medium\'s Lantern',12,95,'focus','wave',0,2,{el:'mind',lore:'The flame leans toward the dead.'},X_('Show Them','Mind · Reveal','Lift the shutter and let them see what stands behind you. Revealed 3',{ch:'lamp',el:'mind',wmul:1.7,st:{k:'revealed',v:3}}));
WPN('violin','Dirge Violin',12,94,'focus','wave',0,2,{el:'mind',spd:1,lore:'Strung with something that was never a cat.'},X_('Danse Macabre','All · Mind · Weaken','Nobody dances to it twice. Weakened 1',{ch:'waves',tg:'foes',el:'mind',wmul:.8,cd:4,st:{k:'weak',v:1}}));
WPN('dreamcutter','Dream-Cutter',13,89,'blade','slash',0,3,{mindHit:9,lore:'It has never been sharpened. It has never needed to be.',draw:'You sleep badly: −6 max HP.',hp:-6,glow:'#c0a0ff'},X_('Waking Cut','HP and Mind','Cuts the sleeper and the dream together',{ch:'cross',shots:2,hf:.8,mindMul:1.4,cd:3}));
WPN('skull','Whispering Skull',15,96,'focus','wave',0,3,{el:'mind',lore:'It knows a great many names.',draw:'It talks at night: −8 max Mind.',mind:-8,glow:'#a0e0c0'},X_('It Knows Your Name','Mind · Daze','It says the name. 50% the foe loses a turn',{ch:'name',el:'mind',wmul:1.7,cd:4,st:{k:'panic',v:1,ch:.5,lab:'Named'}}));
// ---- mystical damage to the body ----
WPN('grimoire','Annotated Grimoire',12,96,'focus','bolt2',60,1,{el:'spirit'},X_('Read Aloud','Spirit','The margin notes are the dangerous part',{ch:'pages',el:'spirit',shots:4,hf:.5}));
WPN('sunmace','Sun-Blessed Mace',14,86,'blunt','smash',0,2,{el:'spirit',holy:1.4,lore:'Warm to the touch, even in Amantha.'},X_('Consecrate','Spirit · Heal Party','Light comes up out of the ground. Your party heals 8%',{ch:'pillar',el:'spirit',wmul:1.4,cd:4,after:'bless'}));
WPN('stormrod','Stormglass Rod',14,93,'focus','arc',0,2,{el:'spirit',lore:'A storm in a glass, and the glass is cracked.'},X_('Arc','Chain · All','Hits one foe, then jumps to the rest for half',{ch:'chain',tg:'foes',el:'spirit',wmul:1.3,chain:1}));
delete ITEMS.knell.shots;

// ======================= armour =======================
// red / mred: physical / Mind damage taken off. evade: chance to avoid a hit. thorn: share sent back. ward0: Ward at the start of a fight (share of max HP)
Object.assign(ICONS,{
 cuirass:p=>({c:[Cp([8,4.5],[8,12],4.4,3.8,p.a,{lit:.1}),Cp([3.6,4.5],[3.6,5.5],1.8,1.6,p.a,{z:1}),Cp([12.4,4.5],[12.4,5.5],1.8,1.6,p.a,{z:1})],lines:[[8,3,8,13,p.b],[5,10,11,10,p.b]],dots:[[6,6,p.c],[7,5,p.c],[6,7,p.c]]}),
 cloak:p=>({c:[Cp([8,3],[8,3.6],2.6,2.6,p.a),Cp([8,6],[8,13],3,5.6,p.a)],lines:[[8,6,8,15,p.b],[5,9,4,15,p.b],[11,9,12,15,p.b]],dots:[[8,4,'#0a0a10'],[7,4,'#0a0a10'],[9,4,'#0a0a10'],[8,6,p.d]]})});
const ARM=(id,n,ic,pal,price,r,o,vis)=>{ITEMS[id]={slot:'body',n,ic:[ic,pal],price,r,...o,vis};if(r>=2)ITEMS[id].price=priceOf(id)||price;};
ARM('jerkin','Boiled Leather Jerkin','vest',{a:'#6a4428',b:'#3a2414',c:'#9a6a42',d:'#c9a24a'},16,0,{hp:9},{coat:'#6a4428',trim:'#3a2414'});
ARM('gown','Scholar\'s Gown','robe',{a:'#2a3450',b:'#161c30',c:'#5a6a90',d:'#c9a24a'},44,0,{mind:6,sp:5},{coat:'#2a3450',trim:'#c9a24a',long:1});
ARM('dancer','Stage Costume','coat',{a:'#8a2a4a',b:'#4a1428',c:'#c85a7a',d:'#f0d080'},46,1,{hp:3,spd:4},{coat:'#8a2a4a',trim:'#f0d080'});
ARM('mail','Chain Shirt','vest',{a:'#7a7e8c',b:'#4a4e5a',c:'#b8bcc8',d:'#8a8e9c'},75,1,{hp:18,red:.05,spd:-2},{coat:'#6a6e7c',trim:'#3a3e4a',plates:1});
ARM('stormcoat','Punisher\'s Stormcoat','coat',{a:'#24405e',b:'#12243a',c:'#4a7098',d:'#d0d8e8'},90,1,{hp:12,mind:4,red:.04},{coat:'#24405e',trim:'#d0d8e8',long:1});
ARM('nightcoat','Nighthawk\'s Greatcoat','coat',{a:'#22222e',b:'#101018',c:'#4a4a62',d:'#a03040'},90,1,{hp:8,mind:12},{coat:'#22222e',trim:'#a03040',long:1});
ARM('divesuit','Diver\'s Pressure Suit','cuirass',{a:'#8a6a34',b:'#4a3818',c:'#d0a858',d:'#c9a24a'},120,1,{hp:30,red:.08,spd:-4},{coat:'#7a5e30',trim:'#d0a858',plates:1});
ARM('furs','Amantha Furs','coat',{a:'#8a7a66',b:'#524636',c:'#c8b8a0',d:'#e8e0d0'},0,2,{hp:24,mind:8,warm:1,note:'Warm: Blizzards don\'t wear down your Mind'},{coat:'#7a6a56',trim:'#e8e0d0',long:1});
ARM('vestments','Bishop\'s Vestments','robe',{a:'#e8e2d4',b:'#a8a294',c:'#ffffff',d:'#d04040'},0,2,{mind:26,mred:.1},{coat:'#d8d2c4',trim:'#b03030',long:1,robe:1});
ARM('mirrorcoat','Coat of Small Mirrors','coat',{a:'#8a9ab0',b:'#4a5a70',c:'#f0f8ff',d:'#ffffff'},0,2,{hp:8,evade:.12,lore:'You are always slightly to the left of where they look.'},{coat:'#7a8aa0',trim:'#f0f8ff',long:1});
ARM('bramblecoat','Bramblehide Coat','coat',{a:'#3e5a30',b:'#20301a',c:'#7a9a50',d:'#a04030'},0,2,{hp:16,thorn:.25,lore:'Still growing, a little.'},{coat:'#3e5a30',trim:'#7a9a50',long:1});
ARM('harness','Steam Harness','cuirass',{a:'#5a5a66',b:'#2e2e38',c:'#c07a3a',d:'#c9a24a'},0,2,{hp:22,dmgB:4,spd:-2,lore:'The pistons do half the work and all of the shouting.'},{coat:'#4a4a56',trim:'#c07a3a',plates:1});
ARM('spiritsilk','Spirit-Silk Dress Coat','robe',{a:'#5a4a8a',b:'#2e2450',c:'#a890e0',d:'#e0d8ff'},0,2,{mind:14,sp:12},{coat:'#5a4a8a',trim:'#e0d8ff',long:1});
ARM('gargoylehide','Gargoyle-Hide Coat','cuirass',{a:'#6a6a7a',b:'#383844',c:'#a0a0b4',d:'#8a8a9a'},0,3,{hp:34,red:.14,spd:-2,lore:'It was a statue first, then a monster, now a coat.'},{coat:'#5a5a6a',trim:'#a0a0b4',long:1,plates:1});
ARM('shroud','Shroud of the Quiet Dead','cloak',{a:'#8a9a94',b:'#46544e',c:'#d0e0d8',d:'#e8f0ec'},0,3,{mind:20,evade:.1,mred:.12,hp:-4,draw:'Cold: −4 max HP.',lore:'The dead mistake you for one of theirs, for a moment.',glow:'#b0d0c0'},{coat:'#6a7a74',trim:'#d0e0d8',long:1,robe:1});
ARM('titanplate','Giant King\'s Plate','cuirass',{a:'#a07a3a',b:'#5a4018',c:'#f0c870',d:'#e04030'},0,3,{hp:52,red:.12,ward0:.1,spd:-4,draw:'Made for someone eleven feet tall: −4 Speed.',lore:'Beaten out of one shoulder guard.'},{coat:'#8a6830',trim:'#f0c870',plates:1});
// older coats keep pace
Object.assign(ITEMS.vest,{hp:14,red:.03});Object.assign(ITEMS.duster,{hp:9});
const _itemDescArs=itemDesc;itemDesc=function(id){const i=ITEMS[id],s=[_itemDescArs(id)];const pc=v=>Math.round(v*100)+'%';
 if(i.slot==='weapon'){if(i.mindHit)s.push(`+${i.mindHit} Mind damage per hit, before Spirit`);if(i.holy)s.push('+40% to undead and spirits');}
 if(i.red)s.push(`−${pc(i.red)} physical damage taken`);if(i.mred)s.push(`−${pc(i.mred)} Mind damage taken`);if(i.evade)s.push(`${pc(i.evade)} chance to avoid a hit`);if(i.thorn)s.push(`Sends ${pc(i.thorn)} of a hit back`);if(i.ward0)s.push(`Starts a fight with Ward (${pc(i.ward0)} of HP)`);
 return s.filter(Boolean).join(' · ');};
const _itemTipArs=itemTip;itemTip=function(id){let h=_itemTipArs(id);const sp=ITEMS[id].slot==='weapon'&&SKILLS[SPEC[id]];if(!sp)return h;const u=G&&G.party&&G.party.find(m=>m.weapon===id&&!m.merc),who=u&&G.party.length>1?u.name.split(' ')[0]+': ':'';
 return h+`<div class=small style='color:#e0c870'>Special (Mastery 1) · ${sp.n}</div><div class=small>${sp.tag.replace('Weapon · ','')}. ${sp.d}.</div>${u?`<div class=small style='color:#8ff0a0'>${who}${wmText(u)}</div>`:''}`;};

// ======================= where to get it =======================
const ARMS={tingen:['whip','cleaver','hatchet','derringer','punchdag','rapier','jerkin'],
 backlund:['heavyrev','silverdagger','morningstar','sledge','rifle','crossbow','fork','grimoire','ritualknife','repeater','violin','mail','dancer','gown','nightcoat','harness','vestments'],
 pritz:['cutlass','hatchet','harpoon','rifle','jerkin','stormcoat','divesuit'],sea:['cutlass','harpoon','divesuit'],
 bayam:['cutlass','harpoon','ritualknife','lantern','stormcoat','bramblecoat','spiritsilk'],
 amantha:['greatsword','scythe','sunmace','stormrod','furs','mirrorcoat','gargoylehide']};
const armsBox=()=>{const L=(ARMS[G.region]||[]).filter(k=>ITEMS[k]);if(!L.length)return '';const T=(t,s)=>{const a=L.filter(k=>ITEMS[k].slot===s);return a.length?`<b>${t}</b><div class="inv">${a.map(k=>buyTile(k,ITEMS[k].price)).join('')}</div>`:'';};
 return `<div class="box" style="margin-top:10px">${T('Weapons','weapon')}${T('Armour','body')}</div>`;};
const _pShopArs=pShop;pShop=function(){return _pShopArs()+(G.region==='backlund'?'':armsBox());};
function pArms(){AFTER.push(()=>drawRoom('vscene','shop'));return `<h2>Gunsmith &amp; Armourer</h2><p class="small">${cash(G.money)} · click an item to look at it ${backT}</p><canvas class="scene" id="vscene" width="1128" height="200" style="margin-top:10px"></canvas>
 <div class="say"><span style="color:#c9a24a;font-style:normal">Armourer:</span> "Paperwork first, if you have it. If you haven't, we'll call it a hunting club."</div>${armsBox()}`;}
const _townArs=townBuildings;townBuildings=function(){const b=_townArs();if(G.region==='backlund')b.splice(2,0,{id:'arms',n:'Gunsmith & Armourer',sign:'ARMS',col:'#4a3a30',roof:'#201814',awn:['#6a3a22','#d8ccb0'],go:"page('arms')"});return b;};
// the good ones are also carried by things that don't want to give them up
for(const [m,id,c] of [['hrolf','greatsword',.5],['hrolf','titanplate',.2],['gatekeeper','scythe',.5],['gatekeeper','shroud',.3],['gargoyle','gargoylehide',.06],['dreamcatcher','dreamcutter',.05],['maddreams','skull',.05],['deathshadow','shroud',.03],['dawnrooster','sunmace',.06],['bellkeeper','violin',.25],['pcaptain','harpoon',.4],['warden','lantern',.12],['rogue6','repeater',.06],['rogue6','spiritsilk',.06],['rogue5','stormrod',.06],['rogue5','mirrorcoat',.06],['stonegiant','titanplate',.04],['chimetree','bramblecoat',.08],['silverbear','furs',.12],['feudallord','greatsword',.08],['palelich','skull',.04],['mdragon','sunmace',.1],['tris','ritualknife',.3]])
 if(MOBS[m]&&ITEMS[id])(MOBS[m].art=MOBS[m].art||[]).push([id,c]);
