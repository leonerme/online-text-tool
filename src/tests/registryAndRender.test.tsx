import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { TOOLS_BY_CATEGORY, TOOLS_REGISTRY } from '../data/toolsRegistry';
import { TOOL_SEO_DETAILS } from '../data/toolSeoData';
import { AppProvider } from '../context/AppContext';
import { HomePage } from '../pages/HomePage';
import { ToolRouteResolver } from '../pages/ToolPageRouter';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function mount(element: React.ReactElement) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(element);
  });
  return {
    container,
    unmount: () => {
      act(() => {
        root.unmount();
      });
      container.remove();
    },
  };
}

describe('Registry & UI Rendering', () => {
  it('contains all 115 Online Text Tool utilities across 4 categories with unique SEO guides', () => {
    expect(TOOLS_REGISTRY).toHaveLength(115);
    expect(TOOLS_BY_CATEGORY['Text Tools']).toHaveLength(36);
    expect(TOOLS_BY_CATEGORY['Code & Data']).toHaveLength(37);
    expect(TOOLS_BY_CATEGORY['Font Styles']).toHaveLength(32);
    expect(TOOLS_BY_CATEGORY['Random Generators']).toHaveLength(10);

    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const tool of TOOLS_REGISTRY) {
      const seo = TOOL_SEO_DETAILS[tool.id];
      expect(seo, `Missing SEO details for ${tool.id}`).toBeDefined();
      expect(seo.sections.length, `Expected >=3 sections for ${tool.id}`).toBeGreaterThanOrEqual(3);
      expect(seo.faqs.length, `Expected >=3 FAQs for ${tool.id}`).toBeGreaterThanOrEqual(3);
      expect(seo.inlineLinks.length, `Expected >=3 inlineLinks for ${tool.id}`).toBeGreaterThanOrEqual(3);

      const fullEditorialText = [
        seo.seoTitle,
        seo.metaDescription,
        seo.introCopy,
        seo.editorialRootHeading,
        seo.editorialSummary,
        ...seo.sections.flatMap((sec) => [
          sec.heading,
          ...(sec.paragraphs ?? []),
          ...(sec.orderedSteps ?? []),
          ...(sec.bullets ?? []).map((b) => `${b.label} ${b.text}`),
          ...(sec.examples ?? []).map((e) => `${e.before} ${e.after} ${e.note ?? ''}`),
        ]),
        ...(seo.referenceTable
          ? [
              seo.referenceTable.caption,
              ...seo.referenceTable.headers,
              ...seo.referenceTable.rows.flatMap((r) => r.cells),
            ]
          : []),
        ...seo.faqs.flatMap((f) => `${f.q} ${f.a}`),
      ].join(' ');

      const wordCount = fullEditorialText.trim().split(/\s+/).length;
      expect(wordCount, `Expected rich >=220 editorial words for ${tool.id}, got ${wordCount}`).toBeGreaterThanOrEqual(220);
      expect(
        /convert\s*case|convertcase/i.test(fullEditorialText),
        `Found copycat/convertcase leak in SEO text for ${tool.id}`
      ).toBe(false);

      expect(titles.has(seo.seoTitle), `Duplicate seoTitle: ${seo.seoTitle}`).toBe(false);
      expect(
        descriptions.has(seo.metaDescription),
        `Duplicate metaDescription for ${tool.id}`
      ).toBe(false);
      titles.add(seo.seoTitle);
      descriptions.add(seo.metaDescription);
    }
  });

  it('renders HomePage, sets Online Text Tool title, and converts text interactively', () => {
    const { container, unmount } = mount(
      <AppProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </AppProvider>
    );

    expect(document.title).toContain('Online Text Tool');
    expect(container.textContent?.toLowerCase()).not.toContain('convertcase');
    expect(container.textContent?.toLowerCase()).not.toContain('convert case');

    const textarea = container.querySelector('#content') as HTMLTextAreaElement;
    expect(textarea).toBeTruthy();

    const setInputValue = (val: string) => {
      const setter = Object.getOwnPropertyDescriptor(
        HTMLTextAreaElement.prototype,
        'value'
      )!.set!;
      act(() => {
        setter.call(textarea, val);
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
      });
    };

    setInputValue("hello world! this is a TEST string. how are you? i'm fine.");

    expect(container.querySelector('#char_count')?.textContent).toBe('58');
    expect(container.querySelector('#word_count')?.textContent).toBe('12');
    expect(container.querySelector('#line_count')?.textContent).toBe('1');

    act(() => {
      (container.querySelector('#sentence') as HTMLButtonElement).click();
    });
    expect(textarea.value).toBe("Hello world! This is a test string. How are you? I'm fine.");

    act(() => {
      (container.querySelector('#upper') as HTMLButtonElement).click();
    });
    expect(textarea.value).toBe("HELLO WORLD! THIS IS A TEST STRING. HOW ARE YOU? I'M FINE.");

    act(() => {
      (container.querySelector('#lower') as HTMLButtonElement).click();
    });
    expect(textarea.value).toBe("hello world! this is a test string. how are you? i'm fine.");

    act(() => {
      (container.querySelector('#alternating') as HTMLButtonElement).click();
    });
    expect(textarea.value).toBe("HeLlO WoRlD! tHiS Is a tEsT StRiNg. HoW ArE YoU? i'm fInE.");

    unmount();
  });

  it('resolves EVERY registered tool slug (all 115, including lazy routes) without 404', async () => {
    for (const tool of TOOLS_REGISTRY) {
      const { container, unmount } = mount(
        <AppProvider>
          <MemoryRouter initialEntries={[tool.slug]}>
            <Routes>
              <Route path="*" element={<ToolRouteResolver />} />
            </Routes>
          </MemoryRouter>
        </AppProvider>
      );

      // Wait up to 2s for lazy Suspense boundaries to resolve
      for (let attempt = 0; attempt < 40 && !container.querySelector('h1'); attempt++) {
        await act(async () => {
          await new Promise((r) => setTimeout(r, 50));
        });
      }

      const h1 = container.querySelector('h1');
      expect(h1?.textContent).toBe(tool.name);
      expect(container.querySelector('.editorial-article')).toBeTruthy();
      expect(container.textContent).toContain('Related Tools');
      if (tool.id === 'text-compare') {
        expect(container.textContent).not.toContain('Similarity: 0%');
      }
      if (tool.id === 'title-case-converter') {
        expect(document.title).toBe('Title Case Converter (AP, APA, Chicago) — Online Text Tool');
        expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
          'https://onlinetexttool.net/title-case-converter/'
        );
        const ld = document.getElementById('ott-structured-data')?.textContent ?? '';
        expect(ld).toContain('WebApplication');
        expect(ld).toContain('BreadcrumbList');
        expect(ld).toContain('FAQPage');
        expect(container.textContent).toContain('Comparison of All 8 Supported Title Case Style Guides');
        expect(container.querySelector('.ref-table')).toBeTruthy();
      }
      if (tool.id === 'morse-code-translator') {
        expect(document.title).toBe('Morse Code Translator with Audio Playback — Online Text Tool');
        expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
          'https://onlinetexttool.net/morse-code-translator/'
        );
        expect(container.textContent).toContain('Frequently Asked Questions');
        expect(container.textContent).toContain('International (ITU) Morse Code Chart');
      }
      unmount();
    }
  }, 30000);
});
