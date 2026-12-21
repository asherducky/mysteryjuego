// ======================= v9 part 2: Seq 7, Sun & Demoness, acting, new regions, women's looks =======================
// ---- new pathways ----
PATHS.sun={n:'Sun',alias:'Bard Pathway',eye:'#ffd040',seq:['Bard','Light Suppliant','Solar High Priest','Notary','Priest of Light','Unshadowed','Justice Mentor','Lightseeker','White Angel','Sun'],
 d:['Songs that raise courage and drive off fear.','Light and fire spells, Holy Water, senses evil.','Sun Halo, Holy Oath, Holy Light Summoning. Purifies the undead.'],
 sk:[['courage','hymn'],['lightburst','holywater'],['holyoath','sunlight']],caps:[{phy:7,end:7,mnd:8,spi:11,spd:6},{phy:11,end:12,mnd:14,spi:19,spd:10}]};
PATHS.dem={n:'Demoness',alias:'Assassin Pathway',eye:'#c050a0',seq:['Assassin','Instigator','Witch','Demoness of Pleasure','Demoness of Affliction','Demoness of Despair','Demoness of Unaging','Demoness of Catastrophe','Demoness of Apocalypse','Primordial Demoness'],
 d:['Speed, agility, Feather Fall, Mighty Blow, Shadow Concealment.','Instigation: turns people against each other.','Charm, Black Flames, Frost, Mirror Substitution, curses. Men who become Witches become women.'],
 sk:[['mightyblow','shadowhide'],['instigate','discord'],['blackflame','frost']],caps:[{phy:9,end:6,mnd:7,spi:8,spd:11},{phy:14,end:10,mnd:12,spi:14,spd:16}]};
PK.push('sun','dem');
for(let i=FUTURE.length-1;i>=0;i--)if(['Sun','Demoness'].includes(FUTURE[i][0]))FUTURE.splice(i,1);
// ---- Sequence 7 for everyone: abilities from the wiki, caps a bit under double Seq 8 ----
const S7={fool:['paperfig','airbullet'],red:['fireball','firewall'],vis:['frenzy','cue'],tyrant:['waterwhip','callrain'],dark:['dreaminv','nightlimb'],door:['astro','crystalball'],error:['decrypt','superobs']};
const D7={fool:'Damage Transfer, Flaming Jump, Air Bullet, Paper Figurine Substitute.',red:'Fireballs, Wall of Fire, Blazing Spear, Fire Armor.',vis:'Frenzy, Telepathy, Psychological Cue.',tyrant:'Water and wind at sea; calls the rain.',dark:'Dream Shaping, Dream Invasion, Nightmare Limbs.',door:'Astrology and crystal-ball divination; stronger Door Opening.',error:'Decryption of ciphers, seals and illusions; Superior Observation.'};
for(const k of Object.keys(S7)){PATHS[k].sk[2]=S7[k];PATHS[k].d[2]=D7[k];}
for(const k of PK){const c=PATHS[k].caps;c[2]={};for(const s in STATS)c[2][s]=Math.round(c[1][s]*1.8);}
capsOf=function(m){let c;if(m.merc)return {...MERCS[m.cls].st};
 if(!m.path)c={...HUMAN};else{const P=PATHS[m.path],i=9-m.seq,prev=i===0?HUMAN:P.caps[i-1],peak=P.caps[i],f=.25+.75*m.dig/100;c={};for(const k in STATS)c[k]=prev[k]+(peak[k]-prev[k])*f;}
 if(m.trait==='all')for(const k in c)c[k]*=1.05;else if(m.trait&&c[m.trait])c[m.trait]*=1.2;for(const k in c)c[k]=Math.floor(c[k]*10)/10;return c;};
