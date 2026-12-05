import type { Localized } from '@/types';

/**
 * Central personal information. Edit this file to update contact details site-wide.
 * Set a link to `null` to hide it everywhere.
 */
export const profile = {
  name: { en: 'TAREK MUKHTAR', ar: 'طارق مختار' } satisfies Localized,
  title: { en: 'Full-Stack Developer', ar: 'مطوّر Full-Stack' } satisfies Localized,
  location: { en: 'Tripoli, Libya', ar: 'طرابلس، ليبيا' } satisfies Localized,
  email: '11talkomse@gmail.com',
  github: 'https://github.com/TristanAlkomse-maker' as string | null,
  /** Full international number without "+" or spaces, e.g. "218910000000". */
  whatsapp: '218930544909' as string | null,
  /** How the WhatsApp number is displayed. */
  whatsappDisplay: '+218 93 054 4909',
  linkedin: 'https://www.linkedin.com/in/tariq-mokhtar/' as string | null,
  cvUrl: '/documents/Tarek-Mukhtar-CV.pdf' as string | null,
  portrait: '/images/profile/tarek.webp',
  /**
   * Availability pill in the hero. Hidden while `enabled` is false.
   * status: 'available' | 'limited' | 'unavailable'
   */
  availability: {
    enabled: false,
    status: 'available' as 'available' | 'limited' | 'unavailable',
  },
  languages: [
    { name: { en: 'Arabic', ar: 'العربية' }, level: { en: 'Native', ar: 'اللغة الأم' } },
    { name: { en: 'English', ar: 'الإنجليزية' }, level: { en: 'B2', ar: 'B2' } },
    { name: { en: 'Russian', ar: 'الروسية' }, level: { en: 'B2', ar: 'B2' } },
  ],
} as const;

/**
 * Public base URL for canonical links, hreflang, sitemap and Open Graph.
 * Set NEXT_PUBLIC_SITE_URL in production. On Vercel the production domain is used automatically.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3100')
).replace(/\/$/, '');
