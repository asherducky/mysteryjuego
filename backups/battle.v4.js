// ===================== Beyond the Fog: game layer =====================
var weather='clear';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rand=a=>a[Math.random()*a.length|0];
const $=id=>document.getElementById(id);
for(const k in U)delete U[k];

// ======================= DATA =======================
const WEATHER={
 clear:{n:'Calm Night',d:''},
 rain:{n:'Rain',d:'Firearms −20% hit · Blades & blunt +20% dmg'},
 fog:{n:'Thick Fog',d:'All attacks −15% hit (firearms −25%) · Mind dmg +30%'},
 storm:{n:'Sea Storm',d:'Firearms −25% hit · Everyone +15% dmg'},
 crimson:{n:'Crimson Moon',d:'Enemies +25% dmg · Double loot'}
};
const EL={phys:'#e6e6ea',mind:'#c8a0ff',heal:'#8ff0a0'};
const STATUS={
 revealed:{g:'◉',c:'#c9a24a',n:'Revealed',d:'Next moves visible. Party +15% hit on it.'},
 exposed:{g:'✜',c:'#ff7050',n:'Exposed',d:'Takes +25% damage.'},
 trap:{g:'⚠',c:'#d8b070',n:'Trapped',d:'Its next attack triggers the trap and is cancelled.'},
 sense:{g:'◇',c:'#f0d070',n:'Danger Sense',d:'Dodges the next attack.'},
 guard:{g:'⛨',c:'#8ab8e8',n:'Guarding',d:'Next hit −50%.'},
 ward:{g:'◈',c:'#c4ecff',n:'Ward',d:'Absorbs damage.'},
 panic:{g:'✺',c:'#c8a0ff',n:'Panicked',d:'Loses its next turn.'},
 enraged:{g:'☠',c:'#ff3040',n:'Lost Control',d:'+30% damage, new attacks.'}
};
// ---- equipment ----
const ITEMS={
 cane:{slot:'weapon',n:'Walking Cane',dmg:6,acc:90,fx:'cane',kind:'blunt',tag:'Light Physical',price:6},
 swordcane:{slot:'weapon',n:'Sword Cane',dmg:8,acc:90,fx:'cane',kind:'blade',tag:'Medium Physical',price:28},
 knife:{slot:'weapon',n:'Hunting Knife',dmg:5,acc:95,fx:'knife',kind:'blade',tag:'Light Physical',price:5},
 silverdagger:{slot:'weapon',n:'Silver Dagger',dmg:7,acc:95,fx:'knife',kind:'blade',tag:'Medium Physical',price:34,mindHit:2,note:'+2 Mind dmg per hit'},
 revolver:{slot:'weapon',n:'Revolver',dmg:4,acc:80,fx:'gun',kind:'gun',shots:2,tag:'Light Physical ×2',price:12},
 heavyrev:{slot:'weapon',n:'Heavy Revolver',dmg:6,acc:75,fx:'gun',kind:'gun',shots:2,tag:'Medium Physical ×2',price:45},
 wool:{slot:'body',n:'Wool Coat',price:0},
 greatcoat:{slot:'body',n:'Leather Greatcoat',hp:6,price:18},
 vest:{slot:'body',n:'Reinforced Vest',hp:12,spd:-1,price:40},
 robe:{slot:'body',n:'Priest\'s Robe',hp:2,mind:10,price:32},
 coin:{slot:'acc',n:'Lucky Coin',accB:5,price:14},
 pendant:{slot:'acc',n:'Silver Pendant',mind:8,price:20},
 sachet:{slot:'acc',n:'Lavender Sachet',sp:5,price:16},
 watch:{slot:'acc',n:'Pocket Watch',spd:2,price:30},
 mirror:{slot:'acc',n:'Cracked Mirror Shard',dmgB:3,mind:-8,price:70,sealed:1},
 bonecharm:{slot:'acc',n:'Bone Charm',hp:-6,spd:3,accB:8,price:85,sealed:1}
};
const SLOTN={weapon:'Weapon',body:'Body',acc:'Accessory'};
function itemDesc(id){const i=ITEMS[id];const s=[];
 if(i.slot==='weapon')s.push(`${i.tag} · ${i.acc}% hit`);
 for(const [k,l] of [['hp','HP'],['mind','Mind'],['sp','Spirit'],['spd','Speed'],['accB','% hit'],['dmgB','dmg']])if(i[k])s.push(`${i[k]>0?'+':''}${i[k]} ${l}`);
 if(i.note)s.push(i.note);if(i.sealed)s.push('Sealed Artifact');return s.join(' · ');}