peakOf=function(m){const c={...(m.path?PATHS[m.path].caps[9-m.seq]:HUMAN)};if(m.trait==='all'){for(const k in c)c[k]=Math.floor(c[k]*1.05*10)/10;}else if(m.trait)c[m.trait]=Math.floor(c[m.trait]*1.2*10)/10;return c;};
knownSkills=function(m){if(m.merc)return [...MERCS[m.cls].skills.filter(s=>s!=='guard')];const s=[];if(m.path)for(let i=0;i<=9-m.seq;i++)s.push(...PATHS[m.path].sk[i]);return s;};
const _digest=digest;digest=(m,amt)=>_digest(m,m.seq===7?amt*.6:amt);
// ---- statuses ----
Object.assign(STATUS,{subst:{g:'❖',c:'#f4efe4',n:'Substitute',d:'The next hit lands on a paper figurine instead.'},frenzy:{g:'✹',c:'#ff4060',n:'Frenzied',d:'Attacks one of its own allies next.'},cue:{g:'❢',c:'#7fd0ff',n:'Cue',d:'Loses a turn when the cue fires.',u:'rounds'}});
// ---- skills ----
Object.assign(SKILLS,{
 paperfig:{n:'Paper Figurine Substitute',sp:6,tg:'self',tag:'Protect',d:'A paper figurine takes the next hit for you',st:{k:'subst',v:1},vfx:'paperfig'},
 airbullet:{n:'Air Bullet',sp:5,tg:'foe',tag:'Heavy Physical',d:'Compressed air, fired from a finger',hit:{el:'phys',base:14,acc:100,sc:'spi'},vfx:'airbullet'},
 fireball:{n:'Fireball',sp:6,tg:'foe',tag:'Heavy Spirit',d:'Compressed flame, thrown',hit:{el:'spirit',base:17,acc:95,sc:'spi'},vfx:'fireball7'},
 firewall:{n:'Wall of Fire',sp:8,tg:'foes',tag:'Medium Spirit · All',d:'A wall of flame sweeps the enemy line',hit:{el:'spirit',base:10,acc:100,sc:'spi'},vfx:'firewall'},
 frenzy:{n:'Frenzy',sp:6,tg:'foe',tag:'Turn',d:'Drive it into a frenzy: 75% it attacks its own ally',hit:{el:'mind',base:6,acc:100,sc:'spi'},st:{k:'frenzy',v:1,ch:.75},vfx:'frenzy'},
 cue:{n:'Psychological Cue',sp:5,tg:'foe',tag:'Delayed Daze',d:'Plant a cue: in 2 rounds it loses a turn. Never resisted',st:{k:'cue',v:2},vfx:'cue'},
 waterwhip:{n:'Water Whip',sp:5,tg:'foe',tag:'Heavy Physical',d:'A lash of sea water',hit:{el:'phys',base:14,acc:95,sc:'phy'},vfx:'waterwhip'},
 callrain:{n:'Call Rain',sp:6,tg:'self',tag:'Weather',d:'Rain for the rest of the fight (blades +20%, guns −20%) · Rage 2',st:{k:'rage',v:2},custom:'rain',vfx:'callrain'},
 dreaminv:{n:'Dream Invasion',sp:7,tg:'foe',tag:'Heavy Mind',d:'Walk into its dream. Double damage if it is asleep',hit:{el:'mind',base:14,acc:100,sc:'spi'},custom:'dream',vfx:'dreaminv'},
 nightlimb:{n:'Nightmare Limbs',sp:6,tg:'foe',tag:'Heavy Physical',d:'Limbs of nightmare grab it: 40% daze',hit:{el:'phys',base:12,acc:95,sc:'spi'},st:{k:'panic',v:1,ch:.4,lab:'Seized'},vfx:'nightlimb'},
 astro:{n:'Astrology',sp:6,tg:'party',tag:'Protect · Party',d:'Read the stars: the whole party dodges the next attack',st:{k:'sense',v:1},vfx:'astro'},
 crystalball:{n:'Crystal Ball',sp:6,tg:'foes',tag:'Reveal · All',d:'Divine every foe: revealed 2, exposed 1',st:{k:'revealed',v:2},also:{k:'exposed',v:1},vfx:'crystalball'},
 decrypt:{n:'Decryption',sp:5,tg:'foe',tag:'Strip · Debuff',d:'Decode its wards and tricks: strips buffs, exposed 2',custom:'decrypt',vfx:'decrypt'},
 superobs:{n:'Superior Observation',sp:5,tg:'foes',tag:'Reveal · All',d:'Nothing escapes you: every foe revealed 3',st:{k:'revealed',v:3},vfx:'superobs'},
 courage:{n:'Song of Courage',sp:5,tg:'party',tag:'Buff · Party',d:'Party +30% damage for 2 rounds',st:{k:'rage',v:2},vfx:'courage'},
 hymn:{n:'Hymn',sp:4,tg:'party',tag:'Restore Mind · Party',d:'Party +12 Mind',heal:{mind:12},vfx:'hymn'},
 lightburst:{n:'Burst of Light',sp:6,tg:'foes',tag:'Medium Spirit · All',d:'Light and fire. Double damage to undead',hit:{el:'spirit',base:9,acc:100,sc:'spi'},custom:'holy',vfx:'lightburst'},
 holywater:{n:'Holy Water',sp:6,tg:'party',tag:'Heal · Party',d:'Party +10 HP',heal:{hp:10},vfx:'holywater'},
 holyoath:{n:'Holy Oath',sp:5,tg:'self',tag:'Buff',d:'Strength, agility, fire and holy: +30% damage 3 rounds · Guard',st:{k:'rage',v:3},also:{k:'guard',v:1},vfx:'holyoath'},
 sunlight:{n:'Holy Light Summoning',sp:8,tg:'foe',tag:'Heavy Spirit',d:'A beam of holy light. Double damage to undead',hit:{el:'spirit',base:18,acc:100,sc:'spi'},custom:'holy',vfx:'holylight'},
 mightyblow:{n:'Mighty Blow',sp:4,tg:'foe',tag:'Heavy Physical',d:'From the shadows, one decisive strike',hit:{el:'phys',base:13,acc:100,sc:'phy'},vfx:'mightyblow'},
 shadowhide:{n:'Shadow Concealment',sp:3,tg:'self',tag:'Evade · Buff',d:'Melt into shadow: dodge the next attack, Rage 1',st:{k:'sense',v:1},also:{k:'rage',v:1},vfx:'shadowhide'},
 instigate:{n:'Instigation',sp:5,tg:'foe',tag:'Turn',d:'A whisper: 75% it turns on its own ally',st:{k:'frenzy',v:1,ch:.75},vfx:'instigate'},
 discord:{n:'Sow Discord',sp:6,tg:'foes',tag:'Light Mind · All',d:'Set them at each other: exposed 1',hit:{el:'mind',base:7,acc:100,sc:'spi'},st:{k:'exposed',v:1},vfx:'discord'},
 blackflame:{n:'Black Flames',sp:7,tg:'foe',tag:'Heavy Spirit',d:'Flames that burn spirit as well as flesh',hit:{el:'spirit',base:17,acc:95,sc:'spi'},vfx:'blackflame'},
 frost:{n:'Frost',sp:6,tg:'foe',tag:'Medium Spirit · Blind',d:'Ice that slows and blinds: −30% hit 2 rounds',hit:{el:'spirit',base:11,acc:100,sc:'spi'},st:{k:'blind',v:2},vfx:'frost'}
});
// ---- materials, characteristics, formulas (LotM wiki) ----
const NM7=(n,ic,col,d)=>({n,ic:[ic,col],d});
Object.assign(MATS,{
 treantroot:NM7('True Root of a Mist Treant','plant','#8a9a8a','Mist Treants, Backlund Bridge in fog.'),panther:NM7('Dark Patterned Black Panther Spinal Fluid','vial','#2a2a3a','Black Panthers, Bayam jungle.'),
 salgland:NM7('Fire Salamander Gland','organ','#e04020','Fire Salamanders, Bayam jungle.'),magmacore:NM7('Magma Elf Core','orb','#ff6020','Bayam market.'),
 eldersfruit:NM7('Fruit of the Tree of Elders','plant','#c0a040','Backlund Gathering, Bayam market.'),dragoneye:NM7('Mirror Dragon Eyes','eye','#c8d8f0','The Mirror Dragon, Underground Ruin.'),
 sharkpit:NM7('Black-Scaled Shark Pituitary','organ','#2a2a3a','Black-Scaled Sharks, the Storm Reef.'),dolphin:NM7('Raging White Dolphin Heart','organ','#e8e8f0','Raging White Dolphins, the Storm Reef.'),
 ravenheart:NM7('Dream-Eating Raven Heart','organ','#4a2a6a','Dream-Eating Ravens, Backlund Bridge.'),nshadow:NM7('Nightmare Shadow','orb','#2a1a3a','Nightmare Shadows, the Underground Ruin.'),
 meteor:NM7('Meteorite Crystal','crystal','#8a8ab0','Sonia Island, Bayam market.'),lavoscrys:NM7('Lavos Squid\'s Crystallized Blood','crystal','#c02040','Elder Lavos Squids, the Storm Reef.'),
 sphinx:NM7('Sphinx\'s Brain','organ','#d0b080','Sphinxes, Bayam jungle.'),insectadult:NM7('Adult Soul-Bewitching Insect','insect','#e0a0e0','Insect colonies, Backlund Docks.'),
 sunflower:NM7('Crystal Sunflower','plant','#ffd040','Backlund Gathering. Sunflower spirits in Bayam.'),sirenrock:NM7('Siren Rock','crystal','#60c0c0','Sirens, Sonia Island.'),
 brilliance:NM7('Brilliance Rock','crystal','#fff0a0','Bayam market.'),hedgehog:NM7('Mirror Hedgehog Blood','vial','#c0c8d8','Mirror Hedgehogs, Backlund Bridge.'),
 roostercomb:NM7('Dawn Rooster\'s Red Comb','organ','#e03030','Dawn Roosters, Bayam jungle.'),radiance:NM7('Fruit of a Radiance Spirit Pact Tree','plant','#ffe880','Bayam market.'),
 shadowroot:NM7('Shadow Poison Flower Root Tendrils','plant','#5a2a6a','Shadow Poison Flowers, Backlund Docks.'),serpentfeather:NM7('Serpent-Bodied Monster Bird Black Feathers','bone','#1a1a2a','Serpent Birds, Sonia Island.'),
 honeyguide:NM7('Demon Throat Honeyguide Heart','organ','#a02040','Demon Throat Honeyguides, Bayam port.'),prowlersac:NM7('Dark Prowler Poison Sac','organ','#6a2a8a','Dark Prowlers, Bayam jungle.'),
 abyssblood:NM7('Abyss Demonic Fish Blood','vial','#4a1a4a','Abyss Demonic Fish, the Storm Reef.'),agate:NM7('Agate Peacock Egg','orb','#6ab0a0','Bayam market.')
});
for(const p of PK)for(const s of [9,8,7])if(!MATS['c_'+p+s])MATS['c_'+p+s]={n:`${PATHS[p].seq[seqIdx(s)]} Characteristic`,ic:['orb',PATHS[p].eye],d:`Left behind by a Sequence ${s} ${PATHS[p].n} Beyonder. Replaces the main ingredients of the ${PATHS[p].seq[seqIdx(s)]} potion. Sells only at Beyonder gatherings.`,char:1,sell:s===9?60:s===8?160:420};
Object.assign(RECIPE,{
 fool7:{main:{treantroot:'1 True Root of a Mist Treant',panther:'All the spinal fluid of a Dark Patterned Black Panther'},extra:'ink'},
 red7:{main:{salgland:'A Fire Salamander Gland',magmacore:'A Magma Elf Core'},extra:'fang'},
 vis7:{main:{eldersfruit:'The fruit of the Tree of Elders',dragoneye:'A pair of eyes from a Mirror Dragon'},extra:'soil'},
 tyrant7:{main:{sharkpit:'Pituitary gland of a Black-Scaled Shark',dolphin:'Heart of a Raging White Dolphin'},extra:'scale'},
 dark7:{main:{ravenheart:'Dream-Eating Raven\'s Heart',nshadow:'Nightmare Shadow'},extra:'ash'},
 door7:{main:{meteor:'60 grams of Meteorite Crystal',lavoscrys:'The Lavos Squid\'s Crystallized Blood'},extra:'soil'},
 error7:{main:{sphinx:'1 Sphinx\'s Brain',insectadult:'1 Adult Insect from a Soul-Bewitching Insect Colony'},extra:'sapphire'},
 sun9:{main:{sunflower:'A Crystal Sunflower (or a Flint Bird\'s tail feather)',sirenrock:'A piece of Siren Rock (or a Singing Sunflower)'},extra:'ash'},
 sun8:{main:{brilliance:'A piece of Brilliance Rock',hedgehog:'Blood of a Mirror Hedgehog'},extra:'soil'},
 sun7:{main:{roostercomb:'A red comb of a Dawn Rooster',radiance:'1 fruit of a Radiance Spirit Pact Tree'},extra:'scale'},
 dem9:{main:{shadowroot:'Root tendrils of the Shadow Poison Flower',serpentfeather:'Black feathers of a Serpent-Bodied Monster Bird'},extra:'fang'},
 dem8:{main:{honeyguide:'A Demon Throat Honeyguide\'s Heart',prowlersac:'A Dark Prowler\'s Poison Sac'},extra:'ink'},
 dem7:{main:{abyssblood:'Every drop of an Abyss Demonic Fish Blood',agate:'An Agate Peacock Egg'},extra:'soil'}
});
// potion page and Index handle Seq 7; men turn into women as Witches
const _drink=drink;drink=function(f){const m=G.party.find(x=>x.id===PM);const was=m.seq;_drink(f);
 if(m.seq!==was){G.act=G.act||{};delete G.act[m.id];}
 if(m.path==='dem'&&m.seq===7&&!m.look.fem){m.look.fem=1;m.look.hs='long';if(!FHATS.includes(m.look.hat))m.look.hat='none';save();toast(`${m.name} is a Witch now, and her body has changed with the potion: she is a woman.`);page('party');}};
