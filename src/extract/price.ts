/**
 * Current selling price, original ("was") price, currency and pack size.
 *
 * Order of trust (research/technical-walkthrough.md §5.2):
 *  1. Shopify's own product feed, if the page is a Shopify store. It has both
 *     the price and the compare-at (original) price.
 *  2. JSON-LD offers. On every sampled site this was the *current* price.
 *     When variants have different prices, the price shown on the page decides.
 *  3. Price meta tags.
 *  4. The visible price near the product title.
 */
import { allNodes, type JsonNode } from './jsonld';

export interface ShopifyFeed {
  price: number; // cents
  compare_at_price: number | null; // cents
  type?: string;
  variants?: { id: number; price: number; compare_at_price: number | null }[];
}

export interface PriceResult {
  price: number | null;
  originalPrice: number | null;
  currency: string | null;
  packSize: number | null;
  source: 'shopify feed' | 'json-ld' | 'json-ld + page' | 'meta' | 'page' | null;
  notes: string[];
}

const MONEY = /(?:US\s?)?\$\s?(\d{1,5}(?:,\d{3})*(?:\.\d{2})?)/g;
const toNumber = (s: string) => Number(s.replace(/,/g, ''));
const meta = (doc: Document, name: string) =>
  doc.querySelector(`meta[property="${name}"], meta[name="${name}"]`)?.getAttribute('content') ?? null;

/** Dollar amounts shown just after the product title, in page order. */
function displayedPrices(text: string, title: string): number[] {
  const at = title ? text.toLowerCase().indexOf(title.toLowerCase().slice(0, 40)) : -1;
  const window = at >= 0 ? text.slice(at, at + 600) : text.slice(0, 3000);
  return [...window.matchAll(MONEY)].map((m) => toNumber(m[1])).filter((n) => n > 0);
}

const slug = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * The price of the variant the URL points at. Quince, for example, uses
 * ?color=heathered-mica-teal and names each JSON-LD variant "… in Heathered Mica Teal".
 */
function variantFromUrl(product: JsonNode, url: string): number | undefined {
  let query: URLSearchParams;
  try {
    query = new URL(url).searchParams;
  } catch {
    return undefined;
  }
  const wanted = [...query.values()].map(slug).filter((v) => v.length >= 3);
  if (!wanted.length) return undefined;
  for (const v of ([] as JsonNode[]).concat((product.hasVariant as JsonNode[]) ?? [])) {
    const names = [v.color, v.name, v.sku, v.url].filter((x): x is string => typeof x === 'string').map(slug);
    if (!names.some((n) => wanted.some((w) => n.includes(w)))) continue;
    const offer = ([] as JsonNode[]).concat((v.offers as JsonNode[]) ?? [])[0];
    const p = Number(offer?.price ?? offer?.lowPrice);
    if (p > 0) return p;
  }
  return undefined;
}

/** Of several candidate prices, the one that appears earliest in the page text. */
function firstShown(text: string, candidates: number[]): number | undefined {
  let best: { p: number; at: number } | undefined;
  for (const p of candidates) {
    const forms = [p.toFixed(2), String(p), p.toLocaleString('en-US', { minimumFractionDigits: 2 })];
    const at = Math.min(...forms.map((f) => { const i = text.indexOf('$' + f); return i < 0 ? Infinity : i; }));
    if (at < Infinity && (!best || at < best.at)) best = { p, at };
  }
  return best?.p;
}

/** "Was $65, now $39" / "Compare at $178" / "Reg. $59.95" in the product text. */
function wasPrice(text: string): number | null {
  const m =
    text.match(/\b(?:was|reg(?:ular)?\.?|orig(?:inal)?\.?|compare at|list price)[:\s]*\$\s?(\d{1,5}(?:,\d{3})*(?:\.\d{2})?)/i);
  return m ? toNumber(m[1]) : null;
}

function packSize(text: string): number | null {
  const m = text.match(/\b(\d{1,2})[- ]?(?:pack|pk)\b|\bpack of (\d{1,2})\b|\bset of (\d{1,2})\b|\b(\d{1,2}) pairs\b/i);
  const n = m ? Number(m[1] ?? m[2] ?? m[3] ?? m[4]) : null;
  return n && n > 1 ? n : null;
}

