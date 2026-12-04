// Renders the icons to the PNG sizes Chrome wants (static/icons/icon-<n>.png).
// 16 and 32 px are the toolbar: design/icon-toolbar.svg, with no dark tile (it
// vanished on dark Chrome themes) and no check mark (it blurs at that size).
// 48 and 128 px (extensions page, store): design/icon.svg.
// Run after changing the icon: node scripts/make-icons.mjs
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const svg = readFileSync(new URL('../design/icon.svg', import.meta.url), 'utf8');
const small = readFileSync(new URL('../design/icon-toolbar.svg', import.meta.url), 'utf8');
const browser = await chromium.launch({ channel: 'chromium' });
const page = await browser.newPage();
for (const n of [16, 32, 48, 128]) {
  const src = (n <= 32 ? small : svg).replace('<svg ', `<svg width="${n}" height="${n}" `);
  await page.setViewportSize({ width: n, height: n });
  await page.setContent(`<body style="margin:0;background:transparent">${src}</body>`);
  await page.locator('svg').screenshot({ path: new URL(`../static/icons/icon-${n}.png`, import.meta.url).pathname, omitBackground: true });
}
await browser.close();
console.log('wrote static/icons/icon-{16,32,48,128}.png');
