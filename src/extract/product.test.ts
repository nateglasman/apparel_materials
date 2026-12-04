// Milestone 2: price and composition on 30 saved pages from 5 retailers.
import { describe, expect, it } from 'vitest';
import expected from '../../test/expected/products.json';
import { loadFixture } from '../../test/fixtures';
import { extractProduct } from './product';

type Expected = { price: number | null; originalPrice?: number; composition: Record<string, number> | null; namesOnly?: string[] };
const cases = Object.entries(expected).filter(([k]) => !k.startsWith('_')) as [string, Expected][];

const rounded = (f: Record<string, number> | undefined | null) =>
  f ? Object.fromEntries(Object.entries(f).map(([k, v]) => [k, Math.round(v)]).sort()) : null;

describe('extractProduct on retailer fixtures', () => {
  it.each(cases)('%s', (name, want) => {
    const { document, url, feed } = loadFixture(name);
    const got = extractProduct(document, url, feed);
    const debug = JSON.stringify({ title: got.title, price: got.price, main: got.main, parts: got.parts.slice(0, 6).map((p) => [p.label, p.fibers, p.source]) });
    expect(got.price.price, debug).toBe(want.price);
    if (want.originalPrice) expect(got.price.originalPrice, debug).toBe(want.originalPrice);
    expect(rounded(got.main?.fibers), debug).toEqual(rounded(want.composition));
    if (want.namesOnly) expect(got.namesOnly?.sort(), debug).toEqual([...want.namesOnly].sort());
  });
});
