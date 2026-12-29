import React, { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { ToolMeta } from '../data/toolsRegistry';
import { useApp } from '../context/AppContext';
import { ActionToolbar } from './ActionToolbar';
import { ToolHeader } from './ToolHeader';

export interface DirectionOption<D extends string = string> {
  value: D;
  label: string;
  inputPlaceholder?: string;
  outputPlaceholder?: string;
}

interface DualPaneToolProps<D extends string = string> {
  tool: ToolMeta;
  directions?: [DirectionOption<D>, DirectionOption<D>];
  defaultDirection?: D;
  initialInput?: string;
  /** One activation per non-empty edit session, never on render or every keystroke. */
  onStart?: () => void;
  monoInput?: boolean;
  monoOutput?: boolean;
  downloadFilename?: string;
  convert: (
    input: string,
    direction: D
  ) => { output: string; error?: string } | string;
  settingsSlot?: React.ReactNode;
  extraOutputActions?: (output: string, direction: D) => React.ReactNode;
  inputLabel?: string;
  outputLabel?: string;
  showCounts?: boolean;
}

export function DualPaneTool<D extends string = string>({
  tool,
  directions,
  defaultDirection,
  initialInput = '',
  onStart,
  monoInput = false,
  monoOutput = false,
  downloadFilename,
  convert,
  settingsSlot,
  extraOutputActions,
  inputLabel = 'Input',
  outputLabel = 'Output',
  showCounts = true,
}: DualPaneToolProps<D>): React.ReactElement {
  const { showToast } = useApp();
  const [input, setInput] = useState(initialInput);
  const [direction, setDirection] = useState<D>(
    defaultDirection ?? (directions ? directions[0].value : ('forward' as D))
  );

  const rawResult = convert(input, direction);
  const output = typeof rawResult === 'string' ? rawResult : rawResult.output;
  const error = typeof rawResult === 'string' ? undefined : rawResult.error;

  const activeDir = directions?.find((d) => d.value === direction);

  const handleSwap = () => {
    if (!directions || !output) return;
    const other = directions.find((d) => d.value !== direction);
    if (!other) return;
    setInput(output);
    setDirection(other.value);
  };

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="editor-shell">
        {directions && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 12,
            }}
          >
            <div className="segmented" role="group" aria-label="Conversion direction">
              {directions.map((dir) => (
                <button
                  key={dir.value}
                  type="button"
                  aria-pressed={direction === dir.value}
                  onClick={() => setDirection(dir.value)}
                >
                  {dir.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="action-btn"
              onClick={handleSwap}
              title="Swap input and output"
            >
              <ArrowLeftRight size={15} />
              <span>Swap</span>
            </button>
          </div>
        )}

        <div className="dual-pane">
          <div className="pane-box">
            <div className="pane-header">
              <span>{inputLabel}</span>
            </div>
            <textarea
              className={`tool-textarea ${monoInput ? 'mono-textarea' : ''}`}
              placeholder={activeDir?.inputPlaceholder ?? 'Type or paste your content here'}
              value={input}
              aria-label={inputLabel}
              onChange={(e) => {
                const next = e.target.value;
                setInput(next);
                if (onStart && !input.trim() && next.trim()) onStart();
              }}
            />
          </div>

          <div className="pane-box">
            <div className="pane-header">
              <span>{outputLabel}</span>
            </div>
            <textarea
              className={`tool-textarea ${monoOutput ? 'mono-textarea' : ''}`}
              placeholder={activeDir?.outputPlaceholder ?? 'Converted output appears here'}
              aria-label={outputLabel}
              value={output}
              readOnly
            />
          </div>
        </div>

        {error && <div className="error-banner">{error}</div>}

        {settingsSlot && <div className="settings-panel">{settingsSlot}</div>}

        <ActionToolbar
          text={output}
          countSourceText={input}
          showCounts={showCounts}
          downloadFilename={downloadFilename ?? `${tool.id}.txt`}
          shareTitle={tool.name}
          onClear={() => {
            setInput('');
            showToast('Text cleared');
          }}
          extraActions={extraOutputActions ? extraOutputActions(output, direction) : undefined}
        />
      </div>
    </div>
  );
}
