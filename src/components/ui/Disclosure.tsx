import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';

interface DisclosureProps {
  title: string;
  meta: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

/** Ruled row that opens on tap. Uses native <details>, so Ctrl+F and keyboards work. */
export function Disclosure({ title, meta, defaultOpen, children }: DisclosureProps) {
  return (
    <details className="group border-t border-border" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-start gap-3 py-4 [&::-webkit-details-marker]:hidden">
        <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
          <h3 className="text-lg font-semibold">{title}</h3>
          <span className="text-[15px] text-muted-foreground">{meta}</span>
        </span>
        <Plus className="mt-1 size-5 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden />
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}
