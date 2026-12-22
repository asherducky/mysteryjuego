# Fast play
Runs the real game (`index.html`) with no screen. A fight takes milliseconds.

- `node tools/play.js table sensible 8`: win rates and rounds for every Sequence and pathway. `SEQ=7 node ...` does one Sequence.
- `node tools/play.js play <name> "<command>" "<command>" ...`: one game, kept in `tools/saves/<name>.json`. Several commands per call.

Commands: `new`, `status`, `places`, `look`, `page <town|craft|equip|party|people|quests|map|train|shop|apoth|bar|alley|arms|abil>`, `click <n>` (a link from the last page), `fight <place> [times] [careless|sensible|sharp]`, `train [minutes]`, `wait <minutes>`, `js <code>`.

"Played about N min" counts what a real player would spend: 5 seconds a turn, menu clicks, and mentor waits.
Training (stats) and digestion (which raises the stat caps) matter as much as the Sequence itself: a fresh, untrained Sequence 8 is weaker than its numbers suggest.
