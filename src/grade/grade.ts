/**
 * Step 4 of the pipeline: the grade. Implements research/rubric.md (v1.2).
 *
 * Pure function: same input, same output, no page or network access. Every
 * number it uses comes from the three JSON files, so the rubric can change
 * without touching this code. `lines` records the working, step by step, for
 * the debug view.
 */
import { CATEGORIES, FIBERS, GLOBAL, PRICE_BANDS, TIERS, type Category, type PriceBand, type Rating, type Tier } from '../data';
import { fibersMentioned, type Fill } from '../extract/composition';

export type Letter = 'A' | 'B' | 'C' | 'D' | 'F';
export type Grade = Letter | '✓' | '?' | '–';

export interface GradeInput {
  category: string;
  title: string;
  /** Product text, searched for quality keywords (Supima, micron, 9.5-oz...). */
  text?: string;
  /** Compositions found on the page. The main one should come first. */
  parts: { label: string | null; fibers: Record<string, number> }[];
  /** Fibers listed without percentages ("Merino Wool, Spandex"), if that's all there is. */
  namesOnly?: string[] | null;
  fill?: Fill | null;
  price: number | null;
  originalPrice?: number | null;
  packSize?: number | null;
  currency?: string | null;
}

export interface FiberLine {
  fiber: string;
  pct: number;
  rating: Rating;
  points: number;
  note?: string;
}

export interface Reason {
  text: string;
  /** How far it moved the material score (points). Negative = worse. */
  impact: number;
}

export interface GradeResult {
  grade: Grade;
  /** "Great value", "Fair", "Right fiber", ... */
  word: string;
  /** The one-line reason shown under the grade. */
  summary: string;
  reasons: Reason[];
  confidence: 'high' | 'medium' | 'low';
  material?: number;
  expected?: number;
  gap?: number;
  tier?: Tier;
  unitPrice?: number;
  fullPrice?: { price: number; grade: Letter };
  gradedPart?: { label: string | null; fibers: Record<string, number>; estimated: boolean };
  fiberLines: FiberLine[];
  caps: string[];
  lines: string[];
}

export const WORDS: Record<Grade, string> = {
  A: 'Great value',
  B: 'Good value',
  C: 'Fair',
  D: 'Poor value',
  F: 'Overpriced',
  '✓': 'Right fiber',
  '?': 'Not enough info',
  '–': 'Not graded',
};

// How each category is named in a sentence: "$200 for 40% synthetic in a sweater".
const NOUN: Record<string, string> = {
  sweater: 'a sweater', sweatshirt: 'a sweatshirt', tee: 'a T-shirt', shirt: 'a shirt',
  dress_skirt: 'a dress or skirt', jeans: 'jeans', trousers: 'trousers', tailoring: 'tailoring',
  coat: 'a coat', insulated: 'a puffer', technical_shell: 'a rain shell', underwear: 'underwear',
  sleepwear: 'sleepwear', socks: 'socks', dress_socks: 'dress socks', swimwear: 'swimwear',
  performance_top: 'a performance top', performance_bottom: 'activewear',
};

// Where ✓ applies, how the one-liner names the garment.
const RIGHT_FOR: Record<string, string> = { performance_bottom: 'activewear', performance_top: 'activewear', swimwear: 'swimwear' };

