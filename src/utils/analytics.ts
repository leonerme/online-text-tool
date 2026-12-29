import { CORE_SITE_ROUTES, SITE_ORIGIN } from '../config/site';
import { TOOLS_BY_SLUG } from '../data/toolsRegistry';
import { normalizeCanonicalPath } from './documentMeta';

const conversionModes = new Set(['sentence', 'lower', 'upper', 'capitalized', 'alternating', 'title', 'inverse']);

// Only fixed action names and the canonical tool path are recorded.
// Never pass the user's text, uploaded files, generated output or clipboard data.
type ToolEvent = 'text_converted' | 'text_copied' | 'file_downloaded';

export function trackToolEvent(event: ToolEvent, mode?: string): void {
  if (typeof window === 'undefined' || window.location.origin !== SITE_ORIGIN) return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== 'function') return;
  try {
    const safePath = normalizeCanonicalPath(window.location.pathname);
    if (!TOOLS_BY_SLUG.has(safePath) && !CORE_SITE_ROUTES.some(route => route.path === safePath)) return;
    if (event === 'text_converted' && (!mode || !conversionModes.has(mode))) return;
    gtag('event', event, {
      tool_path: safePath,
      page_location: window.location.origin + safePath,
      ...(event === 'text_converted' ? { conversion_mode: mode } : {}),
    });
  } catch {
    // Analytics must never interrupt a tool action.
  }
}
