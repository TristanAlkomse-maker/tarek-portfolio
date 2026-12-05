import { profile } from '@/config/profile';

export type SocialKey = 'email' | 'github' | 'linkedin' | 'whatsapp';
export type SocialLink = { key: SocialKey; href: string; label: string };

/** Derived from profile.ts. Links that are null are dropped automatically. */
const all: (SocialLink | null)[] = [
  { key: 'email', href: `mailto:${profile.email}`, label: profile.email },
  profile.whatsapp ? { key: 'whatsapp', href: `https://wa.me/${profile.whatsapp}`, label: profile.whatsappDisplay } : null,
  profile.linkedin ? { key: 'linkedin', href: profile.linkedin, label: 'LinkedIn' } : null,
  profile.github ? { key: 'github', href: profile.github, label: 'GitHub' } : null,
];

export const socialLinks: SocialLink[] = all.filter((l): l is SocialLink => l !== null);