const POINTS: Record<Exclude<Rating, 'premium'>, number> = { standard: 75, acceptable: 50, red_flag: 15 };
const RED_FLAG_POINTS = 15;
const ORDER = 'ABCDF';
const r1 = (x: number) => Math.round(x * 10) / 10;
const money = (x: number) => '$' + x.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(x) ? 0 : 2, maximumFractionDigits: 2 });
/** "polyester", "polyester and nylon", "polyester, nylon and viscose" */
const list = (xs: string[]) => (xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

/** Premium points scale with raw fiber cost: 85 (tier ≤3), 95 (tier 4), 100 (tier 5). */
const premiumPoints = (fiber: string) => {
  const t = FIBERS[fiber]?.baseTier ?? 1;
  return t >= 5 ? 100 : t === 4 ? 95 : 85;
};

export function letterFor(gap: number): Letter {
  return gap >= 15 ? 'A' : gap >= 5 ? 'B' : gap >= -5 ? 'C' : gap >= -15 ? 'D' : 'F';
}

// ---------- price ----------

/** Garment-type variants: polos, skirts, shorts, suits have their own bands. */
export function bandFor(category: string, title: string): PriceBand & { variant?: string } {
  const pb = PRICE_BANDS[category];
  const t = title.toLowerCase();
  for (const v of pb.variants ?? []) {
    if (v.excludeIfAlso?.some((k) => t.includes(k))) continue;
    if (v.match.some((k) => new RegExp(`\\b${k}\\b`).test(t))) return { ...pb, bands: v.bands, anchors: v.anchors, variant: v.match[0] };
  }
  return pb;
}

export function tierOf(pb: PriceBand, price: number): Tier {
  for (const t of TIERS) {
    const hi = pb.bands[t][1];
    if (hi == null || price < hi) return t;
  }
  return 'luxury';
}

/**
 * The material score this price usually buys: linear in log(price) between the
 * tier anchors, sloping down to (mass − 10) at the bottom of the mass band.
 */
function marketScore(pb: PriceBand, price: number): number {
  const exp = pb.expected!;
  const pts = TIERS.map((t) => [Math.log(pb.anchors[t]), exp[t]] as const);
  const lp = Math.log(price);
  const floor = [Math.log(pb.bands.mass[0]), exp.mass - 10] as const;
  if (lp <= pts[0][0]) {
    if (lp <= floor[0]) return floor[1];
    return floor[1] + ((lp - floor[0]) / (pts[0][0] - floor[0])) * (pts[0][1] - floor[1]);
  }
  for (let i = 0; i < 3; i++) {
    if (lp <= pts[i + 1][0]) return pts[i][1] + ((lp - pts[i][0]) / (pts[i + 1][0] - pts[i][0])) * (pts[i + 1][1] - pts[i][1]);
  }
  return pts[3][1];
}

/**
 * Rubric v1.2: above the premium anchor, every doubling of the price must buy
 * at least this many points of material. In jeans, tees, swimwear and leggings
 * the market's curve is nearly flat at the top ($795 jeans are cotton, like $49
 * ones), so without this a high price cost nothing and "$795, 98% cotton" got
 * the same C as "$250, 98% cotton". The question is whether the fabric is worth
 * the price, so past the point where better fabric exists, the price has to be
 * explained by something else, and the grade says so.
 */
export const MIN_RISE_PER_DOUBLING = 7;
/** The floor stops at the score of the top fibers (cashmere 95): the best fabric there is can't fall short of a price. */
export const FLOOR_CAP = 95;

function fabricFloor(pb: PriceBand, price: number): number {
  const p0 = pb.anchors.premium;
  return price <= p0 ? -Infinity : Math.min(FLOOR_CAP, marketScore(pb, p0) + MIN_RISE_PER_DOUBLING * Math.log2(price / p0));
}

/** The material score a price should buy: what the market sells there, or the v1.2 floor, whichever is higher. */
export function expectedScore(pb: PriceBand, price: number): number {
  return Math.max(marketScore(pb, price), fabricFloor(pb, price));
}

/** True when the price is past what any fabric in this category explains (the v1.2 floor is what's setting the bar). */
export function priceOutrunsFabric(pb: PriceBand, price: number): boolean {
  return fabricFloor(pb, price) > marketScore(pb, price) + 1;
}

// ---------- which part, and estimated shares ----------

const SECONDARY = /lining|pocket|rib|trim|contrast|yoke|gusset|mesh|interior|back|fill|insulation/;
const complete = (f: Record<string, number>) => {
  const s = Object.values(f).reduce((a, b) => a + b, 0);
  return s >= 97 && s <= 103;
};

function pickGradedPart(cat: Category, parts: GradeInput['parts']) {
  const usable = parts.filter((p) => complete(p.fibers));
  for (const want of cat.gradedPart ?? ['first']) {
    if (want === 'first') {
      const p = usable.find((x) => !x.label || !SECONDARY.test(x.label));
      if (p) return p;
    } else {
      const p = usable.find((x) => x.label?.includes(want) && !/lining/.test(x.label));
      if (p) return p;
    }
  }
  return undefined;
}

const SMALL_FIBERS = new Set(['elastane', 'metallic', 'other']);
const DECAY: Record<number, number[]> = { 1: [100], 2: [70, 30], 3: [60, 30, 10], 4: [55, 25, 15, 5] };

/** Names without percentages: labels list fibers in descending order, so assign shares by position. */
export function estimateShares(names: string[]): Record<string, number> {
  const small = names.filter((n) => SMALL_FIBERS.has(n));
  const main = names.filter((n) => !SMALL_FIBERS.has(n)).slice(0, 4);
  const out: Record<string, number> = {};
  const rest = 100 - small.length * 3;
  const split = DECAY[main.length] ?? [];
  main.forEach((f, i) => (out[f] = r1((split[i] * rest) / 100)));
  small.forEach((f) => (out[f] = 3));
  return out;
}

// ---------- bonuses and title claims ----------

/** Share of a fiber for "requires" checks. Merino counts as wool. */
const share = (fibers: Record<string, number>, key: string) =>
  key === 'wool' ? (fibers.wool ?? 0) + (fibers.merino ?? 0) : (fibers[key] ?? 0);

const hasWord = (text: string, phrase: string) => new RegExp(`(?<![\\p{L}])${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'iu').test(text);

function findBonuses(cat: Category, fibers: Record<string, number>, text: string, parts: GradeInput['parts'], title = text): Reason[] {
  const found: Reason[] = [];
  for (const b of cat.bonuses ?? []) {
    if (b.requires && Object.entries(b.requires).some(([f, min]) => share(fibers, f) < min)) continue;
    if (Array.isArray(b.match)) {
      const k = b.match.find((m) => hasWord(b.inTitle ? title : text, m));
      if (k) found.push({ text: `${k[0].toUpperCase()}${k.slice(1)} (+${b.points})`, impact: b.points });
    } else if (b.match === 'micron') {
      // "15.8–16.2 microns": use the top of the range.
      const m = text.match(/(\d{1,2}(?:\.\d)?)\s*(?:[-–]\s*(\d{1,2}(?:\.\d)?))?\s*(?:µm|microns?|mic)\b/i);
      const micron = m ? Number(m[2] ?? m[1]) : null;
      if (micron && ((share(fibers, 'cashmere') >= 50 && micron <= 16.5) || (share(fibers, 'merino') >= 50 && micron <= 18.5))) {
        found.push({ text: `Fine fiber: ${micron} micron (+${b.points})`, impact: b.points });
      }
    } else if (b.match === 'weight') {
      const gsmMin = Number(b.rule?.match(/>=\s*(\d+)\s*gsm/)?.[1] ?? Infinity);
      const ozMin = Number(b.rule?.match(/>=\s*(\d+)\s*oz/)?.[1] ?? Infinity);
      const gsm = Number(text.match(/(\d{3})\s*(?:gsm|g\/m²|g\/m2)\b/i)?.[1] ?? 0);
      const oz = Number(text.match(/(\d{1,2}(?:\.\d+)?)[-\s]?oz\b/i)?.[1] ?? 0);
      const heavy = /\bheavyweight\b|\bloopwheel/i.test(text);
      if (gsm >= gsmMin || oz >= ozMin || heavy) {
        found.push({ text: `Heavyweight fabric${oz ? ` (${oz} oz)` : gsm ? ` (${gsm} gsm)` : ''} (+${b.points})`, impact: b.points });
      }
    } else if (b.match === 'super_s') {
      const s = Number(text.match(/super\s*(\d{3})['’]?s\b/i)?.[1] ?? 0);
      if (s >= 100) found.push({ text: `Super ${s}s wool (+${b.points})`, impact: b.points });
    }
  }
  // Lining (coats, tailoring): mostly cupro, silk, viscose or wool.
  const lb = cat.liningBonus;
  const lining = parts.find((p) => p.label && /lining/.test(p.label) && complete(p.fibers));
  if (lb && lining) {
    const best = lb.fibers.map((f) => [f, lining.fibers[f] ?? 0] as const).sort((a, b) => b[1] - a[1])[0];
    if (best[1] >= lb.minPct) found.push({ text: `${best[0][0].toUpperCase()}${best[0].slice(1)} lining (+${lb.points})`, impact: lb.points });
  }
  return found;
}

// Colour names that are also fibers: "Coat in Camel", "Tee - Linen".
const COLOUR_USE = /(?:\bin|[-–,|])\s*(?:\p{L}+\s+)?$/u;

function titleClaims(title: string, fibers: Record<string, number>): Reason[] {
  const tc = GLOBAL.titleClaim;
  const out: Reason[] = [];
  const seen = new Set<string>();
  for (const m of fibersMentioned(title)) {
    const fam = FIBERS[m.fiber]?.family;
    if (!tc.appliesToFamilies.includes(fam) && !tc.appliesToFibers.includes(m.fiber)) continue;
    if (seen.has(m.fiber)) continue;
    seen.add(m.fiber);
    if (['camel', 'linen'].includes(m.fiber) && COLOUR_USE.test(title.slice(0, m.index))) continue;
    const pct = share(fibers, m.fiber);
    const blend = new RegExp(`${m.name}[\\s-]+blend`, 'i').test(title);
    const min = blend ? tc.blendPhraseMinPct : tc.mentionMinPct;
    if (pct === 0) out.push({ text: `Title says ${m.name.toLowerCase()}, but there is none (−${tc.penaltyAbsent})`, impact: -tc.penaltyAbsent });
    else if (pct < min) out.push({ text: `Title says ${m.name.toLowerCase()}${blend ? ' blend' : ''}; it's ${pct}% (−${tc.penaltyBelowMin})`, impact: -tc.penaltyBelowMin });
  }
  return out;
}

