// Composition formats found on real pages (milestone 5 retailers).
import { describe, expect, it } from 'vitest';
import { chooseMain, parseCompositions } from './composition';

const main = (text: string) => chooseMain(parseCompositions(text, 'page text'))?.fibers ?? null;

describe('parseCompositions', () => {
  it('reads a plain list', () => expect(main('80% Organic Cotton, 20% Nylon')).toEqual({ cotton: 80, nylon: 20 }));

  it('splits a composition repeated once per colour (Darn Tough)', () => {
    const parts = parseCompositions('Materials: 43% Merino Wool, 54% Nylon, 3% Elastane 43% Merino Wool, 54% Nylon, 3% Elastane', 'page text');
    expect(parts.map((p) => p.sum)).toEqual([100, 100]);
  });

  it('joins a list broken by an aside (Boody, Mott & Bow)', () => {
    expect(main('Fabric 79% Viscose made from bamboo, 15% Nylon, 6% Elastane.')).toEqual({ viscose: 79, nylon: 15, elastane: 6 });
    expect(main('37% Nylon (anti-odor Protimo® yarn), 26% Nylon, 34% Combed Cotton, 3% Spandex.')).toEqual({ nylon: 63, cotton: 34, elastane: 3 });
  });

  it('keeps a semicolon-separated list together, but not labelled parts', () => {
    expect(main('Fabric Composition: 92% Cotton; 6 % EME; 2% Elastane.')).toEqual({ cotton: 92, elastomultiester: 6, elastane: 2 });
    expect(parseCompositions('Shell: 100% wool; Lining: 100% cupro', 'page text').map((p) => p.label)).toEqual(['shell', 'lining']);
  });

  it('does not read "Nylon 6%" as the fiber nylon 6', () =>
    expect(main('Basic : 79% Bamboo Viscose 15% Nylon 6% Elastane')).toEqual({ viscose: 79, nylon: 15, elastane: 6 }));

  it('knows recycled bottles are polyester', () =>
    expect(main('79% recycled water bottles (RPET) and 21% spandex')).toEqual({ polyester: 79, elastane: 21 }));
});
