import React, { useMemo, useState } from 'react';
import { ToolMeta } from '../../data/toolsRegistry';
import { useApp } from '../../context/AppContext';
import {
  convertCsvToJson,
  convertHtmlToMarkdown,
  convertJsonToCsv,
  convertJsonToYaml,
  convertMarkdownToHtml,
  convertYamlToJson,
} from '../../utils/codeDataTools';
import {
  RotVariant,
  Utf8Format,
  a1z26Decode,
  a1z26Encode,
  base64Decode,
  base64Encode,
  binaryToText,
  caesarCipher,
  hexToText,
  jsonStringifyText,
  jsonUnstringifyText,
  md5Hash,
  rotTransform,
  textToBinary,
  textToHex,
  urlDecodeText,
  urlEncodeText,
  utf8Decode,
  utf8Encode,
} from '../../utils/encodersCiphers';
import {
  slugifyText,
  toCamelCase,
  toDotCase,
  toKebabCase,
  toPascalCase,
  toSnakeCase,
} from '../../utils/programmingCases';
import { ActionToolbar } from '../ActionToolbar';
import { DualPaneTool } from '../DualPaneTool';
import { ToolHeader } from '../ToolHeader';

export const A1Z26CipherView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [sep, setSep] = useState('-');
  return (
    <DualPaneTool
      tool={tool}
      monoOutput
      initialInput="HELLO WORLD"
      directions={[
        { value: 'encode', label: 'Encode (Text → Numbers)' },
        { value: 'decode', label: 'Decode (Numbers → Text)' },
      ]}
      convert={(input, dir) => (dir === 'encode' ? a1z26Encode(input, sep) : a1z26Decode(input))}
      settingsSlot={
        <div className="field-group">
          <label htmlFor="a1-sep">Number Separator</label>
          <select
            id="a1-sep"
            className="tool-select"
            value={sep}
            onChange={(e) => setSep(e.target.value)}
          >
            <option value="-">Hyphen (-)</option>
            <option value=" ">Space</option>
            <option value=",">Comma (,)</option>
            <option value="/">Slash (/)</option>
          </select>
        </div>
      }
    />
  );
};

export const Base64ToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [urlSafe, setUrlSafe] = useState(false);
  return (
    <DualPaneTool
      tool={tool}
      monoInput
      monoOutput
      initialInput="Hello Online Text Tool!"
      directions={[
        { value: 'encode', label: 'Encode to Base64' },
        { value: 'decode', label: 'Decode from Base64' },
      ]}
      convert={(input, dir) =>
        dir === 'encode' ? base64Encode(input, urlSafe) : base64Decode(input)
      }
      settingsSlot={
        <label className="switch-row">
          <input
            type="checkbox"
            checked={urlSafe}
            onChange={(e) => setUrlSafe(e.target.checked)}
          />
          <span>URL-safe Base64</span>
        </label>
      }
    />
  );
};

export const BinaryTranslatorView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [spaced, setSpaced] = useState(true);
  return (
    <DualPaneTool
      tool={tool}
      monoOutput
      initialInput="Hi!"
      directions={[
        { value: 'encode', label: 'Text to Binary' },
        { value: 'decode', label: 'Binary to Text' },
      ]}
      convert={(input, dir) =>
        dir === 'encode' ? textToBinary(input, spaced) : binaryToText(input)
      }
      settingsSlot={
        <label className="switch-row">
          <input type="checkbox" checked={spaced} onChange={(e) => setSpaced(e.target.checked)} />
          <span>Space between bytes</span>
        </label>
      }
    />
  );
};

export const HexTranslatorView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [delimiter, setDelimiter] = useState<'space' | 'none' | '0x'>('space');
  const [uppercase, setUppercase] = useState(false);
  return (
    <DualPaneTool
      tool={tool}
      monoOutput
      initialInput="Hello"
      directions={[
        { value: 'encode', label: 'Text to Hex' },
        { value: 'decode', label: 'Hex to Text' },
      ]}
      convert={(input, dir) =>
        dir === 'encode' ? textToHex(input, { delimiter, uppercase }) : hexToText(input)
      }
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="hex-del">Delimiter</label>
            <select
              id="hex-del"
              className="tool-select"
              value={delimiter}
              onChange={(e) => setDelimiter(e.target.value as 'space' | 'none' | '0x')}
            >
              <option value="space">Space (48 65)</option>
              <option value="none">None (4865)</option>
              <option value="0x">0x Prefix (0x48 0x65)</option>
            </select>
          </div>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
            />
            <span>Uppercase hex</span>
          </label>
        </>
      }
    />
  );
};

