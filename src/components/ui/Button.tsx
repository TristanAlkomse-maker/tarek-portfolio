import type { ComponentProps, ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';

type Variant = 'solid' | 'gold' | 'outline' | 'text';

const base =
  'group inline-flex items-center justify-center gap-3 whitespace-nowrap text-sm font-semibold transition-[background-color,color,border-color] duration-300 ease-[var(--ease-lux)] disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<Variant, string> = {
  solid: 'h-12 rounded-xs bg-invert-bg px-6 text-invert-fg hover:bg-gold hover:text-[#101010]',
  // Champagne fill with charcoal text (8.9:1 in dark mode, 6.6:1 on the light-mode gold).
  gold: 'h-12 rounded-xs bg-gold px-6 text-[12px] tracking-[0.12em] text-[#101010] uppercase hover:bg-[#d6c29c] ar:text-sm ar:normal-case',
  outline: 'h-12 rounded-xs border border-line px-6 text-fg hover:border-gold hover:text-fg-strong',
  text: 'h-auto border-b border-line pb-1 text-fg hover:border-gold hover:text-fg-strong',
};

export function buttonClass(variant: Variant = 'solid', className?: string) {
  return cn(base, variants[variant], className);
}

export function ButtonLink({
  href,
  variant = 'solid',
  className,
  children,
  external,
  ...rest
}: {
  href: ComponentProps<typeof Link>['href'] | string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  external?: boolean;
} & Omit<ComponentProps<'a'>, 'href'>) {
  const cls = buttonClass(variant, className);
  if (external || (typeof href === 'string' && /^(https?:|mailto:|\/documents\/)/.test(href))) {
    const isHttp = typeof href === 'string' && href.startsWith('http');
    return (
      <a href={href as string} className={cls} {...(isHttp ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href as ComponentProps<typeof Link>['href']} className={cls} {...rest}>
      {children}
    </Link>
  );
}
