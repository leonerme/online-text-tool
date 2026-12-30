import { expect, it } from 'vitest';
import { TOOL_SEO_DETAILS } from '../data/toolSeoData';
import { countTextStats, estimateReadingSeconds } from '../utils/caseConverters';

const table = TOOL_SEO_DETAILS['online-sentence-counter'].referenceTable!;
it.each(table.rows.map(row => row.cells))('reproduces the two counting rules for %s', (sample, words, alternative, characters, compact) => {
  const input = sample.replace(' ↵ ↵ ', '\n\n');
  const stats = countTextStats(input);
  const withLettersOrNumbers = input.split(/\s+/).filter(token => /[\p{L}\p{N}]/u.test(token));
  expect(stats.words).toBe(Number(words));
  expect(withLettersOrNumbers).toHaveLength(Number(alternative));
  expect(stats.characters).toBe(Number(characters));
  expect(stats.charactersNoSpaces).toBe(Number(compact));
});

it('excludes the heading only when removed and rounds reading time up', () => {
  expect(countTextStats('New Light\n\nWe run fast.')).toMatchObject({ words: 5, paragraphs: 2 });
  expect(countTextStats('We run fast.').words).toBe(3);
  expect([0, 1, 100, 225].map(estimateReadingSeconds)).toEqual([0, 1, 27, 60]);
});
