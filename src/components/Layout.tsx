import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  Globe,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EXTENSION_PRIVACY_PATH } from '../config/site';
import { LOCALE_LIST, LocaleCode } from '../data/locales';
import { TOOLS_BY_CATEGORY, TOOLS_REGISTRY, TOOL_CATEGORIES, ToolCategory } from '../data/toolsRegistry';

const BrandLogo: React.FC = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
    <defs>
      <linearGradient id="ottBrandGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0f172a" />
        <stop offset="100%" stopColor="#134e4a" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="8" fill="url(#ottBrandGrad)" />
    <text x="5" y="21" fill="#2dd4bf" fontSize="14" fontWeight="800" fontFamily="sans-serif">
      T
    </text>
    <text x="16" y="22" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily="sans-serif">
      t
    </text>
    <circle cx="24" cy="9" r="2.2" fill="#818cf8" />
  </svg>
);

const RESOURCE_LINKS = [
  { label: 'All Online Tools', to: '/online-text-tools/' },
  { label: 'Online Notepad', to: '/online-notepad/' },
  { label: 'Site Map', to: '/sitemap/' },
  { label: 'Workspace & Shortcuts Guide', to: '/apps/' },
  { label: 'About Online Text Tool', to: '/about/' },
  { label: 'Privacy Policy', to: '/privacy/' },
  { label: 'Extension Privacy Policy', to: EXTENSION_PRIVACY_PATH },
  { label: 'Terms of Service', to: '/terms/' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    theme,
    toggleTheme,
    locale,
    setLanguage,
    toasts,
    isSettingsModalOpen,
    setSettingsModalOpen,
    sentenceSettings,
    setSentenceSettings,
    isSearchModalOpen,
    setSearchModalOpen,
  } = useApp();

  const location = useLocation();
  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileDrawerOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen(true);
      } else if (e.key === 'Escape') {
        setOpenMenu(null);
        setSearchModalOpen(false);
        setSettingsModalOpen(false);
        setMobileDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [setSearchModalOpen, setSettingsModalOpen]);

  useEffect(() => {
    if (isSearchModalOpen) {
      setSearchQuery('');
      setTimeout(() => searchInputRef.current?.focus(), 30);
    }
  }, [isSearchModalOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const extraPages = [
      {
        id: 'home',
        slug: '/',
        name: 'Online Text Tool (Case Converter)',
        category: 'Text Tools' as ToolCategory,
        description:
          'Convert text between Sentence case, lower case, UPPER CASE, Capitalized Case, Title Case, Alternating, and Inverse case.',
        keywords: ['case', 'sentence', 'upper', 'lower', 'title'],
      },
      {
        id: 'online-notepad',
        slug: '/online-notepad/',
        name: 'Online Notepad',
        category: 'Text Tools' as ToolCategory,
        description: 'Auto-saving browser scratchpad for drafting and plain-text notes.',
        keywords: ['notepad', 'notes', 'scratchpad'],
      },
    ];
    const all = [...extraPages, ...TOOLS_REGISTRY];
    if (!q) return all.slice(0, 18);
    return all
      .filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.keywords.some((k) => k.includes(q))
      )
      .slice(0, 30);
  }, [searchQuery]);

  const categoryMenuItems: Array<{ key: ToolCategory; label: string }> = [
    { key: 'Text Tools', label: locale.navTextTools },
    { key: 'Code & Data', label: locale.navCodeData },
    { key: 'Font Styles', label: locale.navFontStyles },
    { key: 'Random Generators', label: locale.navRandom },
  ];

  return (
    <div className="app-root">
      <header className="site-header" ref={navRef}>
        <div className="container nav-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Open menu"
              onClick={() => setMobileDrawerOpen((v) => !v)}
            >
              {mobileDrawerOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <Link to="/" className="brand-link">
              <BrandLogo />
              <span className="brand-wordmark">
                Online <span>Text Tool</span>
              </span>
            </Link>
          </div>

          <nav className="nav-links" aria-label="Menu">
            {categoryMenuItems.map((cat) => (
              <div className="nav-dropdown" key={cat.key}>
                <button
                  type="button"
                  className="nav-trigger"
                  aria-expanded={openMenu === cat.key}
                  onClick={() => setOpenMenu((m) => (m === cat.key ? null : cat.key))}
                >
                  <span>{cat.label}</span>
                  <ChevronDown size={14} />
                </button>
                {openMenu === cat.key && (
                  <div className={`mega-menu ${cat.key === 'Random Generators' ? 'compact' : ''}`}>
                    <div
                      className={`mega-grid ${cat.key === 'Random Generators' ? 'cols-1' : ''}`}
                    >
                      {TOOLS_BY_CATEGORY[cat.key].map((tool) => (
                        <Link
                          key={tool.id}
                          to={tool.slug}
                          className={`mega-item ${location.pathname === tool.slug ? 'active' : ''}`}
                        >
                          <span>{tool.name}</span>
                          {tool.isNew && <span className="badge-new">New</span>}
                        </Link>
                      ))}
                      {cat.key === 'Text Tools' && (
                        <Link to="/online-notepad/" className="mega-item">
                          <span>Online Notepad</span>
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div className="nav-dropdown">
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={openMenu === 'Resources'}
                onClick={() => setOpenMenu((m) => (m === 'Resources' ? null : 'Resources'))}
              >
                <span>{locale.navResources}</span>
                <ChevronDown size={14} />
              </button>
              {openMenu === 'Resources' && (
                <div className="mega-menu compact">
                  <div className="mega-grid cols-1">
                    {RESOURCE_LINKS.map((item) => (
                      <Link key={item.to} to={item.to} className="mega-item">
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="nav-controls">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Search tools"
            >
              <Search size={16} />
              <span className="search-label">{locale.searchPlaceholder}</span>
              <span className="kbd-hint">Ctrl+K</span>
            </button>

            <div className="nav-dropdown">
              <button
                type="button"
                className="icon-btn"
                title="Languages"
                aria-label="Languages"
                aria-expanded={openMenu === 'Lang'}
                onClick={() => setOpenMenu((m) => (m === 'Lang' ? null : 'Lang'))}
              >
                <Globe size={16} />
                <span style={{ textTransform: 'uppercase', fontSize: '0.78rem' }}>{locale.code}</span>
              </button>
              {openMenu === 'Lang' && (
                <div className="mega-menu compact" style={{ right: 0, left: 'auto' }}>
                  <div className="mega-grid cols-2">
                    {LOCALE_LIST.map((loc) => (
                      <button
                        key={loc.code}
                        type="button"
                        className={`mega-item ${locale.code === loc.code ? 'active' : ''}`}
                        style={{ border: 'none', background: 'transparent', textAlign: 'left' }}
                        onClick={() => {
                          setLanguage(loc.code as LocaleCode);
                          setOpenMenu(null);
                        }}
                      >
                        <span>{loc.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              className="icon-btn"
              aria-pressed={theme === 'dark'}
              aria-label={locale.darkMode}
              title={locale.darkMode}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>

        {mobileDrawerOpen && (
          <div
            style={{
              borderTop: '1px solid var(--color-container-border)',
              background: 'var(--color-container-bg)',
              maxHeight: '75vh',
              overflowY: 'auto',
              padding: '16px',
            }}
          >
            <div className="container" style={{ display: 'grid', gap: 16 }}>
              {categoryMenuItems.map((cat) => (
                <details key={cat.key}>
                  <summary style={{ fontWeight: 700, cursor: 'pointer', padding: '6px 0' }}>
                    {cat.label} ({TOOLS_BY_CATEGORY[cat.key].length})
                  </summary>
                  <div className="mega-grid cols-2" style={{ marginTop: 8 }}>
                    {TOOLS_BY_CATEGORY[cat.key].map((tool) => (
                      <Link key={tool.id} to={tool.slug} className="mega-item">
                        <span>{tool.name}</span>
                      </Link>
                    ))}
                  </div>
                </details>
              ))}
              <Link to="/online-text-tools/" className="mega-item" style={{ fontWeight: 700 }}>
                <span>Browse All {TOOLS_REGISTRY.length} Tools</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="page-main">
        <div className="container">{children}</div>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-cols">
            {TOOL_CATEGORIES.map((cat) => (
              <div className="footer-col" key={cat}>
                <h4>{cat}</h4>
                <ul className="footer-links">
                  {TOOLS_BY_CATEGORY[cat].map((tool) => (
                    <li key={tool.id}>
                      <Link to={tool.slug}>{tool.name}</Link>
                    </li>
                  ))}
                  {cat === 'Text Tools' && (
                    <li>
                      <Link to="/online-notepad/">Online Notepad</Link>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} Online Text Tool · {TOOLS_REGISTRY.length} Client-Side
              Text, Code &amp; Font Utilities
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <Link to="/online-text-tools/">All Tools</Link>
              <Link to="/sitemap/">Site Map</Link>
              <Link to="/apps/">Guide &amp; Shortcuts</Link>
              <Link to="/about/">About</Link>
              <Link to="/privacy/">Privacy Policy</Link>
              <Link to={EXTENSION_PRIVACY_PATH}>Extension Privacy Policy</Link>
              <Link to="/terms/">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Search Modal */}
      {isSearchModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search tools"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchModalOpen(false);
          }}
        >
          <div className="modal-card">
            <div className="modal-header">
              <h3 style={{ margin: 0 }}>Search Online Text Tool</h3>
              <button
                type="button"
                className="action-btn"
                aria-label="Close search"
                onClick={() => setSearchModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>
            <input
              ref={searchInputRef}
              type="text"
              className="tool-input"
              placeholder={locale.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchResults[0]) {
                  navigate(searchResults[0].slug);
                  setSearchModalOpen(false);
                }
              }}
            />
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {searchResults.length === 0 ? (
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                  No tools matched &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                searchResults.map((tool) => (
                  <button
                    key={tool.id}
                    type="button"
                    className="mega-item"
                    style={{
                      border: '1px solid var(--color-container-border)',
                      background: 'var(--color-surface-bg)',
                      textAlign: 'left',
                      width: '100%',
                    }}
                    onClick={() => {
                      navigate(tool.slug);
                      setSearchModalOpen(false);
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700 }}>{tool.name}</div>
                      <div style={{ fontSize: '0.79rem', color: 'var(--color-text-secondary)' }}>
                        {tool.description}
                      </div>
                    </div>
                    <span className="category-pill">{tool.category}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sentence Case Settings Modal */}
      {isSettingsModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Sentence case settings"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSettingsModalOpen(false);
          }}
        >
          <div className="modal-card">
            <div className="modal-header">
              <h3 style={{ margin: 0 }}>Sentence Case Rules</h3>
              <button
                type="button"
                className="action-btn"
                aria-label="Close settings"
                onClick={() => setSettingsModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={sentenceSettings.autoCorrectProperNouns}
                  onChange={(e) =>
                    setSentenceSettings({
                      ...sentenceSettings,
                      autoCorrectProperNouns: e.target.checked,
                    })
                  }
                />
                <span>Auto-correct proper nouns and abbreviations</span>
              </label>

              <div className="field-group">
                <label htmlFor="custom_terms_input">Your custom terms</label>
                <textarea
                  id="custom_terms_input"
                  className="tool-textarea"
                  style={{ minHeight: 130 }}
                  placeholder={'iPhone\nMyCorp\nACME'}
                  value={sentenceSettings.customTermsText}
                  onChange={(e) =>
                    setSentenceSettings({
                      ...sentenceSettings,
                      customTermsText: e.target.value,
                    })
                  }
                />
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                  Enter one term per line. Custom terms take priority over built-in proper nouns.
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="action-btn primary"
                  onClick={() => setSettingsModalOpen(false)}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <div className="toast-container" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div className="toast" key={t.id}>
            <CheckCircle2 size={17} />
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
