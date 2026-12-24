import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type BadgeVariant = 'cream' | 'blush' | 'burgundy' | 'gold' | 'outline';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  cream: 'bg-cream text-ink-muted border-pink-gloss/40',
  blush: 'bg-blush/75 text-burgundy-deep border-pink-gloss/60',
  burgundy: 'bg-burgundy text-white border-burgundy',
  gold: 'bg-white/85 text-burgundy-deep border-gold/60',
  outline: 'bg-white/60 text-ink-muted border-pink-gloss/50',
};

export function Badge({
  children,
  variant = 'cream',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-medium tracking-wide',
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
