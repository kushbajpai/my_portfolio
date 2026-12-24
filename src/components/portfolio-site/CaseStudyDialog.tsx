import { ExternalLink, Lock } from 'lucide-react';
import type { ShowcaseProject } from '@/data/projects';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

interface CaseStudyDialogProps {
  project: ShowcaseProject | null;
  onClose: () => void;
}

/** Architecture case-study modal shared by enterprise and personal projects. */
export function CaseStudyDialog({ project, onClose }: CaseStudyDialogProps) {
  return (
    <Dialog open={project !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        {project && (
          <div>
            <p className="text-sm text-primary">{project.domain}</p>
            <DialogTitle className="mt-2">{project.title}</DialogTitle>
            <DialogDescription className="mt-1">{project.company}</DialogDescription>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {project.caseStudy.metrics.map((m) => (
                <div key={m.label} className="rounded-lg border border-border bg-card p-3">
                  <div className="text-2xl font-display font-semibold text-foreground">{m.value}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{m.label}</div>
                </div>
              ))}
            </div>

            <h3 className="mt-6 text-lg font-semibold">Context</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{project.caseStudy.context}</p>

            <h3 className="mt-6 text-lg font-semibold">My role</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{project.caseStudy.role}</p>

            <h3 className="mt-6 text-lg font-semibold">Highlights</h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-muted-foreground">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <h3 className="mt-6 text-lg font-semibold">Architecture</h3>
            <ul className="mt-2 space-y-2">
              {project.caseStudy.architecture.map((a) => (
                <li key={a} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>

            {project.caseStudy.limitations && (
              <>
                <h3 className="mt-6 text-lg font-semibold">Honest limitations</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{project.caseStudy.limitations}</p>
              </>
            )}

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-border pt-4 text-sm">
              {project.caseStudy.links && project.caseStudy.links.length > 0 ? (
                <div className="flex flex-wrap gap-4">
                  {project.caseStudy.links.map((l) => (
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
  );
}
