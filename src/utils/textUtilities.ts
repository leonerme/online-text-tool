import { convertSentenceCase } from './caseConverters';

// ==================== CHARACTER REMOVER ====================
export type CharacterPreset =
  | 'custom'
  | 'letters'
  | 'numbers'
  | 'punctuation'
  | 'special'
  | 'vowels'
  | 'consonants'
  | 'emojis';

export function removeCharacters(
  text: string,
  options: { target?: string; preset?: CharacterPreset; caseSensitive?: boolean }
): string {
  const { target = '', preset = 'custom', caseSensitive = false } = options;
  switch (preset) {
    case 'letters':
      return text.replace(/\p{L}/gu, '');
    case 'numbers':
      return text.replace(/\p{N}/gu, '');
    case 'punctuation':
      return text.replace(/\p{P}/gu, '');
    case 'special':
      return text.replace(/[^\p{L}\p{N}\s]/gu, '');
    case 'vowels':
      return text.replace(/[aeiouAEIOU]/g, '');
    case 'consonants':
      return text.replace(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g, '');
    case 'emojis':
      return text.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '');
    case 'custom':
    default: {
      if (!target) return text;
      const chars = Array.from(target);
      const set = new Set(caseSensitive ? chars : chars.map((c) => c.toLowerCase()));
      return Array.from(text)
        .filter((ch) => !set.has(caseSensitive ? ch : ch.toLowerCase()))
        .join('');
    }
  }
}

// ==================== COMPARE TWO LISTS ====================
export interface ListCompareResult {
  onlyA: string[];
  onlyB: string[];
  both: string[];
  union: string[];
}

export function compareTwoLists(
  listAText: string,
  listBText: string,
  options: {
    caseSensitive?: boolean;
    trimItems?: boolean;
    ignoreEmpty?: boolean;
    sortOutput?: boolean;
  } = {}
): ListCompareResult {
  const {
    caseSensitive = false,
    trimItems = true,
    ignoreEmpty = true,
    sortOutput = false,
  } = options;

  const parse = (raw: string) => {
    let lines = raw.split(/\r?\n/);
    if (trimItems) lines = lines.map((l) => l.trim());
    if (ignoreEmpty) lines = lines.filter((l) => l.length > 0);
    return lines;
  };

  const aItems = parse(listAText);
  const bItems = parse(listBText);
  const key = (s: string) => (caseSensitive ? s : s.toLowerCase());

  const bMap = new Map<string, string>();
  for (const item of bItems) {
    const k = key(item);
    if (!bMap.has(k)) bMap.set(k, item);
  }
  const aMap = new Map<string, string>();
  for (const item of aItems) {
    const k = key(item);
    if (!aMap.has(k)) aMap.set(k, item);
  }

  const onlyA: string[] = [];
  const both: string[] = [];
  for (const [k, val] of aMap.entries()) {
    if (bMap.has(k)) both.push(val);
    else onlyA.push(val);
  }

  const onlyB: string[] = [];
  for (const [k, val] of bMap.entries()) {
    if (!aMap.has(k)) onlyB.push(val);
  }

  const unionMap = new Map<string, string>();
  for (const [k, val] of aMap.entries()) unionMap.set(k, val);
  for (const [k, val] of bMap.entries()) {
    if (!unionMap.has(k)) unionMap.set(k, val);
  }
  const union = Array.from(unionMap.values());

  if (sortOutput) {
    const cmp = (x: string, y: string) => x.localeCompare(y);
    onlyA.sort(cmp);
    onlyB.sort(cmp);
    both.sort(cmp);
    union.sort(cmp);
  }

  return { onlyA, onlyB, both, union };
}

