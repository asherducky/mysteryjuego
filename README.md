# Beyond the Fog

Play: open `index.html`. VFX gallery: `vfx-demo.html`.

Build (after any change in `src/`): `python src/build.py`

- `src/art-demo.html`: rendering engine (sprites, particles, canvas)
- `src/battle-body.html`: page HTML and CSS
- `src/battle.js`: all game logic (the only JS file the build reads)
- `src/modules/`: readable copies of each update's code, already merged into battle.js
- `docs/`: roadmap, plans, ideas
- `backups/`: older versions of battle.js
