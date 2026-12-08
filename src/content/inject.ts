/**
 * Runs inside the shopping page, injected by the popup when the user clicks the
 * toolbar icon.
 *
 * MV3 note: this is not a declared "content script" in manifest.json. Declared
 * content scripts run on every matching page automatically, which needs broad
 * host permissions and shows an install warning. Instead the popup injects this
 * file on demand with chrome.scripting.executeScript, which the `activeTab`
 * permission allows for the tab the user clicked on, and only then.
 *
 * It runs in Chrome's "isolated world": it sees the page's HTML (including
 * hidden text and JSON-LD) but not the page's own JavaScript variables.
 *
 * executeScript({ files }) can't easily return a value from a bundled file, so
 * this file only registers a function on globalThis. The popup then calls it in
 * a second executeScript({ func }) call. Both run in the same isolated world, so
 * the global is still there. run() returns a promise; Chrome waits for it.
 */
import { detectProductPage } from '../detect/product-page';
import type { ShopifyFeed } from '../extract/price';
import { gradePage, type PageReport } from '../pipeline';

declare global {
  // eslint-disable-next-line no-var
  var __apparelMaterials: { run: (chosen?: string | null) => Promise<PageReport> } | undefined;
}

/**
 * Shopify stores publish every product as JSON at /products/<handle>.js. It has
 * the price, the original (compare-at) price and the full description. It's on
 * the same site as the page, so no extra permission is needed.
 */
async function shopifyFeed(): Promise<(ShopifyFeed & { description?: string }) | null> {
  const m = location.pathname.match(/^(.*?\/products\/[^/?#]+)/);
  if (!m) return null;
  try {
    const res = await fetch(`${location.origin}${m[1]}.js`, { credentials: 'same-origin' });
    if (!res.ok) return null;
    return (await res.json()) as ShopifyFeed & { description?: string };
  } catch {
    return null;
  }
}

globalThis.__apparelMaterials = {
  /** `chosen`: a category the user picked in the popup, replacing our guess. */
  async run(chosen) {
    const detection = detectProductPage(document, location.href);
    const feed = detection.isProductPage && (detection.signals.shopify || /\/products\//.test(location.pathname)) ? await shopifyFeed() : null;
    const report = gradePage(document, location.href, feed, chosen);
    // Visible in the page's console (DevTools), for debugging.
    console.log('[apparel_materials]', report.grade?.grade ?? 'not a product page', report);
    return report;
  },
};
