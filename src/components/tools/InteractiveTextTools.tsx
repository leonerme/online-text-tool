import React, { useMemo, useState } from 'react';
import { Copy, Plus, Search, Trash2 } from 'lucide-react';
import { ToolMeta } from '../../data/toolsRegistry';
import { SYMBOL_CATEGORIES } from '../../data/symbolsDirectory';
import { useApp } from '../../context/AppContext';
import { countTextStats, estimateReadingSeconds } from '../../utils/caseConverters';
import {
  ApaAuthor,
  ApaSourceType,
  analyzeWordFrequency,
  compareTwoLists,
  generateApaCitation,
} from '../../utils/textUtilities';
import { ActionToolbar } from '../ActionToolbar';
import { ToolHeader } from '../ToolHeader';

// ==================== APA CITATION GENERATOR ====================
function blankReference() {
  return {
    authors: [{ first: '', middle: '', last: '' }] as ApaAuthor[],
    year: '', monthDay: '', title: '', sourceName: '', volume: '', issue: '', pages: '', doiOrUrl: '',
  };
}

type Draft = ReturnType<typeof blankReference>;

export const ApaCitationTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { copyText } = useApp();
  const [sourceType, setSourceType] = useState<ApaSourceType>('journal');
  // Preserve edits when switching back, without sharing hidden fields or persisting drafts.
  const [drafts, setDrafts] = useState<Partial<Record<ApaSourceType, Draft>>>({});
  const draft = drafts[sourceType] ?? blankReference();
  const { authors, year, monthDay, title, sourceName, volume, issue, pages, doiOrUrl } = draft;

  function update(changes: Partial<Draft>) {
    setDrafts(previous => ({
      ...previous,
      [sourceType]: { ...(previous[sourceType] ?? blankReference()), ...changes },
    }));
  }

  function setAuthors(edit: (existing: ApaAuthor[]) => ApaAuthor[]) {
    update({ authors: edit(authors) });
  }

  const citation = generateApaCitation({ sourceType, ...draft });
  const hasTitle = Boolean(title.trim());

  const sourceLabel =
    sourceType === 'journal'
      ? 'Journal Name'
      : sourceType === 'book'
        ? 'Publisher'
        : sourceType === 'website'
          ? 'Website Name'
          : sourceType === 'conference'
            ? 'Conference Name'
            : 'Channel / Platform';

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell" data-nosnippet="">
        <div className="field-group" style={{ maxWidth: 260, marginBottom: 14 }}>
          <label htmlFor="apa-type">Source Type</label>
          <select
            id="apa-type"
            className="tool-select"
            value={sourceType}
            onChange={(e) => setSourceType(e.target.value as ApaSourceType)}
          >
            <option value="journal">Journal Article</option>
            <option value="book">Book</option>
            <option value="website">Website / Webpage</option>
            <option value="conference">Conference Paper</option>
            <option value="video">Video / YouTube</option>
          </select>
        </div>

        <p style={{ marginBottom: 14 }}>
          Each source type keeps a separate draft while this tool is open. Enter a title to preview the citation.
        </p>
        <div style={{ marginBottom: 14 }}>
          <div className="pane-header" style={{ marginBottom: 8 }}>
            <span>Authors</span>
            <button
              type="button"
              className="action-btn"
              style={{ height: 30, fontSize: '0.8rem' }}
              onClick={() => setAuthors((prev) => [...prev, { first: '', middle: '', last: '' }])}
            >
              <Plus size={14} />
              <span>Add Author</span>
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {authors.map((a, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input
                  type="text"
                  className="tool-input"
                  style={{ flex: 1, minWidth: 120 }}
                  placeholder="First name"
                  value={a.first}
                  onChange={(e) =>
                    setAuthors((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, first: e.target.value } : x))
                    )
                  }
                />
                <input
                  type="text"
                  className="tool-input"
                  style={{ width: 90 }}
                  placeholder="Middle"
                  value={a.middle ?? ''}
                  onChange={(e) =>
                    setAuthors((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, middle: e.target.value } : x))
                    )
                  }
                />
                <input
                  type="text"
                  className="tool-input"
                  style={{ flex: 1, minWidth: 120 }}
                  placeholder="Last name"
                  value={a.last}
                  onChange={(e) =>
                    setAuthors((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, last: e.target.value } : x))
                    )
                  }
                />
                {authors.length > 1 && (
                  <button
                    type="button"
                    className="action-btn"
                    onClick={() => setAuthors((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove author"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div className="field-group">
            <label htmlFor="apa-year">Year</label>
            <input
              id="apa-year"
              className="tool-input"
              value={year}
              onChange={(e) => update({ year: e.target.value })}
            />
          </div>
          {(sourceType === 'website' || sourceType === 'video') && (
            <div className="field-group">
              <label htmlFor="apa-mday">Month &amp; Day (optional)</label>
              <input
                id="apa-mday"
                className="tool-input"
                placeholder="November 26"
                value={monthDay}
                onChange={(e) => update({ monthDay: e.target.value })}
              />
            </div>
          )}
          <div className="field-group" style={{ gridColumn: '1 / -1' }}>
            <label htmlFor="apa-title">Title</label>
            <input
              id="apa-title"
              className="tool-input"
              value={title}
              onChange={(e) => update({ title: e.target.value })}
            />
          </div>
          <div className="field-group">
            <label htmlFor="apa-src">{sourceLabel}</label>
            <input
              id="apa-src"
              className="tool-input"
              value={sourceName}
              onChange={(e) => update({ sourceName: e.target.value })}
            />
          </div>
          {sourceType === 'journal' && (
            <>
              <div className="field-group">
                <label htmlFor="apa-vol">Volume</label>
                <input
                  id="apa-vol"
                  className="tool-input"
                  value={volume}
                  onChange={(e) => update({ volume: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label htmlFor="apa-issue">Issue</label>
                <input
                  id="apa-issue"
                  className="tool-input"
                  value={issue}
                  onChange={(e) => update({ issue: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label htmlFor="apa-pages">Pages</label>
                <input
                  id="apa-pages"
                  className="tool-input"
                  value={pages}
                  onChange={(e) => update({ pages: e.target.value })}
                />
              </div>
            </>
          )}
          <div className="field-group">
            <label htmlFor="apa-doi">DOI or URL</label>
            <input
              id="apa-doi"
              className="tool-input"
              value={doiOrUrl}
              onChange={(e) => update({ doiOrUrl: e.target.value })}
            />
          </div>
        </div>

        {hasTitle && (
          <div className="settings-panel" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
            <div>
              <div className="pane-header" style={{ marginBottom: 6 }}>
                <span>Reference List Citation</span>
                <button
                  type="button"
                  className="action-btn"
                  style={{ height: 30 }}
                  onClick={() => void copyText(citation.reference.replace(/\*/g, ''), 'Copied APA reference')}
                >
                  <Copy size={14} />
                  <span>Copy</span>
                </button>
              </div>
              <div
                style={{
                  padding: 12,
                  background: 'var(--color-input-bg)',
                  border: '1px solid var(--color-input-border)',
                  borderRadius: 'var(--radius)',
                  paddingLeft: 32,
                  textIndent: -20,
                }}
              >
                {citation.reference.split(/(\*[^*]+\*)/g).map((seg, i) =>
                  seg.startsWith('*') && seg.endsWith('*') ? (
                    <em key={i}>{seg.slice(1, -1)}</em>
                  ) : (
                    <span key={i}>{seg}</span>
                  )
                )}
              </div>
            </div>

            <div>
              <div className="pane-header" style={{ marginBottom: 6 }}>
                <span>In-Text Citation</span>
                <button
                  type="button"
                  className="action-btn"
                  style={{ height: 30 }}
                  onClick={() => void copyText(citation.inText, 'Copied in-text citation')}
                >
                  <Copy size={14} />
                  <span>Copy</span>
                </button>
              </div>
              <div
                style={{
                  padding: 10,
                  background: 'var(--color-input-bg)',
                  border: '1px solid var(--color-input-border)',
                  borderRadius: 'var(--radius)',
                }}
              >
                {citation.inText}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== COMPARE TWO LISTS ====================
export const CompareTwoListsTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { copyText, downloadFile } = useApp();
  const [listA, setListA] = useState('Apple\nBanana\nCherry\nDate');
  const [listB, setListB] = useState('Banana\nDate\nElderberry\nFig');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimItems, setTrimItems] = useState(true);
  const [ignoreEmpty, setIgnoreEmpty] = useState(true);
  const [sortOutput, setSortOutput] = useState(false);

  const result = useMemo(
    () => compareTwoLists(listA, listB, { caseSensitive, trimItems, ignoreEmpty, sortOutput }),
    [listA, listB, caseSensitive, trimItems, ignoreEmpty, sortOutput]
  );

  const panels = [
    { title: 'Only in List A', items: result.onlyA, file: 'only-list-a.txt' },
    { title: 'Only in List B', items: result.onlyB, file: 'only-list-b.txt' },
    { title: 'In Both Lists (Intersection)', items: result.both, file: 'in-both.txt' },
    { title: 'Combined Unique (Union)', items: result.union, file: 'combined-unique.txt' },
  ];

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>List A</span>
            </div>
            <textarea
              className="tool-textarea"
              placeholder="Enter items one per line..."
              value={listA}
              onChange={(e) => setListA(e.target.value)}
            />
          </div>
          <div className="pane-box">
            <div className="pane-header">
              <span>List B</span>
            </div>
            <textarea
              className="tool-textarea"
              placeholder="Enter items one per line..."
              value={listB}
              onChange={(e) => setListB(e.target.value)}
            />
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
              checked={trimItems}
              onChange={(e) => setTrimItems(e.target.checked)}
            />
            <span>Trim whitespace</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={ignoreEmpty}
              onChange={(e) => setIgnoreEmpty(e.target.checked)}
            />
            <span>Ignore empty lines</span>
          </label>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={sortOutput}
              onChange={(e) => setSortOutput(e.target.checked)}
            />
            <span>Sort results A–Z</span>
          </label>
        </div>

        <div className="dual-pane" style={{ marginTop: 16 }}>
          {panels.map((p) => {
            const text = p.items.join('\n');
            return (
              <div className="pane-box" key={p.title}>
                <div className="pane-header">
                  <span>
                    {p.title} ({p.items.length})
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="action-btn"
                      style={{ height: 28, fontSize: '0.78rem' }}
                      onClick={() => void copyText(text)}
                    >
                      Copy
                    </button>
                    <button
                      type="button"
                      className="action-btn"
                      style={{ height: 28, fontSize: '0.78rem' }}
                      onClick={() => downloadFile(p.file, text)}
                    >
                      Save
                    </button>
                  </div>
                </div>
                <textarea
                  className="tool-textarea"
                  style={{ minHeight: 150 }}
                  value={text}
                  readOnly
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ==================== COPY AND PASTE SYMBOLS ====================
export const CopyPasteSymbolsTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { copyText } = useApp();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [tray, setTray] = useState('');

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SYMBOL_CATEGORIES.filter(
      (cat) => activeCategory === 'All' || cat.name === activeCategory
    )
      .map((cat) => ({
        ...cat,
        symbols: q
          ? cat.symbols.filter(
              (s) => s.label.toLowerCase().includes(q) || s.char.includes(q)
            )
          : cat.symbols,
      }))
      .filter((cat) => cat.symbols.length > 0);
  }, [search, activeCategory]);

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
          <input
            type="text"
            className="tool-input"
            style={{ flex: 1, minWidth: 220 }}
            placeholder="Click any symbol below to copy & collect here..."
            value={tray}
            onChange={(e) => setTray(e.target.value)}
          />
          <button type="button" className="action-btn primary" onClick={() => void copyText(tray)}>
            <Copy size={15} />
            <span>Copy Tray</span>
          </button>
          <button type="button" className="action-btn" onClick={() => setTray('')}>
            Clear
          </button>
        </div>

        <div className="settings-panel" style={{ marginTop: 0, marginBottom: 16 }}>
          <div className="field-group" style={{ flex: 1, minWidth: 220 }}>
            <label htmlFor="sym-search">Search symbols</label>
            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  opacity: 0.6,
                }}
              />
              <input
                id="sym-search"
                type="text"
                className="tool-input"
                style={{ paddingLeft: 32 }}
                placeholder="Search heart, arrow, check, math, currency..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="sym-cat">Category</label>
            <select
              id="sym-cat"
              className="tool-select"
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {SYMBOL_CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {filteredCategories.map((cat) => (
            <div key={cat.name}>
              <h3 style={{ fontSize: '1rem', marginBottom: 10 }}>{cat.name}</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(56px, 1fr))',
                  gap: 8,
                }}
              >
                {cat.symbols.map((sym, i) => (
                  <button
                    key={`${sym.char}-${i}`}
                    type="button"
                    title={`${sym.label} — click to copy`}
                    aria-label={`${sym.label} ${sym.char}`}
                    className="action-btn"
                    style={{ height: 50, fontSize: '1.35rem' }}
                    onClick={() => {
                      setTray((prev) => prev + sym.char);
                      void copyText(sym.char, `Copied ${sym.char} (${sym.label})`);
                    }}
                  >
                    {sym.char}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==================== WORD FREQUENCY & DUPLICATE WORD FINDER ====================
export const WordAnalysisTool: React.FC<{
  tool: ToolMeta;
  duplicatesOnly?: boolean;
}> = ({ tool, duplicatesOnly = false }) => {
  const { copyText, showToast } = useApp();
  const [text, setText] = useState(
    'The quick brown fox jumps over the lazy dog. The dog was not amused by the quick fox.'
  );
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [ignoreStopWords, setIgnoreStopWords] = useState(false);
  const [minLength, setMinLength] = useState(1);
  const [sortBy, setSortBy] = useState<'frequency' | 'alphabetical'>('frequency');

  const analysis = useMemo(
    () =>
      analyzeWordFrequency(text, {
        caseSensitive,
        ignoreStopWords,
        minLength,
        minCount: duplicatesOnly ? 2 : 1,
        sortBy,
      }),
    [text, caseSensitive, ignoreStopWords, minLength, duplicatesOnly, sortBy]
  );

  const csvExport = useMemo(
    () =>
      ['Word,Count,Percentage']
        .concat(analysis.entries.map((e) => `"${e.word}",${e.count},${e.percentage.toFixed(1)}%`))
        .join('\n'),
    [analysis.entries]
  );

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <textarea
          className="tool-textarea"
          placeholder="Paste your text to analyze words..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="settings-panel">
          <div className="field-group">
            <label htmlFor="wa-sort">Sort by</label>
            <select
              id="wa-sort"
              className="tool-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'frequency' | 'alphabetical')}
            >
              <option value="frequency">Most frequent</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>
          <div className="field-group">
            <label htmlFor="wa-minlen">Min word length</label>
            <input
              id="wa-minlen"
              type="number"
              min={1}
              max={20}
              className="tool-input"
              value={minLength}
              onChange={(e) => setMinLength(Math.max(1, Number(e.target.value) || 1))}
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
          <label className="switch-row">
            <input
              type="checkbox"
              checked={ignoreStopWords}
              onChange={(e) => setIgnoreStopWords(e.target.checked)}
            />
            <span>Ignore common stop words</span>
          </label>
        </div>

        <ActionToolbar
          text={csvExport}
          countSourceText={text}
          downloadFilename={`${tool.id}.csv`}
          downloadMime="text/csv;charset=utf-8"
          onClear={() => {
            setText('');
            showToast('Text cleared');
          }}
        />

        <div style={{ marginTop: 18 }}>
          <div className="pane-header" style={{ marginBottom: 10 }}>
            <span>
              {duplicatesOnly ? 'Duplicate Words Found' : 'Word Frequency Table'} (
              {analysis.entries.length} listed · {analysis.uniqueWords} unique · {analysis.totalWords}{' '}
              total)
            </span>
            <button
              type="button"
              className="action-btn"
              style={{ height: 30 }}
              onClick={() => void copyText(csvExport, 'Copied CSV table')}
            >
              Copy CSV
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-container-border)', textAlign: 'left' }}>
                  <th style={{ padding: '8px 10px' }}>#</th>
                  <th style={{ padding: '8px 10px' }}>Word</th>
                  <th style={{ padding: '8px 10px' }}>Count</th>
                  <th style={{ padding: '8px 10px' }}>Share</th>
                </tr>
              </thead>
              <tbody>
                {analysis.entries.slice(0, 100).map((entry, idx) => (
                  <tr
                    key={entry.word}
                    style={{ borderBottom: '1px solid var(--color-container-border)' }}
                  >
                    <td style={{ padding: '7px 10px', color: 'var(--color-text-secondary)' }}>
                      {idx + 1}
                    </td>
                    <td style={{ padding: '7px 10px', fontWeight: 700 }}>{entry.word}</td>
                    <td style={{ padding: '7px 10px' }}>{entry.count}</td>
                    <td style={{ padding: '7px 10px', minWidth: 160 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div
                          style={{
                            flex: 1,
                            height: 8,
                            background: 'var(--color-surface-bg)',
                            borderRadius: 4,
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${Math.min(100, entry.percentage * 3)}%`,
                              height: '100%',
                              background: 'var(--color-accent)',
                            }}
                          />
                        </div>
                        <span style={{ width: 46, textAlign: 'right' }}>
                          {entry.percentage.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== SENTENCE COUNTER ====================
export const SentenceCounterTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [text, setText] = useState(
    'Online Text Tool helps you count sentences fast. How many sentences are here? Here is one more!'
  );
  const stats = useMemo(() => countTextStats(text), [text]);
  const sentences = useMemo(() => {
    const trimmed = text.trim();
    if (!trimmed) return [];
    return (trimmed.match(/[^.!?\n]+(?:[.!?]+|\n|$)/g) ?? [])
      .map((s) => s.trim())
      .filter((s) => /[a-zA-Z0-9\u00C0-\u024F]/.test(s));
  }, [text]);

  const readingSec = estimateReadingSeconds(stats.words);
  const avgWords = stats.sentences > 0 ? (stats.words / stats.sentences).toFixed(1) : '0';

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: 10,
            marginBottom: 14,
          }}
        >
          {[
            { label: 'Sentences', val: stats.sentences },
            { label: 'Words', val: stats.words },
            { label: 'Characters', val: stats.characters },
            { label: 'No Spaces', val: stats.charactersNoSpaces },
            { label: 'Paragraphs', val: stats.paragraphs },
            { label: 'Avg Words/Sent', val: avgWords },
            { label: 'Read Time', val: `${readingSec}s` },
          ].map((m) => (
            <div
              key={m.label}
              style={{
                padding: '10px 12px',
                background: 'var(--color-surface-bg)',
                border: '1px solid var(--color-container-border)',
                borderRadius: 'var(--radius)',
              }}
            >
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>
                {m.label}
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-accent)' }}>
                {m.val}
              </div>
            </div>
          ))}
        </div>

        <textarea
          className="main-textarea"
          placeholder="Type or paste your text to count sentences..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <ActionToolbar
          text={text}
          showCounts
          downloadFilename="sentence-analysis.txt"
          onClear={() => {
            setText('');
            showToast('Text cleared');
          }}
        />

        {sentences.length > 0 && (
          <div style={{ marginTop: 18 }}>
            <h3 style={{ fontSize: '1rem', marginBottom: 8 }}>
              Sentence Breakdown ({sentences.length})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {sentences.map((s, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '8px 12px',
                    background: 'var(--color-surface-bg)',
                    borderRadius: 'var(--radius)',
                    fontSize: '0.88rem',
                  }}
                >
                  <span>
                    <strong>{idx + 1}.</strong> {s}
                  </span>
                  <span style={{ color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>
                    {s.split(/\s+/).length} words
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== INVISIBLE TEXT GENERATOR ====================
const INVISIBLE_PRESETS = [
  { id: 'hangul', name: 'Hangul Filler (U+3164)', char: '\u3164', desc: 'Best for Discord, Instagram, WhatsApp & games' },
  { id: 'braille', name: 'Braille Pattern Blank (U+2800)', char: '\u2800', desc: 'Reliable blank space across social apps' },
  { id: 'zwsp', name: 'Zero-Width Space (U+200B)', char: '\u200B', desc: 'Invisible zero-width character' },
  { id: 'zwnj', name: 'Zero-Width Non-Joiner (U+200C)', char: '\u200C', desc: 'Prevents ligatures & renders blank' },
  { id: 'wj', name: 'Word Joiner (U+2060)', char: '\u2060', desc: 'Zero-width non-breaking invisible glyph' },
];

export const InvisibleTextTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { copyText } = useApp();
  const [selectedId, setSelectedId] = useState('hangul');
  const [count, setCount] = useState(5);
  const [testBox, setTestBox] = useState('');

  const preset = INVISIBLE_PRESETS.find((p) => p.id === selectedId) ?? INVISIBLE_PRESETS[0];
  const generated = preset.char.repeat(Math.max(1, Math.min(1000, count)));

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="info-grid" style={{ marginBottom: 18 }}>
          {INVISIBLE_PRESETS.map((p) => (
            <div className="info-card" key={p.id}>
              <div>
                <h3 style={{ fontSize: '0.96rem' }}>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
              <button
                type="button"
                className="action-btn primary"
                onClick={() => void copyText(p.char, `Copied ${p.name}`)}
              >
                <Copy size={14} />
                <span>Copy 1 Character</span>
              </button>
            </div>
          ))}
        </div>

        <div className="settings-panel">
          <div className="field-group" style={{ flex: 1 }}>
            <label htmlFor="inv-type">Character Type</label>
            <select
              id="inv-type"
              className="tool-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
            >
              {INVISIBLE_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="inv-count">Repeat Count</label>
            <input
              id="inv-count"
              type="number"
              min={1}
              max={1000}
              className="tool-input"
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(1000, Number(e.target.value) || 1)))}
            />
          </div>

          <button
            type="button"
            className="action-btn primary"
            onClick={() => void copyText(generated, `Copied ${count} invisible characters`)}
          >
            <Copy size={15} />
            <span>Copy {count} Invisible Characters</span>
          </button>
        </div>

        <div className="field-group" style={{ marginTop: 16 }}>
          <label htmlFor="inv-test">
            Test Box (paste here to verify character length: {Array.from(testBox).length} chars)
          </label>
          <textarea
            id="inv-test"
            className="tool-textarea"
            style={{ minHeight: 90 }}
            placeholder="Paste invisible characters here to confirm they copied..."
            value={testBox}
            onChange={(e) => setTestBox(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};
