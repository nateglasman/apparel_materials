// Saves a page, as Chrome renders it, into test/fixtures/<name>.html.gz (gzipped:
// some pages embed megabytes of JSON). Read one with: gunzip -c <file> | less
// On Shopify product pages it also saves the store's product feed
// (/products/<handle>.js) as <name>.shopify.json, which is where the
// original (compare-at) price lives, and often the materials (in the description).
//
//   npm run fixture -- <name> <url> [<name> <url> ...]
//
// The saved file keeps what detection and extraction read: the page text,
// buttons, meta tags, JSON-LD and embedded JSON data. Stylesheets, executable
// scripts, SVG and images are stripped to keep fixtures small, and so the
// saved file never runs a site's code during tests.
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const args = process.argv.slice(2);
if (args.length < 2 || args.length % 2) {
  console.error('usage: npm run fixture -- <name> <url> [<name> <url> ...]');
  process.exit(1);
}
mkdirSync('test/fixtures', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, locale: 'en-US' });

for (let i = 0; i < args.length; i += 2) {
  const [name, url] = [args[i], args[i + 1]];
  const page = await context.newPage();
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(2000);
    const html = await page.evaluate(() => {
      const doc = document.documentElement.cloneNode(true);
      // Also keep inline scripts holding structured compositions ("percentage" near "material"): see structuredCompositionText.
      const keepScript = (s) => /ld\+json|application\/json/.test(s.type) || s.id === '__NEXT_DATA__' || (!s.src && /percent/i.test(s.textContent) && /material|fib(er|re)|composition/i.test(s.textContent));
      doc.querySelectorAll('script').forEach((s) => { if (!keepScript(s)) s.remove(); });
      doc.querySelectorAll('style, link[rel="stylesheet"], link[rel="preload"], svg, img, picture, video, iframe, noscript').forEach((n) => n.remove());
      doc.querySelectorAll('*').forEach((el) => { el.removeAttribute('style'); el.removeAttribute('srcset'); });
      return '<!doctype html>\n' + doc.outerHTML;
    });
    const header = `<!-- fixture: ${name}\n     url: ${page.url()}\n     saved: ${new Date().toISOString().slice(0, 10)}, HTTP ${response?.status()}, title: ${(await page.title()).replace(/--/g, '-')} -->\n`;
    writeFileSync(`test/fixtures/${name}.html.gz`, gzipSync(header + html, { level: 9 }));
    const feed = await page.evaluate(async () => {
      const isShopify = !!document.querySelector('link[href*="cdn.shopify.com"], script[src*="cdn.shopify.com"], link[href*="/cdn/shop/"], script[src*="/cdn/shop/"]');
      if (!isShopify || !/\/products\//.test(location.pathname)) return null;
      try { return await (await fetch(location.pathname.replace(/\/$/, '') + '.js')).json(); } catch { return null; }
    });
    if (feed) writeFileSync(`test/fixtures/${name}.shopify.json`, JSON.stringify({ title: feed.title, type: feed.type, description: feed.description, price: feed.price, compare_at_price: feed.compare_at_price, variants: feed.variants?.map((v) => ({ id: v.id, title: v.title, price: v.price, compare_at_price: v.compare_at_price })) }, null, 1));
    console.log(`saved ${name} (${(html.length / 1024).toFixed(0)} KB, HTTP ${response?.status()}) ${await page.title()}`);
  } catch (err) {
    console.log(`FAILED ${name}: ${err.message.split('\n')[0]}`);
  } finally {
    await page.close();
  }
}
await browser.close();
