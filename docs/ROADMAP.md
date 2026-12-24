# Mystery Juego: Roadmap

## Balam in two (v1.2, Dec 23, 2026)
- [x] East Balam had 14 areas and no single theme. Now 9, all about Death and the old empire. (`regions/balam-west.js`)
- [x] **West Balam**, new: the Smoking Hills, Silver Canopy, Hungry Terraces and Lake of Held Stars. Jungle, war and great beasts. Its town is Behrens Harbour, with General Matlal (three quests) and the Spoils Market.
- [x] The Sulphur Stair moved to the Berserk Sea, with the other demons. Mother Consuelo gives its quest.
- [x] Creatures moved to where they fit. Every ingredient can still be found.
- [x] Balam is in colour on the map.
- [x] Fixed: Miss Hollis's bank quest had been overwritten by one of Dr. Merrow's, so the letter of credit couldn't be earned.

## Taming, first step (v1.2, Dec 23, 2026)
- [x] **Moon only, from Seq 8.** Beast Taming is now aimed at a foe. On an animal it can bring it home for good: 10% at full HP up to 80% nearly dead, +10% for each Sequence weaker than you, 90% at most. The chance shows before you commit. If it fails, or the target isn't an animal, it calls the 4-round beast as before.
- [x] 104 animals, up to your own Sequence. Not bosses, elites, people, undead or spirits. A tamed animal drops nothing.
- [x] They fight with their own art and attacks: a free plain one, stronger ones every other round. Up to 6 kept, 2 fighting, only beside a Moon Beyonder. They don't take hireling places.
- [x] One growth per win, up to 10. A fallen beast rests for 3 fights and isn't lost. Rename or release on the Party page.
- [x] Strength, same Sequence: hirelings < new beast < grown beast < a Beyonder ally.
- [ ] Later: the stable, and Moon's own ways of helping beasts (the plan is under "After that: taming").

## Move balance (v1.1.1, Dec 23, 2026)
- **Damage:** a flurry shares your strength between its hits instead of adding all of it to each one. Spirit moves that deal physical damage grow with Spirituality. Cooldown moves carry more strength, so they beat the free ones in most pathways. (`combat/cooldowns.js`)
- **Support moves:** buffs and debuffs from moves that deal no damage last a round longer. Revealed adds 15% damage, Blinded is −30% hit. (`combat/support.js`)
- **Fixed:** a fight froze when a returned blow (Parasitise and others) killed the last foe.

## Latest (done)
- **Weapons:** 36 weapons drawn in the hand, each with one special unlocked at Mastery 1 (12 uses). Mastery 2 (45): +10% damage. Mastery 3 (120): special cools down a round sooner. Every bullet or pellet drawn is its own hit. Focus weapons deal Mind or spirit damage.
- **Armour:** 16 new pieces (damage taken, Mind damage taken, dodge, thorns, starting Ward, warmth).
- **Mind bar:** at 0 any foe dies, bosses included. Creatures lean toward HP or Mind; the Bestiary says which breaks first.
- **Formulas:** can't be sold. Rogues carry them sometimes, a boss's first defeat always gives one, and bounties say which formula they carry.
- **Advancement:** digestion stops at 95% until every acting goal and a trial for that Sequence are done.
- **Bounty board, expeditions, home in Backlund.**
- **Door and Error reworked:** open Doors swallow half a blow and return it; Spoils pile up from thefts and feed Stolen Fire. All 23 moves have new effects.

- **Batch two:** Red Priest, Sun, Darkness, Twilight Giant and Death have new effects for every move, and each has a sharper idea: fire feeds on Burning, songs store Daylight, sleepers are easy prey, Ward adds to the big swings, dug Graves give the dead back.
- **Door:** Trapdoor Uppercut (Seq 6) and Hundred-Door Barrage (Seq 5).
- **Batch three:** Demoness, Hermit, Paragon, Hanged Man, Black Emperor and Justiciar have new effects for every move, and one idea each: strikes from hiding, Insight for never repeating a spell, a turret that fires along, power from missing HP, taxing Weakened foes for Ward, harsher sentences inside your Jurisdiction. All 16 pathways are now reworked.
- **Reap and Nightmare Limbs** redone. Nightmare Limbs and Bloodline Curse are 3 real hits, Barbarous Blow is 2.
- **Art Lab:** a Weapons tab plays all 36 weapons, basic attack and special.

## Town, elites, six pathways (Dec 22, 2026)
- **All 22 pathways are in, Seq 9 to 5.** New: Moon, Mother, Chained, Abyss, White Tower, Wheel of Fortune. 60 moves, 18 passives, 52 creatures, wiki formulas, trials and Seq 5 rituals. Teachers: Emlyn White and Father Utravsky (Backlund), Old Wendeth (Pritz).
- **Town menu and area backdrops** redone.
- **Bounty posters:** take one, search where they were last seen, bring them down for the reward.
- **Elites:** a tougher version of a known foe with one extra trait and a better drop.
- **Tracker:** tells you more about where an ingredient comes from than the Apothecary does.
- **More to craft,** weapon infusing, and rituals below Sequence 5.
- **Weapon balance:** the strongest guns and the greatsword were brought down.

