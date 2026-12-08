# Blend Check

*Is the fabric worth the price?* A Chrome extension, in progress, that grades clothing on whether its **fiber content is worth the price**. It reads the materials and price on a product page and compares them with what that price usually buys for that kind of garment.

- **Rule-based.** No AI, no account, no tracking. Everything runs in your browser.
- **Open rubric.** Every fiber rating and price band has a cited source, or is marked as a judgment call.

## Status

| Milestone | State |
|---|---|
| 0. Research | ✅ Done. See [`research/`](research/) |
| 1. Extension skeleton | ✅ Done. Click the icon: "product page" or "not a product page" |
| 2. Extraction | ✅ Done. Price and composition correct on 30/30 saved pages from 5 retailers |
| 3. Grading | ✅ Done. Matches all 30 hand-scored products in the rubric. Click the icon on a product page for a grade |
| 4. Sweaters end to end | ✅ Done. Name and popup design ([design/](design/)); "Graded as ▾" menu to fix a wrong category, remembered per product. 15 sweater pages in the test set |
| 5. All categories | ✅ Done. Right category on 110 of 117 saved pages (94.0%; target 85%) from 37 sites, all 18 categories. Answers in [`test/expected/categories.json`](test/expected/categories.json) |
| 6. Publish | Planned |

## Try it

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
| [`design/`](design/) | The chosen look, the icon source, and the design directions we didn't pick |
| [`spike/`](spike/) | Throwaway extraction prototype and its results on 84 live pages ([RESULTS.md](spike/RESULTS.md)) |

## Limits

The grade covers **fiber content for the price**, as labelled. It doesn't see construction, fit, fabric weight or durability. Independent lab tests find that price doesn't predict durability either.

## License

[MIT](LICENSE)
