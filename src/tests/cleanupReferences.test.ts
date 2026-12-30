import { expect, it } from 'vitest';
import { TOOL_SEO_DETAILS } from '../data/toolSeoData';
import { removeLineBreaks } from '../utils/textUtilities';
import { jsonStringifyText, jsonUnstringifyText } from '../utils/encodersCiphers';

const examples = (id: string) => TOOL_SEO_DETAILS[id].sections.flatMap(s => s.examples ?? []);

it('reflows both PDF modes and joins the published spreadsheet codes', () => {
  const [keep, all, comma, pipe] = examples('remove-line-breaks');
  expect(keep.before).toBe(all.before);
  for (const newline of ['\n', '\r\n']) {
    const input = keep.before.replaceAll('\n', newline);
    expect(removeLineBreaks(input, { mode: 'keep-paragraphs' })).toBe(keep.after);
    expect(removeLineBreaks(input)).toBe(all.after);
  }
  expect(removeLineBreaks(comma.before, { separator: ', ' })).toBe(comma.after);
  expect(removeLineBreaks(pipe.before, { separator: ' | ' })).toBe(pipe.after);
});

it('reproduces the quoted, unquoted and restored JSON label', () => {
  const [raw, encoded] = examples('json-stringify-text');
  expect(raw.before).toHaveLength(17);
  expect(jsonStringifyText(raw.before)).toBe(raw.after);
  expect(raw.after).toHaveLength(23);
  expect(raw.after).toBe(encoded.before);
  expect(jsonStringifyText(raw.before, false)).toBe(raw.after.slice(1, -1));
  expect(jsonUnstringifyText(encoded.before)).toEqual({ output: encoded.after });
  expect(encoded.after).toBe(raw.before);
});