export const CaesarCipherView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [shift, setShift] = useState(3);
  const [bruteForce, setBruteForce] = useState(false);
  return (
    <DualPaneTool
      tool={tool}
      initialInput="Hello World"
      directions={[
        { value: 'encode', label: 'Encode' },
        { value: 'decode', label: 'Decode' },
      ]}
      convert={(input, dir) => {
        if (bruteForce) {
          return Array.from({ length: 25 }, (_, i) => {
            const s = i + 1;
            return `Shift ${String(s).padStart(2, '0')}: ${caesarCipher(input, s, dir === 'decode')}`;
          }).join('\n');
        }
        return caesarCipher(input, shift, dir === 'decode');
      }}
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="cae-shift">Shift Offset</label>
            <div className="spinbutton">
              <button
                type="button"
                onClick={() => setShift((s) => Math.max(1, s - 1))}
                aria-label="Decrease shift"
              >
                −
              </button>
              <input
                id="cae-shift"
                type="number"
                min={1}
                max={25}
                value={shift}
                onChange={(e) => setShift(Math.max(1, Math.min(25, Number(e.target.value) || 3)))}
              />
              <button
                type="button"
                onClick={() => setShift((s) => Math.min(25, s + 1))}
                aria-label="Increase shift"
              >
                +
              </button>
            </div>
          </div>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={bruteForce}
              onChange={(e) => setBruteForce(e.target.checked)}
            />
            <span>Show all 25 shifts</span>
          </label>
        </>
      }
    />
  );
};

export const Rot13ToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [variant, setVariant] = useState<RotVariant>('ROT13');
  return (
    <DualPaneTool
      tool={tool}
      initialInput="Hello World 123!"
      convert={(input) => rotTransform(input, variant)}
      settingsSlot={
        <div className="segmented">
          {(['ROT13', 'ROT5', 'ROT18', 'ROT47'] as RotVariant[]).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={variant === v}
              onClick={() => setVariant(v)}
            >
              {v}
            </button>
          ))}
        </div>
      }
    />
  );
};

export const CsvJsonToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [delimiter, setDelimiter] = useState('');
  const [header, setHeader] = useState(true);
  const [pretty, setPretty] = useState(true);

  return (
    <DualPaneTool
      tool={tool}
      monoInput
      monoOutput
      initialInput={'name,role,city\nAlice,Engineer,London\nBob,Designer,Tokyo'}
      directions={[
        { value: 'csv2json', label: 'CSV to JSON' },
        { value: 'json2csv', label: 'JSON to CSV' },
      ]}
      convert={(input, dir) =>
        dir === 'csv2json'
          ? convertCsvToJson(input, { delimiter, header, pretty })
          : convertJsonToCsv(input, { delimiter: delimiter || ',', header })
      }
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="csv-del">Delimiter</label>
            <select
              id="csv-del"
              className="tool-select"
              value={delimiter}
              onChange={(e) => setDelimiter(e.target.value)}
            >
              <option value="">Auto / Comma (,)</option>
              <option value=";">Semicolon (;)</option>
              <option value={'\t'}>Tab (TSV)</option>
              <option value="|">Pipe (|)</option>
            </select>
          </div>
          <label className="switch-row">
            <input type="checkbox" checked={header} onChange={(e) => setHeader(e.target.checked)} />
            <span>First row as headers</span>
          </label>
          <label className="switch-row">
            <input type="checkbox" checked={pretty} onChange={(e) => setPretty(e.target.checked)} />
            <span>Pretty print JSON</span>
          </label>
        </>
      }
    />
  );
};

