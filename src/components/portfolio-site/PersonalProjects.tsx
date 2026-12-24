import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { personalProjects, projectFilters, type PersonalProject, type ShowcaseProject } from '@/data/personalProjects';
import { CaseStudyDialog } from './CaseStudyDialog';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

export function PersonalProjects() {
  const [active, setActive] = useState<ShowcaseProject | null>(null);
  const [filter, setFilter] = useState<PersonalProject['category'] | 'all'>('all');
  const shown = personalProjects.filter((p) => filter === 'all' || p.category === filter);

  return (
    <Section
      id="personal-projects"
      title="Personal projects"
      description="Public builds where I practise the patterns I use at work: grounded retrieval, typed LLM outputs, tool-calling agents and evals."
    >
      <div className="mb-6 flex flex-wrap gap-3" role="group" aria-label="Filter projects">
        {projectFilters.map((f) => (
          <Button
            key={f.id}
            size="lg"
            variant={filter === f.id ? 'default' : 'outline'}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className="rounded-full px-5"
          >
            {f.label}
          </Button>
        ))}
      </div>
      <div className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProjectCard key={p.title} project={p} onOpen={setActive} />
        ))}
      </div>
      <CaseStudyDialog project={active} onClose={() => setActive(null)} />
    </Section>
  );
}
