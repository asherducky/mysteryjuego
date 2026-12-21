# v15 plan: "Fix the first hour"

Source: a subagent playtest (about 50 actions, slot 3, 0 script errors). It played from a new character to the Seer potion, then a cheated Seq 6 character against the Old Chapel boss.

Goal: make the first hour smooth, fair and readable before adding more content.

## 1. Critical
- **Battle softlock when the last enemy dies.** Happened in 2 of 6 fights, both in Iron Cross Street, both ending on a close win. All foes reach 0 HP but the fight never ends, the screen stays on the player's turn, and the win isn't counted. Likely cause: a hit that lands on a timer after the last enemy turn, with no end check after it (bleed ticks, the turret, timed VFX impacts).
  - Fix: run the end check after every hit that lands.
  - Safety net: when it's the player's turn and no enemy is alive, end the fight.

## 2. Major
- **Mercenaries make things too easy (keep the early struggle).** The hard road to Seq 9 stays. Mercenaries are the problem: one Street Doctor makes "dangerous" zones easy.
  - Mercs take a cut of fight money (about 30%).
  - Mercs give no digestion or acting progress to anyone while they're in the lineup.
  - Their stats come down a step and contracts cost more.
  - Mercs only unlock after your first 3 solo wins.
- **Battle view lags behind the real state.**
  - HP bars redraw late, damage numbers stack on top of each other, and sprites stay in the lunge pose.
  - Fix: redraw the cards after every hit, stagger and fade the numbers, and always reset the pose when a move ends.
- **Mouse targeting.**
  - Clicking a skill always opens targeting, even with one foe, with the target highlighted so Enter or a click confirms.
  - Hit areas use the sprite's resting position, not its animated one.
- **The Seer route can't be finished in Tingen.**
  - The formula comes from Tingen, but squid blood only exists in Pritz and Backlund.
  - Fix: one ingredient source per Seq 9 main in the starting town, or a clear note on the potion page saying "travel to Pritz Harbor".
  - Check every pathway's Seq 9 the same way.
- **Victory screen.** A short panel after each win with money, drops, digestion gained, acting progress and quest progress, then Continue.
  - Add a Settings toggle, "Skip victory screen", that goes straight back to Explore with just the toast.

## 3. Balance
- **Spirit is fine.** The small pool was the playtester's cheat; a real Seq 8 save has 29. Just check that a real Seq 6 save can cast its Seq 6 skills two or three times a fight.
- **Ability slots on advancing.** Drinking a potion should put the new Sequence's skills into slots first, not keep the old ones.
- **Solo boss tuning.**
  - The Old Chapel boss went straight for the weakest target and killed the merc fast. It never touched the Seq 6 character, which is fine since that was a cheat.
  - Still needs a fair check at the intended Sequence: a Seq 8 solo run of every boss.
- **Pacing.**
  - Shorten the Investigate cooldown from 90 seconds to about 45 seconds.
  - Raise day-job pay a little.
  - Show cooldowns as a countdown on the button.

## 4. Clarity and UX
- **Show party HP and Mind on Explore**, and add a "Rest" option at the inn that heals for a small price.
- **Danger labels:**
  - Use the same zone danger wording everywhere: Calm / Uncanny / Deadly until you know about Sequences, then the Sequence number.
  - Enemies in Seq 9 zones shouldn't show "Mundane".
- **Quest text:** fix the doubled quotation marks. Quests should say "kills count after you accept".
- **Hester:** her description says she's in a tea shop, but she is placed at the bar. Pick one.
- **Bar names:** Backlund's bar shares the name "The Brave Bar" with Tingen's, so give it its own name.
- **Prices:**
  - Contact shop prices get a Buy label.
  - Add a money legend tooltip (pounds, soli, pence).
- **Layout:**
  - Keep tooltips inside the screen.
  - Stop the "Beyond the Fog" header wrapping when the Map tab appears.
  - Give the empty inventory message a full-width line.
- **"Ask around"** shouldn't jump pages without telling you. Show a note, then a button to go to Connections.
- **Index spoilers:** only show the next Sequence's name once you have its formula.
- **Skill tooltips** should explain what each status does on hover: Revealed, Exposed, Ward, Evasion and the rest.

## 5. Visuals
- **Locations:**
  - Raphael Cemetery gets its own scene: graves, a fence, mist, a crooked tree.
  - The Old Chapel keeps the stained glass.
- **Lost Folk of Rage:** the playtest saw the old dithered model. Check on a clean reload that the rebuilt model (v13) is what shows.

## 6. More abilities for big advancements
Not every Sequence gives exactly 2 moves. The big jumps give more, like Klein going from Clown to Magician, which brought a whole kit at once. Lore-accurate targets (check each on the wiki):
- **Magician (Seq 7):** add Flame Jump (step through a flame: dodge + reposition strike), Damage Transfer (move a hit onto a paper figure or a foe), and Underwater Breathing as a passive. These join the existing Paper Figurine and Air Bullet, plus Flash.
- **Witch (Demoness 7):** Black Flame, Frost, and Mirror Substitute.
- **Sailor to Folk of Rage (Tyrant 8):** Rage Boost and a water-breathing passive.
- Other Seq 7 and Seq 6 tiers: 3–4 skills where the lore gives a big kit, 2 where it doesn't.
- With more skills than the 4 slots, choosing what to slot becomes a real build choice. Consider 5 slots from Seq 7.

## 7. New content (after the fixes)
- **Tutorial fight:** a short first fight on Iron Cross Street that teaches targeting, Guard and Spirit, without making it easy.
- **Inn and rest:** heal, pass time and reset some cooldowns, for a fee.
- **Seq 6 story beat per group:** the 4th order of each group gets a one-screen event with a choice, not just a kill count.
- **Seq 5 groundwork (later, not v15):** the names and formulas only, to show players there is more beyond Seq 6.

## Build order
1. Battle softlock fix and the safety net, then a test that fights 20 Iron Cross battles automatically.
2. Battle view sync, numbers and targeting.
3. Victory panel.
4. Merc nerf and the starting-town ingredient check for every Seq 9.
5. Slot fix on advancing, extra abilities for the big Sequences (Magician first), then a Seq 8 solo boss check.
6. The UX and text fixes.
7. Cemetery scene, tutorial fight and inn.

## What's working (keep it)
The character creator, the contact trust ladder, Spirit Vision revealing weaknesses, weather that changes fights, and saves resuming correctly.
