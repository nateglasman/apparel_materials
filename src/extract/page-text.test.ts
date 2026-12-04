import { parseHTML } from 'linkedom';
import { describe, expect, it } from 'vitest';
import { structuredCompositionText } from './page-text';

const doc = (script: string) => parseHTML(`<html><body><script>${script}</script></body></html>`).document as unknown as Document;

describe('structuredCompositionText', () => {
  it('reads COS / H&M material lists inside escaped Next.js payloads', () => {
    const payload = String.raw`self.__next_f.push([1,"{\"materialComposition\":[{\"type\":\"Shell\",\"materials\":[{\"material\":\"Wool\",\"percentage\":80,\"description\":\"Wool is a natural fibre.\",\"certificate\":null},{\"material\":\"Polyamide\",\"percentage\":20}]},{\"type\":\"Lining\",\"materials\":[{\"material\":\"Cupro\",\"percentage\":100}]}]}"])`;
    expect(structuredCompositionText(doc(payload))).toBe('Shell: 80% Wool, 20% Polyamide ¦ Lining: 100% Cupro');
  });
  it('handles percentage-first objects and "%" strings', () => {
    const json = `window.x={"fibers":[{"percent":"95%","name":"Organic cotton"},{"percent":"5%","name":"Elastane"}]}`;
    expect(structuredCompositionText(doc(json))).toBe('95% Organic cotton, 5% Elastane');
  });
  it('ignores scripts without material data', () => {
    expect(structuredCompositionText(doc('var discount={"percentage":20,"name":"Holiday sale"}'))).toBe('');
  });
});
