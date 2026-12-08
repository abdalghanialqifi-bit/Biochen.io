# Biochen (Astro)

Computer science education platform (dark identity by default, light mode available). Astro only, no UI framework, no runtime dependencies besides `astro`.

## Run (Windows PowerShell)
```powershell
cd biochen-astro
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs ./dist
npm run preview
```
Requires Node 18.20.8+ (20 or 22 recommended).

## Where things live
- `src/data/*` topics, courses, lessons, videos, plans, FAQ, site settings
- `src/content/articles`, `src/content/blog` Markdown content collections
- `src/components/{ui,global,edu,platform}` reusable components
- `src/styles/global.css` design tokens (light/dark) and shared styles
- `src/scripts/site.ts` theme, language, menu, forms, quiz, code workspace
- `docs/ADDING-CONTENT.md` how to add topics, courses, lessons, articles, videos, and use the code workspace
- `/design-system` internal component reference (noindex)

## Honest status
- Payment, accounts, certificates issuing: not implemented (UI only, checkout disabled).
- Code workspace: display/edit only; no code runs until you connect your own sandboxed runner.
- Language control: Google Website Translator (machine translation); needs internet in the browser.
- Forms: show a "not connected" notice until endpoints are set in `src/data/site.ts`.
- Privacy and Terms pages are drafts needing legal review.
- Set your real domain in `astro.config.mjs`, `src/data/site.ts` and `public/robots.txt`.

## Publishing (works on laptop, tablet and phone)
`npm run build` produces a static site in `dist/` that is responsive from phones to wide desktops. Upload `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages) or connect your Git repository and set the build command to `npm run build` and the output folder to `dist`. Before publishing set your real domain in `astro.config.mjs`, `src/data/site.ts` and `public/robots.txt`.

## Logo
The logo is `public/logo.png` (transparent PNG) and the browser icon is `public/favicon.png`. Replace these files to change them.

## Logo
`public/logo.png` (for light theme / transparent) and `public/logo-dark.png` (same artwork, navy ink turned near-white for dark backgrounds; blue gradient unchanged). The swoosh above the B was removed on purpose. `public/favicon.png` is the face icon only.
