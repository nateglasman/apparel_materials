import { describe, expect, it } from 'vitest';
import { loadFixture } from '../../test/fixtures';
import { detectProductPage } from './product-page';

// Saved product pages from six platforms. Each must be recognised.
const productPages = [
  'pdp-faherty-cardigan', // Shopify
  'pdp-naadam-cashmere', // Shopify
  'pdp-gap-cashsoft', // Gap (custom)
  'pdp-br-topcoat', // Banana Republic (custom)
  'pdp-quince-cashmere', // Quince (custom Next.js)
  'pdp-jcrew-cashmere', // J.Crew (custom)
  'pdp-target-sweater', // Target: no JSON-LD at all
  'pdp-amazon-sweater', // Amazon: no JSON-LD at all
];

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
