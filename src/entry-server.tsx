import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppRoutes } from './App';
import { CORE_SITE_ROUTES, SITE_ORIGIN } from './config/site';
import { TOOLS_BY_SLUG, TOOLS_REGISTRY } from './data/toolsRegistry';
import { TOOL_SEO_DETAILS } from './data/toolSeoData';
import { buildStructuredData, normalizeCanonicalPath } from './utils/documentMeta';

export interface PrerenderRouteMeta {
  path: string;
  canonicalUrl: string;
  title: string;
  description: string;
  keywords: string[];
  jsonLd: Record<string, unknown>;
  priority: string;
  changefreq: 'weekly' | 'monthly';
}

export function getAllPrerenderRoutes(): PrerenderRouteMeta[] {
  const core: PrerenderRouteMeta[] = CORE_SITE_ROUTES.map((route) => {
    const normalizedPath = normalizeCanonicalPath(route.path);
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
    return {
      path: normalizedPath,
      canonicalUrl,
      title: route.title,
      description: route.description,
      keywords: [
        'online text tool',
        'case converter',
        'text formatting',
        'code formatter',
        'unicode font generator',
      ],
      jsonLd: buildStructuredData({
        canonicalUrl,
        normalizedPath,
        title: route.title,
        description: route.description,
      }),
      priority: route.priority,
      changefreq: route.changefreq,
    };
  });

  const tools: PrerenderRouteMeta[] = TOOLS_REGISTRY.map((tool) => {
    const seo = TOOL_SEO_DETAILS[tool.id];
    const normalizedPath = normalizeCanonicalPath(tool.slug);
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
    const title = seo?.seoTitle ?? `${tool.name} — Online Text Tool`;
    const description = seo?.metaDescription ?? tool.description;
    const keywords = seo?.keywords ?? tool.keywords;
    return {
      path: normalizedPath,
      canonicalUrl,
      title,
      description,
      keywords,
      jsonLd: buildStructuredData({
        canonicalUrl,
        normalizedPath,
        title,
        description,
        tool,
        seo,
      }),
      priority: tool.isNew ? '0.85' : '0.8',
      changefreq: 'monthly',
    };
  });

  return [...core, ...tools];
}

export function renderRouteHtml(pathname: string): { appHtml: string; meta: PrerenderRouteMeta } {
  const normalizedPath = normalizeCanonicalPath(pathname);
  const routes = getAllPrerenderRoutes();
  const matched =
    routes.find((r) => r.path === normalizedPath) ??
    (() => {
      const tool = TOOLS_BY_SLUG.get(normalizedPath);
      return routes.find((r) => tool && r.path === tool.slug) ?? routes[0];
    })();

  const appHtml = renderToString(
    <AppProvider>
      <StaticRouter location={pathname}>
        <AppRoutes />
      </StaticRouter>
    </AppProvider>
  );

  return { appHtml, meta: matched };
}
