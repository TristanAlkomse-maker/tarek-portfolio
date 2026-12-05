import { cn } from '@/lib/cn';

/**
 * TM monogram: T and M share a single vertical stroke inside a thin square.
 * Pure geometry, scales from 16px favicon to large display use.
 */
export function Monogram({ className, title = 'TM', strokeWidth = 1.6 }: { className?: string; title?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 40 40" className={cn('shrink-0', className)} role="img" aria-label={title} fill="none" stroke="currentColor">
      <rect x="0.75" y="0.75" width="38.5" height="38.5" strokeWidth={1} />
      <g strokeWidth={strokeWidth} strokeLinecap="square" strokeLinejoin="miter">
        {/* T bar */}
        <path d="M8 11H17" />
        {/* shared stem: T stem = M left leg */}
        <path d="M17 11V30" />
        {/* M diagonals and right leg */}
        <path d="M17 11L24.5 22L32 11V30" />
      </g>
    </svg>
  );
}
