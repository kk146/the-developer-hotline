import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ABOUT_DATA } from '@/data/about';
import { CERTIFICATIONS } from '@/data/certifications';
import { COMMUNITIES, EVENT_GOODIES, HACKATHONS } from '@/data/communities';
import { CONTACT_DATA } from '@/data/contact';
import { EDUCATION_ENTRIES } from '@/data/education';
import { EXPERIENCE_ENTRIES } from '@/data/experience';
import { GITHUB_DATA } from '@/data/github';
import { PROJECTS } from '@/data/projects';
import { RESUME_DATA } from '@/data/resume';
import { SKILL_CATEGORIES } from '@/data/skills';
import type {
  AboutData,
  CertificationEntry,
  CommunityEntry,
  ContactData,
  EducationEntry,
  ExperienceEntry,
  GitHubData,
  GoodieEntry,
  HackathonEntry,
  ResumeData,
  SkillCategory,
} from '@/types/portfolio';
import type { Project } from '@/types/project';

export interface PortfolioContent {
  about: AboutData;
  skills: SkillCategory[];
  projects: Project[];
  experience: ExperienceEntry[];
  education: EducationEntry[];
  certifications: CertificationEntry[];
  communities: CommunityEntry[];
  eventGoodies: GoodieEntry[];
  hackathons: HackathonEntry[];
  resume: ResumeData;
  github: GitHubData;
  contact: ContactData;
}

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  about: ABOUT_DATA,
  skills: SKILL_CATEGORIES,
  projects: PROJECTS,
  experience: EXPERIENCE_ENTRIES,
  education: EDUCATION_ENTRIES,
  certifications: CERTIFICATIONS,
  communities: COMMUNITIES,
  eventGoodies: EVENT_GOODIES,
  hackathons: HACKATHONS,
  resume: RESUME_DATA,
  github: GITHUB_DATA,
  contact: CONTACT_DATA,
};

const STORAGE_KEY = 'hotline-portfolio-content-v1';

function loadSavedContent(): PortfolioContent {
  if (typeof window === 'undefined') return DEFAULT_PORTFOLIO_CONTENT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_CONTENT;
    const parsed = JSON.parse(raw) as Partial<PortfolioContent>;
    return {
      about: parsed.about ?? DEFAULT_PORTFOLIO_CONTENT.about,
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PORTFOLIO_CONTENT.skills,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PORTFOLIO_CONTENT.projects,
      experience: Array.isArray(parsed.experience) ? parsed.experience : DEFAULT_PORTFOLIO_CONTENT.experience,
      education: Array.isArray(parsed.education) ? parsed.education : DEFAULT_PORTFOLIO_CONTENT.education,
      certifications: Array.isArray(parsed.certifications)
        ? parsed.certifications
        : DEFAULT_PORTFOLIO_CONTENT.certifications,
      communities: Array.isArray(parsed.communities) ? parsed.communities : DEFAULT_PORTFOLIO_CONTENT.communities,
      eventGoodies: Array.isArray(parsed.eventGoodies)
        ? parsed.eventGoodies
        : DEFAULT_PORTFOLIO_CONTENT.eventGoodies,
      hackathons: Array.isArray(parsed.hackathons)
        ? parsed.hackathons
        : DEFAULT_PORTFOLIO_CONTENT.hackathons,
      resume: parsed.resume ?? DEFAULT_PORTFOLIO_CONTENT.resume,
      github: parsed.github ?? DEFAULT_PORTFOLIO_CONTENT.github,
      contact: parsed.contact ?? DEFAULT_PORTFOLIO_CONTENT.contact,
    };
  } catch {
    return DEFAULT_PORTFOLIO_CONTENT;
  }
}

interface PortfolioContentContextValue {
  content: PortfolioContent;
  updateSection: <K extends keyof PortfolioContent>(key: K, value: PortfolioContent[K]) => void;
  replaceAll: (next: PortfolioContent) => void;
  resetDefaults: () => void;
  storageWarning: string | null;
}

const PortfolioContentContext = createContext<PortfolioContentContextValue | null>(null);

export function PortfolioContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<PortfolioContent>(loadSavedContent);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
      setStorageWarning(null);
    } catch {
      setStorageWarning(
        'Browser storage is full (large embedded files). Use public/ paths or external URLs for large videos/images, or export a JSON backup.',
      );
    }
  }, [content]);

  const updateSection = useCallback(
    <K extends keyof PortfolioContent>(key: K, value: PortfolioContent[K]) => {
      setContent((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const replaceAll = useCallback((next: PortfolioContent) => {
    setContent(next);
  }, []);

  const resetDefaults = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setContent(DEFAULT_PORTFOLIO_CONTENT);
    setStorageWarning(null);
  }, []);

  const value = useMemo(
    () => ({ content, updateSection, replaceAll, resetDefaults, storageWarning }),
    [content, updateSection, replaceAll, resetDefaults, storageWarning],
  );

  return (
    <PortfolioContentContext.Provider value={value}>
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent(): PortfolioContentContextValue {
  const ctx = useContext(PortfolioContentContext);
  if (!ctx) {
    return {
      content: DEFAULT_PORTFOLIO_CONTENT,
      updateSection: () => {},
      replaceAll: () => {},
      resetDefaults: () => {},
      storageWarning: null,
    };
  }
  return ctx;
}
