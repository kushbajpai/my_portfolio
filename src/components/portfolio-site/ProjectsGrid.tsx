import { useState } from 'react';
import { Disclosure } from '@/components/ui/Disclosure';
import { showcaseProjects, type ShowcaseProject } from '@/data/projects';
import { CaseStudyDialog } from './CaseStudyDialog';
import { CaseStudyButton, ProjectCard } from './ProjectCard';
import { Section } from './Section';

/** The first few projects get full cards; the rest are rows that open on tap. */
const FEATURED = 3;

export function ProjectsGrid() {
  const [active, setActive] = useState<ShowcaseProject | null>(null);

  return (
    <Section
      id="projects"
      band
      title="Work in production"
      description="Most of this lives behind corporate firewalls, so open a case study for the architecture."
    >
      <div className="grid gap-4.5 lg:grid-cols-3">
        {showcaseProjects.slice(0, FEATURED).map((p) => (
          <ProjectCard key={p.title} project={p} onOpen={setActive} />
        ))}
      </div>
      <div className="mt-7">
        {showcaseProjects.slice(FEATURED).map((p) => (
          <Disclosure key={p.title} title={p.title} meta={p.company}>
            <p className="max-w-[62ch] text-muted-foreground">{p.description}</p>
            <CaseStudyButton project={p} onOpen={setActive} />
          </Disclosure>
        ))}
      </div>
      <CaseStudyDialog project={active} onClose={() => setActive(null)} />
    </Section>
  );
}
