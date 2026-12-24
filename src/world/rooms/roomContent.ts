import {
  DEFAULT_PORTFOLIO_CONTENT,
  type PortfolioContent,
} from '@/context/PortfolioContentProvider';
import { STATUS_META } from '@/project-archive/projectStatusMeta';
import { STAGE_BADGE_LABELS } from '@/architecture/nodeMeta';
import { getAllProjects } from '@/utils/projectService';
import type { ResolvedProject } from '@/types/project';

/**
 * Presentation-neutral "evidence" model. Every portfolio room (About, Skills, Experience, ...) is
 * converted from the existing src/data/* files into a list of evidence items that the 3D
 * investigation room pins to its board and lists in the inspector. No content is invented here:
 * placeholders in the data files stay clearly flagged as placeholders.
 */

export interface EvidenceSection {
  heading: string;
  lines: string[];
}

export interface EvidenceLink {
  label: string;
  href: string;
  external?: boolean;
  download?: boolean;
}

export interface EvidenceImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface EvidenceVideo {
  src: string;
  caption?: string;
}

export interface EvidenceItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  sections: EvidenceSection[];
  links?: EvidenceLink[];
  images?: EvidenceImage[];
  videos?: EvidenceVideo[];
  /** Small status chip, e.g. "Planned" or "Placeholder". */
  badge?: string;
  placeholder?: boolean;
  /** Route opened by the primary action (e.g. a project's case study). */
  openRoute?: string;
  form?: 'contact';
}

export interface RoomConfig {
  id: string;
  ext: string;
  title: string;
  subtitle: string;
  /** Items on the evidence board. */
  items: EvidenceItem[];
  /** Show physical case folders on the desk (project archive). */
  folders?: boolean;
  /** Blueprint available for this room. */
  project?: ResolvedProject;
}

const PLACEHOLDER_TAG = 'Placeholder';

function isPlaceholderText(s: string | undefined): boolean {
  return Boolean(s && s.trim().startsWith('['));
}

function aboutRoom(content: PortfolioContent): RoomConfig {
  const a = content.about;
  return {
    id: 'about',
    ext: 'EXT. 01',
    title: 'The Personal File',
    subtitle: 'About Kokila Mishra',
    items: [
      { id: 'intro', tag: 'Introduction', title: a.headline, summary: a.introduction, sections: [{ heading: 'Introduction', lines: [a.introduction] }] },
      {
        id: 'background',
        tag: 'Background',
        title: 'Professional Background',
        summary: a.background,
        sections: [{ heading: 'Background', lines: [a.background] }],
        placeholder: isPlaceholderText(a.background),
        badge: isPlaceholderText(a.background) ? PLACEHOLDER_TAG : undefined,
      },
      { id: 'journey', tag: 'Transition', title: 'Transition into Software Engineering', summary: a.learningJourney, sections: [{ heading: 'Learning journey', lines: [a.learningJourney] }] },
      { id: 'interests', tag: 'Interests', title: 'Technical Interests', summary: a.technicalInterests.slice(0, 3).join(' · '), sections: [{ heading: 'Interests', lines: a.technicalInterests }] },
      { id: 'goals', tag: 'Direction', title: 'Career Direction', summary: a.careerGoals, sections: [{ heading: 'Career goals', lines: [a.careerGoals, ...(a.availabilityNote ? [a.availabilityNote] : [])] }] },
      {
        id: 'approach',
        tag: 'Method',
        title: 'How I Approach Problems',
        summary: a.problemSolvingApproach.map((s) => s.title).join(' → '),
        sections: a.problemSolvingApproach.map((s) => ({ heading: `${s.step} — ${s.title}`, lines: [s.description] })),
      },
    ],
  };
}

function skillsRoom(content: PortfolioContent): RoomConfig {
  return {
    id: 'skills',
    ext: 'EXT. 02',
    title: 'The Technology Laboratory',
    subtitle: 'Technical skills, grouped by discipline',
    items: content.skills.slice(0, 10).map((c) => ({
      id: c.id,
      tag: `${c.skills.length} skills`,
      title: c.title,
      summary: c.skills.slice(0, 4).join(' · ') + (c.skills.length > 4 ? ' …' : ''),
      sections: [
        { heading: 'About this category', lines: [c.description] },
        { heading: 'Skills', lines: c.skills },
        ...(c.focusNote ? [{ heading: 'Note', lines: [c.focusNote] }] : []),
      ],
    })),
  };
}

