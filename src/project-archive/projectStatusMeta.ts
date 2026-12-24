import type { ProjectStatusType } from '@/types/project';

export const STATUS_META: Record<
  ProjectStatusType,
  { label: string; dotClass: string; badgeClass: string }
> = {
  concept: {
    label: 'Concept & Planning',
    dotClass: 'bg-dusty-rose-dark',
    badgeClass: 'border-dusty-rose/60 bg-blush-soft text-burgundy-deep',
  },
  'in-design': {
    label: 'In Architecture & Design',
    dotClass: 'bg-gold-dark',
    badgeClass: 'border-gold/75 bg-gold/15 text-burgundy-deep',
  },
  'in-development': {
    label: 'In Development',
    dotClass: 'bg-burgundy',
    badgeClass: 'border-burgundy/40 bg-blush/65 text-burgundy-deep',
  },
  'mvp-complete': {
    label: 'MVP Complete',
    dotClass: 'bg-emerald-700',
    badgeClass: 'border-emerald-700/35 bg-emerald-50 text-emerald-900',
  },
  completed: {
    label: 'Completed',
    dotClass: 'bg-emerald-700',
    badgeClass: 'border-emerald-700/40 bg-emerald-50 text-emerald-950',
  },
  live: {
    label: 'Live in Production',
    dotClass: 'bg-emerald-600',
    badgeClass: 'border-emerald-700/50 bg-emerald-100/80 text-emerald-950',
  },
};

export function getStatusLabel(status: ProjectStatusType): string {
  return STATUS_META[status].label;
}
