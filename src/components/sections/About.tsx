import { Download } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { profile } from '@/config/profile';
import { visibleStats } from '@/config/stats';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buttonClass } from '@/components/ui/Button';

export function About() {
  const t = useTranslations('about');
  const tui = useTranslations('ui');
  const locale = useLocale() as 'en' | 'ar';

  return (
    <section id="about" aria-labelledby="about-title" className="section-pad border-t border-line">
      <div className="container-lux">
        <SectionHeading index="01" label={t('label')} title={t('title')} id="about-title" />

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 text-lg leading-relaxed text-fg lg:col-span-5 lg:col-start-4 ar:leading-[1.9]">
            <Reveal>
              <p className="text-xl font-medium text-fg-strong sm:text-2xl ar:text-[1.4rem]">{t('p1')}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-muted">{t('p2')}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-muted">{t('p3')}</p>
            </Reveal>
            {profile.cvUrl && (
              <Reveal delay={0.15} className="pt-4">
                <a href={profile.cvUrl} download className={buttonClass('outline')}>
                  <Download className="size-4" strokeWidth={1.5} aria-hidden />
                  {tui('downloadCv')}
                </a>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.1} className="lg:col-span-4">
            <dl className="border-t border-line text-[15px]">
              <div className="grid grid-cols-3 gap-4 border-b border-line py-5">
                <dt className="eyebrow pt-1 text-muted">{t('facts.location')}</dt>
                <dd className="col-span-2 text-fg">{profile.location[locale]}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 border-b border-line py-5">
                <dt className="eyebrow pt-1 text-muted">{t('facts.education')}</dt>
                <dd className="col-span-2 space-y-4">
                  {profile.education.map((e) => (
                    <div key={e.institution.en}>
                      <p className="leading-snug text-fg">{e.institution[locale]}</p>
                      <p className="mt-1 text-sm leading-snug text-muted">{e.program[locale]}</p>
                      <p className="mt-1 text-xs text-gold-ink"><span dir="ltr">{e.years}</span></p>
                    </div>
                  ))}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 border-b border-line py-5">
                <dt className="eyebrow pt-1 text-muted">{t('facts.languages')}</dt>
                <dd className="col-span-2 space-y-1 text-fg">
                  {profile.languages.map((l) => (
                    <span key={l.name.en} className="flex justify-between gap-4">
                      <span>{l.name[locale]}</span>
                      <span className="text-muted">{l.level[locale]}</span>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* The differentiator: law + data before code. */}
        <Reveal className="mt-20 lg:mt-28">
          <div className="relative grid gap-8 border border-line bg-bg-2 p-8 sm:p-12 lg:grid-cols-12 lg:gap-10 lg:p-16">
            <span aria-hidden className="absolute -top-px start-8 h-px w-16 bg-gold sm:start-12 lg:start-16" />
            <div className="lg:col-span-4">
              <p className="eyebrow text-gold-ink">{t('edgeLabel')}</p>
              <p className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg-strong sm:text-4xl ar:text-[1.85rem] ar:leading-snug">
                {t('edgeTitle')}
              </p>
            </div>
            <p className="text-lg leading-relaxed text-muted lg:col-span-7 lg:col-start-6 ar:leading-[1.9]">{t('edgeBody')}</p>
          </div>
        </Reveal>

        {visibleStats.length > 0 && (
          <dl className="mt-16 grid grid-cols-2 border-t border-line sm:grid-cols-3">
            {visibleStats.map((s) => (
              <div key={s.key} className="flex flex-col-reverse border-b border-line py-8 sm:border-e sm:px-6 sm:last:border-e-0">
                <dt className="eyebrow mt-3 text-muted">{t(`stats.${s.key}`)}</dt>
                <dd className="display text-5xl text-fg-strong tabular-nums" dir="ltr">
                  {s.value}
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
