// ===================== Beyond the Fog: game layer =====================
var weather='clear';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rand=a=>a[Math.random()*a.length|0];
const $=id=>document.getElementById(id);
for(const k in U)delete U[k];

// ---------------- data ----------------
const WEATHER={
 clear:{n:'Calm Night',d:'',ch:0},
 rain:{n:'Rain',d:'Firearms −20% hit · Blades & blunt +20% dmg',ch:8,mob:'sailor'},
 fog:{n:'Thick Fog',d:'All attacks −15% hit (firearms −25%) · Mind dmg +30%',ch:5,mob:'wraith'},
 crimson:{n:'Crimson Moon',d:'Enemies +25% dmg · Double loot',ch:2,mob:'moonmad'}
};
const EL={phys:'#e6e6ea',fire:'#ff9a3c',mind:'#c8a0ff',spirit:'#f0d070',heal:'#8ff0a0'};
const STATUS={
 revealed:{g:'◉',c:'#c9a24a',n:'Revealed',d:'Its next moves are visible. Party +15% hit on it.'},
 exposed:{g:'✜',c:'#ff7050',n:'Exposed',d:'Takes +25% damage.'},
 trap:{g:'⚠',c:'#d8b070',n:'Trapped',d:'Its next attack triggers the trap and is cancelled.'},
 sense:{g:'◇',c:'#f0d070',n:'Danger Sense',d:'Dodges the next attack.'},
 guard:{g:'⛨',c:'#8ab8e8',n:'Guarding',d:'Next hit −50%.'},
 ward:{g:'◈',c:'#c4ecff',n:'Ward',d:'Absorbs damage.'},
 panic:{g:'✺',c:'#c8a0ff',n:'Panicked',d:'Loses its next turn.'},
 enraged:{g:'☠',c:'#ff3040',n:'Lost Control',d:'+30% damage, new attacks.'}
};
const WEAPONS={
 cane:{n:'Cane',tag:'Light Physical',d:'Single · 90% hit',dmg:6,acc:90,fx:'cane',kind:'blunt'},
 revolver:{n:'Revolver',tag:'Light Physical ×2',d:'Single · 80% hit per shot',dmg:4,acc:80,fx:'gun',kind:'gun',shots:2},
 knife:{n:'Knife',tag:'Light Physical',d:'Single · 95% hit',dmg:5,acc:95,fx:'knife',kind:'blade'}
};
// skills: tg foe|ally|self
const SKILLS={
 guard:{n:'Guard',sp:0,tg:'self',tag:'Defend',d:'Next hit −50%, +6 Mind'},
 trap:{n:'Set Trap',sp:5,tg:'foe',tag:'Medium Physical',d:'Fires on its next attack and cancels it'},
 track:{n:'Track Prey',sp:4,tg:'foe',tag:'Debuff',d:'Exposed: +25% dmg taken, 2 rounds'},
 vision:{n:'Spirit Vision',sp:5,tg:'foe',tag:'Reveal',d:'See its next moves · +15% hit on it'},
 sense:{n:'Danger Sense',sp:5,tg:'ally',tag:'Protect',d:'Ally dodges the next attack'},
 unsettle:{n:'Unsettle',sp:5,tg:'foe',tag:'Medium Mind',d:'Read its fears · reveals next move'},
 reassure:{n:'Reassure',sp:4,tg:'ally',tag:'Restore Mind',d:'Ally +15 Mind'},
 patch:{n:'Patch Up',sp:0,tg:'ally',tag:'Heal',d:'Ally +10 HP'}
};
// From the LotM wiki: pathway, tarot card, main abilities, Sequence names
const PATHS={
 fool:{n:'Fool',alias:'Seer Pathway',tarot:'The Fool',abil:'Divination · Illusion · Shapeshifting · Puppetry · Concealment · History · Miracles · Grafting · Fooling',
  seq:['Seer','Clown','Magician','Faceless','Marionettist','Bizarro Sorcerer','Scholar of Yore','Miracle Invoker','Attendant of Mysteries','Fool'],
  s9:'No physical gain or combat aid. Spirituality, intuition and memory grow; Spirit Vision and divination arts.',skills:['vision','sense'],bonus:{sp:12,mind:10},
  s8:'Clown: body control, acrobatics, controlled expressions, thrown cards.',s7:'Magician: Damage Transfer, Paper Figurine Substitute, Flame Jump, Air Bullet and other "spells".'},
 red:{n:'Red Priest',alias:'Hunter / War Pathway',tarot:'The Chariot',abil:'Pyromancy · Steel Manipulation · Conspiracy · Provocation · Weakness Culling · Weapon Augmentation · Weather Control · Conquering',
  seq:['Hunter','Provoker','Pyromaniac','Conspirer','Reaper','Iron-blooded Knight','War Bishop','Weather Warlock','Conqueror','Red Priest'],
  s9:'Strength of a bear, agility of a cat, natural healing. Senses sharp enough to track by scent and see faint footprints. Traps.',skills:['trap','track'],bonus:{hp:14},
  s8:'Provoker: Provocation that makes targets lose composure.',s7:'Pyromaniac: conjure and compress flame: Fireball, Fire Armor and more.'},
 vis:{n:'Visionary',alias:'Spectator Pathway',tarot:'Justice',abil:'Mind Reading · Psychoanalysis · Mental Manipulation · Dream Manipulation · Mind World · Dream Weaving · Discernment',
  seq:['Spectator','Telepathist','Psychiatrist','Hypnotist','Dreamwalker','Manipulator','Dream Weaver','Discerner','Author','Visionary'],
  s9:'Sharper observation, inference and memory. Reads body language from across a ballroom.',skills:['unsettle','reassure'],bonus:{mind:18},
  s8:'Telepathist: reads deeper, into aura and Ether Body.',s7:'Psychiatrist: Frenzy (heavy mind damage), calming, stronger body.'}
};
const FUTURE=[['Error','Marauder'],['Door','Apprentice'],['Sun','Bard'],['Tyrant','Sailor'],['White Tower','Reader'],['Hanged Man','Secrets Supplicant'],['Darkness','Sleepless'],['Death','Corpse Collector'],['Twilight Giant','Warrior'],['Demoness','Assassin'],['Hermit','Mystery Pryer'],['Paragon','Savant'],['Wheel of Fortune','Monster'],['Mother','Planter'],['Moon','Apothecary'],['Abyss','Criminal'],['Chained','Prisoner'],['Black Emperor','Lawyer'],['Justiciar','Arbiter']];
const MATS={
 ash:{n:'Ritual Ash',d:'Scraped from a cultist\'s censer.'},
 fang:{n:'Hound Fang',d:'Still cold from the shadows.'},
 pearl:{n:'Brine Pearl',d:'Only Drowned Sailors carry these. Rain only.'},
 tear:{n:'Wraith Tear',d:'Condensed from a Mist Wraith. Fog only.'},
 shard:{n:'Crimson Shard',d:'Moonlight made solid. Crimson Moon only.'},
 core:{n:'Beyonder Characteristic',d:'What remains of a Beyonder. Extremely rare.'}
};
const RECIPE={fool:{ash:2,tear:1},red:{fang:3,pearl:1},vis:{ash:1,fang:1,tear:1}};
const MARKET={pearl:30,tear:30,shard:45};
const MOBS={
 cultist:{n:'Cultist',hp:26,mind:24,atk:6,spd:8,moves:['strike','curse','curse'],drop:[['ash',.6]],gold:4,look:{coat:'#4a1420',trim:'#a3263a',pants:'#200a10',hat:'hood',hair:'#000',skin:'#2a1a1a',eye:'#ff3040',acc:'#ff3040',long:1,robe:1}},
 hound:{n:'Shadow Hound',hp:22,mind:16,atk:5,spd:12,moves:['bite','bite','pounce'],drop:[['fang',.6]],gold:3,hound:1},
 acolyte:{n:'Fog Acolyte',hp:34,mind:30,atk:7,spd:9,moves:['strike','curse','ward'],drop:[['ash',.7]],gold:6,look:{coat:'#3a3a52',trim:'#9a9ab8',pants:'#1a1a28',hat:'hood',hair:'#000',skin:'#2a2a3a',eye:'#c0c8ff',acc:'#c0c8ff',long:1,robe:1}},
 sailor:{n:'Drowned Sailor',hp:34,mind:20,atk:7,spd:7,moves:['strike','drag'],drop:[['pearl',1]],gold:6,weather:'rain',look:{coat:'#2a4a4a',trim:'#6ab0a0',pants:'#1a2a2a',hat:'cap',hair:'#1a2a20',skin:'#7a9a90',eye:'#a0fff0',acc:'#6ab0a0'}},
 wraith:{n:'Mist Wraith',hp:24,mind:40,atk:6,spd:11,moves:['wail','strike','wail'],dodge:20,drop:[['tear',1]],gold:5,weather:'fog',look:{coat:'#8a8e9a',trim:'#d0d4e0',pants:'#5a5e6a',hat:'hood',hair:'#000',skin:'#b0b4c0',eye:'#ffffff',acc:'#ffffff',long:1,robe:1}},
 moonmad:{n:'Moon-mad Cultist',hp:32,mind:20,atk:9,spd:10,moves:['strike','strike','curse'],drop:[['shard',1]],gold:8,weather:'crimson',look:{coat:'#8a1020',trim:'#ff5060',pants:'#300a10',hat:'hood',hair:'#000',skin:'#3a1a1a',eye:'#ffd040',acc:'#ff5060',long:1,robe:1}},
 lostb:{n:'Lost Beyonder',hp:90,mind:60,atk:9,spd:9,moves:['strike','curse','strike'],boss:1,drop:[['core',.5],['ash',1],['tear',.5]],gold:30,look:{coat:'#2a0a3a',trim:'#b04cff',pants:'#14061c',hat:'top',hair:'#000',skin:'#5a4a6a',eye:'#e060ff',acc:'#b04cff',long:1}}
};
const MOVES={strike:{n:'Strike',g:'⚔',el:'phys',m:1},bite:{n:'Bite',g:'⚔',el:'phys',m:1},pounce:{n:'Pounce',g:'⚔⚔',el:'phys',m:1.7},
 curse:{n:'Curse',g:'☾',el:'mind',m:1.3},drag:{n:'Drag Under',g:'⚔☾',el:'phys',m:1.3,mind:.6},wail:{n:'Wail',g:'☾☾',el:'mind',m:.8,all:1},
 ward:{n:'Ward',g:'◈',self:1},wave:{n:'Madness Wave',g:'☾☾',el:'mind',m:1.1,all:1}};
