import { Disclosure } from '@/components/ui/Disclosure';
import { careerSpans, experience, experienceSubheadline } from '@/data/experience';
import { cn } from '@/lib/utils';
import { Section } from './Section';

export function ExperienceTimeline() {
  return (
    <Section id="experience" band title="Experience" description={experienceSubheadline}>
      <ol className="mb-3 flex gap-1" aria-label="Career timeline">
        {careerSpans.map((c, i) => (
          <li
            key={c.company}
            style={{ flex: `${c.months} 1 0` }}
            className={cn(
              'min-w-0 rounded-lg px-2 py-3 text-[13px] font-semibold sm:px-3 sm:text-[15px]',
              i === careerSpans.length - 1 ? 'bg-primary text-primary-foreground' : 'bg-tint',
            )}
          >
            {c.company}
            <span className="block text-[13px] font-normal">{c.years}</span>
          </li>
        ))}
      </ol>
      {experience.map((job, i) => (
        <Disclosure key={job.company} title={job.role} meta={`${job.company}, ${job.period}`} defaultOpen={i === 0}>
          <p className="text-[15px]">
            {job.location}. Projects: {job.projects.join('; ')}
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] text-muted-foreground">
            {job.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className="mt-3 text-[15px] text-muted-foreground">
            <span className="font-medium text-foreground">Stack: </span>
            {job.stack.join(', ')}
          </p>
        </Disclosure>
      ))}
    </Section>
  );
}
