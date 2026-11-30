import React, { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import TurndownService from 'turndown';
import { ToolMeta } from '../../data/toolsRegistry';
import { useApp } from '../../context/AppContext';
import { ActionToolbar } from '../ActionToolbar';
import { ToolHeader } from '../ToolHeader';

const OCR_LANGUAGES = [
  { code: 'eng', label: 'English' },
  { code: 'spa', label: 'Spanish' },
  { code: 'fra', label: 'French' },
  { code: 'deu', label: 'German' },
  { code: 'ita', label: 'Italian' },
  { code: 'por', label: 'Portuguese' },
  { code: 'nld', label: 'Dutch' },
  { code: 'pol', label: 'Polish' },
  { code: 'rus', label: 'Russian' },
  { code: 'ukr', label: 'Ukrainian' },
  { code: 'tur', label: 'Turkish' },
  { code: 'ara', label: 'Arabic' },
  { code: 'hin', label: 'Hindi' },
  { code: 'ben', label: 'Bengali' },
  { code: 'chi_sim', label: 'Chinese (Simplified)' },
  { code: 'chi_tra', label: 'Chinese (Traditional)' },
  { code: 'jpn', label: 'Japanese' },
  { code: 'kor', label: 'Korean' },
  { code: 'vie', label: 'Vietnamese' },
  { code: 'tha', label: 'Thai' },
  { code: 'ind', label: 'Indonesian' },
  { code: 'msa', label: 'Malay' },
  { code: 'fil', label: 'Filipino' },
  { code: 'ell', label: 'Greek' },
  { code: 'heb', label: 'Hebrew' },
  { code: 'swe', label: 'Swedish' },
  { code: 'nor', label: 'Norwegian' },
  { code: 'dan', label: 'Danish' },
  { code: 'fin', label: 'Finnish' },
  { code: 'ces', label: 'Czech' },
  { code: 'hun', label: 'Hungarian' },
  { code: 'ron', label: 'Romanian' },
  { code: 'slv', label: 'Slovenian' },
  { code: 'hrv', label: 'Croatian' },
  { code: 'srp', label: 'Serbian' },
  { code: 'bul', label: 'Bulgarian' },
  { code: 'cat', label: 'Catalan' },
  { code: 'tam', label: 'Tamil' },
  { code: 'tel', label: 'Telugu' },
  { code: 'urd', label: 'Urdu' },
  { code: 'fas', label: 'Persian' },
];

export const ImageToTextOcrTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [lang, setLang] = useState('eng');
  const [previewUrl, setPreviewUrl] = useState('');
  const [output, setOutput] = useState('');
  const [status, setStatus] = useState('');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const runOcr = async (file: File) => {
    setError('');
    setBusy(true);
    setProgress(0);
    setStatus('Initializing OCR engine...');
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    try {
      const Tesseract = await import('tesseract.js');
      const result = await Tesseract.recognize(file, lang, {
        logger: (m) => {
          if (m.status) setStatus(m.status);
          if (typeof m.progress === 'number') setProgress(Math.round(m.progress * 100));
        },
      });
      setOutput(result.data.text);
      setStatus('Completed');
      showToast('Text extracted from image');
    } catch (err) {
      setError(
        err instanceof Error
          ? `OCR failed: ${err.message}`
          : 'Unable to run OCR in this environment.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="settings-panel" style={{ marginTop: 0, marginBottom: 14 }}>
          <div className="field-group">
            <label htmlFor="ocr-lang">Language ({OCR_LANGUAGES.length} supported)</label>
            <select
              id="ocr-lang"
              className="tool-select"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
            >
              {OCR_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void runOcr(file);
              }}
            />
            <button
              type="button"
              className="action-btn primary"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
            >
              <Upload size={16} />
              <span>{busy ? `Processing (${progress}%)` : 'Upload Image'}</span>
            </button>
          </div>
          {status && (
            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              {status} {busy ? `(${progress}%)` : ''}
            </span>
          )}
        </div>

        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Source Image</span>
            </div>
            <div
              style={{
                minHeight: 220,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--color-surface-bg)',
                border: '1px dashed var(--color-input-border)',
                borderRadius: 'var(--radius)',
                padding: 12,
                cursor: 'pointer',
              }}
              onClick={() => inputRef.current?.click()}
            >
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="OCR upload preview"
                  style={{ maxWidth: '100%', maxHeight: 280, borderRadius: 4 }}
                />
              ) : (
                <span style={{ color: 'var(--color-text-secondary)' }}>
                  Click to choose an image (PNG, JPG, WebP, BMP)
                </span>
              )}
            </div>
          </div>

          <div className="pane-box">
            <div className="pane-header">
              <span>Extracted Text</span>
            </div>
            <textarea
              className="tool-textarea"
              placeholder="Extracted OCR text appears here..."
              value={output}
              onChange={(e) => setOutput(e.target.value)}
            />
          </div>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <ActionToolbar
          text={output}
          downloadFilename="ocr-extracted.txt"
          onClear={() => {
            setOutput('');
            setPreviewUrl('');
            setStatus('');
            setError('');
          }}
        />
      </div>
    </div>
  );
};

