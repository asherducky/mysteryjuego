# Draft: weapons, more to do, and formulas

**Decided and built (Dec 2026):** weapon mastery (one special per weapon, unlocked by use), new weapons and armour, expeditions, bounty board, home base, formulas from bosses, rogues and bounties. **Not doing:** formula fragments, commissions, refining, stronger gatherings. **Later:** weapon infusing. The rest below is the original draft.

## 1. Weapons

**What's wrong now.** Ten ordinary weapons share seven specials, most of them "a hit, plus a small chance of something". The Axe of Hurricane and Death Knell have no special at all. Weapon damage also stays flat, so by Sequence 6 the weapon hardly matters.

**The fix: every weapon gets three things.**
1. **A trait**: a rule that changes how you use the basic attack.
2. **Its own special**, built on that trait.
3. **A mastery move**, unlocked by using the weapon (about 40 hits). You pick which of the two sits in the slot.

| Weapon | Trait | Special | Mastery move |
|---|---|---|---|
| Walking Cane | **Poise:** a hit gives you 10% dodge until your next turn | **Trip:** 45% it loses a turn; certain if you dodged this round | **Gentleman's Riposte:** a stance; the next melee attack on you is parried and returned |
| Reinforced Cane | **Lead Head:** hits break Ward twice as fast | **Kneecap:** its next attack deals half | **Skull Crack:** ×2 against a foe that is winding up, and cancels it |
| Sword Cane | **Hidden Blade:** your first hit each fight always lands, for ×2 | **Draw and Cut:** heavy hit, then the blade is out: bleeds, but no more dodge | **Sheathe:** hide the blade again and reset the first hit |
| Hunting Knife | **Quick:** 30% chance to stab twice | **Hamstring:** Bleeding 3 and slower | **Gut:** tears out all the Bleeding left at once |
| Silver Dagger | **Silver:** ×1.5 against undead and spirits, and hurts Mind | **Pin the Shadow:** a spirit can't dodge or act for a round | **Last Rites:** finishes undead below 20% HP (not bosses) |
| Brass Knuckles | **Combo:** each hit in a row adds 15%; a miss resets it | **Uppercut:** spends the combo; 3 or more dazes | **Clinch:** hold one foe; you both only fight each other for 2 rounds |
| Cavalry Sabre | **Momentum:** more damage the more HP the foe has left | **Sweeping Cut:** hits all; the only sweep left on a blade | **Charge:** one heavy hit that also strikes the foe behind |
| Revolver | **Six rounds:** real ammo; the sixth shot is ×2 | **Fan the Hammer:** fire every bullet left | **Called Shot:** choose the arm (weaker), leg (slower) or head (riskier, ×2.5) |
| Heavy Revolver | **Kick:** four rounds, ignores half of armour | **Through and Through:** pierces two foes in a line | **Point Blank:** ×2 if that foe attacked you last round |
| Hunting Shotgun | **Two barrels:** hits hard, then a turn to reload | **Buckshot:** full damage split among all foes; one foe takes it all | **Warning Shot:** foes winding up flinch and lose it |
| Axe of Hurricane | **Storm-touched:** 15% numb, 5% lightning, 50% in a storm | **Hurricane Throw:** the axe circles back and hits twice | **Call Down:** next lightning is certain; it hurts you too |
| Death Knell | **Toll:** each hit on the same foe rings louder, +10% | **The Third Bell:** every third shot can't miss and always crits | **Slaughter:** heavy damage, but it costs you HP |

**New weapons:** Rifle (one slow, huge shot from the back), Whip (pulls a foe out of its turn order), Umbrella (guard that hides a pistol), Crossbow (pick the bolt: silver, fire, sleep), Grimoire (basic attack uses Spirit instead of Strength, for casters).

**Keeping them useful later**
- **Refine** a weapon at a smith with monster parts, +1 to +5. Each step raises its damage with your Sequence.
- **Infuse** it: an Artisan forges a spare Beyonder Characteristic into the weapon. It becomes a mystical item with one of that pathway's powers, and a drawback that comes with it. This gives duplicate Characteristics a use.
- Each weapon gets its own attack animation on the new effects engine.

## 2. More to do than rushing to Sequence 5

| Idea | What it is | Why play it | Size |
|---|---|---|---|
| **A. Case files** | Investigations: 3–5 steps of clues, people to question and choices, then a fight that changes with what you found. A few endings each. | Story, unique items, formulas | Large |
| **B. The Tarot gathering** | Once a week above the grey fog. Members trade formulas, ask favours and pass on secrets. You choose your card. | A steady goal and the best trade route | Medium |
| **C. Expeditions** | A chain of 5–8 rooms with no healing between them: fight, event, rest or treasure. You can leave with what you have at any door. | Repeatable, tests your whole party | Medium |
| **D. Bounty board** | Named rogue Beyonders with a pathway, a gimmick and a hideout. New ones each day. | Characteristics, money, revenge if you lose | Small |
| **E. Sealed Artifacts** | Find, contain and borrow dangerous objects. Each has rules you must keep or it turns on you. | Strong tools with a price | Medium |
| **F. Home base** | Buy a house in Backlund: a study, a workshop, a garden for ingredients, a room for each ally. | Something to spend money on | Medium |
| **G. Ally stories** | Each ally gets 3 personal quests; the last one unlocks a duo move. | Reason to keep your party | Medium |

**Slowing the rush a little:** each Sequence also asks for one pathway-specific advancement task (a Fool performs for a crowd, a Tyrant survives a storm at sea). One good scene each, not a grind.

**I'd build D, then C, then B.** D is quick and gives a use for the new weapons, C gives the game a repeatable heart, and B fixes formulas in a very Lord of the Mysteries way.

## 3. Formulas: less luck after Sequence 8

**What's wrong now.** The Backlund gathering has a 35% chance each restock (every 10 minutes) to sell one Sequence 7 or 6 formula your party needs. A pathway with its own group can earn formulas from orders. One without a group, such as Fool, mostly waits on that roll.

1. **A promise at the gathering.** Every restock without a formula you need adds 20% to the next chance, so you never wait more than about four.
2. **Commission it.** Pay a broker half up front. The formula arrives after 3 fights, guaranteed, for about 40% more than the normal price.
3. **Fragments.** Bosses and rogue Beyonders of your pathway drop torn pages. Three pages of the same formula complete it.
4. **Work it out.** With the Characteristic and one main ingredient in hand, study to fill in the rest. A failed try costs the ingredient and some Mind.
5. **Take it from someone.** The bounty board shows which rogue carries which formula, so you can hunt the one you need.
6. **A way in for every pathway.** Any pathway without a group gets one contact who teaches it, with trust and a task instead of luck. For the Fool: the Antigonus family notebook.
7. **Tarot trades** (needs idea B). Swap a formula you know for one you need.

**I'd build 1, 2 and 3 first.** They are small, and together they remove the wall at Sequence 8.