// ---- skills ----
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
// ---- pathways (LotM wiki) ----
const PATHS={
 fool:{n:'Fool',alias:'Seer Pathway',tarot:'The Fool',abil:'Divination · Illusion · Shapeshifting · Puppetry · Concealment · History · Miracles · Grafting · Fooling',
  seq:['Seer','Clown','Magician','Faceless','Marionettist','Bizarro Sorcerer','Scholar of Yore','Miracle Invoker','Attendant of Mysteries','Fool'],
  s9:'No physical gain or combat aid. Spirituality, intuition and memory grow; Spirit Vision and divination arts.',skills:['vision','sense'],bonus:{sp:12,mind:10},
  s8:'Clown: body control, acrobatics, controlled expressions, thrown cards.',s7:'Magician: Damage Transfer, Paper Figurine Substitute, Flame Jump, Air Bullet.',eye:'#c9a24a'},
 red:{n:'Red Priest',alias:'Hunter / War Pathway',tarot:'The Chariot',abil:'Pyromancy · Steel Manipulation · Conspiracy · Provocation · Weakness Culling · Weapon Augmentation · Weather Control · Conquering',
  seq:['Hunter','Provoker','Pyromaniac','Conspirer','Reaper','Iron-blooded Knight','War Bishop','Weather Warlock','Conqueror','Red Priest'],
  s9:'Strength of a bear, agility of a cat, natural healing. Tracks by scent and faint footprints. Traps.',skills:['trap','track'],bonus:{hp:14},
  s8:'Provoker: Provocation that makes targets lose composure.',s7:'Pyromaniac: conjure and compress flame: Fireball, Fire Armor.',eye:'#ff9a3c'},
 vis:{n:'Visionary',alias:'Spectator Pathway',tarot:'Justice',abil:'Mind Reading · Psychoanalysis · Mental Manipulation · Dream Manipulation · Mind World · Dream Weaving · Discernment',
  seq:['Spectator','Telepathist','Psychiatrist','Hypnotist','Dreamwalker','Manipulator','Dream Weaver','Discerner','Author','Visionary'],
  s9:'Sharper observation, inference and memory. Reads body language from across a ballroom.',skills:['unsettle','reassure'],bonus:{mind:18},
  s8:'Telepathist: reads deeper, into aura and Ether Body.',s7:'Psychiatrist: Frenzy (heavy mind damage), calming, stronger body.',eye:'#7fd0ff'}
};
const FUTURE=[['Error','Marauder'],['Door','Apprentice'],['Sun','Bard'],['Tyrant','Sailor'],['White Tower','Reader'],['Hanged Man','Secrets Supplicant'],['Darkness','Sleepless'],['Death','Corpse Collector'],['Twilight Giant','Warrior'],['Demoness','Assassin'],['Hermit','Mystery Pryer'],['Paragon','Savant'],['Wheel of Fortune','Monster'],['Mother','Planter'],['Moon','Apothecary'],['Abyss','Criminal'],['Chained','Prisoner'],['Black Emperor','Lawyer'],['Justiciar','Arbiter']];
// ---- materials: main ingredients from foes, supplementary from the apothecary ----
const MATS={
 lavos:{n:'Lavos Squid\'s Blood',d:'From Lavos Squids in the Berserk Sea.',main:1},
 star:{n:'Star Crystal',d:'Condensed by Mist Wraiths in Backlund fog. Also sold at Beyonder gatherings.',main:1},
 chestnut:{n:'Blood Red Chestnut',d:'Grows on Bramble Beasts in the Tingen outskirts.',main:1},
 marsh:{n:'Crystal of an Activated Marsh',d:'Only when an Activated Marsh rises in the rain.',main:1},
 manhal:{n:'Matured Manhal Fish\'s Eyeball',d:'Manhal Fish surface in sea rain and storms.',main:1},
 blackfish:{n:'Goat-Horned Blackfish Blood',d:'From Goat-Horned Blackfish in the Berserk Sea.',main:1},
 core:{n:'Beyonder Characteristic',d:'What a Beyonder leaves behind. Replaces the main ingredients of a Sequence 9 potion.',main:1},
 water:{n:'Purified Water',price:1},nvanilla:{n:'Night Vanilla Liquid',price:4},goldmint:{n:'Gold Mint Leaves',price:3},hemlock:{n:'Poison Hemlock',price:4},dragongrass:{n:'Dragon Blood Grass Powder',price:5},
 wine:{n:'Red Wine',price:3},chestflower:{n:'Red Chestnut Flower',price:4},poplar:{n:'Poplar Tree Leaf Powder',price:2},basil:{n:'Basil',price:1},
 crocus:{n:'Autumn Crocus Essence',price:4},paeonol:{n:'Cow Teeth Paeonol Powder',price:5},elfpetal:{n:'Elf Flower Petals',price:5},
 ash:{n:'Ritual Ash',d:'Sells for a little at gatherings.',sell:3},fang:{n:'Hound Fang',d:'Sells for a little at gatherings.',sell:3}
};
// Real Sequence 9 formulas (LotM wiki). Each line is one bundle in game.
const RECIPE={
 fool:{main:{lavos:'10 ml Lavos Squid\'s Blood',star:'50 g Star Crystal'},supp:{water:'100 ml Purified Water',nvanilla:'13 drops Night Vanilla Liquid',goldmint:'7 Gold Mint Leaves',hemlock:'3 drops Poison Hemlock',dragongrass:'9 g Dragon Blood Grass Powder'}},
 red:{main:{chestnut:'1 Blood Red Chestnut',marsh:'The Crystal of an Activated Marsh'},supp:{wine:'80 ml Red Wine',chestflower:'1 Red Chestnut Flower',poplar:'5 g Poplar Tree Leaf Powder',basil:'10 g Basil'}},
 vis:{main:{manhal:'A Matured Manhal Fish\'s Eyeball',blackfish:'35 ml Goat-Horned Blackfish Blood'},supp:{water:'80 ml Purified Water',crocus:'5 drops Autumn Crocus Essence',paeonol:'13 g Cow Teeth Paeonol Powder',elfpetal:'7 Elf Flower Petals'}}
};
// ---- foes ----
const P_=(coat,trim,o={})=>Object.assign({coat,trim,pants:'#1a1418',hat:'hood',hair:'#000',skin:'#2a1a1a',eye:'#ff3040',acc:trim,long:1,robe:1},o);
const MOBS={
 cultist:{n:'Cultist',hp:26,mind:24,atk:6,spd:8,moves:['strike','curse','curse'],drop:[['ash',.6]],gold:4,look:P_('#4a1420','#a3263a')},
 hound:{n:'Shadow Hound',hp:22,mind:16,atk:5,spd:12,moves:['bite','bite','pounce'],drop:[['fang',.6]],gold:3,hound:{}},
 bramble:{n:'Bramble Beast',hp:28,mind:14,atk:6,spd:9,moves:['bite','pounce'],drop:[['chestnut',.4]],gold:3,hound:{col:'#2a3a1a',eyec:'#e04030'}},
 marshm:{n:'Activated Marsh',hp:44,mind:30,atk:7,spd:6,moves:['strike','drag'],drop:[['marsh',1]],gold:6,weather:'rain',look:P_('#3a4a2a','#7a9a4a',{skin:'#4a5a30',eye:'#d0ff60'})},
 acolyte:{n:'Fog Acolyte',hp:34,mind:30,atk:7,spd:9,moves:['strike','curse','ward'],drop:[['ash',.7]],gold:6,look:P_('#3a3a52','#9a9ab8',{eye:'#c0c8ff',skin:'#2a2a3a'})},
 wraith:{n:'Mist Wraith',hp:24,mind:40,atk:6,spd:11,moves:['wail','strike','wail'],dodge:20,drop:[['star',1]],gold:5,weather:'fog',look:P_('#8a8e9a','#d0d4e0',{eye:'#fff',skin:'#b0b4c0'})},
 moonmad:{n:'Moon-mad Cultist',hp:32,mind:20,atk:9,spd:10,moves:['strike','strike','curse'],drop:[['core',.25],['ash',1]],gold:8,weather:'crimson',look:P_('#8a1020','#ff5060',{eye:'#ffd040'})},
 lostb:{n:'Lost Beyonder',hp:90,mind:60,atk:9,spd:9,moves:['strike','curse','strike'],boss:1,drop:[['core',.6]],gold:30,look:P_('#2a0a3a','#b04cff',{hat:'top',robe:0,skin:'#5a4a6a',eye:'#e060ff'})},
 pirate:{n:'Pirate',hp:30,mind:22,atk:8,spd:9,moves:['strike','strike','pounce'],drop:[],gold:9,look:{coat:'#5a2a1a',trim:'#d0a040',pants:'#2a1a10',hat:'wide',hair:'#2a1a10',skin:'#b08060',eye:'#e8e2d4',acc:'#d0a040'}},
 squid:{n:'Lavos Squid',hp:28,mind:18,atk:7,spd:10,moves:['bite','ink'],drop:[['lavos',.5]],gold:4,hound:{col:'#5a1a2a',eyec:'#ffd060'}},
 blackfish:{n:'Goat-Horned Blackfish',hp:30,mind:16,atk:7,spd:8,moves:['bite','pounce'],drop:[['blackfish',.5]],gold:4,hound:{col:'#10141e',eyec:'#60a0ff'}},
 manhalf:{n:'Matured Manhal Fish',hp:34,mind:36,atk:6,spd:11,moves:['ink','bite','wail'],drop:[['manhal',1]],gold:6,weather:'rain storm',hound:{col:'#1a4a4a',eyec:'#c0fff0'}}
};
const MOVES={strike:{n:'Strike',g:'⚔',el:'phys',m:1},bite:{n:'Bite',g:'⚔',el:'phys',m:1},pounce:{n:'Pounce',g:'⚔⚔',el:'phys',m:1.7},
 curse:{n:'Curse',g:'☾',el:'mind',m:1.3},drag:{n:'Drag Under',g:'⚔☾',el:'phys',m:1.3,mind:.6},wail:{n:'Wail',g:'☾☾',el:'mind',m:.8,all:1},
 ink:{n:'Ink Cloud',g:'☾',el:'mind',m:1.1},ward:{n:'Ward',g:'◈',self:1},wave:{n:'Madness Wave',g:'☾☾',el:'mind',m:1.1,all:1}};
// ---- world ----
const REGIONS={
 tingen:{n:'Tingen',d:'A quiet university city in Loen. Where your story starts.',x:30,y:38,weather:{rain:10,fog:4,crimson:2},
  locs:[{id:'east',n:'Iron Cross Street',d:'Petty cultists and stray shadows.',pool:['cultist','hound'],cnt:[1,2]},
        {id:'marsh',n:'Tingen Outskirts',d:'Bramble Beasts in the woods. When it rains, the marsh wakes.',pool:['bramble','hound'],cnt:[1,2],wmob:{rain:'marshm'}}],
  contacts:['hester','smyrin','rook']},
 backlund:{n:'Backlund',d:'The capital. Fog, factories and far more Beyonders.',x:58,y:30,weather:{fog:14,rain:6,crimson:3},
  locs:[{id:'east2',n:'East Borough',d:'Organised cults in the slums.',pool:['cultist','acolyte','hound'],cnt:[2,3],wmob:{fog:'wraith',crimson:'moonmad'}},
        {id:'chapel',n:'The Old Chapel',d:'A Beyonder lost control here. Boss.',boss:['lostb','hound']}],
  contacts:['glass']},
 sea:{n:'Berserk Sea',d:'Pirate waters and strange fish. Storms are common.',x:70,y:72,weather:{storm:12,rain:8},
  locs:[{id:'waters',n:'Pirate Waters',d:'Pirates and sea creatures.',pool:['pirate','squid','blackfish'],cnt:[2,3],wmob:{rain:'manhalf',storm:'manhalf'}},
        {id:'reef',n:'Lavos Reef',d:'Squid grounds. Dangerous.',pool:['squid','squid','blackfish'],cnt:[2,3],wmob:{storm:'manhalf'}}],
  contacts:['vane']}
};
const ROUTES={'tingen-backlund':{cost:8,n:'Steam train'},'backlund-sea':{cost:30,n:'Ship from Pritz Harbor'},'tingen-sea':{cost:36,n:'Train and ship'}};
const route=(a,b)=>ROUTES[a+'-'+b]||ROUTES[b+'-'+a];
// ---- people you can meet (original characters) ----
const CONTACTS={
 hester:{n:'Madame Hester',role:'Fortune teller, Tingen',meet:'You find her reading cards in a tea shop.',
  offers:[{kind:'formula',path:'fool',price:20},{kind:'unlock',id:'gather_tingen',req:'beyonder',reqd:'Once you are a Beyonder she invites you to a gathering.'}]},
 smyrin:{n:'Old Smyrin',role:'Antique dealer, Tingen',meet:'His shop sells more than antiques, if he trusts you.',
  offers:[{kind:'unlock',id:'market_tingen',req:'wins2',reqd:'Win 2 fights to earn his trust.'}]},
 rook:{n:'Rook',role:'Bounty hunter, Tingen',meet:'You share a table at a dockside bar.',offers:[{kind:'formula',path:'red',price:22}]},
 glass:{n:'Mr. Glass',role:'Masked gentleman, Backlund',meet:'A card slides under your door: an invitation.',
  offers:[{kind:'formula',path:'vis',price:30},{kind:'unlock',id:'gather_backlund'},{kind:'unlock',id:'market_backlund',req:'beyonder',reqd:'Only for Beyonders.'}]},
 vane:{n:'Captain Vane',role:'Smuggler, Berserk Sea',meet:'She needs extra hands on deck, and pays in favours.',offers:[{kind:'unlock',id:'market_sea'}]}
};
const VENUES={
 gather_tingen:{n:'Tingen Beyonder Gathering',region:'tingen',kind:'gather',stock:{star:70},buys:1},
 gather_backlund:{n:'Backlund Gathering',region:'backlund',kind:'gather',stock:{star:55,lavos:45,blackfish:45},formulas:['fool','red','vis'],buys:1},
 market_tingen:{n:'Smyrin\'s Back Room',region:'tingen',kind:'market',stock:{coin:14,pendant:20,mirror:70}},
 market_backlund:{n:'Backlund Black Market',region:'backlund',kind:'market',stock:{silverdagger:34,heavyrev:45,bonecharm:85,watch:30,marsh:60,core:150}},
 market_sea:{n:'Vane\'s Hold',region:'sea',kind:'market',stock:{manhal:50,lavos:35,heavyrev:40,vest:36}}
};
const SHOP={cane:6,swordcane:28,knife:5,revolver:12,greatcoat:18,vest:40,robe:32,sachet:16,coin:14};
const MERCS={
 thug:{n:'Thug',cost:12,hp:44,mind:24,spd:8,weapon:'cane',skills:['guard'],look:{coat:'#4a3a2a',trim:'#8a6a4a',hat:'cap'}},
 marksman:{n:'Marksman',cost:15,hp:28,mind:28,spd:10,weapon:'revolver',skills:['guard'],look:{coat:'#2a3a2a',trim:'#7a9a6a',hat:'wide'}},
 doctor:{n:'Street Doctor',cost:18,hp:26,mind:34,spd:9,weapon:'knife',skills:['patch'],look:{coat:'#3a3a3a',trim:'#e8e8e8',hat:'bowler'}}
};
const NAMES=['Tom','Ada','Bill','Rose','Jack','Nell','Hugh','Mabel','Silas','Ivy'];
const COATS2=['#7a2a22','#575b6a','#2f4a6e','#2e5a3a','#5a3a6e','#6e5a2a','#3a3a3a','#7a4a2a','#1c1c24'];
const TRIMS2=['#d88a4a','#c9c3b4','#9ab8d8','#c9a24a','#b0d0a0','#e0a0c0','#e8e8e8'];
const HAIRS=['#1c1820','#3a2418','#5a3a22','#8a6a3a','#c8b080','#7a2a1a','#d0d0d0'];
const SKINS=['#f0d0b0','#e2c4a6','#c99a78','#a87850','#7a5034','#5a3a24'];
const HATS2=['top','bowler','wide','cap','none'];

