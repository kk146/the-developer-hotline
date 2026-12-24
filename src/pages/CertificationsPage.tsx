import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { CertificationsSection } from '@/sections/CertificationsSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function CertificationsPage() {
  useDocumentTitle('Certifications');
  return (
    <PageTransition>
      <SectionHeader
        extensionNumber={6}
        eyebrow="Extension 06 • Credentials, Communities & Goodies"
        title="Certifications, Communities & Event Goodies"
        subtitle="Certificates across digital marketing, Salesforce Trailblazer, and virtual events—alongside developer communities (GDG, Trailblazer) and event goodies."
      />
      <CertificationsSection />
    </PageTransition>
  );
}
