import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { assertLocale } from '@/lib/locale';
import { buildMetadata } from '@/lib/seo';
import { ProjectsExplorer } from '@/components/projects/ProjectsExplorer';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { placeProjects } from '@/lib/project-layout';
import { projects, sortProjects } from '@/data/projects';
import { Reveal } from '@/components/animations/Reveal';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta' });
  return buildMetadata({ locale, path: '/projects', title: t('projectsTitle'), description: t('projectsDescription') });
}

/** Static fallback (all projects) rendered until the client explorer reads the URL. */
function AllProjectsFallback() {
  return (
    <ul className="mt-[7.5rem] grid gap-x-10 gap-y-20 lg:grid-cols-12 lg:gap-y-24">
      {placeProjects(sortProjects(projects)).map((pl, i) => (
        <li key={pl.project.slug} className={pl.span === 8 ? 'lg:col-span-8' : pl.span === 4 ? 'lg:col-span-4' : 'lg:col-span-6'}>
          <ProjectCard project={pl.project} size={pl.size} index={i + 1} />
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'projectsPage' });

  return (
    <div className="pt-[72px]">
      <section className="container-lux pt-16 pb-24 lg:pt-28 lg:pb-40" aria-labelledby="projects-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="tabular-nums text-gold-ink">{String(projects.length).padStart(2, '0')}</span>
              <span aria-hidden className="h-px w-8 bg-gold/60" />
              <span>{t('label')}</span>
            </p>
          </Reveal>
          <div className="lg:col-span-9">
            <h1 id="projects-title" className="display rise text-[3.5rem] text-fg-strong sm:text-8xl lg:text-[8.5rem] ar:text-[3rem] sm:ar:text-7xl lg:ar:text-[6.5rem]">
              {t('title')}
            </h1>
            <p className="rise mt-8 max-w-2xl text-lg text-muted" style={{ animationDelay: '120ms' }}>
              {t('intro')}
            </p>
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <Suspense fallback={<AllProjectsFallback />}>
            <ProjectsExplorer />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
