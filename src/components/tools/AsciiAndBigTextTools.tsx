import React, { useEffect, useRef, useState } from 'react';
import figlet from 'figlet';
import { Copy, Heart, Upload } from 'lucide-react';
import { ToolMeta } from '../../data/toolsRegistry';
import { useApp } from '../../context/AppContext';
import { ActionToolbar } from '../ActionToolbar';
import { ToolHeader } from '../ToolHeader';

const FIGLET_FONT_LOADERS: Array<{
  name: string;
  load: () => Promise<{ default: string }>;
}> = [
  { name: 'Standard', load: () => import('figlet/importable-fonts/Standard.js') as Promise<{ default: string }> },
  { name: 'Big', load: () => import('figlet/importable-fonts/Big.js') as Promise<{ default: string }> },
  { name: 'Slant', load: () => import('figlet/importable-fonts/Slant.js') as Promise<{ default: string }> },
  { name: 'Small', load: () => import('figlet/importable-fonts/Small.js') as Promise<{ default: string }> },
  { name: 'Banner', load: () => import('figlet/importable-fonts/Banner.js') as Promise<{ default: string }> },
  { name: 'Block', load: () => import('figlet/importable-fonts/Block.js') as Promise<{ default: string }> },
  { name: 'Shadow', load: () => import('figlet/importable-fonts/Shadow.js') as Promise<{ default: string }> },
  { name: 'Script', load: () => import('figlet/importable-fonts/Script.js') as Promise<{ default: string }> },
  { name: 'Mini', load: () => import('figlet/importable-fonts/Mini.js') as Promise<{ default: string }> },
  { name: 'Digital', load: () => import('figlet/importable-fonts/Digital.js') as Promise<{ default: string }> },
];

const loadedFonts = new Set<string>();

async function ensureFontsLoaded(): Promise<void> {
  await Promise.all(
    FIGLET_FONT_LOADERS.map(async (f) => {
      if (loadedFonts.has(f.name)) return;
      const mod = await f.load();
      const data = typeof mod === 'string' ? mod : mod.default;
      figlet.parseFont(f.name, data);
      loadedFonts.add(f.name);
    })
  );
}

