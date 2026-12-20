# Changelog

## 1.2.0 — Claude artifact
- `npm run build:artifact` builds a relative-path bundle for hosting as a Claude artifact; `VITE_RESUME_URL` overrides the resume link (artifact build points to GitHub raw).
- README links to the live artifact.

## 1.1.0 — Personal projects
- New **Personal projects** section (nav: "Personal") with five public builds: TalentLens RAG Resume Screener, GenAI Everyday Apps, Agents From Scratch, ShopAssist AI 2.0, Plate & Pace.
- Card and case-study modal extracted into shared components (`ProjectCard`, `CaseStudyDialog`); cards link to GitHub, modals support an "Honest limitations" note.
- Deliberately excluded: forks, UpGrad course assignments, and repos without documentation.

## 1.0.0 — Forward Deployed Engineer & AI Solution Architect positioning

### Fixes
- Hero surname ("Bajpai") `.text-gradient` now always visible (solid accent base + explicit hex gradient enhancement); root cause was `hsl(var(--primary))` double-wrapping.
- Same double-wrap bug fixed in the hero grid background.
- All sections render in the DOM immediately; scroll animations never fully hide content (Ctrl+F and anchors work).
- Project cards open a case-study modal; non-interactive `↗` icons removed.
- No empty `<a href="">` or unnamed buttons (theme toggle always labelled).
- `<title>`, description, `og:*`, `twitter:*` updated; default Lovable `og:image` and `@lovable_dev` removed.

### Content
- Status pill, hero subheadline, About heading/copy, stats (13+, 44K+, 50+, 40–50%).
- Download Resume CTA (Hero + Contact), Kaggle added alongside LinkedIn/GitHub/Email.
- Skills reordered (AI/ML & Agentic first, AI4Tech second); MCP, RAG, FastAPI pills added.
- Experience subheadline; "JPMorgan Chase & Co." standardised.
- Education: IIIT Bangalore (GenAI Specialization, CGPA 3.73/4.0); HSC/SSC replaced by Certifications; achievement #1 updated.
- Contact subheadline, "Currently" card, footer role line.

### Tech
- Lean Vite + React + Tailwind v4 project (Supabase/MCP scaffolding removed, router and query client removed — single page).
