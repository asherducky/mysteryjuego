// ======================= the last six pathways: Moon, Mother, Chained, Abyss, White Tower, Wheel of Fortune (Seq 9-5, LotM wiki) =======================
Object.assign(PATHS,{
moon:{n:'Moon',alias:'Apothecary Pathway',eye:'#e8606c',seq:['Apothecary','Beast Tamer','Vampire','Potions Professor','Scarlet Scholar','Shaman King','High Summoner','Life-Giver','Beauty Goddess','Moon'],
 d:['Medicinal Concoction: herbs, dead things and arsenic, in the right order. Poisons barely trouble them.','Taming: animals fear their eyes, obey them, and in the end love them.','Vampire: wings of darkness, corrosive claws, wounds that close while you watch. Blood is a meal.',
  'Potions Professor: a potion for every purpose, some of them kind.','Scarlet Scholar: they hang a Full Moon where there wasn\'t one, and turn into its light.'],
 sk:[['mooncure','moontonic'],['tamebeast','beastgaze'],['bloodclaw','abyssshackle'],['profelixir','dragonbreath'],['fullmoon','moonflash']],caps:cpCaps('dark')},
mother:{n:'Mother',alias:'Planter Pathway',eye:'#a0c860',seq:['Planter','Doctor','Harvest Priest','Biologist','Druid','Classical Alchemist','Pallbearer','Desolate Matriarch','Naturewalker','Mother'],
 d:['Strong backs, good hands, and an eye for tomorrow\'s weather.','Doctor: healing and surgery. They see what is wrong with you before you do.','Harvest Priest: they wake the life asleep in a seed, all of it, at once.',
  'Biologist: cross-breeding. The results are useful, and some of them give milk.','Druid: swamps, stone, roots. The ground itself takes their side.'],
 sk:[['sickleswing','weathersign'],['treatment','surgeoncut'],['seedburst','harvestrite'],['crossbreed','toxinhair'],['swampcall','naturewrath']],caps:cpCaps('giant')},
chain:{n:'Chained',alias:'Prisoner Pathway',eye:'#b0a0c8',seq:['Prisoner','Lunatic','Werewolf','Zombie','Wraith','Puppet','Silent Disciple','Ancient Bane','Abomination','Chained'],
 d:['The mind is a prisoner of the body, and the body of the world. A calm face over something that is not.','Lunatic: reason is a chain, and they can take it off.','Werewolf: claws, speed, and flesh that knits. Every full moon has a price.',
  'Zombie: a body as hard as steel and as cold as the ground.','Wraith: spirit and flesh at once. They step through mirrors and into people.'],
 sk:[['makeshift','temperance'],['berserk','lunaticgrin'],['wolfform','darkhorror'],['zombieform','witherburst'],['wraithshriek','wraithpossess']],caps:cpCaps('tyrant')},
abyss:{n:'Abyss',alias:'Criminal Pathway',eye:'#f08030',seq:['Criminal','Unwinged Angel','Serial Killer','Devil','Desire Apostle','Demon','Blatherer','Bloody Archduke','Filthy Monarch','Abyss'],
 d:['No restraint, some conscience. A spoon is a weapon if you mean it.','Unwinged Angel: the conscience goes first. The Slowness feels like wings snapping.','Serial Killer: a pattern, a list, and something in the Abyss that enjoys reading it.',
  'Devil: sulfur, lava, and a language in which "die" is an instruction.','Desire Apostle: everyone wants something. They only have to find it, and pull.'],
 sk:[['lowblow','backalley'],['slowpress','poisonflame'],['serialkill','devilpact'],['sulfurball','worddie'],['desireseed','desireburst']],caps:cpCaps('red')},
tower:{n:'White Tower',alias:'Reader Pathway',eye:'#d8e4f0',seq:['Reader','Student of Ratiocination','Detective','Polymath','Mysticism Magister','Prophet','Cognizer','Wisdom Angel','Omniscient Eye','White Tower'],
 d:['They remember every page. They are always one book short.','Ratiocination: a boot, a cough, a train ticket, and they know the rest.','Detective: they put the scene back together. All of it. Including the violence.',
  'Polymath: Analysis first, then Imitation. Your own power, slightly better annotated.','Mysticism Magister: Mystic Arts of their own invention, no materials, no waiting.'],
 sk:[['quotepage','minorrite'],['ratiocinate','conclusion'],['reconstruct','caneform'],['analysis','imitation'],['freezeray','elemorder']],caps:cpCaps('hermit')},
wheel:{n:'Wheel of Fortune',alias:'Monster Pathway',eye:'#c8d0e8',seq:['Monster','Robot','Lucky One','Calamity Priest','Winner','Misfortune Mage','Chaoswalker','Soothsayer','Snake of Mercury','Wheel of Fortune'],
 d:['They mutter. They see things. They step off the pavement a second before the carriage.','Robot: perfect calculation, perfect motion. It looks nothing like luck.','Lucky One: coins on the pavement, bullets in the hat brim.',
  'Calamity Priest: disaster follows them around, and they always know when to step aside.','Winner: all that saved-up luck, spent at once.'],
 sk:[['danintuit','illomen'],['calcshot','robomotion'],['luckyday','luckystrike'],['calamitycall','psychestorm'],['misfortunecurse','winnerall']],caps:cpCaps('error')}});
const LAST6=['moon','mother','chain','abyss','tower','wheel'];
// their own lean
const LEAN6={moon:{spi:.98,end:1.12},mother:{end:.92,phy:.9,spi:1.3},chain:{phy:1.08,end:.96,mnd:1.1},abyss:{phy:1.06,mnd:1.08},tower:{mnd:1.1,spi:1.02},wheel:{spd:1.08,spi:1.05}};
for(const k of LAST6){const P=PATHS[k];P.caps.length=5;for(const c of P.caps)for(const s in LEAN6[k])c[s]=Math.round(c[s]*LEAN6[k][s]);PK.push(k);}
FUTURE.length=0;
// ---- statuses ----
Object.assign(STATUS,{
 beast:{g:'❖',c:'#d8a060',n:'Beast',d:'A creature fights beside you: it strikes a foe each round.',u:'rounds'},
 moonlit:{g:'☾',c:'#ff6070',n:'Full Moon',d:'Your moon is up: the party deals +20% Spirit and Mind damage, and you heal 5% HP each round.',u:'rounds'},
 bloom:{g:'❀',c:'#a0d870',n:'In Bloom',d:'Recovers 7% HP each round.',u:'rounds'},
 binds:{g:'⛓',c:'#b0a0c8',n:'Bound Desire',d:'Held back, for now, up to 5. Berserk lets it all out: +20% damage each.',u:'chains'},
 wolf:{g:'♆',c:'#c89060',n:'Werewolf',d:'+30% Physical damage. Heals 5% HP each round.',u:'rounds'},
 zombie:{g:'☗',c:'#90b0b8',n:'Zombie',d:'Takes 30% less damage. Whoever hits you is Weakened by the cold.',u:'rounds'},
 desire:{g:'♥',c:'#f04878',n:'Desire',d:'A want, growing, up to 5. Eruption of Desire spends it: +30% damage each.',u:'seeds'},
 luck:{g:'☘',c:'#d8e0a0',n:'Luck',d:'Each point, up to 5: +5% damage, and 4% chance that an attack simply misses you.',u:'points'},
 calamity:{g:'☄',c:'#ffa050',n:'Calamity',d:'Something is on its way. It lands on this one when the count runs out.',u:'rounds'},
 jinxed:{g:'⚁',c:'#a088b8',n:'Cursed Luck',d:'Each round, an accident happens to it.',u:'rounds'}});
