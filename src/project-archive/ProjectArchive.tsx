import { useMemo } from 'react';
import { Archive, FilePlus2, FolderSearch } from 'lucide-react';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { getAllProjects } from '@/utils/projectService';
import { useProjectFilters } from '@/hooks/useProjectFilters';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { ProjectSearch } from './ProjectSearch';
import { ProjectFilters } from './ProjectFilters';
import { ProjectCard } from './ProjectCard';

export function ProjectArchive() {
  const { content } = usePortfolioContent();
  const allProjects = useMemo(() => getAllProjects(content.projects), [content.projects]);
  const {
    filters,
    categories,
    technologies,
    filteredProjects,
    activeFilterCount,
    setSearch,
    setCategory,
    setTechnology,
    setStatus,
    toggleFeaturedOnly,
    resetFilters,
  } = useProjectFilters(allProjects);

  return (
    <div className="space-y-8">
      {/* Luminous Pastel-Pink & Champagne Investigation Room Banner */}
      <EditorialCard accent="burgundy" className="overflow-hidden">
        <div className="pink-editorial-hero grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-accent shadow-2xs">
              <FolderSearch className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Archive Vault • Active Registry</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold text-burgundy-deep sm:text-4xl">
              The Project Investigation Room
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Every case file below is generated dynamically from a central
              TypeScript registry. Open any folder to inspect problem framing,
              honest implementation status, and an interactive system architecture
              blueprint.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:col-span-4">
            <div className="rounded-2xl border border-white/80 bg-white/75 p-3.5 text-center shadow-2xs backdrop-blur-sm">
              <p className="font-mono text-2xl font-bold text-rose-accent">
                {String(allProjects.length).padStart(2, '0')}
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Case Files
              </p>
            </div>
            <div className="rounded-2xl border border-white/80 bg-white/75 p-3.5 text-center shadow-2xs backdrop-blur-sm">
              <p className="font-mono text-2xl font-bold text-rose-accent">
                {String(categories.length).padStart(2, '0')}
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Domains
              </p>
            </div>
            <div className="rounded-2xl border border-white/80 bg-white/75 p-3.5 text-center shadow-2xs backdrop-blur-sm">
              <p className="font-mono text-2xl font-bold text-rose-accent">
                {String(technologies.length).padStart(2, '0')}
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Tech Tags
              </p>
            </div>
          </div>
        </div>
      </EditorialCard>

      {/* Search & Filter Console */}
      <EditorialCard className="p-5 sm:p-6">
        <div className="flex flex-col gap-4">
          <ProjectSearch
            value={filters.search}
            onChange={setSearch}
            totalCount={allProjects.length}
            visibleCount={filteredProjects.length}
          />

          <ProjectFilters
            filters={filters}
            categories={categories}
            technologies={technologies}
            activeFilterCount={activeFilterCount}
            onCategoryChange={setCategory}
            onTechnologyChange={setTechnology}
            onStatusChange={setStatus}
            onToggleFeatured={toggleFeaturedOnly}
            onReset={resetFilters}
          />
        </div>
      </EditorialCard>

      {/* Dynamic Case-File Grid */}
      {filteredProjects.length > 0 ? (
        <section aria-label="Project case files">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      ) : (
        <EmptyState
          title="No Matching Case Files"
          description="No archived projects match your current search or filter selection. Clear the active filters to inspect the entire vault."
          action={
            <Button variant="secondary" onClick={resetFilters}>
              Reset Archive Filters
            </Button>
          }
        />
      )}

      {/* Expandable Archive Footer Note */}
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-pink-gloss/50 bg-white/75 px-5 py-4 text-xs text-ink-muted backdrop-blur-sm sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Archive className="mt-0.5 h-4 w-4 shrink-0 text-rose-accent" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-burgundy-deep">Expandable by Design:</strong>{' '}
            New projects appear here automatically with auto-numbered case tabs,
            search indexing, filters, and full case-study routes simply by adding
            one typed entry to <code className="font-mono text-rose-accent">src/data/projects.ts</code>.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-gold-dark">
          <FilePlus2 className="h-3.5 w-3.5" aria-hidden="true" />
          Zero UI Edits Needed
        </span>
      </div>
    </div>
  );
}