export const BigTextGeneratorTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { favorites, toggleFavorite, copyText, showToast } = useApp();
  const [input, setInput] = useState('HELLO');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void ensureFontsLoaded().then(() => setReady(true));
  }, []);

  const banners = ready
    ? FIGLET_FONT_LOADERS.map((f) => {
        let art = '';
        try {
          art = figlet.textSync(input || 'HELLO', { font: f.name as figlet.Fonts });
        } catch {
          art = input;
        }
        return { id: `big-${f.name}`, name: f.name, art };
      })
    : [];

  const ordered = [
    ...banners.filter((b) => favorites.includes(b.id)),
    ...banners.filter((b) => !favorites.includes(b.id)),
  ];

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <textarea
          className="main-textarea"
          style={{ minHeight: 110 }}
          placeholder="Type text to render in 10 large figlet fonts..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <ActionToolbar
          text={ordered[0]?.art ?? ''}
          countSourceText={input}
          downloadFilename="big-text.txt"
          onClear={() => {
            setInput('');
            showToast('Text cleared');
          }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 16 }}>
        {!ready && <p>Loading Figlet fonts...</p>}
        {ordered.map((b) => {
          const isFav = favorites.includes(b.id);
          return (
            <div className="font-card" key={b.id}>
              <div className="font-card-head">
                <span className="font-card-title">{b.name}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="action-btn"
                    style={{ height: 30, padding: '0 8px' }}
                    onClick={() => toggleFavorite(b.id)}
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
                    style={{ height: 30, padding: '0 10px' }}
                    onClick={() => void copyText(b.art, `Copied ${b.name} banner`)}
                  >
                    <Copy size={13} />
                    <span>Copy</span>
                  </button>
                </div>
              </div>
              <pre
                style={{
                  margin: '8px 0 0',
                  padding: 12,
                  background: 'var(--color-surface-bg)',
                  borderRadius: 'var(--radius)',
                  overflowX: 'auto',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  lineHeight: 1.15,
                  cursor: 'pointer',
                }}
                onClick={() => void copyText(b.art, `Copied ${b.name} banner`)}
              >
                {b.art}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const RAMPS: Record<string, string> = {
  standard: '@%#*+=-:. ',
  detailed: '$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,"^`\'. ',
  blocks: '█▓▒░ ',
  minimal: '#+-. ',
};

export const AsciiArtTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [mode, setMode] = useState<'text' | 'image'>('text');
  const [textInput, setTextInput] = useState('CONVERT');
  const [selectedFont, setSelectedFont] = useState('Standard');
  const [ready, setReady] = useState(false);

  const [imgCols, setImgCols] = useState(72);
  const [invert, setInvert] = useState(false);
  const [rampKey, setRampKey] = useState('standard');
  const [imageAscii, setImageAscii] = useState('');
  const [lastImage, setLastImage] = useState<HTMLImageElement | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    void ensureFontsLoaded().then(() => setReady(true));
  }, []);

  const renderImageToAscii = (img: HTMLImageElement, cols: number, inv: boolean, rampName: string) => {
    const aspect = img.height / Math.max(1, img.width);
    const rows = Math.max(10, Math.round(cols * aspect * 0.48));
    const canvas = document.createElement('canvas');
    canvas.width = cols;
    canvas.height = rows;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, cols, rows);
    const data = ctx.getImageData(0, 0, cols, rows).data;
    const ramp = RAMPS[rampName] ?? RAMPS.standard;

    const lines: string[] = [];
    for (let y = 0; y < rows; y++) {
      let rowStr = '';
      for (let x = 0; x < cols; x++) {
        const idx = (y * cols + x) * 4;
        const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        const norm = inv ? 1 - lum / 255 : lum / 255;
        const charIdx = Math.min(ramp.length - 1, Math.floor(norm * (ramp.length - 1)));
        rowStr += ramp[charIdx];
      }
      lines.push(rowStr);
    }
    setImageAscii(lines.join('\n'));
  };

  useEffect(() => {
    if (lastImage) {
      renderImageToAscii(lastImage, imgCols, invert, rampKey);
    }
  }, [lastImage, imgCols, invert, rampKey]);

  const handleImageFile = (file: File | undefined) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setLastImage(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  let textArt = '';
  if (mode === 'text' && ready) {
    try {
      textArt = figlet.textSync(textInput || ' ', { font: selectedFont as figlet.Fonts });
    } catch {
      textArt = textInput;
    }
  }

  const activeOutput = mode === 'text' ? textArt : imageAscii;

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="segmented" style={{ marginBottom: 14 }}>
          <button
            type="button"
            aria-pressed={mode === 'text'}
            onClick={() => setMode('text')}
          >
            Text to ASCII Art
          </button>
          <button
            type="button"
            aria-pressed={mode === 'image'}
            onClick={() => setMode('image')}
          >
            Image to ASCII Art
          </button>
        </div>

        {mode === 'text' ? (
          <>
            <div className="settings-panel" style={{ marginTop: 0, marginBottom: 12 }}>
              <div className="field-group">
                <label htmlFor="ascii-font">Font Style</label>
                <select
                  id="ascii-font"
                  className="tool-select"
                  value={selectedFont}
                  onChange={(e) => setSelectedFont(e.target.value)}
                >
                  {FIGLET_FONT_LOADERS.map((f) => (
                    <option key={f.name} value={f.name}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-group" style={{ flex: 1 }}>
                <label htmlFor="ascii-text-in">Text</label>
                <input
                  id="ascii-text-in"
                  type="text"
                  className="tool-input"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                />
              </div>
            </div>
          </>
        ) : (
          <div className="settings-panel" style={{ marginTop: 0, marginBottom: 12 }}>
            <div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => handleImageFile(e.target.files?.[0])}
              />
              <button
                type="button"
                className="action-btn primary"
                onClick={() => fileRef.current?.click()}
              >
                <Upload size={15} />
                <span>Upload Image</span>
              </button>
            </div>
            <div className="field-group">
              <label htmlFor="ascii-width">Width ({imgCols} chars)</label>
              <input
                id="ascii-width"
                type="range"
                min={30}
                max={140}
                value={imgCols}
                onChange={(e) => setImgCols(Number(e.target.value))}
              />
            </div>
            <div className="field-group">
              <label htmlFor="ascii-ramp">Character Ramp</label>
              <select
                id="ascii-ramp"
                className="tool-select"
                value={rampKey}
                onChange={(e) => setRampKey(e.target.value)}
              >
                <option value="standard">Standard</option>
                <option value="detailed">Detailed (70 levels)</option>
                <option value="blocks">Unicode Blocks</option>
                <option value="minimal">Minimal</option>
              </select>
            </div>
            <label className="switch-row">
              <input
                type="checkbox"
                checked={invert}
                onChange={(e) => setInvert(e.target.checked)}
              />
              <span>Invert brightness</span>
            </label>
          </div>
        )}

        <pre
          style={{
            margin: 0,
            minHeight: 220,
            padding: 14,
            background: 'var(--color-surface-bg)',
            border: '1px solid var(--color-container-border)',
            borderRadius: 'var(--radius)',
            overflowX: 'auto',
            fontFamily: 'var(--font-mono)',
            fontSize: mode === 'image' ? '0.62rem' : '0.82rem',
            lineHeight: mode === 'image' ? 1.0 : 1.15,
          }}
        >
          {activeOutput ||
            (mode === 'image' ? 'Upload an image to convert it to ASCII art.' : 'Loading font...')}
        </pre>

        <ActionToolbar
          text={activeOutput}
          showCounts={false}
          downloadFilename="ascii-art.txt"
          onClear={() => {
            if (mode === 'text') setTextInput('');
            else {
              setImageAscii('');
              setLastImage(null);
            }
            showToast('Cleared');
          }}
        />
      </div>
    </div>
  );
};
