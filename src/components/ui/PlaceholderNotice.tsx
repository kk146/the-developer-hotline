import { Info } from 'lucide-react';
import { cn } from '@/utils/cn';

interface PlaceholderNoticeProps {
  title?: string;
  message: string;
  fileHint?: string;
  className?: string;
}

export function PlaceholderNotice({
  title = 'Editable Portfolio Content',
  message,
  fileHint,
  className,
}: PlaceholderNoticeProps) {
  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-3 rounded-2xl border border-pink-gloss/55 bg-white/75 px-4 py-3 text-sm text-ink-muted backdrop-blur-sm',
        className,
      )}
    >
      <Info
        className="mt-0.5 h-4 w-4 shrink-0 text-rose-accent"
        aria-hidden="true"
      />
      <div className="space-y-1">
        <p className="font-medium text-burgundy-deep">{title}</p>
        <p className="leading-relaxed">{message}</p>
        {fileHint && (
          <p className="font-mono text-xs text-ink-subtle">
            Update in:{' '}
            <code className="rounded-md bg-blush-soft px-1.5 py-0.5 text-burgundy">
              {fileHint}
            </code>
          </p>
        )}
      </div>
    </div>
  );
}