const LOCS=[
 {id:'east',n:'East End Alleys',d:'Petty cultists and stray shadows. 1–2 foes.',pool:['cultist','hound'],cnt:[1,2]},
 {id:'docks',n:'The Docks',d:'Organised cults. 2–3 foes.',pool:['cultist','hound','acolyte'],cnt:[2,3]},
 {id:'boss',n:'The Old Chapel',d:'A Beyonder lost control here. Boss fight. Sequence 9 recommended.',boss:1}
];
const MERCS={
 thug:{n:'Thug',cost:12,hp:44,mind:24,sp:0,spd:8,weapon:'cane',skills:['guard'],look:{coat:'#4a3a2a',trim:'#8a6a4a',hat:'cap'}},
 marksman:{n:'Marksman',cost:15,hp:28,mind:28,sp:0,spd:10,weapon:'revolver',skills:['guard'],look:{coat:'#2a3a2a',trim:'#7a9a6a',hat:'wide'}},
 doctor:{n:'Street Doctor',cost:18,hp:26,mind:34,sp:0,spd:9,weapon:'knife',skills:['patch'],look:{coat:'#3a3a3a',trim:'#e8e8e8',hat:'bowler'}}
};
const NAMES=['Tom','Ada','Bill','Rose','Jack','Nell','Hugh','Mabel','Silas','Ivy'];
const COATS2=['#7a2a22','#575b6a','#2f4a6e','#2e5a3a','#5a3a6e','#6e5a2a','#3a3a3a','#7a4a2a','#1c1c24'];
const TRIMS2=['#d88a4a','#c9c3b4','#9ab8d8','#c9a24a','#b0d0a0','#e0a0c0','#e8e8e8'];
const HAIRS=['#1c1820','#3a2418','#5a3a22','#8a6a3a','#c8b080','#7a2a1a','#d0d0d0'];
const SKINS=['#f0d0b0','#e2c4a6','#c99a78','#a87850','#7a5034','#5a3a24'];
const HATS2=['top','bowler','wide','cap','none'];

// ---------------- save ----------------
let G=null; // persistent game
function save(){try{localStorage.setItem('btf_save',JSON.stringify(G));}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem('btf_save'));}catch(e){return null;}}
function member(id){return G.party.find(m=>m.id===id);}
function maxStats(m){
 if(m.merc){const c=MERCS[m.cls];return {hp:c.hp,mind:c.mind,sp:c.sp,spd:c.spd};}
 const b=m.path?PATHS[m.path].bonus:{};return {hp:38+(b.hp||0),mind:34+(b.mind||0),sp:16+(b.sp||0),spd:10};
}
function skillsOf(m){
 const s=[{weapon:m.weapon}];
 if(m.merc)return s.concat(MERCS[m.cls].skills);
 s.push('guard');if(m.path)s.push(...PATHS[m.path].skills);return s;
}
function seqLabel(m){return m.merc?'Mercenary':m.path?`Sequence 9 · ${PATHS[m.path].seq[0]}`:'Not a Beyonder';}

// ---------------- screens ----------------
let screenFn=null;
function show(fn){screenFn=fn;$('screen').classList.add('on');$('bov').style.display='none';$('skills').innerHTML='';$('hint').textContent='';fn();}
function hideScreen(){$('screen').classList.remove('on');$('bov').style.display='';screenFn=null;}
function redraw(){if(screenFn)screenFn();}
const S_=h=>$('screen').innerHTML=h;

