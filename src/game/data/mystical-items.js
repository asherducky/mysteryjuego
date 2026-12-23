// ======================= v9: rarities, real mystical items, skill fixes, areas, quests =======================
const RAR=[{n:'Common',c:'#9a96a4'},{n:'Uncommon',c:'#6ac06a'},{n:'Rare',c:'#5a8ae8'},{n:'Epic',c:'#b060e0'},{n:'Legendary',c:'#e0b040'}];
// ---- new 16x16 icons (same capsule painter as the rest) ----
Object.assign(ICONS,{
 whistle:p=>({c:[Cp([3,9],[11,9],2.2,2.2,p.a,{lit:.1}),Cp([12,8],[13.5,7],1.6,1.4,p.a,{z:1})],lines:[[3,7,11,7,p.c]],dots:[[5,9,OUT],[9,10,p.b],[14,5,p.c],[15,4,p.c]]}),
 paperman:p=>({c:[Cp([8,3.5],[8,3.5],2,2,p.a),Cp([8,6],[8,11],2.4,2,p.a,{z:1}),Cp([5,7],[3,10],.9,.9,p.a),Cp([11,7],[13,10],.9,.9,p.a),Cp([7,11],[6,14.5],.9,.9,p.a),Cp([9,11],[10,14.5],.9,.9,p.a)],dots:[[7,3,p.b],[9,3,p.b]]}),
 key:p=>({c:[Cp([5,5],[5,5],3,3,p.a,{lit:.1}),Cp([7,7],[13,13],.9,.9,p.a,{z:1})],lines:[[11,11,13,9,p.a],[12.5,12.5,14.5,10.5,p.a]],dots:[[5,5,OUT],[4,4,p.c]]}),
 sun:p=>({c:[Cp([8,8],[8,8],3.4,3.4,p.a,{lit:.15})],lines:[[8,1,8,3,p.c],[8,13,8,15,p.c],[1,8,3,8,p.c],[13,8,15,8,p.c],[3,3,4.5,4.5,p.c],[11.5,11.5,13,13,p.c],[13,3,11.5,4.5,p.c],[3,13,4.5,11.5,p.c]],dots:[[7,7,'#ffffff']]}),
 glove:p=>({c:[Cp([8,10],[8,13],3.4,3.2,p.a),Cp([5.5,8],[5,3],.95,.9,p.a,{z:1}),Cp([7.5,7.5],[7.5,2],.95,.9,p.a,{z:1}),Cp([9.5,7.5],[10,2.5],.95,.9,p.a,{z:1}),Cp([11.3,8.5],[12,4.5],.9,.85,p.a,{z:1}),Cp([4.5,11],[2.5,8.5],.9,.9,p.a,{z:1})],lines:[[5,14,11,14,p.b]]}),
 axe:p=>({c:[Cp([3,14],[11,3],.9,.9,p.d),Cp([10,2],[14,6],1.6,3.2,p.a,{z:1,lit:.1})],lines:[[11,3,13,7,p.c],[12,2,14,4,'#c8e0ff']],dots:[[12,5,'#ffe060'],[13,4,'#ffe060']]}),
 bugle:p=>({c:[Cp([2,10],[10,8],.8,1.2,p.a,{lit:.1}),Cp([11,7.5],[13.5,6.5],1.6,3,p.a,{z:1})],lines:[[4,12,9,11,p.b]],dots:[[13,6,OUT],[3,10,p.c]]}),
 hair:p=>({lines:[[3,2,6,8,p.a],[6,8,4,14,p.a],[6,2,9,8,p.b],[9,8,7,14,p.b],[9,2,12,8,p.a],[12,8,10,14,p.a],[12,2,14,7,p.b]],dots:[[8,4,p.c]]}),
 finger:p=>({c:[Cp([4,12],[11,5],1.4,1.1,p.a,{lit:.1}),Cp([11,5],[13,3],1.1,.9,p.a,{z:1})],lines:[[6,10,7,9,p.b],[8.5,7.5,9.5,6.5,p.b]],dots:[[13,2,p.c]]}),
 bottle:p=>({c:[Cp([8,10],[8,12],3.6,3.6,p.a,{lit:.1}),Cp([8,4],[8,7],1.2,1.4,p.a,{z:1}),Cp([8,2],[8,2.5],1.3,1.3,'#6a4428',{z:2})],dots:[[6,9,p.c],[6,10,p.c]]}),
 bracelet:p=>{const c=[];for(let i=0;i<12;i++){const a=i/12*6.283,b=(i+1)/12*6.283;c.push(Cp([8+Math.cos(a)*5,8+Math.sin(a)*4],[8+Math.cos(b)*5,8+Math.sin(b)*4],.9,.9,p.a));}return {c,dots:[[3,8,p.c],[13,8,p.c],[8,4,p.b],[8,12,p.b]]};},
 cufflink:p=>({c:[Cp([8,8],[8,8],4.6,4.6,p.a,{lit:.1}),Cp([8,8],[8,8],2.4,2.4,p.b,{z:1})],dots:[[7,7,p.c],[10,9,OUT],[6,10,OUT]]}),
 brooch:p=>({c:[Cp([8,8],[8,8],4.4,4.4,p.d,{lit:.1}),Cp([8,8],[8,8],2.6,2.6,p.a,{z:1})],lines:[[8,1,8,2.5,p.c],[8,13.5,8,15,p.c],[1,8,2.5,8,p.c],[13.5,8,15,8,p.c]],dots:[[7,7,'#ffffff']]})
});
// ---- rarities: mundane gear is Common or Uncommon ----
for(const k of ['silverdagger','heavyrev'])ITEMS[k].r=1;
// ---- out with the made-up artifacts ----
for(const k of ['mirror','bonecharm','noose','bell','doll','glasseye','shackle','matchbox'])delete ITEMS[k];
SLOTN.art='Mystical Item';
// ---- real mystical items (LotM wiki). r: 1 uncommon 2 rare 3 epic ----
const MYST={
 whistle:{n:"Azik's Copper Whistle",ic:['whistle',{a:'#b87840',b:'#7a4a20',c:'#e8b070'}],move:'messenger',r:2,path:'Death',draw:'Attracts undead: 30% chance an extra Restless Corpse joins a fight.',extraFoe:['corpse',.3],lore:'Blown, it makes no sound. Something hears it anyway.',glow:'#b0c8b0'},
 moonfig:{n:'Moon Paper Figurine',ic:['paperman',{a:'#e8e2d4',b:'#c03040'}],passive:'lastbreath',spd:-1,r:2,path:'Moon',draw:'A slight chill: −1 Speed.',lore:'Once per fight, a killing blow tears the paper instead of you.',glow:'#e0e0ff'},
 fortune:{n:'Fortune Accessory',ic:['coin',{a:'#e0c040',b:'#906a10',c:'#fff4b0'}],accB:6,passive:'lucky',r:1,path:'Wheel of Fortune',lore:'+6% hit and better drops. Luck, worn on a string.',glow:'#ffe080'},
 bracelet:{n:'Traveler Bracelet',ic:['bracelet',{a:'#8ab0d8',b:'#4a6a90',c:'#e0f0ff'}],move:'travel',r:2,path:'Door',draw:'Under a crimson moon its murmurs cost you 10 max Mind.',lore:'It knows a way out of anywhere.',glow:'#b0e0ff'},
 wine:{n:'Bottomless Wine',ic:['bottle',{a:'#7a1a2a',c:'#e05060'}],move:'wine',r:1,draw:'Drinking more than once in a fight: −40% Speed for the rest of it.',lore:'The bottle is never empty. The drinker sometimes is.',glow:'#c04050'},
 crystaleye:{n:'Eye of Crystal',grade:3,ic:['eye',{a:'#80d0f0',c:'#e8f8ff'}],passive:'revealall',r:2,draw:'Draws spirits: 25% chance an extra Restless Spirit joins a fight.',extraFoe:['restless',.25],lore:'Every foe starts the fight Revealed. Spirits see you back.',glow:'#a0e0ff'},
 cufflink:{n:'Murloc Cufflink',grade:3,ic:['cufflink',{a:'#3a8a6a',b:'#1a4a3a',c:'#a0f0c0'}],passive:'sea',r:2,path:'Tyrant',draw:'Tired away from the sea: −1 Speed outside the Berserk Sea.',lore:'At sea: +3 Speed and +15% damage. You breathe a little easier underwater.',glow:'#60e0b0'},
 essence:{n:'Green Essence',grade:3,ic:['plant',{a:'#4a9a3a',b:'#2a5a20',c:'#a0f080'}],passive:'regen',r:2,path:'Mother',draw:'Attracts mosquitoes: 1 damage at the end of every round.',lore:'Heals 3 HP at the end of every round.',glow:'#90e070'},
 finger:{n:'Broken Finger',grade:3,ic:['finger',{a:'#d8c0a0',b:'#8a6a4a',c:'#ffe0c0'}],passive:'thief',accB:4,r:2,path:'Error',draw:'Kleptomania: shopkeepers sometimes catch you and fine you.',lore:'+4% hit. Pilfer and victory money +50%.',glow:'#e0c090'},
 nemesis:{n:'Alcohol Nemesis',grade:3,ic:['vial',{a:'#c0a060',c:'#fff0c0'}],passive:'lucid',mind:12,hp:-8,r:2,path:'Chained',draw:'It wears on liver and brain: −8 max HP.',lore:'+12 Mind. Clear-headed: you never panic.',glow:'#e0d090'},
 masterkey:{n:'Master Key',grade:3,ic:['key',{a:'#c8b070',c:'#fff0c0'}],move:'keyphase',mind:-6,r:2,path:'Door',draw:'You get lost more often: −6 max Mind.',lore:'Any lock without mystical protection. Any wall, briefly.',glow:'#e0d0a0'},
 emblem:{n:'Mutated Sun Sacred Emblem',grade:3,ic:['sun',{a:'#f0c040',c:'#fff4b0'}],move:'purify',r:2,path:'Sun',draw:'Each use costs 4 Mind. Overuse makes a fanatic of you.',lore:'Purifies everything nearby. Undead burn.',glow:'#ffd860'},
 puppet:{n:'Misfortune Cloth Puppet',grade:3,ic:['doll',{c:'#8a7a6a'}],move:'misfortune',r:2,draw:'Bad luck spreads to you too: you are Unlucky for 1 round.',lore:'Nothing goes right near it. For anyone.',glow:'#8a7a9a'},
 hair:{n:'Peaceful Hair Strands',grade:3,ic:['hair',{a:'#c8b8a0',b:'#8a7a6a',c:'#ffffff'}],move:'pacify',r:2,path:'Darkness',draw:'It affects you too: 30% chance you lose your next turn.',lore:'Whoever it touches stops wanting to fight.',glow:'#d8d0c0'},
 bugle:{n:'Sleep Bugle',grade:3,ic:['bugle',{a:'#c8a040',b:'#8a6a20',c:'#fff0a0'}],move:'bugle',r:2,path:'Darkness',lore:'A soft melody that brings calm, then sleep.',glow:'#b0b0ff'},
 tinder:{n:'Tinder',grade:2,ic:['glove',{a:'#6a3a2a',b:'#3a1a10'}],move:'steal',r:3,path:'Error',draw:'It takes one of your powers first: one ability slot is locked.',lore:'Steal what a foe is using, and use it yourself.',glow:'#ff8040'},
 brooch:{n:'Sun Brooch',grade:2,ic:['brooch',{a:'#ffd040',c:'#fff8d0',d:'#c08020'}],move:'sunbrooch',passive:'heat',r:3,path:'Sun',draw:'Unbearable heat in your mind: −5% Mind every round.',lore:'Holy Light Summoning. Undead near you burn every round.',glow:'#ffe070'},
 hunger:{n:'Creeping Hunger',grade:2,ic:['glove',{a:'#c8a890',b:'#8a6a5a'}],move:'hungergraze',r:3,path:'Hanged Man',draw:'It must eat: each use costs 12% of your HP unless a foe has already died this fight.',lore:'Graze a soul: drain a foe and heal from it.',glow:'#e0a0a0'}
};
for(const [k,v] of Object.entries(MYST))ITEMS[k]={slot:'art',myst:1,price:0,...v};
// Beyonder weapons and named mystical weapons
ITEMS.axe={slot:'weapon',myst:1,n:'Axe of Hurricane',ic:['axe',{a:'#2a2a34',c:'#8a9ab8',d:'#5a3a22'}],dmg:9,acc:85,fx:'axe',kind:'blade',tag:'Medium Physical',spd:2,r:2,path:'Tyrant',
 note:'+2 Speed · 15% numb · 5% lightning (50% in a storm)',lore:'Iron-black, runed with lightning and wind.',price:0};
ITEMS.knell={slot:'weapon',myst:1,grade:2,n:'Death Knell',ic:['heavyrev',{a:'#1a1a22',c:'#6a2a2a',d:'#2a1810'}],dmg:6,acc:85,fx:'knell',kind:'gun',shots:3,tag:'Medium Physical ×3 · spread',r:3,path:'Red Priest',
 note:'Finds the weak point: hits Expose',mind:-6,spd:-2,draw:'A random phobia (−2 Speed) and constant thirst (−6 max Mind).',lore:'Its shot spreads like a shotgun and always looks for a weak point.',price:0};
const rarOf=id=>ITEMS[id]?ITEMS[id].r||0:0;
