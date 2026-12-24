import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  GitBranch,
  Shield,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import type { ResolvedProject } from '@/types/project';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Badge } from '@/components/ui/Badge';
import { ProjectStatus } from './ProjectStatus';
import { FeatureList } from './FeatureList';
import { ProjectGallery } from './ProjectGallery';
import { ProjectArchitecture } from '@/architecture/ProjectArchitecture';

interface ProjectCaseStudyProps {
  project: ResolvedProject;
  previousProject?: ResolvedProject;
  nextProject?: ResolvedProject;
}

interface CaseSectionBlockProps {
  id: string;
  numberLabel: string;
  title: string;
  children: ReactNode;
}

function CaseSectionBlock({
  id,
  numberLabel,
  title,
  children,
}: CaseSectionBlockProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 space-y-3"
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-semibold text-gold-dark">
          {numberLabel}
        </span>
        <h2
          id={`${id}-heading`}
          className="font-display text-2xl font-bold text-burgundy-deep sm:text-3xl"
        >
          {title}
        </h2>
      </div>
      <div className="gold-rule" aria-hidden="true" />
      <div className="pt-1">{children}</div>
    </section>
  );
}

export function ProjectCaseStudy({
  project,
  previousProject,
  nextProject,
}: ProjectCaseStudyProps) {
  const hasTechnicalCards = Boolean(
    project.frontend ||
      project.backend ||
      project.apiArchitecture ||
      project.databaseDesign ||
      project.authentication ||
      project.stateManagement,
  );

  const hasQualityCards = Boolean(
    project.testing ||
      project.security ||
      project.performance ||
      project.deployment,
  );

  // Build table of contents dynamically from populated sections only
  const tocItems: { id: string; label: string }[] = [
    { id: 'overview', label: 'Project Overview' },
    ...(project.problemStatement
      ? [{ id: 'problem-statement', label: 'Problem Statement' }]
      : []),
    ...(project.targetUsers?.length
      ? [{ id: 'target-users', label: 'Target Users' }]
      : []),
    ...(project.proposedSolution
      ? [{ id: 'proposed-solution', label: 'Proposed Solution' }]
      : []),
    ...(project.keyFeatures?.length
      ? [{ id: 'key-features', label: 'Key Features' }]
      : []),
    { id: 'tech-stack', label: 'Technology Stack' },
    ...(project.architecture?.nodes.length
      ? [{ id: 'architecture-blueprint', label: 'Architecture Blueprint' }]
      : []),
    ...(hasTechnicalCards
      ? [{ id: 'system-layers', label: 'Technical Architecture' }]
      : []),
    ...(project.engineeringChallenges?.length || project.solutions?.length
      ? [{ id: 'challenges-solutions', label: 'Challenges & Solutions' }]
      : []),
    ...(hasQualityCards
      ? [{ id: 'engineering-quality', label: 'Testing, Security & Ops' }]
      : []),
    { id: 'visual-exhibits', label: 'Visual Exhibits' },
    ...(project.lessonsLearned?.length || project.futureImprovements?.length
      ? [{ id: 'reflection-roadmap', label: 'Lessons & Roadmap' }]
      : []),
    { id: 'project-links', label: 'Repository & Demo' },
  ];

  const sectionNumbers = tocItems.reduce<Record<string, string>>(
    (acc, item, index) => {
      acc[item.id] = String(index + 1).padStart(2, '0');
      return acc;
    },
    {},
  );
  const sectionNum = (id: string) => sectionNumbers[id] ?? '00';

  return (
    <article className="space-y-10">
      {/* Top Case Dossier Header Card */}
      <EditorialCard accent="burgundy" className="overflow-hidden">
        <div className="pink-editorial-hero p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/80 px-4 py-1.5 text-xs font-medium text-burgundy-deep shadow-2xs transition-colors hover:bg-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-rose-accent" aria-hidden="true" />
              <span>Return to Investigation Room</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/65 bg-white/85 px-3 py-1 font-mono text-xs font-bold tracking-[0.16em] text-burgundy-deep">
                <FolderKanban className="h-3.5 w-3.5 text-rose-accent" aria-hidden="true" />
                {project.projectNumber}
              </span>
              <ProjectStatus status={project.projectStatus} />
            </div>
          </div>

          <div className="mt-6 max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-rose-accent">
              {project.category}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-burgundy-deep sm:text-5xl">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-2 text-lg text-ink-muted">{project.subtitle}</p>
            )}
          </div>

          {/* Metadata strip */}
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-pink-gloss/45 pt-5 text-xs text-ink-muted">
            {project.startDate && (
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Calendar className="h-3.5 w-3.5 text-rose-accent" aria-hidden="true" />
                Timeline: {project.startDate}
                {project.completionDate ? ` — ${project.completionDate}` : ''}
              </span>
            )}

            <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-accent to-burgundy px-4 py-1.5 text-xs font-semibold text-white transition-all hover:brightness-105"
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/85 px-4 py-1.5 text-xs font-semibold text-burgundy-deep transition-colors hover:bg-white"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-rose-accent" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </EditorialCard>

      {/* Main Content + Sticky Desktop Dossier Index */}
      <div className="grid grid-cols-1 gap-10 xl:grid-cols-12">
        {/* Sticky Table of Contents (xl+) */}
        <aside className="hidden xl:block xl:col-span-3">
          <div className="sticky top-24 rounded-2xl border border-gold/55 bg-cream/80 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-dark">
              Case File Contents
            </p>
            <nav aria-label="Case study sections" className="mt-3">
              <ol className="space-y-1.5 text-xs">
                {tocItems.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-ink-muted transition-colors hover:bg-ivory hover:text-burgundy-deep"
                    >
                      <span className="font-mono text-[10px] text-gold-dark">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </aside>

        {/* Main Conditional Case-Study Narrative */}
        <div className="space-y-12 xl:col-span-9">
          {/* 1. Project Overview */}
          <CaseSectionBlock
            id="overview"
            numberLabel={sectionNum('overview')}
            title="Project Overview"
          >
            <EditorialCard className="p-6">
              <p className="text-base leading-relaxed text-ink">
                {project.fullDescription ?? project.shortDescription}
              </p>
            </EditorialCard>
          </CaseSectionBlock>

          {/* 2. Problem Statement */}
          {project.problemStatement && (
            <CaseSectionBlock
              id="problem-statement"
              numberLabel={sectionNum('problem-statement')}
              title="Problem Statement"
            >
              <EditorialCard accent="blush" className="p-6">
                <p className="text-base leading-relaxed text-ink">
                  {project.problemStatement}
                </p>
              </EditorialCard>
            </CaseSectionBlock>
          )}

          {/* 3. Target Users */}
          {project.targetUsers && project.targetUsers.length > 0 && (
            <CaseSectionBlock
              id="target-users"
              numberLabel={sectionNum('target-users')}
              title="Target Users"
            >
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.targetUsers.map((user, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-gold/45 bg-ivory p-4 text-sm text-ink-muted shadow-2xs"
                  >
                    <Users
                      className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{user}</span>
                  </li>
                ))}
              </ul>
            </CaseSectionBlock>
          )}

          {/* 4. Proposed Solution */}
          {project.proposedSolution && (
            <CaseSectionBlock
              id="proposed-solution"
              numberLabel={sectionNum('proposed-solution')}
              title="Proposed Solution"
            >
              <EditorialCard className="p-6">
                <p className="text-base leading-relaxed text-ink">
                  {project.proposedSolution}
                </p>
              </EditorialCard>
            </CaseSectionBlock>
          )}

          {/* 5. Key Features (Implemented vs. Planned) */}
          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <CaseSectionBlock
              id="key-features"
              numberLabel={sectionNum('key-features')}
              title="Key Features & Module Status"
            >
              <FeatureList features={project.keyFeatures} />
            </CaseSectionBlock>
          )}

          {/* 6. Technology Stack */}
          <CaseSectionBlock
            id="tech-stack"
            numberLabel={sectionNum('tech-stack')}
            title="Technology Stack"
          >
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge
                  key={tech}
                  variant="gold"
                  className="px-3.5 py-1.5 font-mono text-xs"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </CaseSectionBlock>

          {/* 7. Interactive Architecture Blueprint */}
          {project.architecture && project.architecture.nodes.length > 0 && (
            <div id="architecture-blueprint" className="scroll-mt-24 pt-2">
              <ProjectArchitecture
                architecture={project.architecture}
                projectTitle={project.title}
              />
            </div>
          )}

          {/* 8–13. Technical Architecture Deep Dive (Only populated layers rendered) */}
          {hasTechnicalCards && (
            <CaseSectionBlock
              id="system-layers"
              numberLabel={sectionNum('system-layers')}
              title="Technical Architecture Breakdown"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {project.frontend && (
                  <EditorialCard className="p-5">
                    <h3 className="font-display text-xl font-bold text-burgundy-deep">
                      Frontend Architecture
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.frontend}
                    </p>
                  </EditorialCard>
                )}

                {project.backend && (
                  <EditorialCard className="p-5">
                    <h3 className="font-display text-xl font-bold text-burgundy-deep">
                      Backend Architecture
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.backend}
                    </p>
                  </EditorialCard>
                )}

                {project.apiArchitecture && (
                  <EditorialCard className="p-5">
                    <h3 className="font-display text-xl font-bold text-burgundy-deep">
                      API Design
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.apiArchitecture}
                    </p>
                  </EditorialCard>
                )}

                {project.databaseDesign && (
                  <EditorialCard className="p-5">
                    <h3 className="font-display text-xl font-bold text-burgundy-deep">
                      Database Design
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.databaseDesign}
                    </p>
                  </EditorialCard>
                )}

                {project.authentication && (
                  <EditorialCard className="p-5">
                    <h3 className="font-display text-xl font-bold text-burgundy-deep">
                      Authentication & Authorization
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.authentication}
                    </p>
                  </EditorialCard>
                )}

                {project.stateManagement && (
                  <EditorialCard className="p-5">
                    <h3 className="font-display text-xl font-bold text-burgundy-deep">
                      State Management
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.stateManagement}
                    </p>
                  </EditorialCard>
                )}
              </div>
            </CaseSectionBlock>
          )}

          {/* 14–15. Engineering Challenges & Solutions */}
          {((project.engineeringChallenges &&
            project.engineeringChallenges.length > 0) ||
            (project.solutions && project.solutions.length > 0)) && (
            <CaseSectionBlock
              id="challenges-solutions"
              numberLabel={sectionNum('challenges-solutions')}
              title="Engineering Challenges & Solutions"
            >
              <div className="space-y-4">
                {project.engineeringChallenges?.map((item, idx) => (
                  <EditorialCard key={idx} className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-gold-dark">
                        <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                        Engineering Challenge 0{idx + 1}
                      </span>
                      {item.status && (
                        <Badge variant="cream" className="font-mono text-[10px] uppercase">
                          {item.status}
                        </Badge>
                      )}
                    </div>
                    <p className="mt-2 font-medium text-burgundy-deep">
                      {item.challenge}
                    </p>
                    {item.solution && (
                      <div className="mt-3 rounded-xl border border-gold/35 bg-cream/75 px-4 py-3 text-sm text-ink-muted">
                        <span className="font-semibold text-burgundy">
                          Approach / Solution:{' '}
                        </span>
                        {item.solution}
                      </div>
                    )}
                  </EditorialCard>
                ))}

                {project.solutions && project.solutions.length > 0 && (
                  <EditorialCard className="p-5">
                    <h3 className="font-display text-xl font-bold text-burgundy-deep">
                      Debugging & Solution Notes
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                      {project.solutions.map((sol, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
                            aria-hidden="true"
                          />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </EditorialCard>
                )}
              </div>
            </CaseSectionBlock>
          )}

          {/* 16–19. Testing, Security, Performance & Deployment */}
          {hasQualityCards && (
            <CaseSectionBlock
              id="engineering-quality"
              numberLabel={sectionNum('engineering-quality')}
              title="Testing, Security, Performance & Deployment"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {project.testing && (
                  <EditorialCard className="p-5">
                    <h3 className="font-display text-xl font-bold text-burgundy-deep">
                      Testing Strategy
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.testing}
                    </p>
                  </EditorialCard>
                )}

                {project.security && (
                  <EditorialCard className="p-5">
                    <h3 className="flex items-center gap-2 font-display text-xl font-bold text-burgundy-deep">
                      <Shield className="h-4 w-4 text-burgundy" aria-hidden="true" />
                      Security Considerations
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.security}
                    </p>
                  </EditorialCard>
                )}

                {project.performance && (
                  <EditorialCard className="p-5">
                    <h3 className="flex items-center gap-2 font-display text-xl font-bold text-burgundy-deep">
                      <Zap className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                      Performance Considerations
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.performance}
                    </p>
                  </EditorialCard>
                )}

                {project.deployment && (
                  <EditorialCard className="p-5">
                    <h3 className="font-display text-xl font-bold text-burgundy-deep">
                      Deployment Plan
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.deployment}
                    </p>
                  </EditorialCard>
                )}
              </div>
            </CaseSectionBlock>
          )}

          {/* 20. Visual Exhibits / Screenshots */}
          <CaseSectionBlock
            id="visual-exhibits"
            numberLabel={sectionNum('visual-exhibits')}
            title="Visual Exhibits & Screenshots"
          >
            <ProjectGallery
              screenshots={project.screenshots}
              projectTitle={project.title}
            />
          </CaseSectionBlock>

          {/* 21–22. Lessons Learned & Future Improvements */}
          {((project.lessonsLearned && project.lessonsLearned.length > 0) ||
            (project.futureImprovements &&
              project.futureImprovements.length > 0)) && (
            <CaseSectionBlock
              id="reflection-roadmap"
              numberLabel={sectionNum('reflection-roadmap')}
              title="Lessons Learned & Future Improvements"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {project.lessonsLearned && project.lessonsLearned.length > 0 && (
                  <EditorialCard className="p-5">
                    <h3 className="font-display text-xl font-bold text-burgundy-deep">
                      Lessons Learned
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                      {project.lessonsLearned.map((lesson, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy" />
                          <span className="leading-relaxed">{lesson}</span>
                        </li>
                      ))}
                    </ul>
                  </EditorialCard>
                )}

                {project.futureImprovements &&
                  project.futureImprovements.length > 0 && (
                    <EditorialCard className="p-5">
                      <h3 className="font-display text-xl font-bold text-burgundy-deep">
                        Future Improvements
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                        {project.futureImprovements.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </EditorialCard>
                  )}
              </div>
            </CaseSectionBlock>
          )}

          {/* Repository & Live Demo Links */}
          <CaseSectionBlock
            id="project-links"
            numberLabel={sectionNum('project-links')}
            title="GitHub Repository & Live Demo"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <EditorialCard className="p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                  Source Code
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-burgundy-deep">
                  GitHub Repository
                </h3>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-burgundy-deep"
                  >
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Repository</span>
                  </a>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-ink-subtle">
                    Public repository link will appear here once published. Set{' '}
                    <code className="font-mono text-burgundy">githubUrl</code> in{' '}
                    <code className="font-mono">src/data/projects.ts</code>.
                  </p>
                )}
              </EditorialCard>

              <EditorialCard className="p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                  Interactive Preview
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-burgundy-deep">
                  Live Application Demo
                </h3>
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-full border border-gold bg-gold/25 px-4 py-2 text-xs font-semibold text-burgundy-deep transition-colors hover:bg-gold/40"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Launch Live Demo</span>
                  </a>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-ink-subtle">
                    Live demo link is not yet deployed. Set{' '}
                    <code className="font-mono text-burgundy">liveDemoUrl</code> in{' '}
                    <code className="font-mono">src/data/projects.ts</code> when ready.
                  </p>
                )}
              </EditorialCard>
            </div>
          </CaseSectionBlock>

          {/* Adjacent Case-File Navigation */}
          {(previousProject || nextProject) && (
            <nav
              aria-label="Adjacent case files"
              className="grid grid-cols-1 gap-4 border-t border-gold/45 pt-8 sm:grid-cols-2"
            >
              {previousProject ? (
                <Link
                  to={`/projects/${previousProject.slug}`}
                  className="group rounded-2xl border border-gold/55 bg-ivory p-4 transition-all hover:border-burgundy/50 hover:shadow-sm"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                    <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                    Previous Case ({previousProject.projectNumber})
                  </span>
                  <p className="mt-1 font-display text-xl font-bold text-burgundy-deep group-hover:text-burgundy">
                    {previousProject.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {nextProject && (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="group rounded-2xl border border-gold/55 bg-ivory p-4 text-right transition-all hover:border-burgundy/50 hover:shadow-sm"
                >
                  <span className="inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                    Next Case ({nextProject.projectNumber})
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <p className="mt-1 font-display text-xl font-bold text-burgundy-deep group-hover:text-burgundy">
                    {nextProject.title}
                  </p>
                </Link>
              )}
            </nav>
          )}
        </div>
      </div>
    </article>
  );
}
