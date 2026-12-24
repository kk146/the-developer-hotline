import type { ResumeData } from '@/types/portfolio';

/**
 * Editable Resume Metadata.
 * To publish your real resume PDF:
 * 1. Place your PDF in public/resume/Kokila_Mishra_Resume.pdf
 * 2. Update pdfUrl, fileName, lastUpdatedLabel, and set isPlaceholder: false.
 */
export const RESUME_DATA: ResumeData = {
  fileName: 'Kokila_Mishra_Resume_Placeholder.pdf',
  pdfUrl: '/resume/Kokila_Mishra_Resume_Placeholder.pdf',
  lastUpdatedLabel: 'Placeholder PDF — Ready for Final Upload',
  isPlaceholder: true,
  summary:
    'A concise overview of Kokila Mishra’s software engineering transition, technical foundation, and expandable project archive. Replace the placeholder PDF in public/resume/ with your finalized resume document whenever ready.',
  highlights: [
    {
      label: 'Primary Focus',
      value: 'Full-Stack & Frontend Software Engineering (React, TypeScript, SaaS)',
    },
    {
      label: 'Featured Case Files',
      value: 'KDM: Kokila Digital Muse • AI Creator OS • DSA Visualizer',
    },
    {
      label: 'Engineering Strengths',
      value: 'Data-driven UI architecture, strict TypeScript, responsive & accessible design',
    },
    {
      label: 'Document Format',
      value: 'Downloadable PDF (Placeholder currently attached)',
    },
  ],
};
