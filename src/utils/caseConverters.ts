import { PROPER_NOUN_MAP } from '../data/properNouns';

export interface SentenceCaseOptions {
  autoCorrectProperNouns?: boolean;
  customTerms?: string[];
}

export type TitleCaseStyle =
  | 'standard'
  | 'AP'
  | 'APA'
  | 'Chicago'
  | 'MLA'
  | 'AMA'
  | 'NYT'
  | 'Wikipedia'
  | 'Bluebook';

export interface TextCounts {
  characters: number;
  words: number;
  lines: number;
  sentences: number;
  paragraphs: number;
  charactersNoSpaces: number;
}

export function estimateReadingSeconds(words: number): number {
  return Math.ceil((words / 225) * 60);
}

export function countTextStats(text: string): TextCounts {
  if (!text) {
    return {
      characters: 0,
      words: 0,
      lines: 0,
      sentences: 0,
      paragraphs: 0,
      charactersNoSpaces: 0,
    };
  }
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, '').length;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const lines = text.split(/\r\n|\r|\n/).length;
  const paragraphs = trimmed
    ? trimmed.split(/\r?\n\s*\r?\n/).filter((p) => p.trim().length > 0).length
    : 0;
  // Sentence count: split on sentence-ending punctuation or non-empty lines lacking ending punctuation
  const sentenceMatches = trimmed.match(/[^.!?\n]+(?:[.!?]+|\n|$)/g);
  const sentences = sentenceMatches
    ? sentenceMatches.filter((s) => /[a-zA-Z0-9\u00C0-\u024F]/.test(s)).length
    : 0;

  return { characters, words, lines, sentences, paragraphs, charactersNoSpaces };
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function convertSentenceCase(
  text: string,
  options: SentenceCaseOptions = { autoCorrectProperNouns: true, customTerms: [] }
): string {
  if (!text) return '';
  const { autoCorrectProperNouns = true, customTerms = [] } = options;

  // Lowercase and capitalize start of text, start of new line, and after [.!?] + whitespace
  let result = text.toLowerCase();
  result = result.replace(
    /(^|(?:[.!?]+["'”’)\]]*\s+)|\r?\n+[ \t]*)([a-z\u00C0-\u024F])/g,
    (_m, prefix: string, ch: string) => prefix + ch.toUpperCase()
  );

  // Capitalize standalone "i" (including contractions like i'm, i'll, i've, i'd)
  result = result.replace(/(^|[^a-zA-Z0-9'’\u00C0-\u024F])i(?=['’]|[^a-zA-Z0-9\u00C0-\u024F]|$)/g, '$1I');

  if (!autoCorrectProperNouns) {
    return result;
  }

  // Build override map: built-in proper nouns + custom terms (custom overrides built-in)
  const overrides = new Map<string, string>(PROPER_NOUN_MAP);
  for (const raw of customTerms) {
    const cleaned = raw.trim();
    if (cleaned) {
      overrides.set(cleaned.toLowerCase(), cleaned);
    }
  }

  // Apply multi-word custom terms first (longest first)
  const multiWordTerms = Array.from(overrides.entries())
    .filter(([k]) => /\s|[.\-_]/.test(k))
    .sort((a, b) => b[0].length - a[0].length);

  for (const [lowerKey, replacement] of multiWordTerms) {
    const re = new RegExp(`(^|[^a-zA-Z0-9_])${escapeRegExp(lowerKey)}(?=$|[^a-zA-Z0-9_])`, 'gi');
    result = result.replace(re, (_m, lead: string) => lead + replacement);
  }

  // Apply single-word terms efficiently in one pass
  result = result.replace(/\b[a-zA-Z\u00C0-\u024F][a-zA-Z0-9'\-\u00C0-\u024F]*\b/g, (word) => {
    const match = overrides.get(word.toLowerCase());
    return match ?? word;
  });

  return result;
}

export function convertLowerCase(text: string): string {
  return text.toLowerCase();
}

export function convertUpperCase(text: string): string {
  return text.toUpperCase();
}

export function convertCapitalizedCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/(^|[^a-zA-Z0-9'’\u00C0-\u024F])([a-z\u00C0-\u024F])/g, (_m, pre: string, ch: string) => {
      return pre + ch.toUpperCase();
    });
}

export function convertAlternatingCase(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    out += i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase();
  }
  return out;
}

export function convertInverseCase(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const upper = ch.toUpperCase();
    const lower = ch.toLowerCase();
    out += ch === upper ? lower : upper;
  }
  return out;
}