// ==================== DUPLICATE LINE REMOVER ====================
export function removeDuplicateLines(
  text: string,
  options: {
    caseSensitive?: boolean;
    trimLines?: boolean;
    ignoreEmpty?: boolean;
    sortLines?: boolean;
  } = {}
): { output: string; totalLines: number; uniqueLines: number; removedCount: number } {
  const {
    caseSensitive = true,
    trimLines = false,
    ignoreEmpty = false,
    sortLines = false,
  } = options;

  if (!text) {
    return { output: '', totalLines: 0, uniqueLines: 0, removedCount: 0 };
  }

  const rawLines = text.split(/\r?\n/);
  const seen = new Set<string>();
  const kept: string[] = [];

  for (const raw of rawLines) {
    const line = trimLines ? raw.trim() : raw;
    if (ignoreEmpty && line.trim() === '') continue;
    const key = caseSensitive ? line : line.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      kept.push(line);
    }
  }

  if (sortLines) {
    kept.sort((a, b) => a.localeCompare(b));
  }

  return {
    output: kept.join('\n'),
    totalLines: rawLines.length,
    uniqueLines: kept.length,
    removedCount: rawLines.length - kept.length,
  };
}

// ==================== WORD FREQUENCY & DUPLICATE WORD FINDER ====================
export const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'for', 'from', 'has', 'have',
  'he', 'her', 'his', 'i', 'in', 'is', 'it', 'its', 'me', 'my', 'not', 'of', 'on', 'or',
  'our', 'she', 'so', 'that', 'the', 'their', 'them', 'there', 'they', 'this', 'to',
  'was', 'we', 'were', 'what', 'when', 'where', 'which', 'who', 'will', 'with', 'you', 'your',
]);

export interface WordFrequencyEntry {
  word: string;
  count: number;
  percentage: number;
}

export function analyzeWordFrequency(
  text: string,
  options: {
    caseSensitive?: boolean;
    ignoreStopWords?: boolean;
    minLength?: number;
    minCount?: number;
    sortBy?: 'frequency' | 'alphabetical';
  } = {}
): { entries: WordFrequencyEntry[]; totalWords: number; uniqueWords: number } {
  const {
    caseSensitive = false,
    ignoreStopWords = false,
    minLength = 1,
    minCount = 1,
    sortBy = 'frequency',
  } = options;

  const rawWords = text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
  const counts = new Map<string, number>();
  let totalValid = 0;

  for (const w of rawWords) {
    const normalized = caseSensitive ? w : w.toLowerCase();
    if (normalized.length < minLength) continue;
    if (ignoreStopWords && STOP_WORDS.has(normalized.toLowerCase())) continue;
    totalValid++;
    counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
  }

  const entries: WordFrequencyEntry[] = [];
  for (const [word, count] of counts.entries()) {
    if (count >= minCount) {
      entries.push({
        word,
        count,
        percentage: totalValid > 0 ? (count / totalValid) * 100 : 0,
      });
    }
  }

  entries.sort((a, b) => {
    if (sortBy === 'alphabetical') return a.word.localeCompare(b.word);
    return b.count - a.count || a.word.localeCompare(b.word);
  });

  return { entries, totalWords: totalValid, uniqueWords: counts.size };
}

// ==================== EM DASH REMOVER ====================
export type EmDashReplacement = 'comma' | 'hyphen' | 'space' | 'nothing' | 'custom';

export function removeEmDashes(
  text: string,
  options: {
    mode?: EmDashReplacement;
    customText?: string;
    includeEnDash?: boolean;
    fixSpacing?: boolean;
  } = {}
): { output: string; replacedCount: number } {
  const {
    mode = 'comma',
    customText = '',
    includeEnDash = false,
    fixSpacing = true,
  } = options;

  const pattern = includeEnDash ? /[—–]/g : /—/g;
  const matches = text.match(pattern);
  const replacedCount = matches ? matches.length : 0;

  const rep =
    mode === 'comma'
      ? ', '
      : mode === 'hyphen'
        ? ' - '
        : mode === 'space'
          ? ' '
          : mode === 'nothing'
            ? ''
            : customText;

  let output = text;
  if (fixSpacing) {
    const spacedPattern = includeEnDash ? /\s*[—–]+\s*/g : /\s*—+\s*/g;
    output = text.replace(spacedPattern, rep);
    if (mode === 'comma') {
      output = output.replace(/\s+,/g, ',').replace(/,\s*,+/g, ',').replace(/ {2,}/g, ' ');
    } else if (mode === 'nothing') {
      output = output.replace(/([a-zA-Z0-9])([a-zA-Z0-9])/g, '$1$2');
    }
  } else {
    output = text.replace(pattern, rep);
  }

  return { output, replacedCount };
}

