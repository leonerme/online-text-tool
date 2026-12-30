import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  convertAlternatingCase,
  convertCapitalizedCase,
  convertInverseCase,
  convertLowerCase,
  convertSentenceCase,
  convertTitleCase,
  convertUpperCase,
} from '../utils/caseConverters';
import { CHROME_STORE_URL, SITE_DEFAULT_TITLE, SITE_DEFAULT_DESCRIPTION } from '../config/site';
import { usePageMeta } from '../utils/documentMeta';
import { trackToolEvent } from '../utils/analytics';
import { TOOLS_REGISTRY, TOOL_CATEGORIES } from '../data/toolsRegistry';
import { ActionToolbar } from '../components/ActionToolbar';

const FEATURED_SLUGS = [
  '/compare-two-lists/',
  '/uppercase-converter/',
  '/strikethrough-text-generator/',
  '/reverse-text-generator/',
  '/upside-down-text-generator/',
  '/morse-code-translator/',
  '/binary-code-translator/',
  '/wingdings-converter/',
  '/bold-text-generator/',
  '/vaporwave-wide-text-generator/',
  '/italic-text-generator/',
  '/cursive-text-generator/',
  '/underline-text/',
  '/mirror-text-generator/',
  '/unicode-text-converter/',
  '/invisible-text-generator/',
  '/small-text-generator/',
  '/glitch-text-converter/',
  '/qr-code-generator/',
  '/text-compare/',
  '/json-formatter/',
  '/strong-password-generator/',
  '/image-to-text-converter/',
  '/word-cloud-generator/',
];

const CASE_GUIDE_ITEMS = [
  {
    name: 'Sentence case',
    example: 'First word capitalized. Proper nouns like NASA and London stay intact.',
    usage: 'Ideal for emails, articles, and fixing blocks accidentally typed with Caps Lock on.',
    to: '/sentence-case/',
    linkLabel: 'Open Sentence Case Converter',
  },
  {
    name: 'Title Case',
    example: 'How to Write Clear Headlines in English',
    usage: 'Capitalizes major words while keeping short articles, conjunctions, and prepositions lowercase.',
    to: '/title-case-converter/',
    linkLabel: 'Open Title Case (8 Style Guides)',
  },
  {
    name: 'Unicode Small & Strikethrough Fonts',
    example: 'ᴛɪɴʏ ᴄᴀᴘꜱ · s̶t̶r̶i̶k̶e̶ · 𝐁𝐨𝐥𝐝 𝐒𝐜𝐫𝐢𝐩𝐭',
    usage: 'Copy-ready Unicode styling for social bios, comments, formulas, and plain-text apps.',
    to: '/small-text-generator/',
    linkLabel: 'Explore Small & Styled Fonts',
  },
  {
    name: 'Developer & Code Cases',
    example: 'camelCase · snake_case · kebab-case · dot.case',
    usage: 'Cleanly normalize multi-word strings or JSON keys into programming naming conventions.',
    to: '/camel-case-converter/',
    linkLabel: 'Open Developer Case Tools',
  },
];

