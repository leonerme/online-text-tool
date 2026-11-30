import React, { useMemo, useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { ToolMeta } from '../../data/toolsRegistry';
import { useApp } from '../../context/AppContext';
import { TitleCaseStyle, convertSentenceCase, convertTitleCase } from '../../utils/caseConverters';
import {
  CharacterPreset,
  EmDashReplacement,
  ReverseMode,
  extractEmails,
  findAndReplaceText,
  generateLoremIpsum,
  htmlToPlainTextPreserveLists,
  numberToWords,
  removeCharacters,
  removeDuplicateLines,
  removeEmDashes,
  removeExtraWhitespace,
  removeLineBreaks,
  repeatText,
  reverseText,
  sortNumbersText,
  sortTextItems,
  toPigLatin,
} from '../../utils/textUtilities';
import { removeUnderscoresText } from '../../utils/programmingCases';
import { generatePhoneticSpelling, hieroglyphicsToText, natoToText, textToHieroglyphics, textToNato, textToWingdings, translateShakespeare, wingdingsToText } from '../../utils/translators';
import { unicodeToPlainText } from '../../utils/unicodeFonts';
import { ActionToolbar } from '../ActionToolbar';
import { DualPaneTool } from '../DualPaneTool';
import { ToolHeader } from '../ToolHeader';

export const SentenceCaseToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { sentenceSettings, showToast } = useApp();
  const [input, setInput] = useState(
    'nasa opened an office in london.\nsecond line i think? mycorp.'
  );
  const customTerms = useMemo(
    () => sentenceSettings.customTermsText.split(/\r?\n/).filter((l) => l.trim().length > 0),
    [sentenceSettings.customTermsText]
  );

  const output = useMemo(
    () =>
      convertSentenceCase(input, {
        autoCorrectProperNouns: sentenceSettings.autoCorrectProperNouns,
        customTerms,
      }),
    [input, sentenceSettings.autoCorrectProperNouns, customTerms]
  );

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Input</span>
            </div>
            <textarea
              className="tool-textarea"
              placeholder="Type or paste text..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <div className="pane-box">
            <div className="pane-header">
              <span>Sentence Case Output</span>
            </div>
            <textarea className="tool-textarea" value={output} readOnly />
          </div>
        </div>
        <ActionToolbar
          text={output}
          countSourceText={input}
          showSettingsButton
          downloadFilename="sentence-case.txt"
          onClear={() => {
            setInput('');
            showToast('Text cleared');
          }}
        />
      </div>
    </div>
  );
};

export const TitleCaseToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [style, setStyle] = useState<TitleCaseStyle>('AP');
  return (
    <DualPaneTool
      tool={tool}
      initialInput="how to write a guide to title case in the digital age: a study from 2026"
      convert={(input) => convertTitleCase(input, style)}
      settingsSlot={
        <div className="field-group">
          <label htmlFor="tc-style">Style Guide Rules</label>
          <select
            id="tc-style"
            className="tool-select"
            value={style}
            onChange={(e) => setStyle(e.target.value as TitleCaseStyle)}
          >
            <option value="AP">AP (Associated Press)</option>
            <option value="APA">APA</option>
            <option value="Chicago">Chicago Manual of Style</option>
            <option value="MLA">MLA</option>
            <option value="AMA">AMA</option>
            <option value="NYT">New York Times</option>
            <option value="Wikipedia">Wikipedia</option>
            <option value="Bluebook">Bluebook</option>
          </select>
        </div>
      }
    />
  );
};