function mainMenu(){
 for(const k in U)delete U[k];weather='clear';
 show(()=>{const sv=load();S_(`<div class="title"><h1>BEYOND THE FOG</h1><div class="sub">A LORD OF THE MYSTERIES FAN PROTOTYPE</div>
 <div class="menu">${sv?`<button onclick="G=load();hub()">Continue · ${sv.party[0].name}</button>`:''}
 <button onclick="creator()">New Game</button><button onclick="indexScreen('paths',mainMenu)">Index</button></div></div>`);});
}
// --- character creator
let CC;
function creator(){
 CC={name:'',look:{coat:'#2f4a6e',trim:'#c9c3b4',hat:'bowler',hair:'#3a2418',skin:'#e2c4a6',long:1},weapon:'cane'};
 show(drawCreator);
}
function drawCreator(){
 const L=CC.look,sw=(arr,key)=>arr.map(c=>`<span class="sw ${L[key]===c?'on':''}" style="background:${c}" onclick="CC.look.${key}='${c}';drawCreator()"></span>`).join('');
 S_(`<div class="pnl"><h2>Create your character</h2><div class="grid2"><div>
 <h3>Name</h3><input type="text" id="ccname" maxlength="16" placeholder="Name" value="${CC.name}" oninput="CC.name=this.value">
 <h3>Coat</h3>${sw(COATS2,'coat')}<h3>Trim</h3>${sw(TRIMS2,'trim')}
 <h3>Hat</h3>${HATS2.map(h=>`<span class="opt ${L.hat===h?'on':''}" onclick="CC.look.hat='${h}';drawCreator()">${h}</span>`).join('')}
 <h3>Coat length</h3><span class="opt ${L.long?'on':''}" onclick="CC.look.long=1;drawCreator()">long</span><span class="opt ${!L.long?'on':''}" onclick="CC.look.long=0;drawCreator()">short</span>
 <h3>Hair</h3>${sw(HAIRS,'hair')}<h3>Skin</h3>${sw(SKINS,'skin')}
 <h3>Weapon</h3>${Object.entries(WEAPONS).map(([k,w])=>`<span class="opt ${CC.weapon===k?'on':''}" onclick="CC.weapon='${k}';drawCreator()">${w.n}</span>`).join('')}
 <p class="small">${WEAPONS[CC.weapon].tag} · ${WEAPONS[CC.weapon].d}</p>
 </div><div style="text-align:center"><canvas id="prev" width="240" height="300" style="width:240px;border:1px solid #3a3242;background:#2a2d35;image-rendering:pixelated"></canvas>
 <p class="small" style="margin-top:10px">You start as an ordinary person: no Sequence, no allies. Fight, gather materials, and find a potion formula.</p>
 <div style="margin-top:16px">${CC.edit?'<button onclick="partyScreen()">Back</button> <button onclick="saveLook()" style="border-color:#c9a24a">Save</button>':'<button onclick="mainMenu()">Back</button> <button onclick="finishCreator()" style="border-color:#c9a24a">Begin</button>'}</div></div></div></div>`);
 drawPreview('prev',lookUnit(CC.look,CC.weapon,120,280));
 const n=$('ccname');n.focus();n.setSelectionRange(n.value.length,n.value.length);
}
function lookUnit(L,weapon,x,y){return {x,y,coat:L.coat,trim:L.trim,pants:'#22212a',hat:L.hat,hair:L.hair,skin:L.skin,eye:'#2a2030',acc:L.trim,long:L.long,cane:weapon==='cane'?1:0,knife:weapon==='knife'?1:0};}
function drawPreview(id,u){const c=$(id);if(!c)return;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#2a2d35';x.fillRect(0,0,c.width,c.height);x.fillStyle='#1e2026';x.fillRect(0,c.height-30,c.width,30);
 const sv=CX;CX=x;person(u,false);CX=sv;}
function finishCreator(){
 const name=(CC.name||'').trim()||'Nameless';
 G={party:[{id:'me',name,look:CC.look,weapon:CC.weapon,path:null}],money:20,mats:{},seen:{},wins:0,merc:0};
 save();hub();
}
// --- hub
function hub(){
 hideScreen();setupHubScene();
 show(()=>{const me=G.party[0];
 S_(`<div class="pnl"><h2>Tingen · Night<span class="back small money">£${G.money}</span></h2>
 <p>${me.name} · ${seqLabel(me)} · Party ${G.party.length}/3</p>
 <h3>Go out</h3><div class="grid3">${LOCS.map(l=>`<div class="box loc" onclick="startFight('${l.id}')"><b style="font-weight:normal;color:#e8e2d4">${l.n}</b><p class="small">${l.d}</p></div>`).join('')}</div>
 <p class="small" style="margin-top:6px">Weather is rolled when you go out: usually calm, sometimes rain, fog or (rarely) a Crimson Moon, which bring unique foes and materials.</p>
 <h3>Town</h3><div class="grid3">
 <div class="box loc" onclick="partyScreen()"><b style="font-weight:normal">Party</b><p class="small">Members, potions, mercenaries</p></div>
 <div class="box loc" onclick="marketScreen()"><b style="font-weight:normal">Black Market</b><p class="small">Buy rare materials</p></div>
 <div class="box loc" onclick="indexScreen('paths',hub)"><b style="font-weight:normal">Index</b><p class="small">Pathways, foes, materials, weather</p></div></div>
 <div style="margin-top:14px"><button onclick="save();mainMenu()">Save & quit to menu</button></div></div>`);});
}
function setupHubScene(){for(const k in U)delete U[k];weather='clear';G.party.forEach((m,i)=>{U[m.id]=partyUnit(m,i);});}
function partyUnit(m,i){
 const pos=[[130,512],[250,500],[370,518]][i];
 const L=m.merc?{...MERCS[m.cls].look,hair:m.look.hair,skin:m.look.skin,long:0}:m.look;
 const u=lookUnit(L,m.weapon,pos[0],pos[1]);u.eye='#e8e2d4';u.key=m.id;u.pants='#22212a';
 if(m.path){u.eye={fool:'#c9a24a',red:'#ff9a3c',vis:'#7fd0ff'}[m.path];u.acc=u.eye;}
 return u;
}
// --- party
function partyScreen(){show(()=>{
 const inv=Object.entries(G.mats).filter(([k,v])=>v>0).map(([k,v])=>`${MATS[k].n} ×${v}`).join(' · ')||'none';
 S_(`<div class="pnl"><h2>Party<button class="back" onclick="hub()">Back</button></h2>
 <div class="grid3">${G.party.map((m,i)=>{const s=maxStats(m);return `<div class="box"><canvas id="pv${i}" width="160" height="230" style="width:120px;display:block;margin:0 auto 6px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <b style="font-weight:normal;color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}</div><div class="small">HP ${s.hp} · Mind ${s.mind} · Spirit ${s.sp} · Speed ${s.spd}</div>
  <div class="small">Weapon: ${WEAPONS[m.weapon].n}</div>
  ${m.merc?`<button style="margin-top:6px" onclick="dismiss('${m.id}')">Dismiss</button>`:m.path?'':`<button style="margin-top:6px" onclick="potionScreen()">Drink a potion…</button>`}
  ${!m.merc?`<button style="margin-top:6px" onclick="editLook()">Edit looks</button>`:''}</div>`;}).join('')}
 ${G.party.length<3?`<div class="box"><b style="font-weight:normal">Hire a mercenary</b><p class="small">Ordinary people with a weapon and a trick. £${G.money} available.</p>
  ${Object.entries(MERCS).map(([k,c])=>`<button style="width:100%;margin-top:5px" ${G.money<c.cost?'disabled':''} onclick="hire('${k}')">${c.n} · £${c.cost}<span class="small" style="display:block">${WEAPONS[c.weapon].n} · ${c.skills.map(s=>SKILLS[s].n).join(', ')} · ${c.hp} HP</span></button>`).join('')}</div>`:''}
 </div><h3>Materials</h3><p class="small">${inv}</p></div>`);
 G.party.forEach((m,i)=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('pv'+i,u);});
});}
function hire(k){const c=MERCS[k];if(G.money<c.cost||G.party.length>=3)return;G.money-=c.cost;G.merc++;
 G.party.push({id:'m'+G.merc,name:`${rand(NAMES)} the ${c.n}`,merc:1,cls:k,weapon:c.weapon,look:{hair:rand(HAIRS),skin:rand(SKINS)}});save();setupHubScene();redraw();}
