import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface EditorialCardProps {
  children: ReactNode;
  className?: string;
  accent?: 'none' | 'gold' | 'burgundy' | 'blush';
  interactive?: boolean;
}

export function EditorialCard({
  children,
  className,
  accent = 'gold',
  interactive = false,
}: EditorialCardProps) {
  return (
    <div
      className={cn(
        'rounded-[1.75rem] bg-white/82 border shadow-[var(--shadow-card)] backdrop-blur-md',
        accent === 'none' && 'border-white/80',
        accent === 'gold' && 'border-gold/35',
        accent === 'burgundy' && 'border-pink-gloss/65',
        accent === 'blush' && 'border-pink-gloss/55 bg-blush-soft/85',
        interactive &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-rose-accent/50 hover:shadow-[var(--shadow-editorial)]',
        className,
      )}
    >
      {children}
    </div>
  );
}
