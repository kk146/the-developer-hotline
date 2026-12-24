import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ResumeSection } from '@/sections/ResumeSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function ResumePage() {
  useDocumentTitle('Resume');
  return (
    <PageTransition>
      <SectionHeader
        extensionNumber={7}
        eyebrow="Extension 07 • Dossier PDF"
        title="Resume"
        subtitle="Downloadable PDF summary of my software engineering profile and expandable project portfolio."
      />
      <ResumeSection />
    </PageTransition>
  );
}
