import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { getProject, homeShowcase, projectCategories, projectInCategory, projects } from '@/data/projects';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const spanClass = { 4: 'lg:col-span-4', 6: 'lg:col-span-6', 8: 'lg:col-span-8' } as const;

export function SelectedWork() {
  const t = useTranslations('work');
  const tc = useTranslations('categories');
  const items = homeShowcase.map((s) => ({ ...s, project: getProject(s.slug)! })).filter((s) => s.project);
  const categories = projectCategories
    .map((c) => ({ c, count: projects.filter((p) => projectInCategory(p, c)).length }))
    .filter((x) => x.count > 0);

  return (
    <section id="work" aria-labelledby="work-title" className="section-pad border-t border-line">
      <div className="container-lux">
        <SectionHeading index="04" label={t('label')} title={t('title')} intro={t('intro')} id="work-title" />

        <div className="mt-16 grid gap-x-10 gap-y-20 lg:mt-24 lg:grid-cols-12 lg:gap-y-28">
          {items.map((item, i) => (
            <Reveal key={item.slug} delay={i % 2 ? 0.08 : 0} className={cn(spanClass[item.span])}>
              <ProjectCard project={item.project} size={item.size} index={i + 1} />
            </Reveal>
          ))}
        </div>

        {/* Project categories index */}
        <Reveal className="mt-24 border-t border-line pt-10 lg:mt-32">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <ul className="flex flex-wrap gap-x-8 gap-y-4">
              {categories.map(({ c, count }) => (
                <li key={c}>
                  <Link href={{ pathname: '/projects', query: { category: c } }} className="group inline-flex items-baseline gap-2 text-lg text-fg transition-colors hover:text-fg-strong">
                    <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-gold">{tc(c)}</span>
                    <sup className="tabular-nums text-[11px] text-gold-ink">{count}</sup>
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href="/projects" variant="outline" className="self-start lg:self-auto">
              {t('allProjects')}
              <span className="tabular-nums text-muted">{projects.length}</span>
              <ArrowRight className="flip-rtl size-4" strokeWidth={1.5} aria-hidden />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
