import { useState } from 'react';
import { focusAreas } from '@/data/focusAreas';
import { personalProjects } from '@/data/personalProjects';
import { showcaseProjects, type ShowcaseProject } from '@/data/projects';
import { CaseStudyDialog } from './CaseStudyDialog';
import { Section } from './Section';

const allProjects: ShowcaseProject[] = [...showcaseProjects, ...personalProjects];

export function FocusAreas() {
  const [active, setActive] = useState<ShowcaseProject | null>(null);

  return (
    <Section id="focus" title="Where I can help" description="Pick an area and open the work behind it.">
      <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
        {focusAreas.map((area) => (
          <div key={area.title} className="border-t-2 border-primary pt-4">
            <h3 className="text-2xl font-semibold">{area.title}</h3>
            <p className="mt-2 max-w-[48ch] text-muted-foreground">{area.description}</p>
            <ul className="mt-2 flex flex-wrap gap-x-5">
              {allProjects
                .filter((p) => area.projects.includes(p.title))
                .map((p) => (
                  <li key={p.title}>
                    <button
                      type="button"
                      onClick={() => setActive(p)}
                      className="min-h-11 cursor-pointer font-semibold text-primary underline underline-offset-4"
                    >
                      {p.title.split(' — ')[0]}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      <CaseStudyDialog project={active} onClose={() => setActive(null)} />
    </Section>
  );
}
