# Farm Together 2: Crop Growth Time, Farm Level & Cost Finder

Static page. A filterable, sortable, searchable table of the 111 crops (CONFIRMED by a full parse of both source files, not a sample: `parse.py` reads each HTML file in full and regex-matches every `<article id="item-...">` card, finding 92 on page 1 and 19 on page 2, 111 total, matching the source page's own "92 of 111 items" counter and page 2's 19-item section): name, seasons, growth time (also parsed to minutes for sorting), farm level unlock, cost per plot, yields, and requirements. A "Planner" view picks a season and a farm level and lists every crop that can be planted, sorted by growth time, with cost per plot.

## Data

Parsed from `../source_page1.html` and `../source_page2.html` (bloxodes.com, "Farm Together 2 Crops", https://bloxodes.com/wiki/farm-together-2/crops and page 2, fetched 2026-12-05) via `../parse.py` into `../parsed.json`, then embedded in `data.js`.

One anomaly: Delightful Gift has no Yields field at all in the source (not even a dash placeholder) — its yields array is empty here rather than guessed. Nine event crops (Love Balloons, Golden Coins, Painted Eggs, Spring Dango, Strawberry Cake Slices, Dazzling Sparkler, Kitty Tinkerbells, Spooky Pumpkin, Surprising Gift) have no farm level requirement in the source (a dash on the wiki); they are treated as having no level requirement. Two of those (Kitty Tinkerbells, Surprising Gift) also have no cost-per-plot value. There is no sell price field in the source; none is invented here.

Compound growth times ("1 hour 15 minutes", "1 day 12 hours") are parsed to a total minute count for sorting; the original string is kept for display.

## Files

- `index.html` — the page (two views: All crops, Planner)
- `data.js` — the 111 crops' data (also usable from Node via `module.exports`)
- `test.js` — known-answer tests, run with `node test.js`

## Caveat

Single source. Verify in game.
