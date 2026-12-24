import { useCallback, useMemo, useState } from 'react';
import type {
  ProjectFilterCriteria,
  ProjectStatusType,
  ResolvedProject,
} from '@/types/project';
import {
  filterProjects,
  getProjectCategories,
  getProjectTechnologies,
} from '@/utils/projectService';

const INITIAL_FILTERS: ProjectFilterCriteria = {
  search: '',
  category: 'all',
  technology: 'all',
  status: 'all',
  featuredOnly: false,
};

export function useProjectFilters(projects: readonly ResolvedProject[]) {
  const [filters, setFilters] = useState<ProjectFilterCriteria>(INITIAL_FILTERS);

  const categories = useMemo(() => getProjectCategories(projects), [projects]);
  const technologies = useMemo(
    () => getProjectTechnologies(projects),
    [projects],
  );

  const filteredProjects = useMemo(
    () => filterProjects(projects, filters),
    [projects, filters],
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.search.trim()) count += 1;
    if (filters.category !== 'all') count += 1;
    if (filters.technology !== 'all') count += 1;
    if (filters.status !== 'all') count += 1;
    if (filters.featuredOnly) count += 1;
    return count;
  }, [filters]);

  const setSearch = useCallback((search: string) => {
    setFilters((prev) => ({ ...prev, search }));
  }, []);

  const setCategory = useCallback((category: string) => {
    setFilters((prev) => ({ ...prev, category }));
  }, []);

  const setTechnology = useCallback((technology: string) => {
    setFilters((prev) => ({ ...prev, technology }));
  }, []);

  const setStatus = useCallback((status: ProjectStatusType | 'all') => {
    setFilters((prev) => ({ ...prev, status }));
  }, []);

  const toggleFeaturedOnly = useCallback(() => {
    setFilters((prev) => ({ ...prev, featuredOnly: !prev.featuredOnly }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  return {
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
  };
}
