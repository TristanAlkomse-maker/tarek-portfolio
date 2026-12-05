import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const steps = ['1', '2', '3', '4', '5', '6'] as const;

export function Process() {
  const t = useTranslations('process');

  return (
    <section id="process" aria-labelledby="process-title" className="section-pad border-t border-line">
      <div className="container-lux">
        <SectionHeading index="07" label={t('label')} title={t('title')} id="process-title" />

        {/* Vertical on mobile/tablet, horizontal timeline on desktop. */}
        <ol className="relative mt-16 lg:mt-24 lg:grid lg:grid-cols-6 lg:gap-8">
          <span aria-hidden className="absolute start-[5px] top-2 bottom-2 w-px bg-line lg:inset-x-0 lg:top-[5px] lg:bottom-auto lg:h-px lg:w-auto" />
          {steps.map((k, i) => (
            <Reveal as="li" key={k} delay={i * 0.06} className="relative ps-10 pb-12 last:pb-0 lg:ps-0 lg:pt-12 lg:pb-0">
              <span aria-hidden className="absolute start-0 top-1 size-[11px] border border-gold bg-bg lg:top-0" />
              <span className="eyebrow tabular-nums text-gold-ink">0{k}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-fg-strong ar:text-[1.25rem]">{t(`steps.${k}.title`)}</h3>
              <p className="mt-3 max-w-sm text-[15px] text-muted">{t(`steps.${k}.body`)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
