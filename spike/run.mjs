// Spike harness: discover product URLs, then extract from each in (a) rendered Chrome and (b) raw HTML.
// node run.mjs discover | node run.mjs extract [filter]
import { chromium } from 'playwright';
import { parseHTML } from 'linkedom';
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { extractFromDocument } = require('./extract.js');
const R = '/Users/nateglasman/Documents/Projects/apparel_materials/research';
const FIBERS = JSON.parse(fs.readFileSync(`${R}/data/fibers.json`));
const CATS = JSON.parse(fs.readFileSync(`${R}/data/categories.json`));
const EXTRACT_SRC = fs.readFileSync(new URL('./extract.js', import.meta.url), 'utf8');
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const OUT = new URL('./out/', import.meta.url).pathname; fs.mkdirSync(OUT + 'text', { recursive: true });

const SHOPIFY_NEW = ['allbirds.com', 'buckmason.com', 'gymshark.com', 'aloyoga.com', 'bombas.com', 'vuoriclothing.com', 'marinelayer.com', 'kotn.com', 'cotopaxi.com', 'reigningchamp.com'];
const OTHER_NEW = [
  ['Uniqlo', 'https://www.uniqlo.com/us/en/search?q=sweater', /\/products\/E\d+/],
  ['H&M', 'https://www2.hm.com/en_us/search-results.html?q=sweater', /productpage\.\d+\.html/],
  ['Zara', 'https://www.zara.com/us/en/search?searchTerm=sweater&section=MAN', /-p\d+\.html/],
  ['Nordstrom', 'https://www.nordstrom.com/sr?keyword=mens%20sweater', /\/s\/[a-z0-9-]+\/\d+/],
  ["Macy's", 'https://www.macys.com/shop/featured/mens-sweater', /\/shop\/product\//],
  ['Lululemon', 'https://shop.lululemon.com/search?Ntt=running%20shorts', /\/p\/[a-z0-9-]+\/[A-Za-z0-9_]+/],
  ['Nike', 'https://www.nike.com/w?q=running%20shorts', /\/t\/[a-z0-9-]+\/[A-Z0-9-]+/],
  ['Abercrombie', 'https://www.abercrombie.com/shop/us/search?searchTerm=sweater', /\/shop\/us\/p\//],
  ['Madewell', 'https://www.madewell.com/search?q=sweater', /madewell\.com\/[a-z0-9-]+-[A-Z0-9]{5,}\.html|\/p\//],
  ['Patagonia', 'https://www.patagonia.com/search/?q=fleece', /\/product\/[a-z0-9-]+\/\d+\.html/],
  ['REI', 'https://www.rei.com/search?q=merino%20base%20layer', /\/product\/\d+\//],
  ["Levi's", 'https://www.levi.com/US/en_US/search/jeans', /\/p\/\d+/],
  ['Old Navy', 'https://oldnavy.gap.com/browse/search.do?searchText=sweater', /product\.do\?pid=\d+/],
  ["Kohl's", 'https://www.kohls.com/search.jsp?search=mens+sweater', /\/product\/prd-\d+/],
  ['Walmart', 'https://www.walmart.com/search?q=mens+sweater', /\/ip\/[^/]+\/\d+/],
  ["Lands' End", 'https://www.landsend.com/shop/mens-sweaters/-/N-fz3', /\/products\/[a-z0-9-]+\/id_\d+/],
  ['L.L.Bean', 'https://www.llbean.com/llb/search/?freeText=sweater', /\/llb\/shop\/\d+/],
  ['Everlane', 'https://www.everlane.com/collections/mens-sweaters', /\/products\/[a-z0-9-]+/],
  ['Banana Republic', 'https://bananarepublic.gap.com/browse/search.do?searchText=sweater', /product\.do\?pid=\d+/],
  ['Quince', 'https://www.quince.com/men/sweaters', /quince\.com\/(men|women)\/[a-z0-9-]+\?color=/],
];
const APPAREL = /sweater|cardigan|tee|t-shirt|shirt|jacket|coat|pant|short|legging|hoodie|sweatshirt|dress|skirt|jean|sock|polo|crew|vest|pullover|jogger|bra|top|tank|fleece/i;

async function browser() {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await b.newContext({ userAgent: UA, viewport: { width: 1366, height: 900 }, locale: 'en-US', timezoneId: 'America/New_York' });
  return { b, ctx };
}

async function discover() {
  const urls = [];
  const known = JSON.parse(fs.readFileSync(`${R}/notes/products.json`));
  for (const p of known) urls.push({ site: p.retailer, url: p.url, truth: { price: p.current_price, compareAt: p.original_price, composition: p.composition, category: p.suggested_category, pack: p.pack_size } });
  for (const d of SHOPIFY_NEW) {
    try {
      const r = await fetch(`https://${d.startsWith('www') ? d : 'www.' + d}/products.json?limit=60`, { headers: { 'user-agent': UA } });
      const j = await r.json();
      const picks = j.products.filter((p) => APPAREL.test(p.title + ' ' + p.product_type) && !/gift|card|bag|shoe|sneaker|hat|beanie/i.test(p.title + p.product_type));
      for (const p of [picks[0], picks[Math.floor(picks.length / 2)]].filter(Boolean)) urls.push({ site: d, url: `https://${new URL(r.url).host}/products/${p.handle}`, platform: 'shopify(new)' });
      console.log('ok', d, picks.length);
    } catch (e) { console.log('fail', d, e.message); }
  }
  const { b, ctx } = await browser();
  for (const [site, listUrl, re] of OTHER_NEW) {
    const page = await ctx.newPage();
    try {
      const resp = await page.goto(listUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(5000);
      const links = [...new Set((await page.$$eval('a[href]', (as) => as.map((a) => a.href))).filter((h) => re.test(h)))];
      const t = await page.title();
      console.log(site, resp?.status(), links.length, t.slice(0, 50));
      for (const l of links.slice(0, 2)) urls.push({ site, url: l, platform: 'other(new)' });
      if (!links.length) urls.push({ site, url: null, listUrl, discoverFail: `${resp?.status()} ${t.slice(0, 60)}` });
    } catch (e) { console.log(site, 'ERR', e.message.slice(0, 80)); urls.push({ site, url: null, listUrl, discoverFail: e.message.slice(0, 80) }); }
    await page.close();
  }
  await b.close();
  fs.writeFileSync(OUT + 'urls.json', JSON.stringify(urls, null, 1));
}

async function rendered(ctx, u) {
  const page = await ctx.newPage();
  const t0 = Date.now();
  try {
    const resp = await page.goto(u.url, { waitUntil: 'domcontentloaded', timeout: 35000 });
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const r = await page.evaluate(([src, F, C]) => { eval(src); return extractFromDocument(document, location.href, F, C); }, [EXTRACT_SRC + '\nglobalThis.extractFromDocument=extractFromDocument;', FIBERS, CATS]);
    r.status = resp?.status(); r.pageTitle = await page.title(); r.ms = Date.now() - t0;
    if (r.signals.shopify && /\/products\//.test(new URL(page.url()).pathname)) {
      r.shopifyJs = await page.evaluate(async () => { try { const j = await (await fetch(location.pathname.replace(/\/$/, '') + '.js')).json(); return { price: j.price / 100, compareAt: j.compare_at_price ? j.compare_at_price / 100 : null, type: j.type }; } catch (e) { return { error: String(e) }; } });
    }
    fs.writeFileSync(`${OUT}text/${u.idx}.txt`, await page.evaluate(() => document.body?.innerText || ''));
    return r;
  } catch (e) { return { error: e.message.slice(0, 120), ms: Date.now() - t0 }; }
  finally { await page.close(); }
}
async function raw(u) {
  try {
    const r = await fetch(u.url, { headers: { 'user-agent': UA, accept: 'text/html', 'accept-language': 'en-US' }, signal: AbortSignal.timeout(20000) });
    const html = await r.text();
    const { document } = parseHTML(html);
    const x = extractFromDocument(document, u.url, FIBERS, CATS); x.status = r.status; x.bytes = html.length; return x;
  } catch (e) { return { error: e.message.slice(0, 120) }; }
}

async function extract(filter) {
  const urls = JSON.parse(fs.readFileSync(OUT + 'urls.json')).map((u, idx) => ({ ...u, idx })).filter((u) => u.url && (!filter || u.site.toLowerCase().includes(filter.toLowerCase())));
  const { b, ctx } = await browser();
  const results = []; let i = 0;
  const worker = async () => { while (i < urls.length) { const u = urls[i++]; const [ren, rw] = await Promise.all([rendered(ctx, u), raw(u)]); results.push({ ...u, rendered: ren, raw: rw }); process.stdout.write('.'); } };
  await Promise.all([worker(), worker(), worker(), worker()]);
  await b.close();
  results.sort((a, b) => a.idx - b.idx);
  fs.writeFileSync(OUT + `results${filter ? '-' + filter : ''}.json`, JSON.stringify(results, null, 1));
  console.log('\ndone', results.length);
}
const [cmd, arg] = process.argv.slice(2);
if (cmd === 'discover') await discover(); else await extract(arg);
