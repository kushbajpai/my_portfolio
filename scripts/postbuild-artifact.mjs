// Post-processes dist-artifact/ so it can be published as a Claude artifact:
//  - drops the resume PDF (artifacts cannot embed PDFs; the button links to GitHub instead)
//  - adds the <meta name="claude:search"> tag artifacts require, right after <title>
import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'dist-artifact';
const pdf = join(dir, 'Kushagra_Bajpai_Resume.pdf');
if (existsSync(pdf)) rmSync(pdf);

const file = join(dir, 'index.html');
let html = readFileSync(file, 'utf8');
const meta =
  '<meta name="claude:search" content="A personal portfolio website for a forward deployed engineer and AI solution architect. Step through an illustrated email automation pipeline, open architecture case studies for enterprise and personal projects, filter projects, see experience, skills and education, and draft a message. Dark slate with cyan, plus a light mode. Also a developer portfolio or resume site." />';
if (!html.includes('claude:search')) {
  html = html.replace(/(<title>[\s\S]*?<\/title>)/, `$1\n    ${meta}`);
}
writeFileSync(file, html);
console.log('artifact bundle ready in', dir);