// ======================= SAVE / STATS =======================
let G=null;
function save(){try{localStorage.setItem('btf_save2',JSON.stringify(G));}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem('btf_save2'));}catch(e){return null;}}
const isBeyonder=()=>!!G.party[0].path;
function eq(m){return [m.weapon,m.body,m.acc].filter(Boolean).map(i=>ITEMS[i]);}
function maxStats(m){
 let s;if(m.merc){const c=MERCS[m.cls];s={hp:c.hp,mind:c.mind,sp:0,spd:c.spd};}
 else{const b=m.path?PATHS[m.path].bonus:{};s={hp:38+(b.hp||0),mind:34+(b.mind||0),sp:16+(b.sp||0),spd:10};}
 s.accB=0;s.dmgB=0;for(const i of eq(m)){s.hp+=i.hp||0;s.mind+=i.mind||0;s.sp+=i.sp||0;s.spd+=i.spd||0;s.accB+=i.accB||0;s.dmgB+=i.dmgB||0;}
 s.hp=Math.max(1,s.hp);s.mind=Math.max(1,s.mind);return s;
}
function skillsOf(m){const s=['atk'];if(m.merc)return s.concat(MERCS[m.cls].skills);s.push('guard');if(m.path)s.push(...PATHS[m.path].skills);return s;}
function seqLabel(m){return m.merc?'Mercenary':m.path?`Sequence 9 · ${PATHS[m.path].seq[0]}`:'Not a Beyonder';}
const hasMat=(k,n=1)=>(G.mats[k]||0)>=n;
const addMat=(k,n=1)=>{G.mats[k]=(G.mats[k]||0)+n;};

// ======================= VIEW SWITCHING =======================
let MODE='title';
function setMode(m){MODE=m;$('app').style.display=m==='page'?'block':'none';$('battle').style.display=m==='page'?'none':'flex';$('title').style.display=m==='title'?'block':'none';
 $('bov').style.display=m==='battle'?'':'none';$('bbar').style.display=m==='battle'?'':'none';$('bresult').style.display='none';tip.style.display='none';fitStage();}
