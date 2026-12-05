import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/animations/Reveal';

const keys = ['1', '2', '3', '4', '5', '6'] as const;

export function Philosophy() {
  const t = useTranslations('philosophy');

  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="section-pad border-t border-line bg-bg-2">
      <div className="container-lux">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="tabular-nums text-gold-ink">06</span>
              <span aria-hidden className="h-px w-8 bg-gold/60" />
              <span>{t('label')}</span>
            </p>
          </Reveal>
          <Reveal className="lg:col-span-9">
            <blockquote>
              <p
                id="philosophy-title"
                className="text-balance text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] text-fg-strong sm:text-5xl lg:text-[3.9rem] ar:text-[1.85rem] ar:leading-[1.55] sm:ar:text-[2.6rem] lg:ar:text-[3.1rem]"
              >
                <span aria-hidden className="text-gold">“</span>
                {t('statement')}
                <span aria-hidden className="text-gold">”</span>
              </p>
            </blockquote>
          </Reveal>
        </div>

        <ol className="mt-20 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-28 lg:grid-cols-3">
          {keys.map((k, i) => (
            <Reveal
              as="li"
              key={k}
              delay={(i % 3) * 0.05}
              className="border-t border-line pt-8"
            >
              <span className="outline-type display block font-sans text-[3.5rem] tabular-nums" dir="ltr">
                0{k}
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em] text-fg-strong ar:text-[1.3rem]">{t(`items.${k}.title`)}</h3>
              <p className="mt-3 text-[15px] text-muted">{t(`items.${k}.body`)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
