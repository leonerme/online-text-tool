import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { ToolMeta } from '../data/toolsRegistry';
import type { ToolSeoDetail } from '../data/toolSeoData';
import {
  SITE_DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_ORIGIN,
} from '../config/site';

export interface PageMetaOptions {
  pathname?: string;
  tool?: ToolMeta;
  seo?: ToolSeoDetail;
  noIndex?: boolean;
}

export function normalizeCanonicalPath(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0] || '/';
  if (clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function buildStructuredData({
  canonicalUrl,
  normalizedPath,
  title,
  description,
  tool,
  seo,
}: {
  canonicalUrl: string;
  normalizedPath: string;
  title: string;
  description: string;
  tool?: ToolMeta;
  seo?: ToolSeoDetail;
}): Record<string, unknown> {
  if (tool) {
    const graph: Array<Record<string, unknown>> = [
      {
        '@type': 'WebApplication',
        name: tool.name,
        url: canonicalUrl,
        description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        browserRequirements: 'Requires JavaScript',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: `${SITE_ORIGIN}/`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_ORIGIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: tool.category,
            item: `${SITE_ORIGIN}/online-text-tools/?category=${encodeURIComponent(tool.category)}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tool.name,
            item: canonicalUrl,
          },
        ],
      },
    ];

    if (seo?.faqs && seo.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: seo.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      });
    }

    return {
      '@context': 'https://schema.org',
      '@graph': graph,
    };
  }

  if (normalizedPath === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: `${SITE_ORIGIN}/`,
          description,
          potentialAction: {
            '@type': 'SearchAction',
            target: `${SITE_ORIGIN}/online-text-tools/?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        },
        {
          '@type': 'WebApplication',
          name: `${SITE_NAME} Case Converter`,
          url: `${SITE_ORIGIN}/`,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Any (Web Browser)',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
      ],
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    url: canonicalUrl,
    description,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
    },
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string): void {
  const el = document.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function upsertCanonicalLink(href: string): void {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(data: Record<string, unknown>): void {
  const id = 'ott-structured-data';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function usePageMeta(
  title: string,
  description?: string,
  keywords?: string[],
  options?: PageMetaOptions
): void {
  const location = useLocation();
  const rawPath = options?.pathname ?? location.pathname;
  const normalizedPath = normalizeCanonicalPath(rawPath);
  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
  const resolvedDesc = description || SITE_DEFAULT_DESCRIPTION;
  const keywordsKey = keywords?.join(', ') ?? '';
  const noIndex = Boolean(options?.noIndex);
  const tool = options?.tool;
  const seo = options?.seo;

  useEffect(() => {
    document.title = title;
    upsertCanonicalLink(canonicalUrl);

    upsertMeta('name', 'description', resolvedDesc);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', resolvedDesc);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', SITE_OG_IMAGE);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', resolvedDesc);
    upsertMeta('name', 'twitter:image', SITE_OG_IMAGE);

    if (keywordsKey) {
      upsertMeta('name', 'keywords', keywordsKey);
    } else {
      removeMeta('name', 'keywords');
    }

    if (noIndex) {
      upsertMeta('name', 'robots', 'noindex, nofollow');
    } else {
      removeMeta('name', 'robots');
    }

    upsertJsonLd(
      buildStructuredData({
        canonicalUrl,
        normalizedPath,
        title,
        description: resolvedDesc,
        tool,
        seo,
      })
    );
  }, [title, resolvedDesc, keywordsKey, canonicalUrl, normalizedPath, noIndex, tool, seo]);
}
