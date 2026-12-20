# Customization guide

All content is data-driven — edit `src/data/*.ts`, save, and the dev server hot-reloads.

## Update text, links and stats
`src/data/profile.ts` — status pill, hero subheadline, About title/paragraphs, the four stat cards, email/phone/socials, contact subheadline and "Currently" card, footer role line.

## Skills
`src/data/skills.ts` — an ordered array of `{ title, items[] }`. The first entry is shown first. Add a pill by appending to `items`.

## Experience
`src/data/experience.ts` — `experienceSubheadline` plus an array of roles (`role, company, location, period, projects, bullets, stack`).

## Projects & case studies
`src/data/projects.ts` — each project has a card (`title, company, domain, description, highlights, stack`) and a `caseStudy`:

```ts
caseStudy: {
  context: '...',
  role: '...',
  architecture: ['...', '...'],
  metrics: [{ value: '40%', label: 'reduction in email processing time' }],
  links: [{ label: 'GitHub', href: 'https://github.com/kushbajpai/...' }], // optional, public work only
}
```
If `links` is omitted, the modal shows a "confidential enterprise system" note. Only add metrics you can stand behind.

## Personal projects
`src/data/personalProjects.ts` — same shape as enterprise projects plus `repoUrl` (GitHub link on the card) and an optional `caseStudy.limitations` note. Take facts and numbers from each repo's README; leave out forks, course assignments and undocumented repos.

## Education, certifications, achievements
`src/data/education.ts`.

## Resume PDF
Replace `public/Kushagra_Bajpai_Resume.pdf` (keep the filename) — the Hero and Contact buttons link to `/Kushagra_Bajpai_Resume.pdf`.

## SEO / metadata
`index.html` — `<title>`, `description`, `og:*`, `twitter:*`, JSON-LD. To add a social-share image, add `public/og-image.png` and:
```html
<meta property="og:image" content="https://YOUR-DOMAIN/og-image.png" />
<meta name="twitter:card" content="summary_large_image" />
```

## Theme / colours
`src/index.css` — `:root` (light) and `.dark` tokens. Tokens are full `hsl(...)` values: use `var(--primary)` directly and **never** wrap them in another `hsl()`. The hero surname colours are `--name-accent*` (hex).
