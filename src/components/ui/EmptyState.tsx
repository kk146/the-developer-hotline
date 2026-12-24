import type { ReactNode } from 'react';
import { FolderOpen } from 'lucide-react';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-gold/60 bg-cream/65 px-6 py-12 text-center',
        className,
      )}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-ivory text-burgundy">
        <FolderOpen className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="font-display text-2xl font-semibold text-burgundy-deep">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm text-ink-muted leading-relaxed">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
