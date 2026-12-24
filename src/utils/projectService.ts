import { PROJECTS } from '@/data/projects';
import type {
  Project,
  ProjectFilterCriteria,
  ResolvedProject,
} from '@/types/project';

/**
 * Data-access seam for the expandable Project Investigation Room.
 *
 * All archive views, filters, search bars, and case-study pages read projects
 * exclusively through these helpers. If an admin dashboard or external CMS/API
 * is introduced later, only this module needs to evolve.
 */

export function formatCaseNumber(index: number): string {
  const num = String(index + 1).padStart(3, '0');
  return `CASE #${num}`;
}

export function getAllProjects(source: readonly Project[] = PROJECTS): ResolvedProject[] {
  return source.map((project, index) => ({
    ...project,
    projectNumber: project.projectNumber?.trim() || formatCaseNumber(index),
  }));
}

export function getProjectBySlug(
  slug: string,
  source: readonly Project[] = PROJECTS,
): ResolvedProject | undefined {
  return getAllProjects(source).find((project) => project.slug === slug);
}

export function getFeaturedProjects(
  source: readonly Project[] = PROJECTS,
): ResolvedProject[] {
  return getAllProjects(source).filter((project) => project.featured);
}

export function getProjectCategories(
  projects: readonly ResolvedProject[],
): string[] {
  return Array.from(new Set(projects.map((p) => p.category))).sort((a, b) =>
    a.localeCompare(b),
  );
}

export function getProjectTechnologies(
  projects: readonly ResolvedProject[],
): string[] {
  const techSet = new Set<string>();
  projects.forEach((project) => {
    project.technologies.forEach((tech) => techSet.add(tech));
  });
  return Array.from(techSet).sort((a, b) => a.localeCompare(b));
}

export function filterProjects(
  projects: readonly ResolvedProject[],
  criteria: ProjectFilterCriteria,
): ResolvedProject[] {
  const query = criteria.search.trim().toLowerCase();

  return projects.filter((project) => {
    if (criteria.featuredOnly && !project.featured) {
      return false;
    }

    if (criteria.category !== 'all' && project.category !== criteria.category) {
      return false;
    }

    if (
      criteria.technology !== 'all' &&
      !project.technologies.includes(criteria.technology)
    ) {
      return false;
    }

    if (criteria.status !== 'all' && project.projectStatus !== criteria.status) {
      return false;
    }

    if (query) {
      const searchableHaystack = [
        project.projectNumber,
        project.title,
        project.subtitle ?? '',
        project.shortDescription,
        project.fullDescription ?? '',
        project.category,
        ...(project.roleTags ?? []),
        ...project.technologies,
        ...(project.keyFeatures?.map((f) => `${f.title} ${f.description ?? ''}`) ?? []),
      ]
        .join(' ')
        .toLowerCase();

      if (!searchableHaystack.includes(query)) {
        return false;
      }
    }

    return true;
  });
}

export function getAdjacentProjects(
  slug: string,
  source: readonly Project[] = PROJECTS,
): { previous?: ResolvedProject; next?: ResolvedProject } {
  const all = getAllProjects(source);
  const idx = all.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    previous: idx > 0 ? all[idx - 1] : undefined,
    next: idx < all.length - 1 ? all[idx + 1] : undefined,
  };
}
