# Plan: new scaling, and bots that play the game

Status: built (Dec 22, 2026). The sections below "What was built" are the original plan.

## What was built
- The table lives in `src/game/core/scaling.js`. Armour kept flat HP and stats and is gated by Sequence instead of becoming a percentage; accessories give percentages.
- Final numbers, sensible bot. HP is a typical pathway with armour on. Ordinary fight: one foe of your own Sequence. Boss: a digested party of 3. Small samples, so read them as roughly right.

| | HP fresh / full | Ordinary fight, fresh | Digested | One Sequence up | Boss win rate |
|---|---|---|---|---|---|
| Mundane | 10 / 18 | 75% | 100% | varies (few fights) | - |
| Seq 9 | 24 / 33 | 81% | 98% | 19% | - |
| Seq 8 | 71 / 85 | 99% | 100% | 20% | 69% in 13 rounds |
| Seq 7 | 172 / 205 | 99% | 100% | 25% | 95% in 11 |
| Seq 6 | 392 / 462 | 100% | 100% | 38% | 78% in 13 |
| Seq 5 | 890 / 1,099 | 100% | 100% | - | 54% in 13 |

- Real places send 2 or 3 foes at once, so going alone there is far harder than this table: about 15% fresh and 50 to 70% digested at Seq 7 to 5, measured before the last fixes.
- Careless play (random moves) wins 28% of Seq 6 boss fights.

### What the three players found, and what changed
- **The first potion was a wall.** The careful player was still mundane after 154 minutes; the rushing one reached Seq 9 at 198. Now: first formula and ingredients cost about a fifth until someone is a Beyonder, street fights pay more, a group that teaches a Seq 9 formula also gives its hardest ingredient, Darkness Bats and Gem Worms appear in Tingen, and defeat takes 10% (never your last pound).
- **Door killed Seq 6 foes in one move.** Transcribe counted your Sequence power twice. Fixed.
- **Slow pathways** (Paragon, Hanged Man, Justiciar, Twilight Giant, Error) hit harder.
- **Seq 5 beasts in Seq 6 places** are now a rare meeting.
- **Leaving a group** asks twice.

### Still to watch
- Seq 7 bosses may now be a little easy.
- Nobody has yet played naturally from mundane to Seq 7 on the new numbers.


## Where the numbers are now
Measured in the game: middle value over all 16 pathways, stats at 70% of their cap, no armour, one ordinary foe of the same Sequence. This is a quick sample, not a full balance test.

| | Your HP now | Your target | Best skill now | Foe HP now | Foe attack now | Boss HP now |
|---|---|---|---|---|---|---|
| Mundane | 19 | 10-15 | 7 (weapon) | 28 | 6 | - |
| Seq 9 | 35 | 20-35 | 18 | 31 | 7 | - |
| Seq 8 | 56 | 50-70 | 34 | 77 | 18 | 192 |
| Seq 7 | 117 | 120-160 | 70 | 230 | 32 | 552 |
| Seq 6 | 234 | 300-400 | 139 | 576 | 74 | 2,240 |
| Seq 5 | 396 | 700-1,000 | 256 | 774 | 114 | 4,730 |

- Seq 9 to 7 are already close. Mundane is too sturdy, and Seq 6 and 5 fall behind.
- Foes grow unevenly. An ordinary Seq 6 foe has 2.5x your HP, a Seq 9 foe about the same as you.

## The new curve
Each Sequence is about 2.3x the last. The low end of a range is a freshly drunk potion, the high end is fully digested, so digesting is something you can feel.

| | Your HP | Ordinary foe HP | Your good skill | Foe hit | Boss HP (party of 3) |
|---|---|---|---|---|---|
| Mundane | 10-15 | 12 | 4 | 2-3 | - |
| Seq 9 | 20-35 | 28 | 9 | 5-6 | 150 |
| Seq 8 | 50-70 | 60 | 20 | 12 | 330 |
| Seq 7 | 120-160 | 140 | 45 | 28 | 770 |
| Seq 6 | 300-400 | 350 | 115 | 70 | 1,900 |
| Seq 5 | 700-1,000 | 850 | 280 | 170 | 4,700 |
| Seq 4 (later) | 5,600-8,000 | | x8 on everything | | |

Rules behind the table (starting guesses, the bots will correct them):
- **Ordinary foe:** 3 good hits to kill, and 5 of its hits to kill you.
- **Elite:** twice the HP, hits 1.3x.
- **Boss:** about 8 rounds for a party of 3. Its big move takes about 40% of your HP, and you can see it coming.
- **Mind** follows the same curve. Foes keep leaning toward HP or Mind.
- **Pathway roles:** Vanguards up to +30% HP, fragile pathways down to -15%.
- **One Sequence up** is a real danger, and two up means run. HP and damage both grow, so a foe one Sequence above is already about 5x harder. The extra "Outclassed" modifier can go.

## What has to change with it
- **Armour:** a Chain Shirt gives +18 HP, more than a whole mundane person will have, and it is then multiplied by your Sequence. Armour becomes a percentage (light +5%, heavy +20%).
- **Bandages, salts, candles:** flat today (+14 HP). They become a share of your maximum.
- **HP costs** (Flesh Bomb 8, Graze 6): also a share.
- **Moves with many hits:** your stat bonus is added in full to every hit, and some moves already carry hand-made corrections for it. The bonus gets split across the hits, so those corrections go.
- **Mercenaries:** 8-12 HP, still ordinary people.
- **Saves:** HP is worked out from stats, so old saves should carry over. Check one.

## The bots
Scripts that play the real game code with no graphics. They run on this computer, and only a short table needs reading, so they are cheap on usage.

1. **Fight bot.** Every pathway against every foe and boss of its Sequence, solo and as a party. Reports win rate, rounds, HP left and which moves are never worth using.
2. **Playthrough bot.** New character to Seq 5: picks fights, buys, brews, digests, recruits, advances. Reports fights per Sequence, deaths, money, and where it gets stuck.

Three players each: **Careless** (random moves), **Sensible** (heals when low, uses combos), **Sharp** (always the best move it can find). The gap between Careless and Sharp shows whether thinking matters.

Targets for the Sensible bot:

| | Win rate | Length |
|---|---|---|
| Ordinary fight, same Sequence | 85-95% | 3-5 rounds |
| Early mundane fight | 65-75% | 3-5 rounds |
| Boss, first try | 40-60% | 7-10 rounds |
| Foes one Sequence up | 15-30% | - |
| Strongest and weakest pathway | within 15 points of each other | - |

What bots can't tell us: whether it is fun, or whether a fight feels fair. They also play worse than a person, so your own runs have the last word.

## Order of work
1. [ ] **Fight bot first**, on today's numbers, for a "before" table.
2. [ ] **New curve:** one table in one file that sets HP, Mind and damage for you and every foe.
3. [ ] **Clean-up:** armour, items, HP costs, split stat bonus.
4. [ ] **Run the fight bot,** fix the worst outliers, run again. At most 3 passes.
5. [ ] **Playthrough bot:** fix stuck points, money and digestion pace.
6. [ ] **You play** from mundane to Seq 7 and say what feels off.
7. [ ] Seq 4 uses the same table when it arrives.