// ---- skills ----
const SK6=(id,n,sp,tg,tag,d,o)=>SKILLS[id]={n,sp,tg,tag,d,vfx:id,...o},HT6=(el,base,o={})=>({hit:{el,base,acc:95,sc:el==='phys'?'phy':'spi',...o}});
SK6('mooncure','Medicinal Concoction',4,'party','Party Heal','Horribly bitter. Everyone gets a spoonful: party +7 HP',{heal:{hp:7}});
SK6('moontonic','Fortifying Draught',4,'ally','Rage · Evade','Strength, speed, and a heartbeat you can hear: ally gets Rage 2 and dodges the next attack',{st:{k:'rage',v:2},also:{k:'sense',v:1}});
SK6('tamebeast','Beast Taming',6,'self','Summon · 4 Rounds','Something with a great many teeth has decided it likes you. It fights beside you for 4 rounds',{custom:'l6'});
SK6('beastgaze','Tamer\'s Gaze',5,'foe','Daze · Certain on Animals','Beasts know what you are: an animal always loses its turn, anyone else 45%. Weakened 1',{custom:'l6'});
SK6('bloodclaw','Corrosive Claw',6,'foe','Heavy Physical · Drain','Nails that cut steel, and a taste of what comes out: heals you for half the damage, exposed 1',{...HT6('phys',15),st:{k:'exposed',v:1}});
SK6('abyssshackle','Abyss Shackles',6,'foe','Medium Spirit · Daze','The shadows nearby close around its wrists: 55% it loses its turn',{...HT6('spirit',10),st:{k:'panic',v:1,ch:.55,lab:'Shackled'}});
SK6('profelixir','Professor\'s Elixir',9,'party','Party Heal · Cleanse','Your own recipe, and it does everything: party +12 HP, +8 Mind, and one debuff lifts from each',{custom:'l6',heal:{hp:12,mind:8}});
SK6('dragonbreath','Dragon\'s Breath',8,'foes','Heavy Spirit · All · Burning','Drink it, don\'t swallow, breathe out: Burning 2',{...HT6('spirit',15),st:{k:'bleed',v:2,lab:'Burning'}});
SK6('fullmoon','Full Moon',9,'self','Field · 4 Rounds','A crimson moon, hung where you want it: party +20% Spirit and Mind damage, and you heal 5% each round',{custom:'l6'});
SK6('moonflash','Moonlight Transformation',10,'foe','Huge Spirit · Evade','Come apart into light, and come together behind it. +30% under your Full Moon. You dodge the next attack',{custom:'l6',...HT6('spirit',26,{acc:100})});
SK6('sickleswing','Reaping Sickle',3,'foe','Light Physical','The same swing you would use on barley',HT6('phys',10));
SK6('weathersign','Weather Sense',4,'party','Party Evade 50%','You smell it coming, whatever it is: each ally has a 50% chance to dodge the next attack',{st:{k:'sense',v:1,ch:.5}});
SK6('treatment','Treatment',5,'ally','Big Heal · Cleanse','Clean, stitch, close: ally +16 HP, and a debuff lifts',{custom:'l6',heal:{hp:16}});
SK6('surgeoncut','Surgical Precision',5,'foe','Medium Physical · Expose','You know where everything is kept: exposed 2',{...HT6('phys',12),st:{k:'exposed',v:2}});
SK6('seedburst','Seed Catalyzation',7,'foes','Medium Physical · All · Snare','A handful of seeds, a whole summer in one second: 25% each is held, and loses its turn',{...HT6('phys',11),st:{k:'panic',v:1,ch:.25,lab:'Entangled'}});
SK6('harvestrite','Harvest Rite',7,'party','Heal over Time · 3 Rounds','Wheat, knee high, on cobblestones: the party recovers 7% HP each round for 3 rounds',{st:{k:'bloom',v:3}});
SK6('crossbreed','Cross-breed',8,'self','Summon · 4 Rounds · Random','Mushroom, bull or toad, and usually all three. It fights for 4 rounds: one heals you, one hits harder, one is poisonous',{custom:'l6'});
SK6('toxinhair','Biological Toxin',7,'foe','Heavy Spirit · Plague','A strand of hair, thrown. It burns black: Plague 2, Weakened 2',{...HT6('spirit',16),st:{k:'plague',v:2},also:{k:'weak',v:2}});
SK6('swampcall','Swamp',8,'foes','Snare · Slow · Expose','The street was solid a moment ago: every foe Slowed and exposed 2, 30% lose their turn',{custom:'l6'});
SK6('naturewrath','Wrath of Nature',11,'foes','Huge Physical · All','You name them, and everything around them takes it personally. +35% to Slowed foes',HT6('phys',21));
SK6('makeshift','Makeshift Weapon',3,'foe','Light Physical','A spoon, a brick, a bootlace. You have had time to think about it',HT6('phys',11));
SK6('temperance','Temperance',2,'self','Guard · Bound Desire +2','Breathe. Count. Fold the hands: Guard, and two more links in the chain. Blows you take add one as well',{custom:'l6'});
SK6('berserk','Berserk',6,'foe','Light Physical ×3 · Spends Bound Desire','Take reason off like a coat: +20% damage for each Bound Desire',HT6('phys',6,{n:3}));
SK6('lunaticgrin','Lunatic\'s Grin',4,'foe','Medium Mind · Weaken','You let it see what is behind the door: Weakened 2',{...HT6('mind',10),st:{k:'weak',v:2}});
SK6('wolfform','Werewolf Transformation',7,'self','Transform · 4 Rounds','Fur, claws, and a very simple view of things: +30% Physical damage, heal 5% each round',{st:{k:'wolf',v:4}});
SK6('darkhorror','Dark Horror',7,'foe','Heavy Spirit · Weaken','The dark thickens, settles on it like frost, and goes in: Weakened 1, Bleeding 2',{...HT6('spirit',17),st:{k:'bleed',v:2},also:{k:'weak',v:1}});
SK6('zombieform','Zombie Transformation',8,'self','Transform · Taunt · 4 Rounds','Skin like iron, blood like meltwater: take 30% less damage and make every foe come at you for 2 rounds',{st:{k:'zombie',v:4},also:{k:'taunt',v:2}});
SK6('witherburst','Wither Explosion',9,'foes','Heavy Spirit · All · Weaken','The air bursts into black wisps, and what they touch ages: Weakened 2',{...HT6('spirit',17),st:{k:'weak',v:2}});
SK6('wraithshriek','Wraith Shriek',10,'foes','Huge Mind · All','A note with an edge on it: 20% each is stunned',{...HT6('mind',19,{acc:100}),st:{k:'panic',v:1,ch:.2,lab:'Stunned'}});
SK6('wraithpossess','Wraith Possession',10,'foe','Heavy Spirit · Turn 2 Rounds','In through the reflection in its eyes: 50% it fights its own side for 2 rounds',{...HT6('spirit',21,{acc:100}),st:{k:'frenzy',v:2,ch:.5,lab:'Possessed'}});
SK6('lowblow','Dirty Trick',3,'foe','Light Physical · Blind','Sand, then the knee: Blinded 1',{...HT6('phys',9),st:{k:'blind',v:1}});
SK6('backalley','Back-Alley Work',4,'foe','Medium Physical · +50% on the Afflicted','Never a fair fight, if you can help it. +50% if the foe already has a debuff',HT6('phys',10));
SK6('slowpress','Slowness',5,'foe','Slow · Expose','Raise both arms, press down. It sinks, as if its wings had been snapped: Slowed, exposed 2',{custom:'l6'});
SK6('poisonflame','Poisonous Flame',5,'foe','Medium Spirit · Plague','A green fire that is in no hurry: Plague 2',{...HT6('spirit',11),st:{k:'plague',v:2}});
SK6('serialkill','Next on the List',7,'foe','Heavy Physical · Spree','Everything arranged just so. If it dies, you get Rage 3 and 25% of your Spirit back',HT6('phys',18));
SK6('devilpact','Devil\'s Projection',7,'foe','Heavy Spirit · Desire +1','Something from the Abyss leans through to see how you are getting on. Desire +1',{...HT6('spirit',17)});
SK6('sulfurball','Sulfur Fireball',9,'foes','Heavy Spirit · All · Burning','Pale blue, and it stinks: Burning 2',{...HT6('spirit',17),st:{k:'bleed',v:2,lab:'Burning'}});
SK6('worddie','Language of Foulness: Die',10,'foe','Huge Mind · Execute','One word. A foe left below 20% HP does as it is told (not bosses)',{custom:'l6',...HT6('mind',24,{acc:100})});
SK6('desireseed','Seed of Depravity',8,'foe','Heavy Mind · Desire +3','You find the thing it wants most and water it: Desire +3, 25% it turns on its friends',{...HT6('mind',14,{acc:100}),st:{k:'frenzy',v:1,ch:.25,lab:'Degenerate'}});
SK6('desireburst','Eruption of Desire',11,'foe','Huge Spirit · Spends Desire','More want than a body can hold: +30% damage for each Desire on it',HT6('spirit',22,{acc:100}));
SK6('quotepage','Quote a Passage',3,'foe','Light Mind · Weak Point +1','Page 212, second paragraph. It concerns creatures exactly like this one',{...HT6('mind',8)});
SK6('minorrite','Ritualistic Magic',4,'foe','Medium Spirit','Candle, circle, name, request. You have it down to four seconds',HT6('spirit',12));
SK6('ratiocinate','Ratiocination',4,'foe','Reveal · Weak Point +2','Left-handed, recently at sea, bad knee: revealed 3, Weak Point +2',{custom:'l6'});
SK6('conclusion','The Only Conclusion',5,'foe','Medium Mind · +15% per Weak Point','You explain it to them. They sit down',HT6('mind',11));
SK6('reconstruct','Reconstruction',7,'foe','Repeats the Past','Play the scene again: it suffers 45% of the damage it has taken since the round before last',{custom:'l6'});
SK6('caneform','Detective\'s Cane',5,'foe','Light Physical ×2 · Weak Point +1','Wrist, then knee. You did mention the knee',HT6('phys',9,{n:2}));
SK6('analysis','Analysis',5,'foe','Weak Point +2 · Weaken','You know how that power works, and where it doesn\'t: Weak Point +2, Weakened 2',{custom:'l6'});
SK6('imitation','Imitation',9,'foe','Heavy · Its Own Power','Whatever it was about to do, you do first. The damage is of the same kind',{custom:'l6'});
SK6('freezeray','Evans Freezing Ray',10,'foe','Huge Spirit · Freeze','A thin, colourless, extremely precise ray: Slowed, 40% it is frozen for a turn',{...HT6('spirit',25,{acc:100}),st:{k:'panic',v:1,ch:.4,lab:'Frozen'}});
SK6('elemorder','Elemental Order',11,'foes','Light Spirit ×4 · All','Fire, frost, wind, lightning, arranged by weight',HT6('spirit',6,{n:4}));
SK6('danintuit','Danger Intuition',3,'self','Evade · Luck +1','You have already left the place it is about to hit: dodge the next attack, Luck +1',{custom:'l6'});
SK6('illomen','Ill Omen',4,'foe','Medium Mind · Unlucky','You tell it what you saw standing behind it: Unlucky 2',{...HT6('mind',10),st:{k:'unlucky',v:2}});
SK6('calcshot','Calculated Trajectory',5,'foe','Medium Physical · Never Misses','Wall, lamp post, forehead',HT6('phys',14,{acc:999}));
SK6('robomotion','Perfect Motion',5,'foe','Light Physical ×3','No wasted movement, no expression either',HT6('phys',6,{n:3}));
SK6('luckyday','Lucky Day',6,'party','Party Evade 40% · Luck +2','A coin on the pavement, heads up: Luck +2, and each ally has a 40% chance to dodge the next attack',{custom:'l6',st:{k:'sense',v:1,ch:.4}});
SK6('luckystrike','Lucky Strike',6,'foe','Physical · 60% to 220%','You trip. It works out. Anywhere from 60% to 220% damage; Luck tips the scale',HT6('phys',14));
SK6('calamitycall','Call Calamity',9,'foe','Delayed · Huge','It lands in 2 rounds, on that foe, and half of it on the others. You will be standing elsewhere',{custom:'l6'});
SK6('psychestorm','Psyche Storm',9,'foes','Heavy Mind · All · Unlucky','Spread your arms and let it out: Unlucky 1',{...HT6('mind',16,{acc:100}),st:{k:'unlucky',v:1}});
SK6('misfortunecurse','Curse of Misfortune',8,'foe','Accidents · 3 Rounds','For 3 rounds the world is out to get it: an accident every round, Unlucky 3',{custom:'l6'});
SK6('winnerall','Winner Takes All',11,'foe','Huge Physical · Spends Luck','Every coin you didn\'t pick up, every card you didn\'t play: +30% damage for each Luck',HT6('phys',22,{acc:100}));
// ---- ingredients and formulas (LotM wiki) ----
const R56={
 moon9:[{unihorn:['Horn of an Adult Flying Unicorn','bone','#f0e8ff','flyunicorn'],royalvenom:['A Royal Jellyfish\'s Venom Crystal','crystal','#c060d0','royaljelly']},['henbane','Rhizome of Black Henbane','plant','#4a4030',null]],
 moon8:[{elfmarrow:['Marrow Crystal of an Elf Spring','crystal','#80e0d0','springelf'],swordfruit:['Fruit of the King Sword Flower','plant','#d04050','swordflower']},['eggplant','Wild Eggplant Extract','vial','#6a3a8a',null]],
 moon7:[{bloodheart:['Heart of a Bloodthirsty Beast','organ','#b01828','bloodbeast'],redbathead:['Head of a Red-headed Bat','organ','#d03030','redbat']},['osmanthus','Osmanthus Flower Water','vial','#f0c060',null]],
 moon6:[{sagebrain:['Brain of a Giant Monster Sage','organ','#d0a0a8','giantsage'],batwings:['Wings of a Dark Bat','plant','#302838','greatbat']},['junesnow','June Snow Essential Oil','vial','#e8f0f0',null]],
 moon5:[{mooncrystal:['Blood Crystals of a Moon-worshipping Monster','crystal','#e02840','moonworship'],elderwings:['Wings of an Elderly Bat','plant','#7a7080','elderbat']},['crimsonode','Crimson Ode Pure Water','vial','#d03048',null]],
 mother9:[{gorillabrain:['Brain of a Golden Gorilla','organ','#e0b0a0','goldgorilla'],raineyes:['Eyeballs of a Rainbird','eye','#60a0d0','rainbird']},['ricehandful','Nine Grains of Rice','plant','#f0ead8',null]],
 mother8:[{poplarbark:['Green Bark of a Blessed Poplar','plant','#70a050','poplar'],lifecore:['Core of the Water of Life','orb','#60d0c0','lifewater']},['nineherbs','Nine Different Herbs','plant','#609040',null]],
 mother7:[{giantkidney:['Kidney of a Harvest Giant','organ','#b06040','harvestgiant'],oakcrystal:['Root Crystal of an Oak of Life','crystal','#80c040','oaklife']},['alingga','An Alingga Plant','plant','#4090a0',null]],
 mother6:[{scholarbrain:['Brain of a Harvest Giant Scholar','organ','#e0b0b0','harvestscholar'],batstomach:['Stomach of a Poison Bat','organ','#80a040','poisonbat']},['threetoxins','Three Biological Toxins','vial','#90c030',null]],
 mother5:[{guardianhead:['Head of a Harvest Giant Guardian','bone','#c0a070','harvestguard'],blessedspine:['Spine of a Tree\'s Blessed','bone','#80a060','treeblessed']},['oldoakleaf','A Leaf from a Hundred-Year-Old Oak','plant','#5a8030',null]],
 chain9:[{silentstone:['A Stone of Silence','crystal','#70707c','clothwrapped'],mimicblood:['Blood Source of a Mimic Human','vial','#a02838','mimic']},['cedaroil','Cedar Essential Oil','vial','#a07840',null]],
 chain8:[{shapebrain:['Brain of a Shapeshifter','organ','#c0a0b8','shapeshift'],cannibaltongue:['Tongue of a Cannibal Dog','organ','#c04050','cannibaldog']},['orangepeel','A Dried Whole Orange Peel','plant','#d08030',null]],
 chain7:[{werefang:['Werewolf Fangs','bone','#f0e8d8','werewolf']},['werehair','Werewolf Black Hair','plant','#282428','werewolf']],
 chain6:[{zombieheart:['Heart of a Zombie','organ','#607068','zombie6']},['moonflower','Three Moonflowers','plant','#d0d8ff',null]],
 chain5:[{wraithmind:['Consciousness Crystal of a Wraith','crystal','#b0c8e0','grudgewraith']},['wraithwater','Water Contaminated by a Wraith','vial','#6a8098','grudgewraith']],
 abyss9:[{savagehead:['Head of a Savage Dog','bone','#8a5a48','savagedog'],crowcrystal:['Crystal Feather of a Murderous Black Crow','plant','#404060','murdercrow']},['illgotten','An Ill-Gotten Trophy','crystal','#c0a040',null]],
 abyss8:[{ratking:['Remains of a Rat King','bone','#8a7a70','ratking'],bloodcatheart:['Heart of a Skinless Blood Cat','organ','#c02030','bloodcat']},['twinflower','Twin Flower Hydrolat','vial','#e0a0c0',null]],
 abyss7:[{vulturebeak:['Beak of a Man-Eating Vulture','bone','#c0a060','vulture'],serpfang:['Fangs of a Shadow Serpent','bone','#c8c0d8','shadowserp']},['vultureblood','Blood of a Man-Eating Vulture','vial','#801820','vulture']],
 abyss6:[{panthertongue:['Tongue of a Red-Eyed Evil Panther','organ','#b03040','evilpanther'],magmahorn:['Horn of a Demon of Magma','bone','#e06020','magmademon']},['blacklily','Black Lily Essence','vial','#382840',null]],
 abyss5:[{succubuskin:['Skin of a Succubus','organ','#e0b0b8','succubus'],sorroweyes:['Eyes of a Son of Sorrow','eye','#8098b0','sonsorrow']},['whitepoppy','Three Pure White Poppies','plant','#f8f4f0',null]],
 tower9:[{bookbite:['A Worm of Book Biting','organ','#d0b880','bookworm'],knowroot:['A Knowledge Addiction Root','plant','#a0b8e0','libshade']},['fullnotebook','A Notebook with No Room Left in It','plant','#c0b090',null]],
 tower8:[{nagabrain:['Brain of a Naga Priest','organ','#a0c0b0','nagapriest'],riddlespine:['Spine of an Evil Riddles-Cat','bone','#e0d8c8','riddlecat']},['datura','Black Datura Juice','vial','#403050',null]],
 tower7:[{nagaliver:['Liver of a Six-Armed Naga','organ','#904040','sixnaga'],foxears:['Ears of a Fox of Hunt','organ','#c07040','huntfox']},['tranquil','Tranquil Flower Incense','ash','#b0a0d0',null]],
 tower6:[{nagascalp:['Scalp of a Deep Sea Naga','organ','#406080','deepnaga'],foxpouch:['Gastric Pouch of a White-tailed Red Fox','organ','#c05838','redfox']},['readercert','A Certificate for a Thousand Books','plant','#f0e4c0',null]],
 tower5:[{brassfluid:['Brain Fluid of a Young Brass Dragon','vial','#d0a040','brassdragon'],nagagut:['Small Intestine of a Shadow Naga','organ','#584868','shadownaga']},['spellnotes','Somebody Else\'s Spell Notes','plant','#d8c8a0',null]],
 wheel9:[{carptail:['Tail of a Colorful Carp','plant','#f08050','colorcarp'],silverclover:['A Silver Four-leaf Clover','plant','#d0dce0','rainbird']},['luckycharm','A Lucky Charm','crystal','#80c080',null]],
 wheel8:[{glowstone:['An Orange-glow Stone','crystal','#ffa040','landrhino'],unicrystal:['Crystal of a Young Unicorn','crystal','#e0e8ff','youngunicorn']},['whitechestnut','White Chestnut Flower Oil','vial','#f0e8d0',null]],
 wheel7:[{fortuneflower:['A Flower of Good Fortune','plant','#f0d060','graybird'],silvereye:['Eyeball of a Silver-eyed Serpent','eye','#d0d8e0','silverserp']},['foundcoin','A Silver Coin Picked Up Within Three Days','crystal','#d8dce0',null]],
 wheel6:[{fireheart:['Heart of a Blue-spotted Firebird','organ','#4080e0','firebird'],bulltail:['Snake Tail of a One-eyed White Bull','plant','#e8e8e0','whitebull']},['gentian','Gentian Hydrosol','vial','#5060c0',null]],
 wheel5:[{blesscrystal:['A Divine-blessed Crystal','crystal','#ffe8a0','spiritnest'],flamewood:['Heartwood of a Red-flame Treant','plant','#d04828','flametreant']},['whitemustard','White Mustard Seeds','plant','#f0e0a0',null]]};
