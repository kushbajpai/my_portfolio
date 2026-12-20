import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, eyebrow, title, description, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`relative py-24 sm:py-32 scroll-mt-20 ${className}`}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-14">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-primary" />
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">{eyebrow}</span>
            </div>
          )}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">{title}</h2>
          {description && (
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">{description}</p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
