import React, { useMemo, useState } from 'react';
import { Minimize2, Sparkles } from 'lucide-react';
import { ToolMeta } from '../data/toolsRegistry';
import { useApp } from '../context/AppContext';
import {
  FormatterLang,
  convertMarkdownToHtml,
  formatCode,
  minifyCode,
} from '../utils/codeDataTools';
import { ActionToolbar } from './ActionToolbar';
import { ToolHeader } from './ToolHeader';

interface CodeFormatterToolProps {
  tool: ToolMeta;
  lang: FormatterLang;
  extension: string;
  sampleCode: string;
  supportsMinify?: boolean;
  showMarkdownPreview?: boolean;
}

export const CodeFormatterTool: React.FC<CodeFormatterToolProps> = ({
  tool,
  lang,
  extension,
  sampleCode,
  supportsMinify = true,
  showMarkdownPreview = false,
}) => {
  const { showToast } = useApp();
  const [input, setInput] = useState(sampleCode);
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [useTabs, setUseTabs] = useState(false);
  const [tabWidth, setTabWidth] = useState(2);
  const [isBusy, setIsBusy] = useState(false);

  const handleFormat = async () => {
    setIsBusy(true);
    const res = await formatCode(input, lang, { useTabs, tabWidth });
    setIsBusy(false);
    if (res.error) {
      setError(res.error);
    } else {
      setError(undefined);
      setOutput(res.output);
      showToast(`Formatted ${lang.toUpperCase()}`);
    }
  };

  const handleMinify = () => {
    const res = minifyCode(input, lang);
    if (res.error) {
      setError(res.error);
    } else {
      setError(undefined);
      setOutput(res.output);
      showToast(`Minified ${lang.toUpperCase()}`);
    }
  };

  const renderedMarkdownHtml = useMemo(() => {
    if (!showMarkdownPreview) return '';
    return convertMarkdownToHtml(output || input);
  }, [showMarkdownPreview, output, input]);

  const activeText = output || input;

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="editor-shell" data-nosnippet="">
        <div className="actions-row" style={{ marginBottom: 12 }}>
          <button
            type="button"
            className="action-btn primary"
            onClick={() => void handleFormat()}
            disabled={isBusy}
          >
            <Sparkles size={16} />
            <span>{isBusy ? 'Formatting...' : 'Format'}</span>
          </button>
          {supportsMinify && (
            <button type="button" className="action-btn" onClick={handleMinify}>
              <Minimize2 size={16} />
              <span>Minify</span>
            </button>
          )}
        </div>

        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>Input ({lang.toUpperCase()})</span>
            </div>
            <textarea
              className="tool-textarea mono-textarea"
              style={{ minHeight: 300 }}
              placeholder={`Paste your ${lang.toUpperCase()} here...`}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setError(undefined);
              }}
            />
          </div>

          <div className="pane-box">
            <div className="pane-header">
              <span>{showMarkdownPreview ? 'Formatted / Live Preview' : 'Formatted Output'}</span>
            </div>
            {showMarkdownPreview ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <textarea
                  className="tool-textarea mono-textarea"
                  style={{ minHeight: 140 }}
                  placeholder="Click Format to tidy your Markdown..."
                  value={output}
                  readOnly
                />
                <div
                  style={{
                    minHeight: 150,
                    maxHeight: 260,
                    overflowY: 'auto',
                    padding: 12,
                    background: 'var(--color-surface-bg)',
                    border: '1px solid var(--color-container-border)',
                    borderRadius: 'var(--radius)',
                  }}
                  dangerouslySetInnerHTML={{ __html: renderedMarkdownHtml }}
                />
              </div>
            ) : (
              <textarea
                className="tool-textarea mono-textarea"
                style={{ minHeight: 300 }}
                placeholder="Formatted result appears here"
                value={output}
                readOnly
              />
            )}
          </div>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="settings-panel">
          <div className="field-group">
            <label htmlFor="indent-type">Indentation</label>
            <select
              id="indent-type"
              className="tool-select"
              value={useTabs ? 'tabs' : 'spaces'}
              onChange={(e) => setUseTabs(e.target.value === 'tabs')}
            >
              <option value="spaces">Spaces</option>
              <option value="tabs">Tabs</option>
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="indent-size">Indentation Size</label>
            <div className="spinbutton">
              <button
                type="button"
                aria-label="Decrease indentation size"
                onClick={() => setTabWidth((w) => Math.max(1, w - 1))}
              >
                −
              </button>
              <input
                id="indent-size"
                type="number"
                min={1}
                max={8}
                value={tabWidth}
                onChange={(e) => setTabWidth(Math.max(1, Math.min(8, Number(e.target.value) || 2)))}
              />
              <button
                type="button"
                aria-label="Increase indentation size"
                onClick={() => setTabWidth((w) => Math.min(8, w + 1))}
              >
                +
              </button>
            </div>
          </div>
        </div>

        <ActionToolbar
          text={activeText}
          countSourceText={input}
          downloadFilename={`formatted.${extension}`}
          shareTitle={tool.name}
          onClear={() => {
            setInput('');
            setOutput('');
            setError(undefined);
            showToast('Text cleared');
          }}
        />
      </div>
    </div>
  );
};
