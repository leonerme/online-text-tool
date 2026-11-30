/**
 * Splits arbitrary text / camelCase / snake_case / kebab-case / dot.case into word tokens per line.
 */
function splitWordsInLine(line: string): string[] {
  if (!line.trim()) return [];
  // Insert boundaries before uppercase transitions (camelCase, PascalCase, XMLParser -> XML Parser)
  const separated = line
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[_\-./\\]+/g, ' ')
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ');

  return separated
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function mapLines(text: string, fn: (line: string) => string): string {
  return text
    .split(/\r?\n/)
    .map((line) => (line.trim() ? fn(line) : ''))
    .join('\n');
}

export function toCamelCase(text: string): string {
  return mapLines(text, (line) => {
    const words = splitWordsInLine(line);
    return words
      .map((w, idx) => {
        const lower = w.toLowerCase();
        return idx === 0 ? lower : lower.charAt(0).toUpperCase() + lower.slice(1);
      })
      .join('');
  });
}

export function toPascalCase(text: string): string {
  return mapLines(text, (line) => {
    const words = splitWordsInLine(line);
    return words
      .map((w) => {
        const lower = w.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
      })
      .join('');
  });
}

export function toSnakeCase(text: string, screaming = false): string {
  return mapLines(text, (line) => {
    const joined = splitWordsInLine(line).map((w) => w.toLowerCase()).join('_');
    return screaming ? joined.toUpperCase() : joined;
  });
}

export function toKebabCase(text: string): string {
  return mapLines(text, (line) =>
    splitWordsInLine(line)
      .map((w) => w.toLowerCase())
      .join('-')
  );
}

export function toDotCase(text: string): string {
  return mapLines(text, (line) =>
    splitWordsInLine(line)
      .map((w) => w.toLowerCase())
      .join('.')
  );
}

const SLUG_STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'of', 'in', 'on', 'at', 'to', 'for', 'with', 'by', 'is',
]);

export interface SlugifyOptions {
  separator?: '-' | '_';
  lowercase?: boolean;
  removeStopWords?: boolean;
  transliterate?: boolean;
}

export function slugifyText(text: string, opts: SlugifyOptions = {}): string {
  const {
    separator = '-',
    lowercase = true,
    removeStopWords = false,
    transliterate = true,
  } = opts;

  return mapLines(text, (line) => {
    let working = line.trim();
    if (transliterate) {
      working = working.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    if (lowercase) {
      working = working.toLowerCase();
    }
    let words = working
      .replace(/['’]/g, '')
      .replace(/[^a-zA-Z0-9\u00C0-\u024F]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (removeStopWords) {
      words = words.filter((w) => !SLUG_STOP_WORDS.has(w.toLowerCase()));
    }
    return words.join(separator);
  });
}

export function removeUnderscoresText(
  text: string,
  options: { replacement?: string; collapseSpaces?: boolean; trimLines?: boolean } = {}
): string {
  const { replacement = ' ', collapseSpaces = true, trimLines = false } = options;
  let result = text.replace(/_/g, replacement);
  if (collapseSpaces && replacement === ' ') {
    result = result.replace(/ {2,}/g, ' ');
  }
  if (trimLines) {
    result = result
      .split(/\r?\n/)
      .map((l) => l.trim())
      .join('\n');
  }
  return result;
}
