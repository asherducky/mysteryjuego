# Mystery Juego

Play: open `index.html` (the only file to upload). VFX gallery: `vfx-demo.html`. Sprite tests: `art-lab.html`.

## Game source
Build after any change in `src/`: `python src/build.py`. Never edit `index.html` by hand.

- `src/game/`: all game code, by topic: `core`, `data`, `combat`, `pathways`, `regions`, `art`, `vfx`, `ui`
- `src/game/order.txt`: the order files are joined in. **Order matters**: later files wrap functions from earlier ones. Add new files here, just above `vfx/gallery.js`. The build stops if a file is unlisted or has a syntax error.
- `src/art-demo.html`: rendering engine. `src/battle-body.html`: page HTML and CSS

## Art Lab
Build: `python src/build_lab.py`. Add `--refresh` to re-read the current sprites from `index.html`. It never changes the game.

- `src/art-lab/sprites/`: drafts waiting for approval, one file per body. Once approved, move the file to `src/game/art/redraw/` and list it in `order.txt` above `install.js`. The Art Lab shows both folders
- `src/art-lab/current.json`: the old sprites, kept for comparison. Don't use `--refresh` unless you want to replace them
- `src/game/vfx/rework/`: reworked move effects, used by both the game and the Art Lab. `engine.js` is the stage, `fool.js`, `fool-more.js`, `tyrant.js` and `visionary.js` the moves, `player-poses.js` poses the player's own character, `play.js` runs them in fights (list a move in `FXPLAY` to switch it on)
- In `order.txt`, a line starting with `!` is written into the page as it is
- `src/game/art/redraw/painter.js`: the drawing tools they use
- `src/game/art/redraw/aura.js`: the living auras of bosses and Seq 6+ enemies, one line per creature in `AURAS`

## Other
- `docs/`: roadmap, plans, ideas
- `backups/`: older versions, including `battle.pre-split.js` and the old `vNN.js` modules