export const HomePage: React.FC = () => {
  const { locale, sentenceSettings, showToast } = useApp();
  const [content, setContent] = useState('');

  usePageMeta(SITE_DEFAULT_TITLE, SITE_DEFAULT_DESCRIPTION);

  const customTerms = useMemo(
    () => sentenceSettings.customTermsText.split(/\r?\n/).filter((l) => l.trim().length > 0),
    [sentenceSettings.customTermsText]
  );

  const featuredTools = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) => TOOLS_REGISTRY.find((t) => t.slug === slug)).filter(
        (t): t is NonNullable<typeof t> => Boolean(t)
      ),
    []
  );

  const caseButtons = [
    {
      id: 'sentence',
      badge: 'Sc',
      badgeClass: 'badge-sc',
      label: locale.cases.sentence,
      onClick: () =>
        setContent((prev) =>
          convertSentenceCase(prev, {
            autoCorrectProperNouns: sentenceSettings.autoCorrectProperNouns,
            customTerms,
          })
        ),
    },
    {
      id: 'lower',
      badge: 'lc',
      badgeClass: 'badge-lc',
      label: locale.cases.lower,
      onClick: () => setContent((prev) => convertLowerCase(prev)),
    },
    {
      id: 'upper',
      badge: 'UC',
      badgeClass: 'badge-uc',
      label: locale.cases.upper,
      onClick: () => setContent((prev) => convertUpperCase(prev)),
    },
    {
      id: 'capitalized',
      badge: 'CC',
      badgeClass: 'badge-cc',
      label: locale.cases.capitalized,
      onClick: () => setContent((prev) => convertCapitalizedCase(prev)),
    },
    {
      id: 'alternating',
      badge: 'aC',
      badgeClass: 'badge-ac',
      label: locale.cases.alternating,
      onClick: () => setContent((prev) => convertAlternatingCase(prev)),
    },
    {
      id: 'title',
      badge: 'TC',
      badgeClass: 'badge-tc',
      label: locale.cases.title,
      onClick: () => setContent((prev) => convertTitleCase(prev, 'standard')),
    },
    {
      id: 'inverse',
      badge: 'iC',
      badgeClass: 'badge-ic',
      label: locale.cases.inverse,
      onClick: () => setContent((prev) => convertInverseCase(prev)),
    },
  ];

  return (
    <div>
      <div className="hero">
        <h1>{locale.heroTitle}</h1>
        <label htmlFor="content" className="hero-desc" style={{ display: 'block' }}>
          {locale.heroLabel}
        </label>
      </div>

      <div className="editor-shell">
        <textarea
          id="content"
          className="main-textarea"
          placeholder={locale.placeholder}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          autoFocus
        />

        <ActionToolbar
          text={content}
          showCounts
          showSettingsButton
          downloadFilename="online-text-tool.txt"
          shareTitle="Online Text Tool"
          onClear={() => {
            setContent('');
            showToast('Text cleared');
          }}
        />

        <div className="cases-grid" role="group" aria-label="Case conversion options">
          {caseButtons.map((btn) => (
            <button
              key={btn.id}
              id={btn.id}
              type="button"
              className="btn-case"
              onClick={() => {
                if (!content.trim()) return;
                btn.onClick();
                trackToolEvent('text_converted', btn.id);
              }}
            >
              <span className={`case-badge ${btn.badgeClass}`} aria-hidden="true">
                {btn.badge}
              </span>
              <span>{btn.label}</span>
            </button>
          ))}
        </div>
      </div>

      <section className="cards-section">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 14,
          }}
        >
          <h2 className="section-title" style={{ margin: 0 }}>
            Featured Writing, Code, Font &amp; Data Utilities
          </h2>
          <Link to="/online-text-tools/" className="action-btn">
            <span>Explore all {TOOLS_REGISTRY.length} tools</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="info-grid">
          {featuredTools.map((tool) => (
            <Link key={tool.id} to={tool.slug} className="info-card">
              <div>
                <span className="category-pill" style={{ marginBottom: 8 }}>
                  {tool.category}
                </span>
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: 'var(--color-accent)',
                  marginTop: 6,
                }}
              >
                <span>Open tool</span>
                <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="guide-card editorial-article" aria-label="About Online Text Tool case modes">
        <div className="editorial-header">
          <h2 style={{ fontSize: '1.35rem', marginBottom: 8 }}>
            Case Formatting Reference &amp; Complete Workspace Guide
          </h2>
          <p className="editorial-lead">
            Online Text Tool combines an instant 7-mode capitalization editor with {TOOLS_REGISTRY.length} specialized
            text, developer, Unicode font, and random generator utilities — all executing locally
            inside your browser with zero server storage.
          </p>
        </div>

        <div className="editorial-sections">
          <section className="editorial-block">
            <h3>How to Convert Text Case in Seconds</h3>
            <ol className="editorial-ol">
              <li>Paste or type your draft into the main editor above — live character, word, and line counts update automatically.</li>
              <li>Click any of the 7 conversion buttons (<code>Sc</code>, <code>lc</code>, <code>UC</code>, <code>CC</code>, <code>aC</code>, <code>TC</code>, or <code>iC</code>) to reformat your text in place.</li>
              <li>Open <strong>Settings</strong> to enable or disable built-in proper-noun preservation or add custom brand terms one per line.</li>
              <li>Click <strong>Copy to Clipboard</strong>, <strong>Download Text</strong> (<code>.txt</code>), or <strong>Share</strong> to export your result.</li>
            </ol>
          </section>

          <section className="editorial-block">
            <h3>All 7 Capitalization Modes Explained</h3>
            <ul className="editorial-ul">
              <li><strong><Link to="/sentence-case/">Sentence case (Sc)</Link>:</strong> Capitalizes the start of sentences, lines, and standalone &ldquo;I&rdquo; while preserving acronyms and proper nouns.</li>
              <li><strong><Link to="/lowercase-converter/">lower case (lc)</Link>:</strong> Converts every letter to lowercase for consistent data normalization.</li>
              <li><strong><Link to="/uppercase-converter/">UPPER CASE (UC)</Link>:</strong> Transforms every character to capital letters for headings or emphasis.</li>
              <li><strong><Link to="/capitalized-case-converter/">Capitalized Case (CC)</Link>:</strong> Capitalizes the first letter of every word cleanly while keeping contractions intact.</li>
              <li><strong>aLtErNaTiNg cAsE (aC):</strong> Alternates uppercase and lowercase by character index across the entire string.</li>
              <li><strong><Link to="/title-case-converter/">Title Case (TC)</Link>:</strong> Capitalizes principal words while keeping short articles, conjunctions, and prepositions lowercase.</li>
              <li><strong><Link to="/inverse-case-converter/">InVeRsE CaSe (iC)</Link>:</strong> Swaps every uppercase letter to lowercase and vice versa — ideal for fixing accidental Caps Lock inversions.</li>
            </ul>
          </section>

          <section className="editorial-block">
            <h3>Explore {TOOLS_REGISTRY.length} Tools Across Four Workspaces</h3>
            <p>
              Beyond everyday case conversion, use <code>Ctrl+K</code> anywhere to jump between{' '}
              <Link to="/online-text-tools/?category=Text%20Tools" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Text Tools</Link>{' '}
              (diff comparison, citation builder, OCR, word clouds, find &amp; replace),{' '}
              <Link to="/online-text-tools/?category=Code%20%26%20Data" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Code &amp; Data</Link>{' '}
              (Prettier formatters, JSON/YAML/CSV converters, QR codes, Morse &amp; ciphers),{' '}
              <Link to="/online-text-tools/?category=Font%20Styles" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Font Styles</Link>{' '}
              (65+ Unicode typefaces, strikethrough, small caps, Figlet banners), and{' '}
              <Link to="/online-text-tools/?category=Random%20Generators" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Random Generators</Link>{' '}
              (entropy-scored passwords, UUID v4/v7, and decision wheels).
            </p>
          </section>

          <section className="editorial-block">
            <h3>Privacy-First Browser Processing</h3>
            <p>
              Drafts, code snippets, passwords, and comparisons stay strictly in your browser tab.
              Optional preferences such as Dark/Light theme, custom Sentence Case terms, favorite
              Unicode styles, and <Link to="/online-notepad/" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Online Notepad</Link> notes
              are stored only in your local browser storage.
            </p>
          </section>
        </div>

        <div className="info-grid" style={{ marginTop: 18 }}>
          {CASE_GUIDE_ITEMS.map((item) => (
            <div
              key={item.name}
              style={{
                background: 'var(--color-surface-bg)',
                border: '1px solid var(--color-container-border)',
                borderRadius: 'var(--radius)',
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div>
                <h3 style={{ fontSize: '0.96rem', marginBottom: 6 }}>{item.name}</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', margin: '0 0 6px' }}>
                  {item.example}
                </p>
                <p style={{ margin: 0 }}>{item.usage}</p>
              </div>
              <Link
                to={item.to}
                style={{
                  fontSize: '0.83rem',
                  fontWeight: 700,
                  color: 'var(--color-accent)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <span>{item.linkLabel}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
          {TOOL_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/online-text-tools/?category=${encodeURIComponent(cat)}`}
              className="action-btn"
              style={{ height: 32, fontSize: '0.83rem' }}
            >
              {cat}
            </Link>
          ))}
          <a href={CHROME_STORE_URL} target="_blank" rel="noopener noreferrer"
            className="action-btn" style={{ height: 32, fontSize: '0.83rem' }}>
            View Chrome extension
            <ArrowRight size={13} />
          </a>
          <Link to="/apps/" className="action-btn" style={{ height: 32, fontSize: '0.83rem' }}>
            Extension guide
          </Link>
          <Link to="/online-notepad/" className="action-btn" style={{ height: 32, fontSize: '0.83rem' }}>
            Online Notepad
          </Link>
          <Link to="/sitemap/" className="action-btn" style={{ height: 32, fontSize: '0.83rem' }}>
            Full Site Map
          </Link>
        </div>
      </section>
    </div>
  );
};
