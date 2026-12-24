import { Search, X } from 'lucide-react';

interface ProjectSearchProps {
  value: string;
  onChange: (value: string) => void;
  totalCount: number;
  visibleCount: number;
}

export function ProjectSearch({
  value,
  onChange,
  totalCount,
  visibleCount,
}: ProjectSearchProps) {
  return (
    <div className="relative flex-1">
      <label htmlFor="archive-search-input" className="sr-only">
        Search case files by title, number, category, or technology
      </label>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
        aria-hidden="true"
      />
      <input
        id="archive-search-input"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search case files (e.g., SaaS, PostgreSQL, CASE #001, DSA)..."
        className="w-full rounded-full border border-gold/60 bg-ivory py-2.5 pl-11 pr-24 text-sm text-ink placeholder:text-ink-subtle/80 shadow-2xs transition-colors focus:border-burgundy focus:outline-none"
      />
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
        <span className="font-mono text-[10px] text-ink-subtle">
          {visibleCount}/{totalCount}
        </span>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search query"
            className="rounded-full p-1 text-ink-subtle transition-colors hover:bg-blush/60 hover:text-burgundy-deep cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