// ==================== EMAIL EXTRACTOR ====================
export function extractEmails(
  text: string,
  options: {
    dedupe?: boolean;
    sort?: boolean;
    domainsOnly?: boolean;
    separator?: 'newline' | 'comma' | 'semicolon';
  } = {}
): { output: string; emails: string[]; count: number } {
  const { dedupe = true, sort = false, domainsOnly = false, separator = 'newline' } = options;
  const matches = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) ?? [];

  let items = matches.map((e) => (domainsOnly ? e.split('@')[1].toLowerCase() : e));
  if (dedupe) {
    const seen = new Set<string>();
    items = items.filter((item) => {
      const k = item.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }
  if (sort) {
    items.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  }

  const sep = separator === 'comma' ? ', ' : separator === 'semicolon' ? '; ' : '\n';
  return { output: items.join(sep), emails: items, count: items.length };
}

// ==================== FIND AND REPLACE ====================
export function findAndReplaceText(
  text: string,
  find: string,
  replaceWith: string,
  options: {
    useRegex?: boolean;
    caseSensitive?: boolean;
    wholeWord?: boolean;
    multiline?: boolean;
  } = {}
): { output: string; matchCount: number; error?: string } {
  if (!find) return { output: text, matchCount: 0 };
  const { useRegex = false, caseSensitive = false, wholeWord = false, multiline = false } = options;

  try {
    const escaped = useRegex ? find : find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = wholeWord ? `\\b(?:${escaped})\\b` : escaped;
    let flags = 'g';
    if (!caseSensitive) flags += 'i';
    if (multiline) flags += 'm';

    const regex = new RegExp(pattern, flags);
    const matchCount = Array.from(text.matchAll(regex)).length;
    const output = useRegex
      ? text.replace(regex, replaceWith)
      : text.replace(regex, () => replaceWith);
    return { output, matchCount };
  } catch (err) {
    return {
      output: text,
      matchCount: 0,
      error: err instanceof Error ? err.message : 'Invalid regular expression',
    };
  }
}

// ==================== NUMBER SORTER ====================
export interface NumberSortResult {
  output: string;
  count: number;
  sum: number;
  mean: number;
  median: number;
  min: number;
  max: number;
}

export function sortNumbersText(
  text: string,
  options: {
    order?: 'asc' | 'desc' | 'random';
    dedupe?: boolean;
    absolute?: boolean;
    separator?: 'newline' | 'comma' | 'space';
  } = {}
): NumberSortResult {
  const { order = 'asc', dedupe = false, absolute = false, separator = 'newline' } = options;
  const tokens = text.match(/-?\d+(?:\.\d+)?/g) ?? [];
  let nums = tokens.map(Number).filter((n) => !Number.isNaN(n));
  if (absolute) nums = nums.map((n) => Math.abs(n));
  if (dedupe) nums = Array.from(new Set(nums));

  if (nums.length === 0) {
    return { output: '', count: 0, sum: 0, mean: 0, median: 0, min: 0, max: 0 };
  }

  const sortedForStats = [...nums].sort((a, b) => a - b);
  const sum = nums.reduce((acc, n) => acc + n, 0);
  const mean = sum / nums.length;
  const mid = Math.floor(sortedForStats.length / 2);
  const median =
    sortedForStats.length % 2 === 0
      ? (sortedForStats[mid - 1] + sortedForStats[mid]) / 2
      : sortedForStats[mid];
  const min = sortedForStats[0];
  const max = sortedForStats[sortedForStats.length - 1];

  const outNums = [...nums];
  if (order === 'asc') {
    outNums.sort((a, b) => a - b);
  } else if (order === 'desc') {
    outNums.sort((a, b) => b - a);
  } else {
    for (let i = outNums.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [outNums[i], outNums[j]] = [outNums[j], outNums[i]];
    }
  }

  const sep = separator === 'comma' ? ', ' : separator === 'space' ? ' ' : '\n';
  return {
    output: outNums.join(sep),
    count: nums.length,
    sum,
    mean,
    median,
    min,
    max,
  };
}

// ==================== NUMBER TO WORDS ====================
const ONES = [
  '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen',
];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

function threeDigitsToWords(n: number): string {
  const parts: string[] = [];
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  if (hundreds > 0) {
    parts.push(`${ONES[hundreds]} hundred`);
  }
  if (rest >= 20) {
    const t = TENS[Math.floor(rest / 10)];
    const o = ONES[rest % 10];
    parts.push(o ? `${t}-${o}` : t);
  } else if (rest > 0) {
    parts.push(ONES[rest]);
  }
  return parts.join(' ');
}

const INTL_SCALES = [
  '', 'thousand', 'million', 'billion', 'trillion', 'quadrillion', 'quintillion', 'sextillion',
];
const INDIAN_SCALES = ['', 'thousand', 'lakh', 'crore', 'arab', 'kharab', 'nil', 'padma'];

function integerToWords(intStr: string, system: 'international' | 'indian'): string {
  const cleaned = intStr.replace(/^0+/, '') || '0';
  if (cleaned === '0') return 'zero';

  if (system === 'international') {
    const groups: number[] = [];
    for (let i = cleaned.length; i > 0; i -= 3) {
      groups.push(parseInt(cleaned.slice(Math.max(0, i - 3), i), 10));
    }
    const parts: string[] = [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const val = groups[i];
      if (val === 0) continue;
      const scale = INTL_SCALES[i] ?? `10^${i * 3}`;
      const words = threeDigitsToWords(val);
      parts.push(scale ? `${words} ${scale}` : words);
    }
    return parts.join(' ');
  }

  // Indian numbering system: last 3 digits, then 2-digit groups
  const groups: number[] = [];
  const lastThree = cleaned.slice(Math.max(0, cleaned.length - 3));
  groups.push(parseInt(lastThree, 10));
  let pos = cleaned.length - 3;
  while (pos > 0) {
    const slice = cleaned.slice(Math.max(0, pos - 2), pos);
    groups.push(parseInt(slice, 10));
    pos -= 2;
  }
  const parts: string[] = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const val = groups[i];
    if (val === 0) continue;
    const scale = INDIAN_SCALES[i] ?? '';
    const words = threeDigitsToWords(val);
    parts.push(scale ? `${words} ${scale}` : words);
  }
  return parts.join(' ');
}