function dismiss(id){G.party=G.party.filter(m=>m.id!==id);save();setupHubScene();redraw();}
function editLook(){const me=G.party[0];CC={name:me.name,look:{...me.look},weapon:me.weapon,edit:1};show(drawCreator);}
function saveLook(){const me=G.party[0];Object.assign(me,{name:(CC.name||'').trim()||me.name,look:CC.look,weapon:CC.weapon});save();setupHubScene();partyScreen();}
function potionScreen(){show(()=>{
 S_(`<div class="pnl"><h2>Drink a Sequence 9 potion<button class="back" onclick="partyScreen()">Back</button></h2>
 <p>Choosing a pathway is permanent for this character. Ingredients here are game materials (not the novel's real formulas).</p>
 <div class="grid3">${Object.entries(PATHS).map(([k,p])=>{const r=RECIPE[k],ok=Object.entries(r).every(([m,n])=>(G.mats[m]||0)>=n);
 return `<div class="box"><b style="font-weight:normal;color:#c9a24a">${p.seq[0]}</b><div class="small">${p.n} Pathway · ${p.tarot}</div><p class="small">${p.s9}</p>
 <p class="small">Skills: ${p.skills.map(s=>SKILLS[s].n).join(', ')}</p>
 <p class="small">${Object.entries(r).map(([m,n])=>`<span style="color:${(G.mats[m]||0)>=n?'#8ff0a0':'#e8a49a'}">${MATS[m].n} ${G.mats[m]||0}/${n}</span>`).join('<br>')}</p>
 <button ${ok?'':'disabled'} onclick="drink('${k}')">Drink</button></div>`;}).join('')}</div></div>`);});}
function drink(k){const r=RECIPE[k];for(const [m,n] of Object.entries(r))G.mats[m]-=n;G.party[0].path=k;save();setupHubScene();
 show(()=>S_(`<div class="pnl" style="text-align:center"><h2>You are now a ${PATHS[k].seq[0]}</h2><p>${PATHS[k].s9}</p><p class="small">New skills: ${PATHS[k].skills.map(s=>SKILLS[s].n).join(', ')}</p><button onclick="hub()">Continue</button></div>`));}
function marketScreen(){show(()=>S_(`<div class="pnl"><h2>Black Market<button class="back" onclick="hub()">Back</button></h2><p>Overpriced, but it saves waiting for the right weather. <span class="money">£${G.money}</span></p>
 <div class="grid3">${Object.entries(MARKET).map(([k,c])=>`<div class="box"><b style="font-weight:normal">${MATS[k].n}</b><p class="small">${MATS[k].d}</p><p class="small">You have ${G.mats[k]||0}</p><button ${G.money<c?'disabled':''} onclick="G.money-=${c};G.mats.${k}=(G.mats.${k}||0)+1;save();redraw()">Buy · £${c}</button></div>`).join('')}</div></div>`));}
// --- index
function indexScreen(tab,back){show(()=>{
 const T=(id,n)=>`<span class="opt ${tab===id?'on':''}" onclick="indexScreen('${id}',${back.name})">${n}</span>`;
 let body='';
 if(tab==='paths')body=Object.values(PATHS).map(p=>`<div class="box" style="margin-bottom:10px"><h3 style="margin-top:0">${p.n} Pathway <span class="small">· ${p.alias} · Tarot: ${p.tarot}</span></h3>
  <p class="small">Main abilities: ${p.abil}</p><div class="grid2"><div class="seqs">${p.seq.map((s,i)=>`<span class="n">${9-i}</span><span class="${i>0?'lock':''}">${s}${i===0?' · <span class="small">in game</span>':i<3?' · <span class="small">coming</span>':''}</span>`).join('')}</div>
  <div class="small"><b style="color:#e8e2d4;font-weight:normal">Seq 9:</b> ${p.s9}<br>In game: ${p.skills.map(s=>`${SKILLS[s].n} (${SKILLS[s].tag})`).join(', ')}<br><br><b style="color:#e8e2d4;font-weight:normal">Seq 8:</b> ${p.s8}<br><b style="color:#e8e2d4;font-weight:normal">Seq 7:</b> ${p.s7}</div></div></div>`).join('')+
  `<h3>Future pathways</h3><div class="grid3">${FUTURE.map(([p,s])=>`<div class="box small"><span style="color:#e8e2d4">${p}</span><br>Seq 9: ${s}</div>`).join('')}</div><p class="small" style="margin-top:8px">Sequence names and abilities from the Lord of the Mysteries wiki.</p>`;
 if(tab==='foes')body=`<div class="grid2">${Object.entries(MOBS).map(([k,m])=>{const seen=G&&G.seen[k];return `<div class="box"><b style="font-weight:normal;color:${seen?'#e8a49a':'#5a5262'}">${seen?m.n:'???'}</b>${m.boss?' <span class="small">Boss</span>':''}${m.weather?` <span class="small">· ${WEATHER[m.weather].n} only</span>`:''}
  ${seen?`<p class="small">HP ${m.hp} · Mind ${m.mind} · Atk ${m.atk} · Speed ${m.spd}${m.dodge?` · Dodge ${m.dodge}%`:''}</p><p class="small">Moves: ${[...new Set(m.moves)].map(x=>MOVES[x].n).join(', ')}${m.boss?', Madness Wave (phase 2)':''}</p><p class="small">Drops: ${m.drop.map(([d,c])=>`${MATS[d].n} ${Math.round(c*100)}%`).join(', ')} · £${m.gold}</p>`:'<p class="small">Not yet encountered.</p>'}</div>`;}).join('')}</div>`;
 if(tab==='mats')body=`<div class="grid2">${Object.entries(MATS).map(([k,m])=>`<div class="box"><b style="font-weight:normal">${m.n}</b> <span class="small">· have ${G?G.mats[k]||0:0}</span><p class="small">${m.d}</p><p class="small">Used in: ${Object.entries(RECIPE).filter(([p,r])=>r[k]).map(([p,r])=>`${PATHS[p].seq[0]} ×${r[k]}`).join(', ')||'future potions'}</p></div>`).join('')}</div>`;
 if(tab==='weather')body=`<div class="grid2">${Object.entries(WEATHER).map(([k,w])=>`<div class="box"><b style="font-weight:normal">${w.n}</b> <span class="small">· ${k==='clear'?'default':w.ch+'% chance'}</span><p class="small">${w.d||'No effects.'}</p>${w.mob?`<p class="small">Brings: ${MOBS[w.mob].n} (drops ${MATS[MOBS[w.mob].drop[0][0]].n})</p>`:''}</div>`).join('')}</div>`;
 if(tab==='status')body=`<div class="grid2">${Object.values(STATUS).map(s=>`<div class="box"><span class="ic" style="border-color:${s.c};color:${s.c}">${s.g}</span> ${s.n}<p class="small">${s.d}</p></div>`).join('')}
  <div class="box"><b style="font-weight:normal">Damage colours</b><p class="small">${Object.entries(EL).map(([k,c])=>`<span style="color:${c}">${k}</span>`).join(' · ')}. Small grey text under a number shows modifiers like −20% rain.</p></div></div>`;
 S_(`<div class="pnl"><h2>Index<button class="back" onclick="${back.name}()">Back</button></h2><div class="tabs">${T('paths','Pathways')}${T('foes','Bestiary')}${T('mats','Materials')}${T('weather','Weather')}${T('status','Status effects')}</div>${body}</div>`);
});}

