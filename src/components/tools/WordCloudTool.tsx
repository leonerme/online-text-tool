import React, { useMemo, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { ToolMeta } from '../../data/toolsRegistry';
import { useApp } from '../../context/AppContext';
import { analyzeWordFrequency } from '../../utils/textUtilities';
import { ToolHeader } from '../ToolHeader';

type CloudShape = 'rectangle' | 'circle' | 'diamond';
type PaletteName = 'sunset' | 'ocean' | 'forest' | 'vibrant' | 'monochrome';

const PALETTES: Record<PaletteName, string[]> = {
  sunset: ['#bc3e06', '#f97d46', '#ff996b', '#d9534f', '#ab830a'],
  ocean: ['#06294e', '#0d8cb2', '#07c5ff', '#04a977', '#3f5b7a'],
  forest: ['#153900', '#569712', '#04a977', '#2e7d32', '#ab830a'],
  vibrant: ['#cd5019', '#0d8cb2', '#942fc0', '#04a977', '#b4047c', '#ab830a'],
  monochrome: ['#06294e', '#3f5b7a', '#647d96', '#98adbb'],
};

interface PlacedWord {
  word: string;
  count: number;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  rotate: number;
}

export const WordCloudTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { downloadFile, showToast } = useApp();
  const [text, setText] = useState(
    'Online Text Tool uppercase lowercase title case sentence case Unicode fonts markdown JSON YAML CSV QR code password generator text compare word cloud'
  );
  const [ignoreStopWords, setIgnoreStopWords] = useState(true);
  const [maxWords, setMaxWords] = useState(50);
  const [shape, setShape] = useState<CloudShape>('rectangle');
  const [palette, setPalette] = useState<PaletteName>('vibrant');
  const [fontFamily, setFontFamily] = useState('Gabarito, sans-serif');
  const svgRef = useRef<SVGSVGElement>(null);

  const placedWords = useMemo(() => {
    const analysis = analyzeWordFrequency(text, {
      ignoreStopWords,
      minLength: 2,
      sortBy: 'frequency',
    });
    const top = analysis.entries.slice(0, maxWords);
    if (top.length === 0) return [];

    const maxCount = top[0].count;
    const minCount = top[top.length - 1].count;
    const width = 640;
    const height = 400;
    const cx = width / 2;
    const cy = height / 2;
    const colors = PALETTES[palette];
    const boxes: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    const placed: PlacedWord[] = [];

    const inShape = (px: number, py: number) => {
      const nx = (px - cx) / (width * 0.44);
      const ny = (py - cy) / (height * 0.44);
      if (shape === 'circle') return nx * nx + ny * ny <= 1;
      if (shape === 'diamond') return Math.abs(nx) + Math.abs(ny) <= 1.05;
      return Math.abs(nx) <= 1 && Math.abs(ny) <= 1;
    };

    top.forEach((entry, idx) => {
      const ratio = maxCount === minCount ? 1 : (entry.count - minCount) / (maxCount - minCount);
      const fontSize = Math.round(14 + ratio * 38);
      const rotate = idx % 5 === 0 && entry.word.length <= 8 ? -90 : 0;
      const wEst = entry.word.length * fontSize * 0.58 + 10;
      const hEst = fontSize * 1.15;
      const boxW = rotate === 0 ? wEst : hEst;
      const boxH = rotate === 0 ? hEst : wEst;

      for (let step = 0; step < 360; step++) {
        const angle = step * 0.35;
        const radius = step * 0.85;
        const px = cx + Math.cos(angle) * radius * 1.35;
        const py = cy + Math.sin(angle) * radius * 0.9;
        if (!inShape(px, py)) continue;

        const cand = {
          x1: px - boxW / 2,
          y1: py - boxH / 2,
          x2: px + boxW / 2,
          y2: py + boxH / 2,
        };
        if (cand.x1 < 8 || cand.x2 > width - 8 || cand.y1 < 8 || cand.y2 > height - 8) continue;

        const collides = boxes.some(
          (b) => !(cand.x2 < b.x1 || cand.x1 > b.x2 || cand.y2 < b.y1 || cand.y1 > b.y2)
        );
        if (!collides) {
          boxes.push(cand);
          placed.push({
            word: entry.word,
            count: entry.count,
            x: px,
            y: py,
            fontSize,
            color: colors[idx % colors.length],
            rotate,
          });
          break;
        }
      }
    });

    return placed;
  }, [text, ignoreStopWords, maxWords, shape, palette]);

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const serialized = new XMLSerializer().serializeToString(svgRef.current);
    downloadFile('word-cloud.svg', serialized, 'image/svg+xml');
  };

  const handleDownloadPng = () => {
    if (!svgRef.current) return;
    const serialized = new XMLSerializer().serializeToString(svgRef.current);
    const svgBlob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const pngUrl = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = 'word-cloud.png';
        a.click();
        showToast('Downloaded word-cloud.png');
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="editor-shell">
        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Source Text</span>
            </div>
            <textarea
              className="tool-textarea"
              style={{ minHeight: 280 }}
              placeholder="Paste text to generate a word cloud..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          <div
            style={{
              background: '#ffffff',
              border: '1px solid var(--color-container-border)',
              borderRadius: 'var(--radius-md)',
              padding: 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <svg
              ref={svgRef}
              viewBox="0 0 640 400"
              width="100%"
              style={{ maxHeight: 360, display: 'block' }}
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="640" height="400" fill="#ffffff" />
              {placedWords.map((pw, i) => (
                <text
                  key={`${pw.word}-${i}`}
                  x={pw.x}
                  y={pw.y}
                  fontSize={pw.fontSize}
                  fontFamily={fontFamily}
                  fontWeight={700}
                  fill={pw.color}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={pw.rotate ? `rotate(${pw.rotate} ${pw.x} ${pw.y})` : undefined}
                >
                  {pw.word}
                </text>
              ))}
            </svg>
            <div className="actions-row">
              <button type="button" className="action-btn primary" onClick={handleDownloadPng}>
                <Download size={15} />
                <span>Download PNG</span>
              </button>
              <button type="button" className="action-btn" onClick={handleDownloadSvg}>
                <Download size={15} />
                <span>Download SVG</span>
              </button>
            </div>
          </div>
        </div>

        <div className="settings-panel">
          <div className="field-group">
            <label htmlFor="wc-shape">Shape</label>
            <select
              id="wc-shape"
              className="tool-select"
              value={shape}
              onChange={(e) => setShape(e.target.value as CloudShape)}
            >
              <option value="rectangle">Rectangle</option>
              <option value="circle">Circle</option>
              <option value="diamond">Diamond</option>
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="wc-palette">Color Palette</label>
            <select
              id="wc-palette"
              className="tool-select"
              value={palette}
              onChange={(e) => setPalette(e.target.value as PaletteName)}
            >
              <option value="vibrant">Vibrant</option>
              <option value="sunset">Sunset</option>
              <option value="ocean">Ocean</option>
              <option value="forest">Forest</option>
              <option value="monochrome">Monochrome</option>
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="wc-font">Font</label>
            <select
              id="wc-font"
              className="tool-select"
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
            >
              <option value="Gabarito, sans-serif">Gabarito</option>
              <option value="Nunito Sans, sans-serif">Nunito Sans</option>
              <option value="Georgia, serif">Georgia Serif</option>
              <option value="monospace">Monospace</option>
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="wc-max">Max Words ({maxWords})</label>
            <input
              id="wc-max"
              type="range"
              min={10}
              max={150}
              value={maxWords}
              onChange={(e) => setMaxWords(Number(e.target.value))}
            />
          </div>

          <label className="switch-row">
            <input
              type="checkbox"
              checked={ignoreStopWords}
              onChange={(e) => setIgnoreStopWords(e.target.checked)}
            />
            <span>Ignore stop words</span>
          </label>
        </div>
      </div>
    </div>
  );
};
