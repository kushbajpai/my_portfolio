import { useState } from 'react';
import { pipelineMessage, pipelineStages, type PipelineStage } from '@/data/pipeline';
import { cn } from '@/lib/utils';

function StageBody({ stage }: { stage: PipelineStage }) {
  if (stage.kind === 'message') {
    return (
      <p className="leading-loose">
        {pipelineMessage.map((part) =>
          part.entity && stage.highlight ? (
            <mark key={part.text} className="rounded bg-tint px-1 py-0.5 text-foreground border-b-2 border-primary">
              {part.text}
            </mark>
          ) : (
            <span key={part.text}>{part.text}</span>
          ),
        )}
      </p>
    );
  }
  if (stage.kind === 'matches') {
    return (
      <ul className="space-y-3">
        {stage.matches.map((m) => (
          <li key={m.label}>
            {m.label}
            <span className="mt-1 block h-2 rounded-full bg-primary" style={{ width: `${m.score}%` }} aria-hidden />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2">
      {stage.fields.map(([term, value]) => (
        <div key={term} className="contents">
          <dt className="text-muted-foreground">{term}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Tappable walkthrough of how an email becomes a routed, structured request. */
export function PipelineDemo() {
  const [index, setIndex] = useState(1);
  const stage = pipelineStages[index];

  return (
    <div className="surface-card overflow-hidden rounded-2xl border border-border">
      <div className="min-h-66 p-5 sm:min-h-60 sm:p-6" aria-live="polite">
        <h2 className="mb-3.5 text-xl font-semibold">{stage.title}</h2>
        <StageBody stage={stage} />
      </div>
      <div className="grid grid-cols-5 border-t border-border" role="group" aria-label="Pipeline steps">
        {pipelineStages.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              'min-h-15 cursor-pointer border-r border-border text-[13px] tracking-tight last:border-r-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
              i === index ? 'bg-tint font-semibold text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {s.name}
          </button>
        ))}
      </div>
      <p className="border-t border-border px-5 py-3 text-[13px] text-muted-foreground sm:px-6">
        How an email moves through a system like Inbox Manager. Tap a step. The message is made up.
      </p>
    </div>
  );
}