export const CharacterRemoverView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [preset, setPreset] = useState<CharacterPreset>('custom');
  const [target, setTarget] = useState('!@#');
  const [caseSensitive, setCaseSensitive] = useState(false);

  return (
    <DualPaneTool
      tool={tool}
      initialInput="Hello! World #2026 @onlinetexttool"
      convert={(input) => removeCharacters(input, { preset, target, caseSensitive })}
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="cr-preset">Removal Mode</label>
            <select
              id="cr-preset"
              className="tool-select"
              value={preset}
              onChange={(e) => setPreset(e.target.value as CharacterPreset)}
            >
              <option value="custom">Custom Characters</option>
              <option value="letters">Remove All Letters</option>
              <option value="numbers">Remove All Numbers</option>
              <option value="punctuation">Remove Punctuation</option>
              <option value="special">Remove Special Characters</option>
              <option value="vowels">Remove Vowels</option>
              <option value="consonants">Remove Consonants</option>
              <option value="emojis">Remove Emojis</option>
            </select>
          </div>
          {preset === 'custom' && (
            <>
              <div className="field-group" style={{ flex: 1 }}>
                <label htmlFor="cr-target">Characters to Remove</label>
                <input
                  id="cr-target"
                  className="tool-input"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                />
              </div>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={caseSensitive}
                  onChange={(e) => setCaseSensitive(e.target.checked)}
                />
                <span>Case sensitive</span>
              </label>
            </>
          )}
        </>
      }
    />
  );
};

export const DuplicateLineRemoverView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [input, setInput] = useState('Apple\nBanana\nApple\nCherry\nbanana');
  const [caseSensitive, setCaseSensitive] = useState(true);
  const [trimLines, setTrimLines] = useState(true);
  const [ignoreEmpty, setIgnoreEmpty] = useState(false);
  const [sortLines, setSortLines] = useState(false);

  const res = useMemo(
    () => removeDuplicateLines(input, { caseSensitive, trimLines, ignoreEmpty, sortLines }),
    [input, caseSensitive, trimLines, ignoreEmpty, sortLines]
  );

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Input ({res.totalLines} lines)</span>
            </div>
            <textarea
              className="tool-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <div className="pane-box">
            <div className="pane-header">
              <span>
                Deduplicated ({res.uniqueLines} lines · {res.removedCount} removed)
              </span>
            </div>
            <textarea className="tool-textarea" value={res.output} readOnly />
          </div>
        </div>
        <div className="settings-panel">
          <label className="switch-row">
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(e) => setCaseSensitive(e.target.checked)}
            />
            <span>Case sensitive</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={trimLines}
              onChange={(e) => setTrimLines(e.target.checked)}
            />
            <span>Trim lines</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={ignoreEmpty}
              onChange={(e) => setIgnoreEmpty(e.target.checked)}
            />
            <span>Ignore blank lines</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={sortLines}
              onChange={(e) => setSortLines(e.target.checked)}
            />
            <span>Sort lines</span>
          </label>
        </div>
        <ActionToolbar
          text={res.output}
          countSourceText={input}
          downloadFilename="deduplicated-lines.txt"
          onClear={() => {
            setInput('');
            showToast('Text cleared');
          }}
        />
      </div>
    </div>
  );
};

export const EmDashRemoverView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [input, setInput] = useState(
    'This tool removes em dashes—often generated by AI—and replaces them cleanly.'
  );
  const [mode, setMode] = useState<EmDashReplacement>('comma');
  const [customText, setCustomText] = useState('; ');
  const [includeEnDash, setIncludeEnDash] = useState(false);
  const [fixSpacing, setFixSpacing] = useState(true);

  const res = useMemo(
    () => removeEmDashes(input, { mode, customText, includeEnDash, fixSpacing }),
    [input, mode, customText, includeEnDash, fixSpacing]
  );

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
              <span>Cleaned Output ({res.replacedCount} replaced)</span>
            </div>
            <textarea className="tool-textarea" value={res.output} readOnly />
          </div>
        </div>
        <div className="settings-panel">
          <div className="field-group">
            <label htmlFor="em-rep">Replace Em Dash With</label>
            <select
              id="em-rep"
              className="tool-select"
              value={mode}
              onChange={(e) => setMode(e.target.value as EmDashReplacement)}
            >
              <option value="comma">Comma (, )</option>
              <option value="hyphen">Hyphen ( - )</option>
              <option value="space">Single Space</option>
              <option value="nothing">Nothing (Remove)</option>
              <option value="custom">Custom Text</option>
            </select>
          </div>
          {mode === 'custom' && (
            <div className="field-group">
              <label htmlFor="em-custom">Custom Replacement</label>
              <input
                id="em-custom"
                className="tool-input"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
              />
            </div>
          )}
          <label className="switch-row">
            <input
              type="checkbox"
              checked={includeEnDash}
              onChange={(e) => setIncludeEnDash(e.target.checked)}
            />
            <span>Also replace en dashes (–)</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={fixSpacing}
              onChange={(e) => setFixSpacing(e.target.checked)}
            />
            <span>Normalize spacing</span>
          </label>
        </div>
        <ActionToolbar
          text={res.output}
          countSourceText={input}
          downloadFilename="cleaned-dashes.txt"
          onClear={() => {
            setInput('');
            showToast('Text cleared');
          }}
        />
      </div>
    </div>
  );
};