// ---------------- battle ----------------
let B=null;
function rollWeather(){let r=Math.random()*100;for(const [k,w] of Object.entries(WEATHER)){if(k==='clear')continue;if(r<w.ch)return k;r-=w.ch;}return 'clear';}
function startFight(locId){
 const loc=LOCS.find(l=>l.id===locId);weather=rollWeather();
 let list;
 if(loc.boss)list=['lostb','hound'];
 else{const n=loc.cnt[0]+(Math.random()*(loc.cnt[1]-loc.cnt[0]+1)|0);list=Array.from({length:n},()=>rand(loc.pool));}
 const wm=WEATHER[weather].mob;if(wm)list[list.length-1]=wm;
 for(const k in U)delete U[k];
 B={loc,round:0,order:[],oi:-1,actor:null,sel:null,ai:0,busy:false,over:null,target:null,P:{},E:{},nums:[],loot:{money:0,mats:{}},hover:null};
 G.party.forEach((m,i)=>{const s=maxStats(m);U[m.id]=partyUnit(m,i);B.P[m.id]={m,hp:s.hp,max:s.hp,mind:s.mind,mmax:s.mind,sp:s.sp,msp:s.sp,spd:s.spd,fx:{}};});
 const slots=[[690,506],[820,516],[950,502]];
 list.forEach((id,i)=>{const M=MOBS[id],key='e'+i;G.seen[id]=1;
  const u=Object.assign({x:slots[i][0],y:slots[i][1],flip:1,key},M.hound?{hound:1}:{...M.look});U[key]=u;
  B.E[key]={id,n:M.n,hp:M.hp,max:M.hp,mind:M.mind,mmax:M.mind,atk:M.atk,spd:M.spd,boss:M.boss,dodge:M.dodge||0,moves:[...M.moves],fx:{},q:[]};
  B.E[key].q=[rand(M.moves),rand(M.moves)];});
 B.target=Object.keys(B.E)[0];
 hideScreen();
 banner(`${loc.n}${weather!=='clear'?` · ${WEATHER[weather].n}`:''}`,weather==='crimson'?'#ff5060':weather==='clear'?'#c9a24a':'#c8d0e0');
 newRound();
}
const aliveE=()=>Object.keys(B.E).filter(k=>B.E[k].hp>0&&!B.E[k].gone);
const aliveP=()=>Object.keys(B.P).filter(k=>B.P[k].hp>0);
const isFoe=k=>!!(B&&B.E[k]);
const ST=k=>isFoe(k)?B.E[k]:B.P[k];
const NM=k=>isFoe(k)?B.E[k].n:B.P[k].m.name;
function newRound(){
 B.round++;
 const all=[...aliveP(),...aliveE()];
 B.order=all.map(k=>[k,ST(k).spd+Math.random()*4]).sort((a,b)=>b[1]-a[1]).map(a=>a[0]);B.oi=-1;
 nextTurn();
}
async function nextTurn(){
 if(B.over)return;
 B.actor=null;B.sel=null;
 for(;;){B.oi++;if(B.oi>=B.order.length)return endRound();
  const k=B.order[B.oi],st=ST(k);if(!st||st.hp<=0||st.gone)continue;
  if(st.fx.panic){delete st.fx.panic;num(k,'Panicked','#c8a0ff');render();await wait(600);continue;}
  if(isFoe(k)){B.busy=true;render();await enemyAct(k);B.busy=false;if(checkEnd())return;continue;}
  B.actor=k;B.ai=0;B.busy=false;
  if(!aliveE().includes(B.target))B.target=aliveE()[0];
  render();return;}
}
function endRound(){
 for(const k of Object.keys(B.P)){const p=B.P[k];if(p.hp>0)p.sp=Math.min(p.msp,p.sp+3);}
 for(const k of Object.keys(B.E)){const fx=B.E[k].fx;for(const s of ['revealed','exposed'])if(fx[s]&&--fx[s]<=0)delete fx[s];}
 newRound();
}
function checkEnd(){
 if(!aliveE().length){B.over='win';victory();return true;}
 if(!aliveP().length){B.over='lose';defeat();return true;}
 return false;
}
// ----- numbers & hits -----
function num(k,txt,col,sub,big){const u=U[k];if(!u)return;const h=head(u);B.nums.push({x:h.x+(Math.random()-.5)*30,y:h.y-10,txt,col,sub,life:70,big});}
function hitChance(base,kind,tg,src){
 let c=base;const mods=[];
 if(weather==='fog'){c-=kind==='gun'?25:15;}
 if(weather==='rain'&&kind==='gun')c-=20;
 if(isFoe(tg)&&B.E[tg].fx.revealed)c+=15;
 if(isFoe(tg)&&B.E[tg].dodge)c-=B.E[tg].dodge;
 return Math.max(5,Math.min(100,c));
}
const roll=c=>Math.random()*100<c;
// returns {v, sub}
function calc(base,el,kind,tg,src){
 let v=base;const sub=[];
 if(el==='phys'&&weather==='rain'&&(kind==='blade'||kind==='blunt')){v*=1.2;sub.push('+20% rain');}
 if(el==='mind'&&weather==='fog'){v*=1.3;sub.push('+30% fog');}
 if(src&&isFoe(src)&&weather==='crimson'){v*=1.25;sub.push('+25% moon');}
 if(src&&isFoe(src)&&B.E[src].fx.enraged){v*=1.3;sub.push('+30% rage');}
 const T=ST(tg);
 if(T.fx.exposed){v*=1.25;sub.push('+25% exposed');}
 if(T.fx.guard&&el==='phys'){v*=.5;sub.push('−50% guard');}
 return {v:Math.max(1,Math.round(v)),sub:sub.join(' ')};
}
// queue: {h,el,sub} | {m,sub} | {txt}
function queue(tg,vals){U[tg]._dmgQ=vals;}
function hurtHook(u,d,col){
 const q=u._dmgQ;const v=q&&q.length?q.shift():null;if(v===null)return;applyHit(u.key,v);
}
function applyHit(k,v){
 const st=ST(k);if(!st)return;
 if(v.txt){num(k,v.txt,'#9a96a4');render();return;}
 if(st.fx.ward&&v.h){const a=Math.min(st.fx.ward,v.h);st.fx.ward-=a;v.h-=a;if(!st.fx.ward)delete st.fx.ward;if(a)num(k,'Ward −'+a,'#c4ecff');}
 if(v.h){st.hp=Math.max(0,st.hp-v.h);U[k].hurt=16;num(k,String(v.h),EL[v.el||'phys'],v.sub,1);if(st.fx.guard)delete st.fx.guard;}
 if(v.m){st.mind=Math.max(0,st.mind-v.m);if(!v.h)U[k].hurt=10;num(k,String(v.m),EL.mind,v.h?'':v.sub,!v.h);}
 if(st.hp<=0){if(isFoe(k)){st.gone=1;U[k].dying=1;}else U[k].down=1;}
 else if(st.mind<=0){
  if(isFoe(k)){st.gone=1;st.fled=1;U[k].dying=1;num(k,'Flees!',EL.mind);}
  else{st.fx.panic=1;st.mind=Math.round(st.mmax*.5);num(k,'Panic!',EL.mind);}}
 if(isFoe(k)&&st.boss&&!st.fx.enraged&&st.hp>0&&st.hp<st.max/2){st.fx.enraged=1;st.moves.push('wave','wave');banner(`${st.n} loses control!`,'#ff3040');shakeT=20;}
 render();
}
// ----- player turn: skill → target -----
function actorSkills(){const m=B.P[B.actor].m;return skillsOf(m).map(s=>s.weapon?{id:'atk',...WEAPONS[s.weapon],n:WEAPONS[s.weapon].n,sp:0,tg:'foe',w:s.weapon}:{id:s,...SKILLS[s]});}
function pickSkill(i){
 if(!B||B.busy||B.over||!B.actor)return;const a=actorSkills()[i];if(!a||B.P[B.actor].sp<a.sp)return;
 if(a.tg==='self'){B.ai=i;return perform(a,B.actor);}
 const list=a.tg==='ally'?aliveP():aliveE();
 const start=a.tg==='ally'?list.indexOf(B.actor):list.indexOf(B.target);
 B.sel={a,list,i:Math.max(0,start)};B.ai=i;render();
}
function moveSel(d){if(!B.sel)return;B.sel.i=(B.sel.i+d+B.sel.list.length)%B.sel.list.length;render();}
function confirmSel(k){if(!B.sel)return;const tg=k||B.sel.list[B.sel.i];const a=B.sel.a;B.sel=null;if(isFoe(tg))B.target=tg;perform(a,tg);}
async function perform(a,tg){
 const k=B.actor,p=B.P[k];B.busy=true;p.sp-=a.sp;render();const src=U[k],dst=U[tg];
 if(a.id==='atk'){const W=WEAPONS[a.w];
  const vals=Array.from({length:W.shots||1},()=>roll(hitChance(W.acc,W.kind,tg,k))?{h:calc(W.dmg,'phys',W.kind,tg,k).v,el:'phys',sub:calc(W.dmg,'phys',W.kind,tg,k).sub}:{txt:'Miss'});
  queue(tg,vals);if(W.fx==='gun'){revolver(src,dst);await wait(1150);}else{melee(src,dst,W.fx);await wait(1000);}}
 else switch(a.id){
  case 'guard':p.fx.guard=1;p.mind=Math.min(p.mmax,p.mind+6);P({kind:'ring',x:src.x,y:src.y,life:30,col:'#8ab8e8'});num(k,'Guard','#8ab8e8','+6 Mind');await wait(600);break;
  case 'trap':{const e=B.E[tg];e.fx.trap=calc(10,'phys','trap',tg,k).v*(weather==='rain'?1:1);anim(src,'lunge',40,{dist:0});
   for(let i=0;i<10;i++)P({kind:'mote',x:dst.x+(Math.random()-.5)*60,y:dst.y-4,vy:-.3,life:50,col:'#a08060'});num(tg,'Trap set','#d8b070');await wait(800);break;}
  case 'track':B.E[tg].fx.exposed=2;anim(src,'mind',50);P({kind:'ring',x:dst.x,y:dst.y,life:40,col:'#ff6040'});num(tg,'Exposed','#ff7050');await wait(800);break;
  case 'vision':B.E[tg].fx.revealed=2;anim(src,'cast',140);divine(dst);await wait(2300);break;
  case 'sense':B.P[tg].fx.sense=1;anim(src,'cast',50);{const h=head(dst);P({kind:'eye',x:h.x,y:h.y-30,life:60,col:'#c9a24a'});}num(tg,'Danger Sense','#f0d070');await wait(900);break;
  case 'unsettle':{const ok=roll(hitChance(95,'mind',tg,k));const c=calc(12,'mind','mind',tg,k);B.E[tg].fx.revealed=Math.max(B.E[tg].fx.revealed||0,1);
   queue(tg,[ok?{m:c.v,sub:c.sub}:{txt:'Resisted'}]);anim(src,'mind',110);mindThread(src,dst);await wait(1900);break;}
  case 'reassure':case 'patch':{const q=B.P[tg];const mind=a.id==='reassure';if(mind)q.mind=Math.min(q.mmax,q.mind+15);else q.hp=Math.min(q.max,q.hp+10);
   anim(src,'mind',60);const h=head(dst);for(let i=0;i<24;i++)P({kind:'mote',x:h.x+(Math.random()-.5)*60,y:h.y+60+Math.random()*60,vy:-1-Math.random(),life:60,col:mind?'#c8a0ff':'#8ff0a0'});
   num(tg,mind?'+15':'+10',mind?EL.mind:EL.heal,mind?'Mind':'HP');await wait(1000);break;}
 }
 B.busy=false;if(checkEnd())return;nextTurn();
}
// ----- enemy turn -----
async function enemyAct(k){
 const e=B.E[k],mv=e.q.shift();e.q.push(rand(e.moves));const M=MOVES[mv];const src=U[k];
 if(e.fx.trap){const d=e.fx.trap;delete e.fx.trap;shakeT=8;for(let i=0;i<16;i++)P({kind:'mote',x:src.x,y:src.y-20,vx:(Math.random()-.5)*5,vy:-2-Math.random()*3,g:.15,life:35,col:'#c8a070'});
  applyHit(k,{h:d,el:'phys',sub:'trap'});num(k,'Trapped!','#d8b070');await wait(900);return;}
 if(M.self){e.fx.ward=(e.fx.ward||0)+8;P({kind:'ring',x:src.x,y:src.y,life:30,col:'#c4ecff'});num(k,'Ward','#c4ecff');await wait(700);return;}
 const targets=M.all?aliveP():[rand(aliveP())];if(!targets[0])return;
 const vals=targets.map(tk=>{const tp=B.P[tk];
  if(tp.fx.sense){delete tp.fx.sense;return {txt:'Dodged!'};}
  if(!roll(weather==='fog'?75:90))return {txt:'Miss'};
  const c=calc(e.atk*M.m,M.el,'',tk,k);
  if(M.el==='mind')return {m:c.v,sub:c.sub};
  const o={h:c.v,el:'phys',sub:c.sub};if(M.mind)o.m=Math.round(e.atk*M.mind);return o;});
 if(M.el==='mind'){anim(src,'curse',100);
  targets.forEach((tk,i)=>{if(i===0){queue(tk,[vals[0]]);curse(src,U[tk]);}});
  await wait(1350);targets.slice(1).forEach((tk,i)=>applyHit(tk,vals[i+1]));await wait(400);}
 else{queue(targets[0],[vals[0]]);melee(src,U[targets[0]],'knife');await wait(1000);}
}
// ----- end of fight -----
function victory(){
 for(const [k,e] of Object.entries(B.E)){const M=MOBS[e.id];const mult=weather==='crimson'?2:1;B.loot.money+=M.gold*mult;
  for(const [m,c] of M.drop)if(Math.random()<c){B.loot.mats[m]=(B.loot.mats[m]||0)+mult;}}
 G.money+=B.loot.money;for(const [m,n] of Object.entries(B.loot.mats))G.mats[m]=(G.mats[m]||0)+n;G.wins++;save();
 setTimeout(()=>show(()=>S_(`<div class="pnl" style="max-width:480px;text-align:center"><h2>Victory</h2>
  <p class="money">+£${B.loot.money}</p><p>${Object.entries(B.loot.mats).map(([m,n])=>`${MATS[m].n} ×${n}`).join('<br>')||'<span class="small">No materials this time.</span>'}</p>
  <button onclick="hub()">Return to town</button></div>`)),1200);
}
function defeat(){const lost=Math.min(G.money,Math.round(G.money*.25));G.money-=lost;save();
 setTimeout(()=>show(()=>S_(`<div class="pnl" style="max-width:480px;text-align:center"><h2 style="color:#e8a49a">Defeated</h2><p>You wake up in a back alley, pockets lighter.</p><p class="money">−£${lost}</p><button onclick="hub()">Return to town</button></div>`)),1200);}

