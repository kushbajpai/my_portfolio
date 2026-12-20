import { useState } from 'react';
import { personalProjects, type ShowcaseProject } from '@/data/personalProjects';
import { CaseStudyDialog } from './CaseStudyDialog';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

export function PersonalProjects() {
  const [active, setActive] = useState<ShowcaseProject | null>(null);

  return (
    <Section
      id="personal-projects"
      eyebrow="Hands-on builds"
      title="Personal projects"
      description="Public builds where I practise the patterns I use in production: grounded retrieval, typed LLM outputs, tool-calling agents, and evals. Source is on GitHub."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {personalProjects.map((p, idx) => (
          <ProjectCard key={p.title} project={p} index={idx} onOpen={setActive} />
        ))}
      </div>
      <CaseStudyDialog project={active} onClose={() => setActive(null)} />
    </Section>
  );
}
