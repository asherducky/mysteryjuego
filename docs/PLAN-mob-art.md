# Mob redraw plan

Decided Dec 21, 2026:
- Every mob is redrawn. Recolours are fine when the animals really are the same (wolves and dogs).
- Sizes are realistic, but three must fit in the real enemy slots (130px apart).
- Attack poses: bosses and Seq 6 to 4 only. VFX carry the low tiers. No idle animation.
- Since batch 2, batches go straight into the game (user's choice). Keep testing light: one build, one look.
- Keep silhouettes different, above all for spirits: batch 5 gave all 20 their own drawing.
- Check each creature on the wiki (in-app browser) before drawing it.

`|` separates the different bodies in a batch.

## Batch 1: Wolves, hounds, bears (11 mobs, 2 bodies)
**Done, in the game**
Wild Hound, Shadow Hound, Crimson Moon Howler, Snow Wolf, Gray Demonic Wolf, Shadowless Demonic Wolf | Mutant Black Bear, Giant Black Bear, Silver War Bear, Iron Bear, Silver Bear

## Batch 2: Cats, goat and other beasts (17 mobs, 6 bodies)
**Done, in the game**
Black Panther, Dark Prowler, Black Cat of Misfortune, Phantom Cat, White-Maned Hunter, Strange-Patterned Giant Tiger, Thousand-Faced Hunter, Forest Hunter | Blood-Eyed Black Goat | Bloodthirsty Rhinoceros, Land Rhinoceros | Bramble Beast | Sphinx, The Devil Dog | Farsman Rabbit, Mirror Hedgehog, Dream-Eating Rat

## Batch 3: Birds (18 mobs, 6 bodies)
**Done, in the game**
Six-Legged Owl | Cuspids Parrot, Maze Parrot | War-Cry Bird, Serpent-Bodied Bird, Grandmother Gray Bird, Spirit Pact Bird, Demon Throat Honeyguide | Dream-Eating Raven, Death-Calling Crow | Dawn Rooster, King of Dawn Roosters, Dawn Bird | Blue Shadow Falcon, Imperial Crown Falcon, Dragon-Eyed Sea Condor, Frost Petrel

## Batch 4: Not birds at all (currently drawn as birds) (6 mobs, 3 bodies)
**Done, in the game**
Siren, Siren Matriarch, Harpy | Darkness Bat, Flower-Faced Bat | Six-Winged Gargoyle

## Batch 5: Ghosts and spirits (20 mobs, 6 bodies)
**Done, in the game**
Mist Wraith, Restless Spirit, Ancient Wraith, Vengeful Specter, Cloaked Specter, Ice-Crusted Wraith, Blizzard Wraith, Thousand-Armed Wraith | Spirit Eater | Nightmare Shadow, Library Shadow Spirit, Ancient Tomb Shadow, Shadow of Death | Human-Skinned Shadow, Human-Skin Scroll, Paper Demon | Pale Lich, Underworld Wanderer | Lake Spirit, Drowned Sailor

## Batch 6: Odd spirits (currently drawn as ghosts) (12 mobs, 8 bodies)
**Done, in the game**
Crystal Jellyfish | Cloth-Wrapped Person | Spirit World Crystal Wisp, Fairy Spark | Vengeful Stone Spirit | Dream Catcher, Source of Mad Dreams, Spirit of Depraved Breath | Spirit Nest | Nightmare Evil Eye, Spirit World Evil Eye | Exotic Deep-Sleeper

## Batch 7: Giants, apes, beast-men (17 mobs, 9 bodies)
**Done, in the game**
Lost Folk of Rage | Forest Wanderer, Child of the Forest | Six-Armed Gray Ape, Metal Giant Ape, Four-Armed Madman, Human-Faced Baboon | Stone Giant, Star Patterned Monster | Herd Keeper, Rotten Shepherd | Star-Marked Elephant Man | High Mountain Snowman | Iron-Armed Therianthrope, Deer-Headed Therianthrope, Ruin Wanderer | Asmann

## Batch 8: Sea creatures (17 mobs, 9 bodies)
**Done, in the game**
Lavos Squid, Elder Lavos Squid | Goat-Horned Blackfish, Matured Manhal Fish, Deep-Diver, Deep Sea Marlin, Abyss Demonic Fish | Black-Scaled Shark | Raging White Dolphin, Singing Beluga | Obninsk | Murloc, Sea Mutant | Man-Eating Conch | Four-Eyed Green Turtle, Enchanted Dancing Giant Turtle | Black-Spotted Frog

## Batch 9: Plants, insects, snakes, dragons (32 mobs, 11 bodies)
**Done, in the game**
Shadow Poison Flower, Grass of Madness, Weeping Infant Flower, Rotting Corpse Flower, Cemetery Blood Rose | Mist Treant, Illusory Chime Tree, Tree of Elders Sapling, Treant Priest, Forest Guardian | Bloody Scarecrow | Singing Black Mushroom, Immortal Flesh Fungus, Activated Marsh | Candle Devourer | Carnivorous Furnace | Mosquito Swarm, Bewitching Larvae, Soul-Bewitching Colony | Black Hunting Spider, Black Widow Spider | Gem-Devouring Worm, Burrow Crawler, Shadow Worm, Crystal Threadworm, Fear Demon Worm, Siskun Demon Worm | Flash-Patterned Black Snake, Two-Tailed Black Snake | Mirror Dragon, Adolescent Mind Dragon, Fire Salamander

## Batch 10: People and bosses (23 mobs, 13 bodies)
**Done, in the game**
Cultist, Moon-mad Cultist, Fog Acolyte | Rogue Beyonder | Pirate, Pirate Beyonder, Pirate Admiral | Dock Thug, Smuggler, Feysac Smuggler | Feysac Deserter | Restless Corpse | Succubus | Black Domain Feudal Lord | Tris the Instigator | Elias Varre, the Parasite | The Bell-Keeper of the Grey Chorus | Hrolf the Frost-Bound | Grave Warden, The Gatekeeper

## Blocky ones redrawn (Dec 22, 2026)
Stone Giant, Vengeful Stone Spirit, Spirit World Crystal Wisp and Water of Life were stacked polygons. They are now in `src/game/art/redraw/flowing.js`, drawn with `bendy()` (smooth outlines), `vein()` and `crack()`. Use those for any new body: one connected outline first, details on top, never the same polygon repeated.

## Auras
Bosses and everything Seq 6 and stronger have a living aura (`src/game/art/redraw/aura.js`): one line per creature in `AURAS`.