## New numbers, crafting, icons (Dec 22, 2026)
- **One number table** (`src/game/core/scaling.js`): your HP, foe HP, foe damage and boss HP for every Sequence. Low end = just drunk the potion, high end = digested and trained.
- **Armour** keeps flat HP and stats. You can buy, craft or find each piece from a set Sequence up. Three new pieces for Seq 6 and 5. **Accessories** give percentages.
- **Bandages, salts, HP costs, Wards and heals** grow with you.
- **Crafting page** replaces the Potions page: potions, supplies and armour, sorted and filtered, with have/need for every ingredient and where to find it. Four supplies you can only craft: Spirit Tonic, Clearing Draught, Fire Oil, Silver Dust.
- **Potions** are drunk from a person's Inventory, or from the Items tab in a fight.
- **Icons:** about 70 new drawings, so a heart, a tongue and a brain no longer look the same. Potions and Characteristics carry their pathway's mark; the bottle shape shows the Sequence.
- **Fast play script** (`tools/play.js`, see `tools/README.md`): plays the real game with no screen, milliseconds a fight.

## Streets, main menu, text check (Dec 22, 2026)
- **Main menu:** a painted Backlund riverside under a crimson moon, with Continue, New game and Load game. Saves have their own page (`src/game/ui/main-menu.js`).
- **Town:** buildings keep their full width and the street slides when it doesn't fit. Backlund has a main street and a back street. Below: People, Pass the time, List of places.
- **Text checked against the real numbers:** birth trait, training and digestion, Blinded (20%, not 30%), Blizzard, Crimson Moon loot, Holy Ground, Jurisdiction, what each stat does, shop names and what each shop sells. Prices hide empty coins.
- **Importing over a save** asks first.

## Victorian look, tarot cards, Sun Brooch (Dec 22, 2026)
- **New look** (`src/game/ui/theme.js`): gunmetal and brass with riveted buttons, damask wallpaper, gray fog drifting behind every page with faint clockwork turning in it, engraved frames, icons in the top bar. All drawn as SVG in code.
- **Tarot cards** (`src/game/ui/tarot.js`): one for each of the 22 pathways, with the Sequence as a Roman numeral. On Party, the Index and saved games. A Mundane shows the back of a card. Ability cards carry their pathway's sign.
- **Sun Brooch and Creeping Hunger** were casting a Sequence 5 skill that shared their move's name. Each has its own move again.
- **Fights:** a thin fog between the background and the fighters, tinted to each place (`src/game/art/places/fight-fog.js`, one number sets how thick).
- **Map tab** always shows. Until you become a Beyonder, only your own city is on it.
- **Money:** from 100 pounds up, only pounds are shown. Point at your purse for the exact sum.

## Index, shops, sorting, motion (Dec 22, 2026)
- **Index, pathways** (`ui/index-paths.js`): all ten Sequence names, abilities, peak stats, acting, potion, ritual and passives for every pathway you have heard of. Sort by family (from the wiki), role, progress or name. Ingredients and rituals still need the formula.
- **Shops** (`ui/shop-cards.js`): bigger cards with a main stat and a readable price; weapons and armour are one list, grouped by type, with sorting.
- **Crafting:** each tab has its own sorts and filters and remembers them. Click a sort again to reverse it.
- **Explore:** places run from the easiest Sequence to the hardest, expeditions included.
- **Map:** labels stay sharp when zoomed, and zoom stops at 4.5x.
- **Bank:** accountant 300, front company 200, letter of credit 500 pounds. New plans: 500, 2,500, 5,000 and 10,000 pounds.
- **Motion** (`ui/motion.js`): the highlight glides between tabs, bars fill, money counts. Pages and cards don't move: slide-ins were tried and got tiring. Off when the system asks for reduced motion.

## Hall passes, bank, smaller towns (Dec 22, 2026)
- **Training passes** (`ui/training.js`, `regions/training-passes.js`): each town's hall needs a pass from a different person: Mags, Captain Mercer, Miss Hollis, Mr. Hale, Cortez, Sister Ingrid. The errand is taken and handed in at the hall. Old saves keep the halls in towns where they have fought or trained.
- **Better halls** teach more and rest less (45s in Tingen down to 24s at the Hermitage). Stat caps are unchanged. Pritz and Amantha have their own mentors.
- **Four new styles**, two moves each: Navy Boarding Drill (Pritz), Whaler's Craft (Sonia), Cutlass Dance (Bayam), Hermitage Stillness (Amantha). They borrow existing animations for now.
- **Bank** (`ui/bank.js`): counters in Backlund and Pritz, a ledger, and 1% interest every 10 wins (up to 5 pounds). Accountant removes the withdrawal fee; a front company lets black markets take the account for 5% extra; a letter of credit, after a quest for Miss Hollis, makes it work outside Loen.
- **Fewer buildings:** Backlund is one street again. Clothier, gunsmith, jeweller and bank counter share the Arcade; the tracker works from the notice board; Sonia and the Hermitage sell herbs in the store. Shared places have tabs.
- **Street** glides when dragged, wheeled or moved with the arrows, and can't be clicked or highlighted while it moves. It now fits a normal window without sliding.
- **Next here:** own animations for the eight new moves.