// ---- new foes ----
const MB=(n,seq,hp,mind,atk,spd,moves,look,o={})=>Object.assign({n,seq,hp,mind,atk,spd,moves,look,gold:seq>=9?6:seq===8?14:26},o);
Object.assign(MOBS,{
 rogue8:MB('Rogue Beyonder',8,58,48,11,11,['strike','curse','strike','pounce'],P_('#2a2a32','#9a9aa8',{hat:'top',robe:0,long:1,skin:'#c8a888'}),{rogue:8}),
 treant:MB('Mist Treant',8,70,40,10,6,['strike','drag','ward'],{model:'bramble',col:'#6a7a6a',eyec:'#c0ffd0'},{drop:[['treantroot',.6]],weather:'fog'}),
 raven:MB('Dream-Eating Raven',8,40,50,9,14,['bite','wail','curse'],{model:'bird',hound:1,col:'#2a1a3a',eyec:'#c080ff'},{drop:[['ravenheart',.5]],dodge:15}),
 hedgehog:MB('Mirror Hedgehog',8,44,36,9,10,['bite','ward','pounce'],{model:'rabbit',col:'#b8c0d0',eyec:'#ffffff'},{drop:[['hedgehog',.6]]}),
 insect:MB('Soul-Bewitching Colony',8,40,56,8,12,['bite','wail','curse'],{model:'swarm',hound:1,col:'#e0a0e0',eyec:'#ff60c0'},{drop:[['insectadult',.5],['larvae',.5]],dodge:20}),
 shadowfl:MB('Shadow Poison Flower',8,56,40,10,7,['drag','curse','strike'],{model:'bramble',col:'#4a2a5a',eyec:'#e060ff'},{drop:[['shadowroot',.6]]}),
 nshadow:MB('Nightmare Shadow',7,70,90,13,12,['wail','curse','curse'],{model:'wraith',col:'#2a1a3a',eyec:'#ff40ff'},{drop:[['nshadow',.6]],undead:1,dodge:20}),
 mdragon:MB('Mirror Dragon',7,230,120,16,10,['bite','wail','smash','ward'],{model:'worm',hound:1,col:'#a8b8d0',eyec:'#ffffff',big:1},{boss:1,drop:[['dragoneye',1],['c_vis7',.5]],art:[['brooch',.25],['hunger',.15]]}),
 siren:MB('Siren',8,42,60,9,12,['wail','curse','bite'],{model:'bird',hound:1,col:'#2a7a7a',eyec:'#a0ffff'},{drop:[['sirenrock',.6]]}),
 serpentb:MB('Serpent-Bodied Bird',8,48,36,11,13,['bite','pounce'],{model:'bird',hound:1,col:'#14141c',eyec:'#ff4040',legs:6},{drop:[['serpentfeather',.6]]}),
 mutant:MB('Sea Mutant',8,60,34,11,8,['strike','drag'],{model:'murloc',col:'#5a3a6a',eyec:'#ffe060'},{drop:[['scale',.6]]}),
 shark:MB('Black-Scaled Shark',7,80,50,14,11,['bite','pounce','drag'],{model:'fish',hound:1,col:'#14141c',eyec:'#ff3030',big:1},{drop:[['sharkpit',.5]]}),
 dolphin:MB('Raging White Dolphin',7,70,60,13,13,['bite','pounce','wail'],{model:'fish',hound:1,col:'#e0e0e8',eyec:'#3040ff',bill:1},{drop:[['dolphin',.5]]}),
 elderlavos:MB('Elder Lavos Squid',7,90,60,13,9,['bite','ink','drag'],{model:'squid',hound:1,col:'#a01a2a',eyec:'#ffe060'},{drop:[['lavoscrys',.5],['lavos',1]]}),
 abyssfish:MB('Abyss Demonic Fish',7,72,70,13,11,['bite','curse','ink'],{model:'fish',hound:1,col:'#3a1a3a',eyec:'#ff60a0',horn:1},{drop:[['abyssblood',.5]]}),
 panther:MB('Black Panther',7,74,44,14,15,['bite','pounce','pounce'],{hound:1,col:'#16141c',eyec:'#e0e060'},{drop:[['panther',.5]],dodge:15}),
 salamander:MB('Fire Salamander',7,70,50,13,10,['bite','curse','drag'],{model:'worm',hound:1,col:'#c03018',eyec:'#ffe060'},{drop:[['salgland',.5]]}),
 prowler:MB('Dark Prowler',8,50,40,11,14,['bite','pounce'],{hound:1,col:'#3a1a4a',eyec:'#c060ff'},{drop:[['prowlersac',.6]]}),
 rooster:MB('Dawn Rooster',7,60,60,12,12,['bite','wail'],{model:'bird',hound:1,col:'#d0a020',eyec:'#ff2020'},{drop:[['roostercomb',.6]]}),
 sphinx:MB('Sphinx',7,96,90,14,9,['bite','curse','wail'],{model:'bird',hound:1,col:'#c8a870',eyec:'#40c0ff',big:1},{drop:[['sphinx',.5]]}),
 honeyg:MB('Demon Throat Honeyguide',8,40,52,9,13,['wail','bite','curse'],{model:'bird',hound:1,col:'#8a1a2a',eyec:'#ffd040'},{drop:[['honeyguide',.6]]}),
 pirate8:MB('Pirate Beyonder',8,60,44,12,11,['strike','pounce','strike'],{coat:'#5a1a1a',trim:'#e0b040',pants:'#2a1a10',hat:'wide',hair:'#1a1a1a',skin:'#a87850',eye:'#000',acc:'#e0b040',long:1},{rogue:8}),
 pcaptain:MB('Pirate Admiral',7,240,110,16,11,['strike','smash','roar','pounce'],{coat:'#2a0a14',trim:'#ffd040',pants:'#1a0a0a',hat:'wide',hair:'#2a1a10',skin:'#c08860',eye:'#000',acc:'#ffd040',long:1},{boss:1,drop:[['c_tyrant7',.4],['c_red7',.4]],art:[['axe',.3],['knell',.25],['tinder',.15]]})
});
// rogue Beyonders of Seq 8 drop Seq 8 characteristics (patched in the battle code)
// ---- regions and areas ----
REGIONS.backlund.locs.push(
 {id:'docks2',n:'Backlund Docks',d:'Gang Beyonders, smugglers and things that nest in the warehouses.',pool:['rogue8','insect','shadowfl','smuggler'],cnt:[2,3],scene:'street',dz:8,open:()=>G.flags.docks2,rev:8,rumor:'Dock gangs run Beyonders here. (Madame Rouge knows them, or Sequence 8)'},
 {id:'bridge',n:'The Bridge',d:'Fog on the river. Ravens that eat dreams.',pool:['raven','hedgehog','shadowh'],cnt:[2,3],scene:'street',wmob:{fog:'treant',crimson:'nshadow'},dz:8,open:()=>G.flags.bridge,rev:8,rumor:'Deacon Clement warns about the bridge after dark. (His trust, or Sequence 8)'},
 {id:'ruin',n:'Underground Ruin',d:'Under the city, older than the city. Boss.',boss:['nshadow','mdragon','nshadow'],scene:'sewer',dz:7,open:()=>G.flags.ruin,rev:7,rumor:'Something reflects light far below the sewers. (Mr. Glass\'s last request, or Sequence 7)'});
