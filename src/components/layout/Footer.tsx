import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { navItems } from '@/config/navigation';
import { profile } from '@/config/profile';
import { socialLinks } from '@/data/social-links';
import { Wordmark } from '@/components/ui/Wordmark';

export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as 'en' | 'ar';
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line">
      <div className="container-lux pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Wordmark name={locale === 'ar' ? profile.name.ar : 'TAREK MUKHTAR'} size="lg" />
            <p className="eyebrow mt-10 text-muted">{profile.title[locale]}</p>
            <p className="mt-8 max-w-md text-muted">{t('footer.tagline')}</p>
          </div>

          <nav aria-label={t('footer.navigation')} className="lg:col-span-3">
            <p className="eyebrow text-muted">{t('footer.navigation')}</p>
            <ul className="mt-6 space-y-3">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={'href' in item ? item.href : { pathname: '/', hash: item.section }}
                    className="text-fg transition-colors hover:text-gold-ink"
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow text-muted">{t('footer.elsewhere')}</p>
            <ul className="mt-6 space-y-3">
              {socialLinks.map((l) => (
                <li key={l.key}>
                  <a
                    href={l.href}
                    {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group inline-flex items-center gap-2 text-fg transition-colors hover:text-gold-ink"
                    dir="ltr"
                  >
                    {l.label}
                    <ArrowUpRight className="size-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
                  </a>
                </li>
              ))}
              {profile.cvUrl && (
                <li>
                  <a href={profile.cvUrl} download className="text-fg transition-colors hover:text-gold-ink">
                    {t('ui.downloadCv')}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse gap-6 border-t border-line pt-8 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name[locale]}. {t('footer.rights')}
          </p>
          <a href="#top" className="group inline-flex items-center gap-3 transition-colors hover:text-fg-strong">
            {t('ui.backToTop')}
            <span className="flex size-8 items-center justify-center border border-line transition-colors group-hover:border-gold">
              <ArrowUp className="size-3.5" strokeWidth={1.5} aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
