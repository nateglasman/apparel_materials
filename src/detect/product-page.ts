/**
 * Step 1 of the pipeline: is this page about exactly one product?
 *
 * Pure function of (document, url): no network, no Chrome APIs. That means it
 * can run inside a real page (via src/content/inject.ts) or against a saved
 * HTML fixture in tests.
 *
 * It does NOT decide whether the product is clothing. That's categorization
 * (step 3), which comes in a later milestone.
 *
 * Rules come from research/notes/taxonomy-and-detection.md §7.
 */

export type Confidence = 'high' | 'medium' | 'low';

export interface ProductPageSignals {
  /** Top-level JSON-LD Product/ProductGroup entities (a group with variants counts once). */
  jsonLdProducts: number;
  /** JSON-LD says this is a list of products (category, search or collection page). */
  jsonLdList: boolean;
  /** Top-level microdata Product items (itemtype="https://schema.org/Product"). */
  microdataProducts: number;
  /** Open Graph og:type value, if any. */
  ogType: string | null;
  /** An "Add to cart/bag/basket" control is on the page. */
  addToCart: boolean;
  /** The URL looks like a product page / a listing page on a known platform. */
  productUrl: boolean;
  listingUrl: boolean;
  /** Shopify store markers. */
  shopify: boolean;
}

export interface ProductPageResult {
  isProductPage: boolean;
  confidence: Confidence;
  /** One plain-English sentence saying why. Shown in the popup. */
  reason: string;
  signals: ProductPageSignals;
}

