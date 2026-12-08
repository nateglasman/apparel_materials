/**
 * Finds fiber compositions ("80% cotton, 20% nylon") in page text.
 *
 * Rule-based only: a composition is a percentage next to a fiber name from
 * fibers.json. Six formats were seen on real pages (research/notes/
 * taxonomy-and-detection.md §6), and this handles all of them:
 *   80% Organic Cotton, 20% Nylon        percent first
 *   Cotton 100%                          fiber first (Gap)
 *   83% Recycled Nylon + 17% Elastane    "+" separators
 *   Shell: 100% wool; Lining: 100% cupro labels before
 *   …22% polyester Shell. 100% polyester lining.   labels after
 *   100% wool face with 30% merino, 70% cotton interior
 */
import { FIBERS } from '../data';

export interface CompositionPart {
  /** "shell", "body", "lining", "fill", ... or null when unlabelled. */
  label: string | null;
  /** Fiber key (from fibers.json) → percentage. Repeated fibers are summed. */
  fibers: Record<string, number>;
  sum: number;
  /** Where it was found: "page text", "json-ld description", "__NEXT_DATA__", "shopify feed". */
  source: string;
  /** The text it came from, for the popup's "found in" line and for debugging. */
  snippet: string;
  /** The label looks like marketing prose ("made from"), not a spec line. */
  prose: boolean;
  /** How many fiber matches made up this part. */
  matches: number;
}

// ---------- fiber names ----------

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

let fiberIndex: { alternation: string; lookup: Map<string, string> } | undefined;
function fibers() {
  if (!fiberIndex) {
    const pairs: [string, string][] = [];
    for (const [key, f] of Object.entries(FIBERS)) for (const s of f.synonyms) pairs.push([s.toLowerCase(), key]);
    // Longest first, so "extra fine merino wool" wins over "wool".
    pairs.sort((a, b) => b[0].length - a[0].length);
    fiberIndex = { alternation: pairs.map(([s]) => escapeRe(s)).join('|'), lookup: new Map(pairs) };
  }
  return fiberIndex;
}
export const fiberKey = (name: string) => fibers().lookup.get(name.toLowerCase().trim());

/** Fibers named anywhere in a piece of text (used for title claims like "Wool Blend"). */
export function fibersMentioned(text: string): { fiber: string; name: string; index: number }[] {
  const re = new RegExp(`(?<![\\p{L}])(${fibers().alternation})(?![\\p{L}])`, 'giu');
  return [...text.matchAll(re)].map((m) => ({ fiber: fibers().lookup.get(m[1].toLowerCase())!, name: m[1], index: m.index! }));
}

// Up to four marketing words between the percentage and the fiber:
// "Recycled", "RWS Extrafine", "LENZING™ ECOVERO™", "Ionic+®".
const MODIFIER = "(?:[\\p{L}®™©+'’\\-]+\\s+){0,4}?";
const NUMBER = '(\\d{1,3}(?:[.,]\\d+)?)';

const PART_WORD = /\b(shell|lining|face|interior|exterior|body|trim|rib|fill|filling|insulation|pocket\w*|contrast|back|yoke|mesh|gusset|heathers?|solids?)\b/i;
const TRAILING_LABEL = /^\s*(shell|lining|face|interior|exterior|body|trim|rib|fill|insulation|pocketing|pocket lining|contrast)\b/i;
const PROSE = /\b(made|from|with|blend of|crafted|filled|knit|woven|in a|of)\b/;

/** Parses every composition in one piece of text. */
export function parseCompositions(text: string, source: string): CompositionPart[] {
  const { alternation, lookup } = fibers();
  // (?!\s?%): "15% Nylon 6% Elastane" is nylon then elastane, not the fiber "nylon 6".
  const percentFirst = new RegExp(`${NUMBER}\\s?%\\s*${MODIFIER}(${alternation})(?![\\p{L}])(?!\\s?%)`, 'giu');
  const fiberFirst = new RegExp(`(?<![\\p{L}])(${alternation})\\s*:?\\s*${NUMBER}\\s?%`, 'giu');

  type Hit = { start: number; end: number; pct: number; fiber: string };
  const hits: Hit[] = [];
  for (const m of text.matchAll(percentFirst)) {
    hits.push({ start: m.index!, end: m.index! + m[0].length, pct: parseFloat(m[1].replace(',', '.')), fiber: lookup.get(m[2].toLowerCase())! });
  }
  for (const m of text.matchAll(fiberFirst)) {
    const start = m.index!, end = start + m[0].length;
    if (hits.some((h) => start < h.end && end > h.start)) continue; // already matched the other way round
    hits.push({ start, end, pct: parseFloat(m[2].replace(',', '.')), fiber: lookup.get(m[1].toLowerCase())! });
  }
  hits.sort((a, b) => a.start - b.start);

  // Group hits into runs: one run per part. A run breaks at a label, a
  // sentence end, a gap longer than a separator, or a semicolon followed by
  // words ("; Lining"; a bare "92% Cotton; 6% EME" stays together). It also
  // breaks when a complete run would repeat a fiber: Darn Tough prints the
  // same composition once per colour, back to back.
  const runs: Hit[][] = [];
  const total = (r: Hit[]) => r.reduce((a, h) => a + h.pct, 0);
  for (const h of hits) {
    const run = runs[runs.length - 1];
    const gap = run ? text.slice(run[run.length - 1].end, h.start) : '';
    const brk = /:|\.\s/.test(gap) || (/;/.test(gap) && /\p{L}/u.test(gap)) || PART_WORD.test(gap);
    const repeats = !!run && total(run) >= 97 && run.some((x) => x.fiber === h.fiber);
    if (run && gap.length <= 14 && !brk && !repeats) run.push(h);
    else runs.push([h]);
  }
  // Join two incomplete neighbours that make 100 together, split only by a
  // longer aside: "79% Viscose made from bamboo, 15% Nylon, 6% Elastane",
  // "37% Nylon (anti-odor Protimo® yarn), 26% Nylon, 34% Cotton".
  for (let i = 0; i + 1 < runs.length; i++) {
    const [a, b] = [runs[i], runs[i + 1]];
    const gap = text.slice(a[a.length - 1].end, b[0].start);
    const sum = total(a) + total(b);
    if (total(a) < 97 && sum >= 97 && sum <= 103 && gap.length <= 45 && !/[:;]|\.\s/.test(gap) && !PART_WORD.test(gap)) {
      runs.splice(i, 2, [...a, ...b]);
      i--;
    }
  }

  return runs.map((run) => {
    const start = run[0].start, end = run[run.length - 1].end;
    const before = text.slice(Math.max(0, start - 40), start);
    let label = before.match(/([\p{L}][\p{L}\d ]{1,25}?)\s*[:\-–]?\s*$/u)?.[1]?.trim().toLowerCase() ?? null;
    const after = text.slice(end, end + 25).match(TRAILING_LABEL);
    if (after) label = after[1].toLowerCase();
    const fibersOut: Record<string, number> = {};
    for (const h of run) fibersOut[h.fiber] = round1((fibersOut[h.fiber] ?? 0) + h.pct);
    return {
      label,
      fibers: fibersOut,
      sum: round1(Object.values(fibersOut).reduce((a, b) => a + b, 0)),
      source,
      snippet: text.slice(Math.max(0, start - 30), end + 10).replace(/¦/g, '|').replace(/\s+/g, ' ').trim(),
      prose: !!label && (label.split(' ').length >= 3 || PROSE.test(label)),
      matches: run.length,
    };
  });
}

