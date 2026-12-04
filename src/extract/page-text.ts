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

/**
 * Compositions stored as data rather than text, e.g. COS / H&M group:
 *   "materialComposition":[{"type":"Shell","materials":[{"material":"Wool","percentage":100}]}]
 * Next.js "app router" sites put this inside inline scripts as escaped
 * strings (self.__next_f.push([1,"…"])), so every inline script is scanned,
 * not just JSON ones. Returns plain text, "Shell: 100% Wool ¦ Lining: …",
 * for parseCompositions to read like any other text.
 */
export function structuredCompositionText(doc: Document): string {
  const out = new Set<string>();
  for (const s of Array.from(doc.querySelectorAll('script:not([src])'))) {
    const raw = s.textContent ?? '';
    if (!/percent/i.test(raw) || !/materials?|fib(?:er|re)s?|composition/i.test(raw)) continue;
    // Undo any level of string escaping: \" \\\" → "
    const t = raw.replace(/\\+"/g, '"').replace(/\\u0025/g, '%');
    for (const m of t.matchAll(/"(?:materials|fibers|fibres|composition|compositions)"\s*:\s*\[/gi)) {
      const start = m.index! + m[0].length;
      const body = t.slice(start, arrayEnd(t, start));
      const pairs: string[] = [];
      const NAME = '"(?:material|materialName|name|fiber|fibre|fiberName)"\\s*:\\s*"([^"]{2,40})"';
      const PCT = '"(?:percentage|percent|pct|share|amount)"\\s*:\\s*"?(\\d{1,3}(?:\\.\\d+)?)\\s*%?"?';
      const re = new RegExp(`\\{[^{}]*?(?:${NAME}[^{}]*?${PCT}|${PCT}[^{}]*?${NAME})`, 'g');
      for (const p of body.matchAll(re)) {
        const name = p[1] ?? p[4], pct = p[2] ?? p[3];
        pairs.push(`${pct}% ${name}`);
      }
      if (!pairs.length) continue;
      // Part label ("Shell", "Lining") from the enclosing object, just before the array.
      const before = t.slice(Math.max(0, m.index! - 120), m.index!);
      const label = before.slice(before.lastIndexOf('{')).match(/"(?:type|part|name|label|title)"\s*:\s*"([^"]{2,30})"/)?.[1];
      out.add(`${label ? label + ': ' : ''}${pairs.join(', ')}`);
    }
  }
  return [...out].join(' ¦ ');
}

/** Index of the "]" closing the JSON array that starts at `from` (just after its "["). */
function arrayEnd(t: string, from: number): number {
  let depth = 1, inString = false;
  for (let i = from; i < t.length && i < from + 20000; i++) {
    const c = t[i];
    if (inString) {
      if (c === '\\') i++;
      else if (c === '"') inString = false;
    } else if (c === '"') inString = true;
    else if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') if (--depth === 0) return i;
  }
  return Math.min(t.length, from + 20000);
}
