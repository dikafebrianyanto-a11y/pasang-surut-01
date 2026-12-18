# pasang-surut-01

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/dikafebrianyanto-a11y/pasang-surut-01/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/dikafebrianyanto-a11y/pasang-surut-01/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Pasang Surut — Penjaga Mercusuar**: a campaign deckbuilder card game. Sail 12 branching
ports, build and upgrade a deck of 22 tide cards, collect 12 relics, shop, rest, gamble on
events, beat elites, and relight the lighthouse before the Leviathan arrives.

The core mechanic is **Pasang** (the tide, 0–5), which rises every turn: wave cards hit
harder at high tide, shell cards guard better at low tide, and burst cards drain the whole
tide for one huge effect. Enemy intents are always readable, so every turn is a planning
decision. Win and loss screens close the run with a score breakdown and an S–C grade.

## Run it

```sh
# play in a desktop browser (static files, no network, no build step)
open game/index.html

# or hand the entry in exactly like the grader does (Node 22+)
OUTPUT_DIR=/tmp/pasang-out node main.ts
```

Controls: click cards or press `1`–`9`, end the turn with the button or `Space`.

## What's inside

- `game/index.html` — the whole game: title, campaign map, battles, shop, rest,
  events, treasure, deck viewer, win/loss screens, WebAudio sound, keyboard play.
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
- `vendor/makefun-game.ts` — the make.fun kit file, unchanged.
- `screenshots/` — 4 real renders: title, elite battle at high tide, campaign map, victory grade.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
