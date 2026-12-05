import { cn } from '@/lib/cn';
import { Reveal } from '@/components/animations/Reveal';

/** "01 — Label" eyebrow + large title (+ optional intro), editorial style. */
export function SectionHeading({
  index,
  label,
  title,
  intro,
  className,
  titleClassName,
  as: Tag = 'h2',
  id,
}: {
  index?: string;
  label: string;
  title: string;
  intro?: string;
  className?: string;
  titleClassName?: string;
  as?: 'h1' | 'h2';
  id?: string;
}) {
  return (
    <div className={cn('grid gap-8 lg:grid-cols-12 lg:gap-10', className)}>
      <Reveal className="lg:col-span-3">
        <p className="eyebrow flex items-center gap-3 text-muted">
          {index && <span className="tabular-nums text-gold-ink">{index}</span>}
          {index && <span aria-hidden className="h-px w-8 bg-gold/60" />}
          <span>{label}</span>
        </p>
      </Reveal>
      <div className="lg:col-span-9">
        <Reveal>
          <Tag id={id} className={cn('display text-balance text-[2.5rem] text-fg-strong sm:text-6xl lg:text-[4.75rem] ar:text-[2.125rem] sm:ar:text-5xl lg:ar:text-[3.75rem]', titleClassName)}>
            {title}
          </Tag>
        </Reveal>
        {intro && (
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-2xl text-base text-muted sm:text-lg">{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
