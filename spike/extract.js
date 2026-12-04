// Rule-only extractor prototype. Pure DOM code: runs inside a page (like a content
// script) or against a linkedom document. No AI, no network except Shopify's own .js feed.
// Usage: extractFromDocument(document, location.href, fibersJson, categoriesJson)
function extractFromDocument(doc, url, FIBERS, CATS) {
  const out = { url, signals: {}, price: null, compareAt: null, currency: null, title: null,
    compositions: [], composition: null, category: null, notes: [] };

  // ---------- 1. structured data ----------
  const ld = [];
  for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try { const j = JSON.parse(s.textContent); ld.push(...[].concat(j['@graph'] || j)); } catch { out.notes.push('bad JSON-LD'); }
  }
  const flat = [];
  const walk = (o) => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(walk); flat.push(o); for (const k in o) if (typeof o[k] === 'object') walk(o[k]); };
  walk(ld);
  const typeOf = (o) => [].concat(o['@type'] || []).join(',');
  const products = flat.filter((o) => /(^|,)(Product|ProductGroup)(,|$)/.test(typeOf(o)));
  const topProduct = ld.find((o) => /(^|,)(Product|ProductGroup)(,|$)/.test(typeOf(o))) || products[0];
  const meta = (p) => doc.querySelector(`meta[property="${p}"],meta[name="${p}"]`)?.getAttribute('content');
  const html = doc.documentElement.outerHTML;
  out.signals = {
    jsonLdProduct: !!topProduct,
    jsonLdTypes: [...new Set(ld.map(typeOf))].join(' '),
    ogType: meta('og:type') || null,
    shopify: /cdn\.shopify\.com|Shopify\.shop|\/cdn\/shop\//.test(html),
    nextData: !!doc.getElementById('__NEXT_DATA__'),
    itemList: ld.some((o) => /ItemList|CollectionPage/.test(typeOf(o))),
  };
  out.signals.isPDP = (out.signals.jsonLdProduct && !out.signals.itemList) || out.signals.ogType === 'product';

  // ---------- 2. title ----------
  const deco = (s) => s.replace(/&#(\d+);/g, (_, d) => String.fromCharCode(+d)).replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  out.title = deco(topProduct?.name || meta('og:title') || doc.querySelector('h1')?.textContent || '').trim().replace(/\s+/g, ' ');

  // ---------- 3. price ----------
  const offersOf = (p) => {
    const o = [];
    const add = (x) => { if (!x) return; for (const y of [].concat(x)) { o.push(y); if (y.offers) add(y.offers); } };
    add(p?.offers); for (const v of [].concat(p?.hasVariant || [])) add(v.offers);
    return o;
  };
  const offers = offersOf(topProduct);
  const prices = [];
  for (const o of offers) {
    const pr = o.price ?? o.lowPrice ?? o.priceSpecification?.price ?? [].concat(o.priceSpecification || []).find((s) => !s.priceType)?.price;
    if (pr != null && !isNaN(+pr) && +pr > 0) prices.push(+pr);
    out.currency ||= o.priceCurrency || o.priceSpecification?.priceCurrency || [].concat(o.priceSpecification || [])[0]?.priceCurrency;
    for (const s of [].concat(o.priceSpecification || [])) if (/Strikethrough|ListPrice/.test(s.priceType || '')) out.compareAt = +s.price;
  }
  if (prices.length) { out.price = Math.min(...prices); out.priceSource = 'json-ld'; if (new Set(prices).size > 1) out.notes.push(`variant prices ${Math.min(...prices)}–${Math.max(...prices)}`); }
  if (out.price == null) {
    const m = meta('product:price:amount') || meta('og:price:amount') || doc.querySelector('[itemprop=price]')?.getAttribute('content');
    if (m && +m > 0) { out.price = +m; out.priceSource = 'meta'; out.currency ||= meta('product:price:currency') || meta('og:price:currency'); }
  }
  // DOM price: elements whose class/id/data-test mentions price, near the top of the product area
  const money = /(?:US)?\$\s?(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/;
  const priceEls = [...doc.querySelectorAll('[class*="price" i],[id*="price" i],[data-test*="price" i],[data-testid*="price" i],[itemprop="price"]')]
    .filter((e) => !e.closest('[class*="recommend" i],[class*="carousel" i],[class*="upsell" i],[class*="related" i],footer,nav,header'));
  const struck = (e) => !!e.closest('s,del,strike,[class*="strike" i],[class*="was" i],[class*="compare" i],[class*="original" i],[class*="regular" i],[class*="crossed" i],[class*="list-price" i]');
  let domCurrent = null, domWas = null;
  for (const e of priceEls) {
    const t = (e.textContent || '').trim();
    if (t.length > 80 || /payments? of|installments?|or 4|afterpay|klarna|off\b|save/i.test(t)) continue;
    const m = t.match(money); if (!m) continue;
    const v = +m[1].replace(/,/g, '');
    if (struck(e) || /\b(was|reg\.?|compare at|orig\.?)\b/i.test(t)) domWas ??= v; else domCurrent ??= v;
  }
  if (out.price == null && domCurrent != null) { out.price = domCurrent; out.priceSource = 'dom'; out.currency ||= 'USD?'; }
  if (domWas != null && out.compareAt == null && out.price != null && domWas > out.price) { out.compareAt = domWas; out.compareSource = 'dom'; }
  out.domPrice = domCurrent;
  if (out.priceSource === 'json-ld' && prices.length && new Set(prices).size > 1 && domCurrent != null && prices.includes(domCurrent)) { out.price = domCurrent; out.priceSource = 'json-ld+dom'; }

  // ---------- 4. composition ----------
  const syn = [];
  for (const [key, f] of Object.entries(FIBERS)) if (!key.startsWith('_')) for (const s of f.synonyms || []) syn.push([s.toLowerCase(), key]);
  syn.sort((a, b) => b[0].length - a[0].length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const fiberAlt = syn.map(([s]) => esc(s)).join('|');
  const lookup = Object.fromEntries(syn);
  const mod = "(?:[A-Za-z®™©+'\\-]+\\s+){0,4}?"; // up to 4 modifier words: "Recycled", "RWS Extrafine", "TENCEL™"
  // A = "80% Organic Cotton" ; B = "Cotton 80%"
  const reA = new RegExp(`(\\d{1,3}(?:[.,]\\d+)?)\\s?%\\s*${mod}(${fiberAlt})(?![a-z])`, 'gi');
  const reB = new RegExp(`(?<![a-z])(${fiberAlt})\\s*:?\\s*(\\d{1,3}(?:[.,]\\d+)?)\\s?%`, 'gi');
  const PART = /(shell|outer(?:\s*shell)?|body|main(?:\s*(?:body|fabric|material))?|self|face|lining|body lining|sleeve lining|pocketing|pocket lining|rib(?:bing)?|trim|contrast|fill(?:ing)?|insulation|padding|filling|yoke|back|front|cup lining|gusset|mesh|interior|exterior|fabric|material|composition|content)\s*[:\-–]?\s*$/i;

  // text sources, best first: labelled detail sections in the product area -> whole page minus noise -> JSON blobs
  const NOISE = 'header,nav,footer,script,style,noscript,[class*="review" i],[id*="review" i],[class*="recommend" i],[class*="also-like" i],[class*="you-may" i],[class*="upsell" i],[class*="cross-sell" i],[class*="related" i],[class*="carousel" i],[class*="recently" i],[class*="cookie" i],[class*="newsletter" i],[aria-label*="review" i]';
  const textOf = (root) => {
    const c = root.cloneNode(true);
    for (const n of c.querySelectorAll(NOISE)) n.remove();
    // add separators between block elements so "Cotton" and "100%" in different cells don't glue wrongly
    for (const n of c.querySelectorAll('li,p,div,br,td,th,dd,dt,h1,h2,h3,h4,h5,span')) n.append?.(doc.createTextNode(' ¦ '));
    return (c.textContent || '').replace(/[ \t\r\n]+/g, ' ');
  };
  const sources = [];
  if (doc.body) sources.push(['page text', textOf(doc.body)]);
  for (const p of products) for (const k of ['material', 'description']) if (typeof p[k] === 'string') sources.push([`json-ld ${k}`, p[k].replace(/<[^>]+>/g, ' ')]);
  for (const p of products) for (const ap of [].concat(p.additionalProperty || [])) if (ap?.value) sources.push(['json-ld additionalProperty', `${ap.name}: ${ap.value}`]);
  const nd = doc.getElementById('__NEXT_DATA__'); if (nd) sources.push(['__NEXT_DATA__', nd.textContent.replace(/\\u0025/g, '%').replace(/\\n|\\"/g, ' ')]);

  const parseText = (text, src) => {
    const hits = [];
    for (const m of text.matchAll(reA)) hits.push({ i: m.index, end: m.index + m[0].length, pct: +m[1].replace(',', '.'), fiber: lookup[m[2].toLowerCase()], raw: m[0] });
    for (const m of text.matchAll(reB)) if (!hits.some((h) => m.index < h.end && m.index + m[0].length > h.i)) hits.push({ i: m.index, end: m.index + m[0].length, pct: +m[2].replace(',', '.'), fiber: lookup[m[1].toLowerCase()], raw: m[0] });
    hits.sort((a, b) => a.i - b.i);
    // group hits separated by short connectors into runs
    const runs = []; let cur = null;
    for (const h of hits) {
      const gap = cur ? text.slice(cur.end, h.i) : '';
      const PARTWORD = /\b(shell|lining|face|interior|exterior|body|trim|rib|fill|filling|insulation|pocket\w*|contrast|back|yoke|mesh|gusset)\b/i;
      if (cur && gap.length <= 14 && !/[:;]|\.\s/.test(gap) && !PARTWORD.test(gap)) { cur.items.push(h); cur.end = h.end; }
      else { cur = { start: h.i, end: h.end, items: [h] }; runs.push(cur); }
    }
    return runs.map((r) => {
      const before = text.slice(Math.max(0, r.start - 40), r.start);
      let label = (before.match(/([A-Za-z][A-Za-z0-9 ]{1,25}?)\s*[:\-–]?\s*$/) || [])[1]?.trim().toLowerCase() || null;
      const after = text.slice(r.end, r.end + 25).match(/^\s*(shell|lining|face|interior|exterior|body|trim|rib|fill|insulation|pocketing|pocket lining|contrast)\b/i);
      if (after) label = after[1].toLowerCase();
      const prose = !!label && (label.split(' ').length >= 3 || /made|from|with|blend of|crafted|filled|knit|woven/.test(label));
      const parts = {}; for (const it of r.items) parts[it.fiber] = +((parts[it.fiber] || 0) + it.pct).toFixed(1);
      const sum = +Object.values(parts).reduce((a, b) => a + b, 0).toFixed(1);
      return { src, label, prose, n: r.items.length, parts, sum, snippet: text.slice(Math.max(0, r.start - 30), r.end + 10).replace(/¦/g, '|').trim() };
    });
  };
  const seen = new Set();
  for (const [src, text] of sources) for (const c of parseText(text, src)) {
    const k = JSON.stringify(c.parts) + c.label; if (seen.has(k)) continue; seen.add(k);
    // drop junk: "100% satisfaction" can't match (needs a fiber), but "100% recycled" + "polyester" far away can't either
    out.compositions.push(c);
  }
  // choose the graded composition: sums to ~100, prefer main-part labels, page text, earliest
  const ok = out.compositions.filter((c) => c.sum >= 97 && c.sum <= 103);
  const MAIN = /shell|outer|body|main|self|face|fabric|material|composition|content/;
  const SKIP = /lining|pocket|rib|trim|contrast|yoke|gusset|mesh|interior|back/;
  const FILL = /fill|insulation|padding/;
  const rank = (c) => (c.label && MAIN.test(c.label) && !SKIP.test(c.label) ? 3 : 0) - (c.label && (SKIP.test(c.label) || FILL.test(c.label)) ? 6 : 0) + Math.min(c.n - 1, 2) - (c.prose ? 2 : 0) - (c.src === 'page text' ? 0 : 0.5);
  out.composition = ok.map((c, i) => ({ c, s: rank(c) - i * 0.001 })).sort((a, b) => b.s - a.s)[0]?.c || null;
  const fill = out.compositions.find((c) => c.label && FILL.test(c.label)); if (fill) out.fill = fill.parts;
  // fill power for puffers
  const fp = html.match(/(\d{3})\s*(?:\+\s*)?-?\s*fill(?:[\s-]*power)?/i); if (fp) out.fillPower = +fp[1];
  // names-only fallback ("Material: Merino Wool, Spandex")
  if (!out.composition) {
    const t = sources[0]?.[1] || '';
    const m = t.match(new RegExp(`(?:material|fabric|composition|content)s?\\s*[:\\-]\\s*((?:${mod}(?:${fiberAlt})\\s*(?:,|/|&|and|\\+)?\\s*){1,4})`, 'i'));
    if (m) out.namesOnly = m[1].trim().slice(0, 80);
  }

  // ---------- 5. category (title head noun, longest keyword, rightmost) ----------
  const crumbs = flat.filter((o) => typeOf(o) === 'BreadcrumbList').flatMap((b) => [].concat(b.itemListElement || []).map((e) => e.name || e.item?.name)).filter(Boolean);
  out.breadcrumbs = crumbs.join(' > ') || null;
  const title = ` ${out.title.toLowerCase()} `;
  const nonApp = CATS._global.nonApparelKeywords.find((k) => new RegExp(`(?<![a-z-])${esc(k)}(?![a-z-])`).test(title) && !CATS._global.nonApparelPhraseExceptions.some((x) => title.includes(x)));
  let best = null;
  for (const [cat, c] of Object.entries(CATS)) {
    if (cat.startsWith('_')) continue;
    for (const k of c.keywords || []) {
      const re = new RegExp(`(?<![a-z])${esc(k.toLowerCase())}(?![a-z])`, 'g'); let m;
      while ((m = re.exec(title))) { const score = (m.index + k.length) * 100 + k.length; if (!best || score > best.score) best = { cat, k, score }; }
    }
  }
  out.category = nonApp && !best ? `not apparel (${nonApp})` : best ? best.cat : null;
  out.categoryKeyword = best?.k || nonApp || null;
  return out;
}
if (typeof module !== 'undefined') module.exports = { extractFromDocument };