function experienceRoom(content: PortfolioContent): RoomConfig {
  return {
    id: 'experience',
    ext: 'EXT. 04',
    title: 'The Career Dossier',
    subtitle: 'Professional experience timeline',
    items: content.experience.map((e) => ({
      id: e.id,
      tag: e.period,
      title: e.role,
      summary: `${e.organization} — ${e.summary}`,
      placeholder: e.isEditablePlaceholder,
      badge: e.isEditablePlaceholder ? PLACEHOLDER_TAG : undefined,
      sections: [
        { heading: 'Organisation', lines: [e.organization + (e.location ? ` · ${e.location}` : ''), e.period] },
        { heading: 'Summary', lines: [e.summary] },
        { heading: 'Responsibilities', lines: e.responsibilities },
        ...(e.achievements ? [{ heading: 'Achievements', lines: e.achievements }] : []),
        ...(e.technologies ? [{ heading: 'Technologies', lines: e.technologies }] : []),
      ],
    })),
  };
}

function educationRoom(content: PortfolioContent): RoomConfig {
  return {
    id: 'education',
    ext: 'EXT. 05',
    title: 'The Academic Archive',
    subtitle: 'Education & structured study',
    items: content.education.map((e) => ({
      id: e.id,
      tag: e.period,
      title: e.program,
      summary: `${e.institution}${e.details ? ' — ' + e.details : ''}`,
      placeholder: e.isEditablePlaceholder,
      badge: e.isEditablePlaceholder ? PLACEHOLDER_TAG : undefined,
      sections: [
        { heading: 'Institution', lines: [e.institution + (e.location ? ` · ${e.location}` : ''), e.period] },
        ...(e.details ? [{ heading: 'Details', lines: [e.details] }] : []),
        ...(e.coursework ? [{ heading: 'Focus areas', lines: e.coursework }] : []),
      ],
    })),
  };
}

function certificationsRoom(content: PortfolioContent): RoomConfig {
  const certItems: EvidenceItem[] = content.certifications.map((c) => ({
    id: c.id,
    tag: c.category ? `Cert · ${c.category}` : `Cert · ${c.issueDate}`,
    title: c.name,
    summary: `${c.issuer}${c.summary ? ' — ' + c.summary : ''}`,
    placeholder: c.isEditablePlaceholder,
    badge: c.isEditablePlaceholder ? PLACEHOLDER_TAG : c.category ?? 'Verified',
    sections: [
      ...(c.category ? [{ heading: 'Category', lines: [c.category] }] : []),
      { heading: 'Issuer', lines: [c.issuer] },
      { heading: 'Issued', lines: [c.issueDate] },
      ...(c.credentialId ? [{ heading: 'Credential ID', lines: [c.credentialId] }] : []),
      ...(c.summary ? [{ heading: 'Summary', lines: [c.summary] }] : []),
    ],
    images: c.imageUrl ? [{ src: c.imageUrl, alt: c.name, caption: `${c.name} — ${c.issuer}` }] : undefined,
    videos: c.videoUrl ? [{ src: c.videoUrl, caption: c.name }] : undefined,
    links: c.verificationUrl ? [{ label: 'Verify credential', href: c.verificationUrl, external: true }] : undefined,
  }));

  const communityItems: EvidenceItem[] = content.communities.map((com) => ({
    id: `community-${com.id}`,
    tag: `Community · ${com.category}`,
    title: com.name,
    summary: `${com.role} — ${com.summary}`,
    placeholder: com.isEditablePlaceholder,
    badge: com.isEditablePlaceholder ? PLACEHOLDER_TAG : 'Community',
    sections: [
      { heading: 'Role', lines: [com.role] },
      { heading: 'About', lines: [com.summary] },
      ...(com.highlights?.length ? [{ heading: 'Highlights', lines: com.highlights }] : []),
    ],
    images: com.imageUrl ? [{ src: com.imageUrl, alt: com.name, caption: com.name }] : undefined,
    links: com.profileUrl ? [{ label: 'View community profile', href: com.profileUrl, external: true }] : undefined,
  }));

  const goodieItems: EvidenceItem[] = content.eventGoodies.map((g) => ({
    id: `goodie-${g.id}`,
    tag: `Goodies · ${g.eventOrCommunity}`,
    title: g.title,
    summary: g.description,
    placeholder: g.isEditablePlaceholder,
    badge: g.isEditablePlaceholder ? PLACEHOLDER_TAG : 'Event Goodies',
    sections: [
      { heading: 'Event / Community', lines: [g.eventOrCommunity] },
      ...(g.receivedDate ? [{ heading: 'Received', lines: [g.receivedDate] }] : []),
      { heading: 'Story & Details', lines: [g.description] },
    ],
    images: g.imageUrl ? [{ src: g.imageUrl, alt: g.title, caption: `${g.title} (${g.eventOrCommunity})` }] : undefined,
    videos: g.videoUrl ? [{ src: g.videoUrl, caption: g.title }] : undefined,
  }));

  const hackathonItems: EvidenceItem[] = content.hackathons.map((h) => ({
    id: `hackathon-${h.id}`,
    tag: `Hackathon · ${h.organizer}`,
    title: h.name,
    summary: h.summary,
    placeholder: h.isEditablePlaceholder,
    badge: h.isEditablePlaceholder ? PLACEHOLDER_TAG : 'Hackathon',
    sections: [
      { heading: 'Organizer', lines: [h.organizer] },
      ...(h.date ? [{ heading: 'Date', lines: [h.date] }] : []),
      ...(h.role ? [{ heading: 'Role', lines: [h.role] }] : []),
      ...(h.projectBuilt ? [{ heading: 'Project Built', lines: [h.projectBuilt] }] : []),
      { heading: 'Overview', lines: [h.summary] },
      ...(h.highlights?.length ? [{ heading: 'Highlights', lines: h.highlights }] : []),
    ],
    images: h.imageUrl ? [{ src: h.imageUrl, alt: h.name, caption: `${h.name} (${h.organizer})` }] : undefined,
    videos: h.videoUrl ? [{ src: h.videoUrl, caption: h.name }] : undefined,
    links: h.linkUrl ? [{ label: 'View hackathon link', href: h.linkUrl, external: true }] : undefined,
  }));

  return {
    id: 'certifications',
    ext: 'EXT. 06',
    title: 'The Credential & Community Wall',
    subtitle: 'Hackathons (IIT Bombay / BharatGen), communities, certificates & goodies',
    items: [...hackathonItems, ...communityItems, ...certItems, ...goodieItems],
  };
}