REGIONS.sea.locs.push(
 {id:'sonia',n:'Sonia Island',d:'An island port. Sirens sing off its rocks.',pool:['siren','serpentb','mutant','pirate'],cnt:[2,3],scene:'deck',dz:8,open:()=>G.flags.sonia,rev:8,rumor:'Vane trades at Sonia Island, when she trusts you. (Vane\'s trust, or Sequence 8)'},
 {id:'stormreef',n:'The Storm Reef',d:'Black water and lightning. Sea creatures of Sequence 7.',pool:['shark','dolphin','elderlavos','abyssfish'],cnt:[2,3],scene:'reef',dz:7,open:()=>G.flags.stormreef,rev:7,rumor:'Only madmen sail to the Storm Reef. (Vane\'s last request, or Sequence 7)'});
REGIONS.bayam={n:'Bayam',d:'A pirate port on the edge of the jungle. Sequence 7 dangers.',x:86,y:56,weather:{rain:16,storm:8,crimson:3},
 locs:[{id:'bayport',n:'Bayam Harbour',d:'Pirate Beyonders and honeyguides that mimic voices.',pool:['pirate8','honeyg','pirate','prowler'],cnt:[2,3],scene:'deck',dz:8},
  {id:'jungle',n:'The Jungle Edge',d:'Panthers, salamanders, roosters at dawn and the odd sphinx.',pool:['panther','salamander','rooster','prowler'],cnt:[2,3],scene:'marsh',wmob:{rain:'sphinx'},dz:7,open:()=>G.flags.jungle,rev:7,rumor:'Cortez says the jungle eats strangers. (His trust, or Sequence 7)'},
  {id:'fortress',n:'Pirate Fortress',d:'The Admiral\'s stronghold. Boss.',boss:['pirate8','pcaptain','pirate8'],scene:'deck',dz:7,open:()=>G.flags.fortress,rumor:'The Admiral\'s fortress. (Cortez\'s last request)'}],
 contacts:['cortez'],town:{sky:'#3a3a30',bld:['#5a4a30','#4a3a2a','#5a4030','#40402a','#4a3828'],port:1}};
