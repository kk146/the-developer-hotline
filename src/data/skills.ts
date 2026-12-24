import type { SkillCategory } from '@/types/portfolio';

/**
 * Editable Technical Skills registry.
 * Organized into 8 core categories without fabricated proficiency bars or scores.
 * Edit, add, or remove items directly in this file as your toolkit expands.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    description: 'Core languages used for web engineering, scripting, and problem solving.',
    skills: ['TypeScript', 'JavaScript (ES2023+)', 'HTML5', 'CSS3', 'SQL (Learning / Planned)'],
    focusNote: 'Add additional languages (e.g., Python, Java, C++) as you practice them.',
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    description: 'Component-driven UI engineering, routing, styling, and accessible interactions.',
    skills: [
      'React',
      'Tailwind CSS',
      'React Router',
      'Framer Motion',
      'Responsive Web Design',
      'Semantic HTML & Accessibility (a11y)',
    ],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    description: 'Server-side architecture, RESTful API design, and application domain modeling.',
    skills: ['Node.js', 'REST API Design', 'Authentication Concepts (RBAC / Sessions)', 'Input Validation'],
    focusNote: 'Update with specific frameworks (e.g., Express, Fastify, Next.js) as projects ship.',
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Data modeling, relational schema design, and structured querying.',
    skills: ['Relational Schema Modeling', 'PostgreSQL (Planned / Learning)', 'Data Normalization'],
  },
  {
    id: 'cs-fundamentals',
    title: 'Computer Science Fundamentals',
    description: 'Core algorithmic thinking, complexity awareness, and software design principles.',
    skills: [
      'Data Structures (Arrays, Trees, Graphs, Hash Maps)',
      'Sorting & Searching Algorithms',
      'Time & Space Complexity (Big-O)',
      'Modular Architecture & Separation of Concerns',
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    description: 'Modern frontend build pipelines, static hosting, and deployment workflows.',
    skills: ['Vercel Deployment', 'Vite Build Tooling', 'Environment Configuration', 'SPA Routing'],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    description: 'Daily workflow tools for version control, code quality, testing, and debugging.',
    skills: ['Git', 'GitHub', 'VS Code', 'npm', 'Vitest & React Testing Library', 'Browser DevTools'],
  },
  {
    id: 'ai-emerging-tech',
    title: 'AI & Emerging Technologies',
    description: 'Exploring practical AI workflows, creator tools, and AI-assisted engineering.',
    skills: [
      'AI-Assisted Development Workflows',
      'Prompt Engineering for Software Tasks',
      'AI Product & Tool Ecosystem Evaluation',
    ],
  },
];
