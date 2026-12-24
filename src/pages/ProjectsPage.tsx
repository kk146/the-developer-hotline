import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ProjectArchive } from '@/project-archive/ProjectArchive';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function ProjectsPage() {
  useDocumentTitle('Projects — The Investigation Room');

  return (
    <PageTransition>
      <SectionHeader
        extensionNumber={3}
        eyebrow="Extension 03 • Software Archive"
        title="The Project Investigation Room"
        subtitle="Explore architectural dossiers, engineering decisions, and honest progress records across my software projects."
      />
      <ProjectArchive />
    </PageTransition>
  );
}