for(const [f,[mains,[xid,xn,xic,xcol]]] of Object.entries(R56)){const main={};for(const [id,[n,ic,col]] of Object.entries(mains)){MATS[id]=NM7(n,ic,col,'');main[id]=n;}MATS[xid]=NM7(xn,xic,xcol,'');RECIPE[f]={main,extra:xid};
 const p=f.replace(/\d/g,''),s=+f.slice(-1),P=PATHS[p];for(const id of [...Object.keys(mains),xid])MATSEQ[id]=s;MATS['c_'+f]={n:`${P.seq[seqIdx(s)]} Characteristic`,ic:['orb',P.eye],d:`Left behind by a Sequence ${s} ${P.n} Beyonder. Replaces the main ingredients of the ${P.seq[seqIdx(s)]} potion.`,char:1,sell:{9:60,8:160,7:420,6:1100,5:3200}[s]};}
// ---- acting ----
Object.assign(ACTS,{
 moon:[[AE('Dose people: use Medicinal Concoction 4 times','skill:mooncure',4),AE('Brew 3 Fortifying Draughts','skill:moontonic',3)],[AE('Tame 3 beasts','skill:tamebeast',3),AE('Stare down 4 foes','skill:beastgaze',4)],[AE('Drink: use Corrosive Claw 5 times','skill:bloodclaw',5),AE('Shackle 4 foes','skill:abyssshackle',4)],
  [AE('Lecture by example: 4 Professor\'s Elixirs','skill:profelixir',4),AE('Breathe fire 4 times','skill:dragonbreath',4)],[AE('Be sincere to the moon: raise a Full Moon 4 times','skill:fullmoon',4),AE('Become moonlight 4 times','skill:moonflash',4),AE('Win a boss fight','boss',1)]],
 mother:[[AE('Work the sickle 5 times','skill:sickleswing',5),AE('Read the weather 3 times','skill:weathersign',3)],[AE('Treat 4 patients','skill:treatment',4),AE('Operate 4 times','skill:surgeoncut',4)],[AE('Wake the seeds 4 times','skill:seedburst',4),AE('Bless 3 harvests','skill:harvestrite',3)],
  [AE('Create 4 new species','skill:crossbreed',4),AE('Test 4 toxins','skill:toxinhair',4)],[AE('Call the swamp 4 times','skill:swampcall',4),AE('Nature\'s Wrath 4 times','skill:naturewrath',4),AE('Win 3 fights in the wilds','wild',3)]],
 chain:[[AE('Hold it in: use Temperance 5 times','skill:temperance',5),AE('Improvise 4 weapons','skill:makeshift',4)],[AE('Let go: use Berserk 5 times','skill:berserk',5),AE('Grin at 3 foes','skill:lunaticgrin',3)],[AE('Change 3 times','skill:wolfform',3),AE('Dark Horror 4 times','skill:darkhorror',4)],
  [AE('Rise as a Zombie 3 times','skill:zombieform',3),AE('Wither the air 4 times','skill:witherburst',4)],[AE('Shriek 4 times','skill:wraithshriek',4),AE('Possess 4 foes','skill:wraithpossess',4),AE('Put 6 undead to rest','undead',6)]],
 abyss:[[AE('Fight dirty 4 times','skill:lowblow',4),AE('Do 4 jobs in back alleys','skill:backalley',4)],[AE('Snap the wings of 4 foes','skill:slowpress',4),AE('Poisonous Flame 4 times','skill:poisonflame',4)],[AE('Work through the list: 5 names','skill:serialkill',5),AE('Invite the Abyss 3 times','skill:devilpact',3)],
  [AE('Throw 4 Sulfur Fireballs','skill:sulfurball',4),AE('Say the word 4 times','skill:worddie',4)],[AE('Plant 4 Seeds of Depravity','skill:desireseed',4),AE('Harvest 4 Eruptions','skill:desireburst',4),AE('Win a boss fight','boss',1)]],
 tower:[[AE('Quote at people 5 times','skill:quotepage',5),AE('Perform 4 small rituals','skill:minorrite',4)],[AE('Deduce 4 times','skill:ratiocinate',4),AE('Announce 4 conclusions','skill:conclusion',4)],[AE('Reconstruct 4 scenes','skill:reconstruct',4),AE('Use the cane 4 times','skill:caneform',4)],
  [AE('Analyse 4 powers','skill:analysis',4),AE('Imitate 4 powers','skill:imitation',4)],[AE('Fire the Freezing Ray 4 times','skill:freezeray',4),AE('Put the elements in order 4 times','skill:elemorder',4),AE('Win 3 fights in Amantha','amantha',3)]],
 wheel:[[AE('Trust the feeling 4 times','skill:danintuit',4),AE('Tell 4 foes what you see','skill:illomen',4)],[AE('Calculate 4 shots','skill:calcshot',4),AE('Move perfectly 4 times','skill:robomotion',4)],[AE('Have 3 Lucky Days','skill:luckyday',3),AE('Strike it lucky 5 times','skill:luckystrike',5)],
  [AE('Call 4 calamities','skill:calamitycall',4),AE('Raise 4 Psyche Storms','skill:psychestorm',4)],[AE('Curse 4 foes with misfortune','skill:misfortunecurse',4),AE('Win it all 4 times','skill:winnerall',4),AE('Win 2 fights without losing any HP','clean',2)]]});
