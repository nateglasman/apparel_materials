/**
 * Step 3 of the pipeline: what kind of garment is this?
 *
 * Main rule (research/notes/taxonomy-and-detection.md §4.1): the garment word
 * that ends last in the title is the category. "Shirt dress" is a dress,
 * "dress shirt" is a shirt, "sweater vest" is a sweater. Longer phrases beat
 * shorter ones ending at the same place ("running shorts" beats "shorts").
 *
 * Then a few corrections:
 *  - "down", "puffer", "quilted"... + jacket/coat/vest → a puffer
 *  - ambiguous words (trunks, shorts, bra, tights, vest) use breadcrumbs, URL
 *    and the store's product type to pick a side
 *  - no garment word in the title → breadcrumbs, URL, then store type
 *  - shoes, bags, kids' clothing... → not graded
 *
 * Milestone 5 measures this properly on 100 pages; this is the first version.
 */
import { CATEGORIES, GLOBAL } from '../data';

export interface CategoryResult {
  category: string | null;
  confidence: 'high' | 'medium' | 'low';
  /** The word or signal that decided it. */
  matched: string | null;
  /** Set when the product is out of scope (accessory, kids, ...). */
  excluded?: string;
  /** Set when the user picked the category: what we had guessed (null: no guess or excluded). */
  guessed?: string | null;
}

