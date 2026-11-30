import React, { useMemo, useState } from 'react';
import { Copy, Heart, RefreshCw, Search } from 'lucide-react';
import { ToolMeta } from '../data/toolsRegistry';
import { useApp } from '../context/AppContext';
import {
  ALL_UNICODE_STYLES,
  FontStyleDef,
  generateZalgoText,
  getFontStylesForTool,
  toMirrorText,
  toUpsideDown,
} from '../utils/unicodeFonts';
import { ActionToolbar } from './ActionToolbar';
import { ToolHeader } from './ToolHeader';

const NAME_FRAMES = [
  { id: 'none', label: 'No Frame', left: '', right: '' },
  { id: 'wings', label: 'Wings', left: '꧁༺ ', right: ' ༻꧂' },
  { id: 'stars', label: 'Stars', left: '★彡 ', right: ' 彡★' },
  { id: 'crown', label: 'Crown', left: '👑 ', right: ' 👑' },
  { id: 'hearts', label: 'Hearts', left: '♡ ', right: ' ♡' },
  { id: 'jp', label: 'Japanese Brackets', left: '『 ', right: ' 』' },
  { id: 'heavy', label: 'Heavy Brackets', left: '【 ', right: ' 】' },
  { id: 'sparkles', label: 'Sparkles', left: '✨ ', right: ' ✨' },
  { id: 'swords', label: 'Blades', left: '⚔️ ', right: ' ⚔️' },
  { id: 'arrows', label: 'Arrows', left: '»»—— ', right: ' ——««' },
];

