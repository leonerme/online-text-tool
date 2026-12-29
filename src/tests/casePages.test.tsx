// @vitest-environment-options {"url":"https://onlinetexttool.net/"}
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import redirects from '../../public/_redirects?raw';
import { AppProvider } from '../context/AppContext';
import { SITE_ORIGIN } from '../config/site';
import { getAllPrerenderRoutes, renderRouteHtml } from '../entry-server';
import { ToolRouteResolver } from '../pages/ToolPageRouter';

afterEach(() => {
  vi.unstubAllGlobals();
  history.replaceState(null, '', '/');
});

it.each([
  ['uppercase', 'uppercase-converter', 'upper', 'BLUE-GREEN 20!'],
  ['lowercase', 'lowercase-converter', 'lower', 'blue-green 20!'],
  ['capitalize-case', 'capitalized-case-converter', 'capitalized', 'Blue-Green 20!'],
  ['inverted-case', 'inverse-case-converter', 'inverse', 'bLUe-GreEN 20!'],
])('connects %s to a working dedicated converter', (legacy, slug, mode, expected) => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  const path = '/' + slug + '/';
  for (const suffix of ['', '/']) {
    expect(redirects.split('\n')).toContain('/tools/' + legacy + suffix + ' ' + path + ' 301');
  }
  expect(getAllPrerenderRoutes().filter(route => route.path === path)).toHaveLength(1);
  expect(renderRouteHtml('/').appHtml).toContain('href="' + path + '"');
  const gtag = vi.fn();
  vi.stubGlobal('gtag', gtag);
  history.replaceState(null, '', path);
  const container = document.createElement('div');
  const root = createRoot(container);
  try {
    act(() => root.render(
      <AppProvider><MemoryRouter initialEntries={[path]}><ToolRouteResolver /></MemoryRouter></AppProvider>
    ));
    const [input, output] = Array.from(container.querySelectorAll('textarea'));
    const type = (text: string) => act(() => {
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(input, text);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    type('   ');
    expect(gtag).not.toHaveBeenCalled();
    type('BluE-gREen 20!');
    expect(output.value).toBe(expected);
    type('Private draft');
    expect(gtag.mock.calls).toEqual([['event', 'text_converted', {
      tool_path: path, page_location: SITE_ORIGIN + path, conversion_mode: mode,
    }]]);
    act(() => container.querySelector<HTMLButtonElement>('[title="Clear"]')!.click());
    expect(output.value).toBe('');
    type('New draft');
    expect(gtag).toHaveBeenCalledTimes(2);
  } finally {
    act(() => root.unmount());
  }
});