Object.assign(ROUTES,{'sea-bayam':{cost:40,n:'Ship from Sonia'},'backlund-bayam':{cost:70,n:'Long sea voyage'},'tingen-bayam':{cost:80,n:'Train and long voyage'}});
const _travel=travel;travel=function(k){if(k==='bayam'&&partySeq()>8){toast('No captain will take you to Bayam until you are at least Sequence 8.');return;}_travel(k);};
MENTORS.bayam=[{id:'jbrawl',n:'Pirate Brawls',stat:'phy',cost:0,gain:1.2},{id:'jrun',n:'Jungle Runs',stat:'spd',cost:0,gain:1.2},{id:'jhaul',n:'Hauling Cargo',stat:'end',cost:-8,gain:1,d:'Pays you 8 soli'},{id:'jshaman',n:'Jungle Shaman',stat:'spi',cost:20,gain:1.4},{id:'jcards',n:'High-Stakes Cards',stat:'mnd',cost:10,gain:1.2}];
// ---- people ----
REGIONS.backlund.contacts.push('clement','rouge');
Object.assign(CONTACTS,{
 clement:{n:'Deacon Clement',role:'Church of the Eternal Blazing Sun, Backlund',meet:'He hands out bread at the church steps and asks too many questions.',req:()=>(G.wr.backlund||0)>=2,hint:'A deacon of the Sun church looks for brave helpers. (Win 2 fights in Backlund.)',offers:[]},
 rouge:{n:'Madame Rouge',role:'Club owner, Backlund Docks',meet:'She owns a dockside club, and knows which of her guests carry knives.',req:()=>(G.wr.backlund||0)>=3,hint:'A club owner on the docks deals in secrets. (Win 3 fights in Backlund.)',offers:[]},
 cortez:{n:'Cortez',role:'Quartermaster, Bayam',meet:'One-eyed, cheerful, and armed. He keeps the books for three pirate crews.',req:()=>true,hint:'Every pirate in Bayam owes Cortez money.',offers:[]}
});
Object.assign(PEOPLE,{
 clement:{at:'bar',look:{coat:'#e8e2d4',trim:'#c9a24a',hat:'none',hair:'#8a6a3a',skin:'#f0d0b0',long:1,robe:1},likes:['sunflower','brilliance','soil'],
  bio:['A young deacon of the Sun church, earnest and tired.','He fights the undead under the city himself, against orders.','The Church has a Bard\'s formula. He might share it with someone who has earned it.'],
  svc:[{t:2,kind:'formula',f:'sun9',price:30},{t:4,kind:'formula',f:'sun8',price:70}]},
 rouge:{at:'bar',look:{coat:'#6a1a2a',trim:'#e0a0b0',hat:'veil',hair:'#1a1014',skin:'#e2c4a6',long:1,fem:1,hs:'updo'},likes:['shadowroot','mbflower','rose'],
  bio:['She owns the Red Lantern, a club where nobody uses their real name.','Some of her girls are Assassins. All of them are dangerous.','She answers to a sect that worships a Demoness.'],
  svc:[{t:2,kind:'formula',f:'dem9',price:30},{t:4,kind:'formula',f:'dem8',price:70}]},
 cortez:{at:'bar',look:{coat:'#4a2a1a',trim:'#d0a040',hat:'wide',hair:'#2a1a10',skin:'#a87850',long:1},likes:['sapphire','magmacore','lavos'],
  bio:['Quartermaster for three crews. He loves numbers and hates the Admiral.','He sells "lost" cargo out of a warehouse in the harbour.','He wants the Admiral dead and his own captain in the fortress.'],
  svc:[{t:1,kind:'unlock',id:'market_bayam'}]}
});
VENUES.market_bayam={n:'Cortez\'s Warehouse',region:'bayam',kind:'market',host:'Cortez',say:['"Lost cargo. Very lost. Don\'t ask who lost it."','"Seventh-Sequence goods, for seventh-Sequence people."'],
 pool:{magmacore:120,eldersfruit:140,meteor:110,brilliance:90,radiance:150,agate:150,sunflower:70,axe:560,knell:320,brooch:420,c_tyrant7:600},formulas:{fool7:180,red7:180,vis7:180,tyrant7:180,dark7:180,door7:180,error7:180,sun7:200,dem7:200}};
