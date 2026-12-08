// Milestone 5: does categorization pick the right category on real pages?
// The answers are in test/expected/categories.json, set by hand from each page
// (and research/categories.md's rules) before the categorizer was run on it.
// "excluded" means the page should not be graded (kids, shoes, bags).
// Target (PRD): at least 85% right.
import { describe, expect, it } from 'vitest';
import answers from '../../test/expected/categories.json';
import { loadFixture } from '../../test/fixtures';
import { extractProduct } from '../extract/product';
import { categorize } from './category';

const TARGET = 0.85;
const pages = Object.entries(answers as unknown as Record<string, { category: string; note?: string }>).filter(([k]) => !k.startsWith('_'));

describe('categorization on saved pages', () => {
  it(`gets at least ${TARGET * 100}% right`, () => {
    const misses: string[] = [];
    for (const [name, want] of pages) {
      const { document, url, feed } = loadFixture(name);
      const p = extractProduct(document, url, feed);
      const got = categorize({ title: p.title, url, breadcrumbs: p.breadcrumbs, storeType: p.storeType, fibers: p.main?.fibers });
      const gotId = got.category ?? (got.excluded ? 'excluded' : 'unknown');
      if (gotId !== want.category) misses.push(`${name.padEnd(36)} want ${want.category.padEnd(18)} got ${gotId.padEnd(18)} (${got.matched}) "${p.title}"`);
    }
    const right = pages.length - misses.length;
    console.log(`categories: ${right}/${pages.length} right (${((100 * right) / pages.length).toFixed(1)}%)\n${misses.join('\n')}`);
    expect(right / pages.length).toBeGreaterThanOrEqual(TARGET);
  });
});
