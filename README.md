# Kushagra Bajpai — Portfolio

Personal portfolio for **Kushagra Bajpai — Software Engineering Lead, production AI & enterprise systems** (13+ years, FinTech & banking).

Built with **React 18 · TypeScript · Vite · Tailwind CSS v4 · Radix UI**. Originally scaffolded in [Lovable](https://lovable.dev/projects/6634b09c-fe1f-4d41-9270-1559a47b653e); this repository is the clean, self-contained source you can run anywhere.

## Live demo

**[▶ Open the portfolio as a Claude artifact](https://claude.ai/artifact/QsDM2kZdrMEANGPNZqdead)** — the full site, running in Claude with nothing to install. (Visible to people the artifact is shared with in Claude.)

Rebuild/update it from this repo: `npm run build:artifact`, then publish the contents of `dist-artifact/` (see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md#claude-artifact)).

## Quick start

Requires **Node.js 18+** (tested on Node 22).

```bash
git clone https://github.com/kushbajpai/my_portfolio.git
cd my_portfolio
npm install
npm run dev        # http://localhost:8080
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload (port 8080) |
| `npm run build` | Type-check + production build into `dist/` |
| `npm run build:artifact` | Build the Claude-artifact bundle into `dist-artifact/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript check only |

## Project structure

```
public/
  Kushagra_Bajpai_Resume.pdf   ← "Download Resume" target (replace to update)
  favicon.svg, robots.txt
src/
  data/                        ← ALL site content lives here (edit these, not the components)
    profile.ts                 hero, about, key figures, socials, contact, footer copy
    pipeline.ts                hero email-pipeline walkthrough
    skills.ts                  skill groups (order = display order)
    experience.ts              timeline + subheadline
    projects.ts                enterprise project cards + case-study modal content
    personalProjects.ts        personal/public GitHub projects (same shape + repoUrl)
    education.ts               education, certifications, achievements
  components/
    portfolio-site/            Hero, PipelineDemo, Stats, ProjectsGrid, ContactForm, ...
    layout/                    Header, Footer, ThemeToggle
    ui/                        button, dialog, Disclosure (tap-to-open row), KaggleIcon
  index.css                    design tokens (light/dark) and utilities
index.html                     <title>, description, Open Graph / Twitter meta, JSON-LD
docs/                          guides (see below)
```

## Guides

- [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md) — update copy, skills, projects, resume, colours
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Lovable, Vercel, Netlify, GitHub Pages
- [docs/LOVABLE_SYNC.md](docs/LOVABLE_SYNC.md) — keep the Lovable app and this repo in sync
- [docs/CHANGELOG.md](docs/CHANGELOG.md) — what changed in the positioning update

## Design notes

- **The hero shows the work.** A five-step walkthrough of an email-automation pipeline, with an invented message.
- **Nothing waits for a scroll.** Every section is in the DOM and fully visible on load. Long details sit in native `<details>` rows.
- **The contact form has no backend.** It prepares a `mailto:` link for the visitor to send.
- **Projects open an architecture case-study modal** (context, role, architecture highlights, metrics, links). Only metrics that appear on the resume are shown; confidential enterprise work shows a note instead of links.
- **SEO** is static in `index.html` (no JS needed for crawlers). No default Lovable `og:image` or `@lovable_dev` tag.
- Accessible by default: skip link, labelled icon links/buttons, focus rings, `prefers-reduced-motion`.

## Testing checklist

1. `npm run dev` and open http://localhost:8080.
2. Toggle light/dark and check both on desktop and a narrow (mobile) viewport. Step through the hero walkthrough.
3. Click each nav link; use Ctrl+F for text from every section (e.g. "Elasticsearch", "Certifications").
4. Open a project card → case-study modal; close with Esc, the X, or by clicking outside.
5. "Download Resume" (hero + contact) opens `/Kushagra_Bajpai_Resume.pdf` in a new tab.
6. `npm run build && npm run preview` for a production check.

## License

© Kushagra Bajpai. All rights reserved.
