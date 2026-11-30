import React, { useMemo, useRef, useState } from 'react';
import { diffChars, diffLines, diffWords } from 'diff';
import { ArrowLeftRight, ChevronDown, ChevronUp, Copy, Upload } from 'lucide-react';
import { ToolMeta } from '../../data/toolsRegistry';
import { useApp } from '../../context/AppContext';
import { ToolHeader } from '../ToolHeader';

export const TextCompareTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { copyText, showToast } = useApp();
  const [original, setOriginal] = useState(
    'The quick brown fox jumps over the lazy dog.\nOnline Text Tool makes text editing simple.'
  );
  const [changed, setChanged] = useState(
    'The fast brown fox leaps over a lazy dog.\nOnline Text Tool makes text editing fast and simple!'
  );
  const [granularity, setGranularity] = useState<'word' | 'char'>('word');
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [ignoreBlankLines, setIgnoreBlankLines] = useState(false);
  const [viewMode, setViewMode] = useState<'side-by-side' | 'inline'>('side-by-side');
  const [activeChangeIdx, setActiveChangeIdx] = useState(0);

  const fileARef = useRef<HTMLInputElement>(null);
  const fileBRef = useRef<HTMLInputElement>(null);

  const preprocess = (text: string) => {
    let lines = text.split(/\r?\n/);
    if (ignoreBlankLines) lines = lines.filter((l) => l.trim().length > 0);
    if (ignoreWhitespace) lines = lines.map((l) => l.replace(/\s+/g, ' ').trim());
    return lines.join('\n');
  };

  const { parts, stats, changeIndices } = useMemo(() => {
    const aProc = preprocess(original);
    const bProc = preprocess(changed);

    const diffFn = granularity === 'char' ? diffChars : diffWords;
    const rawParts = diffFn(aProc, bProc, { ignoreCase });

    const lineDiff = diffLines(aProc, bProc, { ignoreCase, ignoreWhitespace });
    let addedLines = 0;
    let removedLines = 0;
    for (const part of lineDiff) {
      const count = part.count ?? 0;
      if (part.added) addedLines += count;
      else if (part.removed) removedLines += count;
    }

    let unchangedChars = 0;
    for (const part of rawParts) {
      if (!part.added && !part.removed) {
        unchangedChars += part.value.length;
      }
    }

    const totalLen = Math.max(aProc.length, bProc.length, 1);
    const similarity = Math.round((unchangedChars / totalLen) * 100);

    const indices: number[] = [];
    rawParts.forEach((p, idx) => {
      if (p.added || p.removed) indices.push(idx);
    });

    return {
      parts: rawParts,
      stats: { addedLines, removedLines, similarity: Math.min(100, similarity) },
      changeIndices: indices,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [original, changed, granularity, ignoreCase, ignoreWhitespace, ignoreBlankLines]);

  const handleFileLoad = (file: File | undefined, target: 'a' | 'b') => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      if (target === 'a') setOriginal(content);
      else setChanged(content);
      showToast(`Loaded ${file.name}`);
    };
    reader.readAsText(file);
  };

  const jumpChange = (dir: -1 | 1) => {
    if (changeIndices.length === 0) return;
    setActiveChangeIdx((prev) => (prev + dir + changeIndices.length) % changeIndices.length);
  };

  const diffSummaryText = useMemo(
    () =>
      parts
        .map((p) => (p.added ? `[+${p.value}]` : p.removed ? `[-${p.value}]` : p.value))
        .join(''),
    [parts]
  );

  const activePartIndex = changeIndices[activeChangeIdx] ?? -1;

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="editor-shell">
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 8,
            marginBottom: 10,
          }}
        >
          <button
            type="button"
            className="action-btn"
            onClick={() => {
              setOriginal(changed);
              setChanged(original);
            }}
          >
            <ArrowLeftRight size={15} />
            <span>Swap</span>
          </button>
          <button
            type="button"
            className="action-btn"
            onClick={() => {
              setOriginal('');
              setChanged('');
              showToast('Text cleared');
            }}
          >
            <span>Clear</span>
          </button>
        </div>

        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Original text</span>
              <div>
                <input
                  ref={fileARef}
                  type="file"
                  accept=".txt,.md,.json,.csv,.js,.ts,.html,.css,.xml,.yaml,.yml"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFileLoad(e.target.files?.[0], 'a')}
                />
                <button
                  type="button"
                  className="action-btn"
                  style={{ height: 30, fontSize: '0.8rem' }}
                  onClick={() => fileARef.current?.click()}
                >
                  <Upload size={13} />
                  <span>Open file</span>
                </button>
              </div>
            </div>
            <textarea
              className="tool-textarea mono-textarea"
              placeholder="Paste original text..."
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
            />
          </div>

          <div className="pane-box">
            <div className="pane-header">
              <span>Changed text</span>
              <div>
                <input
                  ref={fileBRef}
                  type="file"
                  accept=".txt,.md,.json,.csv,.js,.ts,.html,.css,.xml,.yaml,.yml"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFileLoad(e.target.files?.[0], 'b')}
                />
                <button
                  type="button"
                  className="action-btn"
                  style={{ height: 30, fontSize: '0.8rem' }}
                  onClick={() => fileBRef.current?.click()}
                >
                  <Upload size={13} />
                  <span>Open file</span>
                </button>
              </div>
            </div>
            <textarea
              className="tool-textarea mono-textarea"
              placeholder="Paste changed text..."
              value={changed}
              onChange={(e) => setChanged(e.target.value)}
            />
          </div>
        </div>

        <div className="settings-panel">
          <div className="field-group">
            <label htmlFor="diff-granularity">Highlight changes by</label>
            <select
              id="diff-granularity"
              className="tool-select"
              value={granularity}
              onChange={(e) => setGranularity(e.target.value as 'word' | 'char')}
            >
              <option value="word">Word</option>
              <option value="char">Character</option>
            </select>
          </div>

          <label className="switch-row">
            <input
              type="checkbox"
              checked={ignoreCase}
              onChange={(e) => setIgnoreCase(e.target.checked)}
            />
            <span>Ignore case</span>
          </label>

          <label className="switch-row">
            <input
              type="checkbox"
              checked={ignoreWhitespace}
              onChange={(e) => setIgnoreWhitespace(e.target.checked)}
            />
            <span>Ignore whitespace</span>
          </label>

          <label className="switch-row">
            <input
              type="checkbox"
              checked={ignoreBlankLines}
              onChange={(e) => setIgnoreBlankLines(e.target.checked)}
            />
            <span>Ignore blank lines</span>
          </label>
        </div>

        <div style={{ marginTop: 18 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0 }}>Differences</h3>
              <span style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
                Similarity: <strong>{stats.similarity}%</strong> · +{stats.addedLines} / -
                {stats.removedLines} lines · {changeIndices.length} changes
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <div className="segmented">
                <button
                  type="button"
                  aria-pressed={viewMode === 'side-by-side'}
                  onClick={() => setViewMode('side-by-side')}
                >
                  Side by side
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'inline'}
                  onClick={() => setViewMode('inline')}
                >
                  Inline
                </button>
              </div>
              <button
                type="button"
                className="action-btn"
                onClick={() => jumpChange(-1)}
                disabled={changeIndices.length === 0}
                title="Previous change"
              >
                <ChevronUp size={15} />
                <span>Previous</span>
              </button>
              <button
                type="button"
                className="action-btn"
                onClick={() => jumpChange(1)}
                disabled={changeIndices.length === 0}
                title="Next change"
              >
                <ChevronDown size={15} />
                <span>Next</span>
              </button>
              <button
                type="button"
                className="action-btn"
                onClick={() => void copyText(diffSummaryText, 'Diff summary copied')}
              >
                <Copy size={15} />
                <span>Copy</span>
              </button>
            </div>
          </div>

          {viewMode === 'inline' ? (
            <pre
              style={{
                margin: 0,
                padding: 14,
                background: 'var(--color-surface-bg)',
                border: '1px solid var(--color-container-border)',
                borderRadius: 'var(--radius)',
                whiteSpace: 'pre-wrap',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.88rem',
              }}
            >
              {parts.map((part, idx) => (
                <span
                  key={idx}
                  className={`${part.added ? 'diff-add' : part.removed ? 'diff-del' : ''} ${
                    idx === activePartIndex ? 'diff-active-hunk' : ''
                  }`}
                >
                  {part.value}
                </span>
              ))}
            </pre>
          ) : (
            <div className="dual-pane">
              <pre
                style={{
                  margin: 0,
                  padding: 14,
                  background: 'var(--color-surface-bg)',
                  border: '1px solid var(--color-container-border)',
                  borderRadius: 'var(--radius)',
                  whiteSpace: 'pre-wrap',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                }}
              >
                {parts.map((part, idx) =>
                  part.added ? null : (
                    <span
                      key={idx}
                      className={`${part.removed ? 'diff-del' : ''} ${
                        idx === activePartIndex ? 'diff-active-hunk' : ''
                      }`}
                    >
                      {part.value}
                    </span>
                  )
                )}
              </pre>
              <pre
                style={{
                  margin: 0,
                  padding: 14,
                  background: 'var(--color-surface-bg)',
                  border: '1px solid var(--color-container-border)',
                  borderRadius: 'var(--radius)',
                  whiteSpace: 'pre-wrap',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                }}
              >
                {parts.map((part, idx) =>
                  part.removed ? null : (
                    <span
                      key={idx}
                      className={`${part.added ? 'diff-add' : ''} ${
                        idx === activePartIndex ? 'diff-active-hunk' : ''
                      }`}
                    >
                      {part.value}
                    </span>
                  )
                )}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
