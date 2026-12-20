import { Briefcase } from 'lucide-react';
import { experience, experienceSubheadline } from '@/data/experience';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from './Section';

export function ExperienceTimeline() {
  return (
    <Section id="experience" eyebrow="Career" title="Experience" description={experienceSubheadline}>
      <div className="relative">
        <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-border" aria-hidden />
        <ol className="space-y-10">
          {experience.map((job, idx) => (
            <Reveal as="li" key={job.company + job.period} delay={idx * 0.06} className="relative pl-12 sm:pl-16">
              <span className="absolute left-0 sm:left-2 top-1 flex size-9 items-center justify-center rounded-full border border-border bg-card text-primary">
                <Briefcase className="size-4" />
              </span>

              <div className="surface-card rounded-xl border border-border p-6 hover:border-primary/40 transition-colors">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground">{job.role}</h3>
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-primary">
                  {job.company} <span className="text-muted-foreground">· {job.location}</span>
                </p>

                {job.projects.length > 0 && (
                  <p className="mt-3 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground/80">Projects: </span>
                    {job.projects.join(' · ')}
                  </p>
                )}

                <ul className="mt-4 space-y-2 text-sm text-muted-foreground leading-relaxed">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.stack.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
