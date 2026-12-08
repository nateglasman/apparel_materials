/**
 * The three rulebook files, bundled into the extension at build time (esbuild
 * inlines JSON imports). Editing a JSON file and rebuilding changes the rubric
 * without touching code.
 */
import fibersJson from '../research/data/fibers.json';
import categoriesJson from '../research/data/categories.json';
import priceBandsJson from '../research/data/price-bands.json';

export type Rating = 'premium' | 'standard' | 'acceptable' | 'red_flag';
export type RatingSpec = Rating | { rating: Rating; maxPct?: number; ignoreUpToPct?: number };
export type Tier = 'mass' | 'mid' | 'premium' | 'luxury';
export const TIERS: Tier[] = ['mass', 'mid', 'premium', 'luxury'];

export interface Fiber {
  synonyms: string[];
  family: string;
  baseTier: number;
  tokenThresholdPct?: number | null;
  fullCreditPct?: number | null;
}

export interface Bonus {
  match: string | string[];
  rule?: string;
  requires?: Record<string, number> | null;
  points: number;
  /** Only count the keyword in the product title (not menus or related products). */
  inTitle?: boolean;
}

export interface Category {
  label: string;
  keywords?: string[];
  breadcrumbTerms?: string[];
  urlPatterns?: string[];
  gradeable?: boolean;
  notGradeableReason?: string;
  /** Short version for the popup. */
  notGradeableMessage?: string;
  gradeMode?: 'fill';
  gradedPart?: string[];
  defaultRating: Rating;
  fiberRatings: Record<string, RatingSpec>;
  bonuses?: Bonus[];
  liningBonus?: { fibers: string[]; minPct: number; points: number };
  fillScores?: Record<string, number>;
  brandedSyntheticFills?: string[];
  perUnitPricing?: boolean;
  rightFiberVerdict?: { fibers: string[]; minPct: number; message: string };
}

export interface Global {
  alwaysIgnoreUpToPct: Record<string, number>;
  titleClaim: {
    mentionMinPct: number;
    blendPhraseMinPct: number;
    penaltyBelowMin: number;
    penaltyAbsent: number;
    appliesToFamilies: string[];
    appliesToFibers: string[];
  };
  redFlagCap: { redFlagSharePct: number; maxGrade: string };
  bonusWithheldAtRedFlagSharePct: number;
  nonApparelKeywords: string[];
  nonApparelPhraseExceptions: string[];
  outOfScopeAudience: { keywords: string[]; breadcrumbTerms: string[]; urlPatterns: string[]; message: string };
  notGradeableMaterials: { keywords: string[]; compositionTriggers: string[]; minSharePct: number; message: string };
}

export interface PriceBand {
  bands: Record<Tier, [number, number | null]>;
  anchors: Record<Tier, number>;
  expected: Record<Tier, number> | null;
  variants?: { match: string[]; excludeIfAlso?: string[]; bands: Record<Tier, [number, number | null]>; anchors: Record<Tier, number> }[];
}

const withoutMeta = <T>(o: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith('_'))) as Record<string, T>;

export const FIBERS = withoutMeta<Fiber>(fibersJson as Record<string, unknown>);
export const STRIP_MODIFIERS: string[] = (fibersJson as { _meta: { _stripModifiers?: string[] } })._meta._stripModifiers ?? [];
export const CATEGORIES = withoutMeta<Category>(categoriesJson as Record<string, unknown>);
export const GLOBAL = (categoriesJson as unknown as { _global: Global })._global;
export const PRICE_BANDS = withoutMeta<PriceBand>(priceBandsJson as Record<string, unknown>);
export type CategoryId = string;