export const EmailExtractorView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [input, setInput] = useState(
    'Contact hello@onlinetexttool.example or jane.doe@example.org for details. Duplicate: hello@onlinetexttool.example'
  );
  const [dedupe, setDedupe] = useState(true);
  const [sort, setSort] = useState(false);
  const [domainsOnly, setDomainsOnly] = useState(false);
  const [separator, setSeparator] = useState<'newline' | 'comma' | 'semicolon'>('newline');
  const fileRef = useRef<HTMLInputElement>(null);

  const res = useMemo(
    () => extractEmails(input, { dedupe, sort, domainsOnly, separator }),
    [input, dedupe, sort, domainsOnly, separator]
  );

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="actions-row" style={{ marginBottom: 10 }}>
          <input
            ref={fileRef}
            type="file"
            accept=".txt,.csv,.json,.html,.eml,.log,.md"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const r = new FileReader();
              r.onload = () => setInput(String(r.result ?? ''));
              r.readAsText(f);
            }}
          />
          <button type="button" className="action-btn" onClick={() => fileRef.current?.click()}>
            <Upload size={15} />
            <span>Upload Text / CSV / EML File</span>
          </button>
        </div>

        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Raw Input</span>
            </div>
            <textarea
              className="tool-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <div className="pane-box">
            <div className="pane-header">
              <span>Extracted ({res.count})</span>
            </div>
            <textarea className="tool-textarea mono-textarea" value={res.output} readOnly />
          </div>
        </div>

        <div className="settings-panel">
          <div className="field-group">
            <label htmlFor="em-sep">Separator</label>
            <select
              id="em-sep"
              className="tool-select"
              value={separator}
              onChange={(e) => setSeparator(e.target.value as 'newline' | 'comma' | 'semicolon')}
            >
              <option value="newline">New line</option>
              <option value="comma">Comma</option>
              <option value="semicolon">Semicolon</option>
            </select>
          </div>
          <label className="switch-row">
            <input type="checkbox" checked={dedupe} onChange={(e) => setDedupe(e.target.checked)} />
            <span>Remove duplicates</span>
          </label>
          <label className="switch-row">
            <input type="checkbox" checked={sort} onChange={(e) => setSort(e.target.checked)} />
            <span>Sort A–Z</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={domainsOnly}
              onChange={(e) => setDomainsOnly(e.target.checked)}
            />
            <span>Domains only</span>
          </label>
        </div>

        <ActionToolbar
          text={res.output}
          countSourceText={input}
          downloadFilename="extracted-emails.txt"
          onClear={() => {
            setInput('');
            showToast('Text cleared');
          }}
        />
      </div>
    </div>
  );
};

