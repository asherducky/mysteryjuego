# Mystery Juego

Play: open `index.html` (the only file to upload). VFX gallery: `vfx-demo.html`. Sprite tests: `art-lab.html`.

## Game source
Build after any change in `src/`: `python src/build.py`. Never edit `index.html` by hand.

- `src/game/`: all game code, by topic: `core`, `data`, `combat`, `pathways`, `regions`, `art`, `vfx`, `ui`
- `src/game/order.txt`: the order files are joined in. **Order matters**: later files wrap functions from earlier ones. Add new files here, just above `vfx/gallery.js`. The build stops if a file is unlisted or has a syntax error.
- `src/art-demo.html`: rendering engine. `src/battle-body.html`: page HTML and CSS

## Art Lab
Build: `python src/build_lab.py`. Add `--refresh` to re-read the current sprites from `index.html`. It never changes the game.

- `src/art-lab/sprites/`: one file per body shared by similar creatures (`idle` and `attack` poses)
- `src/art-lab/vfx/`: reworked move effects (`engine.js` plus one file per pathway)
- `src/art-lab/painter.js`: the drawing tools they use

## Other
- `docs/`: roadmap, plans, ideas
- `backups/`: older versions, including `battle.pre-split.js` and the old `vNN.js` modules
