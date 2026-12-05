'use client';

import { useTranslations } from 'next-intl';
import type { ProjectCategory } from '@/types';
import { cn } from '@/lib/cn';

export function ProjectFilters({
  categories,
  active,
  onChange,
  total,
}: {
  categories: { c: ProjectCategory; count: number }[];
  active: ProjectCategory | 'all';
  onChange: (c: ProjectCategory | 'all') => void;
  total: number;
}) {
  const t = useTranslations('categories');
  const tp = useTranslations('projectsPage');
  const items: { c: ProjectCategory | 'all'; count: number }[] = [{ c: 'all', count: total }, ...categories];

  return (
    <div role="group" aria-label={tp('filter')} className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
      <ul className="flex min-w-max gap-x-7 border-b border-line md:min-w-0 md:flex-wrap">
        {items.map(({ c, count }) => {
          const on = c === active;
          return (
            <li key={c}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onChange(c)}
                className={cn(
                  'relative flex items-baseline gap-1.5 py-4 text-[15px] transition-colors duration-300',
                  on ? 'text-fg-strong' : 'text-muted hover:text-fg-strong',
                )}
              >
                {t(c)}
                <sup className={cn('tabular-nums text-[10px]', on ? 'text-gold-ink' : 'text-muted')}>{count}</sup>
                <span aria-hidden className={cn('absolute inset-x-0 -bottom-px h-px bg-gold transition-transform duration-500 ease-[var(--ease-lux)]', on ? 'scale-x-100' : 'scale-x-0')} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
