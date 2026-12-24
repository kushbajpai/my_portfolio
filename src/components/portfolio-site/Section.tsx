import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  id: string;
  title: string;
  description?: string;
  /** Paints the full-width alternate background. */
  band?: boolean;
  children: ReactNode;
}

export function Section({ id, title, description, band, children }: SectionProps) {
  return (
    <section id={id} className={cn('scroll-mt-16 py-16 sm:py-24', band && 'bg-band')}>
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 max-w-[62ch] text-muted-foreground">{description}</p>}
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}