// ---------- the grade ----------

function notGraded(grade: '?' | '–', summary: string, lines: string[] = []): GradeResult {
  return { grade, word: WORDS[grade], summary, reasons: [], confidence: 'low', fiberLines: [], caps: [], lines };
}

export function grade(input: GradeInput): GradeResult {
  const cat = CATEGORIES[input.category];
  if (!cat) return notGraded('?', "Couldn't tell what kind of garment this is.");
  if (cat.gradeable === false) return notGraded('–', cat.notGradeableMessage ?? cat.notGradeableReason ?? 'This kind of garment is not graded.');
  if (input.currency && input.currency !== 'USD') return notGraded('?', 'Grades are only calibrated for US dollar prices.');
  if (input.price == null || !(input.price > 0)) return notGraded('?', 'No price yet. Pick a size or colour.');

  const pack = input.packSize && input.packSize > 1 ? input.packSize : 1;
  const unitPrice = input.price / pack;
  const pb = bandFor(input.category, input.title);
  const tier = tierOf(pb, unitPrice);
  const lines: string[] = [];
  if (pack > 1) lines.push(`${pack}-pack: ${money(input.price)} ÷ ${pack} = ${money(r1(unitPrice * 100) / 100)} each`);
  const text = `${input.title} ¦ ${input.text ?? ''}`;

  // Leather, faux leather, sequins: fiber content doesn't describe the value.
  const ng = GLOBAL.notGradeableMaterials;
  if (ng.keywords.some((k) => hasWord(input.title, k))) return notGraded('–', ng.message);

  let material: number;
  let redShare = 0;
  let confidence: GradeResult['confidence'] = 'high';
  const fiberLines: FiberLine[] = [];
  const reasons: Reason[] = [];
  let graded: GradeResult['gradedPart'];
  let fibers: Record<string, number> = {};

  if (cat.gradeMode === 'fill') {
    // Puffers are graded on what's inside.
    const f = input.fill;
    if (!f) return notGraded('?', 'The insulation isn’t named, and it’s what you pay for here.');
    let key: string;
    if (f.type === 'down') {
      if (f.downPct != null && f.downPct < 70) key = 'down_share_below_70pct';
      else if (f.fillPower == null) key = 'down_fp_unknown';
      else key = f.fillPower >= 800 ? 'down_fp_800_plus' : f.fillPower >= 700 ? 'down_fp_700_799' : f.fillPower >= 600 ? 'down_fp_600_699' : f.fillPower >= 500 ? 'down_fp_500_599' : 'down_fp_below_500';
    } else key = f.type;
    material = cat.fillScores![key];
    const desc = f.type === 'down' ? `Down${f.fillPower ? `, ${f.fillPower} fill power` : ', fill power not stated'}${f.downPct ? ` (${f.downPct}% down)` : ''}` : f.type === 'branded_synthetic' ? 'Branded synthetic fill' : f.type === 'wool_fill' ? 'Wool fill' : 'Generic synthetic fill';
    reasons.push({ text: desc, impact: material - 75 });
    lines.push(`fill: ${desc} → ${key} = ${material}`);
  } else {
    // Steps 1–2: weighted points, with allowances, caps and token-luxury rules.
    const part = pickGradedPart(cat, input.parts);
    let estimated = false;
    if (part) fibers = part.fibers;
    else if (input.namesOnly?.length) {
      fibers = estimateShares(input.namesOnly);
      estimated = true;
      confidence = 'low';
      lines.push(`names only (${input.namesOnly.join(', ')}): estimated ${JSON.stringify(fibers)}`);
    } else {
      const s = unitPrice >= pb.anchors.premium ? `No materials listed for a ${money(input.price)} item. Check the label before buying.` : 'No materials listed.';
      return notGraded('?', s);
    }
    graded = { label: part?.label ?? null, fibers, estimated };
    const leatherish = (fibers.leather ?? 0) >= ng.minSharePct;
    if (leatherish) return notGraded('–', ng.message);
    const sum = Object.values(fibers).reduce((a, b) => a + b, 0);
    if (Math.abs(sum - 100) > 3 && confidence === 'high') confidence = 'medium';

    let num = 0, den = 0, red = 0;
    for (const [fiber, pct] of Object.entries(fibers)) {
      const spec = fiber === 'other' ? 'acceptable' : (cat.fiberRatings[fiber] ?? cat.defaultRating);
      const s = typeof spec === 'string' ? { rating: spec } : spec;
      let rest = pct;
      const ignore = Math.min(rest, s.ignoreUpToPct ?? GLOBAL.alwaysIgnoreUpToPct[fiber] ?? 0);
      if (ignore > 0) {
        lines.push(`${fiber} ${pct}%: first ${ignore}% ignored (functional)`);
        rest -= ignore;
      }
      if (rest <= 0) continue;
      let within = rest, excess = 0;
      if (s.maxPct != null && pct > s.maxPct) {
        excess = pct - s.maxPct;
        within = rest - excess;
      }
      let pts = s.rating === 'premium' ? premiumPoints(fiber) : POINTS[s.rating];
      let note: string | undefined;
      const f = FIBERS[fiber];
      if (s.rating === 'premium' && f?.tokenThresholdPct != null) {
        const t = f.tokenThresholdPct, full = f.fullCreditPct ?? t;
        if (pct < t) {
          pts = 75;
          note = `token amount (under ${t}%)`;
          reasons.push({ text: `Only ${pct}% ${fiber}: a token amount`, impact: 0 });
        } else if (pct < full) {
          pts = 75 + ((premiumPoints(fiber) - 75) * (pct - t)) / (full - t);
          note = `partial credit (${t}–${full}%)`;
        }
      }
      if (within > 0) {
        num += within * pts;
        den += within;
        if (s.rating === 'red_flag') red += within;
        fiberLines.push({ fiber, pct: within, rating: s.rating, points: r1(pts), note });
        lines.push(`${fiber} ${within}% × ${r1(pts)} (${s.rating}${note ? ', ' + note : ''})`);
      }
      if (excess > 0) {
        num += excess * RED_FLAG_POINTS;
        den += excess;
        red += excess;
        fiberLines.push({ fiber, pct: excess, rating: 'red_flag', points: RED_FLAG_POINTS, note: `over the ${s.maxPct}% limit` });
        lines.push(`${fiber} ${excess}% over max ${s.maxPct}% × 15 (red flag)`);
      }
    }
    if (den === 0) return notGraded('?', 'Only trace fibers listed.', lines);
    material = num / den;
    redShare = (red / den) * 100;
    lines.push(`base = ${r1(num)} / ${den} = ${r1(material)}`);
    // Each fiber's pull on the score, relative to an all-"standard" garment.
    const pull = new Map<string, number>();
    for (const fl of fiberLines) pull.set(fl.fiber, (pull.get(fl.fiber) ?? 0) + (fl.pct * (fl.points - 75)) / den);
    for (const [fiber, impact] of pull) {
      const pct = fibers[fiber];
      const lines_ = fiberLines.filter((x) => x.fiber === fiber);
      const noun = NOUN[input.category] ?? 'this category';
      const over = lines_.find((x) => x.note?.startsWith('over'))?.note?.match(/(\d+)%/)?.[1];
      const text = over
        ? `${pct}% ${fiber} (fine up to ${over}% in ${noun})`
        : `${pct}% ${fiber} (${lines_[0].rating.replace('_', ' ')} in ${noun})`;
      if (Math.abs(impact) >= 0.5) reasons.push({ text, impact: r1(impact) });
    }
  }

  // Step 2e/2d: bonuses (capped, withheld if mostly cost-cut fibers) and title-claim penalties.
  if (cat.gradeMode !== 'fill') {
    const bonuses = findBonuses(cat, fibers, text, input.parts, input.title);
    const allowed = redShare < GLOBAL.bonusWithheldAtRedFlagSharePct;
    const total = allowed ? Math.min(10, bonuses.reduce((a, b) => a + b.impact, 0)) : 0;
    for (const b of bonuses) lines.push(`bonus: ${b.text}${allowed ? '' : ' — withheld, too many red-flag fibers'}`);
    if (allowed) reasons.push(...bonuses);
    const claims = titleClaims(input.title, fibers);
    for (const c of claims) lines.push(`penalty: ${c.text}`);
    reasons.push(...claims);
    material = material + total + claims.reduce((a, c) => a + c.impact, 0);
  }
  material = Math.max(0, Math.min(100, material));

  // Steps 3–4: expected score for the price, gap, letter, caps.
  const expected = expectedScore(pb, unitPrice);
  const gap = material - expected;
  const caps: string[] = [];
  const capLetter = (g: Letter, t: Tier): Letter => {
    let out = g;
    if (redShare >= GLOBAL.redFlagCap.redFlagSharePct && ORDER.indexOf(out) < ORDER.indexOf('C')) out = 'C';
    if (t === 'mass' && out === 'F') out = 'D';
    return out;
  };
  const raw = letterFor(gap);
  const letter = capLetter(raw, tier);
  if (letter !== raw) caps.push(raw === 'F' ? 'Mass-market price: worst grade is D' : 'Mostly red-flag fibers: capped at C');
  lines.push(`expected at ${money(unitPrice)} (${tier}${pb.variant ? ', ' + pb.variant : ''}) = ${r1(expected)}; gap ${r1(gap)} → ${raw}${letter !== raw ? ' → ' + letter : ''}`);

  let grade: Grade = letter;
  let summary: string;
  const rf = cat.rightFiberVerdict;
  const rfShare = rf ? rf.fibers.reduce((a, f) => a + (fibers[f] ?? 0), 0) : 0;
  if (rf && rfShare >= rf.minPct) {
    grade = '✓';
    const top = Object.entries(fibers).sort((a, b) => b[1] - a[1])[0][0];
    summary = `${top[0].toUpperCase()}${top.slice(1)} is right for ${RIGHT_FOR[input.category] ?? NOUN[input.category] ?? 'this'}`;
    lines.push(`right-fiber share ${rfShare}% ≥ ${rf.minPct}% → ✓`);
  } else {
    summary = summarize(letter, reasons, unitPrice, fibers, priceOutrunsFabric(pb, unitPrice));
  }

  let fullPrice: GradeResult['fullPrice'];
  if (grade !== '✓' && input.originalPrice && input.originalPrice > input.price) {
    const up = input.originalPrice / pack;
    fullPrice = { price: input.originalPrice, grade: capLetter(letterFor(material - expectedScore(pb, up)), tierOf(pb, up)) };
  }

  reasons.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));
  return {
    grade, word: WORDS[grade], summary, reasons, confidence,
    material: r1(material), expected: r1(expected), gap: r1(gap), tier, unitPrice: r1(unitPrice * 100) / 100,
    fullPrice, gradedPart: graded, fiberLines, caps, lines,
  };
}

