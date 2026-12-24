import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ExperienceSection } from '@/sections/ExperienceSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function ExperiencePage() {
  useDocumentTitle('Experience');
  return (
    <PageTransition>
      <SectionHeader
        extensionNumber={4}
        eyebrow="Extension 04 • Career Timeline"
        title="Professional Experience"
        subtitle="An expandable timeline capturing engineering builds, career transition milestones, and transferable professional history."
      />
      <ExperienceSection />
    </PageTransition>
  );
}
