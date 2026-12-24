import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  FolderKanban,
  GitBranch,
  Layers,
  Star,
} from 'lucide-react';
import type { ResolvedProject } from '@/types/project';
import { ProjectStatus } from './ProjectStatus';
import { Badge } from '@/components/ui/Badge';

interface ProjectCardProps {
  project: ResolvedProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasBlueprint = Boolean(project.architecture?.nodes.length);
  const featureCount = project.keyFeatures?.length ?? 0;

  return (
    <article className="group relative flex flex-col pt-3">
      {/* Protruding Soft Rose-Champagne Folder Tab */}
      <div className="flex items-end justify-between px-5">
        <div className="inline-flex items-center gap-2 rounded-t-2xl border border-b-0 border-pink-gloss/55 bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.16em] text-burgundy-deep shadow-2xs">
          <FolderKanban className="h-3.5 w-3.5 text-rose-accent" aria-hidden="true" />
          <span>{project.projectNumber}</span>
        </div>

        {project.featured && (
          <span className="mb-1 inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-gold-dark">
            <Star className="h-3 w-3 fill-gold text-gold-dark" aria-hidden="true" />
            Featured
          </span>
        )}
      </div>

      {/* Main Glossy Pearl Folder Body */}
      <div className="folder-surface flex flex-1 flex-col justify-between rounded-[1.75rem] rounded-tl-none border border-pink-gloss/55 p-6 shadow-[var(--shadow-card)] backdrop-blur-md transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-rose-accent/60 group-hover:shadow-[var(--shadow-editorial)]">
        <div>
          {project.thumbnail && (
            <div className="mb-4 overflow-hidden rounded-2xl border border-pink-gloss/40 bg-white">
              <img
                src={project.thumbnail}
                alt={`${project.title} preview`}
                loading="lazy"
                className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          )}

          {/* Category + Honest Status Stamp */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="outline" className="font-mono text-[10px] uppercase">
              {project.category}
            </Badge>
            <ProjectStatus status={project.projectStatus} />
          </div>

          {/* Case Title & Subtitle */}
          <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-burgundy-deep transition-colors group-hover:text-rose-accent sm:text-[1.75rem]">
            <Link
              to={`/projects/${project.slug}`}
              className="focus:outline-none after:absolute after:inset-0 after:content-['']"
            >
              {project.title}
            </Link>
          </h2>
          {project.subtitle && (
            <p className="mt-1 text-xs font-medium text-dusty-rose-dark">
              {project.subtitle}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {project.shortDescription}
          </p>

          {/* Clean Pill Technology Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-pink-gloss/40 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 6 && (
              <span className="rounded-full border border-gold/40 bg-blush-soft px-2.5 py-0.5 font-mono text-[11px] text-ink-subtle">
                +{project.technologies.length - 6}
              </span>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 border-t border-pink-gloss/35 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-[11px] font-mono text-ink-subtle">
              {featureCount > 0 && <span>{featureCount} modules</span>}
              {hasBlueprint && (
                <span className="inline-flex items-center gap-1 text-rose-accent">
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  Blueprint
                </span>
              )}
            </div>

            <div className="relative z-10 flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} GitHub repository`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-pink-gloss/55 bg-white text-burgundy-deep transition-colors hover:border-rose-accent hover:bg-rose-accent hover:text-white"
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live demo`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-pink-gloss/55 bg-white text-burgundy-deep transition-colors hover:border-rose-accent hover:bg-rose-accent hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-accent to-burgundy px-4 py-1.5 text-xs font-medium text-white shadow-xs transition-all group-hover:brightness-105">
                <span>Open Case</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
