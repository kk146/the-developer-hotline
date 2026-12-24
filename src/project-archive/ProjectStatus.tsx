import type { ProjectStatusType } from '@/types/project';
import { STATUS_META } from './projectStatusMeta';
import { cn } from '@/utils/cn';

interface ProjectStatusProps {
  status: ProjectStatusType;
  className?: string;
}

export function ProjectStatus({ status, className }: ProjectStatusProps) {
  const meta = STATUS_META[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]',
        meta.badgeClass,
        className,
      )}
    >
      <span
        className={cn('h-1.5 w-1.5 rounded-full', meta.dotClass)}
        aria-hidden="true"
      />
      {meta.label}
    </span>
  );
}
