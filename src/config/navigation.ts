/** Primary navigation. `section` items scroll to an id on the home page. */
export const navItems = [
  { key: 'about', section: 'about' },
  { key: 'expertise', section: 'expertise' },
  { key: 'projects', href: '/projects', section: 'work' },
  { key: 'services', section: 'services' },
  { key: 'contact', section: 'contact' },
] as const;

export type NavKey = (typeof navItems)[number]['key'];
