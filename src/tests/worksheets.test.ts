import { expect, it } from 'vitest';
import { renderRouteHtml } from '../entry-server';
import lines from '../../public/references/remove-line-breaks.txt?raw';
import cases from '../../public/references/sentence-case.txt?raw';
import counts from '../../public/references/online-sentence-counter.txt?raw';
import json from '../../public/references/json-stringify-text.txt?raw';
import { countTextStats, convertTitleCase, convertSentenceCase } from '../utils/caseConverters';
import { jsonStringifyText } from '../utils/encodersCiphers';
import { removeLineBreaks } from '../utils/textUtilities';

it.each(['remove-line-breaks', 'sentence-case', 'online-sentence-counter', 'json-stringify-text'])(
  'serves a static worksheet outside the editor for %s', id => {
    const doc = new DOMParser().parseFromString(renderRouteHtml('/' + id + '/').appHtml, 'text/html');
    const links = doc.querySelectorAll('article a[download]');
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute('href')).toBe('/references/' + id + '.txt');
    expect(links[0].closest('.editor-shell')).toBeNull();
  }
);

it('matches the downloadable answer keys to the tools', () => {
  const source = 'a guide to the API for iPhone by Nila';
  expect(cases).toContain(convertTitleCase(source, 'AP'));
  expect(cases).toContain(convertSentenceCase(source, { customTerms: ['Nila'] }));
  expect(json).toContain(jsonStringifyText('Box "A"\nC:\\labels'));
  const paragraph = 'The Clip-On lamp\nfits a shelf.\n\nUse a dry\ncloth.';
  expect(lines).toContain(removeLineBreaks(paragraph, { mode: 'keep-paragraphs' }));
  expect(lines).toContain(removeLineBreaks(paragraph));
  const samples = ["Don't re-enter.", 'one — two', 'one—two', 'Go 🙂', 'Red\n\nBlue', 'বাংলা ভাষা'];
  const rows = counts.split('ANSWER KEY')[1].match(/^0\d\s+[\d ]+$/gm)!;
  expect(rows).toHaveLength(samples.length);
  samples.forEach((input, i) => {
    const { words, characters, charactersNoSpaces } = countTextStats(input);
    const alternative = input.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
    expect(rows[i].split(/\s+/).map(Number)).toEqual([i + 1, words, alternative, characters, charactersNoSpaces]);
  });
});
