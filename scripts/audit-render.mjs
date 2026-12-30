// Run after npm run build. Read generated HTML only. Never load scripts or external resources.
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { strict as assert } from 'node:assert';
import { runInNewContext } from 'node:vm';

const site = 'https://onlinetexttool.net';
const read = path => readFileSync('dist/' + path, 'utf8');
const dom = new JSDOM();
const parser = new dom.window.DOMParser();
const locations = [...parser.parseFromString(read('sitemap.xml'), 'application/xml').querySelectorAll('loc')];
const pages = new Set(locations.map(node => node.textContent));
assert(pages.size > 0 && pages.has(site + '/'), 'Missing homepage or invalid sitemap');
assert.equal(pages.size, locations.length, 'Duplicate sitemap URL');
const seen = new Map();
let links = 0;
let scenarios = 0;
const incoming = new Set();
const worksheets = new Set();

for (const url of [...pages, site + '/404.html']) {
  const { origin, pathname } = new URL(url);
  assert.equal(origin, site);
  const missing = pathname === '/404.html';
  if (!missing) assert.equal(url, site + pathname.replace(/\/?$/, '/'));
  const doc = parser.parseFromString(read(pathname.slice(1) + (missing ? '' : 'index.html')), 'text/html');
  const one = selector => {
    const nodes = doc.querySelectorAll(selector);
    assert.equal(nodes.length, 1, url + ' ' + selector);
    return nodes[0];
  };
  const robots = [...doc.querySelectorAll('meta[name="robots"]')].map(m => m.content).join(',');
  assert.equal(/\b(noindex|none)\b/i.test(robots), missing, url + ' robots');
  if (!missing) {
    assert.equal(one('link[rel="canonical"]').getAttribute('href'), url);
    for (const selector of ['head title', 'main h1', 'meta[name="description"]']) {
      const el = one(selector);
      const value = (el.content || el.textContent).trim().replace(/\s+/g, ' ').toLowerCase();
      assert(value, url + ' empty ' + selector);
      const key = selector + ' ' + value;
      assert(!seen.has(key), url + ' repeats ' + selector + ' from ' + seen.get(key));
      seen.set(key, url);
    }
    JSON.parse(one('#ott-structured-data').textContent);
    for (const link of doc.querySelectorAll('a[href]')) {
      const target = new URL(link.getAttribute('href'), url);
      if (target.hostname !== new URL(site).hostname) continue;
      if (link.hasAttribute('download') && /^\/references\/[a-z0-9-]+\.txt$/.test(target.pathname)) {
        assert.equal(target.href, site + '/references/' + pathname.slice(1, -1) + '.txt');
        assert(read(target.pathname.slice(1)).includes(url), 'Missing worksheet attribution for ' + url);
        worksheets.add(target.pathname);
        continue;
      }
      const destination = target.origin + target.pathname;
      assert(pages.has(destination), url + ' links outside canonical routes to ' + destination);
      if (destination !== url) incoming.add(destination);
      links++;
    }
  }
  const bootstrap = one('#ott-analytics').textContent;
  for (const [host, userAgent, expected] of [
    [site, 'Mozilla/5.0', 1], [site, '', 1],
    [site, 'Cloudflare-AI-Search-External/1.0', 0], ['https://preview.example.org', 'Mozilla/5.0', 0],
  ]) {
    const scripts = [];
    const window = { location: { origin: host }, navigator: { userAgent } };
    const document = { createElement: () => ({}), head: { appendChild: node => scripts.push(node) } };
    runInNewContext(bootstrap, { window, document });
    assert.equal(scripts.length, expected, url + ' tag count ' + userAgent);
    assert.equal(window.dataLayer?.filter(call => call[0] === 'config').length ?? 0, expected);
    scenarios++;
  }
}
assert.equal(worksheets.size, 4, 'Expected four downloadable worksheets');
for (const url of pages) assert(incoming.has(url), 'No inbound links for ' + url);
console.log('Checked %d pages plus 404, %d internal links and %d analytics scenarios.', pages.size, links, scenarios);
