import type { ExperienceEntry } from '@/types/portfolio';

/**
 * Editable Professional Experience Timeline.
 * No employers, titles, or achievements have been fabricated.
 * Replace or append objects below with your real work history, freelance roles,
 * internships, or transferable professional experience.
 */
export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'career-transition-independent-engineering',
    role: 'Independent Software Engineering Learner & Builder',
    organization: 'Self-Directed Portfolio & Product Builds',
    period: 'Present',
    summary:
      'Transitioning into software engineering through structured technical study, system design planning, and hands-on React + TypeScript application development.',
    responsibilities: [
      'Architected and built The Developer Hotline—a responsive, accessible, data-driven software engineering portfolio.',
      'Designing product specifications and system architecture blueprints for KDM (Kokila Digital Muse), AI Creator OS, and DSA Visualizer.',
      'Practicing computer science fundamentals, clean TypeScript interfaces, Git workflows, and automated frontend testing.',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Git', 'Vitest'],
    isEditablePlaceholder: false,
  },
  {
    id: 'prior-experience-template',
    role: '[Editable] Prior Role Title (e.g., Marketing / Operations / Freelance)',
    organization: '[Editable] Organization or Independent Practice',
    location: '[Optional Location]',
    period: '[Start Year — End Year]',
    summary:
      'Use this editable slot to highlight your pre-engineering experience and transferable skills—such as stakeholder collaboration, problem analysis, content systems, or project delivery.',
    responsibilities: [
      '[Editable] Add a concrete responsibility from your previous work.',
      '[Editable] Highlight transferable skills valuable to engineering teams (communication, ownership, analytical thinking).',
    ],
    achievements: [
      '[Editable] Add real, verifiable outcomes or milestones from your work (never fabricated metrics).',
    ],
    isEditablePlaceholder: true,
  },
];