export const FindReplaceView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [input, setInput] = useState('Hello world! Welcome to the world of text tools.');
  const [find, setFind] = useState('world');
  const [replaceWith, setReplaceWith] = useState('universe');
  const [useRegex, setUseRegex] = useState(false);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);

  const res = useMemo(
    () => findAndReplaceText(input, find, replaceWith, { useRegex, caseSensitive, wholeWord }),
    [input, find, replaceWith, useRegex, caseSensitive, wholeWord]
  );

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="settings-panel" style={{ marginTop: 0, marginBottom: 12 }}>
          <div className="field-group" style={{ flex: 1 }}>
            <label htmlFor="fr-find">Find</label>
            <input
              id="fr-find"
              className="tool-input mono-textarea"
              value={find}
              onChange={(e) => setFind(e.target.value)}
            />
          </div>
          <div className="field-group" style={{ flex: 1 }}>
            <label htmlFor="fr-rep">Replace With</label>
            <input
              id="fr-rep"
              className="tool-input mono-textarea"
              value={replaceWith}
              onChange={(e) => setReplaceWith(e.target.value)}
            />
          </div>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={useRegex}
              onChange={(e) => setUseRegex(e.target.checked)}
            />
            <span>Regex mode</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(e) => setCaseSensitive(e.target.checked)}
            />
            <span>Case sensitive</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={wholeWord}
              onChange={(e) => setWholeWord(e.target.checked)}
            />
            <span>Whole word</span>
          </label>
        </div>

        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Original Text</span>
            </div>
            <textarea
              className="tool-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <div className="pane-box">
            <div className="pane-header">
              <span>Updated Text ({res.matchCount} replacements)</span>
            </div>
            <textarea className="tool-textarea" value={res.output} readOnly />
          </div>
        </div>
        {res.error && <div className="error-banner">{res.error}</div>}
        <ActionToolbar
          text={res.output}
          countSourceText={input}
          downloadFilename="replaced-text.txt"
          onClear={() => {
            setInput('');
            showToast('Text cleared');
          }}
        />
      </div>
    </div>
  );
};

export const LoremIpsumView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [count, setCount] = useState(3);
  const [unit, setUnit] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [startWithClassic, setStartWithClassic] = useState(true);
  const [htmlTags, setHtmlTags] = useState(false);
  const [nonce, setNonce] = useState(0);

  const output = useMemo(() => {
    void nonce;
    return generateLoremIpsum(count, unit, { startWithClassic, htmlTags });
  }, [count, unit, startWithClassic, htmlTags, nonce]);

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="settings-panel" style={{ marginTop: 0, marginBottom: 14 }}>
          <div className="field-group">
            <label htmlFor="li-count">Amount</label>
            <input
              id="li-count"
              type="number"
              min={1}
              max={200}
              className="tool-input"
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(200, Number(e.target.value) || 1)))}
            />
          </div>
          <div className="field-group">
            <label htmlFor="li-unit">Unit</label>
            <select
              id="li-unit"
              className="tool-select"
              value={unit}
              onChange={(e) => setUnit(e.target.value as 'paragraphs' | 'sentences' | 'words')}
            >
              <option value="paragraphs">Paragraphs</option>
              <option value="sentences">Sentences</option>
              <option value="words">Words</option>
            </select>
          </div>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={startWithClassic}
              onChange={(e) => setStartWithClassic(e.target.checked)}
            />
            <span>Start with &ldquo;Lorem ipsum dolor sit amet...&rdquo;</span>
          </label>
          {unit === 'paragraphs' && (
            <label className="switch-row">
              <input
                type="checkbox"
                checked={htmlTags}
                onChange={(e) => setHtmlTags(e.target.checked)}
              />
              <span>Wrap in &lt;p&gt; tags</span>
            </label>
          )}
          <button
            type="button"
            className="action-btn primary"
            onClick={() => setNonce((n) => n + 1)}
          >
            Generate New
          </button>
        </div>

        <textarea className="tool-textarea" style={{ minHeight: 260 }} value={output} readOnly />
        <ActionToolbar text={output} downloadFilename="lorem-ipsum.txt" />
      </div>
    </div>
  );
};

export const NatoTranslatorView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [format, setFormat] = useState<'inline' | 'lines'>('inline');
  const [includeChar, setIncludeChar] = useState(false);

  return (
    <DualPaneTool
      tool={tool}
      initialInput="Hello 2026"
      directions={[
        { value: 'encode', label: 'Text to NATO' },
        { value: 'decode', label: 'NATO to Text' },
      ]}
      convert={(input, dir) =>
        dir === 'encode' ? textToNato(input, { format, includeChar }) : natoToText(input)
      }
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="nato-fmt">Output Format</label>
            <select
              id="nato-fmt"
              className="tool-select"
              value={format}
              onChange={(e) => setFormat(e.target.value as 'inline' | 'lines')}
            >
              <option value="inline">Inline (Alfa Bravo)</option>
              <option value="lines">One letter per line</option>
            </select>
          </div>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={includeChar}
              onChange={(e) => setIncludeChar(e.target.checked)}
            />
            <span>Include character prefix</span>
          </label>
        </>
      }
    />
  );
};

