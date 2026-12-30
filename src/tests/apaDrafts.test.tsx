import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { AppProvider } from '../context/AppContext';
import { ToolRouteResolver } from '../pages/ToolPageRouter';
import { renderRouteHtml } from '../entry-server';

const path = '/apa-citation-generator/';

it('starts with an empty editor and keeps the public guide outside the snippet exclusion', () => {
  const doc = new DOMParser().parseFromString(renderRouteHtml(path).appHtml, 'text/html');
  const editor = doc.querySelector('main .editor-shell[data-nosnippet]')!;
  expect(editor.querySelector<HTMLInputElement>('#apa-doi')?.value).toBe('');
  expect(editor.textContent).not.toContain('Untitled work');
  expect(doc.querySelector('main article')?.closest('[data-nosnippet]')).toBeNull();
});

it('keeps five temporary drafts independent, including hidden date and DOI fields', () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  const box = document.createElement('div');
  const root = createRoot(box);
  try {
    act(() => root.render(<AppProvider><MemoryRouter initialEntries={[path]}>
      <ToolRouteResolver />
    </MemoryRouter></AppProvider>));
    const field = (name: string) => box.querySelector<HTMLInputElement>('#apa-' + name)!;
    const enter = (key: string, value: string) => act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field(key), value);
      field(key).dispatchEvent(new Event('input', { bubbles: true }));
    });
    const select = (type: string) => act(() => {
      field('type').value = type;
      field('type').dispatchEvent(new Event('change', { bubbles: true }));
    });
    const preview = () => box.querySelector('.editor-shell .settings-panel')?.textContent;
    expect(preview()).toBeUndefined();
    enter('title', 'Sample article');
    enter('doi', '10.1234/example');
    expect(preview()).toContain('https://doi.org/10.1234/example');
    for (const type of ['website', 'video', 'conference', 'book']) {
      select(type);
      expect(field('doi').value).toBe('');
      expect(field('title').value).toBe('');
      enter('title', type);
      if (type === 'website') enter('mday', 'July 4');
      else expect(preview()).not.toContain('July 4');
    }
    select('journal');
    expect(field('title').value).toBe('Sample article');
    expect(preview()).not.toContain('July 4');
    select('website');
    expect(field('mday').value).toBe('July 4');
    expect(preview()).not.toContain('10.1234');
  } finally {
    act(() => root.unmount());
    vi.unstubAllGlobals();
  }
});
