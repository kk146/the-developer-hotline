import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { EducationSection } from '@/sections/EducationSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function EducationPage() {
  useDocumentTitle('Education');
  return (
    <PageTransition>
      <SectionHeader
        extensionNumber={5}
        eyebrow="Extension 05 • Academic Foundation"
        title="Education & Study"
        subtitle="Formal academic records and structured self-directed computer science learning."
      />
      <EducationSection />
    </PageTransition>
  );
}