// ---- their creatures: [name, Seq, HP, Mind, atk, speed, moves, stand-in, colour, drops, more] ----
const D6=(...a)=>({drop:a.map(x=>Array.isArray(x)?x:[x,.5])}),G6={6:60,5:110};
const M6=(id,n,s,hp,mind,atk,spd,mv,base,col,o)=>MOBS[id]=MB(n,s,hp,mind,atk,spd,mv.split(' ').filter(x=>MOVES[x]),LK(base,{col,eyec:'#ffffff'}),{...(G6[s]?{gold:G6[s]}:{}),...o});
M6('flyunicorn','Flying Unicorn',9,40,34,8,16,'pounce dive strike','panther','#e8e4f0',{...D6('unihorn'),dodge:15});
M6('royaljelly','Royal Jellyfish',9,34,30,7,7,'sting lash wave','wraith','#c070d8',D6('royalvenom'));
M6('springelf','Elf of the Spring',8,60,62,9,13,'wave curse ward','wraith','#80e0d0',{...D6('elfmarrow'),dodge:10});
M6('swordflower','King Sword Flower',8,68,40,11,8,'lash claw spore','bramble','#d04050',D6('swordfruit'));
M6('bloodbeast','Bloodthirsty Beast',7,150,80,16,15,'bite pounce rend','panther','#801820',D6('bloodheart'));
M6('redbat','Red-headed Bat',7,105,110,14,19,'bite shriek drain','parrot','#c03030',{...D6('redbathead'),dodge:20});
M6('giantsage','Giant Monster Sage',6,270,300,22,9,'curse smash wave','lostb','#7a6a90',D6('sagebrain'));
M6('greatbat','Great Dark Bat',6,190,190,22,21,'dive shriek drain','parrot','#282030',{...D6('batwings'),dodge:20});
M6('moonworship','Moon-worshipping Monster',5,440,400,26,14,'claw drain curse','lostb','#a02838',{...D6('mooncrystal')});
M6('elderbat','Elderly Bat',5,340,420,25,18,'shriek drain dive','parrot','#7a7080',{...D6('elderwings'),dodge:15});
M6('goldgorilla','Golden Gorilla',9,56,20,8,8,'strike smash roar','lostb','#d0a030',D6('gorillabrain'));
M6('rainbird','Rainbird',9,28,30,7,17,'peck wave dive','parrot','#5090c8',{...D6('raineyes',['silverclover',.4]),dodge:20});
M6('poplar','Blessed Poplar',8,86,40,10,5,'lash slam ward','bramble','#80b060',D6('poplarbark'));
M6('lifewater','Water of Life',8,58,66,9,11,'wave drag ward','wraith','#60d0c0',{...D6('lifecore'),dodge:10});
M6('harvestgiant','Harvest Giant',7,180,70,16,7,'smash strike slam','lostb','#b08050',D6('giantkidney'));
M6('oaklife','Oak of Life',7,190,90,14,4,'lash slam spore','bramble','#6a8040',D6('oakcrystal'));
M6('harvestscholar','Harvest Giant Scholar',6,290,260,22,10,'smash curse spore','lostb','#a88858',D6('scholarbrain'));
M6('poisonbat','Poison Bat',6,190,180,21,20,'bite spit shriek','parrot','#80a040',{...D6('batstomach'),dodge:20});
M6('harvestguard','Harvest Giant Guardian',5,580,240,27,7,'smash slam ward','lostb','#c0a060',D6('guardianhead'));
M6('treeblessed','Tree\'s Blessed',5,430,300,25,12,'lash claw spore','bramble','#80a060',D6('blessedspine'));
M6('mimic','Mimic Human',9,38,34,7,11,'strike claw kindword','wraith','#c0a090',{...D6('mimicblood',['silentstone',.3]),dodge:10});
M6('shapeshift','Shapeshifter',8,60,58,10,14,'strike claw curse','wraith','#b8a0b8',{...D6('shapebrain'),dodge:15});
M6('cannibaldog','Cannibal Dog',8,68,30,11,15,'bite pounce bite','hound','#804840',D6('cannibaltongue'));
M6('werewolf','Werewolf',7,165,100,17,18,'claw pounce rend','hound','#302c34',{...D6('werefang',['werehair',.6]),dodge:10});
M6('zombie6','Zombie',6,320,140,23,7,'strike smash drag','corpse','#6a8078',{...D6('zombieheart'),undead:1});
M6('grudgewraith','Vengeful Wraith',5,360,440,26,18,'shriek drain drag','wraith','#90a8c0',{...D6('wraithmind',['wraithwater',.6]),undead:1,dodge:20});
M6('savagedog','Savage Dog',9,42,16,8,13,'bite pounce bite','hound','#8a5a40',D6('savagehead'));
M6('murdercrow','Murderous Black Crow',9,28,26,8,18,'peck dive bite','parrot','#181820',{...D6('crowcrystal'),dodge:20});
M6('ratking','Rat King',8,78,44,10,10,'bite bite wail','rabbit','#7a6a60',D6('ratking'));
M6('bloodcat','Skinless Blood Cat',8,54,40,11,17,'claw bite pounce','panther','#c02030',{...D6('bloodcatheart'),dodge:15});
M6('vulture','Man-Eating Vulture',7,130,80,16,17,'dive peck rend','parrot','#5a4030',{...D6('vulturebeak',['vultureblood',.6]),dodge:15});
M6('shadowserp','Shadow Serpent',7,125,120,15,16,'bite latch curse','gemworm','#201828',{...D6('serpfang'),dodge:20});
M6('evilpanther','Red-Eyed Evil Panther',6,240,190,24,20,'pounce rend bite','panther','#181018',{...D6('panthertongue'),dodge:15});
M6('magmademon','Demon of Magma',6,310,220,24,9,'flamespit smash slam','lostb','#c04018',D6('magmahorn'));
M6('sonsorrow','Son of Sorrow',5,350,460,25,13,'wail curse drain','wraith','#5a7090',{...D6('sorroweyes'),dodge:10});
M6('bookworm','Worm of Book Biting',9,26,28,6,8,'bite papercut bite','gemworm','#d0b880',D6('bookbite',['knowroot',.35]));
M6('nagapriest','Naga Priest',8,66,68,9,11,'curse wave ward','siren','#50a080',D6('nagabrain'));
M6('riddlecat','Evil Riddles-Cat',8,50,64,9,16,'riddle claw curse','panther','#806090',{...D6('riddlespine'),dodge:15});
M6('sixnaga','Six-Armed Naga',7,150,120,17,13,'claw strike latch','siren','#a05050',D6('nagaliver'));
M6('huntfox','Fox of Hunt',7,120,110,15,20,'pounce bite conceal','hound','#c07038',{...D6('foxears'),dodge:20});
M6('deepnaga','Deep Sea Naga',6,250,260,22,14,'wave tide latch','siren','#305880',D6('nagascalp'));
M6('redfox','White-tailed Red Fox',6,200,240,22,21,'charm bite pounce','hound','#c04828',{...D6('foxpouch'),dodge:20});
M6('brassdragon','Young Brass Dragon',5,500,340,27,12,'flamespit claw roar','lostb','#c89038',D6('brassfluid'));
M6('shadownaga','Shadow Naga',5,390,400,26,17,'curse latch drain','siren','#383048',{...D6('nagagut'),dodge:15});
M6('colorcarp','Colorful Carp',9,30,26,6,12,'wave pounce wave','blackfish','#f08050',{...D6('carptail',['silverclover',.4]),dodge:15});
M6('youngunicorn','Young Unicorn',8,64,50,10,17,'pounce charge ward','panther','#f0f0ff',{...D6('unicrystal'),dodge:15});
M6('silverserp','Silver-eyed Serpent',7,130,130,15,15,'bite gaze latch','gemworm','#c0c8d0',{...D6('silvereye'),dodge:15});
M6('firebird','Blue-spotted Firebird',6,200,220,23,20,'flamespit dive shriek','parrot','#e06028',{...D6('fireheart'),dodge:15});
M6('whitebull','One-eyed White Bull',6,330,170,24,10,'charge smash spit','lostb','#f0f0e8',D6('bulltail'));
M6('flametreant','Red-flame Treant',5,520,280,26,6,'flamespit slam lash','bramble','#d04828',D6('flamewood'));
// some ingredients come from creatures that were already here
for(const [id,k,c] of [['clothwrapped','silentstone',.35],['gemworm','silentstone',.3],['libshade','knowroot',.45],['owl','silverclover',.35],['landrhino','glowstone',.45],['burrowcrawler','glowstone',.35],['graybird','fortuneflower',.45],['rooster','fortuneflower',.4],['spiritnest','blesscrystal',.45],['gargoyle','blesscrystal',.4],['succubus','succubuskin',.4]])if(MOBS[id])MOBS[id].drop.push([k,c]);
for(const [f,[mains,x]] of Object.entries(R56))for(const k of [...Object.keys(mains),x[0]]){const w=Object.entries(MOBS).filter(([,M])=>(M.drop||[]).some(d=>d[0]===k)).map(([,M])=>M.n+'s');MATS[k].d=w.length?w.slice(0,3).join(', ')+'.':'';}
// ---- where they live ----
for(const [r,o] of Object.entries({
 tingen:{woods:'flyunicorn rainbird',river:'colorcarp',east:'savagedog',cemetery:'murdercrow mimic',library:'bookworm',t6:'zombie6 magmademon'},
 backlund:{east2:'mimic savagedog',sewer:'ratking',bridge:'bloodcat shapeshift cannibaldog',docks2:'cannibaldog',b6:'greatbat poisonbat evilpanther'},
 sea:{reef:'nagapriest',sonia:'swordflower springelf',stormreef:'sixnaga',gargas:'silverserp',sea5:'shadownaga'},
 bayam:{jungle:'bloodbeast harvestgiant werewolf vulture huntfox',oravi:'nagapriest youngunicorn',dilynius:'sixnaga silverserp'},
 pritz:{pflats:'royaljelly colorcarp',p6:'deepnaga'},
 hornacis:{hfoot:'goldgorilla rainbird flyunicorn',hpass:'youngunicorn swordflower poplar',hruin:'poplar lifewater riddlecat springelf',hdeep:'redbat oaklife shadowserp werewolf',h6:'giantsage harvestscholar redfox'},
 amantha:{afoot:'firebird whitebull redfox',aglacier:'brassdragon elderbat harvestguard flametreant',aruins:'moonworship sonsorrow treeblessed grudgewraith flametreant'}}))for(const id in o)AddPool(r,id,...o[id].split(' '));
