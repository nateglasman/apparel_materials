import { describe, expect, it } from 'vitest';
import { CATEGORIES } from '../data';
import { SHORT_NAMES } from './names';

describe('popup category names', () => {
  it('has a short name for every category, and no extras', () => {
    expect(SHORT_NAMES.map(([id]) => id).sort()).toEqual(Object.keys(CATEGORIES).sort());
  });
});
