import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadFixture } from '../../test/fixtures';
import { detectProductPage } from './product-page';

// Every saved product page: the 30 retailer fixtures (P..-retailer) plus
// Target and J.Crew. Each must be recognised.
const productPages = readdirSync(new URL('../../test/fixtures/', import.meta.url))
  .filter((f) => /^(P\d+-|pdp-|cat-).*\.html\.gz$/.test(f))
  .map((f) => f.replace('.html.gz', ''));

// Listings, searches, a home page and an article. None may be a product page.
const otherPages = [
  'list-faherty-collection',
  'list-gap-sweaters',
  'list-everlane-search',
  'list-quince-sweaters',
  'list-amazon-search',
  'list-target-search',
  'other-naadam-home',
  'other-wikipedia-article',
];

describe('detectProductPage', () => {
  it.each(productPages)('%s is a product page', (name) => {
    const { document, url } = loadFixture(name);
    const r = detectProductPage(document, url);
    expect(r.isProductPage, `${r.reason} ${JSON.stringify(r.signals)}`).toBe(true);
  });

  it.each(otherPages)('%s is not a product page', (name) => {
    const { document, url } = loadFixture(name);
    const r = detectProductPage(document, url);
    expect(r.isProductPage, `${r.reason} ${JSON.stringify(r.signals)}`).toBe(false);
  });
});
