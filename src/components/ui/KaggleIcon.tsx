import type { SVGProps } from 'react';

/** Minimal Kaggle "K" glyph (lucide has no Kaggle icon). */
export function KaggleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M7 3v18" />
      <path d="M17 4l-7.5 8" />
      <path d="M9.5 12L17.5 21" />
    </svg>
  );
}
