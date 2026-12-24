import type { ShowcaseProject } from '@/data/projects';

interface ProjectCardProps {
  project: ShowcaseProject;
  onOpen: (project: ShowcaseProject) => void;
}

const linkClass =
  'inline-flex min-h-11 items-center text-[15px] font-semibold text-primary underline underline-offset-4 cursor-pointer';

export function CaseStudyButton({ project, onOpen }: ProjectCardProps) {
  return (
    <button type="button" onClick={() => onOpen(project)} aria-label={`Case study: ${project.title}`} className={linkClass}>
      Case study
    </button>
  );
}

export function ProjectCard({ project: p, onOpen }: ProjectCardProps) {
  const [metric] = p.caseStudy.metrics;
  const live = p.caseStudy.links?.find((l) => l.label === 'Live app');
  return (
    <article className="surface-card flex flex-col gap-2.5 rounded-xl border border-border p-5 sm:p-6">
      <p className="text-sm text-muted-foreground">{p.domain}</p>
      <h3 className="text-xl font-semibold">{p.title}</h3>
      {!p.repoUrl && <p className="text-sm text-muted-foreground">{p.company}</p>}
      {metric && (
        <div>
          <p className="font-display text-3xl font-semibold text-primary">{metric.value}</p>
          <p className="text-sm text-muted-foreground">{metric.label}</p>
        </div>
      )}
      <p className="text-[15px] text-muted-foreground">{p.description}</p>
      <div className="mt-auto flex flex-wrap gap-x-5 pt-2">
        <CaseStudyButton project={p} onOpen={onOpen} />
        {live && (
          <a href={live.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live app`} className={linkClass}>
            Live app
          </a>
        )}
        {p.repoUrl && (
          <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className={linkClass}>
            Code
          </a>
        )}
      </div>
    </article>
  );
}
