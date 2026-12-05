import { ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Project } from '@/types';
import { ProjectCover, type CoverSize } from './ProjectCover';
import { ProjectBadges } from './ProjectBadges';
import { cn } from '@/lib/cn';

const aspect: Record<CoverSize, string> = {
  // lg and sm share one height on desktop so cards in the same row align.
  lg: 'aspect-[4/3] lg:aspect-auto lg:h-[clamp(440px,38vw,560px)]',
  md: 'aspect-[4/3]',
  sm: 'aspect-[4/3] lg:aspect-auto lg:h-[clamp(440px,38vw,560px)]',
};

export function ProjectCard({
  project,
  size = 'md',
  index,
  priority,
  className,
}: {
  project: Project;
  size?: CoverSize;
  index?: number;
  priority?: boolean;
  className?: string;
}) {
  const locale = useLocale() as 'en' | 'ar';
  const t = useTranslations('work');
  const tc = useTranslations('categories');
  const sizes = size === 'lg' ? '(min-width: 1024px) 860px, 100vw' : size === 'md' ? '(min-width: 1024px) 640px, 100vw' : '(min-width: 1024px) 420px, 100vw';

  return (
    <article className={cn('group relative flex flex-col', className)}>
      <div
        className={cn(
          'relative overflow-hidden rounded-xs border border-line',
          // Wide desktop captures get a wider medium card so less of the page is cropped.
          size === 'md' && project.coverType === 'screenshot' && project.coverImage?.device === 'desktop' ? 'aspect-[16/10]' : aspect[size],
        )}
      >
        <ProjectCover project={project} size={size} sizes={sizes} priority={priority} />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow flex items-center gap-3 text-muted">
          {typeof index === 'number' && <span className="tabular-nums text-gold-ink">{String(index).padStart(2, '0')}</span>}
          <span>{tc(project.category)}</span>
          {project.year && <span className="tabular-nums">· {project.year}</span>}
        </p>
        <ProjectBadges project={project} />
      </div>

      <h3 className={cn('mt-4 font-semibold tracking-[-0.02em] text-fg-strong', size === 'lg' ? 'text-2xl sm:text-[2rem] ar:text-[1.6rem]' : 'text-xl sm:text-2xl ar:text-[1.35rem]')}>
        <Link href={`/projects/${project.slug}`} className="inline-flex items-start gap-2 after:absolute after:inset-0 after:content-['']">
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[var(--ease-lux)] group-hover:bg-[length:100%_1px] rtl:bg-right-bottom">
            {project.title[locale]}
          </span>
          <ArrowUpRight className="flip-rtl mt-1 size-4 shrink-0 text-muted transition-[transform,color] duration-300 group-hover:text-gold" strokeWidth={1.5} aria-hidden />
          <span className="sr-only">{t('viewCase')}</span>
        </Link>
      </h3>
      <p className={cn('mt-3 text-[15px] text-muted', size === 'lg' ? 'max-w-2xl' : 'max-w-xl')}>{project.description[locale]}</p>
      {project.technologies.length > 0 && (
        <p className="mt-4 text-[12px] tracking-wide text-fg/70" dir="ltr" style={{ textAlign: locale === 'ar' ? 'right' : 'left' }}>
          {project.technologies.slice(0, size === 'sm' ? 4 : 6).join('  ·  ')}
        </p>
      )}
    </article>
  );
}
