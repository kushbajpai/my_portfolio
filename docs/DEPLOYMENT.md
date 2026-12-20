# Deployment guide

The site is a static single-page app: `npm run build` produces `dist/`.

## Lovable (current host)
Publish from the Lovable editor (Publish button). If you use GitHub sync, see [LOVABLE_SYNC.md](LOVABLE_SYNC.md).

## Claude artifact
The site is also hosted as a Claude artifact: https://claude.ai/artifact/QsDM2kZdrMEANGPNZqdead

```bash
npm run build:artifact    # relative-path build in dist-artifact/, resume PDF removed, claude:search meta added
```
Then publish the files in `dist-artifact/` (`index.html`, `assets/*`, `favicon.svg`) as the artifact. Notes:
- Artifacts can't embed or download PDFs, so `.env.artifact` points **Download Resume** at the GitHub raw URL.
- A new artifact is private to its owner; share it from its page on claude.ai so others (and the README link) can open it.
- `mailto:` links may not open inside the artifact frame; the email address is also shown as text in the Contact section.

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