VENUES.gather_backlund.pool={...VENUES.gather_backlund.pool,eldersfruit:150,sunflower:60,shadowroot:70,meteor:120};
Object.assign(VENUES.gather_backlund.formulas,{sun8:70,dem8:70,fool7:200,red7:200,vis7:200,tyrant7:200,dark7:200,door7:200,error7:200});
Object.assign(QUESTS,{
 c1:{by:'clement',t:0,n:'Restless under the church',d:'"Spirit Eaters in the sewers. They are drawn to the dying."',need:{kind:'kill',mob:'spiriteater',n:2},rw:{money:20,tp:3}},
 c2:{by:'clement',t:1,n:'The bridge at night',d:'"People vanish on the bridge. Ravens circle it at dawn."',need:{kind:'win',loc:'bridge',n:2},pre:'bridge',rw:{money:30,tp:3,mat:'sunflower'},note:'Opens the Bridge.'},
 c3:{by:'clement',t:3,n:'Holy work',d:'"Burn what walks under the city."',need:{kind:'kill',mob:'nshadow',n:2},rw:{money:60,tp:4,item:'emblem'}},
 ro1:{by:'rouge',t:0,n:'A debt collected',d:'"A gang Beyonder owes me. Remind him."',need:{kind:'kill',mob:'rogue8',n:1},pre:'docks2',rw:{money:30,tp:3},note:'Opens the Backlund Docks.'},
 ro2:{by:'rouge',t:1,n:'Poison flowers',d:'"Bring me the roots. I have uses for them."',need:{kind:'mat',mat:'shadowroot',n:1},rw:{money:24,tp:3}},
 ro3:{by:'rouge',t:3,n:'The nest',d:'"Clear the insect colony out of my warehouse."',need:{kind:'kill',mob:'insect',n:3},rw:{money:50,tp:4,item:'puppet'}},
 g3:{by:'glass',t:2,n:'What lies below',d:'"There is a ruin under Backlund. Something guards it. Bring me proof."',need:{kind:'kill',mob:'mdragon',n:1},pre:'ruin',rw:{money:120,tp:4},note:'Opens the Underground Ruin.'},
 v3:{by:'vane',t:2,n:'Sonia run',d:'"Escort me to Sonia Island. Sirens on the rocks."',need:{kind:'win',loc:'sonia',n:2},pre:'sonia',rw:{money:40,tp:3},note:'Opens Sonia Island.'},
 v4:{by:'vane',t:3,n:'The Storm Reef',d:'"My first crew went down at the Storm Reef. Find out what took them."',need:{kind:'win',loc:'stormreef',n:2},pre:'stormreef',rw:{money:80,tp:4,item:'cufflink'},note:'Opens the Storm Reef.'},
 co1:{by:'cortez',t:0,n:'Collections',d:'"Three pirates owe me. Collect, any way you like."',need:{kind:'kill',mob:'pirate8',n:2},rw:{money:50,tp:3}},
 co2:{by:'cortez',t:1,n:'Into the green',d:'"A shipment went missing in the jungle. Go and see."',need:{kind:'win',loc:'jungle',n:2},pre:'jungle',rw:{money:70,tp:3},note:'Opens the Jungle Edge.'},
 co3:{by:'cortez',t:2,n:'The Admiral',d:'"Kill the Admiral. My captain takes the fortress. You take whatever he carried."',need:{kind:'kill',mob:'pcaptain',n:1},pre:'fortress',rw:{money:200,tp:4},note:'Opens the Pirate Fortress.'}
});
QUESTS.v3.t=2;
// ---- acting methods: role-fitting goals, a big digestion boost each ----
const AE=(d,ev,n)=>({d,ev,n});
const ACTS={
 fool:[[AE('Divine for others: use Spirit Vision 4 times','skill:vision',4),AE('Solve 2 investigations','case',2)],[AE('Make foes miss you 4 times','dodge',4),AE('Perform: use Acrobatics 3 times','skill:acro',3)],[AE('Fool death: use Paper Figurine Substitute 3 times','skill:paperfig',3),AE('Win 2 fights without losing any HP','clean',2)]],
 red:[[AE('Hunt: win 3 fights in the wilds','wild',3),AE('Catch 2 foes in traps','trapped',2)],[AE('Provoke 3 times','skill:provoke',3),AE('Mock 3 foes','skill:mock',3)],[AE('Burn: throw 4 Fireballs','skill:fireball',4),AE('Win a boss fight','boss',1)]],
 vis:[[AE('Watch people: Observe 4 times','skill:observe',4),AE('Read the papers 3 times','read',3)],[AE('Read minds 3 times','skill:readmind',3),AE('Visit people 3 times','visit',3)],[AE('Treat: Soothe 3 times','skill:soothe',3),AE('Plant 3 Psychological Cues','skill:cue',3)]],
 tyrant:[[AE('Win 2 fights at sea','sea',2),AE('Work 3 day jobs','job',3)],[AE('Win 2 fights in rain or storm','wet',2),AE('Fury 3 times','skill:fury',3)],[AE('Wander the sea: win 3 fights at sea','sea',3),AE('Call Rain twice','skill:callrain',2)]],
 dark:[[AE('Keep watch: Night Watch 3 times','skill:nightwatch',3),AE('Win 2 fights in fog','fog',2)],[AE('Sing 3 Lullabies','skill:lullaby',3),AE('Calming Verse 3 times','skill:verse',3)],[AE('Walk into 3 dreams','skill:dreaminv',3),AE('Put 4 undead to rest','undead',4)]],
 door:[[AE('Open 3 doors','skill:opendoor',3),AE('Slip through 3 walls','skill:slip',3)],[AE('Perform tricks: Flash 3 times','skill:flash',3),AE('Electric Shock 4 times','skill:spark',4)],[AE('Read the stars 3 times','skill:astro',3),AE('Use the Crystal Ball 3 times','skill:crystalball',3)]],
 error:[[AE('Steal: Pilfer 4 times','skill:pilfer',4),AE('Investigate twice','case',2)],[AE('Deceive 3 times','skill:deceive',3),AE('Silver Tongue 3 times','skill:silver',3)],[AE('Decrypt 3 times','skill:decrypt',3),AE('Solve 3 investigations','case',3)]],
 sun:[[AE('Sing the Song of Courage 3 times','skill:courage',3),AE('Sing 3 Hymns','skill:hymn',3)],[AE('Bless with Holy Water 3 times','skill:holywater',3),AE('Destroy 4 undead','undead',4)],[AE('Swear the Holy Oath 3 times','skill:holyoath',3),AE('Summon Holy Light 3 times','skill:sunlight',3)]],
 dem:[[AE('Assassinate: win 2 fights without losing HP','clean',2),AE('Land 4 Mighty Blows','skill:mightyblow',4)],[AE('Instigate 3 times','skill:instigate',3),AE('Sow Discord 3 times','skill:discord',3)],[AE('Burn with Black Flames 4 times','skill:blackflame',4),AE('Freeze 3 foes','skill:frost',3)]]
};
function actsOf(m){return m.path&&!m.merc?ACTS[m.path][9-m.seq]||[]:[];}
function actRec(m){G.acting=G.acting||{};let r=G.acting[m.id];if(!r||r.seq!==m.seq||r.path!==m.path)r=G.acting[m.id]={seq:m.seq,path:m.path,c:{},done:{}};return r;}
function actEv(m,ev,n=1){if(!m||m.merc||!m.path||!G)return;const r=actRec(m);actsOf(m).forEach((a,i)=>{if(r.done[i]||a.ev!==ev)return;r.c[i]=(r.c[i]||0)+n;if(r.c[i]>=a.n){r.done[i]=1;const d=digest(m,m.seq===7?25:20);setTimeout(()=>toast(`<b>${m.name} acts the part</b>: ${a.d}. Digestion +${Math.round(d)}%.`),400);}});}
function actBlock(m){const A=actsOf(m);if(!A.length)return '';const r=actRec(m);
 return `<div style="margin-top:8px"><div class="small" style="color:#c9a24a">Acting the ${seqName(m)}</div>${A.map((a,i)=>`<div class="small" style="color:${r.done[i]?'#8ff0a0':'#c8c0b8'}">${r.done[i]?'✓':'·'} ${a.d} ${r.done[i]?'':`(${Math.min(r.c[i]||0,a.n)}/${a.n})`}</div>`).join('')}</div>`;}
