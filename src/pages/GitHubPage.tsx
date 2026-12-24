import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { GitHubSection } from '@/sections/GitHubSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function GitHubPage() {
  useDocumentTitle('GitHub');
  return (
    <PageTransition>
      <SectionHeader
        extensionNumber={8}
        eyebrow="Extension 08 • Code Archive"
        title="GitHub & Repositories"
        subtitle="Direct links to my GitHub profile and project repositories—presented honestly without fabricated statistics."
      />
      <GitHubSection />
    </PageTransition>
  );
}