// URL shapes observed on real sites (research §7.1). Product pages:
const PRODUCT_URL = [
  /\/products\/[^/?#]+/, // Shopify
  /\/dp\/[A-Z0-9]{10}/, // Amazon
  /\/gp\/product\/[A-Z0-9]{10}/, // Amazon (older)
  /product\.do\?.*pid=/, // Gap, Old Navy, Banana Republic
  /\/-\/A-\d+/, // Target
  /\/p\/[^/?#]+/, // J.Crew, Madewell, Levi's, many others
  /-p\d+\.html/, // Zara
  /\/s\/[^/?#]+\/\d+/, // Nordstrom
  /\/ip\/[^/?#]+\/\d+/, // Walmart
  /\/product\//, // generic
];
// Listing, search and category pages:
const LISTING_URL = [
  /\/collections\/[^/?#]+\/?(\?|#|$)/, // Shopify collection (but /collections/x/products/y is a product)
  /\/search\b/,
  /[?&](q|k|searchTerm|searchText|keyword|Ntt)=/,
  /\/plp\//, // J.Crew
  /\/browse\/category\.do/, // Gap
  /\/c\/[^/?#]+\/-\/N-/, // Target
  /\/s\?k=/, // Amazon search
];

const LIST_TYPES = /^(ItemList|CollectionPage|SearchResultsPage|OfferCatalog)$/;
const PRODUCT_TYPES = /^(Product|ProductGroup|IndividualProduct|ProductModel)$/;
const ADD_TO_CART = /\badd (it )?to (cart|bag|basket|tote)\b/i;

function types(node: unknown): string[] {
  if (!node || typeof node !== 'object') return [];
  const t = (node as Record<string, unknown>)['@type'];
  return ([] as unknown[]).concat(t ?? []).map(String);
}

/** JSON-LD blocks can be one object, an array, or a {"@graph": [...]} wrapper. */
function topLevelJsonLd(doc: Document): unknown[] {
  const out: unknown[] = [];
  for (const script of Array.from(doc.querySelectorAll('script[type="application/ld+json"]'))) {
    try {
      const data: unknown = JSON.parse(script.textContent ?? '');
      for (const item of ([] as unknown[]).concat(data)) {
        const graph = item && typeof item === 'object' ? (item as Record<string, unknown>)['@graph'] : undefined;
        out.push(...(Array.isArray(graph) ? graph : [item]));
      }
    } catch {
      // Sites sometimes ship broken JSON-LD. Ignore that block, keep going.
    }
  }
  return out;
}

function hasAddToCart(doc: Document): boolean {
  // Buttons and submit inputs whose visible text or value says "add to cart/bag".
  for (const el of Array.from(doc.querySelectorAll('button, input[type="submit"], input[type="button"], [role="button"]'))) {
    const text = (el.textContent || (el as HTMLInputElement).value || el.getAttribute('aria-label') || '').trim();
    if (text.length < 60 && ADD_TO_CART.test(text)) return true;
  }
  // Common ids/names: Amazon's #add-to-cart-button, Shopify's name="add".
  return !!doc.querySelector('#add-to-cart-button, [name="add"], [id*="add-to-cart" i], [data-testid*="add-to-cart" i]');
}

/**
 * Counts distinct products. A ProductGroup (all colours and sizes of one item)
 * and its variants are one product: Quince lists the group and the selected
 * variant side by side at the top level.
 */
function countProducts(top: unknown[]): number {
  const field = (n: unknown, k: string) => (n as Record<string, unknown>)[k];
  const groups = top.filter((n) => types(n).includes('ProductGroup'));
  const groupNames = groups.map((g) => String(field(g, 'name') ?? '')).filter(Boolean);
  const standalone = top.filter((n) => {
    const t = types(n);
    if (t.includes('ProductGroup') || !t.some((x) => PRODUCT_TYPES.test(x))) return false;
    const isVariant =
      field(n, 'isVariantOf') != null ||
      field(n, 'inProductGroupWithID') != null ||
      groupNames.some((g) => String(field(n, 'name') ?? '').startsWith(g));
    return !(groups.length && isVariant);
  });
  return groups.length + standalone.length;
}

export function readSignals(doc: Document, url: string): ProductPageSignals {
  const top = topLevelJsonLd(doc);
  const microdata = Array.from(doc.querySelectorAll('[itemscope][itemtype*="schema.org/Product"]'))
    // Only count Product items that aren't nested inside another item (e.g. a list of products).
    .filter((el) => !el.parentElement?.closest('[itemscope]'));
  const html = doc.documentElement?.outerHTML ?? '';
  return {
    jsonLdProducts: countProducts(top),
    jsonLdList: top.some((n) => types(n).some((t) => LIST_TYPES.test(t))),
    microdataProducts: microdata.length,
    ogType: doc.querySelector('meta[property="og:type"]')?.getAttribute('content')?.trim().toLowerCase() ?? null,
    addToCart: hasAddToCart(doc),
    productUrl: PRODUCT_URL.some((re) => re.test(url)),
    listingUrl: LISTING_URL.some((re) => re.test(url)) && !/\/collections\/[^/]+\/products\//.test(url),
    shopify: /cdn\.shopify\.com|\/cdn\/shop\/|Shopify\.shop/.test(html),
  };
}

export function detectProductPage(doc: Document, url: string): ProductPageResult {
  const s = readSignals(doc, url);
  const products = Math.max(s.jsonLdProducts, s.microdataProducts);
  const result = (isProductPage: boolean, confidence: Confidence, reason: string): ProductPageResult => ({
    isProductPage,
    confidence,
    reason,
    signals: s,
  });

  // 1. Structured data says "one product", and nothing says "list of products".
  if (products === 1 && !s.jsonLdList && !s.listingUrl) {
    return result(true, 'high', 'The page describes one product in its structured data.');
  }
  // 2. One product, but the page also has a product list (e.g. a recommendations
  //    carousel). Trust it only with a second signal.
  if (products === 1 && (s.addToCart || s.productUrl)) {
    return result(true, 'medium', 'One product in the structured data, plus an add-to-cart button or product URL.');
  }
  // 3. Listing pages: a product list with no single product.
  if (s.jsonLdList || s.listingUrl) {
    return result(false, 'high', 'This looks like a category, collection or search page.');
  }
  if (products > 1 && !(s.productUrl && s.addToCart)) {
    return result(false, 'medium', `The page describes ${products} products, so it is probably a list.`);
  }
  // 4. No usable structured data (Target has none): og:type plus a buy button
  //    or a product-shaped address.
  if (s.ogType === 'product' && (s.addToCart || s.productUrl)) {
    return result(true, 'medium', 'The page is marked as a product and has an add-to-cart button or product address.');
  }
  // 5. Last resort (Amazon): a product-shaped URL plus a buy button.
  if (s.productUrl && s.addToCart) {
    return result(true, 'low', 'The address looks like a product page and there is an add-to-cart button.');
  }
  return result(false, 'medium', 'No product data or add-to-cart button found.');
}