function fitStage(){const bar=MODE==='battle'?100:0;const w=Math.min(innerWidth-24,(innerHeight-bar-24)*W/H);const s=$('stage');s.style.width=w+'px';s.style.height=(w*H/W)+'px';$('bbar').style.width=w+'px';}
addEventListener('resize',fitStage);
let TAB='explore';const AFTER=[];
function page(tab){if(tab)TAB=tab;setMode('page');for(const k in U)delete U[k];
 const tabs=[['explore','Explore'],['map','Map'],['party','Party'],['equip','Equipment'],['people','Connections'],['index','Index']];
 $('nav').innerHTML=`<span class="brand">BEYOND THE FOG</span>${tabs.map(([k,n])=>`<span class="tab ${TAB===k?'on':''}" onclick="page('${k}')">${n}</span>`).join('')}
 <span class="right"><span>${REGIONS[G.region].n}</span><span class="money">£${G.money}</span><button onclick="save();titleScreen()">Menu</button></span>`;
 const F={explore:pExplore,map:pMap,party:pParty,equip:pEquip,people:pPeople,index:pIndex,venue:pVenue,shop:pShop,apoth:pApoth,potion:pPotion,create:pCreate}[TAB];
 AFTER.length=0;$('page').innerHTML=F();AFTER.forEach(f=>f());window.scrollTo(0,0);
}
function toast(msg){const d=document.createElement('div');d.textContent=msg;d.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#17131c;border:1px solid #c9a24a;padding:10px 18px;z-index:20;color:#e8e2d4;max-width:600px';document.body.appendChild(d);setTimeout(()=>d.remove(),3000);}

// ======================= TITLE =======================
function titleScreen(){setMode('title');for(const k in U)delete U[k];weather='clear';const sv=load();
 $('title').innerHTML=`<h1>BEYOND THE FOG</h1><div class="sub">A LORD OF THE MYSTERIES FAN PROTOTYPE</div><div class="menu">
 ${sv?`<button onclick="G=load();page('explore')">Continue · ${sv.party[0].name}</button>`:''}<button onclick="newCharacter()">New Game</button>
 <button onclick="G=G||load()||blankGame();page('index')">Index</button></div>`;}
function blankGame(){return {party:[{id:'me',name:'Nameless',look:{coat:'#2f4a6e',trim:'#c9c3b4',hat:'bowler',hair:'#3a2418',skin:'#e2c4a6',long:1},weapon:'cane',body:'wool',acc:null,path:null}],
 money:20,mats:{},items:[],seen:{},wins:0,merc:0,region:'tingen',met:{},unlocked:{},formulas:{}};}

// ======================= CHARACTER CREATOR =======================
let CC;
function newCharacter(){G=blankGame();CC={name:'',look:{...G.party[0].look},weapon:'cane',fresh:1};page('create');}
function editLook(){const me=G.party[0];CC={name:me.name,look:{...me.look},weapon:me.weapon};page('create');}
function pCreate(){
 const L=CC.look,sw=(arr,key)=>arr.map(c=>`<span class="sw ${L[key]===c?'on':''}" style="background:${c}" onclick="CC.look.${key}='${c}';page()"></span>`).join('');
 AFTER.push(()=>{drawPreview('prev',lookUnit(L,CC.weapon,120,280),1.25);const n=$('ccname');n.focus();n.setSelectionRange(n.value.length,n.value.length);});
 return `<h2>${CC.fresh?'Create your character':'Edit looks'}</h2><p class="small">${CC.fresh?'You start as an ordinary person in Tingen: no Sequence, no allies.':''}</p>
 <div class="grid2" style="grid-template-columns:1fr 360px;margin-top:14px"><div class="box">
 <h3 style="margin-top:0">Name</h3><input type="text" id="ccname" maxlength="16" placeholder="Name" value="${CC.name}" oninput="CC.name=this.value">
 <h3>Coat</h3>${sw(COATS2,'coat')}<h3>Trim</h3>${sw(TRIMS2,'trim')}
 <h3>Hat</h3>${HATS2.map(h=>`<span class="opt ${L.hat===h?'on':''}" onclick="CC.look.hat='${h}';page()">${h}</span>`).join('')}
 <h3>Coat length</h3><span class="opt ${L.long?'on':''}" onclick="CC.look.long=1;page()">long</span><span class="opt ${!L.long?'on':''}" onclick="CC.look.long=0;page()">short</span>
 <h3>Hair</h3>${sw(HAIRS,'hair')}<h3>Skin</h3>${sw(SKINS,'skin')}
 ${CC.fresh?`<h3>Starting weapon</h3>${['cane','revolver','knife'].map(k=>`<span class="opt ${CC.weapon===k?'on':''}" onclick="CC.weapon='${k}';page()">${ITEMS[k].n}</span>`).join('')}<p class="small">${itemDesc(CC.weapon)}</p>`:''}
 </div><div class="box" style="text-align:center"><canvas id="prev" width="300" height="380" style="width:300px;background:#2a2d35;image-rendering:pixelated"></canvas>
 <div style="margin-top:14px">${CC.fresh?`<button onclick="titleScreen()">Back</button> <button class="gold" onclick="finishCreator()">Begin</button>`:`<button onclick="page('party')">Cancel</button> <button class="gold" onclick="saveLook()">Save</button>`}</div></div></div>`;
}
function lookUnit(L,weapon,x,y){const w=ITEMS[weapon]||{};return {x,y,coat:L.coat,trim:L.trim,pants:'#22212a',hat:L.hat,hair:L.hair,skin:L.skin,eye:'#2a2030',acc:L.trim,long:L.long,cane:w.fx==='cane'?1:0,knife:w.fx==='knife'?1:0};}
function drawPreview(id,u,sc=1){const c=$(id);if(!c)return;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.setTransform(1,0,0,1,0,0);x.fillStyle='#2a2d35';x.fillRect(0,0,c.width,c.height);
 x.setTransform(sc,0,0,sc,0,0);x.fillStyle='#1e2026';x.fillRect(0,u.y,c.width,60);const sv=CX;CX=x;person(u,false);CX=sv;x.setTransform(1,0,0,1,0,0);}
function finishCreator(){const me=G.party[0];me.name=(CC.name||'').trim()||'Nameless';me.look=CC.look;me.weapon=CC.weapon;save();page('explore');}
function saveLook(){const me=G.party[0];me.name=(CC.name||'').trim()||me.name;me.look=CC.look;save();page('party');}

// ======================= EXPLORE =======================
function pExplore(){
 const R=REGIONS[G.region];const venues=Object.entries(VENUES).filter(([k,v])=>v.region===G.region&&G.unlocked[k]);
 const Wt=Object.entries(R.weather).map(([w,c])=>`${WEATHER[w].n} ${c}%`).join(' · ');
 return `<h2>${R.n}</h2><p class="small">${R.d}</p>
 <h3>Go out</h3><div class="grid3">${R.locs.map(l=>`<div class="box click" onclick="startFight('${l.id}')"><b>${l.n}</b><p class="small">${l.d}</p>
  ${l.wmob?`<p class="small">${Object.entries(l.wmob).map(([w,m])=>`${WEATHER[w].n}: ${G.seen[m]?MOBS[m].n:'???'}`).join(' · ')}</p>`:''}</div>`).join('')}</div>
 <p class="small" style="margin-top:6px">Weather when you go out: usually calm · ${Wt}</p>
 <h3>In town</h3><div class="grid3">
  <div class="box click" onclick="askAround()"><b>Ask around</b><p class="small">Visit bars and tea shops. You might meet someone useful.</p></div>
  <div class="box click" onclick="page('shop')"><b>General Store</b><p class="small">Weapons, coats, trinkets.</p></div>
  <div class="box click" onclick="page('apoth')"><b>Apothecary</b><p class="small">Supplementary potion ingredients.</p></div>
  ${venues.map(([k,v])=>`<div class="box click" onclick="VEN='${k}';page('venue')"><b>${v.n}</b><p class="small">${v.kind==='gather'?'Beyonders trade formulas and materials.':'Sealed artifacts and rare goods.'}</p></div>`).join('')}
 </div>`;
}
function askAround(){
 const unmet=REGIONS[G.region].contacts.filter(c=>!G.met[c]);
 if(unmet.length&&Math.random()<.55){const c=unmet[0];G.met[c]=1;save();toast(`You met ${CONTACTS[c].n}. ${CONTACTS[c].meet}`);page('people');return;}
 const r=Math.random();
 if(r<.35){const n=2+(Math.random()*4|0);G.money+=n;save();toast(`You pick up gossip and a few coins (+£${n}).`);}
 else if(r<.6){toast('A rumour leads you into trouble…');setTimeout(()=>startFight(REGIONS[G.region].locs[0].id),700);return;}
 else toast(unmet.length?'Nobody interesting tonight. Try again.':'You already know everyone worth knowing here.');
 page();
}
// ======================= MAP =======================
function pMap(){
 const nodes=Object.entries(REGIONS);
 const lines=Object.keys(ROUTES).map(r=>{const [a,b]=r.split('-');return `<line x1="${REGIONS[a].x}%" y1="${REGIONS[a].y}%" x2="${REGIONS[b].x}%" y2="${REGIONS[b].y}%" stroke="#4a4052" stroke-width="2" stroke-dasharray="6 6" vector-effect="non-scaling-stroke"/>`;}).join('');
 return `<h2>Map</h2><p class="small">Travel between regions. Each has its own foes, weather, people and markets.</p>
 <div class="map" style="margin-top:12px"><svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100"><rect width="100" height="100" fill="#15121a"/>
 <path d="M0,58 C20,52 35,66 50,60 S80,52 100,58 L100,100 L0,100Z" fill="#0d1822"/><path d="M0,62 C25,57 40,70 55,64 S85,57 100,62" fill="none" stroke="#1d2c3a" stroke-width=".4"/>
 ${lines.replace(/%/g,'')}</svg>
 ${nodes.map(([k,r])=>`<div class="node ${G.region===k?'here':''}" style="left:${r.x}%;top:${r.y}%" onclick="travel('${k}')"><div class="dot"></div><div class="lab">${r.n}${G.region===k?' · you are here':` · £${route(G.region,k).cost}`}</div></div>`).join('')}</div>
 <div class="grid3" style="margin-top:12px">${nodes.map(([k,r])=>`<div class="box"><b>${r.n}</b><p class="small">${r.d}</p>${G.region===k?'<p class="small">You are here.</p>':`<button style="margin-top:6px" onclick="travel('${k}')" ${G.money<route(G.region,k).cost?'disabled':''}>${route(G.region,k).n} · £${route(G.region,k).cost}</button>`}</div>`).join('')}</div>`;
}
function travel(k){if(k===G.region)return;const r=route(G.region,k);if(G.money<r.cost){toast('Not enough money.');return;}G.money-=r.cost;G.region=k;save();toast(`You arrive in ${REGIONS[k].n}.`);page('explore');}
// ======================= PARTY =======================
function pParty(){
 AFTER.push(()=>G.party.forEach((m,i)=>{const u=partyUnit(m,0);u.x=80;u.y=215;drawPreview('pv'+i,u);}));
 return `<h2>Party</h2><p class="small">Up to 3 members. You lead; mercenaries are ordinary people with a weapon and one trick.</p>
 <div class="grid3" style="margin-top:12px">${G.party.map((m,i)=>{const s=maxStats(m);return `<div class="box"><canvas id="pv${i}" width="160" height="230" style="width:130px;display:block;margin:0 auto 8px;background:#2a2d35;image-rendering:pixelated"></canvas>
  <b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}</div>
  <p class="small">HP ${s.hp} · Mind ${s.mind}${s.sp?` · Spirit ${s.sp}`:''} · Speed ${s.spd}</p><p class="small">${eq(m).map(i=>i.n).join(' · ')}</p>
  <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">${m.merc?`<button onclick="dismiss('${m.id}')">Dismiss</button>`:`<button onclick="editLook()">Edit looks</button>${m.path?'':`<button class="gold" onclick="page('potion')">Potions…</button>`}`}<button onclick="EQM='${m.id}';EQS=null;page('equip')">Equipment</button></div></div>`;}).join('')}
 ${G.party.length<3?`<div class="box"><b>Hire a mercenary</b><p class="small">£${G.money} available</p>${Object.entries(MERCS).map(([k,c])=>`<button style="width:100%;margin-top:6px" ${G.money<c.cost?'disabled':''} onclick="hire('${k}')">${c.n} · £${c.cost}<span class="small" style="display:block">${ITEMS[c.weapon].n} · ${c.skills.map(s=>SKILLS[s].n).join(', ')} · ${c.hp} HP</span></button>`).join('')}</div>`:''}</div>`;
}
function partyUnit(m,i){
 const pos=[[130,512],[250,500],[370,518]][i];
 const L=m.merc?{...MERCS[m.cls].look,hair:m.look.hair,skin:m.look.skin,long:0}:m.look;
 const u=lookUnit(L,m.weapon,pos[0],pos[1]);u.eye='#e8e2d4';u.key=m.id;
 if(m.path){u.eye=PATHS[m.path].eye;u.acc=u.eye;}
 if(m.body==='robe'){u.long=1;u.robe=1;}
 return u;
}
function hire(k){const c=MERCS[k];if(G.money<c.cost||G.party.length>=3)return;G.money-=c.cost;G.merc++;
 G.party.push({id:'m'+G.merc,name:`${rand(NAMES)} the ${c.n}`,merc:1,cls:k,weapon:c.weapon,body:'wool',acc:null,look:{hair:rand(HAIRS),skin:rand(SKINS)}});save();page();}
function dismiss(id){const m=G.party.find(x=>x.id===id);if(m.weapon!==MERCS[m.cls].weapon)G.items.push(m.weapon);for(const s of ['body','acc'])if(m[s]&&m[s]!=='wool')G.items.push(m[s]);G.party=G.party.filter(x=>x.id!==id);save();page();}
// ======================= EQUIPMENT =======================
let EQM='me',EQS=null;
function pEquip(){
 const m=G.party.find(x=>x.id===EQM)||G.party[0];EQM=m.id;const s=maxStats(m);
 const inv=G.items.map((id,i)=>[id,i]).filter(([id])=>!EQS||ITEMS[id].slot===EQS);
 return `<h2>Equipment</h2><div style="margin:10px 0">${G.party.map(x=>`<span class="opt ${x.id===m.id?'on':''}" onclick="EQM='${x.id}';EQS=null;page()">${x.name}</span>`).join('')}</div>
 <div class="grid2"><div class="box"><b style="color:#c9a24a">${m.name}</b><div class="small">${seqLabel(m)}</div>
  ${['weapon','body','acc'].map(sl=>`<div class="slot" onclick="EQS='${sl}';page()" style="${EQS===sl?'border-color:#c9a24a':''}"><span>${SLOTN[sl]}</span><span>${m[sl]?ITEMS[m[sl]].n:'<span class="small">empty</span>'}</span><span class="small">${m[sl]?itemDesc(m[sl]):''}</span></div>`).join('')}
  <p class="small" style="margin-top:10px">HP ${s.hp} · Mind ${s.mind}${s.sp?` · Spirit ${s.sp}`:''} · Speed ${s.spd}${s.accB?` · +${s.accB}% hit`:''}${s.dmgB?` · +${s.dmgB} dmg`:''}</p></div>
 <div class="box"><b>Bag</b> <span class="small">${EQS?`· showing ${SLOTN[EQS]} <span class="opt" onclick="EQS=null;page()">show all</span>`:'· click a slot to filter'}</span>
  ${inv.length?inv.map(([id,i])=>`<div class="item"><span>${ITEMS[id].n}<br><span class="small">${SLOTN[ITEMS[id].slot]} · ${itemDesc(id)}</span></span><button onclick="equip(${i})">Equip</button></div>`).join(''):'<p class="small">Nothing here. Buy gear at the General Store or a black market.</p>'}
  ${EQS&&m[EQS]&&EQS!=='weapon'&&m[EQS]!=='wool'?`<button style="margin-top:8px" onclick="unequip('${EQS}')">Take off ${ITEMS[m[EQS]].n}</button>`:''}</div></div>`;
}
function equip(i){const m=G.party.find(x=>x.id===EQM);const id=G.items[i];const sl=ITEMS[id].slot;G.items.splice(i,1);if(m[sl]&&m[sl]!=='wool')G.items.push(m[sl]);m[sl]=id;save();page();}
function unequip(sl){const m=G.party.find(x=>x.id===EQM);if(m[sl]&&m[sl]!=='wool')G.items.push(m[sl]);m[sl]=sl==='body'?'wool':null;save();page();}
// ======================= SHOPS =======================
const back=`<button onclick="page('explore')" style="margin-left:10px">Back</button>`;
function pShop(){return `<h2>General Store</h2><p class="small">${REGIONS[G.region].n} · <span class="money">£${G.money}</span> ${back}</p>
 <div class="box" style="margin-top:10px">${Object.entries(SHOP).map(([id,p])=>`<div class="item"><span>${ITEMS[id].n}<br><span class="small">${SLOTN[ITEMS[id].slot]} · ${itemDesc(id)}</span></span><button ${G.money<p?'disabled':''} onclick="buyItem('${id}',${p})">£${p}</button></div>`).join('')}</div>`;}
function buyItem(id,p){if(G.money<p)return;G.money-=p;G.items.push(id);save();toast(`Bought ${ITEMS[id].n}. Equip it under Equipment.`);page();}
function pApoth(){const all=new Set(Object.values(RECIPE).flatMap(r=>Object.keys(r.supp)));
 return `<h2>Apothecary</h2><p class="small">Supplementary ingredients for potions. <span class="money">£${G.money}</span> ${back}</p>
 <div class="box" style="margin-top:10px">${[...all].map(k=>`<div class="item"><span>${MATS[k].n} <span class="small">· have ${G.mats[k]||0}</span><br><span class="small">For: ${Object.entries(RECIPE).filter(([p,r])=>r.supp[k]).map(([p])=>PATHS[p].seq[0]).join(', ')}</span></span><button ${G.money<MATS[k].price?'disabled':''} onclick="buyMat('${k}',${MATS[k].price})">£${MATS[k].price}</button></div>`).join('')}</div>`;}
function buyMat(k,p){if(G.money<p)return;G.money-=p;addMat(k);save();page();}
let VEN=null;
function pVenue(){const v=VENUES[VEN];
 const stock=Object.entries(v.stock).map(([id,p])=>{const isItem=!!ITEMS[id];return `<div class="item"><span>${isItem?ITEMS[id].n:MATS[id].n}<br><span class="small">${isItem?itemDesc(id):MATS[id].d||''}${isItem?'':` · have ${G.mats[id]||0}`}</span></span><button ${G.money<p?'disabled':''} onclick="${isItem?`buyItem('${id}',${p})`:`buyMat('${id}',${p})`}">£${p}</button></div>`;}).join('');
 const forms=(v.formulas||[]).map(p=>`<div class="item"><span>${PATHS[p].seq[0]} potion formula<br><span class="small">${PATHS[p].n} Pathway</span></span>${G.formulas[p]?'<span class="small">known</span>':`<button ${G.money<35?'disabled':''} onclick="buyFormula('${p}',35)">£35</button>`}</div>`).join('');
 const sell=v.buys?Object.entries(G.mats).filter(([k,n])=>n>0&&MATS[k].sell).map(([k,n])=>`<div class="item"><span>${MATS[k].n} ×${n}</span><button onclick="G.mats.${k}--;G.money+=${MATS[k].sell};save();page()">Sell £${MATS[k].sell}</button></div>`).join(''):'';
 return `<h2>${v.n}</h2><p class="small"><span class="money">£${G.money}</span> ${back}</p>
 <div class="grid2" style="margin-top:10px"><div class="box"><b>For sale</b>${stock}${forms}</div>${v.buys?`<div class="box"><b>Sell</b>${sell||'<p class="small">Nothing they want.</p>'}</div>`:''}</div>`;}
function buyFormula(p,c){if(G.money<c)return;G.money-=c;G.formulas[p]=1;save();toast(`You learned the ${PATHS[p].seq[0]} formula.`);page();}
// ======================= CONNECTIONS =======================
function offerOK(o){if(!o.req)return true;if(o.req==='beyonder')return isBeyonder();if(o.req==='wins2')return G.wins>=2;return true;}
function pPeople(){
 return `<h2>Connections</h2><p class="small">People open doors: potion formulas, gatherings and black markets. Use <span style="color:#e8e2d4">Ask around</span> in each region to meet them.</p>
 <div class="grid2" style="margin-top:12px">${Object.entries(CONTACTS).map(([k,c])=>{const met=G.met[k];const reg=Object.values(REGIONS).find(r=>r.contacts.includes(k)).n;
 return `<div class="box ${met?'':'lock'}"><b style="color:${met?'#c9a24a':'#5a5262'}">${met?c.n:'Unknown contact'}</b><div class="small">${met?c.role:`Somewhere in ${reg}`}</div>
 ${met?`<p class="small" style="margin:6px 0">${c.meet}</p>${c.offers.map(o=>offerRow(o)).join('')}`:''}</div>`;}).join('')}</div>`;
}
function offerRow(o){const ok=offerOK(o);
 if(o.kind==='formula')return `<div class="item"><span>${PATHS[o.path].seq[0]} potion formula</span>${G.formulas[o.path]?'<span class="small">known</span>':`<button ${G.money<o.price?'disabled':''} onclick="buyFormula('${o.path}',${o.price})">£${o.price}</button>`}</div>`;
 const v=VENUES[o.id];if(G.unlocked[o.id])return `<div class="item"><span>${v.n}</span><span class="small">open · ${REGIONS[v.region].n}</span></div>`;
 return `<div class="item"><span>${v.n}${ok?'':`<br><span class="small">${o.reqd}</span>`}</span><button ${ok?'':'disabled'} onclick="unlockVenue('${o.id}')">${ok?'Get access':'Locked'}</button></div>`;
}
function unlockVenue(id){G.unlocked[id]=1;save();toast(`${VENUES[id].n} is now open in ${REGIONS[VENUES[id].region].n}.`);page();}
// ======================= POTIONS =======================
function pPotion(){
 return `<h2>Potions</h2><p class="small">The novel's real Sequence 9 formulas. You need the <span style="color:#e8e2d4">formula</span> (from a connection or gathering), both main ingredients (from foes, or one Beyonder Characteristic) and the supplementary ingredients (Apothecary). Choosing is permanent. <button onclick="page('party')" style="margin-left:8px">Back</button></p>
 <div class="grid3" style="margin-top:12px">${Object.entries(PATHS).map(([k,p])=>{const r=RECIPE[k];const known=G.formulas[k];
  const mainOK=Object.keys(r.main).every(m=>hasMat(m))||hasMat('core');const suppOK=Object.keys(r.supp).every(m=>hasMat(m));
  const line=(m,txt)=>`<div class="small" style="color:${hasMat(m)?'#8ff0a0':'#e8a49a'}">${hasMat(m)?'✓':'✗'} ${txt}</div>`;
  return `<div class="box"><b style="color:#c9a24a">${p.seq[0]}</b><div class="small">${p.n} Pathway · ${p.tarot}</div><p class="small" style="margin:6px 0">${p.s9}</p>
  ${known?`<div class="small" style="color:#e8e2d4;margin-top:6px">Main</div>${Object.entries(r.main).map(([m,t])=>line(m,t)).join('')}<div class="small">or ${hasMat('core')?'✓':'✗'} a Beyonder Characteristic</div>
  <div class="small" style="color:#e8e2d4;margin-top:6px">Supplementary</div>${Object.entries(r.supp).map(([m,t])=>line(m,t)).join('')}
  <button style="margin-top:10px" ${mainOK&&suppOK?'':'disabled'} class="${mainOK&&suppOK?'gold':''}" onclick="drink('${k}')">Drink</button>`:'<p class="small" style="color:#e8a49a">Formula unknown. Find someone who sells it.</p>'}</div>`;}).join('')}</div>`;
}
function drink(k){const r=RECIPE[k];if(Object.keys(r.main).every(m=>hasMat(m)))Object.keys(r.main).forEach(m=>G.mats[m]--);else G.mats.core--;Object.keys(r.supp).forEach(m=>G.mats[m]--);
 G.party[0].path=k;save();toast(`You are now a ${PATHS[k].seq[0]}. New skills: ${PATHS[k].skills.map(s=>SKILLS[s].n).join(', ')}.`);page('party');}
// ======================= INDEX =======================
let IDX='paths';
function pIndex(){
 const T=(id,n)=>`<span class="opt ${IDX===id?'on':''}" onclick="IDX='${id}';page()">${n}</span>`;let body='';
 if(IDX==='paths')body=Object.entries(PATHS).map(([k,p])=>`<div class="box" style="margin-bottom:12px"><h3 style="margin-top:0">${p.n} Pathway <span class="small">· ${p.alias} · Tarot: ${p.tarot}</span></h3>
  <p class="small">Main abilities: ${p.abil}</p><div class="grid2" style="margin-top:8px"><div class="seqs">${p.seq.map((s,i)=>`<span class="n">${9-i}</span><span class="${i>0?'lock':''}">${s}${i===0?' · <span class="small">in game</span>':i<3?' · <span class="small">coming</span>':''}</span>`).join('')}</div>
  <div class="small"><span style="color:#e8e2d4">Seq 9:</span> ${p.s9}<br>In game: ${p.skills.map(s=>`${SKILLS[s].n} (${SKILLS[s].tag})`).join(', ')}<br><br>
  <span style="color:#e8e2d4">Formula:</span> ${Object.values(RECIPE[k].main).join(', ')} · ${Object.values(RECIPE[k].supp).join(', ')}<br><br>
  <span style="color:#e8e2d4">Seq 8:</span> ${p.s8}<br><span style="color:#e8e2d4">Seq 7:</span> ${p.s7}</div></div></div>`).join('')+
  `<h3>Future pathways</h3><div class="grid4">${FUTURE.map(([p,s])=>`<div class="box small"><span style="color:#e8e2d4">${p}</span><br>Seq 9: ${s}</div>`).join('')}</div><p class="small" style="margin-top:8px">Sequence names, abilities and formulas from the Lord of the Mysteries wiki.</p>`;
 if(IDX==='foes')body=`<div class="grid3">${Object.entries(MOBS).map(([k,m])=>{const seen=G.seen[k];const where=Object.values(REGIONS).filter(r=>r.locs.some(l=>(l.pool||[]).includes(k)||(l.boss||[]).includes(k)||Object.values(l.wmob||{}).includes(k))).map(r=>r.n).join(', ');
  return `<div class="box"><b style="color:${seen?'#e8a49a':'#5a5262'}">${seen?m.n:'???'}</b>${m.boss?' <span class="small">Boss</span>':''}<div class="small">${where}${m.weather?` · ${m.weather.split(' ').map(w=>WEATHER[w].n).join('/')} only`:''}</div>
  ${seen?`<p class="small">HP ${m.hp} · Mind ${m.mind} · Atk ${m.atk} · Speed ${m.spd}${m.dodge?` · Dodge ${m.dodge}%`:''}</p><p class="small">Moves: ${[...new Set(m.moves)].map(x=>MOVES[x].n).join(', ')}${m.boss?', Madness Wave (phase 2)':''}</p><p class="small">Drops: ${m.drop.map(([d,c])=>`${MATS[d].n} ${Math.round(c*100)}%`).join(', ')||'—'} · £${m.gold}</p>`:'<p class="small">Not yet encountered.</p>'}</div>`;}).join('')}</div>`;
 if(IDX==='mats')body=`<div class="grid3">${Object.entries(MATS).filter(([k,m])=>m.main||m.sell).map(([k,m])=>`<div class="box"><b>${m.n}</b> <span class="small">· have ${G.mats[k]||0}</span><p class="small">${m.d}</p><p class="small">Used in: ${Object.entries(RECIPE).filter(([p,r])=>r.main[k]).map(([p])=>PATHS[p].seq[0]).join(', ')||(k==='core'?'any Sequence 9':'selling')}</p></div>`).join('')}</div>`;
 if(IDX==='items')body=`<div class="grid3">${Object.entries(ITEMS).map(([k,i])=>`<div class="box"><b>${i.n}</b> <span class="small">· ${SLOTN[i.slot]}</span><p class="small">${itemDesc(k)||'No bonus.'}</p><p class="small">£${i.price}</p></div>`).join('')}</div>`;
 if(IDX==='weather')body=`<div class="grid3">${Object.entries(WEATHER).map(([k,w])=>`<div class="box"><b>${w.n}</b><p class="small">${w.d||'No effects. The default.'}</p><p class="small">${Object.values(REGIONS).filter(r=>r.weather[k]).map(r=>`${r.n} ${r.weather[k]}%`).join(' · ')}</p></div>`).join('')}</div>`;
 if(IDX==='status')body=`<div class="grid3">${Object.values(STATUS).map(s=>`<div class="box"><span class="ic" style="border-color:${s.c};color:${s.c}">${s.g}</span> ${s.n}<p class="small">${s.d}</p></div>`).join('')}
  <div class="box"><b>Damage numbers</b><p class="small"><span style="color:${EL.phys}">Physical</span> · <span style="color:${EL.mind}">Mind</span> · <span style="color:${EL.heal}">Heal</span>. The small grey line under a number lists modifiers, like +20% rain.</p></div></div>`;
 return `<h2>Index</h2><div style="margin:10px 0">${T('paths','Pathways')}${T('foes','Bestiary')}${T('mats','Materials')}${T('items','Equipment')}${T('weather','Weather')}${T('status','Status effects')}</div>${body}`;
}

// ======================= BATTLE =======================
let B=null;
function rollWeather(R){let r=Math.random()*100;for(const [k,c] of Object.entries(R.weather)){if(r<c)return k;r-=c;}return 'clear';}
function startFight(locId){
 const R=REGIONS[G.region],loc=R.locs.find(l=>l.id===locId);weather=rollWeather(R);
 let list=loc.boss?[...loc.boss]:Array.from({length:loc.cnt[0]+(Math.random()*(loc.cnt[1]-loc.cnt[0]+1)|0)},()=>rand(loc.pool));
 const wm=loc.wmob&&loc.wmob[weather];if(wm)list[list.length-1]=wm;
 for(const k in U)delete U[k];
 B={loc,round:0,order:[],oi:-1,actor:null,sel:null,ai:0,busy:false,over:null,target:null,P:{},E:{},nums:[],loot:{money:0,mats:{}},hover:null};
 G.party.forEach((m,i)=>{const s=maxStats(m);U[m.id]=partyUnit(m,i);B.P[m.id]={m,hp:s.hp,max:s.hp,mind:s.mind,mmax:s.mind,sp:s.sp,msp:s.sp,spd:s.spd,accB:s.accB,dmgB:s.dmgB,fx:{}};});
 const slots=[[690,506],[820,516],[950,502]];
 list.forEach((id,i)=>{const M=MOBS[id],key='e'+i;G.seen[id]=1;
  U[key]=Object.assign({x:slots[i][0],y:slots[i][1],flip:1,key},M.hound?{hound:1,...M.hound}:{...M.look});
  B.E[key]={id,n:M.n,hp:M.hp,max:M.hp,mind:M.mind,mmax:M.mind,atk:M.atk,spd:M.spd,boss:M.boss,dodge:M.dodge||0,moves:[...M.moves],fx:{},q:[rand(M.moves),rand(M.moves)]};});
 B.target='e0';setMode('battle');
 banner(`${loc.n}${weather!=='clear'?` · ${WEATHER[weather].n}`:''}`,weather==='crimson'?'#ff5060':weather==='clear'?'#c9a24a':'#c8d0e0');
 newRound();
}
const aliveE=()=>Object.keys(B.E).filter(k=>B.E[k].hp>0&&!B.E[k].gone);
const aliveP=()=>Object.keys(B.P).filter(k=>B.P[k].hp>0);
const isFoe=k=>!!(B&&B.E[k]);
const ST=k=>isFoe(k)?B.E[k]:B&&B.P[k];
const NM=k=>isFoe(k)?B.E[k].n:B.P[k].m.name;
function newRound(){B.round++;B.order=[...aliveP(),...aliveE()].map(k=>[k,ST(k).spd+Math.random()*4]).sort((a,b)=>b[1]-a[1]).map(a=>a[0]);B.oi=-1;nextTurn();}
async function nextTurn(){
 if(B.over)return;B.actor=null;B.sel=null;
 for(;;){B.oi++;if(B.oi>=B.order.length)return endRound();
  const k=B.order[B.oi],st=ST(k);if(!st||st.hp<=0||st.gone)continue;
  if(st.fx.panic){delete st.fx.panic;num(k,'Panicked','#c8a0ff');render();await wait(600);continue;}
  if(isFoe(k)){B.busy=true;render();await enemyAct(k);B.busy=false;if(checkEnd())return;continue;}
  B.actor=k;B.ai=0;B.busy=false;if(!aliveE().includes(B.target))B.target=aliveE()[0];render();return;}
}
function endRound(){
 for(const p of Object.values(B.P))if(p.hp>0)p.sp=Math.min(p.msp,p.sp+3);
 for(const e of Object.values(B.E))for(const s of ['revealed','exposed'])if(e.fx[s]&&--e.fx[s]<=0)delete e.fx[s];
 newRound();
}
function checkEnd(){if(!aliveE().length){B.over='win';victory();return true;}if(!aliveP().length){B.over='lose';defeat();return true;}return false;}
function num(k,txt,col,sub,big){const u=U[k];if(!u)return;const h=head(u);B.nums.push({x:h.x+(Math.random()-.5)*30,y:h.y-10,txt,col,sub,life:70,big});}
function hitChance(base,kind,tg,src){let c=base+(src&&B.P[src]?B.P[src].accB:0);
 if(weather==='fog')c-=kind==='gun'?25:15;if(weather==='rain'&&kind==='gun')c-=20;if(weather==='storm'&&kind==='gun')c-=25;
 if(isFoe(tg)&&B.E[tg].fx.revealed)c+=15;if(isFoe(tg)&&B.E[tg].dodge)c-=B.E[tg].dodge;return Math.max(5,Math.min(100,c));}
const roll=c=>Math.random()*100<c;
function calc(base,el,kind,tg,src){let v=base;const sub=[];
 if(src&&B.P[src]&&B.P[src].dmgB&&el==='phys')v+=B.P[src].dmgB;
 if(el==='phys'&&weather==='rain'&&(kind==='blade'||kind==='blunt')){v*=1.2;sub.push('+20% rain');}
 if(el==='mind'&&weather==='fog'){v*=1.3;sub.push('+30% fog');}
 if(weather==='storm'){v*=1.15;sub.push('+15% storm');}
 if(src&&isFoe(src)&&weather==='crimson'){v*=1.25;sub.push('+25% moon');}
 if(src&&isFoe(src)&&B.E[src].fx.enraged){v*=1.3;sub.push('+30% rage');}
 const T=ST(tg);if(T.fx.exposed){v*=1.25;sub.push('+25% exposed');}if(T.fx.guard&&el==='phys'){v*=.5;sub.push('−50% guard');}
 return {v:Math.max(1,Math.round(v)),sub:sub.join(' ')};}
function queue(tg,vals){U[tg]._dmgQ=vals;}
function hurtHook(u,d,col){const q=u._dmgQ;const v=q&&q.length?q.shift():null;if(v===null)return;applyHit(u.key,v);}
function applyHit(k,v){
 const st=ST(k);if(!st)return;
 if(v.txt){num(k,v.txt,'#9a96a4');render();return;}
 if(st.fx.ward&&v.h){const a=Math.min(st.fx.ward,v.h);st.fx.ward-=a;v.h-=a;if(!st.fx.ward)delete st.fx.ward;if(a)num(k,'Ward −'+a,'#c4ecff');}
 if(v.h){st.hp=Math.max(0,st.hp-v.h);U[k].hurt=16;num(k,String(v.h),EL[v.el||'phys'],v.sub,1);if(st.fx.guard)delete st.fx.guard;}
 if(v.m){st.mind=Math.max(0,st.mind-v.m);if(!v.h)U[k].hurt=10;num(k,String(v.m),EL.mind,v.h?'':v.sub,!v.h);}
 if(st.hp<=0){if(isFoe(k)){st.gone=1;U[k].dying=1;}else U[k].down=1;}
 else if(st.mind<=0){if(isFoe(k)){st.gone=1;st.fled=1;U[k].dying=1;num(k,'Flees!',EL.mind);}else{st.fx.panic=1;st.mind=Math.round(st.mmax*.5);num(k,'Panic!',EL.mind);}}
 if(isFoe(k)&&st.boss&&!st.fx.enraged&&st.hp>0&&st.hp<st.max/2){st.fx.enraged=1;st.moves.push('wave','wave');banner(`${st.n} loses control!`,'#ff3040');shakeT=20;}
 render();
}
function actorSkills(){const m=B.P[B.actor].m;return skillsOf(m).map(s=>s==='atk'?{...ITEMS[m.weapon],id:'atk',w:m.weapon,sp:0,tg:'foe',d:itemDesc(m.weapon)}:{id:s,...SKILLS[s]});}
function pickSkill(i){if(!B||B.busy||B.over||!B.actor)return;const a=actorSkills()[i];if(!a||B.P[B.actor].sp<a.sp)return;
 if(a.tg==='self'){B.ai=i;return perform(a,B.actor);}
 const list=a.tg==='ally'?aliveP():aliveE();const start=a.tg==='ally'?list.indexOf(B.actor):list.indexOf(B.target);
 B.sel={a,list,i:Math.max(0,start)};B.ai=i;render();}
function moveSel(d){if(!B.sel)return;B.sel.i=(B.sel.i+d+B.sel.list.length)%B.sel.list.length;render();}
function confirmSel(k){if(!B.sel)return;const tg=k||B.sel.list[B.sel.i];const a=B.sel.a;B.sel=null;if(isFoe(tg))B.target=tg;perform(a,tg);}
async function perform(a,tg){
 const k=B.actor,p=B.P[k];B.busy=true;p.sp-=a.sp;render();const src=U[k],dst=U[tg];
 if(a.id==='atk'){const Wp=ITEMS[a.w];
  const vals=Array.from({length:Wp.shots||1},()=>{if(!roll(hitChance(Wp.acc,Wp.kind,tg,k)))return {txt:'Miss'};const c=calc(Wp.dmg,'phys',Wp.kind,tg,k);const o={h:c.v,el:'phys',sub:c.sub};if(Wp.mindHit)o.m=Wp.mindHit;return o;});
  queue(tg,vals);if(Wp.fx==='gun'){revolver(src,dst);await wait(1150);}else{melee(src,dst,Wp.fx);await wait(1000);}}
 else switch(a.id){
  case 'guard':p.fx.guard=1;p.mind=Math.min(p.mmax,p.mind+6);P({kind:'ring',x:src.x,y:src.y,life:30,col:'#8ab8e8'});num(k,'Guard','#8ab8e8','+6 Mind');await wait(600);break;
  case 'trap':B.E[tg].fx.trap=calc(10,'phys','trap',tg,k).v;anim(src,'lunge',40,{dist:0});for(let i=0;i<10;i++)P({kind:'mote',x:dst.x+(Math.random()-.5)*60,y:dst.y-4,vy:-.3,life:50,col:'#a08060'});num(tg,'Trap set','#d8b070');await wait(800);break;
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
async function enemyAct(k){
 const e=B.E[k],mv=e.q.shift();e.q.push(rand(e.moves));const M=MOVES[mv];const src=U[k];
 if(e.fx.trap){const d=e.fx.trap;delete e.fx.trap;shakeT=8;for(let i=0;i<16;i++)P({kind:'mote',x:src.x,y:src.y-20,vx:(Math.random()-.5)*5,vy:-2-Math.random()*3,g:.15,life:35,col:'#c8a070'});
  applyHit(k,{h:d,el:'phys',sub:'trap'});num(k,'Trapped!','#d8b070');await wait(900);return;}
 if(M.self){e.fx.ward=(e.fx.ward||0)+8;P({kind:'ring',x:src.x,y:src.y,life:30,col:'#c4ecff'});num(k,'Ward','#c4ecff');await wait(700);return;}
 const targets=M.all?aliveP():[rand(aliveP())];if(!targets[0])return;
 const vals=targets.map(tk=>{const tp=B.P[tk];if(tp.fx.sense){delete tp.fx.sense;return {txt:'Dodged!'};}
  if(!roll(weather==='fog'?75:90))return {txt:'Miss'};const c=calc(e.atk*M.m,M.el,'',tk,k);
  if(M.el==='mind')return {m:c.v,sub:c.sub};const o={h:c.v,el:'phys',sub:c.sub};if(M.mind)o.m=Math.round(e.atk*M.mind);return o;});
 if(M.el==='mind'){if(!src.hound)anim(src,'curse',100);queue(targets[0],[vals[0]]);curse(src,U[targets[0]]);await wait(1350);targets.slice(1).forEach((tk,i)=>applyHit(tk,vals[i+1]));await wait(400);}
 else{queue(targets[0],[vals[0]]);melee(src,U[targets[0]],'knife');await wait(1000);}
}
function victory(){
 for(const e of Object.values(B.E)){const M=MOBS[e.id];const mult=weather==='crimson'?2:1;B.loot.money+=M.gold*mult;for(const [m,c] of M.drop)if(Math.random()<c)B.loot.mats[m]=(B.loot.mats[m]||0)+mult;}
 G.money+=B.loot.money;for(const [m,n] of Object.entries(B.loot.mats))addMat(m,n);G.wins++;save();
 setTimeout(()=>{$('bresult').style.display='flex';$('bresult').innerHTML=`<div class="box"><h2>Victory</h2><p class="money">+£${B.loot.money}</p><p>${Object.entries(B.loot.mats).map(([m,n])=>`${MATS[m].n} ×${n}`).join('<br>')||'<span class="small">No materials this time.</span>'}</p><button class="gold" style="margin-top:12px" onclick="page('explore')">Continue</button></div>`;},1200);
}
function defeat(){const lost=Math.min(G.money,Math.round(G.money*.25));G.money-=lost;save();
 setTimeout(()=>{$('bresult').style.display='flex';$('bresult').innerHTML=`<div class="box"><h2 style="color:#e8a49a">Defeated</h2><p>You wake up in a back alley, pockets lighter.</p><p class="money">−£${lost}</p><button style="margin-top:12px" onclick="page('explore')">Continue</button></div>`;},1200);}

// ----- battle HUD -----
const bar=(c,v,m,thin)=>`<div class="bar ${c} ${thin?'thin':''}"><i style="width:${Math.max(0,v/m*100)}%"></i></div>`;
const icons=st=>Object.entries(st.fx).filter(([s,v])=>STATUS[s]&&v).map(([s,v])=>`<span class="ic" title="${STATUS[s].n}: ${STATUS[s].d}" style="border-color:${STATUS[s].c};color:${STATUS[s].c}">${STATUS[s].g}${typeof v==='number'&&v>1&&s!=='trap'&&s!=='ward'?`<sub>${v}</sub>`:''}</span>`).join('');
function cardHTML(k){if(!k||!ST(k))return '';const st=ST(k),foe=isFoe(k);
 const sub=foe?(st.fx.revealed?`Next: ${MOVES[st.q[0]].g} ${MOVES[st.q[0]].n}`:'Next: ?'):seqLabel(st.m);
 return `<div class="nm"><b>${NM(k)}</b><span>${sub}</span></div>${bar('hp',st.hp,st.max)}<div class="row2"><span>HP</span><span>${st.hp}/${st.max}</span></div>
 ${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>Mind</span><span>${st.mind}/${st.mmax}</span></div>
 ${!foe&&st.msp?`${bar('sp',st.sp,st.msp,1)}<div class="row2"><span>Spirit</span><span>${st.sp}/${st.msp}</span></div>`:''}<div class="icons">${icons(st)}</div>`;}
function render(){
 if(!B||MODE!=='battle')return;const selK=B.sel?B.sel.list[B.sel.i]:null;
 const ally=selK&&!isFoe(selK)?selK:(B.hover&&!isFoe(B.hover)?B.hover:B.actor||aliveP()[0]);
 const foe=selK&&isFoe(selK)?selK:(B.hover&&isFoe(B.hover)&&aliveE().includes(B.hover)?B.hover:aliveE().includes(B.target)?B.target:aliveE()[0]);
 $('cardL').innerHTML=cardHTML(ally);$('cardR').innerHTML=cardHTML(foe);$('cardR').style.display=foe?'':'none';
 $('order').innerHTML=B.order.filter(k=>ST(k)&&ST(k).hp>0&&!ST(k).gone).map(k=>`<div class="${isFoe(k)?'foe':'ally'} ${B.order[B.oi]===k?'now':''} ${B.order.indexOf(k)<B.oi?'done':''}">${NM(k).split(' ')[0]}</div>`).join('');
 $('wx').style.display=weather==='clear'?'none':'';$('wx').innerHTML=`${WEATHER[weather].n} · ${WEATHER[weather].d}`;
 const SK=$('skills');if(B.over||!B.actor){SK.innerHTML='';$('hint').textContent='';return;}
 SK.innerHTML=actorSkills().map((a,i)=>`<button class="sk ${B.ai===i?'foc':''}" ${B.busy||B.P[B.actor].sp<a.sp?'disabled':''} onclick="pickSkill(${i})" onmouseenter="tipSkill(event,${i})" onmouseleave="tip.style.display='none'"><span class="k">${i+1}</span>${a.n}<span class="c ${a.sp?'':'free'}">${a.sp?a.sp+' SP':'free'}</span><span class="tg">${a.tag}</span></button>`).join('');
 $('hint').textContent=B.sel?`${B.sel.a.n} → choose ${B.sel.a.tg==='ally'?'an ally':'a target'}`:`${NM(B.actor)}'s turn`;
}
const tip=$('tip');
function tipSkill(ev,i){const a=actorSkills()[i];tip.innerHTML=`<b>${a.n}</b><div class="small" style="color:#c9a24a">${a.tag}</div><div class="small">${a.d}</div>`;const r=ev.currentTarget.getBoundingClientRect();tip.style.display='block';tip.style.left=r.left+'px';tip.style.top=(r.top-84)+'px';}
addEventListener('keydown',ev=>{if(MODE!=='battle'||!B||B.over||B.busy||!B.actor)return;const K=ev.key,n=actorSkills().length;
 if(B.sel){if(K==='ArrowLeft'||K==='ArrowUp')moveSel(-1);else if(K==='ArrowRight'||K==='ArrowDown')moveSel(1);else if(K==='Enter'||K===' ')confirmSel();else if(K==='Escape'){B.sel=null;render();}else return;}
 else{if(K>='1'&&K<=String(n))pickSkill(+K-1);else if(K==='ArrowLeft'||K==='ArrowUp'){B.ai=(B.ai+n-1)%n;render();}else if(K==='ArrowRight'||K==='ArrowDown'){B.ai=(B.ai+1)%n;render();}else if(K==='Enter'||K===' ')pickSkill(B.ai);else return;}
 ev.preventDefault();});
function unitAt(ev){const r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
 for(const k in U){const u=U[k],st=ST(k);if(!st||st.gone||u.gone>=1)continue;const w=u.hound?90:55;if(Math.abs(x-u.x)<w&&y>u.y-(u.hound?110:230)&&y<u.y+12)return k;}return null;}
cv.addEventListener('click',ev=>{if(MODE!=='battle'||!B||B.over)return;const k=unitAt(ev);if(!k)return;if(B.sel){if(B.sel.list.includes(k))confirmSel(k);return;}if(isFoe(k)){B.target=k;render();}});
cv.addEventListener('mousemove',ev=>{if(MODE!=='battle'||!B)return;const k=unitAt(ev);if(k!==B.hover){B.hover=k;if(B.sel&&k&&B.sel.list.includes(k))B.sel.i=B.sel.list.indexOf(k);render();}
 if(!k){tip.style.display='none';return;}const st=ST(k),foe=isFoe(k);
 const info=foe?[`Attack ${st.atk} · Speed ${st.spd}${st.dodge?` · Dodge ${st.dodge}%`:''}`,st.fx.revealed?`Next: ${st.q.map(x=>MOVES[x].n).join(' → ')}`:'Next: ?','At 0 Mind it flees']:[seqLabel(st.m),`Speed ${st.spd}`,'At 0 Mind: panics, loses a turn'];
 tip.innerHTML=`<b>${NM(k)}</b>${bar('hp',st.hp,st.max)}<div class="row2"><span>HP</span><span>${st.hp}/${st.max}</span></div>${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>Mind</span><span>${st.mind}/${st.mmax}</span></div><div class="small" style="margin-top:4px">${info.join('<br>')}</div><div class="icons">${icons(st)}</div>`;
 tip.style.display='block';tip.style.left=Math.min(innerWidth-260,ev.clientX+16)+'px';tip.style.top=(ev.clientY+16)+'px';});
cv.addEventListener('mouseleave',()=>{tip.style.display='none';if(B){B.hover=null;render();}});

// ----- canvas overlay -----
const baseStep=step;
step=function(){
 baseStep();
 for(const k in U){const u=U[k];if(u.dying&&(u.gone||0)<1)u.gone=Math.min(1,(u.gone||0)+.03);}
 X.save();X.textAlign='center';
 if(weather==='crimson'){X.fillStyle='rgba(140,0,20,.16)';X.fillRect(0,0,W,H);X.fillStyle='#d0303c';X.beginPath();X.arc(900,80,22,0,7);X.fill();}
 if(weather==='storm'){X.fillStyle='rgba(20,40,60,.22)';X.fillRect(0,0,W,H);if(Math.random()<.006){flash=.5;flashCol='200,220,255';}}
 if(B&&MODE==='battle'){
  const selK=B.sel?B.sel.list[B.sel.i]:null;
  for(const k in U){const u=U[k],st=ST(k);if(!st||st.gone||st.hp<=0)continue;const h=head(u),y=h.y-(u.hound?36:60),x=u.x;
   X.fillStyle='#000';X.fillRect(x-36,y-1,72,9);X.fillStyle='#c8483c';X.fillRect(x-35,y,70*st.hp/st.max,4);X.fillStyle='#9a6ad8';X.fillRect(x-35,y+4,70*st.mind/st.mmax,3);
   const fx=Object.keys(st.fx).filter(s=>STATUS[s]&&st.fx[s]);X.font='bold 13px monospace';
   fx.forEach((s,i)=>{const ix=x-36+i*17;X.fillStyle='#0b0a0f';X.fillRect(ix,y-17,15,15);X.strokeStyle=STATUS[s].c;X.lineWidth=1;X.strokeRect(ix+.5,y-16.5,14,14);X.fillStyle=STATUS[s].c;X.fillText(STATUS[s].g,ix+7.5,y-5);});
   if(isFoe(k)&&st.fx.revealed){X.fillStyle='#c9a24a';X.fillText(MOVES[st.q[0]].g+' '+MOVES[st.q[0]].n,x,y-(fx.length?22:6));}
   const mark=selK===k||(!selK&&isFoe(k)&&B.target===k&&B.actor);
   if(mark){const b=Math.sin(t*6)*3,my=y-(fx.length?26:10)-(isFoe(k)&&st.fx.revealed?16:0);X.fillStyle=selK===k?(isFoe(k)?'#ff6a50':'#8ff0a0'):'#c9a24a';X.beginPath();X.moveTo(x-10,my-14+b);X.lineTo(x+10,my-14+b);X.lineTo(x,my+b);X.fill();}}
  if(B.actor&&U[B.actor]){const u=U[B.actor],y=u.y+12+Math.sin(t*5)*2;X.fillStyle='#c9a24a';X.fillRect(u.x-34,y,68,4);}
  for(const n of B.nums){n.life--;n.y-=n.life>50?1.4:.3;X.globalAlpha=Math.min(1,n.life/20);
   X.font=`bold ${n.big?30:18}px monospace`;X.fillStyle='#000';X.fillText(n.txt,n.x+2,n.y+2);X.fillStyle=n.col;X.fillText(n.txt,n.x,n.y);
   if(n.sub){X.font='12px monospace';X.fillStyle='#000';X.fillText(n.sub,n.x+1,n.y+17);X.fillStyle='#9a96a4';X.fillText(n.sub,n.x,n.y+16);}}
  X.globalAlpha=1;B.nums=B.nums.filter(n=>n.life>0);
 }
 if(BAN){const b=BAN;b.f++;X.globalAlpha=b.f<20?b.f/20:b.f>130?Math.max(0,(160-b.f)/30):1;const g=X.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=g;X.fillRect(0,150,W,56);
  X.fillStyle=b.col;X.font='26px Georgia';X.fillText(b.t,W/2,186);if(b.f>160)BAN=null;}
 X.restore();
};
var BAN=null;function banner(t,col){BAN={t,f:0,col:col||'#c9a24a'};}
titleScreen();requestAnimationFrame(frame);
