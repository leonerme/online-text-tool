export const SITE_ORIGIN = 'https://onlinetexttool.net';
export const SITE_NAME = 'Online Text Tool';
export const SITE_TAGLINE = 'Instant Case Converter & 115 Text, Code & Font Utilities';
export const SITE_DEFAULT_TITLE = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const SITE_DEFAULT_DESCRIPTION =
  'Transform capitalization, clean messy drafts, format code, generate Unicode fonts, build QR codes, and compare text privately in your browser on Online Text Tool.';
export const SITE_OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;
export const SITE_CONTACT_EMAIL = 'support@onlinetexttool.net';
export const EXTENSION_PRIVACY_PATH = '/extension-privacy-policy/';
export const EXTENSION_PRIVACY_TITLE = 'Chrome Extension Privacy Policy';
export const EXTENSION_PRIVACY_DESCRIPTION =
  'How the Online Text Tool Chrome extension handles selected text, clipboard contents and settings on your device.';

export const CORE_SITE_ROUTES: Array<{
  path: string;
  title: string;
  description: string;
  priority: string;
  changefreq: 'weekly' | 'monthly';
}> = [
  {
    path: '/',
    title: SITE_DEFAULT_TITLE,
    description: SITE_DEFAULT_DESCRIPTION,
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/online-text-tools/',
    title: 'All 115 Text, Code & Font Tools — Online Text Tool',
    description:
      'Browse every browser-based text editor, code formatter, Unicode font generator, and random generator in Online Text Tool.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/online-notepad/',
    title: 'Online Notepad — Auto-Saving Browser Scratchpad — Online Text Tool',
    description: 'A fast plain-text scratchpad that saves your notes locally inside your browser.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/sitemap/',
    title: 'Site Map — Online Text Tool',
    description: 'Full directory of Online Text Tool pages and all 115 specialized utilities.',
    priority: '0.6',
    changefreq: 'weekly',
  },
  {
    path: '/apps/',
    title: 'Workspace Guide & Keyboard Shortcuts — Online Text Tool',
    description: 'Tips for getting the most out of Online Text Tool across desktop and mobile browsers.',
    priority: '0.5',
    changefreq: 'monthly',
  },
  {
    path: '/about/',
    title: 'About Online Text Tool',
    description:
      'An independent, privacy-first suite of 115 writing, formatting, developer, Unicode font, and generator utilities on onlinetexttool.net.',
    priority: '0.5',
    changefreq: 'monthly',
  },
  {
    path: '/privacy/',
    title: 'Privacy Policy — Online Text Tool',
    description:
      'How Online Text Tool (onlinetexttool.net) handles text inputs, local file conversions, and browser storage.',
    priority: '0.4',
    changefreq: 'monthly',
  },
  {
    path: EXTENSION_PRIVACY_PATH,
    title: `${EXTENSION_PRIVACY_TITLE} — ${SITE_NAME}`,
    description: EXTENSION_PRIVACY_DESCRIPTION,
    priority: '0.4',
    changefreq: 'monthly',
  },
  {
    path: '/terms/',
    title: 'Terms of Service — Online Text Tool',
    description: 'Terms and usage guidelines for Online Text Tool utilities on onlinetexttool.net.',
    priority: '0.4',
    changefreq: 'monthly',
  },
];
