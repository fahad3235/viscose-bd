# Viscose BD — ভিসকোস

Offline bilingual (English / বাংলা) guide to viscose (rayon) in Bangladesh:
regenerated cellulose from wood pulp, wet weakness, care, and the man-made
fibre (MMF) trade numbers — kept apart where sources disagree.

**Live:** https://fahad3235.github.io/viscose-bd/
**Repo:** https://github.com/fahad3235/viscose-bd
**Factory run:** #780 (2026-12-29, 11:00 Asia/Dhaka slot)

## Problem

Viscose is everywhere in Bangladeshi clothing and garment exports, yet it is
widely misunderstood: marketed as "artificial silk", confused with cotton and
polyester, ruined in hot washes, and discussed with MMF statistics whose
definitions differ between sources. This app explains the fibre honestly, in
both languages, with every fact source-labelled.

## Features

1. **Guide** — 8 source-labelled fact cards: what viscose is (xanthate process),
   1891/1905 history, wet-strength loss (30–50%, with the 50–60% trade claim
   kept apart), moisture regain 11–13%, Bangladesh MMF trade (~72% cotton
   BFTI/BGMEA vs EPB H1 FY2025-26 MMF $3.68B / 19.0% share — definitions kept
   apart), carbon-disulphide process concerns, care, and blends/uses.
2. **Family & look-alikes** — 9 searchable, favouritable cards: regular
   viscose, modal, lyocell, bamboo viscose, PV and viscose-cotton blends, and
   cotton / polyester / silk explicitly marked NOT viscose.
3. **Shrinkage planner** — finished length/width + your warp/weft shrinkage
   estimates + GSM → buy length, required fabric width, extra allowance,
   area and fabric weight. Validated inputs.
4. **Care checker** — fibre + wash temperature + tumble/wring choices →
   low/medium/high risk with reasons (general guidance; label wins).
5. **Wash log** — localStorage log (date, garment, temperature, note);
   future dates rejected; JSON export, strict import, typed-DELETE erase.
6. **Quiz** — 8 bilingual questions, persisted best score.
7. **EN/বাংলা toggle** persisted, Bengali digits in Bangla mode, zero network
   calls, responsive down to 390px.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend.
`js/core.js` holds data + pure logic and runs in both browser and Node;
`js/app.js` is the UI layer.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/viscose-bd.git
cd viscose-bd
# open index.html directly, or serve:
python3 -m http.server 8000
```

## Environment

No environment variables, no secrets, no API keys. All state is in
`localStorage` under the `viscosebd:` prefix.

## Testing

```bash
node tests/run-tests.js   # unit tests for core logic
node tests/smoke.mjs      # headless-Chromium smoke, 1280px + 390px
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment

Static site; deployed via GitHub Pages from `main` root.

## Limitations

- Planner outputs use your shrinkage estimates; test-wash a sample first.
- Care checker is general guidance, not a substitute for the garment label.
- MMF trade figures are as reported by the cited sources (checked
  2026-12-29); definitions differ between BFTI/BGMEA and EPB and are shown
  apart rather than merged.
- No live prices, no medical or environmental certification claims.

## Status

PUBLISHED_AND_VERIFIED (see ledger / TEST_RESULTS.md for the evidence of
this run; if the push approval was still pending at record time, the ledger
row carries BUILT_NOT_PUBLISHED until the commit and Pages check pass).