export function numberToWords(
  input: string,
  options: {
    system?: 'international' | 'indian';
    letterCase?: 'lower' | 'title' | 'sentence' | 'upper';
  } = {}
): { output: string; error?: string } {
  const { system = 'international', letterCase = 'lower' } = options;
  const trimmed = input.trim().replace(/,/g, '');
  if (!trimmed) return { output: '' };

  const match = trimmed.match(/^([+-])?(\d+)(?:\.(\d+))?$/);
  if (!match) {
    return { output: '', error: 'Enter a valid numeric value (integers or decimals).' };
  }

  const sign = match[1] === '-' ? 'minus ' : '';
  const intPart = match[2];
  const decPart = match[3];

  let words = sign + integerToWords(intPart, system);
  if (decPart) {
    const decWords = Array.from(decPart)
      .map((d) => (d === '0' ? 'zero' : ONES[Number(d)]))
      .join(' ');
    words += ` point ${decWords}`;
  }

  if (letterCase === 'upper') words = words.toUpperCase();
  else if (letterCase === 'title') {
    words = words.replace(/\b[a-z]/g, (c) => c.toUpperCase());
  } else if (letterCase === 'sentence') {
    words = words.charAt(0).toUpperCase() + words.slice(1);
  }

  return { output: words };
}

