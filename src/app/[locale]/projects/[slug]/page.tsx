import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { assertLocale } from '@/lib/locale';
import { buildMetadata, localeUrl } from '@/lib/seo';
import { getProject, projects } from '@/data/projects';
import { profile, siteUrl } from '@/config/profile';
import { ProjectBadges } from '@/components/projects/ProjectBadges';
import { ProjectCover } from '@/components/projects/ProjectCover';
import { ProjectGallery } from '@/components/projects/ProjectGallery';
import { Reveal } from '@/components/animations/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { GitHubIcon } from '@/components/ui/Icons';
import { JsonLd } from '@/components/seo/JsonLd';
import type { CaseStudy } from '@/types';
import { cn } from '@/lib/cn';

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = assertLocale(l);
  const project = getProject(slug);
  if (!project) return {};
  return buildMetadata({
    locale,
    path: `/projects/${slug}`,
    title: `${project.title[locale]} | ${locale === 'ar' ? profile.name.ar : 'Tarek Mukhtar'}`,
    description: project.description[locale],
    type: 'article',
  });
}

type SectionKey = 'overview' | 'problem' | 'solution' | 'features' | 'architecture' | 'screenshots' | 'challenges' | 'outcome';

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: l, slug } = await params;
  const locale = assertLocale(l);
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();

  const t = await getTranslations({ locale, namespace: 'project' });
  const tc = await getTranslations({ locale, namespace: 'categories' });
  const ts = await getTranslations({ locale, namespace: 'status' });
  const tv = await getTranslations({ locale, namespace: 'visibility' });
  const cs: CaseStudy = project.caseStudy[locale];

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  // The cover is already shown full width above the case study, so it is not repeated in the gallery.
  const galleryImages = project.gallery.filter((g) => g.src !== project.coverImage?.src || g.device === 'mobile');
  const hasGallery = galleryImages.length > 0;
  const screenshotsNote = !hasGallery ? (project.awaitingScreenshots ? t('awaiting') : project.visibility === 'private' ? t('confidential') : null) : null;

  // Only sections with content are rendered; numbering follows what is shown.
  const sections: { key: SectionKey; node: React.ReactNode }[] = [];
  if (cs.overview) sections.push({ key: 'overview', node: <p>{cs.overview}</p> });
  if (cs.problem) sections.push({ key: 'problem', node: <p>{cs.problem}</p> });
  if (cs.solution) sections.push({ key: 'solution', node: <p>{cs.solution}</p> });
  if (cs.features?.length)
    sections.push({
      key: 'features',
      node: (
        <ul className="border-t border-line">
          {cs.features.map((f, i) => (
            <li key={f} className="flex gap-6 border-b border-line py-4 text-fg">
              <span className="eyebrow pt-1.5 tabular-nums text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      ),
    });
  if (cs.architecture) sections.push({ key: 'architecture', node: <p>{cs.architecture}</p> });
  if (cs.challenges) sections.push({ key: 'challenges', node: <p>{cs.challenges}</p> });
  if (cs.outcome)
    sections.push({
      key: 'outcome',
      node: <p className="text-2xl leading-snug font-medium tracking-[-0.02em] text-fg-strong sm:text-3xl ar:text-2xl ar:leading-normal">{cs.outcome}</p>,
    });

  const before = sections.filter((s) => s.key !== 'challenges' && s.key !== 'outcome');
  const after = sections.filter((s) => s.key === 'challenges' || s.key === 'outcome');
  const blocks: { key: string; title: string; node: React.ReactNode; full?: boolean }[] = [
    ...before.map((s) => ({ key: s.key, title: t(`sections.${s.key}`), node: s.node })),
  ];
  if (project.technologies.length > 0)
    blocks.push({
      key: 'stack',
      title: t('stack'),
      node: (
        <ul className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech} dir="ltr" className="rounded-xs border border-line px-3 py-1.5 text-[14px] text-fg">
              {tech}
            </li>
          ))}
        </ul>
      ),
    });
  if (hasGallery || screenshotsNote)
    blocks.push({
      key: 'screenshots',
      title: t('sections.screenshots'),
      full: true,
      node: hasGallery ? (
        <ProjectGallery images={galleryImages} />
      ) : (
        <p className="flex items-center gap-3 border border-dashed border-line px-6 py-10 text-muted">
          <Lock className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
          {screenshotsNote}
        </p>
      ),
    });
  blocks.push(...after.map((s) => ({ key: s.key, title: t(`sections.${s.key}`), node: s.node })));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title[locale],
    description: project.description[locale],
    inLanguage: locale,
    url: localeUrl(locale, `/projects/${project.slug}`),
    ...(project.coverImage ? { image: `${siteUrl}${project.coverImage.src}` } : {}),
    ...(project.year ? { dateCreated: String(project.year) } : {}),
    keywords: project.technologies.join(', ') || undefined,
    creator: { '@type': 'Person', name: profile.name.en, alternateName: profile.name.ar, url: localeUrl(locale) },
    ...(project.liveUrl ? { sameAs: [project.liveUrl, project.githubUrl].filter(Boolean) } : project.githubUrl ? { sameAs: [project.githubUrl] } : {}),
  };

  return (
    <article className="pt-[72px]">
      <JsonLd data={jsonLd} />
      <header className="container-lux pt-12 lg:pt-20">
        <Link href="/projects" className="group inline-flex items-center gap-3 text-[13px] text-muted transition-colors hover:text-fg-strong">
          <ArrowLeft className="flip-rtl size-4 transition-transform duration-300 group-hover:-translate-x-1 rtl:group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
          {t('back')}
        </Link>

        <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <p className="eyebrow rise flex items-center gap-3 text-muted">
              <span className="tabular-nums text-gold-ink">{String(project.id).padStart(2, '0')}</span>
              <span aria-hidden className="h-px w-8 bg-gold/60" />
              <span>{tc(project.category)}</span>
            </p>
            <h1 className="display rise mt-8 text-balance text-[2.75rem] text-fg-strong sm:text-7xl lg:text-[6rem] ar:text-[2.4rem] sm:ar:text-6xl lg:ar:text-[4.6rem]" style={{ animationDelay: '80ms' }}>
              {project.title[locale]}
            </h1>
            <p className="rise mt-8 max-w-3xl text-xl text-muted sm:text-2xl ar:text-xl ar:leading-relaxed" style={{ animationDelay: '160ms' }}>
              {cs.introduction ?? project.description[locale]}
            </p>
          </div>
        </div>

        <dl className={cn('rise mt-14 grid grid-cols-2 border-t border-line', project.year ? 'sm:grid-cols-4' : 'sm:grid-cols-3')} style={{ animationDelay: '220ms' }}>
          <div className="border-b border-line py-5 pe-4 sm:border-b-0">
            <dt className="eyebrow text-muted">{t('category')}</dt>
            <dd className="mt-2 text-fg">{tc(project.category)}</dd>
          </div>
          <div className="border-b border-line py-5 pe-4 sm:border-b-0">
            <dt className="eyebrow text-muted">{t('status')}</dt>
            <dd className="mt-2 text-fg">
              {ts(project.status)}
              {project.statusNote && <span className="text-muted"> · {project.statusNote[locale]}</span>}
            </dd>
          </div>
          <div className="py-5 pe-4">
            <dt className="eyebrow text-muted">{t('visibility')}</dt>
            <dd className="mt-2 text-fg">{tv(project.visibility)}</dd>
          </div>
          {project.year && (
            <div className="py-5">
              <dt className="eyebrow text-muted">{t('year')}</dt>
              <dd className="mt-2 text-fg tabular-nums">{project.year}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <ProjectBadges project={project} />
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl} external aria-label={`${t('liveDemo')} (${project.title[locale]})`}>
                {t('liveDemo')}
                <ArrowUpRight className="flip-rtl size-4" strokeWidth={1.5} aria-hidden />
              </ButtonLink>
            )}
            {project.githubUrl && (
              <ButtonLink href={project.githubUrl} external variant="outline">
                <GitHubIcon className="size-4" />
                {t('source')}
              </ButtonLink>
            )}
            {!project.liveUrl && !project.githubUrl && project.visibility === 'private' && (
              <p className="inline-flex items-center gap-2 text-[13px] text-muted">
                <Lock className="size-3.5" strokeWidth={1.5} aria-hidden />
                {t('noLinks')}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Hero media */}
      <div className="container-lux mt-6">
        <div
          className={cn(
            'relative overflow-hidden rounded-xs border border-line',
            project.coverType === 'typographic' ? 'aspect-[4/3] sm:aspect-[21/9]' : project.coverImage?.device === 'mobile' ? 'aspect-[1/1] sm:aspect-[21/10]' : '',
          )}
          // Desktop captures are shown uncropped, at their own ratio.
          style={project.coverType === 'screenshot' && project.coverImage?.device === 'desktop' ? { aspectRatio: project.coverImage.width / project.coverImage.height } : undefined}
        >
          <ProjectCover project={project} size="lg" sizes="(min-width: 1320px) 1224px, 100vw" priority />
        </div>
      </div>

      {/* Case study: only sections with content, numbered in the order shown. */}
      <div className="container-lux section-pad !pt-24 lg:!pt-32">
        <div className="space-y-20 lg:space-y-28">
          {blocks.map((b, i) =>
            b.full ? (
              <section key={b.key} aria-labelledby={`sec-${b.key}`}>
                <Reveal>
                  <h2 id={`sec-${b.key}`} className="eyebrow flex items-center gap-3 text-muted">
                    <span className="tabular-nums text-gold-ink">{String(i + 1).padStart(2, '0')}</span>
                    {b.title}
                  </h2>
                </Reveal>
                <div className="mt-10">{b.node}</div>
              </section>
            ) : (
              <CaseSection key={b.key} id={`sec-${b.key}`} index={i + 1} title={b.title}>
                {b.node}
              </CaseSection>
            ),
          )}
        </div>
      </div>

      {/* Prev / next */}
      <nav aria-label={`${t('prev')} / ${t('next')}`} className="border-t border-line">
        <div className="container-lux grid sm:grid-cols-2">
          <Link href={`/projects/${prev.slug}`} className="group border-b border-line py-10 sm:border-e sm:border-b-0 sm:pe-10 lg:py-16">
            <span className="eyebrow flex items-center gap-3 text-muted">
              <ArrowLeft className="flip-rtl size-3.5 transition-transform duration-300 group-hover:-translate-x-1 rtl:group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
              {t('prev')}
            </span>
            <span className="mt-4 block text-2xl font-semibold tracking-[-0.02em] text-fg-strong transition-colors group-hover:text-gold-ink sm:text-3xl ar:text-2xl">{prev.title[locale]}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group py-10 text-end sm:ps-10 lg:py-16">
            <span className="eyebrow flex items-center justify-end gap-3 text-muted">
              {t('next')}
              <ArrowRight className="flip-rtl size-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" strokeWidth={1.5} aria-hidden />
            </span>
            <span className="mt-4 block text-2xl font-semibold tracking-[-0.02em] text-fg-strong transition-colors group-hover:text-gold-ink sm:text-3xl ar:text-2xl">{next.title[locale]}</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}

function CaseSection({ id, index, title, children }: { id: string; index: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <Reveal className="lg:col-span-3">
        <h2 id={id} className="eyebrow flex items-center gap-3 text-muted lg:pt-2">
          <span className="tabular-nums text-gold-ink">{String(index).padStart(2, '0')}</span>
          {title}
        </h2>
      </Reveal>
      <Reveal delay={0.05} className="max-w-3xl text-lg leading-relaxed text-fg/90 lg:col-span-8 ar:leading-[1.9]">
        {children}
      </Reveal>
    </section>
  );
}
