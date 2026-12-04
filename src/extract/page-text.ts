/**
 * Turns the page into one searchable string.
 *
 * - Reads hidden text too: collapsed "Details" and "Fabric & Care" sections are
 *   usually in the page, just not displayed.
 * - Skips areas that describe *other* products or aren't product facts:
 *   reviews, "You may also like" carousels, headers, footers, cookie banners.
 * - Puts a "¦" at block boundaries (paragraphs, list items, table cells) so
 *   "Cotton" in one cell and "100%" in the next can't be read as one phrase.
 */

const NOISE = [
  'script', 'style', 'noscript', 'template', 'svg', 'header', 'nav', 'footer',
  '[class*="review" i]', '[id*="review" i]', '[aria-label*="review" i]',
  '[class*="recommend" i]', '[class*="also-like" i]', '[class*="you-may" i]',
  '[class*="upsell" i]', '[class*="cross-sell" i]', '[class*="related" i]',
  '[class*="carousel" i]', '[class*="recently" i]', '[class*="cookie" i]', '[class*="newsletter" i]',
].join(',');

const BLOCK = new Set([
  'P', 'DIV', 'LI', 'UL', 'OL', 'TR', 'TD', 'TH', 'DD', 'DT', 'DL', 'BR', 'SECTION', 'ARTICLE',
  'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'TABLE', 'BUTTON', 'SUMMARY', 'DETAILS', 'FORM', 'LABEL',
]);

function isNoise(el: Element): boolean {
  try {
    return el.matches(NOISE);
  } catch {
    return false; // a parser without case-insensitive attribute selectors
  }
}

export function pageText(root: Element | null): string {
  if (!root) return '';
  const out: string[] = [];
  const walk = (node: Node) => {
    if (node.nodeType === 3) {
      out.push(node.textContent ?? '');
      return;
    }
    if (node.nodeType !== 1) return;
    const el = node as Element;
    if (isNoise(el)) return;
    for (const child of Array.from(el.childNodes)) walk(child);
    out.push(BLOCK.has(el.tagName) ? ' ¦ ' : ' ');
  };
  walk(root);
  return out.join('').replace(/\s+/g, ' ');
}

/** JSON embedded in the page (Next.js sites like Gap, Quince, Target keep product details here). */
export function embeddedJsonText(doc: Document): string {
  return Array.from(doc.querySelectorAll('script#__NEXT_DATA__, script[type="application/json"]'))
    .map((s) => s.textContent ?? '')
    .join(' ')
    .replace(/\\u0025/g, '%')
    .replace(/\\u003c[^\\]*?\\u003e/g, ' ') // escaped HTML tags inside JSON strings
    .replace(/\\[nrt"]/g, ' ');
}

/** Strips HTML tags from a description string. */
export const stripTags = (html: string) => html.replace(/<[^>]+>/g, ' ¦ ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
