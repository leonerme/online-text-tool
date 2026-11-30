# Online Text Tool (`https://onlinetexttool.net`)

Privacy-first browser workspace featuring an instant **7-mode Case Converter** and **115 client-side utilities** across four categories (`Text Tools`, `Code & Data`, `Font Styles`, `Random Generators`). Everything executes locally inside browser memory without sending user text or documents to external servers.

## Tech Stack
- **Frontend**: React 19, TypeScript 5.7, Vite 6, React Router 7
- **SEO & Pre-rendering**: Static HTML pre-rendering (`scripts/prerender.mjs`) across all **123 routes** + `404.html` + `sitemap.xml`, canonical links, Open Graph / Twitter metadata, and `WebApplication` / `BreadcrumbList` / `FAQPage` JSON-LD schema
- **Tests**: Vitest 3 (`npm test`)

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Tests
```bash
npm test
npm run build
```
`npm run build` type-checks (`tsc -b`), builds client and SSR bundles, pre-renders all 123 static routes + `404.html`, and outputs `dist/` alongside `sitemap.xml`.

## Deploying to Cloudflare Pages (Free) via GitHub
1. Push this repository to GitHub (`main` branch).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select the GitHub repository and configure:
   - **Production branch**: `main`
   - **Framework preset**: `Vite` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. Under **Custom domains**, add `onlinetexttool.net` and `www.onlinetexttool.net` (Cloudflare configures apex DNS CNAME flattening & SSL automatically since the domain uses Cloudflare DNS).
4. Optional recommended redirect: in Cloudflare Dashboard → `onlinetexttool.net` → **Rules → Redirect Rules**, redirect `www.onlinetexttool.net/*` → `https://onlinetexttool.net/${1}` (HTTP `301`) to consolidate `www` traffic onto your apex canonical domain.