// ---- shops for the extra ingredients, gatherings for the formulas ----
VP('market_tingen',{henbane:10,ricehandful:3,cedaroil:12,luckycharm:15,fullnotebook:12,eggplant:28,nineherbs:25});VP('market_backlund',{illgotten:18,orangepeel:6,twinflower:32,datura:35,whitechestnut:30,junesnow:170,threetoxins:180,blacklily:190,readercert:160,gentian:165});
VP('market_sea',{osmanthus:70,alingga:65,foundcoin:60,tranquil:75});VP('market_bayam',{osmanthus:65,tranquil:70,moonflower:170});VP('hermit_amantha',{crimsonode:260,oldoakleaf:210,whitepoppy:240,spellnotes:280,whitemustard:200,moonflower:180,gentian:180});
{const T=VENUES.gather_tingen,B_=VENUES.gather_backlund,C_=VENUES.market_bayam;Object.assign(T.formulas,{moon9:65,mother9:65,tower9:65});Object.assign(B_.formulas,{chain9:75,abyss9:75,wheel9:70});for(const p of LAST6){B_.formulas[p+8]=70;B_.rare[p+7]=180;B_.rare[p+6]=480;B_.rare[p+5]=5750;if(C_.formulas)C_.formulas[p+7]=200;if(!B_.allies.includes(p))B_.allies.push(p);}}
// ---- people who teach them ----
CONTACTS.utravsky={n:'Father Utravsky',role:'Harvest Church, Backlund',meet:'Two and a quarter metres of priest, kneeling, and still taller than you. He offers you bread.',req:()=>(G.wr.backlund||0)>=2,hint:'There is a small Harvest Church south of the Bridge. (Win 2 fights in Backlund.)'};
PEOPLE.utravsky={at:'bar',look:{coat:'#6a5030',trim:'#d8c070',hat:'none',hair:'#b0a898',skin:'#d8b898',long:1},likes:['ricehandful','nineherbs','goldsunflower'],
 bio:['A half-giant, and the only priest in the only Harvest Church in Backlund. The congregation varies.','He was a pirate once. He doesn\'t hide it. He says the Earth took him back anyway, which is what earth does.','He has read more medicine than most hospitals, and he would be glad of a student.'],
 svc:[{t:1,kind:'formula',f:'mother9',price:28},{t:2,kind:'formula',f:'mother8',price:75},{t:3,kind:'formula',f:'mother7',price:180},{t:4,kind:'formula',f:'mother6',price:470},{t:5,kind:'formula',f:'mother5',price:1400}]};
