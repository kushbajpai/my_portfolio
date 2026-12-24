import { personalProjects } from '@/data/personalProjects';
import { skillGroups } from '@/data/skills';
import { Section } from './Section';

/** Public projects link to their code; enterprise ones link to the Work section. */
function UsedIn({ titles }: { titles: string[] }) {
  return (
    <p className="mt-1.5 flex flex-wrap gap-x-4 text-[15px]">
      <span className="text-foreground">Used in</span>
      {titles.map((title) => {
        const repoUrl = personalProjects.find((p) => p.title === title)?.repoUrl;
        return (
          <a
            key={title}
            href={repoUrl ?? '#projects'}
            {...(repoUrl && { target: '_blank', rel: 'noopener noreferrer' })}
            className="text-primary underline underline-offset-4"
          >
            {title.split(' — ')[0]}
          </a>
        );
      })}
    </p>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl>
        {skillGroups.map((g) => (
          <div key={g.title} className="grid gap-x-8 gap-y-1 border-t border-border py-4 md:grid-cols-[260px_1fr]">
            <dt className="font-display text-lg leading-snug font-semibold">{g.title}</dt>
            <dd className="text-muted-foreground">
              {g.items.join(', ')}
              {g.usedIn && <UsedIn titles={g.usedIn} />}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
