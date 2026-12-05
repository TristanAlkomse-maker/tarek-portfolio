import type { TechCategory, Technology } from '@/types';

/**
 * Verified technologies only. Add an entry only if Tarek has used it in real work.
 * `level` exists but is intentionally left undefined (no skill bars, no percentages).
 */
export const technologies: Technology[] = [
  { name: 'HTML', category: 'frontend' },
  { name: 'CSS', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'React', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'Vite', category: 'frontend' },
  { name: 'PWA', category: 'frontend' },

  { name: 'Node.js', category: 'backend' },
  { name: 'Express', category: 'backend' },
  { name: 'Python', category: 'backend' },
  { name: 'Django + DRF', category: 'backend' },

  { name: 'React Native (Expo)', category: 'mobile' },
  { name: 'Flutter', category: 'mobile' },

  { name: 'Supabase (PostgreSQL)', category: 'databases' },
  { name: 'PostgreSQL', category: 'databases' },
  { name: 'SQLite', category: 'databases' },
  { name: 'SQL', category: 'databases' },

  { name: 'REST APIs', category: 'apis' },
  { name: 'JWT auth', category: 'apis' },
  { name: 'Supabase Auth', category: 'apis' },
  { name: 'i18n (i18next)', category: 'apis' },

  { name: 'Git', category: 'devops' },
  { name: 'GitHub Actions (CI)', category: 'devops' },
  { name: 'Netlify', category: 'devops' },
  { name: 'Vercel', category: 'devops' },

  { name: 'Canva', category: 'design' },
  { name: 'Claude Design (UI prototyping)', category: 'design' },
];

export const techCategoryOrder: TechCategory[] = ['frontend', 'backend', 'mobile', 'databases', 'apis', 'devops', 'design'];

export const techByCategory = techCategoryOrder.map((category) => ({
  category,
  items: technologies.filter((t) => t.category === category),
}));
