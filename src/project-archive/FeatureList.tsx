import { CheckCircle2, Clock3, Compass } from 'lucide-react';
import type { ImplementationStage } from '@/types/architecture';
import type { ProjectFeature } from '@/types/project';
import { cn } from '@/utils/cn';

interface FeatureListProps {
  features: ProjectFeature[];
}

const STAGE_STYLE: Record<
  ImplementationStage,
  {
    label: string;
    pillClass: string;
    icon: typeof CheckCircle2;
  }
> = {
  implemented: {
    label: 'Implemented',
    pillClass: 'border-emerald-700/40 bg-emerald-50 text-emerald-900',
    icon: CheckCircle2,
  },
  'in-progress': {
    label: 'In Progress',
    pillClass: 'border-burgundy/35 bg-blush/70 text-burgundy-deep',
    icon: Clock3,
  },
  planned: {
    label: 'Planned',
    pillClass: 'border-gold/70 bg-cream text-ink-muted',
    icon: Compass,
  },
};

export function FeatureList({ features }: FeatureListProps) {
  const counts = features.reduce(
    (acc, feat) => {
      acc[feat.status] += 1;
      return acc;
    },
    { implemented: 0, 'in-progress': 0, planned: 0 },
  );

  return (
    <div className="space-y-4">
      {/* Honest breakdown summary bar */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {counts.implemented > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/35 bg-emerald-50 px-3 py-1 font-mono text-[11px] text-emerald-900">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {counts.implemented} Implemented
          </span>
        )}
        {counts['in-progress'] > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-burgundy/30 bg-blush/65 px-3 py-1 font-mono text-[11px] text-burgundy-deep">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            {counts['in-progress']} In Progress
          </span>
        )}
        {counts.planned > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/65 bg-cream px-3 py-1 font-mono text-[11px] text-ink-muted">
            <Compass className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            {counts.planned} Planned
          </span>
        )}
      </div>

      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {features.map((feature) => {
          const stage = STAGE_STYLE[feature.status];
          const Icon = stage.icon;
          return (
            <li
              key={feature.title}
              className="rounded-xl border border-gold/45 bg-ivory/95 p-4 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-burgundy-deep">
                  {feature.title}
                </h4>
                <span
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider',
                    stage.pillClass,
                  )}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                  {stage.label}
                </span>
              </div>
              {feature.description && (
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {feature.description}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
