import { useState } from 'react';
import { ArrowRight, ExternalLink, Lock } from 'lucide-react';
import { showcaseProjects, type ShowcaseProject } from '@/data/projects';
import { Reveal } from '@/components/ui/Reveal';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Section } from './Section';

export function ProjectsGrid() {
  const [active, setActive] = useState<ShowcaseProject | null>(null);

  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects"
      description="Enterprise-scale platforms I've designed, led, or contributed to. Most live behind corporate firewalls — open a card for the architecture case study."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {showcaseProjects.map((p, idx) => (
          <Reveal
            as="article"
            key={p.title}
            delay={idx * 0.05}
            className="group relative surface-card rounded-xl border border-border p-6 hover:border-primary/50 hover:-translate-y-1 transition-all"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-primary">{p.domain}</p>
            <h3 className="mt-2 text-xl font-semibold text-foreground">{p.title}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{p.company}</p>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{p.description}</p>

            <ul className="mt-4 space-y-1.5">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-xs text-muted-foreground">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Stretched button: the whole card opens the case study, with one accessible control. */}
            <button
              type="button"
              onClick={() => setActive(p)}
              aria-label={`Open ${p.title} architecture case study`}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring cursor-pointer"
            >
              Case study
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </Reveal>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent>
          {active && (
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-primary">{active.domain}</p>
              <DialogTitle className="mt-2">{active.title}</DialogTitle>
              <DialogDescription className="mt-1">{active.company}</DialogDescription>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {active.caseStudy.metrics.map((m) => (
                  <div key={m.label} className="rounded-lg border border-border bg-card p-3">
                    <div className="text-2xl font-display font-semibold text-foreground">{m.value}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">{m.label}</div>
                  </div>
                ))}
              </div>

              <h4 className="mt-6 text-sm font-mono uppercase tracking-wider text-primary">Context</h4>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{active.caseStudy.context}</p>

              <h4 className="mt-6 text-sm font-mono uppercase tracking-wider text-primary">My role</h4>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{active.caseStudy.role}</p>

              <h4 className="mt-6 text-sm font-mono uppercase tracking-wider text-primary">Architecture highlights</h4>
              <ul className="mt-2 space-y-2">
                {active.caseStudy.architecture.map((a) => (
                  <li key={a} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {active.stack.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-border pt-4 text-sm">
                {active.caseStudy.links && active.caseStudy.links.length > 0 ? (
                  <div className="flex flex-wrap gap-4">
                    {active.caseStudy.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-primary hover:underline"
                      >
                        <ExternalLink className="size-4" /> {l.label}
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <Lock className="size-4 shrink-0" />
                    Enterprise system — source and internal details are confidential, so this summary is kept high-level.
                  </p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