// ==================== PIG LATIN ====================
export function toPigLatin(text: string, vowelEnding: 'way' | 'yay' = 'way'): string {
  return text.replace(/\b([a-zA-Z]+(?:'[a-zA-Z]+)?)\b/g, (word) => {
    const isAllUpper = word === word.toUpperCase() && word.length > 1;
    const isCapitalized = word[0] === word[0].toUpperCase();
    const lower = word.toLowerCase();

    let pig = '';
    if (/^[aeiou]/.test(lower)) {
      pig = lower + vowelEnding;
    } else {
      const clusterMatch = lower.match(/^([^aeiouy]+|y[^aeiou]*)(.*)$/);
      if (clusterMatch && clusterMatch[2]) {
        // Keep 'qu' together
        let head = clusterMatch[1];
        let tail = clusterMatch[2];
        if (head.endsWith('q') && tail.startsWith('u')) {
          head += 'u';
          tail = tail.slice(1);
        }
        pig = tail + head + 'ay';
      } else {
        pig = lower + 'ay';
      }
    }

    if (isAllUpper) return pig.toUpperCase();
    if (isCapitalized) return pig.charAt(0).toUpperCase() + pig.slice(1);
    return pig;
  });
}

// ==================== PLAIN TEXT & REMOVE FORMATTING ====================
export function htmlToPlainTextPreserveLists(html: string): string {
  if (!html.trim()) return '';
  if (!/<[a-z][\s\S]*>/i.test(html)) {
    return html;
  }
  const doc = new DOMParser().parseFromString(html, 'text/html');

  const walk = (node: Node, listDepth = 0, orderedIndex?: number): string => {
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.textContent ?? '').replace(/\s+/g, ' ');
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';

    const el = node as HTMLElement;
    const tag = el.tagName.toLowerCase();

    if (tag === 'script' || tag === 'style') return '';
    if (tag === 'br') return '\n';

    if (tag === 'ul' || tag === 'ol') {
      const isOl = tag === 'ol';
      let idx = 1;
      const items: string[] = [];
      for (const child of Array.from(el.children)) {
        if (child.tagName.toLowerCase() === 'li') {
          items.push(walk(child, listDepth + 1, isOl ? idx++ : undefined));
        } else {
          items.push(walk(child, listDepth + 1));
        }
      }
      return `\n${items.filter(Boolean).join('\n')}\n`;
    }

    if (tag === 'li') {
      const indent = '  '.repeat(Math.max(0, listDepth - 1));
      const bullet = orderedIndex !== undefined ? `${orderedIndex}. ` : '• ';
      const inner = Array.from(el.childNodes)
        .map((c) => walk(c, listDepth))
        .join('')
        .trim();
      return `${indent}${bullet}${inner}`;
    }

    const inner = Array.from(el.childNodes)
      .map((c) => walk(c, listDepth))
      .join('');

    if (['p', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'tr', 'section', 'article'].includes(tag)) {
      return `\n${inner.trim()}\n`;
    }
    if (tag === 'td' || tag === 'th') {
      return `${inner.trim()}\t`;
    }
    return inner;
  };

  return walk(doc.body)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// ==================== REMOVE LINE BREAKS ====================
export function removeLineBreaks(
  text: string,
  options: {
    mode?: 'all' | 'keep-paragraphs';
    separator?: string;
    trimLines?: boolean;
  } = {}
): string {
  const { mode = 'all', separator = ' ', trimLines = true } = options;
  if (!text) return '';

  const processChunk = (chunk: string) => {
    const lines = chunk.split(/\r?\n/).map((l) => (trimLines ? l.trim() : l));
    return lines.filter((l, i) => (trimLines ? l.length > 0 : i >= 0)).join(separator);
  };

  if (mode === 'keep-paragraphs') {
    return text
      .split(/\r?\n\s*\r?\n/)
      .map((para) => processChunk(para))
      .filter(Boolean)
      .join('\n\n');
  }
  return processChunk(text);
}

// ==================== REPEAT TEXT ====================
export function repeatText(
  text: string,
  count: number,
  options: { separator?: string; numbered?: boolean } = {}
): string {
  const { separator = '\n', numbered = false } = options;
  const safeCount = Math.max(0, Math.min(10000, Math.floor(count)));
  const items: string[] = [];
  for (let i = 1; i <= safeCount; i++) {
    items.push(numbered ? `${i}. ${text}` : text);
  }
  return items.join(separator);
}

// ==================== REVERSE TEXT ====================
export type ReverseMode = 'characters' | 'word-order' | 'each-word' | 'line-order';

function splitGraphemes(str: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const seg = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(seg.segment(str), (s) => s.segment);
  }
  return Array.from(str);
}

