import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { AppProvider } from '../context/AppContext';
import { AppRoutes } from '../App';
import { CORE_SITE_ROUTES, SITE_CONTACT_EMAIL } from '../config/site';
import { renderRouteHtml } from '../entry-server';

const read = (path: string) => new DOMParser().parseFromString(renderRouteHtml(path).appHtml, 'text/html');

it('includes practical workflows and an extension privacy policy', () => {
  const doc = read('/apps/');
  for (const slug of ['compare-two-lists', 'apa-citation-generator', 'xml-formatter', 'extension-privacy-policy']) {
    expect(doc.querySelector('main section a[href="/' + slug + '/"]')).toBeTruthy();
  }
  expect(read('/about/').querySelector('main a[href^="mailto:"]')?.getAttribute('href')).toBe('mailto:' + SITE_CONTACT_EMAIL);
});

it.each(['/', '/apps/'])('links to the verified extension without sharing inputs on %s', path => {
  const links = read(path).querySelectorAll<HTMLAnchorElement>('main a[href*="chromewebstore"]');
  expect(links).toHaveLength(1);
  const [link] = links;
  expect(link.href).toBe('https://chromewebstore.google.com/detail/online-text-tool-%C2%B7-change/pgpfblogpbligaeklcdnogedlhmnjhla');
  expect(link.target).toBe('_blank');
  expect(link.relList.contains('noreferrer')).toBe(true);
  expect(link.relList.contains('noopener')).toBe(true);
  expect(link.closest('.editor-shell textarea, form')).toBeNull();
});

it('keeps built and client titles and descriptions in sync on resource pages', () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  vi.stubGlobal('scrollTo', vi.fn());
  try {
    for (const path of ['/apps/', '/about/', '/terms/', '/privacy/', '/sitemap/', '/online-text-tools/']) {
      const route = CORE_SITE_ROUTES.find(r => r.path === path)!;
      const root = createRoot(document.createElement('div'));
      try {
        act(() => root.render(<AppProvider><MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter></AppProvider>));
        expect(document.title).toBe(route.title);
        expect(document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content).toBe(route.description);
      } finally {
        act(() => root.unmount());
      }
    }
  } finally {
    vi.unstubAllGlobals();
  }
});

it('makes extension setup, permission checks and support available without scripts', () => {
  expect(read('/').querySelector('main a[href="/apps/"]')).toBeTruthy();
  const section = read('/apps/').querySelector('section[aria-labelledby="chrome-extension"]')!;
  expect(section.querySelector('ol')?.textContent).toContain('SUMMER READING LIST');
  expect(section.textContent).toContain('chrome://extensions/shortcuts');
  expect(section.textContent).toContain('Copy After Conversion');
  expect(section.querySelector('a[href="/extension-privacy-policy/"]')).toBeTruthy();
  expect(section.querySelector('a[href="/"]')).toBeTruthy();
  expect(section.querySelector('a[href^="mailto:"]')?.getAttribute('href')).toBe('mailto:' + SITE_CONTACT_EMAIL);
});
