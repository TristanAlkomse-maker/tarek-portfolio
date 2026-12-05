import { useLocale, useTranslations } from 'next-intl';
import type { Project } from '@/types';
import { cn } from '@/lib/cn';

/** Visibility + status labels. Always truthful: public / private client / concept, live / in progress / completed. */
export function ProjectBadges({ project, className }: { project: Project; className?: string }) {
  const tv = useTranslations('visibility');
  const ts = useTranslations('status');
  const locale = useLocale() as 'en' | 'ar';
  const status = ts(project.status) + (project.statusNote ? ` · ${project.statusNote[locale]}` : '');
  return (
    <ul className={cn('flex flex-wrap items-center gap-2', className)}>
      <li className="eyebrow inline-flex items-center rounded-xs border border-line px-2 py-1 !text-[10px] text-muted ar:!text-[12px]">
        {tv(project.visibility)}
      </li>
      <li className="eyebrow inline-flex items-center gap-1.5 rounded-xs border border-line px-2 py-1 !text-[10px] text-fg ar:!text-[12px]">
        <span
          aria-hidden
          className={cn(
            'size-1.5 rounded-full',
            project.status === 'live' && 'bg-[#8FB98B]',
            project.status === 'in-progress' && 'bg-gold',
            (project.status === 'completed' || project.status === 'concept') && 'bg-muted',
          )}
        />
        {status}
      </li>
    </ul>
  );
}