export function reverseText(text: string, mode: ReverseMode = 'characters'): string {
  switch (mode) {
    case 'word-order':
      return text
        .split(/\r?\n/)
        .map((line) => line.trim().split(/\s+/).reverse().join(' '))
        .join('\n');
    case 'each-word':
      return text.replace(/[^\s]+/g, (word) => splitGraphemes(word).reverse().join(''));
    case 'line-order':
      return text.split(/\r?\n/).reverse().join('\n');
    case 'characters':
    default:
      return splitGraphemes(text).reverse().join('');
  }
}

// ==================== ROMAN NUMERALS ====================
const ROMAN_PAIRS: Array<[number, string]> = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
  [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
  [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];

export function numberToRoman(num: number): string {
  if (!Number.isInteger(num) || num <= 0 || num > 3999) {
    return '';
  }
  let n = num;
  let res = '';
  for (const [val, sym] of ROMAN_PAIRS) {
    while (n >= val) {
      res += sym;
      n -= val;
    }
  }
  return res;
}

export function romanToNumber(roman: string): number | null {
  const cleaned = roman.trim().toUpperCase();
  if (!/^[IVXLCDM]+$/.test(cleaned)) return null;
  const vals: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < cleaned.length; i++) {
    const curr = vals[cleaned[i]];
    const next = vals[cleaned[i + 1]] ?? 0;
    total += curr < next ? -curr : curr;
  }
  // Verify canonical round-trip
  return numberToRoman(total) === cleaned ? total : null;
}

export function formatDateAsRoman(
  isoDate: string,
  format: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY/MM/DD' = 'MM/DD/YYYY',
  separator: '.' | '-' | '/' | ' · ' = '.'
): { output: string; error?: string } {
  const match = isoDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return { output: '', error: 'Select a valid date.' };
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || year > 3999 || month < 1 || month > 12 || day < 1 || day > 31) {
    return { output: '', error: 'Year must be between 1 and 3999.' };
  }
  const rY = numberToRoman(year);
  const rM = numberToRoman(month);
  const rD = numberToRoman(day);

  const ordered =
    format === 'DD/MM/YYYY' ? [rD, rM, rY] : format === 'YYYY/MM/DD' ? [rY, rM, rD] : [rM, rD, rY];
  return { output: ordered.join(separator) };
}

// ==================== SORT WORDS / LINES ====================
export function sortTextItems(
  text: string,
  options: {
    target?: 'lines' | 'words';
    order?: 'az' | 'za' | 'len-asc' | 'len-desc';
    caseSensitive?: boolean;
    dedupe?: boolean;
    naturalNumeric?: boolean;
  } = {}
): string {
  const {
    target = 'lines',
    order = 'az',
    caseSensitive = false,
    dedupe = false,
    naturalNumeric = true,
  } = options;

  let items =
    target === 'lines'
      ? text.split(/\r?\n/).filter((l) => l.trim().length > 0)
      : text.trim().split(/\s+/).filter(Boolean);

  if (dedupe) {
    const seen = new Set<string>();
    items = items.filter((item) => {
      const k = caseSensitive ? item : item.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }

  const collator = new Intl.Collator('en', {
    sensitivity: caseSensitive ? 'variant' : 'base',
    numeric: naturalNumeric,
  });

  items.sort((a, b) => {
    if (order === 'az') return collator.compare(a, b);
    if (order === 'za') return collator.compare(b, a);
    if (order === 'len-asc') return a.length - b.length || collator.compare(a, b);
    return b.length - a.length || collator.compare(a, b);
  });

  return items.join(target === 'lines' ? '\n' : ' ');
}

// ==================== WHITESPACE REMOVER ====================
export function removeExtraWhitespace(
  text: string,
  options: {
    trimLines?: boolean;
    collapseSpaces?: boolean;
    removeTabs?: boolean;
    removeBlankLines?: boolean;
    trimWhole?: boolean;
  } = {}
): string {
  const {
    trimLines = true,
    collapseSpaces = true,
    removeTabs = true,
    removeBlankLines = false,
    trimWhole = true,
  } = options;

  let lines = text.split(/\r?\n/);
  lines = lines.map((line) => {
    let l = line;
    if (removeTabs) l = l.replace(/\t+/g, ' ');
    if (collapseSpaces) l = l.replace(/ {2,}/g, ' ');
    if (trimLines) l = l.trim();
    return l;
  });

  if (removeBlankLines) {
    lines = lines.filter((l) => l.length > 0);
  }

  let out = lines.join('\n');
  if (trimWhole) out = out.trim();
  return out;
}

// ==================== LOREM IPSUM ====================
const LOREM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do',
  'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'enim',
  'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi',
  'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit',
  'voluptate', 'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia', 'deserunt',
  'mollit', 'anim', 'id', 'est', 'laborum', 'viverra', 'maecenas', 'accumsan', 'lacus', 'vel',
  'facilisis', 'volutpat', 'placerat', 'sagittis', 'aliquam', 'purus', 'faucibus', 'ornare',
  'suspendisse', 'potenti', 'nullam', 'ac', 'tortor', 'vitae', 'blandit', 'turpis', 'cursus',
  'risus', 'ultrices', 'gravida', 'dictum', 'fusce', 'fermentum', 'posuere', 'urna', 'nec',
];

const LOREM_OPENER =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

function randomLoremSentence(wordCount: number): string {
  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
  }
  if (words.length > 5) {
    const commaIdx = Math.floor(words.length / 2);
    words[commaIdx] = `${words[commaIdx]},`;
  }
  const first = words[0];
  words[0] = first.charAt(0).toUpperCase() + first.slice(1);
  return `${words.join(' ')}.`;
}

