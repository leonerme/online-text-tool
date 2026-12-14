import { describe, expect, it } from 'vitest';
import { getAllPrerenderRoutes, renderRouteHtml } from '../entry-server';
import { EXTENSION_PRIVACY_PATH, SITE_CONTACT_EMAIL, SITE_ORIGIN } from '../config/site';

function render(path: string) {
  const { appHtml } = renderRouteHtml(path);
  return new DOMParser().parseFromString(appHtml, 'text/html');
}

describe('Chrome extension privacy policy', () => {
  it('publishes one canonical entry and renders the policy without client scripts', () => {
    const routes = getAllPrerenderRoutes().filter(({ path }) => path === EXTENSION_PRIVACY_PATH);
    expect(routes.map(({ canonicalUrl }) => canonicalUrl)).toEqual([
      SITE_ORIGIN + EXTENSION_PRIVACY_PATH,
    ]);
    for (const path of ['/extension-privacy-policy/', '/extension-privacy-policy']) {
      const article = render(path).querySelector('main article');
      expect(article?.querySelector('h1')?.textContent).toBe('Chrome Extension Privacy Policy');
      expect(article?.textContent).toContain('Copy After Conversion');
      expect(article?.textContent).toContain('Limited Use');
      expect(article?.querySelector('a[href^="mailto:"]')?.getAttribute('href')).toBe('mailto:' + SITE_CONTACT_EMAIL);
    }
  });

  it('links directly from the homepage, site map and separate website privacy policy', () => {
    for (const [path, area] of [['/', 'footer'], ['/sitemap/', 'main'], ['/privacy/', 'main']]) {
      expect(render(path).querySelector(area + ' a[href="' + EXTENSION_PRIVACY_PATH + '"]')).toBeTruthy();
    }
  });
});
