# Deployment guide

The site is a static single-page app: `npm run build` produces `dist/`.

## Lovable (current host)
Publish from the Lovable editor (Publish button). If you use GitHub sync, see [LOVABLE_SYNC.md](LOVABLE_SYNC.md).

## Vercel
1. Import `kushbajpai/my_portfolio` at vercel.com/new.
2. Framework preset **Vite**; build `npm run build`; output `dist`. Deploy.

## Netlify
Build command `npm run build`, publish directory `dist`.

## GitHub Pages
1. In `vite.config.ts` set `base: '/my_portfolio/'` (omit for a custom domain).
2. Build, then publish `dist/` (e.g. with the `actions/deploy-pages` workflow or the `gh-pages` package).

## Custom domain
Add the domain in your host's dashboard and update DNS as instructed. Then optionally add `og:url` and `og:image` (absolute URLs) in `index.html`.

## Pre-release checklist
- [ ] `npm run build` passes
- [ ] Resume PDF is current (`public/Kushagra_Bajpai_Resume.pdf`)
- [ ] Links: LinkedIn, GitHub, Kaggle, email
- [ ] Light/dark and mobile checked