export function generateLoremIpsum(
  count: number,
  unit: 'paragraphs' | 'sentences' | 'words',
  options: { startWithClassic?: boolean; htmlTags?: boolean } = {}
): string {
  const { startWithClassic = true, htmlTags = false } = options;
  const safeCount = Math.max(1, Math.min(200, Math.floor(count)));

  if (unit === 'words') {
    const openerWords = LOREM_OPENER.replace(/[.,]/g, '').split(' ');
    const list: string[] = [];
    for (let i = 0; i < safeCount; i++) {
      if (startWithClassic && i < openerWords.length) {
        list.push(openerWords[i]);
      } else {
        list.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
      }
    }
    return list.join(' ');
  }

  if (unit === 'sentences') {
    const sentences: string[] = [];
    for (let i = 0; i < safeCount; i++) {
      if (i === 0 && startWithClassic) sentences.push(LOREM_OPENER);
      else sentences.push(randomLoremSentence(9 + Math.floor(Math.random() * 8)));
    }
    return sentences.join(' ');
  }

  const paragraphs: string[] = [];
  for (let p = 0; p < safeCount; p++) {
    const sentCount = 4 + Math.floor(Math.random() * 3);
    const sents: string[] = [];
    for (let s = 0; s < sentCount; s++) {
      if (p === 0 && s === 0 && startWithClassic) {
        sents.push(LOREM_OPENER);
      } else {
        sents.push(randomLoremSentence(9 + Math.floor(Math.random() * 8)));
      }
    }
    const text = sents.join(' ');
    paragraphs.push(htmlTags ? `<p>${text}</p>` : text);
  }
  return paragraphs.join('\n\n');
}

// ==================== APA 7TH CITATION GENERATOR ====================
export type ApaSourceType = 'journal' | 'book' | 'website' | 'conference' | 'video';

export interface ApaAuthor {
  first: string;
  middle?: string;
  last: string;
}

export interface ApaCitationInput {
  sourceType: ApaSourceType;
  authors: ApaAuthor[];
  year: string;
  monthDay?: string;
  title: string;
  sourceName: string; // Journal name, Publisher, Site name, Conference, Channel
  volume?: string;
  issue?: string;
  pages?: string;
  doiOrUrl?: string;
  location?: string;
}

function formatApaAuthor(a: ApaAuthor): string {
  const last = a.last.trim();
  if (!last) return '';
  const initials: string[] = [];
  if (a.first.trim()) initials.push(`${a.first.trim().charAt(0).toUpperCase()}.`);
  if (a.middle?.trim()) initials.push(`${a.middle.trim().charAt(0).toUpperCase()}.`);
  return initials.length ? `${last}, ${initials.join(' ')}` : last;
}

