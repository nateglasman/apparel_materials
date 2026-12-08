# Blend Check

*Is the fabric worth the price?* A Chrome extension that grades clothing on whether its **fiber content is worth the price**. Click its icon on a product page: it reads the materials and the price, and compares them with what that price usually buys for that kind of garment.

- **Rule-based.** No AI, no account, no tracking. Everything runs in your browser.
- **Open rubric.** Every fiber rating and price band has a cited source, or is marked as a judgment call.

## Install

- **Chrome Web Store:** *link coming after review.*
- **From source:** see [Develop](#develop) below.

## How the grade works

1. **What is it?** The product's title, breadcrumbs and address decide the kind of garment (18 categories: sweaters, jeans, socks, puffers…). Wrong guess? Change it under **Graded as ▾** in the popup.
2. **What's it made of?** The composition from the page ("80% wool, 20% nylon") gets a **material score** from 0 to 100, using fiber ratings for that category: cashmere is premium in a sweater, polyester is right in leggings, acrylic is a red flag in a $300 cardigan. Small allowances (a little elastane in jeans) are ignored, and a few honest quality words earn a bonus (Supima, Super 120s wool, a stated micron, selvedge denim).
3. **What should that price buy?** Each category has typical prices from budget to luxury, and the material score usually found at each. Above the premium price, the bar keeps rising, because past a point no fabric explains the price.
4. **The grade** is the gap between the two:

| | | |
|---|---|---|
| **A** Great value | **B** Good value | **C** Fair |
| **D** Poor value | **F** Overpriced | **✓** Right fiber (activewear, swimwear) |
| **?** Not enough information | **–** Not graded (shoes, kids', rain shells) | |

Sale prices are graded as shown, and the popup also gives the full-price grade. The full formula, with 30 real products worked by hand, is in [`research/rubric.md`](research/rubric.md).

## Privacy

Blend Check collects nothing. It runs only on the tab where you click its icon, reads that page inside your browser, and sends nothing anywhere: no servers, no analytics, no account. Details in [PRIVACY.md](PRIVACY.md).

## Limits

- **Fiber content for the price, as labelled.** It doesn't see construction, fit, fabric weight or durability. Independent lab tests find price doesn't predict durability either.
- **US dollars only.** Other currencies show "?".
- **Some pages hide the materials** until you click a tab, or load them in a way the extension can't read; then it says "?". A few sites block extensions from reading the page at all.
- **The category guess** is right on about 94% of tested pages. The **Graded as ▾** menu fixes the rest.
- **Brand claims are taken as written.** "Pima" or "Egyptian" earn nothing (most such claims fail lab tests); a mislabelled composition will be graded as labelled.

## Status

| Milestone | State |
|---|---|
| 0. Research | ✅ Done. See [`research/`](research/) |
| 1. Extension skeleton | ✅ Done. Click the icon: "product page" or "not a product page" |
| 2. Extraction | ✅ Done. Price and composition correct on 30/30 saved pages from 5 retailers |
| 3. Grading | ✅ Done. Matches all 30 hand-scored products in the rubric. Click the icon on a product page for a grade |
| 4. Sweaters end to end | ✅ Done. Name and popup design ([design/](design/)); "Graded as ▾" menu to fix a wrong category, remembered per product. 15 sweater pages in the test set |
| 5. All categories | ✅ Done. Right category on 110 of 117 saved pages (94.0%; target 85%) from 37 sites, all 18 categories. Answers in [`test/expected/categories.json`](test/expected/categories.json) |
| 6. Publish | In progress: store listing in [`store/`](store/) |

## Develop

You need [Node.js](https://nodejs.org) 20 or newer.

```sh
npm install
npm run build        # bundles into dist/
```

Then in Chrome:
1. Open `chrome://extensions` and turn on **Developer mode** (top right).
2. Click **Load unpacked** and choose the `dist/` folder.
3. Pin the extension (puzzle-piece icon → pin), open a product page and click the icon.

After changing the code, run `npm run build` again and click the reload ↻ icon on the extension's card in `chrome://extensions`.

| Command | What it does |
|---|---|
| `npm test` | Runs the tests against saved pages in `test/fixtures/` |
| `npm run typecheck` | Type-checks the TypeScript |
| `npm run watch` | Rebuilds on every save |
| `npm run package` | Builds and zips `dist/` for the Chrome Web Store (`release/blend-check-<version>.zip`) |
| `npm run fixture -- <name> <url>` | Saves a page as a test fixture |
| `npm run fixture:html -- <name> <file> <url>` | Same, from a page copied out of your own browser, for sites that block automated browsers (instructions at the top of `scripts/fixture-from-html.mjs`) |

The extension asks only for `activeTab` and `scripting`. It can read a page only after you click its icon there, and nothing leaves your browser.

## What's here

| Path | Contents |
|---|---|
| [`PRD.md`](PRD.md) | Product requirements |
| [`research/primer.md`](research/primer.md) | A plain-English primer on clothing materials |
| [`research/rubric.md`](research/rubric.md) | The grading formula, with 30 real products scored by hand |
| [`research/categories.md`](research/categories.md), [`fiber-matrix.md`](research/fiber-matrix.md), [`price-bands.md`](research/price-bands.md) | Categories, per-category fiber ratings, price tiers |
| [`research/technical-walkthrough.md`](research/technical-walkthrough.md) | How the extension will pull price, materials and category, scenario by scenario |
| [`research/data/`](research/data/) | Draft data files the extension will ship with |
| [`src/`](src/) | Extension source. Pure logic with tests: `detect/` (is this a product page?), `extract/` (price, materials, title), `categorize/`, `grade/`, and `pipeline.ts` joining them. Then `content/` (runs in the page on click) and `popup/` |
| [`test/expected/`](test/expected/) | What the tests expect: extraction results for the 30 saved pages, and the rubric's 30 hand-scored grades |
| [`static/`](static/) | `manifest.json` and the popup's HTML and CSS |
| [`test/fixtures/`](test/fixtures/) | Saved pages (gzipped, scripts and styles stripped) used by the tests |
| [`store/`](store/) | Chrome Web Store listing: text, permission and privacy answers, screenshots |
| [`design/`](design/) | The chosen look, the icon source, and the design directions we didn't pick |
| [`spike/`](spike/) | Throwaway extraction prototype and its results on 84 live pages ([RESULTS.md](spike/RESULTS.md)) |

## License

[MIT](LICENSE)