// ---------------- HUD ----------------
const bar=(c,v,m,thin)=>`<div class="bar ${c} ${thin?'thin':''}"><i style="width:${Math.max(0,v/m*100)}%"></i></div>`;
const icons=st=>Object.entries(st.fx).filter(([s,v])=>STATUS[s]&&v).map(([s,v])=>`<span class="ic" title="${STATUS[s].n}: ${STATUS[s].d}" style="border-color:${STATUS[s].c};color:${STATUS[s].c}">${STATUS[s].g}${typeof v==='number'&&v>1&&s!=='trap'&&s!=='ward'?`<sub>${v}</sub>`:''}</span>`).join('');
function cardHTML(k){
 if(!k||!ST(k))return '';const st=ST(k),foe=isFoe(k);
 const sub=foe?(st.fx.revealed?`Next: ${MOVES[st.q[0]].g} ${MOVES[st.q[0]].n}`:'Next: ?'):seqLabel(st.m);
 return `<div class="nm"><b>${NM(k)}</b><span>${sub}</span></div>
 ${bar('hp',st.hp,st.max)}<div class="row2"><span>HP</span><span>${st.hp}/${st.max}</span></div>
 ${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>Mind</span><span>${st.mind}/${st.mmax}</span></div>
 ${!foe&&st.msp?`${bar('sp',st.sp,st.msp,1)}<div class="row2"><span>Spirit</span><span>${st.sp}/${st.msp}</span></div>`:''}
 <div class="icons">${icons(st)}</div>`;
}
function render(){
 if(!B||$('screen').classList.contains('on'))return;
 const selK=B.sel?B.sel.list[B.sel.i]:null;
 const ally=selK&&!isFoe(selK)?selK:(B.hover&&!isFoe(B.hover)?B.hover:B.actor||aliveP()[0]);
 const foe=selK&&isFoe(selK)?selK:(B.hover&&isFoe(B.hover)&&aliveE().includes(B.hover)?B.hover:aliveE().includes(B.target)?B.target:aliveE()[0]);
 $('cardL').innerHTML=cardHTML(ally);$('cardR').innerHTML=cardHTML(foe);$('cardR').style.display=foe?'':'none';
 $('order').innerHTML=B.order.filter(k=>ST(k)&&ST(k).hp>0&&!ST(k).gone).map(k=>`<div class="${isFoe(k)?'foe':'ally'} ${B.order[B.oi]===k?'now':''} ${B.order.indexOf(k)<B.oi?'done':''}">${NM(k).split(' ')[0]}</div>`).join('');
 $('wx').style.display=weather==='clear'?'none':'';$('wx').innerHTML=`${WEATHER[weather].n} · ${WEATHER[weather].d}`;
 const SK=$('skills');
 if(B.over||!B.actor){SK.innerHTML='';$('hint').textContent=B.over?'':'';return;}
 const acts=actorSkills();
 SK.innerHTML=acts.map((a,i)=>`<button class="sk ${B.ai===i?'foc':''}" ${B.busy||B.P[B.actor].sp<a.sp?'disabled':''} onclick="pickSkill(${i})" onmouseenter="tipSkill(event,${i})" onmouseleave="tip.style.display='none'"><span class="k">${i+1}</span>${a.n}<span class="c ${a.sp?'':'free'}">${a.sp?a.sp+' SP':'free'}</span><span class="tg">${a.tag}</span></button>`).join('');
 $('hint').textContent=B.sel?`${B.sel.a.n} → choose ${B.sel.a.tg==='ally'?'an ally':'a target'}`:`${NM(B.actor)}'s turn`;
}
const tip=$('tip');
function tipSkill(ev,i){const a=actorSkills()[i];tip.innerHTML=`<b>${a.n}</b><div class="small" style="color:#c9a24a">${a.tag}</div><div class="small">${a.d}</div>`;const r=ev.currentTarget.getBoundingClientRect();tip.style.display='block';tip.style.left=r.left+'px';tip.style.top=(r.top-80)+'px';}
// ----- input -----
addEventListener('keydown',ev=>{
 if(!B||B.over||B.busy||!B.actor||$('screen').classList.contains('on'))return;const K=ev.key,n=actorSkills().length;
 if(B.sel){if(K==='ArrowLeft'||K==='ArrowUp')moveSel(-1);else if(K==='ArrowRight'||K==='ArrowDown')moveSel(1);else if(K==='Enter'||K===' ')confirmSel();else if(K==='Escape'){B.sel=null;render();}else return;}
 else{if(K>='1'&&K<=String(n))pickSkill(+K-1);else if(K==='ArrowLeft'||K==='ArrowUp'){B.ai=(B.ai+n-1)%n;render();}else if(K==='ArrowRight'||K==='ArrowDown'){B.ai=(B.ai+1)%n;render();}else if(K==='Enter'||K===' ')pickSkill(B.ai);else return;}
 ev.preventDefault();
});
function unitAt(ev){const r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
 for(const k in U){const u=U[k],st=ST(k);if(!st||st.gone||u.gone>=1)continue;const w=u.hound?90:55;if(Math.abs(x-u.x)<w&&y>u.y-(u.hound?110:230)&&y<u.y+12)return k;}return null;}
