import { RotateCcw, SlidersHorizontal, Star } from 'lucide-react';
import type { ProjectFilterCriteria, ProjectStatusType } from '@/types/project';
import { getStatusLabel } from './projectStatusMeta';
import { cn } from '@/utils/cn';

interface ProjectFiltersProps {
  filters: ProjectFilterCriteria;
  categories: string[];
  technologies: string[];
  activeFilterCount: number;
  onCategoryChange: (category: string) => void;
  onTechnologyChange: (technology: string) => void;
  onStatusChange: (status: ProjectStatusType | 'all') => void;
  onToggleFeatured: () => void;
  onReset: () => void;
}

const STATUS_OPTIONS: (ProjectStatusType | 'all')[] = [
  'all',
  'concept',
  'in-design',
  'in-development',
  'mvp-complete',
  'completed',
  'live',
];

export function ProjectFilters({
  filters,
  categories,
  technologies,
  activeFilterCount,
  onCategoryChange,
  onTechnologyChange,
  onStatusChange,
  onToggleFeatured,
  onReset,
}: ProjectFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Row 1: Category Tabs + Featured Toggle + Status Dropdown */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter by project category"
        >
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            aria-pressed={filters.category === 'all'}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
              filters.category === 'all'
                ? 'border-burgundy bg-burgundy text-ivory'
                : 'border-gold/55 bg-ivory text-ink-muted hover:border-burgundy/40 hover:bg-blush/45',
            )}
          >
            All Categories
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              aria-pressed={filters.category === category}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                filters.category === category
                  ? 'border-burgundy bg-burgundy text-ivory'
                  : 'border-gold/55 bg-ivory text-ink-muted hover:border-burgundy/40 hover:bg-blush/45',
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleFeatured}
            aria-pressed={filters.featuredOnly}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
              filters.featuredOnly
                ? 'border-gold-dark bg-gold/30 text-burgundy-deep'
                : 'border-gold/55 bg-ivory text-ink-muted hover:bg-cream',
            )}
          >
            <Star
              className={cn(
                'h-3.5 w-3.5',
                filters.featuredOnly && 'fill-gold-dark text-gold-dark',
              )}
              aria-hidden="true"
            />
            <span>Featured Only</span>
          </button>

          <label className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-ivory px-3 py-1.5 text-xs text-ink-muted">
            <SlidersHorizontal className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            <span className="sr-only">Filter by project status</span>
            <select
              value={filters.status}
              onChange={(event) =>
                onStatusChange(event.target.value as ProjectStatusType | 'all')
              }
              aria-label="Filter by project status"
              className="bg-transparent text-xs font-medium text-burgundy-deep focus:outline-none cursor-pointer"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Statuses' : getStatusLabel(status)}
                </option>
              ))}
            </select>
          </label>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-burgundy/30 bg-blush/60 px-3 py-1.5 text-xs font-medium text-burgundy-deep transition-colors hover:bg-blush cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset ({activeFilterCount})</span>
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Technology Filter Pills (auto-populated from projects.ts) */}
      <div
        className="flex flex-wrap items-center gap-1.5 border-t border-gold/30 pt-3"
        role="group"
        aria-label="Filter by technology"
      >
        <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">
          Tech Stack:
        </span>
        <button
          type="button"
          onClick={() => onTechnologyChange('all')}
          aria-pressed={filters.technology === 'all'}
          className={cn(
            'rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer',
            filters.technology === 'all'
              ? 'border-burgundy-deep bg-burgundy-deep text-ivory'
              : 'border-gold/45 bg-cream/70 text-ink-muted hover:border-burgundy/40',
          )}
        >
          Any
        </button>
        {technologies.map((tech) => (
          <button
            key={tech}
            type="button"
            onClick={() =>
              onTechnologyChange(filters.technology === tech ? 'all' : tech)
            }
            aria-pressed={filters.technology === tech}
            className={cn(
              'rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer',
              filters.technology === tech
                ? 'border-burgundy-deep bg-burgundy-deep text-ivory'
                : 'border-gold/45 bg-ivory text-ink-muted hover:border-burgundy/40 hover:bg-blush/40',
            )}
          >
            {tech}
          </button>
        ))}
      </div>
    </div>
  );
}