## Gatekeeper, expedition pictures (Dec 22, 2026)
- **The Gatekeeper** is redrawn from one sharp figure. Every move is built from it: slash, turning key, toll waves, crystal spikes, a gate that slides shut, and an open gate behind him in phase two.
- **Eight new places painted:** the Shuttered Gate and one picture for each of the seven expeditions, on their cards and in their fights. No two places share a picture now.

- **Rooms:** eleven painted rooms in the style of the street, each with its own keeper: general shop, gunsmith, clothier, jeweller, apothecary, bar, bank, tracker, training hall, black market, gathering. The page fog is thinner and the wallpaper pattern stronger.

- **Group sizes:** a place above your party's Sequence sends 1 or 2 foes, rarely 3. At your own level a party of 3 meets 1 to 3; a lone foe there is stronger and drops more. (`groupOdds` in battle.js) A group rarely repeats a creature. A lure on a stronger creature brings it alone.

- **Creatures have homes:** one area each where possible, never two in the same region (`regions/homes.js`).
- **Bounty board:** three posters, new every ten minutes, set by the average Sequence of the lineup. Purses are halved because the board turns over so much faster.

- **Money:** materials sell by their own Sequence (weakest use or weakest carrier), so Ritual Ash and Hound Fang no longer sell as Sequence 7 goods, and the Giant, Death and Justiciar materials can be sold. 113 creatures that missed the old money pass now pay like the rest (`core/market.js`).

- **Basic attacks give back 10% Spirit** (`ATKSP` in battle.js), so a team that runs dry can recover.
- **Gatekeeper:** 15% more HP and 50% more damage (`hpK`, `atkK`). He closes the door at most twice (20%, then 10%), and Mind damage now helps keep it open.

- **No market-only ingredients:** everything that could only be bought now also drops from a creature or two of its own Sequence (`regions/finds.js`).

## Future content
Order is a suggestion; each block can be its own update.

### Next: town and UI cleanup
Found by looking through every Backlund town page on Dec 22, 2026. Do this before taming, which adds a stable to town.

**Wrong text (small, do first)**
- [x] Training Hall says "+3% digestion" on every mentor, but training gives none. Remove it, and fix the Digestion tooltip that says training digests. (`src/game/ui/training.js`)
- [x] In Backlund the Training Hall page is titled "Apothecary". It takes the 4th building in the list, and Backlund has an extra shop before it. Find the building by id instead. (`training.js` line 5)
- [x] The Index says a birth trait adds 10%; it really adds 20%. (`src/game/ui/index.js`, `pages.js`)
- [x] The Tracker's empty message reads badly: "You have a formula to follow first, or nothing missing."

**Squished town**
- [x] **Wider street that scrolls.** Backlund fits 10 places into one screen. Give each building its full width and a gap, and let the street slide with a drag, the wheel or arrows. Small towns still fit on one screen. (`townPlan` in `src/game/art/places/town.js` shrinks everything to fit)
- [x] **Two streets in Backlund** (later merged back into one). Main street: bar, clothier, gunsmith, apothecary, jeweller, notice board. Back street: training, home, tracker, side alley.
- [x] **Remove the Places list.** It repeats every building in the picture and makes the page almost two screens tall. Show the one-line description when you point at a building. Keep a small "List view" switch for phones and keyboards.
- [x] **Tabs under the street:** People, and Pass the time, instead of long stacked boxes. People as portrait cards, those with a quest first.
- [x] Name signs on one line, all at the same height. "Ready" tags sit just above their own building instead of floating in the sky.

**Inside the buildings**
- [ ] **One shared layout for every place:** title and Back to town on one line, room picture, who is speaking, then content. The button now moves around with the length of the text.
- [x] **Redraw the rooms.** (done) They are still the old blocky art, and the clothier, gunsmith and jeweller share one room and one shopkeeper. Each gets its own room in the style of the new street. The tracker and bank have no room at all.
- [x] **Bigger shop items.** Prices are tiny and get cut off or sit on top of the icon (worst at the Apothecary and on prices over 100). Use cards with icon, name, main stat and a readable price underneath.
- [ ] **Empty space:** shops use a thin strip and leave most of the page blank. Show the chosen item's details beside the list.
- [ ] **The bar repeats the people list** from the town page. Make it about rumours and hiring, with people as portraits.
- [ ] Money shows twice on most pages (top bar and under the title). Keep the top bar.
- [x] Prices show empty coins ("0 pounds 14 soli 0 pence") in training and posters. Hide the zeroes everywhere.

**Small screens**
- [x] Phones and small windows have their own layout (`src/game/ui/mobile.js`): a tab bar at the bottom, one-screen fights, details that open over the list, rows of choices that slide sideways, tap to act and hold to read.
- [x] The top menu runs off the right edge in narrow windows, hiding Settings and Menu.