const round1 = (x: number) => Math.round(x * 10) / 10;

// ---------- choosing the main part ----------

const MAIN_LABEL = /shell|outer|body|main|self|face|fabric|material|composition|content/;
const SKIP_LABEL = /lining|pocket|rib|trim|contrast|yoke|gusset|mesh|interior|back/;
const FILL_LABEL = /fill|insulation|padding/;

export const isComplete = (p: CompositionPart) => p.sum >= 97 && p.sum <= 103;
export const isFillPart = (p: CompositionPart) => !!p.label && FILL_LABEL.test(p.label);
export const isSecondaryPart = (p: CompositionPart) => !!p.label && SKIP_LABEL.test(p.label) && !MAIN_LABEL.test(p.label.replace(/lining/, ''));

/**
 * The best guess at the garment's main fabric, among complete parts (summing to
 * about 100). Spec lines with a main-part label beat unlabelled ones, which
 * beat prose; linings and fills are last.
 */
export function chooseMain(parts: CompositionPart[]): CompositionPart | null {
  const rank = (p: CompositionPart) =>
    (p.label && MAIN_LABEL.test(p.label) && !SKIP_LABEL.test(p.label) ? 3 : 0) -
    (isSecondaryPart(p) || isFillPart(p) ? 6 : 0) +
    Math.min(p.matches - 1, 2) -
    (p.prose ? 2 : 0) -
    (p.source === 'page text' ? 0 : 0.5);
  return (
    parts
      .filter(isComplete)
      .map((p, i) => ({ p, score: rank(p) - i * 0.001 }))
      .sort((a, b) => b.score - a.score)[0]?.p ?? null
  );
}

/** "Material: Merino Wool, Spandex" (legal in the US: names, no percentages). */
export function parseNamesOnly(text: string): string[] | null {
  // The label may be followed by a colon, a dash, or a table-cell break ("Fabric type ¦ Merino Wool,Spandex").
  const re = /\b(?:materials?|fabric(?: type)?|composition|content)\b\s*(?:[:\-]\s*|¦\s*)+([^¦|.]{3,90})/gi;
  for (const m of text.matchAll(re)) {
    if (/\d\s?%/.test(m[1])) continue;
    const found = fibersMentioned(m[1]).map((f) => f.fiber);
    if (found.length) return [...new Set(found)];
  }
  return null;
}

// ---------- puffer fill ----------

export interface Fill {
  type: 'down' | 'branded_synthetic' | 'generic_synthetic' | 'wool_fill';
  fillPower?: number;
  downPct?: number;
}

/** Fill type, fill power and down share, from the fill part and the page text. */
export function parseFill(text: string, parts: CompositionPart[], brandedFills: string[]): Fill | null {
  const fillPart = parts.find(isFillPart);
  const fp = text.match(/(\d{3})\s*\+?\s*-?\s*fill(?:[\s-]*power)?\b/i);
  const fillPower = fp ? Number(fp[1]) : undefined;
  const downPct =
    fillPart?.fibers.down ??
    (() => {
      const m = text.match(/(\d{2,3})\s?%\s*(?:[\p{L}]+\s+){0,3}?(?:goose|duck)?\s*down\b/iu);
      return m ? Number(m[1]) : undefined;
    })();
  if (fillPower || downPct || (fillPart && (fillPart.fibers.down || fillPart.fibers.feather))) {
    return { type: 'down', fillPower, downPct };
  }
  const lower = text.toLowerCase();
  if (brandedFills.some((b) => lower.includes(b))) return { type: 'branded_synthetic' };
  if (fillPart?.fibers.wool || fillPart?.fibers.merino) return { type: 'wool_fill' };
  if (fillPart?.fibers.polyester) return { type: 'generic_synthetic' };
  return null;
}
