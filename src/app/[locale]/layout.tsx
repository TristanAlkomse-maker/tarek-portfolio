import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { siteUrl, profile } from '@/config/profile';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { manrope, arDisplay, arBody } from '@/lib/fonts';
import { themeScript } from '@/lib/theme-script';
import { getTranslations } from 'next-intl/server';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#101010' },
    { media: '(prefers-color-scheme: light)', color: '#F7F6F2' },
  ],
  colorScheme: 'dark light',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('title'), template: `%s` },
    description: t('description'),
    applicationName: profile.name[locale],
    authors: [{ name: profile.name.en, url: siteUrl }],
    creator: profile.name.en,
    formatDetection: { telephone: false, email: false, address: false },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const t = await getTranslations({ locale, namespace: 'nav' });

  return (
    <html
      lang={locale}
      dir={dir}
      data-theme="dark"
      className={`${manrope.variable} ${arDisplay.variable} ${arBody.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body>
        <NextIntlClientProvider>
          <a
            href="#main"
            className="fixed start-4 top-3 z-[60] -translate-y-20 bg-invert-bg px-4 py-2 text-sm font-semibold text-invert-fg transition-transform focus:translate-y-0"
          >
            {t('skip')}
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
