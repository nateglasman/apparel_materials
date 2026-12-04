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
 * the global is still there.
 */
import { detectProductPage, type ProductPageResult } from '../detect/product-page';

declare global {
  // eslint-disable-next-line no-var
  var __apparelMaterials: { run: () => ProductPageResult } | undefined;
}

globalThis.__apparelMaterials = {
  run() {
    const result = detectProductPage(document, location.href);
    // Milestone 1's acceptance check: log the verdict to the page's console.
    console.log(
      `[apparel_materials] ${result.isProductPage ? 'product page' : 'not a product page'} (${result.confidence}): ${result.reason}`,
      result.signals,
    );
    return result;
  },
};
