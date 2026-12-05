import { ArrowUpRight, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { socialLinks } from '@/data/social-links';
import { Reveal } from '@/components/animations/Reveal';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/Icons';
import { ContactForm } from './ContactForm';
import { MessageCircle } from 'lucide-react';

const icons = {
  email: (p: { className?: string }) => <Mail {...p} strokeWidth={1.5} aria-hidden />,
  github: (p: { className?: string }) => <GitHubIcon {...p} />,
  linkedin: (p: { className?: string }) => <LinkedInIcon {...p} />,
  whatsapp: (p: { className?: string }) => <MessageCircle {...p} strokeWidth={1.5} aria-hidden />,
};

export function Contact() {
  const t = useTranslations('contact');

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad border-t border-line bg-bg-2">
      <div className="container-lux grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="tabular-nums text-gold-ink">08</span>
              <span aria-hidden className="h-px w-8 bg-gold/60" />
              <span>{t('label')}</span>
            </p>
          </Reveal>
          <Reveal>
            <h2 id="contact-title" className="display mt-8 text-balance text-[2.6rem] text-fg-strong sm:text-6xl lg:text-[4.25rem] ar:text-[2.25rem] sm:ar:text-5xl lg:ar:text-[3.4rem]">
              {t('title')}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-8 max-w-md text-lg text-muted">{t('intro')}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <p className="eyebrow text-muted">{t('direct')}</p>
            <ul className="mt-4 border-t border-line">
              {socialLinks.map((l) => {
                const Icon = icons[l.key];
                return (
                  <li key={l.key} className="border-b border-line">
                    <a
                      href={l.href}
                      {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center justify-between gap-4 py-4 text-fg transition-colors hover:text-fg-strong"
                    >
                      <span className="flex items-center gap-4">
                        <Icon className="size-4 text-muted transition-colors group-hover:text-gold" />
                        <span dir="ltr">{l.label}</span>
                      </span>
                      <ArrowUpRight className="flip-rtl size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.5} aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative lg:col-span-6 lg:col-start-7 lg:pt-24">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
