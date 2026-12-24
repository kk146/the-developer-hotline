import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
import { TELEPHONE_DIRECTORY } from '@/data/directory';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { cn } from '@/utils/cn';

interface DirectoryCardProps {
  activeDigit: number | null;
  onDialDigit: (digit: number) => void;
}

export function DirectoryCard({
  activeDigit,
  onDialDigit,
}: DirectoryCardProps) {
  return (
    <EditorialCard accent="burgundy" className="p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4 border-b border-pink-gloss/35 pb-4">
        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-rose-accent">
            Hotline Directory
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold italic text-burgundy-deep">
            Dial a Number
          </h2>
        </div>
        <span className="rounded-full border border-gold/60 bg-blush-soft px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-burgundy-deep">
          Ext. 1 – 9
        </span>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-ink-muted">
        Spin the pink rotary dial, click any extension below, or press keys{' '}
        <kbd className="rounded-md border border-pink-gloss/55 bg-blush-soft px-1.5 py-0.5 font-mono text-[11px] text-burgundy-deep">
          1
        </kbd>
        –
        <kbd className="rounded-md border border-pink-gloss/55 bg-blush-soft px-1.5 py-0.5 font-mono text-[11px] text-burgundy-deep">
          9
        </kbd>
        .
      </p>

      <ol
        className="mt-4 divide-y divide-pink-gloss/25"
        aria-label="Hotline extensions 1 through 9"
      >
        {TELEPHONE_DIRECTORY.map((entry) => {
          const isActive = activeDigit === entry.digit;
          return (
            <li
              key={entry.digit}
              className={cn(
                'group flex items-center justify-between gap-2 py-2.5 transition-colors',
                isActive && 'bg-blush/45 -mx-2.5 px-2.5 rounded-2xl',
              )}
            >
              <button
                type="button"
                onClick={() => onDialDigit(entry.digit)}
                className="flex min-w-0 flex-1 items-center gap-3.5 text-left cursor-pointer"
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all',
                    isActive
                      ? 'border-rose-accent bg-gradient-to-br from-rose-accent to-burgundy text-white shadow-xs'
                      : 'border-gold/65 bg-blush-soft text-burgundy-deep group-hover:border-rose-accent group-hover:bg-blush',
                  )}
                >
                  {entry.digit}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-lg font-bold text-burgundy-deep group-hover:text-rose-accent">
                      {entry.label}
                    </span>
                    {entry.digit === 3 && (
                      <span className="rounded-full bg-blush px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-rose-accent">
                        Archive
                      </span>
                    )}
                  </div>
                  <p className="truncate text-xs text-ink-subtle">
                    {entry.tagline}
                  </p>
                </div>
              </button>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => onDialDigit(entry.digit)}
                  aria-label={`Dial ${entry.digit} for ${entry.label}`}
                  title={`Dial ${entry.digit}`}
                  className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-ink-subtle transition-colors hover:border-pink-gloss/60 hover:bg-blush-soft hover:text-rose-accent cursor-pointer"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <Link
                  to={entry.route}
                  aria-label={`Open ${entry.label} directly`}
                  title={`Open ${entry.label} directly`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-pink-gloss/45 bg-white text-rose-accent transition-colors hover:border-rose-accent hover:bg-rose-accent hover:text-white"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </EditorialCard>
  );
}
