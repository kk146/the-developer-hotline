import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ContactSection } from '@/sections/ContactSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle('Contact');
  return (
    <PageTransition>
      <SectionHeader
        extensionNumber={9}
        eyebrow="Extension 09 • Direct Line"
        title="Contact"
        subtitle="Reach out regarding software engineering roles, project collaborations, or technical discussions."
      />
      <ContactSection />
    </PageTransition>
  );
}