export const PdfToMarkdownTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [markdown, setMarkdown] = useState('');
  const [meta, setMeta] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handlePdfUpload = async (file: File) => {
    setError('');
    setBusy(true);
    try {
      const pdfjs = await import('pdfjs-dist');
      const workerMod = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
      pdfjs.GlobalWorkerOptions.workerSrc = workerMod.default;

      const buffer = await file.arrayBuffer();
      const doc = await pdfjs.getDocument({ data: buffer }).promise;
      const pagesOut: string[] = [];

      for (let p = 1; p <= doc.numPages; p++) {
        const page = await doc.getPage(p);
        const content = await page.getTextContent();
        const items = content.items as Array<{ str?: string; transform?: number[] }>;
        const heights = items
          .map((it) => Math.abs(it.transform?.[0] ?? 0))
          .filter((h) => h > 0);
        const medianHeight = heights.length
          ? [...heights].sort((a, b) => a - b)[Math.floor(heights.length / 2)]
          : 12;

        const lines: string[] = [];
        let currentLine = '';
        let lastY: number | null = null;
        let lineHeight = medianHeight;

        for (const item of items) {
          const str = item.str ?? '';
          const y = item.transform?.[5] ?? 0;
          const h = Math.abs(item.transform?.[0] ?? medianHeight);
          if (lastY !== null && Math.abs(y - lastY) > 4) {
            const trimmed = currentLine.trim();
            if (trimmed) {
              if (lineHeight > medianHeight * 1.4) lines.push(`# ${trimmed}`);
              else if (lineHeight > medianHeight * 1.18) lines.push(`## ${trimmed}`);
              else lines.push(trimmed);
            }
            currentLine = str;
            lineHeight = h;
          } else {
            currentLine += (currentLine && str && !currentLine.endsWith(' ') ? ' ' : '') + str;
            lineHeight = Math.max(lineHeight, h);
          }
          lastY = y;
        }
        if (currentLine.trim()) lines.push(currentLine.trim());
        pagesOut.push(`<!-- Page ${p} -->\n\n${lines.join('\n\n')}`);
      }

      setMarkdown(pagesOut.join('\n\n---\n\n'));
      setMeta(`${file.name} · ${doc.numPages} page(s)`);
      showToast('Converted PDF to Markdown');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse PDF file.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="actions-row" style={{ marginBottom: 12 }}>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handlePdfUpload(file);
            }}
          />
          <button
            type="button"
            className="action-btn primary"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
          >
            <Upload size={16} />
            <span>{busy ? 'Extracting PDF...' : 'Upload PDF File'}</span>
          </button>
          {meta && <span style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>{meta}</span>}
        </div>

        <textarea
          className="tool-textarea mono-textarea"
          style={{ minHeight: 280 }}
          placeholder="Upload a .pdf document to extract clean Markdown..."
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
        />
        {error && <div className="error-banner">{error}</div>}
        <ActionToolbar
          text={markdown}
          downloadFilename="document.md"
          onClear={() => {
            setMarkdown('');
            setMeta('');
            setError('');
          }}
        />
      </div>
    </div>
  );
};

export const WordToMarkdownTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [markdown, setMarkdown] = useState('');
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDocxUpload = async (file: File) => {
    setError('');
    setBusy(true);
    try {
      const mammoth = await import('mammoth');
      const buffer = await file.arrayBuffer();
      const result = await mammoth.convertToHtml({ arrayBuffer: buffer });
      const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' });
      const md = td.turndown(result.value);
      setMarkdown(md);
      setFileName(file.name);
      showToast('Converted Word document to Markdown');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse .docx file.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div className="actions-row" style={{ marginBottom: 12 }}>
          <input
            ref={inputRef}
            type="file"
            accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleDocxUpload(file);
            }}
          />
          <button
            type="button"
            className="action-btn primary"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
          >
            <Upload size={16} />
            <span>{busy ? 'Converting...' : 'Upload Word (.docx) File'}</span>
          </button>
          {fileName && (
            <span style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>{fileName}</span>
          )}
        </div>

        <textarea
          className="tool-textarea mono-textarea"
          style={{ minHeight: 280 }}
          placeholder="Upload a .docx Word file to convert it into Markdown..."
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
        />
        {error && <div className="error-banner">{error}</div>}
        <ActionToolbar
          text={markdown}
          downloadFilename="converted.md"
          onClear={() => {
            setMarkdown('');
            setFileName('');
            setError('');
          }}
        />
      </div>
    </div>
  );
};