cv.addEventListener('click',ev=>{if(!B||B.over)return;const k=unitAt(ev);if(!k)return;
 if(B.sel){if(B.sel.list.includes(k))confirmSel(k);return;}
 if(isFoe(k)){B.target=k;render();}});
cv.addEventListener('mousemove',ev=>{if(!B||$('screen').classList.contains('on'))return;const k=unitAt(ev);if(k!==B.hover){B.hover=k;if(B.sel&&k&&B.sel.list.includes(k))B.sel.i=B.sel.list.indexOf(k);render();}
 if(!k){tip.style.display='none';return;}
 const st=ST(k),foe=isFoe(k);
 const info=foe?[`Attack ${st.atk} · Speed ${st.spd}${st.dodge?` · Dodge ${st.dodge}%`:''}`,st.fx.revealed?`Next: ${st.q.map(x=>MOVES[x].n).join(' → ')}`:'Next: ?','At 0 Mind it flees']
  :[seqLabel(st.m),`Speed ${st.spd}`,'At 0 Mind: panics, loses a turn'];
 tip.innerHTML=`<b>${NM(k)}</b>${bar('hp',st.hp,st.max)}<div class="row2"><span>HP</span><span>${st.hp}/${st.max}</span></div>${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>Mind</span><span>${st.mind}/${st.mmax}</span></div>
 <div class="small" style="margin-top:4px">${info.join('<br>')}</div><div class="icons">${icons(st)}</div>`;
 tip.style.display='block';tip.style.left=Math.min(innerWidth-250,ev.clientX+16)+'px';tip.style.top=(ev.clientY+16)+'px';});
