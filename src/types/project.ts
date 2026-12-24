import type {
  ImplementationStage,
  ProjectArchitectureConfig,
} from './architecture';

export type ProjectStatusType =
  | 'concept'
  | 'in-design'
  | 'in-development'
  | 'mvp-complete'
  | 'completed'
  | 'live';

export interface ProjectFeature {
  title: string;
  description?: string;
  status: ImplementationStage;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution?: string;
  status?: 'resolved' | 'investigating' | 'planned';
}

export type ProjectRoleTag =
  | 'Backend'
  | 'Frontend'
  | 'Cloud'
  | 'Software Engineer';

export interface Project {
  // Core identity (required)
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  technologies: string[];
  projectStatus: ProjectStatusType;
  featured: boolean;

  // Optional role-track tags for filtering across target roles
  roleTags?: ProjectRoleTag[];

  // Optional identity & media
  projectNumber?: string;
  subtitle?: string;
  fullDescription?: string;
  thumbnail?: string;
  screenshots?: ProjectScreenshot[];

  // Discovery & product framing
  problemStatement?: string;
  targetUsers?: string[];
  proposedSolution?: string;
  keyFeatures?: ProjectFeature[];

  // Technical deep dive
  frontend?: string;
  backend?: string;
  apiArchitecture?: string;
  databaseDesign?: string;
  authentication?: string;
  stateManagement?: string;
  testing?: string;
  deployment?: string;

  // Engineering reflection
  engineeringChallenges?: ProjectChallenge[];
  solutions?: string[];
  performance?: string;
  security?: string;
  lessonsLearned?: string[];
  futureImprovements?: string[];

  // Interactive architecture blueprint (configurable per project)
  architecture?: ProjectArchitectureConfig;

  // Links & timeline
  githubUrl?: string;
  liveDemoUrl?: string;
  startDate?: string;
  completionDate?: string;
}

export interface ResolvedProject extends Project {
  projectNumber: string;
}

export interface ProjectFilterCriteria {
  search: string;
  category: string;
  technology: string;
  status: ProjectStatusType | 'all';
  featuredOnly: boolean;
}