CONTACTS.emlyn={n:'Emlyn White',role:'Sanguine, Backlund',meet:'Red eyes, very good collar. He is a volunteer at the church, he says. He says "volunteer" the way others say "hostage".',req:()=>!!G.met.utravsky&&(G.wr.backlund||0)>=4,hint:'Someone pale has been mopping the Harvest Church floor. (Meet Father Utravsky, then win 4 fights in Backlund.)'};
PEOPLE.emlyn={at:'bar',look:{coat:'#2a1c28',trim:'#c83848',hat:'top',hair:'#1a1418',skin:'#ece0dc',long:1,eye:'#ff3040'},likes:['bloodheart','puppet','osmanthus'],
 bio:['A Sanguine of good family, a gifted apothecary, and at present a church volunteer.','He owns a great many dolls. He will tell you they are figurines. He will tell you what they cost.','He will teach a human, provided it is understood that he is doing it out of boredom.'],
 svc:[{t:1,kind:'formula',f:'moon9',price:30},{t:2,kind:'formula',f:'moon8',price:80},{t:3,kind:'formula',f:'moon7',price:190},{t:4,kind:'formula',f:'moon6',price:480},{t:5,kind:'formula',f:'moon5',price:1400}]};
CONTACTS.wendeth={n:'Old Wendeth',role:'Life School of Thought, Pritz Harbor',meet:'He says your name before you do, then apologises, because he has said it to six other people this morning.',req:()=>(G.wr.pritz||0)>=2,hint:'An old man at Pritz never loses at dice, and never plays. (Win 2 fights around Pritz Harbor.)'};
PEOPLE.wendeth={at:'bar',look:{coat:'#3a4058',trim:'#c8d0e8',hat:'cap',hair:'#e0e0e8',skin:'#d8c0a8',long:1},likes:['luckycharm','foundcoin','silverclover'],
 bio:['He mutters at the tide, and the tide appears to answer.','The Life School of Thought taught him to listen to fate. He would like it to talk about something else.','He moves his chair a foot to the left. A minute later a roof tile lands where it was. He goes on with his story.'],
 svc:[{t:1,kind:'formula',f:'wheel9',price:28},{t:2,kind:'formula',f:'wheel8',price:75},{t:3,kind:'formula',f:'wheel7',price:180},{t:4,kind:'formula',f:'wheel6',price:470},{t:5,kind:'formula',f:'wheel5',price:1400}]};