const _statBlock=statBlock;statBlock=m=>_statBlock(m)+actBlock(m);
for(const [fn,ev] of [['dayJob','job'],['readPapers','read']]){const o=window[fn];window[fn]=function(){const had=cdLeft(ev==='job'?'job':'read');o();if(!had)G.party.forEach(m=>actEv(m,ev));save();};}
const _resolve=resolveCase;resolveCase=function(i){G.party.forEach(m=>actEv(m,'case'));_resolve(i);};
const _visit=visit;visit=function(k){if(!cdLeft('visit:'+k))G.party.forEach(m=>actEv(m,'visit'));_visit(k);};
const _v9Win=v9Win;v9Win=function(){_v9Win();const reg=G.region,wild=['marsh','woods','jungle'].includes(B.loc.id);
 for(const p of Object.values(B.P)){const m=p.m;if(m.merc)continue;actEv(m,'win');if(reg==='sea')actEv(m,'sea');if(wild)actEv(m,'wild');if(weather==='fog')actEv(m,'fog');if(weather==='rain'||weather==='storm')actEv(m,'wet');if(B.loc.boss)actEv(m,'boss');if(!p.took.hp)actEv(m,'clean');
  const und=Object.values(B.E).filter(e=>e.hp<=0&&MOBS[e.id].undead).length;if(und)actEv(m,'undead',und);}};
// ---- battle: frenzy, cue, substitute, rain, dream, decrypt ----
async function frenzyAct(k){const e=B.E[k];delete e.fx.frenzy;const others=aliveE().filter(x=>x!==k);if(!others.length)return false;const t2=rand(others),src=U[k];
 num(k,'Frenzied!',STATUS.frenzy.c);await wait(300);melee(src,U[t2],'knife');queue(t2,[{h:Math.round(e.atk*1.2),el:'phys',sub:'frenzy'}]);await wait(1000);return true;}
const _v9Round=v9Round;v9Round=function(){_v9Round();for(const [k,e] of Object.entries(B.E))if(e.fx.cue&&e.hp>0){if(--e.fx.cue<=0){delete e.fx.cue;e.fx.panic=1;num(k,'The cue fires',STATUS.cue.c);fx2({k:'pix',r:'bang',pal:{k:'#7fd0ff'},x:hd(U[k]).x,y:hd(U[k]).y-80,life:40,vy:-.4});}}};
const _custom=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='rain'){const v=playVfx('callrain',src,src,a,[k]);await wait(v.ms*.6);weather='rain';banner('Rain','#c8d0e0');await wait(v.ms*.4);p.fx.rage=Math.max(p.fx.rage||0,2);num(k,'Rage',STATUS.rage.c);return 'done';}
 if(a.custom==='dream'){const E=B.E[tg],asleep=!!E.fx.panic;const h=mkHits(a.hit,tg,k)[0];if(asleep&&h.m){h.m*=2;h.sub=(h.sub?h.sub+' ':'')+'×2 asleep';}const v=playVfx('dreaminv',src,dst,a,[tg]);at(v.impact[0],()=>{if(B&&!B.over)applyHit(tg,h);});await wait(v.ms);return 'done';}
 if(a.custom==='decrypt'){const E=B.E[tg];const v=playVfx('decrypt',src,dst,a,[tg]);await wait(v.ms);const took=Object.keys(E.fx).filter(s=>['ward','rage','enraged','sense','guard','trap'].includes(s)&&s!=='trap');for(const s of took)delete E.fx[s];E.fx.exposed=Math.max(E.fx.exposed||0,2);E.fx.revealed=Math.max(E.fx.revealed||0,1);
  num(tg,took.length?`Decoded: ${took.map(s=>STATUS[s].n).join(', ')}`:'Decoded','#e0e0a0');num(tg,'Exposed',STATUS.exposed.c);return 'done';}
 return _custom(a,k,tg,src,dst,tgs);};