const SYNTHETIC = new Set(['synthetic']);

/**
 * The one line under the grade. Short on purpose: the shopper is already on
 * the product page, so no garment noun. "35% acrylic for $348".
 */
function summarize(letter: Letter, reasons: Reason[], unitPrice: number, fibers: Record<string, number>, outrun = false): string {
  const price = money(unitPrice);
  const claim = reasons.find((r) => r.text.startsWith('Title says'));
  if (claim && ORDER.indexOf(letter) >= ORDER.indexOf('C')) return claim.text.replace(/ \(−\d+\)$/, '');
  if (letter === 'D' || letter === 'F') {
    const token = reasons.find((r) => r.text.startsWith('Only '));
    // Fibers that pulled the score down by at least a point; "other" (unnamed) isn't worth naming.
    const bad = Object.entries(fibers).filter(([f]) => f !== 'other' && reasons.some((r) => r.impact <= -1 && r.text.startsWith(`${fibers[f]}% ${f}`)));
    if (bad.length) {
      const pct = bad.reduce((a, [, v]) => a + v, 0);
      const allSynthetic = bad.length > 1 && bad.every(([f]) => SYNTHETIC.has(FIBERS[f]?.family));
      // One fiber by name; several synthetics as "40% synthetic"; otherwise each with its share.
      const what = allSynthetic ? `${Math.round(pct)}% synthetic` : list(bad.map(([f, v]) => `${Math.round(v)}% ${f}`));
      return `${what} for ${price}`;
    }
    if (token) return `${token.text.replace(': a token amount', '')} for ${price}`;
    // Good fabric, but no fabric explains this price: "The fabric doesn't explain $795".
    if (outrun) return `The fabric doesn’t explain ${price}`;
    return `Cheaper materials than ${price} usually buys`;
  }
  if (letter === 'A' || letter === 'B') {
    const best = Object.entries(fibers).sort((a, b) => b[1] - a[1])[0];
    return best ? `${Math.round(best[1])}% ${best[0]} for ${price}` : `Better materials than ${price} usually buys`;
  }
  return `About what ${price} buys`;
}
