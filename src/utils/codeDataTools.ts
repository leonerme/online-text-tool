import yaml from 'js-yaml';
import Papa from 'papaparse';
import { marked } from 'marked';
import TurndownService from 'turndown';

export type FormatterLang =
  | 'json'
  | 'javascript'
  | 'typescript'
  | 'html'
  | 'css'
  | 'scss'
  | 'graphql'
  | 'yaml'
  | 'markdown'
  | 'xml';

export interface FormatOptions {
  useTabs: boolean;
  tabWidth: number;
}

export interface FormatResult {
  output: string;
  error?: string;
}

function formatXmlString(xml: string, indentStr: string): FormatResult {
  const trimmed = xml.trim();
  if (!trimmed) return { output: '' };

  if (typeof DOMParser !== 'undefined') {
    const parser = new DOMParser();
    const doc = parser.parseFromString(trimmed, 'application/xml');
    const parseErr = doc.querySelector('parsererror');
    if (parseErr) {
      return { output: '', error: parseErr.textContent?.trim() || 'Invalid XML syntax.' };
    }
  }

  const normalized = trimmed.replace(/>\s+</g, '><');
  const tokens = normalized.replace(/(>)(<)(\/*)/g, '$1\n$2$3').split('\n');
  let depth = 0;
  const out: string[] = [];

  for (const raw of tokens) {
    const token = raw.trim();
    if (!token) continue;

    if (/^<\/.+>/.test(token)) {
      depth = Math.max(0, depth - 1);
      out.push(`${indentStr.repeat(depth)}${token}`);
    } else if (/^<[^!?].*\/>$/.test(token) || /^<[^>]+>.*<\/[^>]+>$/.test(token)) {
      out.push(`${indentStr.repeat(depth)}${token}`);
    } else if (/^<[^!?][^>]*>$/.test(token)) {
      out.push(`${indentStr.repeat(depth)}${token}`);
      depth++;
    } else {
      out.push(`${indentStr.repeat(depth)}${token}`);
    }
  }
  return { output: out.join('\n') };
}

function minifyXmlString(xml: string): FormatResult {
  const trimmed = xml.trim();
  if (!trimmed) return { output: '' };
  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(trimmed, 'application/xml');
    const parseErr = doc.querySelector('parsererror');
    if (parseErr) {
      return { output: '', error: parseErr.textContent?.trim() || 'Invalid XML syntax.' };
    }
  }
  return {
    output: trimmed
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .trim(),
  };
}

function minifyCssLike(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

function minifyHtml(code: string): string {
  return code
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function minifyJsLike(code: string): string {
  // Token-safe light minifier preserving strings & template literals while collapsing comments/whitespace
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:\\])\/\/[^\n]*/g, '$1')
    .replace(/\s*\n\s*/g, ' ')
    .replace(/\s*([{};,()=+\-*/<>:?&|!])\s*/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export async function formatCode(
  code: string,
  lang: FormatterLang,
  opts: FormatOptions
): Promise<FormatResult> {
  if (!code.trim()) return { output: '' };
  const indent = opts.useTabs ? '\t' : ' '.repeat(Math.max(1, opts.tabWidth));

  if (lang === 'json') {
    try {
      const parsed = JSON.parse(code);
      return { output: JSON.stringify(parsed, null, indent) };
    } catch (err) {
      return {
        output: '',
        error: err instanceof Error ? err.message : 'Invalid JSON syntax.',
      };
    }
  }

  if (lang === 'xml') {
    return formatXmlString(code, indent);
  }

  try {
    const prettier = await import('prettier/standalone');
    if (lang === 'javascript') {
      const [babel, estree] = await Promise.all([
        import('prettier/plugins/babel'),
        import('prettier/plugins/estree'),
      ]);
      const formatted = await prettier.format(code, {
        parser: 'babel',
        plugins: [babel.default ?? babel, estree.default ?? estree],
        useTabs: opts.useTabs,
        tabWidth: opts.tabWidth,
      });
      return { output: formatted.trimEnd() };
    }
    if (lang === 'typescript') {
      const [ts, estree] = await Promise.all([
        import('prettier/plugins/typescript'),
        import('prettier/plugins/estree'),
      ]);
      const formatted = await prettier.format(code, {
        parser: 'typescript',
        plugins: [ts.default ?? ts, estree.default ?? estree],
        useTabs: opts.useTabs,
        tabWidth: opts.tabWidth,
      });
      return { output: formatted.trimEnd() };
    }
    if (lang === 'html') {
      const htmlPlugin = await import('prettier/plugins/html');
      const formatted = await prettier.format(code, {
        parser: 'html',
        plugins: [htmlPlugin.default ?? htmlPlugin],
        useTabs: opts.useTabs,
        tabWidth: opts.tabWidth,
      });
      return { output: formatted.trimEnd() };
    }
    if (lang === 'css' || lang === 'scss') {
      const cssPlugin = await import('prettier/plugins/postcss');
      const formatted = await prettier.format(code, {
        parser: lang,
        plugins: [cssPlugin.default ?? cssPlugin],
        useTabs: opts.useTabs,
        tabWidth: opts.tabWidth,
      });
      return { output: formatted.trimEnd() };
    }
    if (lang === 'graphql') {
      const gqlPlugin = await import('prettier/plugins/graphql');
      const formatted = await prettier.format(code, {
        parser: 'graphql',
        plugins: [gqlPlugin.default ?? gqlPlugin],
        useTabs: opts.useTabs,
        tabWidth: opts.tabWidth,
      });
      return { output: formatted.trimEnd() };
    }
    if (lang === 'yaml') {
      yaml.load(code);
      const yamlPlugin = await import('prettier/plugins/yaml');
      const formatted = await prettier.format(code, {
        parser: 'yaml',
        plugins: [yamlPlugin.default ?? yamlPlugin],
        useTabs: false,
        tabWidth: Math.max(2, opts.tabWidth),
      });
      return { output: formatted.trimEnd() };
    }
    if (lang === 'markdown') {
      const mdPlugin = await import('prettier/plugins/markdown');
      const formatted = await prettier.format(code, {
        parser: 'markdown',
        plugins: [mdPlugin.default ?? mdPlugin],
        useTabs: opts.useTabs,
        tabWidth: opts.tabWidth,
      });
      return { output: formatted.trimEnd() };
    }
  } catch (err) {
    return {
      output: '',
      error: err instanceof Error ? err.message : `Unable to format ${lang.toUpperCase()} code.`,
    };
  }
  return { output: code };
}

export function minifyCode(code: string, lang: FormatterLang): FormatResult {
  if (!code.trim()) return { output: '' };
  try {
    switch (lang) {
      case 'json':
        return { output: JSON.stringify(JSON.parse(code)) };
      case 'xml':
        return minifyXmlString(code);
      case 'html':
        return { output: minifyHtml(code) };
      case 'css':
      case 'scss':
        return { output: minifyCssLike(code) };
      case 'yaml': {
        const parsed = yaml.load(code);
        return { output: yaml.dump(parsed, { flowLevel: 0, condenseFlow: true }).trim() };
      }
      case 'graphql':
        return {
          output: code
            .replace(/#[^\n]*/g, '')
            .replace(/\s+/g, ' ')
            .replace(/\s*([{}():,])\s*/g, '$1')
            .trim(),
        };
      case 'javascript':
      case 'typescript':
        return { output: minifyJsLike(code) };
      default:
        return { output: code.trim() };
    }
  } catch (err) {
    return {
      output: '',
      error: err instanceof Error ? err.message : `Invalid ${lang.toUpperCase()} syntax.`,
    };
  }
}

// ==================== CSV <-> JSON ====================
export function convertCsvToJson(
  csvText: string,
  options: { delimiter?: string; header?: boolean; pretty?: boolean } = {}
): FormatResult {
  if (!csvText.trim()) return { output: '' };
  const { delimiter = '', header = true, pretty = true } = options;
  const parsed = Papa.parse(csvText.trim(), {
    delimiter: delimiter || undefined,
    header,
    skipEmptyLines: true,
    dynamicTyping: true,
  });
  if (parsed.errors.length > 0) {
    const first = parsed.errors[0];
    return {
      output: '',
      error: `CSV parse error (row ${first.row ?? '?'}): ${first.message}`,
    };
  }
  return {
    output: JSON.stringify(parsed.data, null, pretty ? 2 : 0),
  };
}

export function convertJsonToCsv(
  jsonText: string,
  options: { delimiter?: string; header?: boolean } = {}
): FormatResult {
  if (!jsonText.trim()) return { output: '' };
  try {
    const parsed = JSON.parse(jsonText);
    const data = Array.isArray(parsed) ? parsed : [parsed];
    const csv = Papa.unparse(data, {
      delimiter: options.delimiter || ',',
      header: options.header ?? true,
    });
    return { output: csv };
  } catch (err) {
    return {
      output: '',
      error: err instanceof Error ? err.message : 'Invalid JSON array or object.',
    };
  }
}

// ==================== JSON <-> YAML ====================
export function convertJsonToYaml(jsonText: string, indent = 2): FormatResult {
  if (!jsonText.trim()) return { output: '' };
  try {
    const parsed = JSON.parse(jsonText);
    return { output: yaml.dump(parsed, { indent, noRefs: true }).trimEnd() };
  } catch (err) {
    return { output: '', error: err instanceof Error ? err.message : 'Invalid JSON.' };
  }
}

export function convertYamlToJson(yamlText: string, indent = 2): FormatResult {
  if (!yamlText.trim()) return { output: '' };
  try {
    const parsed = yaml.load(yamlText);
    return { output: JSON.stringify(parsed, null, indent) };
  } catch (err) {
    return { output: '', error: err instanceof Error ? err.message : 'Invalid YAML.' };
  }
}

// ==================== HTML <-> MARKDOWN ====================
const turndown = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  bulletListMarker: '-',
});

export function convertHtmlToMarkdown(html: string): string {
  if (!html.trim()) return '';
  return turndown.turndown(html);
}

export function convertMarkdownToHtml(markdown: string): string {
  if (!markdown.trim()) return '';
  return marked.parse(markdown, { async: false, gfm: true, breaks: true }) as string;
}

// ==================== MARKDOWN TABLE ====================
export type ColumnAlignment = 'left' | 'center' | 'right';

export function buildMarkdownTable(
  grid: string[][],
  alignments: ColumnAlignment[],
  prettyPad = true
): string {
  if (grid.length === 0 || grid[0].length === 0) return '';
  const colCount = grid[0].length;
  const normalized = grid.map((row) =>
    Array.from({ length: colCount }, (_, i) => (row[i] ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' '))
  );

  const colWidths = Array.from({ length: colCount }, (_, colIdx) => {
    const maxLen = Math.max(3, ...normalized.map((r) => r[colIdx].length));
    return prettyPad ? maxLen : 3;
  });

  const padCell = (val: string, colIdx: number) => {
    if (!prettyPad) return val;
    const w = colWidths[colIdx];
    const align = alignments[colIdx] ?? 'left';
    if (align === 'right') return val.padStart(w, ' ');
    if (align === 'center') {
      const left = Math.floor((w - val.length) / 2);
      const right = w - val.length - left;
      return ' '.repeat(Math.max(0, left)) + val + ' '.repeat(Math.max(0, right));
    }
    return val.padEnd(w, ' ');
  };

  const makeDivider = (colIdx: number) => {
    const w = colWidths[colIdx];
    const align = alignments[colIdx] ?? 'left';
    if (align === 'center') return `:${'-'.repeat(Math.max(1, w - 2))}:`;
    if (align === 'right') return `${'-'.repeat(Math.max(2, w - 1))}:`;
    return `:${'-'.repeat(Math.max(2, w - 1))}`;
  };

  const headerLine = `| ${normalized[0].map((c, i) => padCell(c, i)).join(' | ')} |`;
  const sepLine = `| ${Array.from({ length: colCount }, (_, i) => makeDivider(i)).join(' | ')} |`;
  const bodyLines = normalized
    .slice(1)
    .map((row) => `| ${row.map((c, i) => padCell(c, i)).join(' | ')} |`);

  return [headerLine, sepLine, ...bodyLines].join('\n');
}

export function parseTableImport(raw: string): string[][] {
  const trimmed = raw.trim();
  if (!trimmed) return [];
  const parsed = Papa.parse<string[]>(trimmed, { skipEmptyLines: true });
  const rows = parsed.data.filter((r) => r.length > 0);
  if (rows.length === 0) return [];
  const maxCols = Math.max(...rows.map((r) => r.length));
  return rows.map((r) => Array.from({ length: maxCols }, (_, i) => r[i] ?? ''));
}

// ==================== UTM GENERATOR ====================
export interface UtmParams {
  baseUrl: string;
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
}

export function buildUtmUrl(params: UtmParams): { url: string; error?: string } {
  const raw = params.baseUrl.trim();
  if (!raw) return { url: '' };
  try {
    const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const u = new URL(withProto);
    const entries: Array<[string, string]> = [
      ['utm_source', params.source.trim()],
      ['utm_medium', params.medium.trim()],
      ['utm_campaign', params.campaign.trim()],
      ['utm_term', params.term.trim()],
      ['utm_content', params.content.trim()],
    ];
    for (const [key, val] of entries) {
      if (val) u.searchParams.set(key, val);
    }
    return { url: u.toString() };
  } catch {
    return { url: '', error: 'Enter a valid website URL (e.g., https://example.com/landing).' };
  }
}
