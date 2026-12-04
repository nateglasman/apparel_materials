// Categorization on the 30 retailer fixtures (full check comes in milestone 5).
import { describe, expect, it } from 'vitest';
import expected from '../../test/expected/products.json';
import { loadFixture } from '../../test/fixtures';
import { extractProduct } from '../extract/product';
import { categorize } from './category';

const cases = Object.entries(expected).filter(([k]) => !k.startsWith('_')) as [string, { category: string }][];

describe('categorize on retailer fixtures', () => {
  it.each(cases)('%s', (name, want) => {
    const { document, url, feed } = loadFixture(name);
    const p = extractProduct(document, url, feed);
    const r = categorize({ title: p.title, url, breadcrumbs: p.breadcrumbs, storeType: p.storeType });
    expect(r.category, `${p.title} | crumbs: ${p.breadcrumbs.join(' > ')} | type: ${p.storeType} | matched: ${r.matched}`).toBe(want.category);
  });
});

describe('categorize: edge garments', () => {
  const c = (title: string, breadcrumbs: string[] = [], url = 'https://example.com/p/x') => categorize({ title, url, breadcrumbs, storeType: null });
  it.each([
    ['Shirt Dress', 'dress_skirt'],
    ['Oxford Dress Shirt', 'shirt'],
    ['Down Sweater Jacket', 'insulated'],
    ['Quilted Shacket', 'insulated'],
    ['Flannel Shacket', 'shirt'],
    ['Tennis Skort', 'performance_bottom'],
    ['Pleated Skort', 'dress_skirt'],
    ['Cashmere Crewneck', 'sweater'],
    ['Merino Dress Socks', 'dress_socks'],
    ['High-Rise Leggings', 'performance_bottom'],
  ])('%s → %s', (title, want) => expect(c(title).category).toBe(want));
  it('bandanas are not graded', () => expect(c('Paisley Bandana').excluded).toBeTruthy());
  it('kids clothing is not graded', () => expect(c("Kids' Cotton Sweater").excluded).toBeTruthy());
  it('swim trunks found from breadcrumbs', () => expect(c('All Day Trunk', ['Men', 'Swim']).category).toBe('swimwear'));
});