REGIONS.backlund.contacts.push('utravsky','emlyn');REGIONS.pritz.contacts.push('wendeth');
const addSvc=(who,...L)=>{const P=PEOPLE[who];if(P)(P.svc=P.svc||[]).push(...L.map(([t,f,price])=>({t,kind:'formula',f,price})));};
addSvc('aldous',[2,'tower9',28],[3,'tower8',75],[4,'tower7',180],[5,'tower6',470]);addSvc('ingrid',[5,'tower5',1400],[5,'chain5',1400]);
addSvc('kettle',[2,'chain9',30],[3,'chain8',80],[4,'chain7',190],[5,'chain6',480]);addSvc('glass',[2,'abyss9',30],[3,'abyss8',80],[4,'abyss7',190],[5,'abyss6',480]);addSvc('crane',[4,'abyss5',1500]);
// ---- advancement rituals for Sequence 5 ----
Object.assign(RIT,{
 moon:[['Under a Crimson Moon, in a fight',c=>c.b&&weather==='crimson'],['Carry an Onyx, an Opal and an Amethyst, one for each phase',c=>['onyx','opal','amethyst'].every(k=>hasMat(k))]],
 mother:[['Know your creatures: you have beaten 30 different kinds',c=>Object.keys(G.kills||{}).filter(k=>MOBS[k]&&G.kills[k]>0).length>=30]],
 chain:[['Carry a Spirit World Crystal: the piece of the Spirit World that is yours',c=>hasMat('swcrystal')],['Hold the seal: round 3 or later of a fight against a spirit',c=>c.b&&B.round>=3&&c.foes.some(e=>SPIRITY(e.id))]],
 abyss:[['Thirteen of the fallen: beat 13 rogue Beyonders',c=>Object.keys(G.kills||{}).filter(k=>MOBS[k]&&MOBS[k].rogue).reduce((a,k)=>a+G.kills[k],0)>=13],['Drink it in a fight, with a foe Bleeding',c=>c.b&&c.foes.some(e=>e.fx.bleed)]],
 tower:[['Teach others: two allies in your party at Sequence 7 or better',c=>G.party.filter(x=>x.id!==c.m.id&&x.path&&x.seq<=7).length>=2]],
 wheel:[['Out of luck: two or more debuffs on you, in a fight',c=>c.b&&c.P&&DEBUFFS.concat('unlucky','slowed').filter(s=>c.P.fx[s]).length>=2],['And no good fortune: below half HP',c=>c.b&&c.P&&c.P.hp<c.P.max*.5]]});