export const FontStyleTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { favorites, toggleFavorite, copyText, showToast } = useApp();
  const [input, setInput] = useState('Hello World');
  const [styleSearch, setStyleSearch] = useState('');

  // Tool-specific controls
  const [zalgoCraze, setZalgoCraze] = useState(4);
  const [zalgoUp, setZalgoUp] = useState(true);
  const [zalgoMid, setZalgoMid] = useState(true);
  const [zalgoDown, setZalgoDown] = useState(true);
  const [zalgoNonce, setZalgoNonce] = useState(0);

  const [reverseChars, setReverseChars] = useState(true);
  const [selectedFrameId, setSelectedFrameId] = useState('wings');

  const isZalgo = tool.id === 'glitch-text-converter';
  const isUpsideDown = tool.id === 'upside-down-text-generator';
  const isMirror = tool.id === 'mirror-text-generator';
  const isStylishName = tool.id === 'stylish-name-generator';
  const showSearchFilter =
    tool.id === 'unicode-text-converter' ||
    tool.id === 'fancy-text-generator' ||
    tool.id === 'instagram-fonts';

  const baseStyles: FontStyleDef[] = useMemo(() => {
    if (isZalgo) {
      return [
        {
          id: 'zalgo-custom',
          name: 'Custom Zalgo Glitch',
          transform: (t) =>
            generateZalgoText(t, {
              intensity: zalgoCraze,
              up: zalgoUp,
              mid: zalgoMid,
              down: zalgoDown,
            }),
        },
        {
          id: 'zalgo-mini',
          name: 'Mini Glitch',
          transform: (t) => generateZalgoText(t, { intensity: 1, up: true, mid: false, down: true }),
        },
        {
          id: 'zalgo-maxi',
          name: 'Maxi Chaos',
          transform: (t) => generateZalgoText(t, { intensity: 9, up: true, mid: true, down: true }),
        },
      ];
    }
    if (isUpsideDown) {
      return [
        {
          id: 'upside-down-main',
          name: 'Upside Down Text',
          transform: (t) => toUpsideDown(t, reverseChars),
        },
      ];
    }
    if (isMirror) {
      return [
        {
          id: 'mirror-main',
          name: 'Mirrored Text',
          transform: (t) => toMirrorText(t, reverseChars),
        },
      ];
    }
    if (isStylishName) {
      const frame = NAME_FRAMES.find((f) => f.id === selectedFrameId) ?? NAME_FRAMES[0];
      return ALL_UNICODE_STYLES.slice(0, 24).map((st) => ({
        ...st,
        id: `name-${st.id}`,
        transform: (t: string) => `${frame.left}${st.transform(t)}${frame.right}`,
      }));
    }
    return getFontStylesForTool(tool.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    tool.id,
    isZalgo,
    isUpsideDown,
    isMirror,
    isStylishName,
    zalgoCraze,
    zalgoUp,
    zalgoMid,
    zalgoDown,
    zalgoNonce,
    reverseChars,
    selectedFrameId,
  ]);

  const orderedStyles = useMemo(() => {
    const q = styleSearch.trim().toLowerCase();
    const filtered = q
      ? baseStyles.filter((s) => s.name.toLowerCase().includes(q))
      : baseStyles;

    const favs = filtered.filter((s) => favorites.includes(s.id));
    const rest = filtered.filter((s) => !favorites.includes(s.id));
    return [...favs, ...rest];
  }, [baseStyles, favorites, styleSearch]);

  const firstPreview = orderedStyles[0] ? orderedStyles[0].transform(input) : '';

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="editor-shell">
        <textarea
          className="main-textarea"
          style={{ minHeight: 130 }}
          placeholder="Type or paste your text here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        {(isZalgo || isUpsideDown || isMirror || isStylishName || showSearchFilter) && (
          <div className="settings-panel">
            {isZalgo && (
              <>
                <div className="field-group" style={{ minWidth: 200 }}>
                  <label htmlFor="zalgo-craze">Craze Level ({zalgoCraze})</label>
                  <input
                    id="zalgo-craze"
                    type="range"
                    min={1}
                    max={10}
                    value={zalgoCraze}
                    onChange={(e) => setZalgoCraze(Number(e.target.value))}
                  />
                </div>
                <label className="switch-row">
                  <input
                    type="checkbox"
                    checked={zalgoUp}
                    onChange={(e) => setZalgoUp(e.target.checked)}
                  />
                  <span>Up</span>
                </label>
                <label className="switch-row">
                  <input
                    type="checkbox"
                    checked={zalgoMid}
                    onChange={(e) => setZalgoMid(e.target.checked)}
                  />
                  <span>Middle</span>
                </label>
                <label className="switch-row">
                  <input
                    type="checkbox"
                    checked={zalgoDown}
                    onChange={(e) => setZalgoDown(e.target.checked)}
                  />
                  <span>Down</span>
                </label>
                <button
                  type="button"
                  className="action-btn"
                  onClick={() => setZalgoNonce((n) => n + 1)}
                >
                  <RefreshCw size={15} />
                  <span>Regenerate</span>
                </button>
              </>
            )}

            {(isUpsideDown || isMirror) && (
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={reverseChars}
                  onChange={(e) => setReverseChars(e.target.checked)}
                />
                <span>Reverse character order</span>
              </label>
            )}

            {isStylishName && (
              <div className="field-group" style={{ minWidth: 240 }}>
                <label htmlFor="name-frame-select">Decorative Frame</label>
                <select
                  id="name-frame-select"
                  className="tool-select"
                  value={selectedFrameId}
                  onChange={(e) => setSelectedFrameId(e.target.value)}
                >
                  {NAME_FRAMES.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label} {f.left ? `(${f.left.trim()} ... ${f.right.trim()})` : ''}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {showSearchFilter && (
              <div className="field-group" style={{ flex: 1, minWidth: 220 }}>
                <label htmlFor="filter-font-styles">Filter Font Styles ({orderedStyles.length})</label>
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
                    id="filter-font-styles"
                    type="text"
                    className="tool-input"
                    style={{ paddingLeft: 32 }}
                    placeholder="Filter styles (e.g. Bold, Gothic, Bubble)..."
                    value={styleSearch}
                    onChange={(e) => setStyleSearch(e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        <ActionToolbar
          text={firstPreview}
          countSourceText={input}
          downloadFilename={`${tool.id}.txt`}
          shareTitle={tool.name}
          onClear={() => {
            setInput('');
            showToast('Text cleared');
          }}
        />
      </div>

      <div className="fonts-grid">
        {orderedStyles.map((style) => {
          const rendered = input ? style.transform(input) : style.transform('Preview Text');
          const isFav = favorites.includes(style.id);

          return (
            <div className="font-card" key={style.id}>
              <div>
                <div className="font-card-head">
                  <span className="font-card-title">{style.name}</span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="action-btn"
                      style={{ height: 30, minWidth: 30, padding: '0 8px' }}
                      aria-label={`Favorite ${style.name}`}
                      aria-pressed={isFav}
                      onClick={() => toggleFavorite(style.id)}
                    >
                      <Heart
                        size={14}
                        fill={isFav ? 'var(--color-accent)' : 'none'}
                        color={isFav ? 'var(--color-accent)' : 'currentColor'}
                      />
                    </button>
                    <button
                      type="button"
                      className="action-btn"
                      style={{ height: 30, padding: '0 10px', fontSize: '0.8rem' }}
                      aria-label={`Copy ${style.name}`}
                      onClick={() => void copyText(rendered, `Copied ${style.name}`)}
                    >
                      <Copy size={13} />
                      <span>Copy</span>
                    </button>
                  </div>
                </div>

                <div
                  className="font-preview"
                  style={{ marginTop: 8 }}
                  title="Click to copy"
                  onClick={() => void copyText(rendered, `Copied ${style.name}`)}
                >
                  {rendered}
                </div>
              </div>

              {style.note && <p className="font-note">{style.note}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
};
