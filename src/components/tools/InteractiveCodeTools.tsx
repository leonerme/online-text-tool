import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Plus, Square, Trash2, Upload } from 'lucide-react';
import { ToolMeta } from '../../data/toolsRegistry';
import { useApp } from '../../context/AppContext';
import {
  ColumnAlignment,
  buildMarkdownTable,
  buildUtmUrl,
  parseTableImport,
} from '../../utils/codeDataTools';
import { morseToText, textToMorse } from '../../utils/encodersCiphers';
import {
  formatDateAsRoman,
  numberToRoman,
  romanToNumber,
} from '../../utils/textUtilities';
import { ActionToolbar } from '../ActionToolbar';
import { DualPaneTool } from '../DualPaneTool';
import { ToolHeader } from '../ToolHeader';

// ==================== MARKDOWN TABLE GENERATOR ====================
export const MarkdownTableTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [grid, setGrid] = useState<string[][]>([
    ['Feature', 'Status', 'Notes'],
    ['Case Converter', 'Ready', 'All 7 cases'],
    ['QR Generator', 'Ready', 'PNG & SVG'],
  ]);
  const [alignments, setAlignments] = useState<ColumnAlignment[]>(['left', 'center', 'left']);
  const [prettyPad, setPrettyPad] = useState(true);
  const [importText, setImportText] = useState('');
  const [showImport, setShowImport] = useState(false);

  const markdown = useMemo(
    () => buildMarkdownTable(grid, alignments, prettyPad),
    [grid, alignments, prettyPad]
  );

  const addRow = () => {
    setGrid((prev) => [...prev, Array.from({ length: prev[0]?.length ?? 3 }, () => '')]);
  };

  const addCol = () => {
    setGrid((prev) => prev.map((row, idx) => [...row, idx === 0 ? `Col ${row.length + 1}` : '']));
    setAlignments((prev) => [...prev, 'left']);
  };

  const removeRow = (rowIdx: number) => {
    if (grid.length <= 2) return;
    setGrid((prev) => prev.filter((_, i) => i !== rowIdx));
  };

  const removeCol = (colIdx: number) => {
    if ((grid[0]?.length ?? 0) <= 1) return;
    setGrid((prev) => prev.map((row) => row.filter((_, i) => i !== colIdx)));
    setAlignments((prev) => prev.filter((_, i) => i !== colIdx));
  };

  const handleImport = () => {
    const parsed = parseTableImport(importText);
    if (parsed.length === 0) {
      showToast('No CSV/TSV rows found');
      return;
    }
    setGrid(parsed);
    setAlignments(Array.from({ length: parsed[0].length }, () => 'left'));
    setShowImport(false);
    setImportText('');
    showToast('Imported table data');
  };

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="actions-row" style={{ marginBottom: 12 }}>
          <button type="button" className="action-btn" onClick={addRow}>
            <Plus size={15} />
            <span>Add Row</span>
          </button>
          <button type="button" className="action-btn" onClick={addCol}>
            <Plus size={15} />
            <span>Add Column</span>
          </button>
          <button
            type="button"
            className="action-btn"
            onClick={() => setShowImport((v) => !v)}
          >
            <Upload size={15} />
            <span>Import CSV / TSV / Excel</span>
          </button>
          <label className="switch-row" style={{ marginLeft: 'auto' }}>
            <input
              type="checkbox"
              checked={prettyPad}
              onChange={(e) => setPrettyPad(e.target.checked)}
            />
            <span>Pretty-pad columns</span>
          </label>
        </div>

        {showImport && (
          <div className="settings-panel" style={{ marginTop: 0, marginBottom: 14, flexDirection: 'column', alignItems: 'stretch' }}>
            <label className="field-label" htmlFor="tbl-import">
              Paste CSV, TSV, or spreadsheet cells:
            </label>
            <textarea
              id="tbl-import"
              className="tool-textarea mono-textarea"
              style={{ minHeight: 110 }}
              placeholder="Name,Age,City&#10;Alice,30,London"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="action-btn primary" onClick={handleImport}>
                Import Table
              </button>
              <button type="button" className="action-btn" onClick={() => setShowImport(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        <div style={{ overflowX: 'auto', marginBottom: 16 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {grid[0]?.map((_, colIdx) => (
                  <th key={colIdx} style={{ padding: 4 }}>
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                      <select
                        aria-label={`Column ${colIdx + 1} alignment`}
                        className="tool-select"
                        style={{ padding: '4px 6px', fontSize: '0.78rem' }}
                        value={alignments[colIdx] ?? 'left'}
                        onChange={(e) =>
                          setAlignments((prev) =>
                            prev.map((a, i) => (i === colIdx ? (e.target.value as ColumnAlignment) : a))
                          )
                        }
                      >
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                      </select>
                      {grid[0].length > 1 && (
                        <button
                          type="button"
                          className="action-btn"
                          style={{ height: 28, minWidth: 28, padding: 0 }}
                          title="Remove column"
                          onClick={() => removeCol(colIdx)}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </th>
                ))}
                <th />
              </tr>
            </thead>
            <tbody>
              {grid.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} style={{ padding: 4 }}>
                      <input
                        type="text"
                        className="tool-input"
                        style={{
                          fontWeight: rIdx === 0 ? 700 : 400,
                          background: rIdx === 0 ? 'var(--color-surface-bg)' : undefined,
                        }}
                        value={cell}
                        onChange={(e) =>
                          setGrid((prev) =>
                            prev.map((r, ri) =>
                              ri === rIdx ? r.map((val, ci) => (ci === cIdx ? e.target.value : val)) : r
                            )
                          )
                        }
                      />
                    </td>
                  ))}
                  <td style={{ padding: 4 }}>
                    {rIdx > 0 && grid.length > 2 && (
                      <button
                        type="button"
                        className="action-btn"
                        style={{ height: 34, minWidth: 34, padding: 0 }}
                        title="Remove row"
                        onClick={() => removeRow(rIdx)}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pane-header" style={{ marginBottom: 6 }}>
          <span>Generated Markdown</span>
        </div>
        <textarea className="tool-textarea mono-textarea" value={markdown} readOnly />

        <ActionToolbar
          text={markdown}
          showCounts={false}
          downloadFilename="table.md"
          onClear={() => {
            setGrid([
              ['Header 1', 'Header 2'],
              ['Value 1', 'Value 2'],
            ]);
            setAlignments(['left', 'left']);
          }}
        />
      </div>
    </div>
  );
};

// ==================== REGEX TESTER ====================
export const RegexTesterTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [pattern, setPattern] = useState('\\b([A-Z][a-z]+)\\b');
  const [flags, setFlags] = useState({ g: true, i: false, m: false, s: false, u: false });
  const [testText, setTestText] = useState(
    'Hello World! Online Text Tool supports JavaScript, TypeScript, and Python names.'
  );

  const flagStr = Object.entries(flags)
    .filter(([, on]) => on)
    .map(([k]) => k)
    .join('');

  const { matches, error, highlighted } = useMemo(() => {
    if (!pattern) {
      return {
        matches: [] as Array<{ index: number; match: string; groups: string[] }>,
        error: '',
        highlighted: [{ text: testText, isMatch: false }],
      };
    }
    try {
      const execFlags = flagStr.includes('g') ? flagStr : `${flagStr}g`;
      const re = new RegExp(pattern, execFlags);
      const found: Array<{ index: number; match: string; groups: string[] }> = [];
      const chunks: Array<{ text: string; isMatch: boolean }> = [];
      let lastIdx = 0;

      for (const m of testText.matchAll(re)) {
        const idx = m.index ?? 0;
        if (idx > lastIdx) {
          chunks.push({ text: testText.slice(lastIdx, idx), isMatch: false });
        }
        if (m[0].length > 0) {
          chunks.push({ text: m[0], isMatch: true });
        }
        found.push({ index: idx, match: m[0], groups: m.slice(1).map((g) => g ?? '') });
        lastIdx = idx + m[0].length;
        if (!flagStr.includes('g')) break;
        if (m[0].length === 0) break;
      }
      if (lastIdx < testText.length) {
        chunks.push({ text: testText.slice(lastIdx), isMatch: false });
      }
      return { matches: found, error: '', highlighted: chunks };
    } catch (err) {
      return {
        matches: [],
        error: err instanceof Error ? err.message : 'Invalid regular expression',
        highlighted: [{ text: testText, isMatch: false }],
      };
    }
  }, [pattern, flagStr, testText]);

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="settings-panel" style={{ marginTop: 0, marginBottom: 14 }}>
          <div className="field-group" style={{ flex: 1, minWidth: 240 }}>
            <label htmlFor="rx-pat">Regular Expression Pattern</label>
            <input
              id="rx-pat"
              type="text"
              className="tool-input mono-textarea"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
            />
          </div>
          <div className="field-group">
            <span className="field-label">Flags (/{flagStr})</span>
            <div style={{ display: 'flex', gap: 10, padding: '6px 0' }}>
              {(['g', 'i', 'm', 's', 'u'] as const).map((f) => (
                <label key={f} className="switch-row">
                  <input
                    type="checkbox"
                    checked={flags[f]}
                    onChange={(e) => setFlags((prev) => ({ ...prev, [f]: e.target.checked }))}
                  />
                  <code>{f}</code>
                </label>
              ))}
            </div>
          </div>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Test String</span>
            </div>
            <textarea
              className="tool-textarea mono-textarea"
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
            />
          </div>

          <div className="pane-box">
            <div className="pane-header">
              <span>Match Highlights ({matches.length} matches)</span>
            </div>
            <pre
              style={{
                margin: 0,
                minHeight: 210,
                padding: 12,
                background: 'var(--color-surface-bg)',
                border: '1px solid var(--color-container-border)',
                borderRadius: 'var(--radius)',
                whiteSpace: 'pre-wrap',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
              }}
            >
              {highlighted.map((chunk, i) =>
                chunk.isMatch ? (
                  <mark
                    key={i}
                    style={{
                      background: 'rgba(249, 125, 70, 0.35)',
                      color: 'inherit',
                      borderRadius: 2,
                      padding: '0 2px',
                    }}
                  >
                    {chunk.text}
                  </mark>
                ) : (
                  <span key={i}>{chunk.text}</span>
                )
              )}
            </pre>
          </div>
        </div>

        {matches.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <h3 style={{ fontSize: '0.98rem', marginBottom: 8 }}>Match Details</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {matches.slice(0, 50).map((m, i) => (
                <div
                  key={i}
                  style={{
                    padding: '6px 10px',
                    background: 'var(--color-surface-bg)',
                    borderRadius: 'var(--radius)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                  }}
                >
                  <strong>#{i + 1}</strong> @ index {m.index}: <code>{m.match}</code>
                  {m.groups.length > 0 && ` | Groups: [${m.groups.join(', ')}]`}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== UTM GENERATOR ====================
export const UtmGeneratorTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [baseUrl, setBaseUrl] = useState('https://example.com/product');
  const [source, setSource] = useState('newsletter');
  const [medium, setMedium] = useState('email');
  const [campaign, setCampaign] = useState('spring_launch');
  const [term, setTerm] = useState('');
  const [content, setContent] = useState('');

  const res = useMemo(
    () => buildUtmUrl({ baseUrl, source, medium, campaign, term, content }),
    [baseUrl, source, medium, campaign, term, content]
  );

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div className="field-group" style={{ gridColumn: '1 / -1' }}>
            <label htmlFor="utm-url">Website URL</label>
            <input
              id="utm-url"
              type="url"
              className="tool-input"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="utm-source">Campaign Source (utm_source)</label>
            <input
              id="utm-source"
              className="tool-input"
              value={source}
              onChange={(e) => setSource(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="utm-medium">Campaign Medium (utm_medium)</label>
            <input
              id="utm-medium"
              className="tool-input"
              value={medium}
              onChange={(e) => setMedium(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="utm-campaign">Campaign Name (utm_campaign)</label>
            <input
              id="utm-campaign"
              className="tool-input"
              value={campaign}
              onChange={(e) => setCampaign(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="utm-term">Campaign Term (utm_term)</label>
            <input
              id="utm-term"
              className="tool-input"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="utm-content">Campaign Content (utm_content)</label>
            <input
              id="utm-content"
              className="tool-input"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>

        <div className="pane-header" style={{ marginBottom: 6 }}>
          <span>Generated Campaign URL</span>
        </div>
        <textarea
          className="tool-textarea mono-textarea"
          style={{ minHeight: 90 }}
          value={res.url}
          readOnly
        />
        {res.error && <div className="error-banner">{res.error}</div>}

        <ActionToolbar
          text={res.url}
          showCounts={false}
          downloadFilename="utm-url.txt"
          onClear={() => {
            setBaseUrl('');
            setSource('');
            setMedium('');
            setCampaign('');
            setTerm('');
            setContent('');
          }}
        />
      </div>
    </div>
  );
};

// ==================== MORSE CODE WITH AUDIO PLAYBACK ====================
export const MorseCodeTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [playing, setPlaying] = useState(false);
  const [wpm, setWpm] = useState(18);
  const [freq, setFreq] = useState(650);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stopRef = useRef(false);

  const stopAudio = () => {
    stopRef.current = true;
    if (audioCtxRef.current) {
      void audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    setPlaying(false);
  };

  useEffect(() => () => stopAudio(), []);

  const playMorse = async (morseString: string) => {
    if (!morseString.trim()) return;
    stopAudio();
    stopRef.current = false;
    setPlaying(true);

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    const unitMs = 1200 / wpm;
    const beep = (ms: number) =>
      new Promise<void>((resolve) => {
        if (stopRef.current) return resolve();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        osc.type = 'sine';
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        setTimeout(() => {
          osc.stop();
          resolve();
        }, ms);
      });
    const pause = (ms: number) =>
      new Promise<void>((resolve) => setTimeout(resolve, stopRef.current ? 0 : ms));

    for (const ch of morseString) {
      if (stopRef.current) break;
      if (ch === '.') {
        await beep(unitMs);
        await pause(unitMs);
      } else if (ch === '-') {
        await beep(unitMs * 3);
        await pause(unitMs);
      } else if (ch === ' ') {
        await pause(unitMs * 2);
      } else if (ch === '/' || ch === '\n') {
        await pause(unitMs * 4);
      }
    }
    stopAudio();
  };

  return (
    <DualPaneTool
      tool={tool}
      monoOutput
      initialInput="SOS Help"
      directions={[
        {
          value: 'encode',
          label: 'Text to Morse',
          inputPlaceholder: 'Type text to convert into Morse code...',
          outputPlaceholder: 'Morse code (. and -) appears here',
        },
        {
          value: 'decode',
          label: 'Morse to Text',
          inputPlaceholder: 'Enter Morse code (use / between words)...',
          outputPlaceholder: 'Decoded text appears here',
        },
      ]}
      convert={(input, dir) => (dir === 'encode' ? textToMorse(input) : morseToText(input))}
      settingsSlot={
        <>
          <div className="field-group">
            <label htmlFor="morse-wpm">Speed ({wpm} WPM)</label>
            <input
              id="morse-wpm"
              type="range"
              min={8}
              max={35}
              value={wpm}
              onChange={(e) => setWpm(Number(e.target.value))}
            />
          </div>
          <div className="field-group">
            <label htmlFor="morse-freq">Tone ({freq} Hz)</label>
            <input
              id="morse-freq"
              type="range"
              min={300}
              max={1000}
              step={25}
              value={freq}
              onChange={(e) => setFreq(Number(e.target.value))}
            />
          </div>
        </>
      }
      extraOutputActions={(output, dir) => {
        const morseToPlay = dir === 'encode' ? output : textToMorse(output);
        return playing ? (
          <button type="button" className="action-btn primary" onClick={stopAudio}>
            <Square size={15} />
            <span>Stop</span>
          </button>
        ) : (
          <button
            type="button"
            className="action-btn primary"
            onClick={() => void playMorse(morseToPlay)}
          >
            <Play size={15} />
            <span>Play</span>
          </button>
        );
      }}
    />
  );
};

// ==================== ROMAN NUMERAL DATE & NUMBER CONVERTER ====================
export const RomanNumeralTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [mode, setMode] = useState<'date' | 'number'>('date');
  const [dateStr, setDateStr] = useState('2026-11-26');
  const [dateFmt, setDateFmt] = useState<'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY/MM/DD'>('MM/DD/YYYY');
  const [sep, setSep] = useState<'.' | '-' | '/' | ' · '>('.');
  const [numOrRoman, setNumOrRoman] = useState('2026');
  const [numDir, setNumDir] = useState<'to-roman' | 'from-roman'>('to-roman');

  const dateResult = useMemo(
    () => formatDateAsRoman(dateStr, dateFmt, sep),
    [dateStr, dateFmt, sep]
  );

  const numResult = useMemo(() => {
    if (!numOrRoman.trim()) return { output: '', error: undefined };
    if (numDir === 'to-roman') {
      const n = Number(numOrRoman.trim());
      const r = numberToRoman(n);
      return r
        ? { output: r, error: undefined }
        : { output: '', error: 'Enter a whole number between 1 and 3999.' };
    }
    const val = romanToNumber(numOrRoman);
    return val !== null
      ? { output: String(val), error: undefined }
      : { output: '', error: 'Invalid standard Roman numeral.' };
  }, [numOrRoman, numDir]);

  const activeOut = mode === 'date' ? dateResult.output : numResult.output;
  const activeErr = mode === 'date' ? dateResult.error : numResult.error;

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="segmented" style={{ marginBottom: 14 }}>
          <button type="button" aria-pressed={mode === 'date'} onClick={() => setMode('date')}>
            Date to Roman Numerals
          </button>
          <button type="button" aria-pressed={mode === 'number'} onClick={() => setMode('number')}>
            Number &lt;-&gt; Roman Numeral
          </button>
        </div>

        {mode === 'date' ? (
          <div className="settings-panel" style={{ marginTop: 0, marginBottom: 14 }}>
            <div className="field-group">
              <label htmlFor="rom-date">Date</label>
              <input
                id="rom-date"
                type="date"
                className="tool-input"
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
              />
            </div>
            <div className="field-group">
              <label htmlFor="rom-fmt">Date Order</label>
              <select
                id="rom-fmt"
                className="tool-select"
                value={dateFmt}
                onChange={(e) =>
                  setDateFmt(e.target.value as 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY/MM/DD')
                }
              >
                <option value="MM/DD/YYYY">MM / DD / YYYY</option>
                <option value="DD/MM/YYYY">DD / MM / YYYY</option>
                <option value="YYYY/MM/DD">YYYY / MM / DD</option>
              </select>
            </div>
            <div className="field-group">
              <label htmlFor="rom-sep">Separator</label>
              <select
                id="rom-sep"
                className="tool-select"
                value={sep}
                onChange={(e) => setSep(e.target.value as '.' | '-' | '/' | ' · ')}
              >
                <option value=".">Dot (.)</option>
                <option value="-">Hyphen (-)</option>
                <option value="/">Slash (/)</option>
                <option value=" · ">Middle Dot ( · )</option>
              </select>
            </div>
          </div>
        ) : (
          <div className="settings-panel" style={{ marginTop: 0, marginBottom: 14 }}>
            <div className="segmented">
              <button
                type="button"
                aria-pressed={numDir === 'to-roman'}
                onClick={() => setNumDir('to-roman')}
              >
                Number to Roman
              </button>
              <button
                type="button"
                aria-pressed={numDir === 'from-roman'}
                onClick={() => setNumDir('from-roman')}
              >
                Roman to Number
              </button>
            </div>
            <div className="field-group" style={{ flex: 1 }}>
              <label htmlFor="rom-val">
                {numDir === 'to-roman' ? 'Integer (1–3999)' : 'Roman Numeral (e.g. MMXXVI)'}
              </label>
              <input
                id="rom-val"
                className="tool-input"
                value={numOrRoman}
                onChange={(e) => setNumOrRoman(e.target.value)}
              />
            </div>
          </div>
        )}

        <textarea
          className="tool-textarea"
          style={{ minHeight: 110, fontSize: '1.5rem', fontWeight: 700, textAlign: 'center' }}
          value={activeOut}
          readOnly
        />
        {activeErr && <div className="error-banner">{activeErr}</div>}

        <ActionToolbar
          text={activeOut}
          showCounts={false}
          downloadFilename="roman-numeral.txt"
        />
      </div>
    </div>
  );
};