function resumeRoom(content: PortfolioContent): RoomConfig {
  const r = content.resume;
  return {
    id: 'resume',
    ext: 'EXT. 07',
    title: 'The Executive Dossier',
    subtitle: 'Resume & summary',
    items: [
      {
        id: 'resume-file',
        tag: 'Document',
        title: r.fileName,
        summary: r.summary,
        badge: r.isPlaceholder ? PLACEHOLDER_TAG : undefined,
        placeholder: r.isPlaceholder,
        sections: [
          { heading: 'Status', lines: [r.lastUpdatedLabel] },
          { heading: 'Summary', lines: [r.summary] },
        ],
        links: [{ label: 'Download resume (PDF)', href: r.pdfUrl, download: true }],
      },
      ...r.highlights.map((h, i) => ({
        id: `resume-h-${i}`,
        tag: 'Highlight',
        title: h.label,
        summary: h.value,
        sections: [{ heading: h.label, lines: [h.value] }],
      })),
    ],
  };
}

function githubRoom(content: PortfolioContent): RoomConfig {
  const g = content.github;
  const statusLabel = { active: 'Active', planned: 'Planned', placeholder: 'Placeholder' } as const;
  return {
    id: 'github',
    ext: 'EXT. 08',
    title: 'The Code Archive',
    subtitle: 'GitHub workstation',
    items: [
      {
        id: 'profile',
        tag: '@' + g.username,
        title: 'GitHub Profile',
        summary: g.bioNote,
        badge: g.isPlaceholder ? PLACEHOLDER_TAG : undefined,
        placeholder: g.isPlaceholder,
        sections: [{ heading: 'Profile', lines: [g.bioNote] }],
        links: [{ label: 'Open GitHub profile', href: g.profileUrl, external: true }],
      },
      ...g.repositories.map((repo) => ({
        id: repo.name,
        tag: statusLabel[repo.status],
        title: repo.name,
        summary: repo.description,
        badge: statusLabel[repo.status],
        placeholder: repo.status !== 'active',
        sections: [
          { heading: 'Description', lines: [repo.description] },
          ...(repo.topics ? [{ heading: 'Topics', lines: repo.topics }] : []),
          {
            heading: 'Note',
            lines: ['No stars, commits or activity metrics are displayed — only what is recorded in src/data/github.ts.'],
          },
        ],
        links: [{ label: 'Open repository link', href: repo.url, external: true }],
      })),
    ],
  };
}

