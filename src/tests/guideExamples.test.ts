import { expect, it } from 'vitest';
import { CORE_SITE_ROUTES } from '../config/site';
import { TOOL_SEO_DETAILS } from '../data/toolSeoData';
import { TOOLS_REGISTRY } from '../data/toolsRegistry';
import { getFontStylesForTool } from '../utils/unicodeFonts';
import { pickRandomFromList } from '../utils/randomGenerators';
import { analyzeWordFrequency, compareTwoLists, formatDateAsRoman, generateLoremIpsum } from '../utils/textUtilities';
import { minifyCode } from '../utils/codeDataTools';

it('keeps guide links on known routes without repetition within a guide', () => {
  const paths = new Set([...CORE_SITE_ROUTES.map(r => r.path), ...TOOLS_REGISTRY.map(t => t.slug)]);
  for (const tool of TOOLS_REGISTRY) {
    const links = TOOL_SEO_DETAILS[tool.id].inlineLinks.map(link => link.to);
    expect(new Set(links).size, tool.id).toBe(links.length);
    for (const path of links) expect(paths.has(path), tool.id + ' links to ' + path).toBe(true);
  }
});

it('matches the displayed typography examples', () => {
  const style = (tool: string, id: string, value: string) =>
    getFontStylesForTool(tool).find(s => s.id === id)!.transform(value);
  expect(style('slash-text-generator', 'strike-slash-long', 'AB')).toBe('A̸B̸');
  expect(style('slash-text-generator', 'slash-alt', 'AB')).toBe('A/B/');
  expect(style('stacked-text-generator', 'stacked-vertical', 'cat')).toBe('c\na\nt');
  expect(style('small-text-generator', 'superscript', '12')).toBe('¹²');
  expect(style('small-text-generator', 'subscript', '2')).toBe('₂');
});

it('distinguishes unique SKU matches from repeated tickets in a draw', () => {
  expect(compareTwoLists('A12\nB20\nB20', 'a12\nC06')).toMatchObject({
    both: ['A12'], onlyA: ['B20'], onlyB: ['C06'],
  });
  expect(pickRandomFromList(['Ana', 'Ana', 'Ben'], 3, false).sort()).toEqual(['Ana', 'Ana', 'Ben']);
});

it('reproduces the date, length, syntax and frequency examples', () => {
  expect(formatDateAsRoman('2026-03-09').output).toBe('III.IX.MMXXVI');
  expect(formatDateAsRoman('2026-03-09', 'DD/MM/YYYY').output).toBe('IX.III.MMXXVI');
  expect(generateLoremIpsum(12, 'words').split(' ')).toHaveLength(12);
  expect(minifyCode('<feed><item></feed>', 'xml').error).toBeTruthy();
  expect(analyzeWordFrequency('red bag red').entries[0].percentage).toBeCloseTo(66.67);
  expect(analyzeWordFrequency('red bag red', { minLength: 4 }).totalWords).toBe(0);
});
