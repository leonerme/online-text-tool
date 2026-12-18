// Only fixed action names and the canonical tool path are recorded.
// Never pass the user's text, uploaded files, generated output or clipboard data.
type ToolEvent = 'text_converted' | 'text_copied' | 'file_downloaded';

export function trackToolEvent(event: ToolEvent, mode?: string): void {
  if (typeof window === 'undefined') return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== 'function') return;
  try {
    const path = window.location.pathname;
    const safePath = /^\/(?:[a-z0-9-]+\/?)*$/.test(path) ? path : '/';
    gtag('event', event, {
      tool_path: safePath,
      page_location: window.location.origin + safePath,
      ...(mode ? { conversion_mode: mode } : {}),
    });
  } catch {
    // Analytics must never interrupt a tool action.
  }
}
