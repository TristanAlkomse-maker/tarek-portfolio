import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { profile } from '@/config/profile';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const dotColor = { available: 'bg-[#8FB98B]', limited: 'bg-gold', unavailable: 'bg-muted' } as const;

export function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale() as 'en' | 'ar';
  const isAr = locale === 'ar';
  const [first, ...rest] = profile.name[locale].split(' ');
  const counterpart = profile.name[isAr ? 'en' : 'ar'];

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-[72px]">
      {/* Architectural guide lines: a quiet nod to the 12-column grid. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="container-lux grid h-full grid-cols-12 gap-10">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className={cn(i % 4 === 0 && 'border-s border-line-soft', i === 11 && 'border-e border-line-soft')} />
          ))}
        </div>
      </div>

      <div className="container-lux relative">
        <div className="grid gap-14 pt-12 pb-14 lg:min-h-[calc(100svh-72px-80px)] lg:grid-cols-12 lg:items-end lg:gap-10 lg:pt-16 lg:pb-16">
          <div className="lg:col-span-8">
            <div className="rise flex flex-wrap items-center gap-3">
              <p className="eyebrow inline-flex items-center rounded-full border border-gold/70 px-3.5 py-1.5 !text-[10px] text-gold-ink ar:!text-[12px]">
                {t('title')}
              </p>
              {profile.availability.enabled && (
                <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[12px] text-fg">
                  <span className={cn('size-1.5 rounded-full', dotColor[profile.availability.status])} aria-hidden />
                  {t(`availability.${profile.availability.status}`)}
                </p>
              )}
            </div>

            <h1 id="hero-title" className="mt-8 lg:mt-10">
              <span
                className={cn(
                  'display block text-fg-strong',
                  isAr ? 'text-[clamp(4rem,19vw,10.5rem)] !leading-[1.22]' : 'text-[clamp(3.4rem,15vw,10rem)] leading-[0.86]',
                )}
              >
                <span className="rise block" style={{ animationDelay: '80ms' }}>{first}</span>
                <span className="rise block" style={{ animationDelay: '160ms' }}>{rest.join(' ')}</span>
              </span>
              <span aria-hidden className="draw-line mt-7 block h-px w-full max-w-[640px] bg-gold" />
              <span className="rise mt-5 flex max-w-[640px] flex-wrap items-baseline justify-between gap-4" style={{ animationDelay: '260ms' }}>
                <span className="eyebrow text-muted">{profile.location[locale]}</span>
                <span lang={isAr ? 'en' : 'ar'} className={cn('text-muted', isAr ? 'text-[11px] font-semibold tracking-[0.24em]' : 'font-ar-display text-[17px]')}>
                  {counterpart}
                </span>
              </span>
            </h1>

            <p
              className="rise mt-12 max-w-2xl text-[1.65rem] leading-[1.15] font-medium tracking-[-0.02em] text-fg-strong sm:text-[2.1rem] ar:text-[1.5rem] ar:leading-[1.5] sm:ar:text-[1.85rem]"
              style={{ animationDelay: '340ms' }}
            >
              {t('headline1')}
              <br />
              <span className="text-gold-ink">{t('headline2')}</span>
            </p>
            <p className="rise mt-6 max-w-xl text-base text-muted sm:text-lg" style={{ animationDelay: '420ms' }}>
              {t('supporting')}
            </p>

            <div className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" style={{ animationDelay: '500ms' }}>
              <ButtonLink href={{ pathname: '/', hash: 'work' }} variant="gold">
                <ArrowUpRight className="flip-rtl size-4" strokeWidth={1.75} aria-hidden />
                {t('ctaPrimary')}
              </ButtonLink>
              <ButtonLink href={{ pathname: '/', hash: 'contact' }} variant="text" className="text-[12px] tracking-[0.14em] uppercase ar:text-sm ar:normal-case">
                {t('ctaSecondary')}
                <ArrowRight className="flip-rtl size-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" strokeWidth={1.5} aria-hidden />
              </ButtonLink>
            </div>
          </div>

          <figure className="rise relative lg:col-span-4 lg:self-stretch lg:pt-[3.25rem]" style={{ animationDelay: '200ms' }}>
            {/* Very soft, static champagne glow behind the portrait. */}
            <div aria-hidden className="pointer-events-none absolute -inset-10 bg-[radial-gradient(closest-side,rgba(198,174,130,0.10),transparent)]" />
            <div className="relative mx-auto aspect-[4/5] max-w-[420px] overflow-hidden border border-line bg-bg-2 lg:aspect-auto lg:h-full lg:max-w-none">
              <Image
                src={profile.portrait}
                alt={t('portraitAlt')}
                fill
                priority
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 420px, 90vw"
                className="duotone object-cover object-[50%_22%]"
              />
              {/* Dissolve the light studio backdrop into the page tone. */}
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_42%,transparent_40%,var(--c-bg)_100%)] opacity-90" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg to-transparent" />
              <span aria-hidden className="absolute start-4 top-4 h-6 w-px bg-gold" />
              <span aria-hidden className="absolute start-4 top-4 h-px w-6 bg-gold" />
            </div>
          </figure>
        </div>

        {/* Bottom rule: disciplines + index marker, as in the approved brand direction. */}
        <div className="relative flex items-center justify-between gap-6 border-t border-line py-6">
          <p className="text-[10px] font-medium tracking-[0.12em] text-muted uppercase xs:tracking-[0.16em] sm:text-[12px] sm:tracking-[0.22em] ar:text-[13px]">{t('disciplines')}</p>
          <p aria-hidden className="shrink-0 font-sans text-[12px] tracking-[0.18em] text-gold-ink tabular-nums" dir="ltr">
            01 <span className="text-muted">/ 06</span>
          </p>
        </div>
      </div>
    </section>
  );
}
