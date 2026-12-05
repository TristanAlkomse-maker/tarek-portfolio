'use client';

import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

type Theme = 'dark' | 'light';

export function ThemeSwitcher({ className }: { className?: string }) {
  const t = useTranslations('ui');
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  }, []);

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('tm-theme', next);
    } catch {}
    setTheme(next);
  }

  const label = theme === 'dark' ? t('themeToLight') : t('themeToDark');

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex size-9 items-center justify-center rounded-xs text-muted transition-colors duration-300 hover:text-fg-strong',
        className,
      )}
    >
      {/* Both icons rendered; CSS picks the right one so SSR and first paint agree. */}
      <Sun className="hidden size-[17px] light:block" strokeWidth={1.5} aria-hidden />
      <Moon className="size-[17px] light:hidden" strokeWidth={1.5} aria-hidden />
    </button>
  );
}
