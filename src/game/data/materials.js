// ---- materials: ic = [shape, colour] ----
const MATS={
 water:{n:'Purified Water',ic:['vial','#6ab0e0'],d:'The base of every potion. Apothecary.',price:.5},
 ash:{n:'Ritual Ash',ic:['ash','#6a6470'],d:'Cultists.'},fang:{n:'Hound Fang',ic:['bone','#d8d0b8'],d:'Wild and Shadow Hounds.'},ink:{n:'Lavos Ink Sac',ic:['organ','#2a2a3a'],d:'Lavos Squids.'},
 scale:{n:'Murloc Scale',ic:['crystal','#4a9a7a'],d:'Murlocs in the Lavos Reef.'},soil:{n:'Spirit World-Contaminated Soil',ic:['ash','#5a3a7a'],d:'Mist Wraiths and Spirit Eaters.'},sapphire:{n:'Sapphire',ic:['crystal','#3a5ad8'],d:'Pirates carry them.'},
 lavos:{n:'Lavos Squid\'s Blood',ic:['vial','#a02a3a'],d:'Lavos Squids, Berserk Sea.'},star:{n:'Star Crystal',ic:['crystal','#c8d0ff'],d:'Mist Wraiths in Backlund fog. Gatherings.'},
 chestnut:{n:'Blood Red Chestnut',ic:['organ','#a02020'],d:'Bramble Beasts, Tingen Outskirts.'},marsh:{n:'Crystal of an Activated Marsh',ic:['crystal','#6a9a3a'],d:'Activated Marsh, only in rain.'},
 manhal:{n:'Matured Manhal Fish\'s Eyeball',ic:['eye','#40c0b0'],d:'Manhal Fish, sea rain and storms.'},blackfish:{n:'Goat-Horned Blackfish Blood',ic:['vial','#2a2a5a'],d:'Goat-Horned Blackfish, Berserk Sea.'},
 bladder:{n:'Murloc\'s Bladder',ic:['organ','#4a8a6a'],d:'Murlocs, Lavos Reef.'},conch:{n:'Man-Eating Conch',ic:['organ','#c89a7a'],d:'Man-Eating Conches, Lavos Reef.'},
 mbflower:{n:'Midnight Beauty Flower',ic:['plant','#4a3a8a'],d:'Gatherings and black markets.'},owleye:{n:'Six-Legged Owl Eyes',ic:['eye','#d0a020'],d:'Six-Legged Owls, Tingen Outskirts in fog.'},
 gemworm:{n:'Gem-Devouring Worm',ic:['insect','#6a5a4a'],d:'Backlund Sewers.'},illusion:{n:'Illusion Crystal',ic:['crystal','#e0a0ff'],d:'Gatherings.'},
 mosquito:{n:'Blood-Speckled Black Mosquito',ic:['insect','#3a1018'],d:'Mosquito swarms, Tingen Outskirts.'},candlecore:{n:'Core of a Candle Devourer',ic:['orb','#ff9040'],d:'Candle Devourer, the Old Chapel.'},
 goathorn:{n:'Hornacis Gray Mountain Goat Horn Crystal',ic:['bone','#a0a0a8'],d:'Gatherings.'},rose:{n:'Human-Faced Rose Stalk',ic:['plant','#c03050'],d:'Black markets.'},
 lily:{n:'Evil Corpse Lily Rootstock',ic:['plant','#6a6a4a'],d:'Backlund Black Market.'},parrot:{n:'Cuspids Parrot Tongue',ic:['organ','#d06070'],d:'Cuspids Parrots, Pirate Waters.'},
 salamander:{n:'Rainbow Salamander Pituitary',ic:['organ','#e080e0'],d:'Backlund Gathering.'},rabbit:{n:'Farsman Rabbit Spinal Fluid',ic:['vial','#d0d8e8'],d:'Farsman Rabbits, Misty Woods in fog.'},
 alveoli:{n:'Deep-Diver\'s Alveoli',ic:['organ','#3a6a8a'],d:'Deep-Divers, Lavos Reef in storms.'},warbird:{n:'War-Cry Bird Breastbone',ic:['bone','#e0c0a0'],d:'War-Cry Birds, Pirate Waters.'},
 vocal:{n:'Crimson Moon Howler\'s Vocal Cords',ic:['organ','#a01828'],d:'Crimson Moon Howlers, Backlund under a crimson moon.'},bell:{n:'Soul-Snaring Bell Flower',ic:['plant','#8ab0e0'],d:'Black markets.'},
 spiriteater:{n:'Spirit Eater Stomach Pouch',ic:['organ','#6a4a8a'],d:'Spirit Eaters, Backlund Sewers.'},marlin:{n:'Deep Sea Marlin Blood',ic:['vial','#2a4a9a'],d:'Deep Sea Marlins, Lavos Reef.'},
 pitcher:{n:'Human-Faced Pitcher Plant',ic:['plant','#7a9a3a'],d:'Vane\'s Hold.'},larvae:{n:'Soul-Bewitching Insect Larvae',ic:['insect','#c8b8e0'],d:'Larvae swarms, Tingen Outskirts.'}
};
for(const p of PK)for(const s of [9,8])MATS['c_'+p+s]={n:`${PATHS[p].seq[seqIdx(s)]} Characteristic`,ic:['orb',PATHS[p].eye],d:`Left behind by a Sequence ${s} ${PATHS[p].n} Beyonder. Replaces the main ingredients of the ${PATHS[p].seq[seqIdx(s)]} potion. Sells only at Beyonder gatherings.`,char:1,sell:s===9?60:160};
const matIcon=(k,sz=36)=>{const m=MATS[k];return IMG(m.ic[0],typeof m.ic[1]==='object'?m.ic[1]:palOf(m.ic[1]),sz);};
const RECIPE={
 fool9:{main:{lavos:'10 ml Lavos Squid\'s Blood',star:'50 g Star Crystal'},extra:'ash'},
 fool8:{main:{goathorn:'Crystal of a Hornacis Gray Mountain Goat Horn',rose:'Stalk of a Human-Faced Rose'},extra:'ink'},
 red9:{main:{chestnut:'1 Blood Red Chestnut',marsh:'The Crystal of an Activated Marsh'},extra:'fang'},
 red8:{main:{lily:'Rootstock of an Evil Corpse Lily Cluster',parrot:'Tongue of a Cuspids Parrot'},extra:'fang'},
 vis9:{main:{manhal:'A Matured Manhal Fish\'s Eyeball',blackfish:'35 ml Goat-Horned Blackfish Blood'},extra:'ink'},
 vis8:{main:{salamander:'A Rainbow Salamander\'s pituitary gland',rabbit:'10 ml Farsman Rabbit spinal fluid'},extra:'soil'},
 tyrant9:{main:{bladder:'Murloc\'s Bladder',conch:'One Man-Eating Conch'},extra:'scale'},
 tyrant8:{main:{alveoli:'Deep-Diver\'s Alveoli',warbird:'War-Cry Bird\'s Breastbone'},extra:'scale'},
 dark9:{main:{mbflower:'1 Midnight Beauty Flower',owleye:'1 pair of Six-Legged Owl Eyes'},extra:'ash'},
 dark8:{main:{vocal:'Crimson Moon Howler\'s Vocal Cords',bell:'Soul-Snaring Bell Flower'},extra:'ash'},
 door9:{main:{gemworm:'1 Gem-Devouring Worm',illusion:'1 Illusion Crystal'},extra:'soil'},
 door8:{main:{spiriteater:'Stomach pouch of a Spirit Eater',marlin:'20 ml Deep Sea Marlin\'s Blood'},extra:'soil'},
 error9:{main:{mosquito:'1 Blood-Speckled Black Mosquito',candlecore:'Core of a Candle Devourer'},extra:'sapphire'},
 error8:{main:{pitcher:'1 Human-Faced Pitcher Plant',larvae:'Larvae of a Soul-Bewitching Insect Colony'},extra:'sapphire'}
};