export interface CategoryInput {
  title: string;
  url: string;
  breadcrumbs: string[];
  storeType: string | null;
  /** The main part's fibers, if known: breaks ties for a few nouns (taxonomy §4.1 rule 4). */
  fibers?: Record<string, number> | null;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const wordRe = (k: string) => new RegExp(`(?<![\\p{L}\\-])${esc(k.toLowerCase())}(?![\\p{L}\\-])`, 'gu');

// Words that can belong to more than one category; context decides.
const AMBIGUOUS: Record<string, string[]> = {
  trunk: ['underwear', 'swimwear'], trunks: ['underwear', 'swimwear'],
  short: ['trousers', 'performance_bottom', 'swimwear', 'jeans'], shorts: ['trousers', 'performance_bottom', 'swimwear', 'jeans'],
  bra: ['underwear', 'performance_bottom'], tights: ['performance_bottom'], vest: ['insulated', 'sweater', 'tailoring', 'performance_top'],
  jacket: ['coat', 'insulated', 'technical_shell', 'tailoring', 'jeans'],
  // "Midweight Crew" is a tee; "Crew" from a sweats brand is a sweatshirt.
  crew: ['tee', 'sweatshirt', 'sweater'], crewneck: ['tee', 'sweatshirt', 'sweater'], 'crew neck': ['tee', 'sweatshirt', 'sweater'],
};
const INSULATED_HINT = /(?<!button[- ])\bdown\b|\bpuffer\b|\bquilted\b|\binsulated\b|\bpadded\b|\bprimaloft\b|\bthermoball\b/i;
const OUTER_NOUN = /\b(jacket|coat|vest|parka|gilet|hoodie|shacket|shirt jacket|bomber)\b/i;
const DENIM_HINT = /\b(denim|selvedge|selvage|trucker)\b/i;
const DRESS_SOCK_HINT = /\b(dress|trouser|otc)\b/i;
// Nouns whose category depends on the fabric (research/categories.md, "Fiber breaks ties").
const SHIRT_JACKET = /^(overshirt|shirt jacket|shirt-jacket|shacket)$/;
const WOOL_HOODIE = /^(hoodie|hoody|zip hoodie|jogger|joggers)$/;
const WOOLLY = ['wool', 'merino', 'cashmere', 'alpaca', 'mohair', 'camel', 'yak', 'angora', 'vicuna', 'guanaco', 'qiviut'];
const woolShare = (f?: Record<string, number> | null) => (f ? WOOLLY.reduce((s, k) => s + (f[k] ?? 0), 0) : 0);

function contextScores(input: CategoryInput): Map<string, number> {
  const ctx = `${input.breadcrumbs.join(' / ')} | ${input.storeType ?? ''}`.toLowerCase();
  const path = (() => {
    try {
      return new URL(input.url).pathname.toLowerCase();
    } catch {
      return '';
    }
  })();
  const scores = new Map<string, number>();
  for (const [id, c] of Object.entries(CATEGORIES)) {
    let s = 0;
    for (const t of c.breadcrumbTerms ?? []) if (wordRe(t).test(ctx)) s += 2;
    for (const u of c.urlPatterns ?? []) if (path.includes(u.toLowerCase())) s += 1;
    if (s) scores.set(id, s);
  }
  return scores;
}

export function categorize(input: CategoryInput): CategoryResult {
  const title = ` ${input.title.toLowerCase()} `;
  const g = GLOBAL;

  // Out of scope: kids, accessories, shoes, bags...
  const kids = g.outOfScopeAudience;
  const crumbs = input.breadcrumbs.join(' ').toLowerCase();
  if (kids.keywords.some((k) => wordRe(k).test(title)) || kids.breadcrumbTerms.some((k) => wordRe(k).test(crumbs))) {
    return { category: null, confidence: 'medium', matched: 'kids', excluded: kids.message };
  }

  // Garment words in the title: rightmost end wins, then longest.
  let best: { id: string; word: string; end: number } | null = null;
  for (const [id, c] of Object.entries(CATEGORIES)) {
    for (const k of c.keywords ?? []) {
      for (const m of title.matchAll(wordRe(k))) {
        const end = m.index! + k.length;
        if (!best || end > best.end || (end === best.end && k.length > best.word.length)) best = { id, word: k, end };
      }
    }
  }
  const nonApparel = g.nonApparelKeywords.find(
    (k) => wordRe(k).test(title) && !g.nonApparelPhraseExceptions.some((x) => title.includes(x)),
  );
  const NOT_CLOTHING = 'This doesn’t look like clothing we grade.';
  // "Soft Bra + Take Back Bag": a bundled add-on, not the product.
  const addOn = (at: number) => !!best && /\+|\bwith\b|\band\b/.test(title.slice(best.end, at));
  if (nonApparel && (!best || (title.lastIndexOf(nonApparel) > best.end - best.word.length && !addOn(title.lastIndexOf(nonApparel))))) {
    return { category: null, confidence: 'medium', matched: nonApparel, excluded: NOT_CLOTHING };
  }
  // No garment word in the title, but the store files it under shoes or bags.
  if (!best) {
    const filed = [input.storeType ?? '', input.breadcrumbs[input.breadcrumbs.length - 1] ?? ''].join(' | ').toLowerCase();
    const k = g.nonApparelKeywords.find((k) => wordRe(k).test(filed) || wordRe(`${k}s`).test(filed));
    if (k) return { category: null, confidence: 'low', matched: `filed under ${k}`, excluded: NOT_CLOTHING };
  }

  const context = contextScores(input);
  const bestContext = [...context.entries()].sort((a, b) => b[1] - a[1])[0];

  if (!best) {
    if (bestContext) return { category: bestContext[0], confidence: 'low', matched: 'breadcrumbs/URL' };
    return { category: null, confidence: 'low', matched: null };
  }

  // Puffers: "Down Sweater Jacket", "Quilted Vest".
  if (INSULATED_HINT.test(title) && OUTER_NOUN.test(title) && best.id !== 'insulated') {
    return { category: 'insulated', confidence: 'medium', matched: `${best.word} + insulation word` };
  }

  // Denim jackets are denim: "Trucker Jacket", "Jacket in Selvedge".
  if (best.word === 'jacket' && DENIM_HINT.test(title)) return { category: 'jeans', confidence: 'medium', matched: 'jacket + denim word' };
  // "Dress OTC Socks", "Trouser Socks".
  if (best.id === 'socks' && DRESS_SOCK_HINT.test(title)) return { category: 'dress_socks', confidence: 'medium', matched: `${best.word} + dress word` };
  // Fiber breaks ties: a wool shirt-jacket is a coat, a wool hoodie is a sweater.
  const wool = woolShare(input.fibers);
  if (wool >= 50 && SHIRT_JACKET.test(best.word)) return { category: 'coat', confidence: 'medium', matched: `${best.word} + wool` };
  if (wool >= 50 && WOOL_HOODIE.test(best.word)) return { category: 'sweater', confidence: 'medium', matched: `${best.word} + wool` };

  // Ambiguous words: let breadcrumbs, URL and store type choose among the candidates.
  const options = AMBIGUOUS[best.word];
  if (options) {
    const pick = options.map((id) => [id, context.get(id) ?? 0] as const).sort((a, b) => b[1] - a[1])[0];
    if (pick[1] > 0 && pick[0] !== best.id) return { category: pick[0], confidence: 'medium', matched: `${best.word} + context` };
    return { category: best.id, confidence: pick[1] > 0 ? 'high' : 'low', matched: best.word };
  }

  const agrees = !bestContext || bestContext[0] === best.id || (context.get(best.id) ?? 0) > 0;
  return { category: best.id, confidence: agrees ? 'high' : 'medium', matched: best.word };
}
