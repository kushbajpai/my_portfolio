import { profile } from '@/data/profile';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from './Section';

export function About() {
  return (
    <Section id="about" eyebrow="About" title={profile.aboutTitle}>
      <div className="grid lg:grid-cols-5 gap-12 items-start">
        <div className="lg:col-span-3 space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
          {profile.about.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 0.08}>
              {p}
            </Reveal>
          ))}
        </div>

        <div className="lg:col-span-2 grid grid-cols-2 gap-3">
          {profile.stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              className="surface-card rounded-xl border border-border p-5 hover:border-primary/40 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-display font-semibold text-foreground">{s.value}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
