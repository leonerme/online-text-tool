import React from 'react';
import { Copy, Download, Settings, Share2, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { countTextStats } from '../utils/caseConverters';

interface ActionToolbarProps {
  text: string;
  onClear?: () => void;
  downloadFilename?: string;
  downloadMime?: string;
  showCounts?: boolean;
  countSourceText?: string;
  showSettingsButton?: boolean;
  shareTitle?: string;
  extraActions?: React.ReactNode;
  showTextLabels?: boolean;
}

export const ActionToolbar: React.FC<ActionToolbarProps> = ({
  text,
  onClear,
  downloadFilename = 'online-text-tool.txt',
  downloadMime = 'text/plain;charset=utf-8',
  showCounts = true,
  countSourceText,
  showSettingsButton = false,
  shareTitle = 'Online Text Tool',
  extraActions,
  showTextLabels = false,
}) => {
  const { locale, copyText, downloadFile, shareContent, setSettingsModalOpen } = useApp();
  const stats = countTextStats(countSourceText ?? text);

  return (
    <div className="toolbar">
      <div className="actions-row">
        {extraActions}
        <button
          type="button"
          className="action-btn"
          title={locale.copy}
          aria-label={locale.copy}
          onClick={() => void copyText(text)}
        >
          <Copy size={17} />
          {showTextLabels && <span>Copy</span>}
        </button>
        <button
          type="button"
          className="action-btn"
          title={locale.share}
          aria-label={locale.share}
          onClick={() => void shareContent(shareTitle, text)}
        >
          <Share2 size={17} />
          {showTextLabels && <span>Share</span>}
        </button>
        <button
          type="button"
          className="action-btn"
          title={locale.download}
          aria-label={locale.download}
          onClick={() => downloadFile(downloadFilename, text, downloadMime)}
        >
          <Download size={17} />
          {showTextLabels && <span>Download</span>}
        </button>
        {onClear && (
          <button
            type="button"
            className="action-btn"
            title={locale.clear}
            aria-label={locale.clear}
            onClick={onClear}
          >
            <Trash2 size={17} />
            {showTextLabels && <span>Clear</span>}
          </button>
        )}
        {showSettingsButton && (
          <button
            type="button"
            className="action-btn"
            title={locale.settings}
            aria-label={locale.settings}
            onClick={() => setSettingsModalOpen(true)}
          >
            <Settings size={17} />
            {showTextLabels && <span>Settings</span>}
          </button>
        )}
      </div>

      {showCounts && (
        <div className="counts" aria-live="polite">
          <span>
            {locale.charCount}: <strong id="char_count">{stats.characters}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {locale.wordCount}: <strong id="word_count">{stats.words}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {locale.lineCount}: <strong id="line_count">{stats.lines}</strong>
          </span>
        </div>
      )}
    </div>
  );
};