// ---- women's looks: their own hair and hats, a cut that doesn't read as a man's ----
const MHAIR=['short','long'],FHAIR=['long','bun','braid','curls','updo'],MHATS=HATS2,FHATS=['none','bonnet','minitop','veil','wide'];
const _pCreate2=pCreate;
pCreate=function(){const L=CC.look;if(L.fem){if(!FHAIR.includes(L.hs))L.hs='long';if(!FHATS.includes(L.hat))L.hat='bonnet';}else{if(!MHAIR.includes(L.hs||'short'))L.hs='short';if(!MHATS.includes(L.hat))L.hat='bowler';}
 let h=_pCreate2();const hair=(L.fem?FHAIR:MHAIR),hats=(L.fem?FHATS:MHATS);
 h=h.replace(/(<h3>Hair style<\/h3>)[^]*?(<h3>Coat<\/h3>)/,(_,a,b)=>a+hair.map(s=>`<span class="opt ${L.hs===s?'on':''}" onclick="CC.look.hs='${s}';page()">${s}</span>`).join('')+b);
 h=h.replace(/(<h3>Hat<\/h3>)[^]*?(<h3>Coat length)/,(_,a,b)=>a+hats.map(x=>`<span class="opt ${L.hat===x?'on':''}" onclick="CC.look.hat='${x}';page()">${({minitop:'small top hat',wide:L.fem?'feather hat':'wide',none:'no hat'})[x]||x}</span>`).join('')+b);
 if(L.fem){L.long=0;const o=L.outfit||'dress';h=h.replace(/<h3>Coat length<\/h3>[^]*?(<h3>Hair<\/h3>)/,`<h3>Outfit</h3>${[['dress','dress'],['suit','coat & trousers']].map(([k,n])=>`<span class="opt ${o===k?'on':''}" onclick="CC.look.outfit='${k}';page()">${n}</span>`).join('')}$1`);}
 return h.replace('<h3>Coat</h3>',`<h3>${L.fem&&L.outfit!=='suit'?'Dress':'Coat'}</h3>`);};
const v9bPerson=person;
person=function(u,sil){v9bPerson(u,sil);if(u.model||!u.coat||u.hound||!u.fem)return;
 const p=PX,ps=pose(u),f=u.flip?-1:1,x=u.x+ps.ox,bob=Math.round((Math.sin(t*2.2+u.x)+1)*.5)*p/3,top=u.y-bob+(ps.crouch||0),cy=top-20*p,hy=cy-7*p,C=c=>ps.white?'#f4efe4':sil?'#07060a':c;
 const fa=u.fadeA==null?1:u.fadeA,ga=CX.globalAlpha;if(fa<1)CX.globalAlpha=ga*fa;
 // puffed shoulders, lace collar, cinched waist, lashes and lips
 rect(x-6*p,cy,2*p,2*p,C(shade(u.coat,.1)));rect(x+4*p,cy,2*p,2*p,C(shade(u.coat,.1)));
 if(!sil){rect(x-2*p,cy-p,4*p,p,'#f4efe4');rect(x-p,cy,2*p,p,'#e8e2d4');rect(x-4*p,cy+7*p,8*p,p,shade(u.trim,-.1));rect(x-p,cy+7*p,2*p,p,u.trim);
  const ex=x+(f>0?0:-2*p);rect(ex,hy+2*p,p,p/2,'#0b0a0f');rect(ex+2*p,hy+2*p,p,p/2,'#0b0a0f');rect(x+(f>0?p/2:-1.5*p),hy+5*p,p,p/2,'#a04050');}
 const hc=C(u.hair),hs=u.hs||'long';
 if(u.hat!=='veil'&&u.hat!=='bonnet'){
  if(hs==='curls'){for(const s of [-1,1]){rect(x+s*3.5*p-p,hy+p,2*p,2*p,hc);rect(x+s*3.5*p-p,hy+3.5*p,2*p,2*p,hc);rect(x+s*3.5*p-p,hy+6*p,2*p,2*p,hc);}if(!sil)rect(x-3.5*p,hy+p,p,p,shade(u.hair,.25));}
  if(hs==='updo'&&(!u.hat||u.hat==='none')){rect(x-2*p,hy-4*p,4*p,4*p,hc);rect(x-p,hy-5*p,2*p,p,hc);if(!sil)rect(x-p,hy-4*p,p,p,shade(u.hair,.25));rect(x+p,hy-3*p,p,p,C('#c9a24a'));}}
 if(u.hat==='minitop'){const hc2=C('#15131a');rect(x-3*p,hy-p,6*p,p,hc2);rect(x-2*p,hy-4*p,4*p,3*p,hc2);rect(x-2*p,hy-2*p,4*p,p,C(u.trim));if(!sil)rect(x+2*p,hy-2*p,2*p,p,shade(u.trim,.2));}
 if(u.hat==='veil'){const hc2=C('#15131a');rect(x-4*p,hy-p,8*p,p,hc2);rect(x-3*p,hy-3*p,6*p,2*p,hc2);if(!sil){CX.save();CX.globalAlpha*=.55;for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i+j)%2===0)rect(x-3*p+i*p,hy+j*p,p,p,'#0b0a0f');CX.restore();}
  rect(back(x,f,p),hy+p,p,7*p,hc);}
 if(u.hat==='wide'&&!sil){rect(x+f*3*p,hy-5*p,p,3*p,'#e8e2d4');rect(x+f*4*p,hy-6*p,p,2*p,'#c8c0b8');}
 CX.globalAlpha=ga;};
function back(x,f,p){return f>0?x-4*p:x+3*p;}

// creator: group the controls (body and face, then hair, then clothes)
const _pCreate3=pCreate;
pCreate=function(){const h=_pCreate3();const re=/<h3>([^<]*)<\/h3>/g,idx=[];let m;while((m=re.exec(h)))idx.push([m.index,m[1]]);
 const want=['Body','Skin','Hair style','Hair','Hat','Coat','Dress','Trim','Outfit','Coat length'];const segs={};let first=-1,last=-1;
 for(let i=0;i<idx.length;i++){const [at,n]=idx[i];if(!want.includes(n))continue;const end=i+1<idx.length?idx[i+1][0]:h.length;if(segs[n])continue;
  if(i+1<idx.length&&!want.includes(idx[i+1][1])&&idx[i+1][1]!=='Starting weapon')continue;segs[n]=h.slice(at,end);if(first<0)first=at;last=end;}
 if(first<0)return h;const mid=h.slice(first,last);if(want.some(n=>segs[n]&&!mid.includes(segs[n])))return h;
 const labels={'Hair':'Hair colour','Coat':'Coat colour','Dress':'Dress colour','Trim':'Trim colour'};
 const body=want.filter(n=>segs[n]).map(n=>segs[n].replace(`<h3>${n}</h3>`,`<h3>${labels[n]||n}</h3>`)).join('');
 return h.slice(0,first)+body+h.slice(last);};

// Jack of All Trades card icon
ICONS.cards=p=>({c:[Cp([6,5],[6,11],3,3,'#8a8494',{flat:1}),Cp([10,5],[10,11],3,3,'#f0ece0',{lit:.15})],dots:[[10,6,'#c03040'],[9,8,'#c03040'],[11,8,'#c03040'],[10,9,'#c03040'],[10,11,'#c03040']]});
UI_IC.cards=['cards',{}];
