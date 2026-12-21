# Beyond the Fog: full-game ideas

A LotM-inspired idle/incremental RPG. Each "life" is one Beyonder's career. The lineage keeps going, so death is a checkpoint, not a reset.

---

## 1. Core loop

1. **Day phase (idle):** assign your Beyonder and party to activities. Each activity takes real or game time and pays out.
   - **Acting:** on-pathway roleplay that digests your potion (Seer: tell fortunes in a market; Hunter: track bounties; Spectator: listen at a clinic).
   - **Work:** money for ingredients, rent, mercenaries.
   - **Investigate:** rumours that lead to events, dungeons and Beyonder materials.
2. **Night phase (active):** turn-based fights like the demo. Cult raids, a creature in the sewers, a Beyonder who lost control.
3. **Advance:** when digestion hits 100% and you have the formula + ingredients, drink the next potion in a ritual. Advancing *before* full digestion is allowed but risky (see Madness).
4. **Death or loss of control:** the run ends, the lineage collects its inheritance, the next Beyonder starts stronger.

## 2. Sequences and skills

- Each pathway has a skill list per Sequence. You **only** have what your Sequence allows, as in the demo.
  - Hunter 9: Knife, Set Trap, Hunter's Mark → **8 Provoker:** Provoke, Taunt → **7 Pyromaniac:** Flame Burst, Fire Ravens.
  - Seer 9: Divine, Danger Sense, Cane → **8 Clown:** Dodge, Throw (cards) → **7 Magician:** Paper Double, Flame Jump, Air Bullet.
  - Spectator 9: Mind Thread, Steady Nerves, Revolver → **8 Telepathist:** Suggestion, Read Mind → **7 Psychiatrist:** Calm, Mass Pacify.
- **Basic actions for everyone:** cane, revolver, knife, hired-thug brawl. Gear swaps the basic (shotgun, sword cane, brass knuckles).
- **Skill tags** like the demo: Light / Medium / Heavy + Physical / Fire / Mind / Spirit + Single / Splash / All.

## 3. Party: allies, mercenaries, Blessed

- **Mercenaries:** hired per fight or per week with pounds. No pathway, basic attacks + one trick (medic, bruiser, marksman). Cheap, disposable, die for real.
- **Allies:** story NPCs from organizations (a church, a secret order, a detective agency). Join for certain arcs.
- **Blessed / followers (later):** once you're high enough, you can lift a follower into a pathway. They need **their own** potion ingredients, so Beyonder materials matter for the whole team.
- Formation matters: front row takes melee, back row is safer but traps and curses still reach it.

## 4. Mind and Madness

- **Mind** (in the demo) is a second health bar. Curses, horrors, fog and some bosses hit Mind. At 0: allies panic (lose a turn), enemies flee or break.
- **Madness** is the long-term version, kept *off* normal skills:
  - Advancing before full digestion.
  - Looking at things you shouldn't (Mythical Creature bosses, forbidden texts).
  - Optional **Overreach** buttons: use a skill one Sequence above yours. Big effect, + Madness.
  - At 100 Madness the Beyonder **loses control**. They become a boss your *next* character can fight to recover the Beyonder characteristic.

## 5. Weather and the city

- Weather as in the demo (Calm, Rain, Fog), plus:
  - **Crimson Moon:** enemy damage +, Hunter-type pathways +, more cult events.
  - **Blizzard:** slows everyone, fire skills +.
  - **Smog (industrial district):** firearms jam chance, Mind damage +.
- **Districts** with their own enemies and weather odds: docks, East End slums, the cathedral quarter, sewers, the rich quarter.
- **Time of day:** some pathways are stronger at night (Darkness), some by day (Sun).

## 6. Loot and Beyonder materials

- Enemies drop **materials** for potions (e.g. "Shadow Hound eye", "Fog crystal").
- **Sealed Artifacts:** strong gear with a drawback (+ crit, but Mind slowly drains).
- **Beyonder characteristics:** dropped when a Beyonder dies. Consume one to skip a Sequence's ingredient hunt, or keep it as an **heirloom**.
- **Formulas:** found in events and dungeons, bought from the black market, or traded with organizations.

## 7. Meta-progression (lineage)

- **Inheritance** (prestige currency) on death or loss of control, based on Sequence reached, digestion, bosses and events.
- Spend on:
  - **Trust fund:** starting money.
  - **Heirlooms:** pass down artifacts and characteristics (they can attract enemies hunting them).
  - **Family knowledge:** formulas stay unlocked.
  - **Bloodline traits:** small permanent buffs.
  - **Connections:** start already in an organization, with mercenary discounts.
- Same pathway as an inherited characteristic → faster digestion. Pushes toward dynasties.

## 8. Idle side

- Offline progress: activities keep running, with a summary on return ("Your Seer told 41 fortunes: +12% digestion, +£23").
- Automation unlocks: hire an apprentice to run your market stall, a butler to buy ingredients.
- Auto-battle for easy fights, with a setting for "stop on danger" (Mind low, boss, Mythical Creature).

## 9. Art direction (from the demo)

- Style **D · Noir, Coloured Cast** + **Pixel VFX**. Calm noir nights by default, weather as events.
- Next art steps:
  - Character creator (coat, hat, trims, hair, face).
  - Gear visible on sprites.
  - One unique VFX language per pathway.
  - A walk animation.
  - Enemy hit and death animations (fade → dissolve into fog).
  - District backdrops.

## 10. Next build steps (in order)

1. **Polish combat:**
   - Action-order bar (speed stat).
   - Status icons.
   - Enemy variety (4–6 types).
   - Front/back rows.
   - 1 real boss with phases.
2. **Run structure:** a city map with districts → events → fights, and rest/shop between.
3. **Digestion + advancement:** acting activities, then one Sequence 9 → 8 advancement with a ritual.
4. **Save system + idle timers.**
5. **Death → lineage screen → new character** with inheritance shop.
6. **Mercenaries and recruiting.**
7. **Then expand:** more pathways, Sequences 8–7, more districts, weather types.

> Note: this uses LotM names and pathways. That's fine for a free fan project. If you want to sell it later, the systems can stay and the pathways/lore get renamed to original ones.