export function extractPrice(
  doc: Document,
  url: string,
  product: JsonNode | undefined,
  text: string,
  title: string,
  feed?: ShopifyFeed | null,
): PriceResult {
  const out: PriceResult = { price: null, originalPrice: null, currency: null, packSize: packSize(title), source: null, notes: [] };
  const shown = displayedPrices(text, title);

  // 1. Shopify feed (prices in cents). Use the variant in the URL if there is one.
  if (feed && feed.price > 0) {
    const variantId = url.match(/[?&]variant=(\d+)/)?.[1];
    const v = variantId ? feed.variants?.find((x) => String(x.id) === variantId) : undefined;
    out.price = (v?.price ?? feed.price) / 100;
    const cmp = v ? v.compare_at_price : feed.compare_at_price;
    out.originalPrice = cmp && cmp / 100 > out.price ? cmp / 100 : null;
    out.currency = 'USD'; // the feed uses the shopper's currency; the page's own currency check comes below
    out.source = 'shopify feed';
  }

  // 2. JSON-LD offers, including each variant's offers.
  if (out.price == null && product) {
    const prices: number[] = [];
    for (const n of allNodes([product])) {
      const t = ([] as unknown[]).concat(n['@type'] ?? []).map(String);
      if (!t.some((x) => /Offer|AggregateOffer/.test(x))) continue;
      const specs = ([] as JsonNode[]).concat((n.priceSpecification as JsonNode | JsonNode[]) ?? []);
      const p = Number(n.price ?? n.lowPrice ?? specs.find((s) => !s.priceType)?.price);
      if (p > 0) prices.push(p);
      out.currency ??= String(n.priceCurrency ?? specs[0]?.priceCurrency ?? '') || null;
      for (const s of specs) if (/Strikethrough|ListPrice/.test(String(s.priceType ?? ''))) out.originalPrice = Number(s.price);
    }
    if (prices.length) {
      const unique = [...new Set(prices)];
      // Variants priced differently: prefer the variant named in the URL (?color=…),
      // then the price shown first on the page.
      const match = unique.length > 1 ? (variantFromUrl(product, url) ?? firstShown(text, unique)) : undefined;
      out.price = match ?? Math.min(...unique);
      out.source = match != null ? 'json-ld + page' : 'json-ld';
      if (unique.length > 1 && match == null) out.notes.push(`variant prices ${Math.min(...unique)}–${Math.max(...unique)}; using the lowest`);
    }
  }

  // 3. Meta tags.
  if (out.price == null) {
    const m = Number(meta(doc, 'product:price:amount') ?? meta(doc, 'og:price:amount') ?? doc.querySelector('[itemprop="price"]')?.getAttribute('content'));
    if (m > 0) {
      out.price = m;
      out.currency = meta(doc, 'product:price:currency') ?? meta(doc, 'og:price:currency');
      out.source = 'meta';
    }
  }

  // 4. Amazon has no JSON-LD; its "price to pay" box holds the current price.
  //    (Absent until a size is picked on some listings: then there's no price, on purpose.)
  if (out.price == null) {
    // The first match can be an empty screen-reader span; take the first that holds an amount.
    const m = Array.from(doc.querySelectorAll('.priceToPay .a-offscreen, .priceToPay [aria-hidden="true"]'))
      .map((el) => (el.textContent ?? '').replace(/\s+/g, '').match(/\$(\d{1,5}(?:,\d{3})*(?:\.\d{2})?)/))
      .find(Boolean);
    if (m) {
      out.price = toNumber(m[1]);
      out.source = 'page';
    }
  }

  // 5. The visible price: "Was $65, now $39" means 39, otherwise the first amount after the title.
  const was = wasPrice(text);
  if (out.price == null) {
    const now = text.match(/\bnow[:\s]*\$\s?(\d{1,5}(?:,\d{3})*(?:\.\d{2})?)/i);
    const first = now ? toNumber(now[1]) : shown.find((s) => s !== was);
    if (first) {
      out.price = first;
      out.source = 'page';
    }
  }
  if (out.originalPrice == null && was != null && out.price != null && was > out.price) out.originalPrice = was;
  // A struck-through original shown next to the sale price, with no "was" label (Gap):
  // a higher amount among the first three after the title, at most 3× the price.
  if (out.originalPrice == null && out.price != null) {
    const near = shown.slice(0, 3);
    const higher = near.includes(out.price) ? near.find((s) => s > out.price! && s <= out.price! * 3) : undefined;
    if (higher) out.originalPrice = higher;
  }
  if (out.originalPrice != null && out.price != null && out.originalPrice <= out.price) out.originalPrice = null;

  if (!out.currency && out.price != null && /\$/.test(text)) out.currency = 'USD';
  return out;
}
