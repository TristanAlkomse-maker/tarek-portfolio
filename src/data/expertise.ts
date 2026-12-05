import type { ProjectCategory } from '@/types';
import { projects, projectInCategory } from './projects';

export type ExpertiseKey = 'web' | 'erp' | 'pos' | 'ecommerce' | 'mobile' | 'automation';

/** Copy lives in messages `expertise.items.<key>`. Technologies must exist in technologies.ts. */
export const expertise: { key: ExpertiseKey; category: ProjectCategory; technologies: string[] }[] = [
  { key: 'web', category: 'web', technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS'] },
  { key: 'erp', category: 'erp', technologies: ['Django + DRF', 'Python', 'PostgreSQL', 'SQL'] },
  { key: 'pos', category: 'pos', technologies: ['Django + DRF', 'JWT auth', 'PostgreSQL', 'GitHub Actions (CI)'] },
  { key: 'ecommerce', category: 'ecommerce', technologies: ['JavaScript', 'React', 'Supabase (PostgreSQL)', 'Supabase Auth'] },
  { key: 'mobile', category: 'mobile', technologies: ['React Native (Expo)', 'Flutter', 'TypeScript', 'i18n (i18next)'] },
  { key: 'automation', category: 'automation', technologies: ['REST APIs', 'Node.js', 'Python', 'GitHub Actions (CI)'] },
];

/** Number of projects for a category; the "View projects" link is hidden when 0. */
export function projectCount(category: ProjectCategory) {
  return projects.filter((p) => projectInCategory(p, category)).length;
}
