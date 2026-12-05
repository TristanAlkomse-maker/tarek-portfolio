import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { expertise, projectCount } from '@/data/expertise';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Expertise() {
  const t = useTranslations('expertise');

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section-pad border-t border-line">
      <div className="container-lux">
        <SectionHeading index="02" label={t('label')} title={t('title')} intro={t('intro')} id="expertise-title" />

        <ol className="mt-16 border-t border-line lg:mt-24">
          {expertise.map((item, i) => {
            const count = projectCount(item.category);
            return (
              <Reveal as="li" key={item.key} className="group relative border-b border-line">
                <span
                  aria-hidden
                  className="absolute inset-y-0 start-0 w-px origin-top scale-y-0 bg-gold transition-transform duration-500 ease-[var(--ease-lux)] group-hover:scale-y-100"
                />
                <div className="grid gap-5 py-9 transition-[padding] duration-500 ease-[var(--ease-lux)] sm:grid-cols-12 sm:gap-8 lg:py-12 lg:group-hover:ps-6">
                  <span className="eyebrow pt-2 tabular-nums text-gold-ink sm:col-span-1">0{i + 1}</span>
                  <h3 className="text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.025em] text-fg-strong sm:col-span-11 lg:col-span-5 lg:text-[2.6rem] ar:text-[1.6rem] ar:leading-snug lg:ar:text-[2.1rem]">
                    {t(`items.${item.key}.title`)}
                  </h3>
                  <div className="sm:col-span-11 sm:col-start-2 lg:col-span-4 lg:col-start-auto">
                    <p className="text-muted">{t(`items.${item.key}.body`)}</p>
                    <p className="mt-4 text-[13px] text-fg/80">
                      <span className="sr-only">{t('related')}: </span>
                      {item.technologies.map((tech, k) => (
                        <span key={tech}>
                          {k > 0 && <span aria-hidden className="mx-2 text-line">/</span>}
                          <span dir="ltr">{tech}</span>
                        </span>
                      ))}
                    </p>
                  </div>
                  <div className="flex items-start sm:col-span-11 sm:col-start-2 lg:col-span-2 lg:col-start-auto lg:justify-end">
                    {count > 0 && (
                      <Link
                        href={{ pathname: '/projects', query: { category: item.category } }}
                        className="inline-flex items-center gap-2 border-b border-line pb-1 text-[13px] font-medium text-fg transition-colors duration-300 hover:border-gold hover:text-fg-strong after:absolute after:inset-0 after:content-['']"
                      >
                        {t('viewProjects')}
                        <span className="tabular-nums text-muted">({count})</span>
                        <ArrowUpRight className="flip-rtl size-3.5" strokeWidth={1.5} aria-hidden />
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
