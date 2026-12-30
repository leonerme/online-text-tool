import { TOOLS_REGISTRY } from '../data/toolsRegistry';

export const SITE_ORIGIN = 'https://onlinetexttool.net';
export const SITE_NAME = 'Online Text Tool';
export const SITE_TAGLINE = 'Case Converter Online – 7 Text Case Options';
export const SITE_DEFAULT_TITLE = `${SITE_TAGLINE} | ${SITE_NAME}`;
export const SITE_DEFAULT_DESCRIPTION =
  'Switch between uppercase, lowercase, sentence case, title case and three other styles. Check word and character counts, then copy or download your text.';
export const SITE_OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;
export const SITE_CONTACT_EMAIL = 'support@onlinetexttool.net';
export const CHROME_STORE_URL =
  'https://chromewebstore.google.com/detail/online-text-tool-%C2%B7-change/pgpfblogpbligaeklcdnogedlhmnjhla';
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
    title: `All ${TOOLS_REGISTRY.length} Text, Code & Font Tools — Online Text Tool`,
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
    description: `Full directory of Online Text Tool pages and all ${TOOLS_REGISTRY.length} specialized utilities.`,
    priority: '0.6',
    changefreq: 'weekly',
  },
  {
    path: '/apps/',
    title: 'Workspace Guide & Keyboard Shortcuts — Online Text Tool',
    description: 'Compare spreadsheet columns, check an APA reference and review XML changes. Learn the workspace shortcuts and how to use the Chrome extension.',
    priority: '0.5',
    changefreq: 'monthly',
  },
  {
    path: '/about/',
    title: 'About Online Text Tool',
    description:
      `An independent, privacy-first suite of ${TOOLS_REGISTRY.length} writing, formatting, developer, Unicode font, and generator utilities on onlinetexttool.net.`,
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
