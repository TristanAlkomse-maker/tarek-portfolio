import Image from 'next/image';
import { Lock } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import type { Project } from '@/types';
import { PhoneShot } from './DeviceFrame';
import { cn } from '@/lib/cn';

export type CoverSize = 'lg' | 'md' | 'sm';

/**
 * Renders a project's cover in one of three intentional forms:
 * - desktop screenshot, full bleed
 * - mobile screens in device frames on a dark surface
 * - typographic cover (private / awaiting screenshots), with a huge outlined initial
 */
export function ProjectCover({ project, size, sizes, priority, className }: { project: Project; size: CoverSize; sizes: string; priority?: boolean; className?: string }) {
  const locale = useLocale() as 'en' | 'ar';
  const t = useTranslations('work');
  const tc = useTranslations('categories');

  if (project.coverType === 'screenshot' && project.coverImage) {
    const cover = project.coverImage;
    if (cover.device === 'mobile') {
      const phones = project.gallery.filter((g) => g.device === 'mobile');
      const count = size === 'sm' ? 2 : 3;
      const shown = (phones.length ? phones : [cover]).slice(0, count);
      return (
        <div className={cn('relative flex h-full w-full items-center justify-center gap-[4%] overflow-hidden bg-[#161616] px-[4%] [container-type:size] light:bg-[#1c1b19]', className)}>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/30 to-transparent" />
          {shown.map((img, i) => {
            // Height-driven, but never wider than the share of the cover each phone may take
            // (cq units = % of the cover box), so phones are never cut at the sides.
            const ratio = img.framed ? img.width / img.height : (img.width * 1.064) / (img.height * 1.03);
            const [h, w] = shown.length === 1 ? [80, 70] : shown.length === 2 ? [78, 42] : [72, 28];
            return (
              <PhoneShot
                key={img.src}
                image={img}
                alt={img.alt[locale]}
                sizes="(min-width: 1024px) 14vw, 30vw"
                priority={priority && i === 0}
                style={{ height: `min(${h}cqh, ${(w / ratio).toFixed(2)}cqw)` }}
                className={cn(
                  'relative w-auto shrink-0 transition-transform duration-700 ease-[var(--ease-lux)] group-hover:-translate-y-2',
                  shown.length === 3 && i === 1 && '-translate-y-[6%] group-hover:-translate-y-[8%]',
                  shown.length === 3 && i !== 1 && 'translate-y-[6%]',
                )}
              />
            );
          })}
        </div>
      );
    }
    return (
      <div className={cn('relative h-full w-full overflow-hidden bg-surface', className)}>
        <Image
          src={cover.src}
          alt={cover.alt[locale]}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectPosition: project.coverFocus ?? 'center top' }}
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-lux)] group-hover:scale-[1.03]"
        />
        <div aria-hidden className="absolute inset-0 ring-1 ring-inset ring-white/5" />
      </div>
    );
  }

  // Typographic cover.
  const initial = project.title.en.trim().charAt(0);
  const modules = project.coverModules?.[locale] ?? [];
  const label = project.awaitingScreenshots ? t('comingSoon') : project.visibility === 'private' ? t('privateLabel') : project.visibility === 'concept' ? t('conceptLabel') : null;
  const domain = project.liveUrl ? new URL(project.liveUrl).host : null;
  const result = project.slug === 'hm-mall-accounting' ? project.caseStudy[locale].outcome : undefined;

  return (
    <div className={cn('relative flex h-full w-full flex-col justify-between overflow-hidden bg-surface p-6 [container-type:size] sm:p-8', size === 'lg' && 'lg:p-10', className)}>
      <span
        aria-hidden
        className={cn(
          'outline-type pointer-events-none absolute end-[4%] bottom-[-0.12em] origin-bottom font-sans leading-[0.8] font-semibold tracking-[-0.06em] transition-transform duration-[900ms] ease-[var(--ease-lux)] group-hover:scale-[1.03]',
          // Sized from the cover's own height so it never overwhelms small cards.
          'text-[min(92cqh,70cqw)]',
        )}
      >
        {initial}
      </span>
      <span aria-hidden className="absolute start-6 top-0 h-px w-12 bg-gold sm:start-8" />
      <div className={cn('relative flex items-start justify-between gap-x-4 gap-y-2', size === 'sm' ? 'flex-col' : 'flex-wrap')}>
        <p className="eyebrow text-muted">{tc(project.category)}</p>
        {label && (
          <p className="eyebrow inline-flex items-center gap-2 text-gold-ink">
            {project.visibility === 'private' && !project.awaitingScreenshots && <Lock className="size-3" strokeWidth={1.75} aria-hidden />}
            {label}
          </p>
        )}
      </div>

      <div className="relative">
        {result && (
          <p className="mb-6 max-w-sm text-2xl leading-tight font-medium tracking-[-0.02em] text-fg-strong sm:text-3xl ar:text-2xl ar:leading-snug">{result}</p>
        )}
        {modules.length > 0 && size === 'lg' ? (
          <ol className="relative hidden max-w-[64%] grid-cols-2 gap-x-8 gap-y-5 sm:grid lg:grid-cols-4">
            {modules.map((m, i) => (
              <li key={m} className="border-t border-line pt-3 text-[14px] text-fg">
                <span className="eyebrow mb-1.5 block tabular-nums text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
                {m}
              </li>
            ))}
          </ol>
        ) : null}
        {modules.length > 0 && (
          <ul className={cn('flex max-w-md flex-wrap gap-x-4 gap-y-2 text-[13px] text-fg/80', size === 'lg' && 'sm:hidden')}>
            {modules.map((m) => (
              <li key={m} className="flex items-center gap-2">
                <span aria-hidden className="size-1 bg-gold/70" />
                {m}
              </li>
            ))}
          </ul>
        )}
        {project.awaitingScreenshots && domain && (
          <p className="text-[13px] text-fg/80" dir="ltr">
            {domain}
          </p>
        )}
      </div>
    </div>
  );
}
