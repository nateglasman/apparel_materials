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
    // Milestone 5 pages
    ['Renew Oversized Puffer Bomber', 'insulated'],
    ['The Jackson Jacket in Rinsed Nep Hemp Selvedge', 'jeans'],
    ["Men's Assorted Pattern Dress OTC Socks, 3 Pairs", 'dress_socks'],
    ['Dr. Seuss Grinch Pajama Pants for Women', 'sleepwear'],
    ['Washable Silk Tee Short Set', 'sleepwear'],
    ['The Seychelles One Piece - Eco Nylon', 'swimwear'],
    ["Men's Midweight Crew in Natural", 'tee'],
    ["Men's Vintage Freestyle Snow Suit", 'insulated'],
    ['Vintage Freestyler Ski Jacket', 'insulated'],
    ['Alpine Ski Shell Jacket', 'technical_shell'],
    ['Maisha Audie Kimono', 'dress_skirt'],
    ['Embroidered Kimono Jacket', 'dress_skirt'],
    ['Silk Kimono Robe', 'sleepwear'],
    ['Organic Cotton Triangle Soft Bra + Trashie Take Back Bag', 'underwear'],
  ])('%s → %s', (title, want) => expect(c(title).category).toBe(want));
  it('bandanas are not graded', () => expect(c('Paisley Bandana').excluded).toBeTruthy());
  it('kids clothing is not graded', () => expect(c("Kids' Cotton Sweater").excluded).toBeTruthy());
  it('a wool overshirt is a coat, a cotton one a shirt', () => {
    const f = (fibers: Record<string, number>) => categorize({ title: 'The CPO Overshirt', url: 'https://example.com/p/x', breadcrumbs: [], storeType: null, fibers }).category;
    expect(f({ wool: 100 })).toBe('coat');
    expect(f({ cotton: 100 })).toBe('shirt');
  });
  it('a wool hoodie is a sweater', () =>
    expect(categorize({ title: 'The Woolaroo Hoodie', url: 'https://example.com/p/x', breadcrumbs: [], storeType: null, fibers: { wool: 100 } }).category).toBe('sweater'));
  it('no garment word, but filed under shoes: not graded', () =>
    expect(categorize({ title: "Men's Wool Runner NZ Mid", url: 'https://example.com/p/x', breadcrumbs: [], storeType: 'Shoes' }).excluded).toBeTruthy());
  it('swim trunks found from breadcrumbs', () => expect(c('All Day Trunk', ['Men', 'Swim']).category).toBe('swimwear'));
});
