export interface AboutData {
  ownerName: string;
  headline: string;
  introduction: string;
  background: string;
  learningJourney: string;
  technicalInterests: string[];
  careerGoals: string;
  problemSolvingApproach: {
    step: string;
    title: string;
    description: string;
  }[];
  locationNote?: string;
  availabilityNote?: string;
  isPlaceholderNotice?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
  focusNote?: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  summary: string;
  responsibilities: string[];
  technologies?: string[];
  achievements?: string[];
  isEditablePlaceholder?: boolean;
}

export interface EducationEntry {
  id: string;
  program: string;
  institution: string;
  period: string;
  location?: string;
  details?: string;
  coursework?: string[];
  isEditablePlaceholder?: boolean;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  category?: string;
  credentialId?: string;
  verificationUrl?: string;
  imageUrl?: string;
  videoUrl?: string;
  summary?: string;
  isEditablePlaceholder?: boolean;
}

export interface CommunityEntry {
  id: string;
  name: string;
  role: string;
  category: string;
  profileUrl?: string;
  imageUrl?: string;
  summary: string;
  highlights?: string[];
  isEditablePlaceholder?: boolean;
}

export interface GoodieEntry {
  id: string;
  title: string;
  eventOrCommunity: string;
  receivedDate?: string;
  description: string;
  imageUrl?: string;
  videoUrl?: string;
  isEditablePlaceholder?: boolean;
}

export interface HackathonEntry {
  id: string;
  name: string;
  organizer: string;
  date?: string;
  role?: string;
  projectBuilt?: string;
  summary: string;
  highlights?: string[];
  linkUrl?: string;
  imageUrl?: string;
  videoUrl?: string;
  isEditablePlaceholder?: boolean;
}

export interface ResumeData {
  fileName: string;
  pdfUrl: string;
  lastUpdatedLabel: string;
  isPlaceholder: boolean;
  summary: string;
  highlights: {
    label: string;
    value: string;
  }[];
}

export interface GitHubRepoLink {
  name: string;
  description: string;
  url: string;
  status: 'active' | 'planned' | 'placeholder';
  topics?: string[];
}

export interface GitHubData {
  username: string;
  profileUrl: string;
  bioNote: string;
  isPlaceholder: boolean;
  repositories: GitHubRepoLink[];
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface ContactData {
  headline: string;
  subheadline: string;
  responseNote: string;
  channels: ContactChannel[];
}
