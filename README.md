[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/kornztt/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/kornztt/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Deal Scout — Black Friday 2026

A static deal finder for Black Friday and Cyber Monday 2026: 27 real deals
from Amazon, Best Buy, Walmart and Target, each with its product, store,
store link, sale price, usual price, discount, check time and source — plus
an honest "is it really a deal" verdict on every one.

## How it works

- `app/deals.js` — the 27 deals. Every price was checked on 2026-11-27–29
  against the source named on each deal (a store announcement or a deals
  roundup that names the store). Nothing here was invented.
- `app/verdict.js` — one rule for the verdict: a reported all-time low is a
  NEW LOW, 40%+ off is STRONG PRICE, 20–39% is DECENT DEAL, under 20% is
  ROUTINE SALE.
- `app/filters.js` — search, category / store / discount filters, sorting.
- `app/render.js` — deal cards and the detail page.
- `app/thumbs/` — one self-drawn SVG illustration per deal (flat vector
  art made for this site, no photos or downloads), shown on each card and
  on the detail page so a deal is not text-only.
- `app/app.js` — wiring: controls, hash routes (`#/` and `#/deal/<id>`).
- `app/index.html`, `app/styles.css` — the page shell and its styling.
  System fonts only, no network requests, works on desktop and phone.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Or any static server with `app/` at its root.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the kit's vendored
`vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
