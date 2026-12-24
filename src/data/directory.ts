import type { DirectoryEntry } from '@/types/telephone';

export const TELEPHONE_DIRECTORY: readonly DirectoryEntry[] = [
  {
    digit: 1,
    label: 'About Me',
    shortLabel: 'About',
    route: '/about',
    department: 'EXT. 01 — INTRODUCTION',
    tagline: 'Background, software engineering transition & problem-solving philosophy',
  },
  {
    digit: 2,
    label: 'Technical Skills',
    shortLabel: 'Skills',
    route: '/skills',
    department: 'EXT. 02 — CAPABILITIES',
    tagline: 'Languages, frameworks, fundamentals & engineering tools',
  },
  {
    digit: 3,
    label: 'Projects',
    shortLabel: 'Projects',
    route: '/projects',
    department: 'EXT. 03 — INVESTIGATION ROOM',
    tagline: 'Expandable case-file archive & interactive architecture blueprints',
  },
  {
    digit: 4,
    label: 'Experience',
    shortLabel: 'Experience',
    route: '/experience',
    department: 'EXT. 04 — CAREER TIMELINE',
    tagline: 'Professional history, roles, responsibilities & milestones',
  },
  {
    digit: 5,
    label: 'Education',
    shortLabel: 'Education',
    route: '/education',
    department: 'EXT. 05 — ACADEMICS',
    tagline: 'Academic foundation & structured technical learning',
  },
  {
    digit: 6,
    label: 'Certifications',
    shortLabel: 'Certs',
    route: '/certifications',
    department: 'EXT. 06 — CREDENTIALS, HACKATHONS & COMMUNITIES',
    tagline: 'Hackathons (IIT Bombay / BharatGen), GDG & Trailblazer, certificates & goodies',
  },
  {
    digit: 7,
    label: 'Resume',
    shortLabel: 'Resume',
    route: '/resume',
    department: 'EXT. 07 — DOSSIER PDF',
    tagline: 'Downloadable curriculum vitae & executive summary',
  },
  {
    digit: 8,
    label: 'GitHub',
    shortLabel: 'GitHub',
    route: '/github',
    department: 'EXT. 08 — CODE ARCHIVE',
    tagline: 'Repositories, open-source work & engineering activity',
  },
  {
    digit: 9,
    label: 'Contact',
    shortLabel: 'Contact',
    route: '/contact',
    department: 'EXT. 09 — DIRECT LINE',
    tagline: 'Email, LinkedIn & professional communication channels',
  },
] as const;

export function getDirectoryEntryByDigit(
  digit: number,
): DirectoryEntry | undefined {
  return TELEPHONE_DIRECTORY.find((entry) => entry.digit === digit);
}

export function getDirectoryEntryByRoute(
  pathname: string,
): DirectoryEntry | undefined {
  return TELEPHONE_DIRECTORY.find(
    (entry) => pathname === entry.route || pathname.startsWith(`${entry.route}/`),
  );
}
