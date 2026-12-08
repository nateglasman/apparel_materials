// Milestone 3: the 30 hand-scored products from research/rubric.md.
import { describe, expect, it } from 'vitest';
import data from '../../test/expected/grades.json';
import { estimateShares, grade, type GradeInput } from './grade';

type Case = {
  id: string;
  input: GradeInput;
  expected: { grade: string; material: number | null; expected: number | null; gap: number | null; fullPriceGrade: { grade: string } | null };
};

describe('grade: rubric.md hand-scored products', () => {
  it.each((data.cases as Case[]).map((c) => [c.id, c] as const))('%s', (_id, c) => {
    const r = grade(c.input);
    const debug = [r.summary, ...r.lines].join('\n');
    expect(r.grade, debug).toBe(c.expected.grade);
    if (c.expected.material != null) expect(r.material, debug).toBeCloseTo(c.expected.material, 1);
    if (c.expected.expected != null) expect(r.expected, debug).toBeCloseTo(c.expected.expected, 1);
    if (c.expected.gap != null) expect(r.gap, debug).toBeCloseTo(c.expected.gap, 1);
    if (c.expected.fullPriceGrade && c.expected.grade !== '✓') expect(r.fullPrice?.grade, debug).toBe(c.expected.fullPriceGrade.grade);
  });
});

describe('grade: edge cases', () => {
  const base: GradeInput = { category: 'sweater', title: 'Crew Sweater', parts: [{ label: null, fibers: { cotton: 100 } }], price: 100, currency: 'USD' };

  it('v1.2 fabric floor: the same cotton jeans drop as the price outruns the fabric', () => {
    const jeans = (price: number) => grade({ ...base, category: 'jeans', title: 'Jeans', parts: [{ label: null, fibers: { cotton: 98, elastane: 2 } }], price });
    expect(jeans(49).grade).toBe('B');
    expect(jeans(258).grade).toBe('C');
    expect(jeans(400).grade).toBe('C');
    expect(jeans(458).grade).toBe('D');
    expect(jeans(795).grade).toBe('D');
    expect(jeans(1200).grade).toBe('F');
    expect(jeans(795).summary).toBe('The fabric doesn’t explain $795');
  });

  it('selvedge in the title: +3 for cotton jeans; not from the page text', () => {
    const j = (title: string, text = '') => grade({ ...base, category: 'jeans', title, text, parts: [{ label: null, fibers: { cotton: 100 } }], price: 148 });
    expect(j('Slim Jean in Selvedge Denim').material).toBe(78);
    expect(j('Slim Jean in Selvedge Denim').grade).toBe('B');
    expect(j('Slim Jean', 'Shop all selvedge denim').material).toBe(75);
  });

  it('non-USD prices are not graded', () => {
    expect(grade({ ...base, currency: 'EUR' }).grade).toBe('?');
  });
  it('missing price is not graded', () => {
    expect(grade({ ...base, price: null }).grade).toBe('?');
  });
  it('missing composition says so, with a label hint at premium prices', () => {
    const r = grade({ ...base, parts: [], price: 300 });
    expect(r.grade).toBe('?');
    expect(r.summary).toMatch(/No materials listed for a \$300 item/);
  });
  it('rain shells are not graded', () => {
    expect(grade({ ...base, category: 'technical_shell', title: 'Rain Jacket' }).grade).toBe('–');
  });
  it('leather is not graded', () => {
    expect(grade({ ...base, category: 'coat', title: 'Faux Leather Jacket' }).grade).toBe('–');
  });
  it('names-only lists are estimated by position, with low confidence', () => {
    expect(estimateShares(['merino', 'elastane'])).toEqual({ merino: 97, elastane: 3 });
    expect(estimateShares(['cotton', 'polyester', 'elastane'])).toEqual({ cotton: 67.9, polyester: 29.1, elastane: 3 });
    const r = grade({ ...base, category: 'socks', title: 'Merino Socks', parts: [], namesOnly: ['merino', 'elastane'], price: 20 });
    expect(r.confidence).toBe('low');
    expect(r.gradedPart?.estimated).toBe(true);
  });
  it('a colour named like a fiber is not a title claim', () => {
    const r = grade({ ...base, category: 'coat', title: 'Wool Topcoat in Camel', parts: [{ label: null, fibers: { wool: 80, polyester: 20 } }], price: 300 });
    expect(r.reasons.some((x) => x.text.startsWith('Title says camel'))).toBe(false);
  });
  it('the PRD worked example: $200 sweater, 60/25/15 → F, "40% synthetic for $200"', () => {
    const r = grade({ ...base, price: 200, parts: [{ label: null, fibers: { cotton: 60, nylon: 25, polyester: 15 } }] });
    expect(r.material).toBe(58);
    expect(r.grade).toBe('F');
    expect(r.summary).toBe('40% synthetic for $200');
  });
  it('running shorts in polyester get ✓ at any price', () => {
    for (const price of [25, 60, 120]) {
      expect(grade({ ...base, category: 'performance_bottom', title: 'Running Shorts', parts: [{ label: null, fibers: { polyester: 100 } }], price }).grade).toBe('✓');
    }
  });
});
