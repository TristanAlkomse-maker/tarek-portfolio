'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Check, LoaderCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { contactSchema, projectTypes, type ContactInput } from '@/lib/contact-schema';
import { profile } from '@/config/profile';
import { buttonClass } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'success' } | { kind: 'error'; reason: 'generic' | 'unavailable' | 'rate' };

const field =
  'block w-full rounded-none border-0 border-b border-line bg-transparent px-0 py-3 text-base text-fg-strong placeholder:text-muted/70 transition-colors duration-300 focus:border-gold focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-[#d38b7c]';

export function ContactForm() {
  const t = useTranslations('contact.form');
  const locale = useLocale();
  const uid = useId();
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', budget: '', details: '' },
  });

  useEffect(() => {
    if (status.kind === 'success' || status.kind === 'error') statusRef.current?.focus();
  }, [status]);

  async function onSubmit(values: ContactInput) {
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, locale, company: honeypot.current?.value ?? '', startedAt: startedAt.current }),
      });
      // Success is only shown when the server confirms delivery (2xx from the email provider).
      if (res.ok) {
        setStatus({ kind: 'success' });
        reset();
        return;
      }
      setStatus({ kind: 'error', reason: res.status === 503 ? 'unavailable' : res.status === 429 ? 'rate' : 'generic' });
    } catch {
      setStatus({ kind: 'error', reason: 'generic' });
    }
  }

  const err = (key?: string) => (key ? t(`errors.${key}` as 'errors.nameMin') : undefined);
  const mailto = `mailto:${profile.email}`;

  if (status.kind === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex min-h-[420px] flex-col justify-center border border-line bg-bg p-10 outline-none">
        <span className="flex size-10 items-center justify-center border border-gold text-gold">
          <Check className="size-4" strokeWidth={1.5} aria-hidden />
        </span>
        <p className="mt-8 max-w-md text-2xl font-medium tracking-[-0.02em] text-fg-strong ar:text-xl ar:leading-relaxed">{t('success')}</p>
      </div>
    );
  }

  const ids = { name: `${uid}-name`, email: `${uid}-email`, type: `${uid}-type`, budget: `${uid}-budget`, details: `${uid}-details` };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10" aria-busy={status.kind === 'sending'}>
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <label htmlFor={ids.name} className="eyebrow text-muted">{t('name')}</label>
          <input id={ids.name} autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${ids.name}-e` : undefined} {...register('name')} />
          {errors.name && <p id={`${ids.name}-e`} className="mt-2 text-[13px] text-[#d38b7c]">{err(errors.name.message)}</p>}
        </div>
        <div>
          <label htmlFor={ids.email} className="eyebrow text-muted">{t('email')}</label>
          <input id={ids.email} type="email" dir="ltr" autoComplete="email" inputMode="email" className={cn(field, 'rtl:text-right')} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${ids.email}-e` : undefined} {...register('email')} />
          {errors.email && <p id={`${ids.email}-e`} className="mt-2 text-[13px] text-[#d38b7c]">{err(errors.email.message)}</p>}
        </div>
      </div>

      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <label htmlFor={ids.type} className="eyebrow text-muted">{t('projectType')}</label>
          <div className="relative">
            <select id={ids.type} defaultValue="" className={cn(field, 'cursor-pointer appearance-none pe-8')} aria-invalid={!!errors.projectType} aria-describedby={errors.projectType ? `${ids.type}-e` : undefined} {...register('projectType')}>
              <option value="" disabled className="bg-bg-2">{t('selectType')}</option>
              {projectTypes.map((p) => (
                <option key={p} value={p} className="bg-bg-2 text-fg">{t(`types.${p}`)}</option>
              ))}
            </select>
            <span aria-hidden className="pointer-events-none absolute end-1 top-1/2 size-2 -translate-y-1/2 rotate-45 border-r border-b border-muted" />
          </div>
          {errors.projectType && <p id={`${ids.type}-e`} className="mt-2 text-[13px] text-[#d38b7c]">{err(errors.projectType.message)}</p>}
        </div>
        <div>
          <label htmlFor={ids.budget} className="eyebrow text-muted">
            {t('budget')} <span className="normal-case tracking-normal text-muted">({t('optional')})</span>
          </label>
          <input id={ids.budget} className={field} placeholder={t('budgetPlaceholder')} aria-invalid={!!errors.budget} {...register('budget')} />
          {errors.budget && <p className="mt-2 text-[13px] text-[#d38b7c]">{err(errors.budget.message)}</p>}
        </div>
      </div>

      <div>
        <label htmlFor={ids.details} className="eyebrow text-muted">{t('details')}</label>
        <textarea id={ids.details} rows={5} className={cn(field, 'resize-y')} placeholder={t('detailsPlaceholder')} aria-invalid={!!errors.details} aria-describedby={errors.details ? `${ids.details}-e` : undefined} {...register('details')} />
        {errors.details && <p id={`${ids.details}-e`} className="mt-2 text-[13px] text-[#d38b7c]">{err(errors.details.message)}</p>}
      </div>

      {/* Honeypot: invisible to people, tempting to bots. */}
      <div aria-hidden className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-company`}>{t('honeypot')}</label>
        <input ref={honeypot} id={`${uid}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {status.kind === 'error' && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="border-s-2 border-[#d38b7c] bg-bg py-4 ps-5 pe-4 text-[15px] text-fg outline-none">
          <p>
            {t(status.reason === 'unavailable' ? 'errorUnavailable' : status.reason === 'rate' ? 'errorRate' : 'errorGeneric', { email: profile.email })}
          </p>
          <a href={mailto} className="mt-3 inline-block border-b border-gold pb-0.5 text-[13px] font-semibold text-fg-strong">
            {t('emailMe')}
          </a>
        </div>
      )}

      <button type="submit" disabled={status.kind === 'sending'} className={buttonClass('solid', 'w-full sm:w-auto')}>
        {status.kind === 'sending' ? (
          <>
            <LoaderCircle className="size-4 animate-spin" strokeWidth={1.5} aria-hidden />
            {t('sending')}
          </>
        ) : (
          <>
            {t('submit')}
            <ArrowRight className="flip-rtl size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" strokeWidth={1.5} aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
