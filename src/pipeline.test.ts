// End to end on saved pages: every retailer fixture gets a grade (or a reason it can't).
import { describe, expect, it } from 'vitest';
import expected from '../test/expected/products.json';
import { loadFixture } from '../test/fixtures';
import { gradePage } from './pipeline';

const names = Object.keys(expected).filter((k) => !k.startsWith('_'));

describe('gradePage on retailer fixtures', () => {
  it.each(names)('%s', (name) => {
    const { document, url, feed } = loadFixture(name);
    const r = gradePage(document, url, feed);
    expect(r.detection.isProductPage).toBe(true);
    expect(r.grade?.summary).toBeTruthy();
  });

  it('prints the table', () => {
    const rows = names.map((name) => {
      const { document, url, feed } = loadFixture(name);
      const r = gradePage(document, url, feed);
      const fp = r.grade?.fullPrice ? ` (full price ${r.grade.fullPrice.grade})` : '';
      return `${name.padEnd(20)} ${(r.category?.category ?? '-').padEnd(16)} ${r.grade?.grade}${fp}  ${r.grade?.summary}`;
    });
    console.log(rows.join('\n'));
  });

  it('a non-product page gets no grade', () => {
    const { document, url } = loadFixture('other-wikipedia-article');
    expect(gradePage(document, url).grade).toBeUndefined();
  });
});

describe('a category picked in the popup', () => {
  it('replaces the guess and remembers what the guess was', () => {
    const { document, url, feed } = loadFixture('cos-knitted-jacket');
    const guessed = gradePage(document, url, feed);
    const picked = gradePage(document, url, feed, 'sweater');
    expect(guessed.category?.category).toBe('coat');
    expect(picked.category).toMatchObject({ category: 'sweater', matched: 'chosen by you', guessed: 'coat' });
    expect(picked.grade?.grade).not.toBe(guessed.grade?.grade); // wool is expected in a $229 coat, not a $229 sweater
  });

  it('grades a product the guess skipped', () => {
    const { document, url, feed } = loadFixture('P45-amazon'); // rain shell: not graded
    expect(gradePage(document, url, feed).grade?.grade).toMatch(/[?–]/);
    expect(gradePage(document, url, feed, 'coat').grade?.grade).toMatch(/^[ABCDF]$/);
  });

  it('ignores an unknown category id', () => {
    const { document, url, feed } = loadFixture('cos-knitted-jacket');
    expect(gradePage(document, url, feed, 'spacesuit').category?.category).toBe('coat');
  });
});
