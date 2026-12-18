import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSeoHead(meta) {
  const safeTitle = escapeHtmlText(meta.title);
  const safeAttrTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeKeywords = escapeHtmlAttr((meta.keywords || []).join(', '));
  const safeCanonical = escapeHtmlAttr(meta.canonicalUrl);
  const safeJsonLd = JSON.stringify(meta.jsonLd).replace(/<\/script/gi, '<\\/script');

  return [
    `<title>${safeTitle}</title>`,
    `    <meta name="description" content="${safeDesc}" />`,
    safeKeywords ? `    <meta name="keywords" content="${safeKeywords}" />` : null,
    `    <link rel="canonical" href="${safeCanonical}" />`,
    `    <meta property="og:title" content="${safeAttrTitle}" />`,
    `    <meta property="og:description" content="${safeDesc}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:url" content="${safeCanonical}" />`,
    `    <meta property="og:site_name" content="Online Text Tool" />`,
    `    <meta property="og:image" content="https://onlinetexttool.net/og-image.png" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${safeAttrTitle}" />`,
    `    <meta name="twitter:description" content="${safeDesc}" />`,
    `    <meta name="twitter:image" content="https://onlinetexttool.net/og-image.png" />`,
    `    <script id="ott-structured-data" type="application/ld+json">${safeJsonLd}</script>`,
  ]
    .filter(Boolean)
    .join('\n');
}

function buildSitemapXml(routes) {
  const entries = routes
    .map(
      (r) => `  <url>
    <loc>${escapeHtmlText(r.canonicalUrl)}</loc>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

async function findEntryServerFile(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isFile() && /^entry-server.*\.(mjs|js)$/.test(entry.name)) {
      return full;
    }
  }
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const nested = await findEntryServerFile(path.join(dir, entry.name));
      if (nested) return nested;
    }
  }
  return null;
}

async function main() {
  const templateHtml = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');
  const entryPath = await findEntryServerFile(SSR_DIR);
  if (!entryPath) {
    throw new Error(`Could not find built SSR bundle in ${SSR_DIR}`);
  }

  const ssrModule = await import(pathToFileURL(entryPath).href);
  const routes = ssrModule.getAllPrerenderRoutes();

  const headRegex = /<!--ott-seo-head-->[\s\S]*?<!--\/ott-seo-head-->/;
  if (!headRegex.test(templateHtml)) {
    throw new Error('Missing <!--ott-seo-head--> markers inside dist/index.html');
  }
  if (!templateHtml.includes('<!--app-html-->')) {
    throw new Error('Missing <!--app-html--> marker inside dist/index.html');
  }

  for (const route of routes) {
    const { appHtml } = ssrModule.renderRouteHtml(route.path);
    const seoHead = buildSeoHead(route);

    const renderedHtml = templateHtml
      .replace(headRegex, seoHead)
      .replace('<!--app-html-->', appHtml);

    const relativeOut =
      route.path === '/'
        ? 'index.html'
        : path.join(route.path.replace(/^\/|\/$/g, ''), 'index.html');

    const fullOutPath = path.join(DIST_DIR, relativeOut);
    await fs.mkdir(path.dirname(fullOutPath), { recursive: true });
    await fs.writeFile(fullOutPath, renderedHtml, 'utf8');
  }

  const canonicalUrls = routes.map((route) => route.canonicalUrl);
  if (new Set(canonicalUrls).size !== canonicalUrls.length) {
    throw new Error('Duplicate canonical URL in prerender routes');
  }
  for (const route of routes) {
    if (route.canonicalUrl !== `https://onlinetexttool.net${route.path}`) {
      throw new Error(`Inconsistent canonical for ${route.path}`);
    }
  }
  const sitemapXml = buildSitemapXml(routes);
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  // Render static 404.html with noindex for clean HTTP 404 responses on Cloudflare/Vercel/GitHub Pages/Netlify
  const { appHtml: notFoundHtml } = ssrModule.renderRouteHtml('/__not_found__');
  const notFoundHead = [
    `<title>Page Not Found — Online Text Tool</title>`,
    `    <meta name="robots" content="noindex, nofollow" />`,
    `    <meta name="description" content="The requested page could not be found on Online Text Tool." />`,
  ].join('\n');
  await fs.writeFile(
    path.join(DIST_DIR, '404.html'),
    templateHtml.replace(headRegex, notFoundHead).replace('<!--app-html-->', notFoundHtml),
    'utf8'
  );

  await fs.rm(SSR_DIR, { recursive: true, force: true });
  console.log(
    `Pre-rendered ${routes.length} routes + 404.html + generated sitemap.xml for onlinetexttool.net`
  );
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