export const JsonYamlToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [indent, setIndent] = useState(2);
  return (
    <DualPaneTool
      tool={tool}
      monoInput
      monoOutput
      initialInput={'{\n  "app": "Online Text Tool",\n  "tools": 115,\n  "clientSide": true\n}'}
      directions={[
        { value: 'json2yaml', label: 'JSON to YAML' },
        { value: 'yaml2json', label: 'YAML to JSON' },
      ]}
      convert={(input, dir) =>
        dir === 'json2yaml' ? convertJsonToYaml(input, indent) : convertYamlToJson(input, indent)
      }
      settingsSlot={
        <div className="field-group">
          <label htmlFor="jy-ind">Indent Spaces</label>
          <input
            id="jy-ind"
            type="number"
            min={2}
            max={8}
            className="tool-input"
            value={indent}
            onChange={(e) => setIndent(Math.max(2, Math.min(8, Number(e.target.value) || 2)))}
          />
        </div>
      }
    />
  );
};

export const HtmlMarkdownToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  return (
    <DualPaneTool
      tool={tool}
      monoInput
      monoOutput
      initialInput={'<h1>Hello Online Text Tool</h1>\n<p>This converts <strong>HTML</strong> to <em>Markdown</em> and back.</p>'}
      directions={[
        { value: 'html2md', label: 'HTML to Markdown' },
        { value: 'md2html', label: 'Markdown to HTML' },
      ]}
      convert={(input, dir) =>
        dir === 'html2md' ? convertHtmlToMarkdown(input) : convertMarkdownToHtml(input)
      }
    />
  );
};

export const JsonStringifyToolView: React.FC<{
  tool: ToolMeta;
  defaultMode: 'stringify' | 'unstringify';
}> = ({ tool, defaultMode }) => {
  const [wrapQuotes, setWrapQuotes] = useState(true);
  return (
    <DualPaneTool
      tool={tool}
      monoInput
      monoOutput
      defaultDirection={defaultMode}
      initialInput={
        defaultMode === 'stringify'
          ? 'Line 1\nLine "2" with \\ backslash'
          : '"Line 1\\nLine \\"2\\" with \\\\ backslash"'
      }
      directions={[
        { value: 'stringify', label: 'Escape / Stringify' },
        { value: 'unstringify', label: 'Unescape / Unstringify' },
      ]}
      convert={(input, dir) =>
        dir === 'stringify'
          ? jsonStringifyText(input, wrapQuotes)
          : jsonUnstringifyText(input)
      }
      settingsSlot={
        <label className="switch-row">
          <input
            type="checkbox"
            checked={wrapQuotes}
            onChange={(e) => setWrapQuotes(e.target.checked)}
          />
          <span>Wrap with outer quotes (when escaping)</span>
        </label>
      }
    />
  );
};

export const Md5ToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [input, setInput] = useState('onlinetexttool.com');
  const [uppercase, setUppercase] = useState(false);
  const [perLine, setPerLine] = useState(false);

  const output = useMemo(() => {
    if (!input) return '';
    if (perLine) {
      return input
        .split(/\r?\n/)
        .map((line) => (line ? md5Hash(line, uppercase) : ''))
        .join('\n');
    }
    return md5Hash(input, uppercase);
  }, [input, uppercase, perLine]);

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Input Text</span>
            </div>
            <textarea
              className="tool-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <div className="pane-box">
            <div className="pane-header">
              <span>MD5 Digest</span>
            </div>
            <textarea className="tool-textarea mono-textarea" value={output} readOnly />
          </div>
        </div>
        <div className="settings-panel">
          <label className="switch-row">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
            />
            <span>Uppercase hex</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={perLine}
              onChange={(e) => setPerLine(e.target.checked)}
            />
            <span>Hash each line separately</span>
          </label>
        </div>
        <ActionToolbar
          text={output}
          countSourceText={input}
          downloadFilename="md5-hash.txt"
          onClear={() => {
            setInput('');
            showToast('Cleared');
          }}
        />
      </div>
    </div>
  );
};

