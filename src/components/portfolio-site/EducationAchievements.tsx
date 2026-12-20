import { Award, BadgeCheck, GraduationCap } from 'lucide-react';
import { achievements, certifications, education } from '@/data/education';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from './Section';

export function EducationAchievements() {
  return (
    <Section id="education" eyebrow="Foundations" title="Education & achievements">
      <div className="grid lg:grid-cols-2 gap-6">
        <Reveal className="surface-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              <GraduationCap className="size-5" />
            </span>
            <h3 className="text-lg font-semibold">Education</h3>
          </div>
          <ul className="space-y-5">
            {education.map((e) => (
              <li key={e.degree} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div>
                  <p className="font-medium text-foreground">{e.degree}</p>
                  <p className="text-sm text-muted-foreground">{e.institution}</p>
                </div>
                <div className="text-xs font-mono text-muted-foreground sm:text-right">
                  <div>{e.period}</div>
                  <div className="text-primary">{e.score}</div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 mb-4 flex items-center gap-3 border-t border-border pt-6">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              <BadgeCheck className="size-5" />
            </span>
            <h3 className="text-lg font-semibold">Certifications</h3>
          </div>
          <ul className="space-y-4">
            {certifications.map((c) => (
              <li key={c.name} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div>
                  <p className="font-medium text-foreground">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.issuer}</p>
                </div>
                <div className="text-xs font-mono text-muted-foreground sm:text-right">{c.date}</div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="surface-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Award className="size-5" />
            </span>
            <h3 className="text-lg font-semibold">Achievements</h3>
          </div>
          <ul className="space-y-3">
            {achievements.map((a) => (
              <li key={a} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