export const NumberSorterView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [input, setInput] = useState('42, 7, 19, -3, 7, 105, 12.5');
  const [order, setOrder] = useState<'asc' | 'desc' | 'random'>('asc');
  const [dedupe, setDedupe] = useState(false);
  const [absolute, setAbsolute] = useState(false);
  const [separator, setSeparator] = useState<'newline' | 'comma' | 'space'>('newline');

  const res = useMemo(
    () => sortNumbersText(input, { order, dedupe, absolute, separator }),
    [input, order, dedupe, absolute, separator]
  );

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Numbers Input</span>
            </div>
            <textarea
              className="tool-textarea mono-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <div className="pane-box">
            <div className="pane-header">
              <span>Sorted Numbers ({res.count})</span>
            </div>
            <textarea className="tool-textarea mono-textarea" value={res.output} readOnly />
          </div>
        </div>

        <div className="settings-panel">
          <div className="field-group">
            <label htmlFor="ns-ord">Order</label>
            <select
              id="ns-ord"
              className="tool-select"
              value={order}
              onChange={(e) => setOrder(e.target.value as 'asc' | 'desc' | 'random')}
            >
              <option value="asc">Ascending (Lowest first)</option>
              <option value="desc">Descending (Highest first)</option>
              <option value="random">Random Shuffle</option>
            </select>
          </div>
          <div className="field-group">
            <label htmlFor="ns-sep">Output Separator</label>
            <select
              id="ns-sep"
              className="tool-select"
              value={separator}
              onChange={(e) => setSeparator(e.target.value as 'newline' | 'comma' | 'space')}
            >
              <option value="newline">New line</option>
              <option value="comma">Comma</option>
              <option value="space">Space</option>
            </select>
          </div>
          <label className="switch-row">
            <input type="checkbox" checked={dedupe} onChange={(e) => setDedupe(e.target.checked)} />
            <span>Remove duplicates</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={absolute}
              onChange={(e) => setAbsolute(e.target.checked)}
            />
            <span>Absolute values</span>
          </label>
        </div>

        <div
          style={{
            marginTop: 12,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            fontSize: '0.9rem',
            color: 'var(--color-text-secondary)',
          }}
        >
          <span>
            Sum: <strong>{Number(res.sum.toFixed(4))}</strong>
          </span>
          <span>
            Mean: <strong>{Number(res.mean.toFixed(4))}</strong>
          </span>
          <span>
            Median: <strong>{Number(res.median.toFixed(4))}</strong>
          </span>
          <span>
            Min: <strong>{res.min}</strong>
          </span>
          <span>
            Max: <strong>{res.max}</strong>
          </span>
        </div>

        <ActionToolbar
          text={res.output}
          countSourceText={input}
          downloadFilename="sorted-numbers.txt"
          onClear={() => {
            setInput('');
            showToast('Cleared');
          }}
        />
      </div>
    </div>
  );
};

export const NumberToWordsView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [system, setSystem] = useState<'international' | 'indian'>('international');
  const [letterCase, setLetterCase] = useState<'lower' | 'title' | 'sentence' | 'upper'>('sentence');

  return (
    <DualPaneTool
      tool={tool}
      initialInput="1234567.89"
      convert={(input) => numberToWords(input, { system, letterCase })}
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="ntw-sys">Numbering System</label>
            <select
              id="ntw-sys"
              className="tool-select"
              value={system}
              onChange={(e) => setSystem(e.target.value as 'international' | 'indian')}
            >
              <option value="international">International (Million, Billion)</option>
              <option value="indian">Indian (Lakh, Crore)</option>
            </select>
          </div>
          <div className="field-group">
            <label htmlFor="ntw-case">Casing</label>
            <select
              id="ntw-case"
              className="tool-select"
              value={letterCase}
              onChange={(e) =>
                setLetterCase(e.target.value as 'lower' | 'title' | 'sentence' | 'upper')
              }
            >
              <option value="sentence">Sentence case</option>
              <option value="title">Title Case</option>
              <option value="lower">lowercase</option>
              <option value="upper">UPPERCASE</option>
            </select>
          </div>
        </>
      }
    />
  );
};

