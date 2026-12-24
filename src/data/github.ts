import type { GitHubData } from '@/types/portfolio';

/**
 * Editable GitHub Profile & Repository Links.
 * Zero contribution metrics, stars, or commit statistics are fabricated.
 * Update username, profileUrl, and repository URLs in this file.
 */
export const GITHUB_DATA: GitHubData = {
  username: 'kokila-mishra',
  profileUrl: 'https://github.com',
  bioNote:
    'Update profileUrl and username in src/data/github.ts with your exact GitHub handle so recruiters can jump straight to your real commits and repositories.',
  isPlaceholder: true,
  repositories: [
    {
      name: 'the-developer-hotline',
      description:
        'This interactive retro-luxury software engineering portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, and an expandable case-file project archive.',
      url: 'https://github.com',
      status: 'active',
      topics: ['react', 'typescript', 'tailwindcss', 'portfolio'],
    },
    {
      name: 'kdm-kokila-digital-muse',
      description:
        'Marketing management SaaS platform for SMB marketing teams (clients, content calendar, templates, approvals, reporting).',
      url: 'https://github.com',
      status: 'planned',
      topics: ['saas', 'typescript', 'postgresql'],
    },
    {
      name: 'ai-creator-os',
      description:
        'Operating system concept for tech UGC creators, AI tool reviewers, and affiliate marketers.',
      url: 'https://github.com',
      status: 'planned',
      topics: ['creator-tools', 'saas', 'analytics'],
    },
    {
      name: 'dsa-visualizer',
      description:
        'Interactive computer science visualizer for sorting, searching, trees, and graph algorithms.',
      url: 'https://github.com',
      status: 'planned',
      topics: ['algorithms', 'data-structures', 'react'],
    },
  ],
};
