import { Link, useParams } from 'react-router-dom';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { getAdjacentProjects, getProjectBySlug } from '@/utils/projectService';
import { PageTransition } from '@/components/layout/PageTransition';
import { ProjectCaseStudy } from '@/project-archive/ProjectCaseStudy';
import { EmptyState } from '@/components/ui/EmptyState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ProjectRoomRoute } from '@/world/RoomRoute';

export function ProjectDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { content } = usePortfolioContent();
  const project = getProjectBySlug(slug, content.projects);
  const { previous, next } = getAdjacentProjects(slug, content.projects);

  useDocumentTitle(
    project ? `${project.projectNumber}: ${project.title}` : 'Case File Not Found',
  );

  if (!project) {
    return (
      <PageTransition>
        <EmptyState
          title="Case File Not Found"
          description={`No archived project matches the identifier "${slug}". It may have been moved or renamed.`}
          action={
            <Link
              to="/projects"
              className="inline-flex items-center rounded-full bg-burgundy px-5 py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-deep"
            >
              Return to Project Investigation Room
            </Link>
          }
        />
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <ProjectRoomRoute project={project}>
        <ProjectCaseStudy
          project={project}
          previousProject={previous}
          nextProject={next}
        />
      </ProjectRoomRoute>
    </PageTransition>
  );
}