export const PigLatinView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [vowelEnding, setVowelEnding] = useState<'way' | 'yay'>('way');
  return (
    <DualPaneTool
      tool={tool}
      initialInput="Hello world! Apple trees grow quickly."
      convert={(input) => toPigLatin(input, vowelEnding)}
      settingsSlot={
        <div className="field-group">
          <label htmlFor="pl-end">Vowel Word Suffix</label>
          <select
            id="pl-end"
            className="tool-select"
            value={vowelEnding}
            onChange={(e) => setVowelEnding(e.target.value as 'way' | 'yay')}
          >
            <option value="way">-way (apple → appleway)</option>
            <option value="yay">-yay (apple → appleyay)</option>
          </select>
        </div>
      }
    />
  );
};

export const PlainTextConverterView: React.FC<{ tool: ToolMeta; stripAllFormatting?: boolean }> = ({
  tool,
  stripAllFormatting = false,
}) => {
  const { showToast } = useApp();
  const [input, setInput] = useState(
    '<h2>Formatted Heading</h2><p>Here is <strong>bold</strong> and <em>italic</em> text.</p><ul><li>First item</li><li>Second item</li></ul>'
  );
  const [stripUnicode, setStripUnicode] = useState(true);

  const output = useMemo(() => {
    const plain = htmlToPlainTextPreserveLists(input);
    return stripAllFormatting && stripUnicode ? unicodeToPlainText(plain) : plain;
  }, [input, stripAllFormatting, stripUnicode]);

  const handleRichPaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const html = e.clipboardData.getData('text/html');
    if (html) {
      e.preventDefault();
      setInput(html);
    }
  };

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Rich Text / HTML Input (paste from Docs, Word, or web)</span>
            </div>
            <textarea
              className="tool-textarea"
              value={input}
              onPaste={handleRichPaste}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <div className="pane-box">
            <div className="pane-header">
              <span>Clean Plain Text</span>
            </div>
            <textarea className="tool-textarea" value={output} readOnly />
          </div>
        </div>
        {stripAllFormatting && (
          <div className="settings-panel">
            <label className="switch-row">
              <input
                type="checkbox"
                checked={stripUnicode}
                onChange={(e) => setStripUnicode(e.target.checked)}
              />
              <span>Also normalize fancy Unicode fonts back to ASCII</span>
            </label>
          </div>
        )}
        <ActionToolbar
          text={output}
          countSourceText={input}
          downloadFilename="plain-text.txt"
          onClear={() => {
            setInput('');
            showToast('Cleared');
          }}
        />
      </div>
    </div>
  );
};

export const RemoveLineBreaksView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [mode, setMode] = useState<'all' | 'keep-paragraphs'>('all');
  const [sepChoice, setSepChoice] = useState(' ');
  const [customSep, setCustomSep] = useState(' | ');
  const [trimLines, setTrimLines] = useState(true);

  const separator = sepChoice === 'custom' ? customSep : sepChoice;

  return (
    <DualPaneTool
      tool={tool}
      initialInput={'Line one\nLine two\nLine three\n\nParagraph two\nNext line'}
      convert={(input) => removeLineBreaks(input, { mode, separator, trimLines })}
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="rlb-mode">Mode</label>
            <select
              id="rlb-mode"
              className="tool-select"
              value={mode}
              onChange={(e) => setMode(e.target.value as 'all' | 'keep-paragraphs')}
            >
              <option value="all">Remove all line breaks</option>
              <option value="keep-paragraphs">Keep paragraph breaks</option>
            </select>
          </div>
          <div className="field-group">
            <label htmlFor="rlb-sep">Join With</label>
            <select
              id="rlb-sep"
              className="tool-select"
              value={sepChoice}
              onChange={(e) => setSepChoice(e.target.value)}
            >
              <option value=" ">Space ( )</option>
              <option value="">Nothing</option>
              <option value=", ">Comma (, )</option>
              <option value=" | ">Pipe ( | )</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          {sepChoice === 'custom' && (
            <div className="field-group">
              <label htmlFor="rlb-custom">Custom Separator</label>
              <input
                id="rlb-custom"
                className="tool-input"
                value={customSep}
                onChange={(e) => setCustomSep(e.target.value)}
              />
            </div>
          )}
          <label className="switch-row">
            <input
              type="checkbox"
              checked={trimLines}
              onChange={(e) => setTrimLines(e.target.checked)}
            />
            <span>Trim lines</span>
          </label>
        </>
      }
    />
  );
};