### After that: taming
Any non-boss animal (about 98 of them) can be weakened in a fight, tamed, named, and put in a party slot. A town stable holds the ones you leave behind. Bosses, elites, people, undead and spirits can't be tamed.
- [ ] **Growth:** a beast has the same five stats and grows by fighting, up to a cap set by its Sequence. No digestion, no potions, no gear.
- [ ] **Moves:** it keeps its own moves and art. Its strength comes from the stat cap, because allies have whole pathways and a beast's kit is plainer.
- [ ] **If it falls** it is hurt and has to rest; it isn't lost.
- [ ] **Who can do it:** Moon is best (from Seq 8, Beast Tamer): high odds, beasts up to its own Sequence, two in a fight. Mother is second (from Seq 6, Biologist): one Sequence weaker. Everyone else: low odds, needs bait, one Sequence weaker.
- [ ] **Reasons for Moon to bring beasts instead of allies:** buffs that only work on beasts, orders (guard me, attack that one), sharing HP or blood with one, and a Full Moon that strengthens them. Moon's Beast Taming becomes the taming move, and still calls a short-lived beast when nothing can be tamed.
- [ ] Balance check: a beast must not make mercenaries and allies pointless.

### More to do than climbing Sequences
- [x] **Ally stories:** Rook, Kettle and Captain Mercer. A few people only, on purpose.
- [ ] **Church and secret society ranks** that change the city: patrols, prices, who hunts you.
- [ ] **Sea voyages:** a ship, a crew, islands that change each trip.

### Sequence 4: Saints (v1.1, done: all 22 pathways)
Full plan in `PLAN-seq4.md`, wiki notes in `WIKI-seq4.md`. Taming moves to v1.2.
- [ ] All 22 pathways: 2 skills, one passive and an advancement ritual each. HP about 1,800 to 2,600 (a first guess).
- [ ] **Mythical Creature form:** a strong partial form that costs Mind every round.
- [ ] Saint-level bosses with two forms, and a region built for them.
- [ ] Anchors: people who believe in you keep your Mind steady.

### Later
- [ ] Sequence 3 and up, uniqueness, and the Forsaken Land of the Gods.
- [ ] Lineage: what you leave behind for the next character.

### Dropped
Case files, the Tarot gathering, and guarding sealed artifacts. Not being built.

Play: open `index.html`. Build: `python src/build.py art-demo.html src/battle-body.html src/battle.js index.html`
(art and effects live in `art-demo.html`; game, UI and battle live in `src/`).

## Done
- **Menus:** main menu, save/continue (browser storage), character creator (name, coat, trim, hat, coat length, hair, skin, weapon), edit looks later.
- **Start:** no Sequence and no allies. Basic weapon attack + Guard only.
- **Town hub:** 3 locations (East End, Docks, Old Chapel boss), Party, Black Market, Index.
- **Party:** hire or dismiss mercenaries (Thug, Marksman, Street Doctor), up to 3 members.
- **Potions:** drink a Sequence 9 potion once you have the materials: Seer, Hunter or Spectator.
- **Index:**
  - Pathways (Seq 9→0 names, tarot, main abilities from the wiki, plus 19 future pathways).
  - Bestiary (unlocks when you meet a foe).
  - Materials, Weather, Status effects.
- **Combat:**
  - Speed-based turn order bar.
  - Ally card top left, enemy card top right.
  - Skill bar at the bottom with short tags and hover details.
  - Pick a target with mouse or keys.
  - Status icons on cards and above heads.
  - HP + Mind for everyone.
- **Damage numbers:** coloured by element (physical grey-white, mind purple, heal green), with a small grey modifier line ("+20% rain", "−50% guard").
- **Weather:** rolled when you go out. Calm by default; Rain 8%, Fog 5%, Crimson Moon 2%. Each one brings a unique foe that drops a potion material.
- **Boss:** Lost Beyonder, phase 2 at 50% HP (Lost Control: +30% dmg, Madness Wave).


## v10b (done)
- Pritz Harbor (Loen): Pritz Docks and Tide Flats, Captain Vane and Vane's Hold moved here. Ships to Bayam and the Berserk Sea leave only from Pritz.
- Map is Loen-first: overseas stays in fog until you reach Pritz Harbor. Berserk Sea moved south, Bayam east across the Sonia Sea, Sonia Island moved to Bayam. No hard Sequence gate overseas, only a warning.
- Every Seq 9 is reachable as a mundane: Visionary formula from Professor Aldous (trust 2); missing ingredients added to Smyrin's Back Room and Vane's Hold; Mist Wraiths drop Illusion Crystals.
- Churches and secret societies: Nighthawks, Mandated Punishers, Psychology Alchemists, Demoness Sect, Aurora Order. One at a time; ranks from orders; formulas, rank stores, a Characteristic at the top rank.
- Explore page town card redone (full-size town picture with a button beside it).

