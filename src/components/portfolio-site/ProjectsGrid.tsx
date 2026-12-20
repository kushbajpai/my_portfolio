import { useState } from 'react';
import { showcaseProjects, type ShowcaseProject } from '@/data/projects';
import { CaseStudyDialog } from './CaseStudyDialog';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

export function ProjectsGrid() {
  const [active, setActive] = useState<ShowcaseProject | null>(null);

  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects"
      description="Enterprise-scale platforms I've designed, led, or contributed to. Most live behind corporate firewalls — open a card for the architecture case study."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {showcaseProjects.map((p, idx) => (
          <ProjectCard key={p.title} project={p} index={idx} onOpen={setActive} />
        ))}
      </div>
      <CaseStudyDialog project={active} onClose={() => setActive(null)} />
    </Section>
  );
}