export const RemoveUnderscoresView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [trimLines, setTrimLines] = useState(false);
  return (
    <DualPaneTool
      tool={tool}
      initialInput={'my_variable_name\nconvert_case_online_tools'}
      convert={(input) => removeUnderscoresText(input, { collapseSpaces, trimLines })}
      settingsSlot={
        <>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={collapseSpaces}
              onChange={(e) => setCollapseSpaces(e.target.checked)}
            />
            <span>Collapse repeated spaces</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={trimLines}
              onChange={(e) => setTrimLines(e.target.checked)}
            />
            <span>Trim lines</span>
          </label>
        </>
      }
    />
  );
};

export const RepeatTextView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [count, setCount] = useState(5);
  const [sepChoice, setSepChoice] = useState('\n');
  const [customSep, setCustomSep] = useState(' | ');
  const [numbered, setNumbered] = useState(false);

  const separator = sepChoice === 'custom' ? customSep : sepChoice;

  return (
    <DualPaneTool
      tool={tool}
      initialInput="Online Text Tool"
      convert={(input) => repeatText(input, count, { separator, numbered })}
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="rep-cnt">Repeat Count</label>
            <input
              id="rep-cnt"
              type="number"
              min={1}
              max={10000}
              className="tool-input"
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(10000, Number(e.target.value) || 1)))}
            />
          </div>
          <div className="field-group">
            <label htmlFor="rep-sep">Separator</label>
            <select
              id="rep-sep"
              className="tool-select"
              value={sepChoice}
              onChange={(e) => setSepChoice(e.target.value)}
            >
              <option value={'\n'}>New line</option>
              <option value=" ">Space</option>
              <option value=", ">Comma (, )</option>
              <option value="">None</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          {sepChoice === 'custom' && (
            <div className="field-group">
              <label htmlFor="rep-custom">Custom Separator</label>
              <input
                id="rep-custom"
                className="tool-input"
                value={customSep}
                onChange={(e) => setCustomSep(e.target.value)}
              />
            </div>
          )}
          <label className="switch-row">
            <input
              type="checkbox"
              checked={numbered}
              onChange={(e) => setNumbered(e.target.checked)}
            />
            <span>Add line numbers</span>
          </label>
        </>
      }
    />
  );
};

export const ReverseTextView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [mode, setMode] = useState<ReverseMode>('characters');
  return (
    <DualPaneTool
      tool={tool}
      initialInput={'Hello World\nSecond Line'}
      convert={(input) => reverseText(input, mode)}
      settingsSlot={
        <div className="segmented">
          {(
            [
              ['characters', 'Reverse Text'],
              ['word-order', 'Reverse Word Order'],
              ['each-word', 'Reverse Each Word'],
              ['line-order', 'Reverse Line Order'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              aria-pressed={mode === val}
              onClick={() => setMode(val)}
            >
              {label}
            </button>
          ))}
        </div>
      }
    />
  );
};

