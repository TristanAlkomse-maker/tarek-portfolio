import { useTranslations } from 'next-intl';
import { techByCategory } from '@/data/technologies';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function TechnologyStack() {
  const t = useTranslations('tech');

  return (
    <section id="stack" aria-labelledby="stack-title" className="section-pad border-t border-line">
      <div className="container-lux">
        <SectionHeading index="05" label={t('label')} title={t('title')} intro={t('intro')} id="stack-title" />

        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {techByCategory.map((group, i) => (
            <Reveal key={group.category} delay={(i % 4) * 0.05}>
              <h3 className="eyebrow flex items-center justify-between border-b border-line pb-4 text-muted">
                <span>{t(`categories.${group.category}`)}</span>
                <span className="tabular-nums text-gold-ink">{String(group.items.length).padStart(2, '0')}</span>
              </h3>
              <ul className="mt-2">
                {group.items.map((tech) => (
                  <li key={tech.name} dir="ltr" className="border-b border-line-soft py-3 text-[15px] text-fg rtl:text-end">
                    {tech.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
