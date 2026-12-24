import type { EducationEntry } from '@/types/portfolio';

/**
 * Editable Education Registry.
 * No degrees, universities, or graduation dates have been fabricated.
 * Replace the editable placeholder entry below with your real academic history.
 */
export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'academic-degree-placeholder',
    program: '[Editable] Degree / Academic Program Name',
    institution: '[Editable] University or Institution Name',
    period: '[Start Year — Graduation Year]',
    location: '[Optional City, Country]',
    details:
      'Replace this entry in src/data/education.ts with your actual degree, major, or formal academic background.',
    coursework: [
      '[Optional] Relevant Coursework or Academic Focus Area',
    ],
    isEditablePlaceholder: true,
  },
  {
    id: 'self-directed-cs-study',
    program: 'Self-Directed Software Engineering & CS Study',
    institution: 'Independent Technical Curriculum',
    period: 'Ongoing',
    details:
      'Structured study of modern frontend architecture (React, TypeScript, CSS systems), data structures & algorithms, relational database fundamentals, and full-stack SaaS design.',
    coursework: [
      'Data Structures & Algorithms',
      'TypeScript & React Architecture',
      'Web Accessibility & Responsive Design',
      'System Design Fundamentals',
    ],
    isEditablePlaceholder: false,
  },
];
