import { ArrowRight, Github } from 'lucide-react';
import type { ShowcaseProject } from '@/data/projects';
import { Reveal } from '@/components/ui/Reveal';

interface ProjectCardProps {
  project: ShowcaseProject;
  index: number;
  onOpen: (project: ShowcaseProject) => void;
}

export function ProjectCard({ project: p, index, onOpen }: ProjectCardProps) {
  return (
    <Reveal
      as="article"
      delay={index * 0.05}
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

      <div className="mt-6 flex items-center justify-between gap-3">
        {/* Stretched button: the whole card opens the case study, with one accessible control. */}
        <button
          type="button"
          onClick={() => onOpen(p)}
          aria-label={`Open ${p.title} architecture case study`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring cursor-pointer"
        >
          Case study
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>

        {p.repoUrl && (
          <a
            href={p.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.title} on GitHub`}
            className="relative z-10 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="size-4" /> GitHub
          </a>
        )}
      </div>
    </Reveal>
  );
}