## Next (Loen to Sequence 6)
- Seq 6 for all 9 pathways (potions, skills, caps, acting).
- Tingen districts (Daffodil Street, Khoy University, Chanis Gate) and Backlund boroughs (Cherwood, Hillston, Empress).
- Underground Ruin as the Seq 6 dungeon; more faction ranks and orders to Seq 6.
- Later: Bansy Harbor, Hornacis Mountains.

## v10 (done)
- Sequence power: HP, Mind, damage and heals ×1 / 1.2 / 1.6 / 2.3 (Mundane / Seq 9 / 8 / 7). Enemies scale by their Sequence too. Strength and Spirit count for more.
- Mercenaries nerfed to fit-human level; contracts of 5 or 12 fights.
- Party: roster of up to 6, a lineup of 3 who fight (you can bench yourself).
- Parting with an ally: leave peacefully, or duel them for their Characteristic and gear.
- Potions, Sequences, weather and status effects stay hidden until discovered.
- Save slots 1–3 on the title screen, with export/import as .json.
- Pixel map of Loen traced from the kingdom map; Bayam and the Berserk Sea need Seq 8, and the Berserk Sea is 25% tougher.
- Town redrawn: brick bar, store with awning, apothecary, stone training hall, pixel signs, gas lamps, fog.

## Next (combat polish, part 2)
- [ ] Front / back rows (melee only hits the front row; ranged and mind hit anyone).
- [ ] More enemy types per district (4–6) and elite variants.
- [ ] Enemy death animation (dissolve into fog) and ally knockdown pose.
- [ ] Turn-order portraits instead of names.
- [ ] Item use in battle (bandages, holy water, smelling salts for Mind).
- [ ] Balance pass with real playtests.

## Then
1. **Digestion / acting:** idle activities between fights; digestion % per Sequence; advance to Sequence 8 (Clown, Provoker, Telepathist) with a ritual.
2. **Idle timers + offline progress:** work, acting and investigations run while you're away.
3. **City map:** districts with weather odds, events and rumours that unlock fights.
4. **Madness:** only from advancing early, forbidden knowledge and optional Overreach skills. At 100 the Beyonder loses control.
5. **Lineage:** death or loss of control → inheritance shop (trust fund, heirlooms, formulas, bloodline traits) → new character.
6. **Allies and Blessed:** story NPCs, and followers who can drink potions themselves.
7. **Sequences 8–7** for the three pathways, then new pathways (Marauder, Apprentice, Sailor…).
8. **Art:**
   - Walk cycle.
   - District backdrops.
   - Gear on sprites.
   - A unique VFX language per pathway.
   - Portraits for cards.

## UI ideas
- Reference screenshots welcome: drop them in and the menus and HUD can be matched to a style.
- Card-style skill buttons with icons, a stamped-paper look for menus, a Victorian newspaper style for event text.

## Done (v4: full-window game)
- Full-window layout: title screen, a tabbed town (Explore, Map, Party, Equipment, Connections, Index), and a battle view that scales to fit the window.
- Character creator on its own page.
- Map with travel: Tingen → Backlund (train £8) → Berserk Sea (ship £30). Each region has its own weather odds; new Sea Storm weather.
- Real Sequence 9 formulas for Seer, Hunter and Spectator (wiki). Main ingredients drop from foes; supplementary ones come from the Apothecary; formulas come from contacts and gatherings.
- Equipment: 6 weapons, 4 body pieces, 4 accessories, 2 sealed artifacts. General store plus black markets.
- Connections: meet people with "Ask around" (Hester, Smyrin, Rook, Mr. Glass, Captain Vane). They unlock formulas, Beyonder gatherings and black markets.
- Recoloured beast sprites for sea and marsh creatures.

## Next
- Backdrops per region (sea deck, marsh, chapel); everything uses the city street for now.
- Seq 8 advancement and digestion; more contacts and contact quests.

## Done (v5: stats, digestion, 7 pathways)
- Battle view back to its fixed 1056×560 size; only the menus are full-width. The character creator has no tabs until you press Begin.
- Stats: Physical, Endurance, Mind, Spirit, Speed. Humans are capped at 5 (Spirit 0). Each pathway has its own Seq 9 and Seq 8 peaks.
- Digestion: fights (+6%, bosses +10%, more for using pathway skills) and training (+3%). Caps start low after drinking and rise to the peak as you digest. At 100% the next potion is guaranteed; below that it can fail (ingredients lost, digestion halved).
- Training: mentors in each region, 45s cooldown each, some pay you. Stats also grow slowly in combat.
- 7 pathways at Seq 9 and 8: Seer/Clown, Hunter/Provoker, Spectator/Telepathist, Sailor/Folk of Rage, Sleepless/Midnight Poet, Apprentice/Trickmaster, Marauder/Swindler. 28 skills.
- Potions: the novel's main ingredients (wiki), plus Purified Water, plus one monster drop. The Apothecary only sells water.
- Beyonder Characteristics are tied to a pathway and Sequence, and only gatherings buy them. Rogue Beyonders, the Moon-mad Cultist and the Lost Beyonder drop them.
- Contacts have requirements and give hints; Ask around has a 30s cooldown.
- Gatherings: drawn scene, host dialogue, stock and ally requests that rotate every 10 min. Make a deal and the Beyonder joins your party for good.
- Black markets get a scene and rotating stock. Grid inventory with hover tooltips and rarity borders. Mercenary gear is locked.
- New monster models (squid, fish, bird, swarm, mound, wraith, worm) and battle backdrops (marsh, ship deck, reef, chapel, sewer). 14 new monsters.

