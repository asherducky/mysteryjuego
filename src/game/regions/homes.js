// ======================= where creatures live: one area each where possible, never two in the same region =======================
// Runs after every pathway and region has added its own. Areas not listed here had no repeats.
{const HOME={tingen:{marsh:'bramble mosq larva singshroom blackfrog',river:'thug smuggler colorcarp',woods:'whitemane crownfalcon flyunicorn rainbird',library:'libshade evileye bookworm'},
 backlund:{east2:'acolyte acolyte shadowh rogue',sewer:'spiriteater burrowcrawler fearworm ratking',docks2:'rogue8 insect shadowfl cannibaldog',bridge:'raven hedgehog misfortcat bloodcat shapeshift'},
 sea:{sonia:'siren serpentb mutant swordflower springelf',waters:'pirate parrot warbird blackfish',reef:'squid murloc marlin nagapriest',stormreef:'elderlavos shark sixnaga rogue7',beluga:'dolphin abyssfish whalecalf',gargas:'icegull drowned silverserp'},
 bayam:{bayport:'pirate8 honeyg prowler',jungle:'panther salamander rooster bloodbeast harvestgiant werewolf vulture huntfox rogue7',oravi:'serpentb conch nagapriest youngunicorn',dilynius:'shark abyssfish mutant'},
 pritz:{pdocks:'pirate smuggler squid mazeparrot',pflats:'murloc conch blackfish greenturtle royaljelly colorcarp'},
 hornacis:{hfoot:'snowman owl blackbear bloodrhino goldgorilla',hpass:'rogue8 irontherian landrhino madgrass giantbear forestwanderer warbear',hruin:'tombshadow ruinwander ironbear grayape poplar lifewater riddlecat',
  hdeep:'nshadow deertherian graybird spiriteye skinscroll shadowworm bloodgoat weepinfant phantomcat crystalspirit flashsnake lakespirit redbat oaklife shadowserp rogue7',h6:'minddragon sphinx chimetree elderstree treantpriest pactbird fleshfungus corpseflower giantiger giantsage harvestscholar'},
 amantha:{apass:'deserter icewraith graywolf shadowlesswolf twotailsnake herdkeeper',aglacier:'gargoyle dreamcatcher siskun flowerbat starmonster fairyspark harpy stonegiant metalape stonespirit brassdragon elderbat harvestguard flametreant',aruins:'maddreams spiritnest depraved underwanderer thousandwraith rogue5 moonworship sonsorrow treeblessed grudgewraith'}};
 for(const [r,L] of Object.entries(HOME))for(const [id,s] of Object.entries(L)){const l=LOC(r,id);if(l)l.pool=s.split(' ').filter(m=>MOBS[m]);}
 const D=(r,id,d)=>{const l=LOC(r,id);if(l)l.d=d;};
 D('backlund','sewer','Worms fat on fear. Things that eat spirits.');D('backlund','docks2','Gang Beyonders, half-wild dogs and things that nest in the warehouses.');D('sea','reef','Squid grounds, with murlocs in the shallows.');D('pritz','pdocks','Pirates on shore leave, smugglers, and squid under the piers.');
 // cultists keep to Tingen now; in Backlund it is the acolytes who hide him
 QUESTS.vr3.need.mob='acolyte';QUESTS.vr3.d='Everyone who started a riot spoke to the same quiet young man first. Acolytes hide him. Thin them out.';
 for(const [k,d] of Object.entries({conch:'Man-Eating Conches, Pritz Tide Flats.',gemworm:'Gem-Devouring Worms, Raphael Cemetery.',darkbat:'Darkness Bats, Raphael Cemetery.',dolphin:'Raging White Dolphins, the Sea of Beluga Whales.',abyssblood:'Abyss Demonic Fish, the Sea of Beluga Whales.',prowlersac:'Dark Prowlers, Bayam Harbour.'}))if(MATS[k])MATS[k].d=d;}
