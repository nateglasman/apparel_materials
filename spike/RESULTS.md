# Extraction spike: can rules alone pull price, materials and category?

Run on 2026-12-03. This is throwaway prototype code, not the extension. **No AI is involved**: everything is JSON parsing, text patterns and the keyword lists in `research/data/`.

## Method

- `extract.js` is plain DOM code, written the way a content script would be.
- `run.mjs` drives headless Chrome (Playwright) and runs `extract.js` two ways:
  - **rendered**: inside the fully loaded page, which is what the extension will see
  - **raw**: on the HTML the server sends, before any JavaScript runs
- `score.mjs` compares the results with the 54 products hand-recorded in `research/notes/products.json`.
- 30 more pages from new sites were checked by hand against each page's text.

## Results

**54 known products** (14 retailers: Shopify, large custom sites, Target, Amazon):

| | Rendered page | Raw HTML |
|---|---|---|
| Composition correct | **54 / 54**: 48 exact matches, 4 correctly "none listed", and 2 found where the earlier research had found none | 31 / 54 |
| Price correct | 47 / 50 with a known price. The misses are Target ×4, which half-rendered under automation, and Quince's per-variant price | 44 / 50 |
| Product page detected | 49 / 54. Amazon and Target lack the usual signals | 49 / 54 |
| Category correct, title only | 44 / 54 | — |

**30 pages from new sites.** Nine of these sites had pages that loaded: Zara, Abercrombie, Nordstrom, Madewell, Old Navy, Kotn, Cotopaxi, Marine Layer and Reigning Champ. All of their compositions and prices were correct when checked against the page text. Allbirds and an Alo sock list no composition anywhere, so "?" is right for them.

**Not testable by automation.** These sites blocked headless Chrome or sent a captcha: Uniqlo, H&M, Macy's, Lululemon, REI, Levi's, Kohl's, Walmart and Lands' End. Nike and Patagonia didn't render product links, and L.L.Bean's 2 "pages" turned out to be its own help and privacy pages, so they aren't counted. Bot shields target automated browsers, not real shoppers, so this doesn't predict how the extension will do. Test those sites with `console-test.js` in your own Chrome.

## What the rendered vs raw gap means

Waiting for the page to finish loading matters most for composition: 54 vs 31. The extension runs in the loaded page, so it gets the better column for free. A server-side scraper would not.

## Bugs found and fixed during the spike

- Part labels after the composition ("…22% polyester Shell. 100% polyester lining.") and numbered labels ("Lining 2:") merged two parts into one.
- "Ionic+® Silver" failed to match because of the `+`.
- A prose claim ("made from 100% recycled polyester") beat the real spec list. Candidates are now ranked: labelled spec lines first, prose last.
- When variant prices differ, the price shown on the page should win over the lowest variant price. Quince still misses this, because its displayed price isn't in a "price"-classed element.

## Still to fix before milestone 2

1. **Amazon needs a small adapter.** The title came from a hidden accessibility heading, and the price only appears after a size is picked.
2. **Category keywords:** add "crewneck" and "short". Treat "down … jacket" as a puffer. Use breadcrumbs and URLs as signals; only the title is used today. Faherty "All Day Trunk" landed in underwear instead of swimwear.
3. **Visible-price parsing:** Abercrombie's "Was $65, now $39" was read backwards. The structured data was right, so the final price was too.
4. **Composition by colour:** Mack Weldon lists "Heathers: …" and "Solids: …" separately. Pick the one matching the selected colour.
5. **Target:** confirm the price in a real browser with `console-test.js`.

## Files

- `extract.js`: the extractor
- `run.mjs`: `node run.mjs discover`, then `node run.mjs extract`
- `score.mjs`: scoring against the known products
- `results.json`: full output per page, both modes
- `console-test.js`: paste into the Chrome console on any product page
