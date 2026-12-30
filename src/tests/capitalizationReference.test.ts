import { expect, it } from 'vitest';
import { TOOL_SEO_DETAILS } from '../data/toolSeoData';
import {
  convertAlternatingCase, convertCapitalizedCase, convertInverseCase, convertLowerCase,
  convertSentenceCase, convertTitleCase, convertUpperCase,
} from '../utils/caseConverters';

const guide = TOOL_SEO_DETAILS['sentence-case'];
const [name, prose] = guide.sections.flatMap(s => s.examples ?? []);
const input = name.before;
const withName = convertSentenceCase(input, { customTerms: ['Nila'] });

it('compares each setting on the same heading with its published output', () => {
  expect(guide.referenceTable!.caption).toContain(input);
  expect(guide.referenceTable!.rows.map(r => r.cells[1])).toEqual([
    convertSentenceCase(input), withName, convertTitleCase(input, 'AP'),
    convertCapitalizedCase(input), convertLowerCase(input), convertUpperCase(input),
    convertInverseCase(input), convertAlternatingCase(input),
  ]);
});

it('distinguishes the example dictionary override from built-in correction', () => {
  expect(withName).toBe(name.after);
  expect(withName).not.toBe(convertSentenceCase(input));
  expect(convertSentenceCase(prose.before)).toBe(prose.after);
});
