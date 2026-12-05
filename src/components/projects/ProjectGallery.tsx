'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { GalleryImage } from '@/types';
import { PhoneShot } from './DeviceFrame';
import { cn } from '@/lib/cn';

/**
 * Screenshot gallery. Desktop captures sit in an editorial grid; mobile captures are grouped
 * in device frames on a dark surface. Every image opens a keyboard-accessible lightbox.
 */
export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const locale = useLocale() as 'en' | 'ar';
  const isRtl = locale === 'ar';
  const t = useTranslations('project');
  const [open, setOpen] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const desktop = images.map((img, i) => ({ img, i })).filter((x) => x.img.device === 'desktop');
  const mobile = images.map((img, i) => ({ img, i })).filter((x) => x.img.device === 'mobile');
  const lead = desktop[0] && desktop[0].img.width / desktop[0].img.height >= 1.3 ? desktop[0] : null;
  const others = lead ? desktop.slice(1) : desktop;

  const close = useCallback(() => {
    setOpen(null);
    requestAnimationFrame(() => lastTrigger.current?.focus());
  }, []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(isRtl ? -1 : 1);
      else if (e.key === 'ArrowLeft') step(isRtl ? 1 : -1);
      else if (e.key === 'Tab') {
        // Keep focus inside the dialog.
        const nodes = Array.from(document.querySelectorAll<HTMLElement>('#lightbox button'));
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step, isRtl]);

  const trigger = (i: number) => (e: React.MouseEvent<HTMLButtonElement>) => {
    lastTrigger.current = e.currentTarget;
    setOpen(i);
  };

  const current = open !== null ? images[open] : null;

  return (
    <>
      {desktop.length > 0 && (
        <div>
          {/* A wide first capture leads at full width; portrait crops are never blown up. */}
          {lead && <Shot img={lead.img} index={lead.i} total={images.length} locale={locale} lead onOpen={trigger(lead.i)} label={t('openImage', { index: lead.i + 1, total: images.length })} />}
          {/* The rest in a two-column masonry: real captures vary in size and ratio. */}
          {others.length > 0 && (
            <div className={cn('gap-6 sm:columns-2 lg:gap-8', lead && 'mt-8 lg:mt-10')}>
              {others.map(({ img, i }) => (
                <Shot key={img.src} img={img} index={i} total={images.length} locale={locale} onOpen={trigger(i)} label={t('openImage', { index: i + 1, total: images.length })} />
              ))}
            </div>
          )}
        </div>
      )}

      {mobile.length > 0 && (
        <div className={cn('rounded-xs border border-line bg-[#141414] px-6 py-12 sm:px-12 sm:py-16 light:bg-[#1c1b19]', desktop.length > 0 && 'mt-2')}>
          <ul className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:thin] sm:flex-wrap sm:justify-center sm:gap-x-8 sm:gap-y-12 sm:overflow-visible">
            {mobile.map(({ img, i }) => (
              <li key={img.src} className="shrink-0 snap-center">
                <figure>
                  <button type="button" onClick={trigger(i)} className="group block w-full" aria-label={t('openImage', { index: i + 1, total: images.length })}>
                    <PhoneShot image={img} alt={img.alt[locale]} sizes="(min-width: 640px) 250px, 60vw" className="h-[400px] w-auto transition-transform duration-700 ease-[var(--ease-lux)] group-hover:-translate-y-1.5 sm:h-[480px]" />
                  </button>
                  <figcaption className="mx-auto mt-4 max-w-[220px] text-center text-[13px] text-[#a19f9a]">{img.alt[locale]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      )}

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            id="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={t('lightbox')}
            className="fixed inset-0 z-[70] flex flex-col bg-[#0b0b0b]/96 text-[#f4f1ea] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div className="flex items-center justify-between px-5 py-4 sm:px-8">
              <p className="text-[13px] tabular-nums text-[#a19f9a]">
                {open + 1} / {images.length}
                <span className="ms-4 text-[#f4f1ea]">{current.alt[locale]}</span>
              </p>
              <button ref={closeBtn} type="button" onClick={close} className="flex size-10 items-center justify-center border border-[#33312e] transition-colors hover:border-[#c6ae82]" aria-label={t('close')}>
                <X className="size-4" strokeWidth={1.5} aria-hidden />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
              <motion.div
                key={current.src}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={cn('relative h-full w-full', current.device === 'mobile' && 'max-w-[min(420px,100%)]')}
              >
                <Image src={current.src} alt={current.alt[locale]} fill sizes="100vw" className="object-contain" />
              </motion.div>
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute start-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center border border-[#33312e] bg-[#0b0b0b]/70 transition-colors hover:border-[#c6ae82] sm:start-6"
                    aria-label={t('prevImage')}
                  >
                    <ChevronLeft className="flip-rtl size-5" strokeWidth={1.25} aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute end-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center border border-[#33312e] bg-[#0b0b0b]/70 transition-colors hover:border-[#c6ae82] sm:end-6"
                    aria-label={t('nextImage')}
                  >
                    <ChevronRight className="flip-rtl size-5" strokeWidth={1.25} aria-hidden />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Shot({
  img,
  locale,
  lead,
  onOpen,
  label,
}: {
  img: GalleryImage;
  index: number;
  total: number;
  locale: 'en' | 'ar';
  lead?: boolean;
  onOpen: (e: React.MouseEvent<HTMLButtonElement>) => void;
  label: string;
}) {
  return (
    <figure className={cn(!lead && 'mb-6 break-inside-avoid lg:mb-8')}>
      <button type="button" onClick={onOpen} className="group relative block w-full overflow-hidden rounded-xs border border-line bg-surface" aria-label={label}>
        <Image
          src={img.src}
          alt={img.alt[locale]}
          width={img.width}
          height={img.height}
          sizes={lead ? '(min-width: 1320px) 1224px, 100vw' : '(min-width: 1320px) 600px, (min-width: 640px) 50vw, 100vw'}
          className="h-auto w-full transition-transform duration-[900ms] ease-[var(--ease-lux)] group-hover:scale-[1.02]"
        />
        <span className="absolute end-4 top-4 flex size-9 items-center justify-center bg-bg/80 text-fg opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Expand className="size-4" strokeWidth={1.5} aria-hidden />
        </span>
      </button>
      <figcaption className="mt-3 text-[13px] text-muted">{img.alt[locale]}</figcaption>
    </figure>
  );
}
