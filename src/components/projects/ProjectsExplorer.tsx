'use client';

import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { useCallback, useMemo, useState, useEffect } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { projectCategories, projectInCategory, projects, sortProjects } from '@/data/projects';
import { placeProjects } from '@/lib/project-layout';
import type { ProjectCategory } from '@/types';
import { ProjectFilters } from './ProjectFilters';
import { ProjectGrid } from './ProjectGrid';
import { ProjectCard } from './ProjectCard';

function parseCategory(v: string | null): ProjectCategory | 'all' {
  return v && (projectCategories as string[]).includes(v) ? (v as ProjectCategory) : 'all';
}

/** Filterable project index. The category lives in the URL (?category=erp) so filtered views are shareable. */
export function ProjectsExplorer() {
  const t = useTranslations('projectsPage');
  const tw = useTranslations('work');
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [active, setActive] = useState<ProjectCategory | 'all'>(() => parseCategory(params.get('category')));

  useEffect(() => setActive(parseCategory(params.get('category'))), [params]);

  const categories = useMemo(
    () => projectCategories.map((c) => ({ c, count: projects.filter((p) => projectInCategory(p, c)).length })).filter((x) => x.count > 0),
    [],
  );

  const list = useMemo(() => sortProjects(active === 'all' ? projects : projects.filter((p) => projectInCategory(p, active))), [active]);
  const placements = useMemo(() => placeProjects(list), [list]);

  const onChange = useCallback(
    (c: ProjectCategory | 'all') => {
      setActive(c);
      router.replace(c === 'all' ? pathname : { pathname, query: { category: c } }, { scroll: false });
    },
    [router, pathname],
  );

  return (
    <div>
      <ProjectFilters categories={categories} active={active} onChange={onChange} total={projects.length} />
      <p className="mt-6 text-[13px] text-muted" aria-live="polite">
        {tw('count', { count: list.length })}
      </p>
      <div className="mt-12 lg:mt-16">
        {placements.length === 0 ? (
          <p className="py-20 text-muted">{t('empty')}</p>
        ) : (
          <ProjectGrid
            items={placements.map((pl, i) => ({
              key: pl.project.slug,
              span: pl.span,
              node: <ProjectCard project={pl.project} size={pl.size} index={i + 1} />,
            }))}
          />
        )}
      </div>
    </div>
  );
}
