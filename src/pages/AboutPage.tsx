import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { AboutSection } from '@/sections/AboutSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle('About Me');
  return (
    <PageTransition>
      <SectionHeader
        extensionNumber={1}
        eyebrow="Extension 01 • Introduction"
        title="About Kokila Mishra"
        subtitle="My transition into software engineering, technical interests, career goals, and structured approach to problem-solving."
      />
      <AboutSection />
    </PageTransition>
  );
}
