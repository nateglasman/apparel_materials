/**
 * The popup: the small window that opens when the user clicks the toolbar icon.
 *
 * MV3 note: opening the popup counts as "invoking" the extension, so Chrome
 * grants the `activeTab` permission for the current tab until it navigates
 * away. That's what lets us read tab.url and inject a script without asking for
 * access to every site at install time.
 *
 * The popup is a normal web page (popup.html) that lives only while it's open.
 * It closes, and this script stops, as soon as the user clicks elsewhere.
 */
import type { ProductPageResult } from '../detect/product-page';

const $ = (id: string) => document.getElementById(id)!;

function show(state: 'yes' | 'no' | 'error', title: string, detail: string, signals?: ProductPageResult['signals']) {
  $('verdict').className = `verdict ${state}`;
  $('title').textContent = title;
  $('detail').textContent = detail;
  if (signals) {
    $('signals').textContent = Object.entries(signals)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    $('signals-box').hidden = false;
  }
}

async function main() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !tab.url || !/^https?:/.test(tab.url)) {
    // Chrome blocks extensions from chrome:// pages, the Web Store, and other
    // extensions' pages, so there is nothing to inspect there.
    show('error', "Can't check this page", 'Open a shop page in a normal tab and click the icon again.');
    return;
  }
  try {
    // 1. Put our detection code into the page (see src/content/inject.ts).
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['inject.js'] });
    // 2. Call it and get the result back. `func` is serialized and run in the
    //    page, so it can only use what's already there: the global set in step 1.
    const [injection] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => globalThis.__apparelMaterials?.run(),
    });
    const result = injection?.result as ProductPageResult | undefined;
    if (!result) throw new Error('No result from the page');
    show(
      result.isProductPage ? 'yes' : 'no',
      result.isProductPage ? 'Product page' : 'Not a product page',
      `${result.reason} (confidence: ${result.confidence})`,
      result.signals,
    );
  } catch (err) {
    // Typical causes: a PDF or a browser error page, or a site that blocks script injection.
    show('error', "Couldn't read this page", String(err instanceof Error ? err.message : err));
  }
}

void main();
