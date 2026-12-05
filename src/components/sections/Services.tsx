import { useTranslations } from 'next-intl';
import { serviceKeys } from '@/data/services';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Services() {
  const t = useTranslations('services');

  return (
    <section id="services" aria-labelledby="services-title" className="section-pad border-t border-line bg-bg-2">
      <div className="container-lux">
        <SectionHeading index="03" label={t('label')} title={t('title')} intro={t('intro')} id="services-title" />

        <ul className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {serviceKeys.map((key, i) => (
            <Reveal as="li" key={key} delay={(i % 3) * 0.05} className="group relative flex flex-col bg-bg-2 p-8 transition-colors duration-500 hover:bg-bg sm:p-10">
              <span className="eyebrow tabular-nums text-muted">
                <span className="text-gold-ink">S</span>/{String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-10 text-xl font-semibold tracking-[-0.015em] text-fg-strong sm:text-[1.4rem] ar:text-[1.3rem]">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-4 border-s border-gold/50 ps-4 text-[15px] text-fg/85">{t(`items.${key}.problem`)}</p>
              <p className="mt-5 text-[15px] text-muted">{t(`items.${key}.value`)}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
