import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Copy, Download } from 'lucide-react';
import { ToolMeta, TOOLS_REGISTRY } from '../data/toolsRegistry';
import { TOOL_SEO_DETAILS, getRelatedTools } from '../data/toolSeoData';
import { useApp } from '../context/AppContext';

const WORKSHEETS = new Set([
  'remove-line-breaks', 'sentence-case', 'online-sentence-counter', 'json-stringify-text',
]);

const CATEGORY_TIPS: Record<ToolMeta['category'], string> = {
  'Text Tools':
    'Runs directly in your browser on Online Text Tool — paste drafts, adjust rules, and copy or download plain text without server storage.',
  'Code & Data':
    'Formatted and validated locally inside your browser session. Use Copy or Download to export clean output files.',
  'Font Styles':
    'Unicode character styles copy directly into bios, chats, and captions. Click the heart icon on any card to pin favorites to the top.',
  'Random Generators':
    'Values are generated client-side using Web Crypto randomness (crypto.getRandomValues) for unbiased results.',
};

export const ToolSeoFooter: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { copyText } = useApp();
  const seo = TOOL_SEO_DETAILS[tool.id];
  const related = getRelatedTools(tool, 6);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginTop: 30 }}>
      {seo ? (
        <article className="guide-card editorial-article" aria-label={`Guide for ${tool.name}`}>
          <div className="editorial-header">
            <h2 style={{ fontSize: '1.35rem', marginBottom: 8 }}>{seo.editorialRootHeading}</h2>
            <p className="editorial-lead">{seo.editorialSummary}</p>
            {WORKSHEETS.has(tool.id) && (
              <a className="action-btn" style={{ marginTop: 12 }}
                href={`/references/${tool.id}.txt`} download>
                <Download size={15} aria-hidden="true" />
                Download worksheet (TXT)
              </a>
            )}
          </div>

          <div className="editorial-sections">
            {seo.sections.map((sec, idx) => (
              <section key={idx} className="editorial-block">
                <h3>{sec.heading}</h3>

                {sec.paragraphs?.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}

                {sec.orderedSteps && (
                  <ol className="editorial-ol">
                    {sec.orderedSteps.map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ol>
                )}

                {sec.bullets && (
                  <ul className="editorial-ul">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>
                        <strong>{b.label}:</strong> {b.text}
                      </li>
                    ))}
                  </ul>
                )}

                {sec.examples && (
                  <div className="editorial-examples">
                    {sec.examples.map((ex, eIdx) => (
                      <div key={eIdx} className="example-pair">
                        <div>
                          <span className="example-tag">Input</span>
                          <code>{ex.before}</code>
                        </div>
                        <div>
                          <span className="example-tag">Output</span>
                          <code>{ex.after}</code>
                        </div>
                        {ex.note && <p className="example-note">{ex.note}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          {seo.referenceTable && (
            <section className="editorial-table-section" aria-label={seo.referenceTable.caption}>
              <h3>{seo.referenceTable.caption}</h3>
              <div className="ref-table-wrap">
                <table className="ref-table">
                  <thead>
                    <tr>
                      {seo.referenceTable.headers.map((h, hIdx) => (
                        <th key={`${h}-${hIdx}`}>{h}</th>
                      ))}
                      {seo.referenceTable.rows.some((r) => r.copyValue) && <th>Copy</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {seo.referenceTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.cells.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                        {seo.referenceTable?.rows.some((r) => r.copyValue) && (
                          <td>
                            {row.copyValue && (
                              <button
                                type="button"
                                className="action-btn"
                                style={{ height: 28, padding: '0 8px', fontSize: '0.78rem' }}
                                onClick={() =>
                                  void copyText(row.copyValue!, `Copied "${row.copyValue}"`)
                                }
                              >
                                <Copy size={12} />
                                <span>Copy</span>
                              </button>
                            )}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section className="editorial-faq" aria-label="Frequently Asked Questions">
            <h3>Frequently Asked Questions</h3>
            <div className="editorial-faq-grid">
              {seo.faqs.map((faq, idx) => (
                <div key={idx} className="faq-card">
                  <h4>{faq.q}</h4>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="editorial-footer-bar">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
                Quick links:
              </span>
              {seo.inlineLinks.map((lnk) => (
                <Link
                  key={lnk.to}
                  to={lnk.to}
                  className="action-btn"
                  style={{ height: 30, fontSize: '0.82rem' }}
                >
                  <span>{lnk.label}</span>
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
              Last updated: {seo.lastUpdated}
            </span>
          </div>
        </article>
      ) : (
        <aside className="guide-card" style={{ marginTop: 0 }} aria-label={`About ${tool.name}`}>
          <h3>About {tool.name} on Online Text Tool</h3>
          <p style={{ margin: 0 }}>
            {tool.description} {CATEGORY_TIPS[tool.category]}
          </p>
        </aside>
      )}

      <section aria-label="Related tools on Online Text Tool">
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
          <h2 className="section-title" style={{ margin: 0 }}>
            Related Tools
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Link to="/" className="action-btn" style={{ height: 32, fontSize: '0.82rem' }}>
              Main Case Converter
            </Link>
            <Link
              to={`/online-text-tools/?category=${encodeURIComponent(tool.category)}`}
              className="action-btn"
              style={{ height: 32, fontSize: '0.82rem' }}
            >
              All {tool.category}
            </Link>
            <Link
              to="/online-text-tools/"
              className="action-btn"
              style={{ height: 32, fontSize: '0.82rem' }}
            >
              All {TOOLS_REGISTRY.length} Tools
            </Link>
          </div>
        </div>

        <div className="info-grid">
          {related.map((rel) => (
            <Link key={rel.id} to={rel.slug} className="info-card">
              <div>
                <span className="category-pill" style={{ marginBottom: 8 }}>
                  {rel.category}
                </span>
                <h3>{rel.name}</h3>
                <p>{rel.description}</p>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: 'var(--color-accent)',
                  marginTop: 4,
                }}
              >
                <span>Open {rel.name}</span>
                <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
