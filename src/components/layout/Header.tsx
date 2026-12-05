'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { navItems } from '@/config/navigation';
import { profile } from '@/config/profile';
import { Wordmark } from '@/components/ui/Wordmark';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { cn } from '@/lib/cn';

type Item = (typeof navItems)[number];

function hrefFor(item: Item) {
  if ('href' in item) return item.href;
  return { pathname: '/', hash: item.section } as const;
}

export function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // Above the first tracked section (the hero), no nav item is active.
      const first = document.getElementById('about');
      if (first && window.scrollY < first.offsetTop - window.innerHeight * 0.45) setActive(null);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll spy on the home page.
  useEffect(() => {
    if (!isHome) {
      setActive(pathname.startsWith('/projects') ? 'projects' : null);
      return;
    }
    const sections = navItems
      .map((i) => document.getElementById(i.section))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const item = navItems.find((i) => i.section === visible.target.id);
          if (item) setActive(item.key);
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isHome, pathname]);

  // Lock scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const name = profile.name[locale === 'ar' ? 'ar' : 'en'];

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled || open ? 'border-b border-line/70 bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent',
        )}
      >
        <div className="container-lux flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center" aria-label={`${name}, ${t('home')}`}>
            <Wordmark name={locale === 'ar' ? name : 'TAREK MUKHTAR'} className="transition-opacity duration-300 group-hover:opacity-80" />
          </Link>

          <nav aria-label={t('primary')} className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={hrefFor(item)}
                    aria-current={active === item.key ? (isHome ? 'location' : 'page') : undefined}
                    className={cn(
                      'relative py-2 text-[13px] font-medium transition-colors duration-300 ar:text-[15px]',
                      active === item.key ? 'text-fg-strong' : 'text-muted hover:text-fg-strong',
                    )}
                  >
                    {t(item.key)}
                    <span
                      aria-hidden
                      className={cn(
                        'absolute inset-x-0 -bottom-0.5 mx-auto h-px bg-gold transition-[width] duration-500 ease-[var(--ease-lux)]',
                        active === item.key ? 'w-full' : 'w-0',
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSwitcher className="hidden sm:flex" />
            <span aria-hidden className="hidden h-4 w-px bg-line sm:block" />
            <ThemeSwitcher className="hidden sm:inline-flex" />
            <button
              type="button"
              className="flex h-9 items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-fg-strong lg:hidden ar:text-sm ar:normal-case"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t('closeMenu') : t('openMenu')}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="hidden xs:inline">{t('menu')}</span>
              <span aria-hidden className="relative block h-3 w-6">
                <span className={cn('absolute inset-x-0 top-0 h-px bg-current transition-transform duration-300', open && 'translate-y-1.5 rotate-45')} />
                <span className={cn('absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-300', open && '-translate-y-[5px] -rotate-45')} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t('menu')}
            className="fixed inset-0 z-40 flex flex-col bg-bg pt-[72px] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label={t('primary')} className="container-lux flex flex-1 flex-col justify-center">
              <ul className="border-t border-line">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.key}
                    className="border-b border-line"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={hrefFor(item)}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-5 py-5 text-fg-strong"
                    >
                      <span className="eyebrow tabular-nums text-gold-ink">0{i + 1}</span>
                      <span className="text-4xl font-semibold tracking-tight ar:text-3xl">{t(item.key)}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container-lux flex items-center justify-between border-t border-line py-6">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
