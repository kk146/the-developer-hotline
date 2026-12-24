import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, PhoneCall } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface SectionHeaderProps {
  extensionNumber?: number;
  eyebrow: string;
  title: string;
  subtitle?: string;
  backTo?: string;
  backLabel?: string;
  actions?: ReactNode;
}

export function SectionHeader({
  extensionNumber,
  eyebrow,
  title,
  subtitle,
  backTo = '/',
  backLabel = 'Back to Hotline Dial',
  actions,
}: SectionHeaderProps) {
  return (
    <header className="mb-8 sm:mb-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to={backTo}
          className="inline-flex items-center gap-2 rounded-full border border-pink-gloss/60 bg-white/85 px-4 py-1.5 text-xs font-medium text-burgundy-deep shadow-2xs transition-all hover:bg-blush-soft"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-rose-accent" aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        {extensionNumber !== undefined && (
          <Badge variant="gold" className="font-mono text-[11px] uppercase">
            <PhoneCall className="h-3 w-3 text-rose-accent" aria-hidden="true" />
            Extension 0{extensionNumber}
          </Badge>
        )}
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-rose-accent">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-burgundy-deep sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
      </div>

      <div className="gold-rule mt-7" aria-hidden="true" />
    </header>
  );
}
