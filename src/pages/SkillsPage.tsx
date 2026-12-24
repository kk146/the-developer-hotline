import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { SkillsSection } from '@/sections/SkillsSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function SkillsPage() {
  useDocumentTitle('Technical Skills');
  return (
    <PageTransition>
      <SectionHeader
        extensionNumber={2}
        eyebrow="Extension 02 • Technical Toolkit"
        title="Technical Skills"
        subtitle="Languages, frontend & backend capabilities, computer science fundamentals, databases, cloud tooling, and AI exploration."
      />
      <SkillsSection />
    </PageTransition>
  );
}
