import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import {
  TOOLS_BY_CATEGORY,
  TOOLS_REGISTRY,
  TOOL_CATEGORIES,
  ToolCategory,
} from '../data/toolsRegistry';
import { CHROME_STORE_URL, EXTENSION_PRIVACY_PATH, SITE_CONTACT_EMAIL } from '../config/site';
import { useApp } from '../context/AppContext';
import { ActionToolbar } from '../components/ActionToolbar';
import { ToolHeader } from '../components/ToolHeader';

export const OnlineToolsDirectoryPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initialCat = params.get('category') as ToolCategory | null;
  const [selectedCat, setSelectedCat] = useState<string>(
    initialCat && TOOL_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [query, setQuery] = useState(() => params.get('q') ?? '');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS_REGISTRY.filter((t) => {
      if (selectedCat !== 'All' && t.category !== selectedCat) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.includes(q))
      );
    });
  }, [selectedCat, query]);

  return (
    <div>
      <ToolHeader
        title={`All Text, Code & Font Tools (${TOOLS_REGISTRY.length})`}
        description="Browse every browser-based text editor, code formatter, Unicode font generator, and random generator in Online Text Tool."
      />

      <div className="editor-shell" style={{ marginBottom: 20 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div className="segmented" style={{ flexWrap: 'wrap' }}>
            {['All', ...TOOL_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCat === cat}
                onClick={() => {
                  setSelectedCat(cat);
                  if (cat === 'All') setParams({});
                  else setParams({ category: cat });
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', minWidth: 250, flex: '0 1 320px' }}>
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
              type="text"
              className="tool-input"
              style={{ paddingLeft: 32 }}
              placeholder="Filter tools..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="info-grid">
        {filtered.map((t) => (
          <Link key={t.id} to={t.slug} className="info-card">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, marginBottom: 8 }}>
                <span className="category-pill">{t.category}</span>
                {t.isNew && <span className="badge-new">New</span>}
              </div>
              <h3>{t.name}</h3>
              <p>{t.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export const SiteMapPage: React.FC = () => (
  <div>
    <ToolHeader
      title="Site Map"
      description={`Full directory of Online Text Tool pages and all ${TOOLS_REGISTRY.length} specialized utilities.`}
    />
    <div className="editor-shell">
      <div style={{ marginBottom: 20 }}>
        <h3>Core &amp; Information Pages</h3>
        <ul className="footer-links" style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
          <li><Link to="/">Home — Case Converter</Link></li>
          <li><Link to="/online-text-tools/">All Online Tools</Link></li>
          <li><Link to="/online-notepad/">Online Notepad</Link></li>
          <li><Link to="/apps/">Guide &amp; Shortcuts</Link></li>
          <li><Link to="/about/">About Online Text Tool</Link></li>
          <li><Link to="/privacy/">Privacy Policy</Link></li>
          <li><Link to={EXTENSION_PRIVACY_PATH}>Extension Privacy Policy</Link></li>
          <li><Link to="/terms/">Terms of Service</Link></li>
        </ul>
      </div>

      <div className="footer-cols">
        {TOOL_CATEGORIES.map((cat) => (
          <div className="footer-col" key={cat}>
            <h4>
              {cat} ({TOOLS_BY_CATEGORY[cat].length})
            </h4>
            <ul className="footer-links">
              {TOOLS_BY_CATEGORY[cat].map((t) => (
                <li key={t.id}>
                  <Link to={t.slug}>{t.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const OnlineNotepadPage: React.FC = () => {
  const { showToast } = useApp();
  const [notes, setNotes] = useState<string>(() =>
    typeof window !== 'undefined' ? window.localStorage.getItem('ott_notepad') ?? '' : ''
  );

  const handleChange = (val: string) => {
    setNotes(val);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('ott_notepad', val);
    }
  };

  return (
    <div>
      <ToolHeader
        title="Online Notepad"
        category="Text Tools"
        description="A fast plain-text scratchpad that saves your notes locally inside your browser."
      />
      <div className="editor-shell">
        <textarea
          className="main-textarea"
          style={{ minHeight: 360 }}
          placeholder="Write or paste notes here — saved automatically in your browser..."
          value={notes}
          onChange={(e) => handleChange(e.target.value)}
        />
        <ActionToolbar
          text={notes}
          downloadFilename="online-text-tool-notes.txt"
          onClear={() => {
            handleChange('');
            showToast('Notepad cleared');
          }}
        />
      </div>
    </div>
  );
};

export const ResourceInfoPage: React.FC<{ page: 'apps' | 'about' | 'privacy' | 'terms' }> = ({
  page,
}) => {
  const content: Record<typeof page, { title: string; desc: string; body: string[] }> = {
    apps: {
      title: 'Workspace Guide & Keyboard Shortcuts',
      desc: 'Compare spreadsheet columns, check an APA reference and review XML changes. Learn the workspace shortcuts and how to use the Chrome extension.',
      body: [
        `Online Text Tool runs all ${TOOLS_REGISTRY.length} utilities directly in modern browsers with no sign-up or installation required.`,
        'Press Ctrl+K (or Cmd+K on macOS) from any page to open the instant tool launcher and search by tool name or capability.',
        'Customize Sentence Case proper-noun preservation via the Settings button on the Case Converter toolbar, and pin frequently used Unicode fonts using the heart icon on any style card.',
      ],
    },
    about: {
      title: 'About Online Text Tool',
      desc: `An independent, privacy-first suite of ${TOOLS_REGISTRY.length} writing, formatting, developer, Unicode font, and generator utilities on onlinetexttool.net.`,
      body: [
        'Online Text Tool (onlinetexttool.net) brings everyday writing cleanup, developer formatters, data converters, Unicode typography, and cryptographically random generators together in one fast web workspace.',
        'Key capabilities include Sentence Case with customizable proper-noun rules, 8 Title Case editorial style guides (AP, APA, Chicago, MLA, AMA, NYT, Wikipedia, Bluebook), 65+ Unicode font styles, Prettier-backed code formatters, SVG/PNG QR Code and Word Cloud builders, side-by-side text diffing, and client-side PDF/DOCX/OCR extraction.',
        'For a bug report, include the tool name, browser, expected result and a made-up example. Leave personal details and private files out of your report.',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      desc: 'How Online Text Tool (onlinetexttool.net) handles text inputs, file conversions, and browser preferences.',
      body: [
        'Online Text Tool (onlinetexttool.net) performs text transformations, code formatting, password and UUID generation, diffing, QR rendering, and PDF/DOCX conversion locally inside your browser memory.',
        'We do not store, log, or transmit your pasted text inputs to backend servers. Optional preferences — including Dark/Light theme, selected interface language, favorite Unicode font IDs, custom Sentence Case terms, and Online Notepad drafts — are saved strictly in your browser localStorage and can be cleared anytime.',
        'We use Google Analytics 4 to measure visits and actions such as converting, copying and downloading. Our tool events identify the tool page and, for case conversion, the selected mode. They exclude your input, results, clipboard contents and files.',
        'When using Image to Text OCR, compressed Tesseract language model files are fetched on demand in your browser; your images themselves remain strictly on-device.',
        `For privacy inquiries regarding onlinetexttool.net, contact ${SITE_CONTACT_EMAIL}.`,
      ],
    },
    terms: {
      title: 'Terms of Service',
      desc: 'Guidelines for using Online Text Tool utilities on onlinetexttool.net.',
      body: [
        'All utilities on Online Text Tool (onlinetexttool.net) are provided free of charge and as-is for personal, educational, and commercial workflows.',
        'Because transformations execute client-side inside your browser, please keep backups of critical source files and verify generated outputs (such as code formatting, citations, or checksum hashes) prior to production deployment.',
        `If you notice a bug or inaccurate conversion rule, please report it to ${SITE_CONTACT_EMAIL}.`,
      ],
    },
  };

  const info = content[page];
  return (
    <div>
      <ToolHeader title={info.title} description={info.desc} />
      <div className="editor-shell">
        {page === 'privacy' && (
          <p>
            This policy covers the website. For the Chrome extension, read the{' '}
            <Link to={EXTENSION_PRIVACY_PATH} style={{ textDecoration: 'underline' }}>
              Extension Privacy Policy
            </Link>.
          </p>
        )}
        {page === 'apps' && (
          <section className="editorial-article" aria-labelledby="workflows">
            <section className="editorial-block" aria-labelledby="chrome-extension">
              <h2 id="chrome-extension">Using the Chrome extension</h2>
              <p>
                Edit selected text where you write. Open the{' '}
                <a href={CHROME_STORE_URL} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
                  Online Text Tool listing in the Chrome Web Store
                </a>{' '}
                to review and install the extension. For a one-time edit, use the{' '}
                <Link to="/">web case converter</Link> without installing anything.
              </p>
              <h3>Try a label before editing a document</h3>
              <ol className="editorial-ol">
                <li>On a site you allow, type <code>summer reading list</code> in an editable field. Select those three words.</li>
                <li>Right-click the selection and choose uppercase. You can also use the floating toolbar when enabled.</li>
                <li>Check that the selection reads <code>SUMMER READING LIST</code> and nearby text is unchanged. Review the result before saving.</li>
              </ol>
              <h3>Check site access and shortcuts</h3>
              <p>
                If the menu is missing, check that the extension has access to this site in Chrome’s extension settings.
                Select the text again in an editable field. On permitted sites the extension can read a selection
                to show counts before you choose a command.
              </p>
              <p>
                To check any shortcuts registered with Chrome, open{' '}
                <code style={{ overflowWrap: 'anywhere' }}>chrome://extensions/shortcuts</code> in Chrome.
                Look for Online Text Tool and check the assigned keys. If no shortcut is listed or another
                command uses the same keys, try the right-click menu.
              </p>
              <h3>Protect your clipboard</h3>
              <p>
                Some editors need a temporary copy and paste. If Chrome cannot restore a clipboard format,
                cancel the edit to keep the previous contents. With <strong>Copy After Conversion</strong> on,
                the result stays on your clipboard. A document service may also sync edits.
                Read the <Link to={EXTENSION_PRIVACY_PATH}>extension privacy policy</Link> for details.
              </p>
              <p>
                Need help? Email <a href={`mailto:${SITE_CONTACT_EMAIL}`}>{SITE_CONTACT_EMAIL}</a> with
                the browser version, command and a made-up example. Leave out private text and clipboard contents.
              </p>
            </section>
            <h2 id="workflows">Three ways to check your work</h2>
            <h3>Reconcile two spreadsheet columns</h3>
            <p>
              Copy an order column and a delivery column into <Link to="/compare-two-lists/">Compare Two Lists</Link>.
              Read Only in List A for missing items. If you need to count repeated SKUs, keep the
              original rows and check quantities in your spreadsheet before removing duplicates.
            </p>
            <h3>Check a reference before submitting a paper</h3>
            <p>
              Use the <Link to="/apa-citation-generator/">APA Citation Generator</Link> for a first draft.
              Compare names and dates with the publication, then check title capitalization in
              the <Link to="/sentence-case/">Sentence Case Converter</Link>. Review proper names yourself.
            </p>
            <h3>Find an edit in a product feed</h3>
            <p>
              Open a copy in the <Link to="/xml-formatter/">XML Formatter</Link> to check tag nesting.
              Use <Link to="/text-compare/">Text Compare</Link> to review any changes in values or spaces
              before replacing the original.
            </p>
            <h2>Workspace shortcuts</h2>
          </section>
        )}
        {info.body.map((p, i) => (
          <p key={i} style={{ marginTop: i === 0 ? 0 : 12 }}>
            {p}
          </p>
        ))}
        {page === 'about' && (
          <p style={{ marginTop: 12 }}>
            Questions or corrections? <a href={`mailto:${SITE_CONTACT_EMAIL}`}>{SITE_CONTACT_EMAIL}</a>
          </p>
        )}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            marginTop: 18,
            paddingTop: 14,
            borderTop: '1px solid var(--color-container-border)',
          }}
        >
          <Link to="/" className="action-btn primary" style={{ height: 34, fontSize: '0.84rem' }}>
            Case Converter
          </Link>
          <Link to="/sentence-case/" className="action-btn" style={{ height: 34, fontSize: '0.84rem' }}>
            Sentence Case
          </Link>
          <Link to="/title-case-converter/" className="action-btn" style={{ height: 34, fontSize: '0.84rem' }}>
            Title Case
          </Link>
          <Link to="/small-text-generator/" className="action-btn" style={{ height: 34, fontSize: '0.84rem' }}>
            Small Text Generator
          </Link>
          <Link to="/strikethrough-text-generator/" className="action-btn" style={{ height: 34, fontSize: '0.84rem' }}>
            Strikethrough Text
          </Link>
          <Link to="/morse-code-translator/" className="action-btn" style={{ height: 34, fontSize: '0.84rem' }}>
            Morse Code Translator
          </Link>
          <Link to="/online-text-tools/" className="action-btn" style={{ height: 34, fontSize: '0.84rem' }}>
            All {TOOLS_REGISTRY.length} Tools
          </Link>
          <Link to="/sitemap/" className="action-btn" style={{ height: 34, fontSize: '0.84rem' }}>
            Site Map
          </Link>
        </div>
      </div>
    </div>
  );
};