function contactRoom(content: PortfolioContent): RoomConfig {
  const c = content.contact;
  return {
    id: 'contact',
    ext: 'EXT. 09',
    title: 'The Direct Line',
    subtitle: c.headline,
    items: [
      ...c.channels.map((ch) => ({
        id: ch.id,
        tag: ch.label,
        title: ch.value,
        summary: ch.description,
        badge: ch.isPlaceholder ? PLACEHOLDER_TAG : undefined,
        placeholder: ch.isPlaceholder,
        sections: [{ heading: ch.label, lines: [ch.description] }],
        links: [{ label: `Open ${ch.label}`, href: ch.href, external: !ch.href.startsWith('mailto:') }],
      })),
      {
        id: 'message',
        tag: 'Write',
        title: 'Send a message',
        summary: c.subheadline,
        sections: [{ heading: 'Closing note', lines: [c.subheadline, c.responseNote] }],
        form: 'contact' as const,
      },
    ],
  };
}

function projectsRoom(content: PortfolioContent): RoomConfig {
  const projects = getAllProjects(content.projects);
  return {
    id: 'projects',
    ext: 'EXT. 03',
    title: 'The Project Investigation Room',
    subtitle: 'Case files — select a folder to open it',
    folders: true,
    items: projects.map((p) => ({
      id: p.slug,
      tag: p.roleTags?.length ? `${p.projectNumber} · ${p.roleTags[0]}` : p.projectNumber,
      title: p.title,
      summary: p.shortDescription,
      badge: STATUS_META[p.projectStatus].label,
      openRoute: `/projects/${p.slug}`,
      sections: [
        { heading: 'Status', lines: [STATUS_META[p.projectStatus].label] },
        ...(p.roleTags?.length ? [{ heading: 'Role Tracks', lines: p.roleTags }] : []),
        { heading: 'Category', lines: [p.category] },
        { heading: 'Technologies', lines: p.technologies },
        ...(p.subtitle ? [{ heading: 'Concept', lines: [p.subtitle] }] : []),
      ],
    })),
  };
}

