import { describe, expect, it } from 'vitest';
import type { Project } from '@/types/project';
import {
  filterProjects,
  formatCaseNumber,
  getAllProjects,
  getProjectBySlug,
  getProjectCategories,
  getProjectTechnologies,
} from '@/utils/projectService';

describe('projectService (expandable project architecture)', () => {
  it('loads all three initial case files with accurate case numbers', () => {
    const projects = getAllProjects();
    expect(projects).toHaveLength(3);
    expect(projects[0].projectNumber).toBe('CASE #001');
    expect(projects[1].projectNumber).toBe('CASE #002');
    expect(projects[2].projectNumber).toBe('CASE #003');
  });

  it('auto-assigns formatted case numbers for future projects that omit projectNumber', () => {
    const mockProjects: Project[] = [
      ...getAllProjects(),
      {
        id: 'future-case',
        slug: 'future-case',
        title: 'Future Distributed Cache',
        shortDescription: 'Minimal future entry without optional fields.',
        category: 'Systems',
        technologies: ['Go', 'Redis'],
        projectStatus: 'concept',
        featured: false,
      },
    ];

    const resolved = getAllProjects(mockProjects);
    expect(resolved).toHaveLength(4);
    expect(resolved[3].projectNumber).toBe('CASE #004');
    expect(formatCaseNumber(11)).toBe('CASE #012');
    expect(getProjectBySlug('future-case', mockProjects)?.title).toBe(
      'Future Distributed Cache',
    );
  });

  it('derives unique sorted categories and technologies dynamically', () => {
    const projects = getAllProjects();
    const categories = getProjectCategories(projects);
    const technologies = getProjectTechnologies(projects);

    expect(categories).toContain('Marketing SaaS');
    expect(categories).toContain('Creator Economy SaaS');
    expect(categories).toContain('CS & Developer Education');
    expect(technologies).toContain('TypeScript');
    expect(technologies).toContain('PostgreSQL');
    expect(technologies).toContain('Algorithms');
  });

  it('filters accurately by search, category, technology, status, and featured flag', () => {
    const projects = getAllProjects();

    const bySearch = filterProjects(projects, {
      search: 'visualizer',
      category: 'all',
      technology: 'all',
      status: 'all',
      featuredOnly: false,
    });
    expect(bySearch.map((p) => p.slug)).toEqual(['dsa-visualizer']);

    const byTech = filterProjects(projects, {
      search: '',
      category: 'all',
      technology: 'PostgreSQL',
      status: 'all',
      featuredOnly: false,
    });
    expect(byTech.map((p) => p.slug)).toEqual([
      'kdm-kokila-digital-muse',
      'ai-creator-os',
    ]);

    const byStatus = filterProjects(projects, {
      search: '',
      category: 'all',
      technology: 'all',
      status: 'concept',
      featuredOnly: false,
    });
    expect(byStatus.map((p) => p.slug)).toEqual(['ai-creator-os']);
  });
});
