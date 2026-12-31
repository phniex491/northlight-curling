# Northlight Curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/phniex491/northlight-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/phniex491/northlight-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

Entry for the make.fun bounty "Make the best curling game" (`best-curling-game-20261228-2125`).

An original top-down curling game in one self-contained HTML file — no network, no external assets, all sound synthesized with WebAudio.

## Play

Open `game/index.html` in a desktop browser. Mouse aims (dotted line predicts curl, dashed circle marks the resting spot); hold mouse/space to charge, release to throw; Q/E or wheel sets curl; hold while sliding to sweep. 6 stones per team per end against a CPU that draws, guards and takes out (3 difficulties); hammer, hog-line and out-of-bounds removal, closest-stone scoring, blank ends keep the hammer.

## Entry program

`node main.ts` (Node 22+) copies `game/` and `screenshots/` to the output directory and writes `dossier.json` via the kit's `vendor/makefun-game.ts`.
