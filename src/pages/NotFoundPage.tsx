import { Link } from 'react-router-dom';
import { PhoneOff } from 'lucide-react';
import { PageTransition } from '@/components/layout/PageTransition';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Line Disconnected');

  return (
    <PageTransition>
      <div className="mx-auto max-w-xl py-12 text-center">
        <EditorialCard className="p-8 sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/65 bg-cream text-burgundy">
            <PhoneOff className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-gold-dark">
            Error 404 • Unassigned Line
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-burgundy-deep">
            That Extension Is Disconnected
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            The route you dialed does not match an active extension on The
            Developer Hotline. Return to the main rotary switchboard to dial
            extensions 1 through 9.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center rounded-full bg-burgundy px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-burgundy-deep"
            >
              Return to Rotary Dial
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center rounded-full border border-gold/65 bg-cream px-5 py-2.5 text-sm font-medium text-burgundy-deep transition-colors hover:bg-blush/55"
            >
              Open Project Archive
            </Link>
          </div>
        </EditorialCard>
      </div>
    </PageTransition>
  );
}
