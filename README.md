# Mystery Juego

Version 1.0.1. The number is `GAMEVER` in `src/game/ui/main-menu.js`; each release has a matching git tag (`v1.0.1`).

Play: open `index.html` (the only file to upload). VFX gallery: `vfx-demo.html`. Move showcase: `art-lab.html`.

## Game source
Build after any change in `src/`: `python src/build.py`. Never edit `index.html` by hand.

- `src/game/`: all game code, by topic: `core`, `data`, `combat`, `pathways`, `regions`, `art`, `vfx`, `ui`
- `src/game/order.txt`: the order files are joined in. **Order matters**: later files wrap functions from earlier ones. Add new files here, just above `vfx/gallery.js`. The build stops if a file is unlisted or has a syntax error.
- `src/art-demo.html`: rendering engine. `src/battle-body.html`: page HTML and CSS

## Art Lab
Build: `python src/build_lab.py`, after `python src/build.py`. It plays every reworked move and never changes the game. A new move file goes in `FILES` in `build_lab.py`; the last pathway listed is shown first.

- `src/art-lab/current.json`, `players.json`: sprites read from `index.html` on every lab build.
- `src/game/vfx/rework/`: reworked move effects, used by both the game and the Art Lab. `engine.js` is the stage, `fool.js`, `fool-more.js`, `tyrant.js`, `visionary.js`, `door.js`, `error.js`, `red.js`, `sun.js`, `dark.js`, `giant.js`, `death.js`, `demoness.js`, `hermit.js`, `paragon.js`, `hanged.js`, `emperor.js` and `justiciar.js` the moves, `player-poses.js` poses the player's own character, `play.js` runs them in fights (list a move in `FXPLAY` to switch it on)
- In `order.txt`, a line starting with `!` is written into the page as it is
- `src/game/data/arsenal.js`: weapons, specials, mastery, armour. `src/game/art/weapons-held.js`: how each weapon looks (hand and icon). `src/game/vfx/arsenal.js`: how each one attacks. `src/game/vfx/weapon-showcase.js`: the Art Lab's Weapons tab (it opens `vfx-demo.html#weapons`, so keep both files in the same folder)
- `src/game/art/redraw/painter.js`: the drawing tools they use
- `src/game/art/redraw/aura.js`: the living auras of bosses and Seq 6+ enemies, one line per creature in `AURAS`

## Other
- `docs/`: roadmap, plans, ideas
- `backups/`: older versions, including `battle.pre-split.js` and the old `vNN.js` modules