cv.addEventListener('mouseleave',()=>{tip.style.display='none';if(B){B.hover=null;render();}});

// ---------------- canvas overlay ----------------
const baseStep=step;
step=function(){
 baseStep();
 for(const k in U){const u=U[k];if(u.dying&&(u.gone||0)<1)u.gone=Math.min(1,(u.gone||0)+.03);}
 X.save();X.textAlign='center';
 if(B&&!$('screen').classList.contains('on')){
  const selK=B.sel?B.sel.list[B.sel.i]:null;
  for(const k in U){const u=U[k],st=ST(k);if(!st||st.gone||st.hp<=0)continue;
   const h=head(u),y=h.y-(u.hound?36:60),x=u.x;
   X.fillStyle='#000';X.fillRect(x-36,y-1,72,9);X.fillStyle='#c8483c';X.fillRect(x-35,y,70*st.hp/st.max,4);X.fillStyle='#9a6ad8';X.fillRect(x-35,y+4,70*st.mind/st.mmax,3);
   // status icons above the bar
   const fx=Object.keys(st.fx).filter(s=>STATUS[s]&&st.fx[s]);X.font='bold 13px monospace';
   fx.forEach((s,i)=>{const ix=x-36+i*17;X.fillStyle='#0b0a0f';X.fillRect(ix,y-17,15,15);X.strokeStyle=STATUS[s].c;X.lineWidth=1;X.strokeRect(ix+.5,y-16.5,14,14);X.fillStyle=STATUS[s].c;X.fillText(STATUS[s].g,ix+7.5,y-5);});
   if(isFoe(k)&&st.fx.revealed){X.font='bold 13px monospace';X.fillStyle='#c9a24a';X.fillText(MOVES[st.q[0]].g+' '+MOVES[st.q[0]].n,x,y-(fx.length?22:6));}
   const mark=selK===k||(!selK&&isFoe(k)&&B.target===k&&B.actor);
   if(mark){const b=Math.sin(t*6)*3,my=y-(fx.length?26:10)-(isFoe(k)&&st.fx.revealed?16:0);X.fillStyle=selK===k?(isFoe(k)?'#ff6a50':'#8ff0a0'):'#c9a24a';X.beginPath();X.moveTo(x-10,my-14+b);X.lineTo(x+10,my-14+b);X.lineTo(x,my+b);X.fill();}
  }
  if(B.actor&&U[B.actor]){const u=U[B.actor],y=u.y+12+Math.sin(t*5)*2;X.fillStyle='#c9a24a';X.fillRect(u.x-34,y,68,4);}
  // damage numbers: colour by element, small grey modifier line
  for(const n of B.nums){n.life--;n.y-=n.life>50?1.4:.3;const a=Math.min(1,n.life/20);X.globalAlpha=a;
   X.font=`bold ${n.big?30:18}px monospace`;X.fillStyle='#000';X.fillText(n.txt,n.x+2,n.y+2);X.fillStyle=n.col;X.fillText(n.txt,n.x,n.y);
   if(n.sub){X.font='12px monospace';X.fillStyle='#000';X.fillText(n.sub,n.x+1,n.y+17);X.fillStyle='#9a96a4';X.fillText(n.sub,n.x,n.y+16);}}
  X.globalAlpha=1;B.nums=B.nums.filter(n=>n.life>0);
 }
 if(weather==='crimson'){X.fillStyle='rgba(140,0,20,.16)';X.fillRect(0,0,W,H);X.fillStyle='#d0303c';X.beginPath();X.arc(900,80,22,0,7);X.fill();}
 if(BAN){const b=BAN;b.f++;const a=b.f<20?b.f/20:b.f>130?Math.max(0,(160-b.f)/30):1;
  X.globalAlpha=a;const g=X.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=g;X.fillRect(0,150,W,56);
  X.fillStyle=b.col;X.font='26px Georgia';X.fillText(b.t,W/2,186);if(b.f>160)BAN=null;}
 X.restore();
};
var BAN=null;function banner(t,col){BAN={t,f:0,col:col||'#c9a24a'};}
mainMenu();requestAnimationFrame(frame);
