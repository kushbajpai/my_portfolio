import { skillGroups } from '@/data/skills';
import { Section } from './Section';

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl>
        {skillGroups.map((g) => (
          <div key={g.title} className="grid gap-x-8 gap-y-1 border-t border-border py-4 md:grid-cols-[260px_1fr]">
            <dt className="font-display text-lg leading-snug font-semibold">{g.title}</dt>
            <dd className="text-muted-foreground">{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