export const SlugifyToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [separator, setSeparator] = useState<'-' | '_'>('-');
  const [lowercase, setLowercase] = useState(true);
  const [removeStopWords, setRemoveStopWords] = useState(false);
  const [transliterate, setTransliterate] = useState(true);

  return (
    <DualPaneTool
      tool={tool}
      monoOutput
      initialInput="Café & Crème: Top 10 Text Tools for 2026!"
      convert={(input) =>
        slugifyText(input, { separator, lowercase, removeStopWords, transliterate })
      }
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="slug-sep">Separator</label>
            <select
              id="slug-sep"
              className="tool-select"
              value={separator}
              onChange={(e) => setSeparator(e.target.value as '-' | '_')}
            >
              <option value="-">Hyphen (-)</option>
              <option value="_">Underscore (_)</option>
            </select>
          </div>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={lowercase}
              onChange={(e) => setLowercase(e.target.checked)}
            />
            <span>Lowercase</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={removeStopWords}
              onChange={(e) => setRemoveStopWords(e.target.checked)}
            />
            <span>Remove stop words</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={transliterate}
              onChange={(e) => setTransliterate(e.target.checked)}
            />
            <span>Strip accents</span>
          </label>
        </>
      }
    />
  );
};

export const SnakeCaseToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [screaming, setScreaming] = useState(false);
  return (
    <DualPaneTool
      tool={tool}
      monoOutput
      initialInput={'hello world\nonlineTextTool\nmy-kebab-case'}
      convert={(input) => toSnakeCase(input, screaming)}
      settingsSlot={
        <div className="segmented">
          <button type="button" aria-pressed={!screaming} onClick={() => setScreaming(false)}>
            snake_case
          </button>
          <button type="button" aria-pressed={screaming} onClick={() => setScreaming(true)}>
            SCREAMING_SNAKE_CASE
          </button>
        </div>
      }
    />
  );
};

export const UrlEncodeToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [mode, setMode] = useState<'component' | 'uri'>('component');
  return (
    <DualPaneTool
      tool={tool}
      monoInput
      monoOutput
      initialInput="https://onlinetexttool.com/?q=hello world&lang=en"
      directions={[
        { value: 'encode', label: 'URL Encode' },
        { value: 'decode', label: 'URL Decode' },
      ]}
      convert={(input, dir) =>
        dir === 'encode' ? urlEncodeText(input, mode) : urlDecodeText(input, mode)
      }
      settingsSlot={
        <div className="field-group">
          <label htmlFor="url-mode">Encoding Scope</label>
          <select
            id="url-mode"
            className="tool-select"
            value={mode}
            onChange={(e) => setMode(e.target.value as 'component' | 'uri')}
          >
            <option value="component">Full Component (encodeURIComponent)</option>
            <option value="uri">Preserve URI structure (encodeURI)</option>
          </select>
        </div>
      }
    />
  );
};

export const Utf8ToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [format, setFormat] = useState<Utf8Format>('backslash-x');
  return (
    <DualPaneTool
      tool={tool}
      monoInput
      monoOutput
      initialInput="Hello € 🚀"
      directions={[
        { value: 'encode', label: 'Text to UTF-8' },
        { value: 'decode', label: 'UTF-8 to Text' },
      ]}
      convert={(input, dir) => (dir === 'encode' ? utf8Encode(input, format) : utf8Decode(input))}
      settingsSlot={
        <div className="field-group">
          <label htmlFor="utf8-fmt">Output Format</label>
          <select
            id="utf8-fmt"
            className="tool-select"
            value={format}
            onChange={(e) => setFormat(e.target.value as Utf8Format)}
          >
            <option value="backslash-x">\xHH Escaped</option>
            <option value="hex-spaced">Space-separated Hex (E2 82 AC)</option>
            <option value="percent">Percent-encoded (%E2%82%AC)</option>
            <option value="decimal">Decimal bytes</option>
            <option value="codepoint">Unicode Codepoints (U+20AC)</option>
          </select>
        </div>
      }
    />
  );
};

export const ProgrammingCaseSimpleView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const fn =
    tool.id === 'camel-case-converter'
      ? toCamelCase
      : tool.id === 'pascal-case-converter'
        ? toPascalCase
        : tool.id === 'kebab-case-converter'
          ? toKebabCase
          : toDotCase;
  return (
    <DualPaneTool
      tool={tool}
      monoOutput
      initialInput={'hello world\nsnake_case_example\nPascalCaseValue'}
      convert={(input) => fn(input)}
    />
  );
};
