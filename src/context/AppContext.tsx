import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { trackToolEvent } from '../utils/analytics';
import { LOCALES, LocaleCode, LocaleInfo } from '../data/locales';

interface ToastItem {
  id: number;
  message: string;
}

interface SentenceSettings {
  autoCorrectProperNouns: boolean;
  customTermsText: string;
}

interface AppContextValue {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  locale: LocaleInfo;
  setLanguage: (code: LocaleCode) => void;
  toasts: ToastItem[];
  showToast: (message: string) => void;
  favorites: string[];
  toggleFavorite: (styleId: string) => void;
  sentenceSettings: SentenceSettings;
  setSentenceSettings: (next: SentenceSettings) => void;
  isSettingsModalOpen: boolean;
  setSettingsModalOpen: (open: boolean) => void;
  isSearchModalOpen: boolean;
  setSearchModalOpen: (open: boolean) => void;
  copyText: (text: string, label?: string) => Promise<void>;
  downloadFile: (filename: string, content: string, mime?: string) => void;
  shareContent: (title: string, text: string) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

function readStorage(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage quota or privacy-mode errors
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = readStorage('ott_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [languageCode, setLanguageCode] = useState<LocaleCode>(() => {
    const saved = readStorage('ott_lang') as LocaleCode | null;
    return saved && saved in LOCALES ? saved : 'en';
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = readStorage('ott_favorites');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [sentenceSettings, setSentenceSettingsState] = useState<SentenceSettings>(() => {
    try {
      const raw = readStorage('ott_sentence_settings');
      if (raw) return JSON.parse(raw) as SentenceSettings;
    } catch {
      // ignore
    }
    return { autoCorrectProperNouns: true, customTermsText: '' };
  });

  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [isSettingsModalOpen, setSettingsModalOpen] = useState(false);
  const [isSearchModalOpen, setSearchModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    writeStorage('ott_theme', theme);
  }, [theme]);

  useEffect(() => {
    writeStorage('ott_lang', languageCode);
    document.documentElement.lang = languageCode;
  }, [languageCode]);

  const showToast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleFavorite = useCallback((styleId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(styleId) ? prev.filter((x) => x !== styleId) : [styleId, ...prev];
      writeStorage('ott_favorites', JSON.stringify(next));
      return next;
    });
  }, []);

  const setSentenceSettings = useCallback((next: SentenceSettings) => {
    setSentenceSettingsState(next);
    writeStorage('ott_sentence_settings', JSON.stringify(next));
  }, []);

  const copyText = useCallback(
    async (text: string, label = 'Text copied to clipboard') => {
      if (!text) {
        showToast('Nothing to copy');
        return;
      }
      try {
        await navigator.clipboard.writeText(text);
        trackToolEvent('text_copied');
        showToast(label);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        let copied = false;
        try {
          copied = document.execCommand('copy');
        } finally {
          document.body.removeChild(ta);
        }
        if (copied) {
          trackToolEvent('text_copied');
          showToast(label);
        } else {
          showToast('Could not copy text');
        }
      }
    },
    [showToast]
  );

  const downloadFile = useCallback(
    (filename: string, content: string, mime = 'text/plain;charset=utf-8') => {
      if (!content) {
        showToast('Nothing to download');
        return;
      }
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      trackToolEvent('file_downloaded');
      showToast(`Downloaded ${filename}`);
    },
    [showToast]
  );

  const shareContent = useCallback(
    async (title: string, text: string) => {
      if (typeof navigator !== 'undefined' && 'share' in navigator) {
        try {
          await navigator.share({ title, text, url: window.location.href });
          return;
        } catch {
          // user cancelled or unsupported
        }
      }
      await copyText(text || window.location.href, 'Copied share content to clipboard');
    },
    [copyText]
  );

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        locale: LOCALES[languageCode],
        setLanguage: setLanguageCode,
        toasts,
        showToast,
        favorites,
        toggleFavorite,
        sentenceSettings,
        setSentenceSettings,
        isSettingsModalOpen,
        setSettingsModalOpen,
        isSearchModalOpen,
        setSearchModalOpen,
        copyText,
        downloadFile,
        shareContent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
