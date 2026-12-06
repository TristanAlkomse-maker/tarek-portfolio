import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildMetadata, localeUrl } from '@/lib/seo';
import { profile, siteUrl } from '@/config/profile';
import { technologies } from '@/data/technologies';
import { JsonLd } from '@/components/seo/JsonLd';
import { assertLocale } from '@/lib/locale';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Expertise } from '@/components/sections/Expertise';
import { Services } from '@/components/sections/Services';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { TechnologyStack } from '@/components/sections/TechnologyStack';
import { Philosophy } from '@/components/sections/Philosophy';
import { Process } from '@/components/sections/Process';
import { Contact } from '@/components/sections/Contact';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta' });
  return buildMetadata({ locale, path: '/', title: t('title'), description: t('description') });
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = assertLocale(locale);
  setRequestLocale(loc);
  const t = await getTranslations({ locale: loc, namespace: 'meta' });
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name.en,
    alternateName: profile.name.ar,
    jobTitle: profile.title[loc],
    description: t('description'),
    url: localeUrl(loc),
    image: `${siteUrl}${profile.portrait}`,
    email: `mailto:${profile.email}`,
    ...(profile.whatsapp ? { telephone: `+${profile.whatsapp}` } : {}),
    address: { '@type': 'PostalAddress', addressLocality: loc === 'ar' ? 'طرابلس' : 'Tripoli', addressCountry: 'LY' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Belarusian State University of Informatics and Radioelectronics' },
      { '@type': 'CollegeOrUniversity', name: 'Belarusian State University' },
    ],
    knowsLanguage: ['ar', 'en', 'ru'],
    knowsAbout: technologies.map((x) => x.name),
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
  };
  return (
    <>
      <JsonLd data={person} />
      <Hero />
      <About />
      <Expertise />
      <Services />
      <SelectedWork />
      <TechnologyStack />
      <Philosophy />
      <Process />
      <Contact />
    </>
  );
}
