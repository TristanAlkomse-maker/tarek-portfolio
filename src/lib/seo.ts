import type { Metadata } from 'next';
import { siteUrl, profile } from '@/config/profile';
import { routing, type Locale } from '@/i18n/routing';

/** Absolute URL for a locale + path ("/" for home). */
export function localeUrl(locale: Locale, path = '/') {
  return `${siteUrl}/${locale}${path === '/' ? '' : path}`;
}

/** Per-locale metadata with canonical, hreflang alternates and Open Graph. */
export function buildMetadata({
  locale,
  path = '/',
  title,
  description,
  type = 'website',
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
}): Metadata {
  const languages: Record<string, string> = Object.fromEntries(routing.locales.map((l) => [l, localeUrl(l, path)]));
  languages['x-default'] = localeUrl(routing.defaultLocale, path);
  return {
    title,
    description,
    alternates: { canonical: localeUrl(locale, path), languages },
    openGraph: {
      type,
      title,
      description,
      url: localeUrl(locale, path),
      siteName: profile.name[locale],
      locale: locale === 'ar' ? 'ar_LY' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_LY'],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
