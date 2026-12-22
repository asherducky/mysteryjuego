// ---- equipment. r: 0 common 1 uncommon 2 rare 3 sealed. All prices in soli ----
const ITEMS={
 cane:{slot:'weapon',n:'Walking Cane',ic:['cane',{a:'#5a3a22',b:'#3a2414',d:'#c9a24a'}],dmg:6,acc:90,fx:'cane',kind:'blunt',tag:'Light Physical',price:6,r:0},
 swordcane:{slot:'weapon',n:'Sword Cane',ic:['swordcane',{a:'#5a3a22',b:'#3a2414',c:'#d8dce8',d:'#c9a24a'}],dmg:8,acc:90,fx:'cane',kind:'blade',tag:'Medium Physical',price:28,r:1},
 knife:{slot:'weapon',n:'Hunting Knife',ic:['knife',{b:'#5a3a22',c:'#c8ccd8',d:'#8a6a4a'}],dmg:5,acc:95,fx:'knife',kind:'blade',tag:'Light Physical',price:5,r:0},
 silverdagger:{slot:'weapon',n:'Silver Dagger',ic:['knife',{b:'#2a2a3a',c:'#ffffff',d:'#c9a24a'}],dmg:7,acc:95,fx:'knife',kind:'blade',tag:'Medium Physical',price:34,mindHit:2,note:'+2 Mind dmg per hit',r:2},
 revolver:{slot:'weapon',n:'Revolver',ic:['revolver',{a:'#4a4a54',c:'#9a9aa8',d:'#6a4428'}],dmg:4,acc:80,fx:'gun',kind:'gun',shots:2,tag:'Light Physical ×2',price:24,r:0},
 heavyrev:{slot:'weapon',n:'Heavy Revolver',ic:['heavyrev',{a:'#2a2a34',c:'#7a7a88',d:'#3a2418'}],dmg:6,acc:75,fx:'gun',kind:'gun',shots:2,tag:'Medium Physical ×2',price:60,r:2},
 wool:{slot:'body',n:'Wool Coat',ic:['coat',{a:'#4a4a5a',b:'#2a2a36',c:'#6a6a7a',d:'#c9c3b4'}],price:0,r:0},
 greatcoat:{slot:'body',n:'Leather Greatcoat',ic:['coat',{a:'#6a4428',b:'#3a2414',c:'#8a5a38',d:'#c9a24a'}],hp:6,price:30,r:0,vis:{coat:'#5a3a22',long:1}},
 vest:{slot:'body',n:'Reinforced Vest',ic:['vest',{a:'#5a5a64',b:'#3a3a44',c:'#8a8a94',d:'#c9a24a'}],hp:12,spd:-1,price:50,r:1,vis:{plates:1}},
 robe:{slot:'body',n:'Priest\'s Robe',ic:['robe',{a:'#e8e2d4',b:'#a8a294',c:'#ffffff',d:'#c9a24a'}],hp:2,mind:10,price:40,r:1,vis:{coat:'#d8d2c4',trim:'#c9a24a',long:1,robe:1}},
 coin:{slot:'acc',n:'Lucky Coin',ic:['coin',{a:'#d8b040',b:'#8a6a20',c:'#fff0a0'}],accB:5,price:14,r:0},
 pendant:{slot:'acc',n:'Silver Pendant',ic:['pendant',{a:'#c8ccd8',b:'#7a7e8a',c:'#ffffff'}],mind:8,price:20,r:1,vis:{pendant:'#d8dce8'}},
 sachet:{slot:'acc',n:'Lavender Sachet',ic:['sachet',{a:'#8a6ab8',b:'#5a3a80',c:'#c0a0e8',d:'#c9a24a'}],sp:5,price:16,r:0},
 watch:{slot:'acc',n:'Pocket Watch',ic:['watch',{c:'#d8b040',b:'#8a6a20',d:'#c9a24a'}],spd:2,price:30,r:1,vis:{chain:1}},
 // sealed artifacts: unique, nearly all with a drawback; some grant a move
 mirror:{slot:'art',n:'Cracked Mirror Shard',ic:['mirror',{a:'#8a9ab8',b:'#4a5a78',c:'#e0f0ff',d:'#c04050'}],dmgB:3,mind:-8,move:'glare',price:70,r:3,draw:'−8 max Mind. Using Mirror Glare costs 6 Mind.',lore:'Your reflection in it blinks a moment late.',glow:'#c0e0ff'},
 bonecharm:{slot:'art',n:'Bone Charm',ic:['bone',{a:'#d8d0b8',c:'#fff8e0'}],hp:-6,spd:3,accB:8,price:85,r:3,draw:'−6 max HP.',lore:'Carved from a finger that still twitches in the cold.',glow:'#e8e0c0'},
 noose:{slot:'art',n:'Hangman\'s Noose',ic:['rope',{d:'#8a6a3a'}],move:'strangle',mind:-6,price:90,r:3,draw:'−6 max Mind.',lore:'It tightens when nobody is holding it.',glow:'#a08060'},
 bell:{slot:'art',n:'Drowned Bell',ic:['bell',{a:'#4a8a8a',b:'#2a5a5a',c:'#8ad0d0',d:'#c9a24a'}],move:'toll',price:110,r:3,draw:'Each Toll costs your whole party 3 Mind.',lore:'Salt water drips from it, though it is always dry.',glow:'#80d0d0'},
 doll:{slot:'art',n:'Wax Doll',ic:['doll',{c:'#e8d8b0'}],sp:-4,passive:'lastbreath',price:120,r:3,draw:'−4 max Spirit.',lore:'Once per fight, a killing blow leaves you at 1 HP. The doll melts a little.',glow:'#f0e0a0'},
 glasseye:{slot:'art',n:'Glass Eye',ic:['eye',{a:'#60a0ff',c:'#e8f0ff'}],hp:-8,passive:'revealall',price:95,r:3,draw:'−8 max HP.',lore:'Every foe starts the fight Revealed. It watches you too.',glow:'#80b0ff'},
 shackle:{slot:'art',n:'Rusted Shackle',ic:['chain',{d:'#8a4a2a'}],hp:12,spd:-3,move:'lash',price:80,r:3,draw:'−3 Speed.',lore:'Whoever wore it never got out.',glow:'#a05030'},
 matchbox:{slot:'art',n:'Ever-Burning Matchbox',ic:['match',{a:'#a03020',b:'#601a10',d:'#f0c040'}],move:'match',price:100,r:3,draw:'Each match burns 6% of your HP.',lore:'There is always exactly one match left.',glow:'#ff9040'}
};
const SLOTN={weapon:'Weapon',body:'Body',acc:'Accessory',art:'Sealed Artifact'};
const itemIcon=(id,sz=36)=>IMG(ITEMS[id].ic[0],ITEMS[id].ic[1],sz);
function itemDesc(id){const i=ITEMS[id];const s=[];
 if(i.slot==='weapon')s.push(`${i.tag} · ${i.acc}% hit`);
 for(const [k,l] of [['hp','HP'],['mind','Mind'],['sp','Spirit'],['spd','Speed'],['accB','% hit'],['dmgB','dmg']])if(i[k])s.push(`${i[k]>0?'+':''}${i[k]} ${l}`);
 if(i.note)s.push(i.note);if(i.move)s.push(`Move: ${SKILLS[i.move].n}`);return s.join(' · ');}
function itemTip(id){const i=ITEMS[id];return `<b>${i.n}</b><div class=small style='color:${i.r===3?'#e8707a':'#c9a24a'}'>${SLOTN[i.slot]}</div><div class=small>${itemDesc(id)||'No bonus.'}</div>${i.move?`<div class=small style='color:#e8e2d4'>${SKILLS[i.move].n}: ${SKILLS[i.move].tag}. ${SKILLS[i.move].d}</div>`:''}${i.draw?`<div class=small style='color:#e8a49a'>Drawback: ${i.draw}</div>`:''}${i.lore?`<div class=small style='font-style:italic'>${i.lore}</div>`:''}`;}

