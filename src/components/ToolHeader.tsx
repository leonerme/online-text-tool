import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ToolMeta } from '../data/toolsRegistry';
import { TOOL_SEO_DETAILS } from '../data/toolSeoData';
import { CORE_SITE_ROUTES } from '../config/site';
import { normalizeCanonicalPath, usePageMeta } from '../utils/documentMeta';

export const ToolHeader: React.FC<{
  tool?: ToolMeta;
  title?: string;
  description?: string;
  category?: string;
}> = ({ tool, title, description, category }) => {
  const seo = tool ? TOOL_SEO_DETAILS[tool.id] : undefined;
  const finalTitle = title ?? tool?.name ?? 'Tool';
  const finalDesc = description ?? seo?.introCopy ?? tool?.description ?? '';
  const finalCategory = category ?? tool?.category;
  // Match the prerendered metadata on resource pages after client navigation.
  const { pathname } = useLocation();
  const core = tool ? undefined : CORE_SITE_ROUTES.find(route => route.path === normalizeCanonicalPath(pathname));
  const metaTitle = seo?.seoTitle ?? core?.title ?? `${finalTitle} — Online Text Tool`;
  const metaDesc = seo?.metaDescription ?? core?.description ?? (description || tool?.description || undefined);
  const metaKeywords = seo?.keywords ?? tool?.keywords;

  usePageMeta(metaTitle, metaDesc, metaKeywords, { tool, seo });

  return (
    <div className="hero">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={14} />
        {finalCategory && (
          <>
            <Link to={`/online-text-tools/?category=${encodeURIComponent(finalCategory)}`}>
              {finalCategory}
            </Link>
            <ChevronRight size={14} />
          </>
        )}
        <span aria-current="page">{finalTitle}</span>
      </nav>
      <h1>{finalTitle}</h1>
      {finalDesc && <p className="hero-desc">{finalDesc}</p>}
    </div>
  );
};
