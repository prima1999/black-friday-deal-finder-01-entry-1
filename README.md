# black-friday-deal-finder-01-entry-1

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/prima1999/black-friday-deal-finder-01-entry-1/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/prima1999/black-friday-deal-finder-01-entry-1/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon is a Black Friday and Cyber Monday deal finder with 37 real deals checked by hand on Friday 27 November 2026 at Amazon, Best Buy, Walmart, Target and Samsung. Every card shows the product, store, sale price, usual price, discount worked out from those two prices, when the price was checked, where it was read, and an honest verdict — new low, strong price, routine sale or inflated sale — with the evidence in plain words. Search and filters by category, store, discount and verdict work live, deals sort by discount, saving or price, and products found at two stores are compared side by side with the cheaper one marked.

## Run it

```sh
node --version # 22.18 or later
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

Or build the hand-in output with the entry program:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The site is plain static files under `app/` — no build step, no network requests, no framework. `main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=0x-down&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
