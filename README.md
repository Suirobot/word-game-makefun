# word-game-makefun

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Suirobot/word-game-makefun/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Suirobot/word-game-makefun/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Anagram Vault** — a word game where the vault does not want your dynamite, it wants your vocabulary. Each of 3 vaults (Bronze SCARLET, Silver PAINTER, Gold GARDENS) hands you 7 letter tiles and a target score with 90 seconds on the clock. Type or click tiles to build real words of 3+ letters and press Enter to bank them: longer words pay more (3=10, 4=20, 5=35, 6=55), a full 7-letter word pays 80 plus a +50 jackpot and +10 seconds, and back-to-back valid words add a +5 streak bonus. Reach the target before time runs out to crack the vault; crack all three to win, fall short and the vault seals shut. The game is plain static files under `game/` — no build step, no network — with its rules and controls on its own start screen. `main.ts` hands the game in: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 in a desktop browser and click "Start cracking"
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=dtmbvfy0&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
