# Customization guide

All content is data-driven — edit `src/data/*.ts`, save, and the dev server hot-reloads.

## Update text, links and stats
`src/data/profile.ts` — greeting, headline, hero subheadline, About title/paragraphs, the four key figures, email/phone/socials, contact subheadline and current-role text, footer role line.

**Photo:** add an image to `public/` and set `photoUrl: './your-photo.jpg'`. The KB monogram shows while it is empty.

## Hero walkthrough
`src/data/pipeline.ts` — the sample message and the five steps. Keep the message invented; never paste a real one.

## Skills
`src/data/skills.ts` — an ordered array of `{ title, items[] }`. Add a skill by appending to `items`. `usedIn` lists project titles that show the group in use.

## Experience
`src/data/experience.ts` — `experienceSubheadline` plus an array of roles (`role, company, location, period, projects, bullets, stack`). `careerSpans` drives the timeline bar.

## Projects & case studies
The first three projects get full cards; the rest are rows. The first entry in `metrics` is the figure shown on the card.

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
`src/data/personalProjects.ts` — same shape as enterprise projects plus `category` (used by the filter), `repoUrl` (GitHub link on the card) and an optional `caseStudy.limitations` note. Take facts and numbers from each repo's README; leave out forks, course assignments and undocumented repos.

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
`src/index.css` — `:root` (light) and `.dark` tokens. Tokens are full `hsl(...)` values: use `var(--primary)` directly and **never** wrap them in another `hsl()`. `--band` is the alternate section background and `--tint` the soft accent fill.
