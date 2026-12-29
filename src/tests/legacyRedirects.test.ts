import { expect, it } from 'vitest';
import redirects from '../../public/_redirects?raw';
import { CORE_SITE_ROUTES } from '../config/site';
import { TOOLS_REGISTRY } from '../data/toolsRegistry';

const paths = new Set([
  ...CORE_SITE_ROUTES.map(route => route.path),
  ...TOOLS_REGISTRY.map(tool => tool.slug),
]);
const rules = redirects.split(/\r?\n/).map(line => line.trim())
  .filter(line => line && !line.startsWith('#'))
  .map(line => line.split(/\s+/));

it('routes legacy tools directly to existing canonical pages without conflicting rules', () => {
  const sources = new Set(rules.map(([from]) => from));
  expect(sources.size).toBe(rules.length);
  for (const [from, to, status] of rules.filter(([from]) => /^\/tools(\/|$)/.test(from))) {
    expect(status, from).toBe('301');
    expect(paths.has(to), to).toBe(true);
    expect(sources.has(to), to).toBe(false);
    const paired = from.endsWith('/') ? from.slice(0, -1) : from + '/';
    expect(rules).toContainEqual([paired, to, status]);
  }
});

it.each([
  ['upside-down', 'upside-down-text-generator'],
  ['csv-json-converter', 'csv-to-json'],
  ['sort-lines', 'sort-alphabetically'],
  ['mirror-text', 'mirror-text-generator'],
  ['random-password', 'strong-password-generator'],
  ['instagram-fonts', 'instagram-fonts'],
])('preserves intent for /tools/%s', (alias, destination) => {
  expect(rules).toContainEqual(['/tools/' + alias, '/' + destination + '/', '301']);
});
