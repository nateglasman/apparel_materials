/**
 * The whole pipeline, minus fetching: detect → extract → categorize → grade.
 * Pure, so the tests can run it on saved pages. src/content/inject.ts calls it
 * in the real page after fetching the Shopify feed (if any).
 */
import { categorize, type CategoryResult } from './categorize/category';
import { detectProductPage, type ProductPageResult } from './detect/product-page';
import { extractProduct, type ProductData } from './extract/product';
import type { ShopifyFeed } from './extract/price';
import { grade, WORDS, type GradeResult } from './grade/grade';

export interface PageReport {
  detection: ProductPageResult;
  product?: Omit<ProductData, 'text'>;
  category?: CategoryResult;
  grade?: GradeResult;
}

export function gradePage(doc: Document, url: string, feed?: (ShopifyFeed & { description?: string }) | null): PageReport {
  const detection = detectProductPage(doc, url);
  if (!detection.isProductPage) return { detection };

  const p = extractProduct(doc, url, feed);
  const category = categorize({ title: p.title, url, breadcrumbs: p.breadcrumbs, storeType: p.storeType });
  const { text, ...product } = p;

  if (!category.category) {
    const summary = category.excluded ?? "Couldn't tell what kind of garment this is.";
    const g = category.excluded ? '–' : '?';
    return {
      detection, product, category,
      grade: { grade: g, word: WORDS[g], summary, reasons: [], confidence: 'low', fiberLines: [], caps: [], lines: [] },
    };
  }

  // Main part first; the grader may still prefer another by category (e.g. a coat's shell).
  const parts = p.main ? [p.main, ...p.parts.filter((x) => x !== p.main)] : p.parts;
  const result = grade({
    category: category.category,
    title: p.title,
    text,
    parts,
    namesOnly: p.namesOnly,
    fill: p.fill,
    price: p.price.price,
    originalPrice: p.price.originalPrice,
    packSize: p.price.packSize,
    currency: p.price.currency,
  });
  if (category.confidence === 'low' && result.confidence === 'high') result.confidence = 'medium';
  return { detection, product, category, grade: result };
}