export const SortAlphabeticallyView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [target, setTarget] = useState<'lines' | 'words'>('lines');
  const [order, setOrder] = useState<'az' | 'za' | 'len-asc' | 'len-desc'>('az');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [dedupe, setDedupe] = useState(false);

  return (
    <DualPaneTool
      tool={tool}
      initialInput={'Banana\nApple\ncherry\nDate\nApple'}
      convert={(input) => sortTextItems(input, { target, order, caseSensitive, dedupe })}
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="sa-target">Sort Mode</label>
            <select
              id="sa-target"
              className="tool-select"
              value={target}
              onChange={(e) => setTarget(e.target.value as 'lines' | 'words')}
            >
              <option value="lines">Sort Lines</option>
              <option value="words">Sort Words</option>
            </select>
          </div>
          <div className="field-group">
            <label htmlFor="sa-order">Order</label>
            <select
              id="sa-order"
              className="tool-select"
              value={order}
              onChange={(e) =>
                setOrder(e.target.value as 'az' | 'za' | 'len-asc' | 'len-desc')
              }
            >
              <option value="az">A to Z</option>
              <option value="za">Z to A</option>
              <option value="len-asc">Length (Shortest first)</option>
              <option value="len-desc">Length (Longest first)</option>
            </select>
          </div>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(e) => setCaseSensitive(e.target.checked)}
            />
            <span>Case sensitive</span>
          </label>
          <label className="switch-row">
            <input type="checkbox" checked={dedupe} onChange={(e) => setDedupe(e.target.checked)} />
            <span>Remove duplicates</span>
          </label>
        </>
      }
    />
  );
};

export const WhitespaceRemoverView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [trimLines, setTrimLines] = useState(true);
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [removeTabs, setRemoveTabs] = useState(true);
  const [removeBlankLines, setRemoveBlankLines] = useState(false);

  return (
    <DualPaneTool
      tool={tool}
      initialInput={'   Hello    world!  \n\n\tExtra   tabs   and   spaces   '}
      convert={(input) =>
        removeExtraWhitespace(input, {
          trimLines,
          collapseSpaces,
          removeTabs,
          removeBlankLines,
        })
      }
      settingsSlot={
        <>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={trimLines}
              onChange={(e) => setTrimLines(e.target.checked)}
            />
            <span>Trim line edges</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={collapseSpaces}
              onChange={(e) => setCollapseSpaces(e.target.checked)}
            />
            <span>Collapse multiple spaces</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={removeTabs}
              onChange={(e) => setRemoveTabs(e.target.checked)}
            />
            <span>Convert tabs to spaces</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={removeBlankLines}
              onChange={(e) => setRemoveBlankLines(e.target.checked)}
            />
            <span>Remove blank lines</span>
          </label>
        </>
      }
    />
  );
};

export const SimpleDualTextToolView: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  switch (tool.id) {
    case 'hieroglyphics-translator':
      return (
        <DualPaneTool
          tool={tool}
          initialInput="Hello Egypt"
          directions={[
            { value: 'encode', label: 'Text to Hieroglyphs' },
            { value: 'decode', label: 'Hieroglyphs to Text' },
          ]}
          convert={(input, dir) =>
            dir === 'encode' ? textToHieroglyphics(input) : hieroglyphicsToText(input)
          }
        />
      );
    case 'wingdings-converter':
      return (
        <DualPaneTool
          tool={tool}
          initialInput="HELLO"
          directions={[
            { value: 'encode', label: 'Text to Wingdings' },
            { value: 'decode', label: 'Wingdings to Text' },
          ]}
          convert={(input, dir) =>
            dir === 'encode' ? textToWingdings(input) : wingdingsToText(input)
          }
        />
      );
    case 'shakespeare-translator':
      return (
        <DualPaneTool
          tool={tool}
          initialInput="Hello friend, why are you looking at my money? Please listen!"
          directions={[
            { value: 'to-shakespeare', label: 'Modern to Shakespearean' },
            { value: 'to-modern', label: 'Shakespearean to Modern' },
          ]}
          convert={(input, dir) =>
            translateShakespeare(input, dir as 'to-shakespeare' | 'to-modern')
          }
        />
      );
    case 'phonetic-spelling-generator':
      return (
        <DualPaneTool
          tool={tool}
          initialInput="Hello world! Phonetic pronunciation helps you read English clearly."
          convert={(input) => generatePhoneticSpelling(input)}
        />
      );
    case 'unicode-to-text-converter':
      return (
        <DualPaneTool
          tool={tool}
          initialInput="𝐇𝐞𝐥𝐥𝐨 𝒲𝑜𝓇𝓁𝒹 ｔｅｘｔ ⓢⓣⓨⓛⓔ"
          convert={(input) => unicodeToPlainText(input)}
        />
      );
    default:
      return <DualPaneTool tool={tool} convert={(x) => x} />;
  }
};
