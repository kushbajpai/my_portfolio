import { skillGroups } from '@/data/skills';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from './Section';

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Toolkit"
      title="Skills & technologies"
      description="A pragmatic stack honed across agentic AI, enterprise backend, distributed systems, and search-grounded LLM workflows."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {skillGroups.map((group, idx) => (
          <Reveal
            key={group.title}
            delay={idx * 0.05}
            className="surface-card rounded-xl border border-border p-5 hover:border-primary/40 hover:-translate-y-0.5 transition-all"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-primary mb-4">{group.title}</h3>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