## Next
- Seq 7 potions and skills; acting methods that speed up digestion.
- Idle timers (training that runs while away), lineage and prestige.
- Balance pass: the reef is very hard solo; Seq 8 numbers are untested.

## Done (v6: icons, town, slots, artifacts)
- Pixel icons for every item, material, stat, HP/Mind/Spirit and coin. Currency is pounds/soli/pence (1 pound = 20 soli, 1 soli = 12 pence).
- Birth trait: +10% to one stat's cap, rerollable in the creator. Stat bars fill relative to the current cap; Spirit is hidden while its cap is 0.
- Ability loadout: weapon attack and Guard are fixed, plus 4 slots for Sequence abilities, plus a sealed artifact slot whose artifact can grant a move.
- 8 sealed artifacts, each with a drawback (Mirror Shard, Bone Charm, Noose, Drowned Bell, Wax Doll, Glass Eye, Shackle, Matchbox).
- Mercenaries are hired through Mags (Tingen docks) or Captain Vane (deckhand). The Party page no longer hires.
- Hunter Set Trap: sure against weaker foes, 50% at equal Sequence, 25% against stronger.
- Status icons show a tooltip with stacks and what they do.
- Town screen: walk into the bar (Ask around), General Store, Apothecary, Training Hall and any unlocked venues, each with its own interior.
- New VFX: Haymaker, Raging Blow, Fury, Thrown Cards, Provoke, Dark Strike, Lullaby, Open Door, Lightning Spark, Flash, Pilfer and more.
- Gear shows on the sprite (vest plates, robe, pendant, watch chain, holster, sword-cane blade, artifact glint).
- Starter areas use mundane Wild Hounds; Shadow Hounds are Backlund only. The Lost Folk of Rage boss has its own brute model, enrages at half HP, and has Rage Smash and Mad Roar.
- Debug panel (Debug in the top bar or the ` key): tabs, search, give any item, fight any creature. Shows in a copy opened from disk or with #debug; hidden on a published site.

## Next
- Upscaled sprite option (2× detail) and more hats, coats and weapon looks.
- Seq 7 potions and skills; acting methods.
- Idle timers, lineage and prestige.

## Done (v7: art redo, Ashen Reach method)
- Fixed the stuck/ghosting battle screen: monster afterimages called the human drawer and crashed every frame. Every frame now also resets canvas state, so one bad effect can't smear the screen again.
- Capsule painter (`paintGrid`): shapes lit from the upper left, 5-shade ramps, checker dither, ink outline.
- All icons redrawn on 16×16 grids, shown at whole-number sizes.
- Monsters are painted sprites with 2 animation frames: squid, fish, birds, mounds, wraiths, worm, and new Murloc, Farsman Rabbit and Bramble Beast. The Lost Folk of Rage is a sailor tearing out of his coat, with rage veins and steam.
- Every unit in battle gets the same ink outline.
- All custom effects snap to the pixel grid and fade by breaking up instead of blending. Artifact moves have matching effects: Chain Lash throws a chain, Strangle drops a noose, Strike a Match throws a fireball.
- Town: roofs, chimneys, brick rows, awnings, framed lit windows, doors with steps. Secret venues moved to a Side Alley that only appears once you have access.

## Done (v8: VFX pass)
- Everyone's eyes are black.
- Every skill effect redone to show what it does: card fan + cards that stick and pop, a bear trap that snaps, footprints to the prey, shout waves with "!" marks, a speech bubble that flings curses, shadow tendrils, halos and bandages, a leaping Raging Blow, a shadow-step Dark Strike, orbiting lullaby notes, a door the ally steps through, branching lightning, coins stolen back to the thief.
- Artifact moves: the noose drops from the dark, loops the neck, tightens and lifts the target; the Drowned Bell swings overhead and tolls in rings with water drips; the chain whips out, wraps and yanks; the mirror catches a light beam and reflects it into every foe; the match strikes, lights and is thrown as a fireball.
- vfx-demo.html: click any of 37 moves (or Play all) on a test scene; pick the backdrop.

## Done (v9 part 1, see PLAN-v9.md)
- Rarities: Common/Uncommon for mundane gear, Uncommon to Legendary for mystical items (by grade). Coloured borders and names.
- The 8 made-up artifacts are gone. 18 real mystical items from the novel (LotM wiki), each with its own move or passive and a matching downside, plus two Beyonder weapons: Axe of Hurricane (numb and lightning, 50% in storms) and Death Knell (3-pellet spread that exposes).
- New pixel VFX: Azik's messenger, Holy Light Summoning beam, Creeping Hunger's grasping glove and soul pull, Tinder's steal, Purify, Sleep Melody, Pacify strands, Misfortune clouds, Master Key wall, Bottomless Wine, Travel rift, Observe lens, Slip Through bricks, axe wind and lightning, Death Knell pellets.
- Seq 9-8 kits fixed to the wiki: Paper Daggers, Observe, Spirit Vision (Sleepless), Slip Through, Electric Shock.
- Explore: danger levels, rumoured and hidden areas, opened by quests or by reaching a Sequence, and a warning before going somewhere too strong. New Tingen areas: Riverside Docks, Raphael Cemetery, the Warden's Crypt (boss: Grave Warden).
- Day jobs, investigations (stat-check text events), reading the papers.
- Trust 0-5 per person, in-depth Connections pages (portrait, bio that grows with trust, likes and gifts, services by trust, quests, what they told you). Hiring only in person at the bar. New contact: Professor Aldous.
- Quests tab with 17 quests; quest chains open areas and the Map.
- Map hidden until you are a Beyonder or finish Mags's riverside job.
- Index shows only what you have learned.
- Inventory: sort (rarity, type, name, newest), type filters, search, stat comparison on hover.
- Woman / Man in the creator, hair styles (short, long, bun, braid), bonnet.

## Done (v9 part 2)
- Sequence 7 for all 7 pathways, with abilities from the wiki: Magician (Paper Figurine Substitute, Air Bullet), Pyromaniac (Fireball, Wall of Fire), Psychiatrist (Frenzy, Psychological Cue), Seafarer (Water Whip, Call Rain), Nightmare (Dream Invasion, Nightmare Limbs), Astrologer (Astrology, Crystal Ball), Cryptologist (Decryption, Superior Observation). Caps about 1.8x Seq 8. Real potion formulas.
- Sun pathway (Bard, Light Suppliant, Solar High Priest) and Demoness pathway (Assassin, Instigator, Witch), Seq 9 to 7, real formulas. Deacon Clement and Madame Rouge sell their formulas by trust. A man who becomes a Witch becomes a woman.
- Acting methods: two in-role goals per Sequence; each one done gives a big digestion boost.
- New areas: Backlund Docks, the Bridge, Underground Ruin (Mirror Dragon boss), Sonia Island, the Storm Reef, and the new region Bayam (harbour, jungle, Pirate Fortress with the Pirate Admiral boss). 23 new foes that drop the real Seq 7 ingredients. Cortez's warehouse sells Seq 7 formulas.
- 13 more quests, opening the new areas.
- Women have their own hair (long, bun, braid, curls, updo) and hats (bonnet, mini top hat, mourning veil, feathered wide hat), puffed shoulders, a lace collar and a cinched waist.
- 26 new pixel VFX for all of the above.

## Next
- Sequence 6 for every pathway.
- More pathways (White Tower, Hanged Man, Death, Twilight Giant).
- Prestige / passing items down between lives.

## v11 — four new pathways (Seq 9–7)
- Hermit, Paragon, Hanged Man, Black Emperor: 6 skills each with their own pixel VFX, wiki formulas, characteristics, acting goals, and a gallery section.
- New status: Weakened (−40% damage).
- 21 new creatures. New places: Khoy University Library (Tingen, Seq 9), Hornacis Foothills (Seq 9), The Sunken Temple (Hornacis, Seq 7). Evernight Ruins is now Seq 8.
- Seq 9 formulas: Hermit from Madame Hester; Black Emperor from Mr. Hale (Backlund barrister); Hanged Man from Aurora; Paragon from the Machinery Hivemind (new Steam church group). Church of Knowledge is also a new group (Hermit).
- Next: Seq 6 for all 13 pathways, then varied mob moves and VFX.

## v12 — Sequence 6 for all 13 pathways, mob attack rework
- Fixes:
  - Acting progress was being wiped by the party lineup (both saved into G.act). Acting now has its own save slot.
  - The dash afterimage drew a dog for every creature; it now draws each creature's own body. Removed the purple orbs circling dogs.
  - Seq 7 formulas were only sold in Bayam (closed), so they moved to the Backlund Gathering.
- Folder: docs/, backups/, src/modules/; `python src/build.py` builds both pages.
- Seq 6:
  - 2 skills per pathway with big layered VFX, wiki formulas, characteristics and acting goals.
  - New mechanics: Sleep (breaks when hit), Bleeding, Burning, Corrupted (fights for you for 3 rounds), Faceless (foes hit each other), Clockwork Turret, Record (casts a random Seq 7 power from another pathway), Transcribe (copies the foe's own attack ×2).
  - 26 Seq 6 creatures in 4 new Seq 6 zones: Beneath Raphael Cemetery, Old Backlund Catacombs, Bansy Harbor, Hornacis Summit.
  - Each group has a 4th order that gives its Seq 6 formula. The Backlund Gathering sells every Seq 6 formula.
- Mobs: 20 new moves with their own animations (dive, burrow, sting swarm, vine lash, slam, charge, acid spit, webs, gaze beams, drains, shrieks, spores, chimes, riddles, charm, tide).
  - Old creatures were given moves that fit their bodies.
  - Webs bind, spit burns, drains heal the creature.
  - Rogue Beyonders cast real skills from their pathway.
  - Stun protection: a creature can't stun you two rounds running.

## v13 — solo bosses, new creature models
- Boss fights spawn only the boss (no adds). Bosses get +70% HP, +40% Mind and +15% attack to make up for it.
- New models: ape (Human-Faced Baboon, Four-Armed Madman with 4 arms), quadruped (Land Rhinoceros with horn, winged Sphinx with mane), yeti (High Mountain Snowman), therianthrope (Iron-Armed, Deer-Headed with antlers, ragged Ruin Wanderer), Asmann (floating brain-headed), spider (Black Hunting Spider, Black Widow with hourglass).
- The brute model with glowing cracks is now only the Lost Folk of Rage.

## v14 — hidden areas, vaguer hints
- Locked areas are hidden from Explore entirely (no rumour cards). A "New area" note pops up when one opens.
- Seq 6 zones unlock:
  - Beneath Raphael Cemetery: kill the Grave Warden.
  - Old Backlund Catacombs: kill the Mirror Dragon (Underground Ruin).
  - Bansy Harbor: win 8 fights in Pritz.
  - Hornacis Summit: win 4 fights in the Sunken Temple.
- Potion ingredient hints:
  - Drop rates are gone.
  - Unseen creatures and unfound places show only "Something in <town> carries it".
  - Unknown shops show only "Someone in <town> sells it".

## v53–v55: Amantha Mountains and Sequence 5 (built, see docs/PLAN-amantha.md and docs/WIKI-seq5.md)
- Potions are items: brew them in the Potion tab, then drink from the Inventory or mid-fight. They don't stack and can be sold.
- Seq 6→5 rituals (simplified from the wiki), with a live ✓/✗ checklist. Without the ritual there is a 65% chance of losing control:
  - out of a fight, you face your own mirror (a boss);
  - mid-fight, a heavy backlash.
  - Either way you take Scars, which cost max HP and Mind for a while.
- Sequence 5 for all 13 pathways: 2 skills each, new mechanics:
  - Marionettes, Spirit binding, Songs, Holy Ground, Plague, Star Pillar, Foresight, Disorder rules.
  - Stolen powers and the Graze skill.
- New pathways: Twilight Giant, Death and Justiciar, Seq 9–5:
  - 30 skills, wiki ingredients, 30 creatures across Loen.
  - Teachers: Corwin (Tingen undertaker), Judge Whitlock (Backlund) and Sister Ingrid. Hrolf drops the Warrior formula.
- Amantha Mountains (via Tingen): Foothills, Frozen Border Pass, Hrolf's Camp, Glacier Caves, Frozen Ruins, the Shuttered Gate.
  - The Quiet Hermitage is the town and shop. Ingrid's quest chain opens each area.
  - Blizzard weather (15%): hit −15%, Mind drains, fire +25%, falling snow.
- Bosses:
  - Hrolf the Frost-Bound: Shield of Dawn reflects a third of a hit. Avalanche slows. Last Light is telegraphed; a hit of 12% of his HP staggers it.
  - The Gatekeeper: Turn the Key locks a slot. In phase 2, Cold Wind drains every round, and Close the Door heals 20% unless you deal 10% first. Drops the Legendary Ring of Iron Keys.
- 5th rank for every group, with an Amantha mission each.

## Next
- Sequence 4 (Saints, ×8 power), boss reference sheets, gallery entries for the new VFX, a snow battle backdrop.

## Source split and Art Lab (Dec 21, 2026)
- Done: battle.js split into 116 files in src/game (same build output). art-lab.html now plays every reworked move, by pathway.
- Later: flatten the functions that are wrapped many times (applyHit, v9Round, calc, enemyAct), one at a time.
- Mob redraw: done, all 173 of 173 are in the game (PLAN-mob-art.md). Bosses and Seq 6+ have attack poses and living auras; the Gatekeeper and Grave Warden are rebuilt around their old designs. Next: the other pathways' moves on the new effects engine.
- Fool VFX: Spirit Vision, Paper Daggers, Air Bullet, Flaming Jump, Thousand Faces and Marionette run in fights on the player's own character. So do Danger Sense, Acrobatics, Paper Figurine, Damage Transfer, Faceless, Illusion Creation and Spirit Body Threads, which finishes the Fool. Faceless also heals now.
- Tyrant rework: Illusory Scales, Wrath, Raging Blow (spends Grudge, one per blow taken), Drowning Mask, Azure Wave, Howling Hurricane, Ride the Wind, Lightning Strike and Water Curtain, with a way to Provoke at every Sequence. All 15 moves run on the effects engine (`tyrant.js`).
- Visionary: all 12 moves run on the effects engine (`visionary.js`). Next: Door and Error.
- Crowded fights shrink big foes so the row fits. The Bestiary paints pictures as you scroll.
- Waiting for approval: weapons, more content and formula sources (PLAN-weapons-content.md).
