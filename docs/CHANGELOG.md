# Changelog

## Unreleased
- Employer names in a row under the hero (`profile.employers`).
- New section after the key figures: four focus areas that open the matching case studies (`src/data/focusAreas.ts`).
- New Guides section linking to the agent lessons and ML guides on GitHub (`src/data/guides.ts`).
- The header uses the menu button below 1024px, to fit the extra link.

## 2.0.0 — Redesign
- New hero: greeting, one-line headline, and a tappable email-pipeline walkthrough (`src/data/pipeline.ts`; the message is invented).
- Key figures sit directly under the hero. About is shorter and takes an optional photo (`profile.photoUrl`).
- Work comes before experience. Three enterprise projects get full cards; the rest, and older roles, open on tap.
- Personal projects can be filtered by category and link to a live app where there is one.
- Contact form prepares an email (no backend; nothing is sent by the site).
- Dark by default; the toggle switches to light. Case studies keep all previous content and now list the highlights.
- Claims tightened after a resume review: one 40% figure (the 40–50% range is gone), "operations staff hours" instead of "engineering hours", introduced as "Applied AI Engineer & AI Solution Architect" with no target roles or "open to" lines (job entries keep the job title), skill groups link to projects that use them. Skills with no supporting work or project on the site are not listed: AWS, Azure, Kubernetes, Kafka, MQ, Splunk, OpenTelemetry, distributed tracing, MongoDB, DB2, Greenplum, Redux. Add them back with the work that shows them.
- New personal project: Portfolio MCP Server, described as added using Lovable. Unmeasured accuracy and hallucination claims removed.
- Resume PDF replaced with the reviewed version.
- Removed scroll animations and the `framer-motion` dependency.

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