function projectCaseRoom(project: ResolvedProject): RoomConfig {
  const items: EvidenceItem[] = [];
  const status = STATUS_META[project.projectStatus].label;

  items.push({
    id: 'overview',
    tag: 'Overview',
    title: project.title,
    summary: project.fullDescription ?? project.shortDescription,
    badge: status,
    sections: [
      { heading: 'Status', lines: [status] },
      { heading: 'Description', lines: [project.fullDescription ?? project.shortDescription] },
      ...(project.problemStatement ? [{ heading: 'Problem', lines: [project.problemStatement] }] : []),
      ...(project.proposedSolution ? [{ heading: 'Proposed solution', lines: [project.proposedSolution] }] : []),
    ],
  });

  if (project.targetUsers?.length) {
    items.push({
      id: 'users',
      tag: 'Audience',
      title: 'Target Users',
      summary: project.targetUsers[0],
      sections: [{ heading: 'Who this is for', lines: project.targetUsers }],
    });
  }

  if (project.keyFeatures?.length) {
    const group = (stage: 'implemented' | 'in-progress' | 'planned') =>
      project.keyFeatures!
        .filter((f) => f.status === stage)
        .map((f) => (f.description ? `${f.title} — ${f.description}` : f.title));
    const sections: EvidenceSection[] = (['implemented', 'in-progress', 'planned'] as const)
      .map((stage) => ({ heading: STAGE_BADGE_LABELS[stage], lines: group(stage) }))
      .filter((s) => s.lines.length > 0);
    const implemented = group('implemented').length;
    items.push({
      id: 'features',
      tag: 'Features',
      title: 'Key Features',
      summary: `${project.keyFeatures.length} features · ${implemented} implemented. Unfinished features are labelled.`,
      sections,
    });
  }

  items.push({
    id: 'stack',
    tag: 'Stack',
    title: 'Technology Stack',
    summary: project.technologies.join(' · '),
    sections: [
      { heading: 'Technologies', lines: project.technologies },
      ...(project.frontend ? [{ heading: 'Frontend', lines: [project.frontend] }] : []),
      ...(project.backend ? [{ heading: 'Backend', lines: [project.backend] }] : []),
      ...(project.apiArchitecture ? [{ heading: 'API', lines: [project.apiArchitecture] }] : []),
      ...(project.databaseDesign ? [{ heading: 'Database', lines: [project.databaseDesign] }] : []),
      ...(project.authentication ? [{ heading: 'Authentication', lines: [project.authentication] }] : []),
    ],
  });

  if (project.engineeringChallenges?.length) {
    items.push({
      id: 'challenges',
      tag: 'Engineering',
      title: 'Engineering Challenges',
      summary: project.engineeringChallenges[0].challenge,
      sections: project.engineeringChallenges.map((c, i) => ({
        heading: `Challenge ${i + 1}${c.status ? ` (${c.status})` : ''}`,
        lines: [c.challenge, ...(c.solution ? [`Approach: ${c.solution}`] : [])],
      })),
    });
  }

  const notes: EvidenceSection[] = [
    ...(project.stateManagement ? [{ heading: 'State management', lines: [project.stateManagement] }] : []),
    ...(project.testing ? [{ heading: 'Testing', lines: [project.testing] }] : []),
    ...(project.security ? [{ heading: 'Security', lines: [project.security] }] : []),
    ...(project.performance ? [{ heading: 'Performance', lines: [project.performance] }] : []),
    ...(project.deployment ? [{ heading: 'Deployment', lines: [project.deployment] }] : []),
  ];
  if (notes.length) {
    items.push({
      id: 'notes',
      tag: 'Quality',
      title: 'Engineering Notes',
      summary: 'Testing, security, performance and deployment approach (planned items are labelled as such in the text).',
      sections: notes,
    });
  }

  const next: EvidenceSection[] = [
    ...(project.lessonsLearned?.length ? [{ heading: 'Lessons learned', lines: project.lessonsLearned }] : []),
    ...(project.futureImprovements?.length ? [{ heading: 'Future improvements', lines: project.futureImprovements }] : []),
  ];
  if (next.length) {
    items.push({ id: 'next', tag: 'Reflection', title: 'Lessons & Next Steps', summary: next[0].lines[0], sections: next });
  }

  items.push({
    id: 'screenshots',
    tag: 'Evidence',
    title: 'Screenshots',
    summary: project.screenshots?.length
      ? `${project.screenshots.length} screenshot(s) attached.`
      : 'No screenshots yet — none are shown because none exist.',
    sections: [
      {
        heading: 'Screenshots',
        lines: project.screenshots?.length ? [] : ['No screenshots have been added for this project yet.'],
      },
    ],
    images: project.screenshots,
  });

  const links: EvidenceLink[] = [
    ...(project.githubUrl ? [{ label: 'View source on GitHub', href: project.githubUrl, external: true }] : []),
    ...(project.liveDemoUrl ? [{ label: 'Open live demo', href: project.liveDemoUrl, external: true }] : []),
  ];
  items.push({
    id: 'links',
    tag: 'Links',
    title: 'Source & Live Demo',
    summary: links.length ? 'Public links for this project.' : 'No public repository or live demo is published yet.',
    sections: [{ heading: 'Availability', lines: links.length ? [] : ['Repository and live demo links will appear here once available.'] }],
    links,
  });

  return {
    id: `project-${project.slug}`,
    ext: project.projectNumber,
    title: project.title,
    subtitle: project.subtitle ?? project.category,
    items: items.slice(0, 10),
    project,
  };
}

export function getRoomConfig(
  id: string,
  content: PortfolioContent = DEFAULT_PORTFOLIO_CONTENT,
): RoomConfig | undefined {
  switch (id) {
    case 'about':
      return aboutRoom(content);
    case 'skills':
      return skillsRoom(content);
    case 'projects':
      return projectsRoom(content);
    case 'experience':
      return experienceRoom(content);
    case 'education':
      return educationRoom(content);
    case 'certifications':
      return certificationsRoom(content);
    case 'resume':
      return resumeRoom(content);
    case 'github':
      return githubRoom(content);
    case 'contact':
      return contactRoom(content);
    default:
      return undefined;
  }
}

export function getProjectRoomConfig(project: ResolvedProject): RoomConfig {
  return projectCaseRoom(project);
}
