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
