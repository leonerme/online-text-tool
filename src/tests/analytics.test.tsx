// @vitest-environment-options {"url":"https://onlinetexttool.net/"}
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import template from '../../index.html?raw';
import { AppProvider } from '../context/AppContext';
import { HomePage } from '../pages/HomePage';
import { trackToolEvent } from '../utils/analytics';
import { SITE_ORIGIN } from '../config/site';


afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
});

// Exercise the actual bootstrap against a detached document, without loading Google.
function bootstrap(origin: string, userAgent = 'Mozilla/5.0') {
  const doc = new DOMParser().parseFromString(template, 'text/html');
  const target = { location: { origin }, navigator: { userAgent }, dataLayer: [] as IArguments[] };
  const script = doc.querySelector('#ott-analytics')!;
  new Function('window', 'document', script.textContent!)(target, doc);
  return {
    tags: Array.from(doc.querySelectorAll('script[src*="googletagmanager.com"]')),
    calls: target.dataLayer.map(args => Array.from(args)),
  };
}

it('initializes one tag and one production configuration', () => {
  const { tags, calls } = bootstrap(SITE_ORIGIN);
  expect(tags).toHaveLength(1);
  expect(tags[0].getAttribute('src')).toBe('https://www.googletagmanager.com/gtag/js?id=G-V69G6N8C3X');
  expect(calls).toEqual([['js', expect.any(Date)], ['config', 'G-V69G6N8C3X']]);
});

it.each([
  'Cloudflare-AI-Search-External (https://developers.cloudflare.com/ai-search; ai-search@cloudflare.com)',
  'Cloudflare-AI-Search-External',
  'Cloudflare-AI-Search-External/1.0',
])('skips the Google tag and queue for %s', userAgent => {
  expect(bootstrap(SITE_ORIGIN, userAgent)).toEqual({ tags: [], calls: [] });
});

it.each(['', 'Cloudflare-AI-Search-Externality', 'Mozilla/5.0 (Linux; Android 14)'])(
  'keeps production analytics for other clients including "%s"', userAgent => {
    expect(bootstrap(SITE_ORIGIN, userAgent).tags).toHaveLength(1);
  }
);

it.each(['http://localhost:5173', 'https://preview.example.workers.dev', 'https://onlinetexttool.net.example.org'])(
  'skips both the tag and custom events on %s', origin => {
    expect(bootstrap(origin)).toEqual({ tags: [], calls: [] });
    const gtag = vi.fn();
    vi.stubGlobal('window', { location: { origin, pathname: '/' }, gtag });
    trackToolEvent('text_converted', 'upper');
    expect(gtag).not.toHaveBeenCalled();
  }
);

it('only reports registered routes and approved mode names, even with a query and hash', () => {
  const gtag = vi.fn();
  vi.stubGlobal('gtag', gtag);
  history.replaceState(null, '', '/untrusted-data/');
  trackToolEvent('text_copied');
  history.replaceState(null, '', '/compare-two-lists?q=private#private');
  trackToolEvent('text_converted', 'private');
  trackToolEvent('text_copied', 'private');
  expect(gtag.mock.calls).toEqual([['event', 'text_copied', {
    tool_path: '/compare-two-lists/', page_location: SITE_ORIGIN + '/compare-two-lists/',
  }]]);
  gtag.mockImplementation(() => { throw Error('blocked'); });
  expect(() => trackToolEvent('text_copied')).not.toThrow();
});

it('emits one event per successful homepage action without editor content', async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  const gtag = vi.fn();
  vi.stubGlobal('gtag', gtag);
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal('navigator', { clipboard: { writeText } });
  vi.stubGlobal('URL', Object.assign(class extends URL {}, {
    createObjectURL: () => 'blob:test', revokeObjectURL: vi.fn(),
  }));
  const download = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  const container = document.createElement('div');
  const root = createRoot(container);
  const click = async (selector: string) => {
    await act(async () => { container.querySelector<HTMLButtonElement>(selector)!.click(); });
  };
  try {
    act(() => root.render(<AppProvider><MemoryRouter><HomePage /></MemoryRouter></AppProvider>));
    await click('#upper');
    await click('[title="Copy to Clipboard"]');
    await click('[title="Download Text"]');
    expect(gtag).not.toHaveBeenCalled();
    const editor = container.querySelector('textarea')!;
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(editor, 'Private sample');
      editor.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await click('#upper');
    await click('#lower');
    await click('[title="Copy to Clipboard"]');
    await click('[title="Download Text"]');
    expect(writeText).toHaveBeenCalledWith('private sample');
    expect(download).toHaveBeenCalledTimes(1);
    const page = { tool_path: '/', page_location: SITE_ORIGIN + '/' };
    expect(gtag.mock.calls).toEqual([
      ['event', 'text_converted', { ...page, conversion_mode: 'upper' }],
      ['event', 'text_converted', { ...page, conversion_mode: 'lower' }],
      ['event', 'text_copied', page],
      ['event', 'file_downloaded', page],
    ]);
  } finally {
    act(() => root.unmount());
  }
});