function formatApaAuthorsList(authors: ApaAuthor[]): string {
  const formatted = authors.map(formatApaAuthor).filter(Boolean);
  if (formatted.length === 0) return '';
  if (formatted.length === 1) return formatted[0];
  if (formatted.length === 2) return `${formatted[0]}, & ${formatted[1]}`;
  if (formatted.length <= 20) {
    return `${formatted.slice(0, -1).join(', ')}, & ${formatted[formatted.length - 1]}`;
  }
  return `${formatted.slice(0, 19).join(', ')}, ... ${formatted[formatted.length - 1]}`;
}

export function generateApaCitation(input: ApaCitationInput): {
  reference: string;
  inText: string;
} {
  const authorsStr = formatApaAuthorsList(input.authors);
  const yearClean = input.year.trim() || 'n.d.';
  const datePart = input.monthDay?.trim() ? `(${yearClean}, ${input.monthDay.trim()}).` : `(${yearClean}).`;
  const titleClean = input.title.trim()
    ? convertSentenceCase(input.title.trim(), { autoCorrectProperNouns: true })
    : 'Untitled work';
  const titleWithPeriod = /[.?!]$/.test(titleClean) ? titleClean : `${titleClean}.`;
  const sourceClean = input.sourceName.trim();
  const doiRaw = input.doiOrUrl?.trim() ?? '';
  const doiLink = doiRaw
    ? /^10\.\d{4,}/.test(doiRaw)
      ? `https://doi.org/${doiRaw}`
      : doiRaw
    : '';

  const firstAuthorLast = input.authors.find((a) => a.last.trim())?.last.trim();
  const validAuthors = input.authors.filter((a) => a.last.trim());
  let inText = '';
  if (validAuthors.length === 0) {
    inText = `("${titleClean.slice(0, 30)}", ${yearClean})`;
  } else if (validAuthors.length === 1) {
    inText = `(${firstAuthorLast}, ${yearClean})`;
  } else if (validAuthors.length === 2) {
    inText = `(${validAuthors[0].last.trim()} & ${validAuthors[1].last.trim()}, ${yearClean})`;
  } else {
    inText = `(${firstAuthorLast} et al., ${yearClean})`;
  }

  const prefix = authorsStr ? `${authorsStr} ${datePart}` : `${titleWithPeriod} ${datePart}`;
  const parts: string[] = [];

  if (authorsStr) {
    parts.push(prefix);
  } else {
    parts.push(`${titleWithPeriod} ${datePart}`);
  }

  switch (input.sourceType) {
    case 'journal': {
      if (authorsStr) parts.push(titleWithPeriod);
      let journalPart = sourceClean ? `*${sourceClean}*` : '';
      if (input.volume?.trim()) {
        journalPart += `, *${input.volume.trim()}*`;
        if (input.issue?.trim()) journalPart += `(${input.issue.trim()})`;
      }
      if (input.pages?.trim()) journalPart += `, ${input.pages.trim()}`;
      if (journalPart) parts.push(`${journalPart}.`);
      if (doiLink) parts.push(doiLink);
      break;
    }
    case 'book': {
      if (authorsStr) parts.push(`*${titleClean}*.`);
      if (sourceClean) parts.push(`${sourceClean}.`);
      if (doiLink) parts.push(doiLink);
      break;
    }
    case 'website': {
      if (authorsStr) parts.push(`*${titleClean}*.`);
      if (sourceClean) parts.push(`${sourceClean}.`);
      if (doiLink) parts.push(doiLink);
      break;
    }
    case 'conference': {
      if (authorsStr) parts.push(titleWithPeriod);
      if (sourceClean) {
        const loc = input.location?.trim() ? `, ${input.location.trim()}` : '';
        parts.push(`*${sourceClean}*${loc}.`);
      }
      if (doiLink) parts.push(doiLink);
      break;
    }
    case 'video': {
      if (authorsStr) parts.push(`*${titleClean}* [Video].`);
      if (sourceClean) parts.push(`${sourceClean}.`);
      if (doiLink) parts.push(doiLink);
      break;
    }
  }

  return { reference: parts.join(' ').replace(/\s{2,}/g, ' ').trim(), inText };
}