const ARTICLES = new Set(['a', 'an', 'the']);
const COORDINATING_CONJUNCTIONS = new Set(['and', 'but', 'for', 'nor', 'or', 'so', 'yet']);
const SHORT_PREPOSITIONS = new Set([
  'at', 'by', 'for', 'in', 'of', 'on', 'to', 'up', 'via', 'as', 'per', 'off', 'out',
]);
const FOUR_LETTER_PREPOSITIONS = new Set([
  'amid', 'anti', 'down', 'from', 'into', 'like', 'near', 'onto', 'over', 'past', 'plus',
  'save', 'than', 'till', 'upon', 'with',
]);
const LONGER_PREPOSITIONS = new Set([
  'about', 'above', 'across', 'after', 'against', 'along', 'among', 'around', 'before',
  'behind', 'below', 'beneath', 'beside', 'between', 'beyond', 'during', 'except', 'inside',
  'outside', 'since', 'through', 'toward', 'towards', 'under', 'underneath', 'unlike',
  'until', 'within', 'without',
]);

function isMinorWord(wordLower: string, style: TitleCaseStyle): boolean {
  if (ARTICLES.has(wordLower) || COORDINATING_CONJUNCTIONS.has(wordLower)) {
    return true;
  }
  if (SHORT_PREPOSITIONS.has(wordLower)) {
    return true;
  }
  switch (style) {
    case 'AP':
    case 'APA':
    case 'NYT':
      // AP/APA/NYT capitalize words of 4+ letters
      return false;
    case 'AMA':
      return FOUR_LETTER_PREPOSITIONS.has(wordLower) && wordLower.length <= 3;
    case 'Chicago':
    case 'MLA':
    case 'Wikipedia':
    case 'Bluebook':
      // Chicago/MLA/Wikipedia/Bluebook lowercase prepositions of <= 4 letters (or all prepositions in Chicago)
      if (style === 'Chicago') {
        return FOUR_LETTER_PREPOSITIONS.has(wordLower) || LONGER_PREPOSITIONS.has(wordLower);
      }
      return FOUR_LETTER_PREPOSITIONS.has(wordLower);
    case 'standard':
    default:
      return wordLower === 'from' || wordLower === 'with' || wordLower === 'into';
  }
}

function capitalizeWord(word: string): string {
  return word.replace(/^([^a-zA-Z\u00C0-\u024F]*)([a-z\u00C0-\u024F])/, (_m, pre: string, first: string) => {
    return pre + first.toUpperCase();
  });
}

export function convertTitleCase(text: string, style: TitleCaseStyle = 'standard'): string {
  if (!text) return '';
  // Process line by line so first/last word boundaries apply cleanly per line
  return text
    .split(/(\r?\n)/)
    .map((segment) => {
      if (segment === '\n' || segment === '\r\n' || segment === '') return segment;
      const tokens = segment.split(/(\s+)/);
      // Identify indices of word-bearing tokens
      const wordIndices: number[] = [];
      tokens.forEach((tok, idx) => {
        if (/[a-zA-Z0-9\u00C0-\u024F]/.test(tok)) {
          wordIndices.push(idx);
        }
      });
      if (wordIndices.length === 0) return segment;

      const firstWordIdx = wordIndices[0];
      const lastWordIdx = wordIndices[wordIndices.length - 1];

      return tokens
        .map((tok, idx) => {
          if (!/[a-zA-Z0-9\u00C0-\u024F]/.test(tok)) return tok;

          const lowerTok = tok.toLowerCase();
          const prevNonSpace = idx > 1 ? tokens[idx - 2] : '';
          const afterSubtitleBoundary = /[:—–.!?]$/.test(prevNonSpace);
          const isFirstOrLast = idx === firstWordIdx || idx === lastWordIdx || afterSubtitleBoundary;

          if (lowerTok.includes('-')) {
            const parts = lowerTok.split('-');
            return parts
              .map((part, partIdx) => {
                const bare = part.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '');
                if (partIdx === 0 && isFirstOrLast) return capitalizeWord(part);
                if (partIdx === 0 || !isMinorWord(bare, style)) {
                  return capitalizeWord(part);
                }
                return part;
              })
              .join('-');
          }

          const bare = lowerTok.replace(/^[^a-zA-Z0-9\u00C0-\u024F]+|[^a-zA-Z0-9\u00C0-\u024F]+$/g, '');
          if (isFirstOrLast || !isMinorWord(bare, style)) {
            return capitalizeWord(lowerTok);
          }
          return lowerTok;
        })
        .join('');
    })
    .join('');
}
