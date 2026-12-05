import { cn } from '@/lib/cn';

/**
 * Brand wordmark from the approved direction: "TM." (period in champagne) over the
 * full name in small champagne caps. The geometric TM monogram stays for favicon / OG.
 */
export function Wordmark({ name, size = 'sm', className }: { name: string; size?: 'sm' | 'lg'; className?: string }) {
  return (
    <span className={cn('inline-flex flex-col items-start leading-none', className)}>
      <span dir="ltr" className={cn('font-sans font-bold tracking-[-0.03em] text-fg-strong', size === 'sm' ? 'text-[24px]' : 'text-[56px] sm:text-[72px]')}>
        TM<span className="text-gold">.</span>
      </span>
      <span
        className={cn(
          'mt-1 font-semibold whitespace-nowrap text-gold-ink',
          size === 'sm' ? 'text-[9px] tracking-[0.26em]' : 'mt-3 text-[11px] tracking-[0.3em]',
          'ar:font-ar-display ar:text-[13px] ar:font-medium',
        )}
      >
        {name}
      </span>
    </span>
  );
}
