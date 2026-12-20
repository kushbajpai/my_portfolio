import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'article' | 'p';
}

/**
 * Subtle fade/slide-in on scroll.
 *
 * Content is ALWAYS mounted in the DOM and never fully transparent
 * (starts at 0.4 opacity), so anchor links, Ctrl+F and crawlers all work
 * regardless of scroll position.
 */
export function Reveal({ children, delay = 0, className, as = 'div' }: RevealProps) {
  const Comp = motion[as];
  return (
    <Comp
      initial={{ opacity: 0.4, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </Comp>
  );
}
