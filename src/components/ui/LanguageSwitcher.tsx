'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { cn } from '@/lib/cn';

const names: Record<Locale, string> = { en: 'English', ar: 'العربية' };

/** EN | AR. Keeps the current path, query string and hash when switching. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('ui');
  const [pending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale) return;
    const { search, hash } = window.location;
    startTransition(() => {
      router.replace(`${pathname}${search}${hash}`, { locale: next, scroll: false });
    });
  }

  return (
    <div role="group" aria-label={t('language')} className={cn('flex items-center text-[11px] font-semibold tracking-[0.16em]', pending && 'opacity-60', className)}>
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span aria-hidden className="mx-2 h-3 w-px bg-line" />}
          <button
            type="button"
            lang={l}
            onClick={() => switchTo(l)}
            aria-current={l === locale ? 'true' : undefined}
            aria-label={l === locale ? names[l] : t('switchTo', { lang: names[l] })}
            className={cn(
              'py-1 font-sans uppercase transition-colors duration-300',
              l === locale ? 'text-fg-strong' : 'text-muted hover:text-fg-strong',
            )}
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
