/**
 * Step 2 of the pipeline: pull everything the grader needs off a product page.
 *
 * Pure: (document, url, optional Shopify feed) → ProductData. The Shopify feed
 * is fetched by the caller (src/content/inject.ts) because fetching is a side
 * effect, and tests pass in a saved copy instead.
 */
import { CATEGORIES } from '../data';
import {
  chooseMain,
  parseCompositions,
  parseFill,
  parseNamesOnly,
  type CompositionPart,
  type Fill,
} from './composition';
import { breadcrumbNames, mainProduct, topLevelJsonLd, type JsonNode } from './jsonld';
import { embeddedJsonText, pageText, stripTags, structuredCompositionText } from './page-text';
import { extractPrice, type PriceResult, type ShopifyFeed } from './price';

export interface ProductData {
  url: string;
  title: string;
  breadcrumbs: string[];
  /** The store's own product type (Shopify feed or JSON-LD category), if any. */
  storeType: string | null;
  price: PriceResult;
  /** Every composition found, in page order. */
  parts: CompositionPart[];
  /** Best guess at the main fabric. The grader may pick a different part by category. */
  main: CompositionPart | null;
  /** Fiber names listed without percentages, when no percentages were found. */
  namesOnly: string[] | null;
  fill: Fill | null;
  /** Searchable product text, for quality keywords (Supima, micron, 9.5-oz ...). */
  text: string;
}

const meta = (doc: Document, name: string) =>
  doc.querySelector(`meta[property="${name}"], meta[name="${name}"]`)?.getAttribute('content') ?? null;

const decodeEntities = (s: string) =>
  s.replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d))).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");

function visibleHeading(doc: Document): string | null {
  for (const h of Array.from(doc.querySelectorAll('h1'))) {
    // Skip headings that exist only for screen readers (Amazon has one).
    if (h.closest('[class*="offscreen" i], [class*="sr-only" i], [class*="visually-hidden" i]')) continue;
    const t = h.textContent?.trim();
    if (t) return t;
  }
  return null;
}

export function extractTitle(doc: Document, product: JsonNode | undefined): string {
  const raw =
    (typeof product?.name === 'string' ? product.name : null) ??
    doc.querySelector('#productTitle')?.textContent ?? // Amazon
    meta(doc, 'og:title') ??
    visibleHeading(doc) ??
    doc.title;
  return decodeEntities(raw ?? '').replace(/\s+/g, ' ').trim();
}

function domBreadcrumbs(doc: Document): string[] {
  const nav = doc.querySelector('nav[aria-label*="breadcrumb" i], [class*="breadcrumb" i], #wayfinding-breadcrumbs_feature_div');
  if (!nav) return [];
  return Array.from(nav.querySelectorAll('a, li, span'))
    .map((e) => e.textContent?.replace(/\s+/g, ' ').trim() ?? '')
    .filter((t, i, all) => t && t.length < 40 && all.indexOf(t) === i && !/[›>/]/.test(t));
}

const BRANDED_FILLS = [...new Set(Object.values(CATEGORIES).flatMap((c) => c.brandedSyntheticFills ?? []))];

export function extractProduct(doc: Document, url: string, feed?: (ShopifyFeed & { description?: string }) | null): ProductData {
  const top = topLevelJsonLd(doc);
  const product = mainProduct(top);
  const title = extractTitle(doc, product);
  const body = pageText(doc.body);

  // Text sources, best first. Each is searched for compositions separately.
  const sources: [string, string][] = [['page text', body]];
  for (const key of ['material', 'description'] as const) {
    const v = product?.[key];
    if (typeof v === 'string') sources.push([`json-ld ${key}`, stripTags(v)]);
  }
  for (const ap of ([] as JsonNode[]).concat((product?.additionalProperty as JsonNode[]) ?? [])) {
    if (ap?.value) sources.push(['json-ld additionalProperty', `${ap.name}: ${ap.value}`]);
  }
  if (feed?.description) sources.push(['shopify feed', stripTags(feed.description)]);
  const structured = structuredCompositionText(doc);
  if (structured) sources.push(['structured data', structured]);
  const embedded = embeddedJsonText(doc);
  if (embedded) sources.push(['embedded data', embedded]);

  // Collect compositions from every source, dropping exact repeats.
  const parts: CompositionPart[] = [];
  const seen = new Set<string>();
  for (const [source, text] of sources) {
    for (const p of parseCompositions(text, source)) {
      const key = `${p.label}|${JSON.stringify(p.fibers)}`;
      if (!seen.has(key)) {
        seen.add(key);
        parts.push(p);
      }
    }
  }
  const main = chooseMain(parts);
  const allText = sources.slice(0, -1).map(([, t]) => t).join(' ¦ '); // everything except bulky embedded JSON

  return {
    url,
    title,
    breadcrumbs: breadcrumbNames(top).length ? breadcrumbNames(top) : domBreadcrumbs(doc),
    storeType: feed?.type ?? (typeof product?.category === 'string' ? product.category : null),
    price: extractPrice(doc, url, product, body, title, feed),
    parts,
    main,
    namesOnly: main ? null : parseNamesOnly(body),
    fill: parseFill(allText, parts, BRANDED_FILLS),
    text: allText,
  };
}
