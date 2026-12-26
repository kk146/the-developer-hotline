import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SwitchboardNav } from './SwitchboardNav';
import { TELEPHONE_DIRECTORY } from '@/data/directory';

const CURRENT_YEAR = new Date().getFullYear();

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="vintage-paper-grain flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-rose-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <SwitchboardNav />

      <main
        id="main-content"
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
      >
        {children}
      </main>

      <footer className="mt-16 border-t border-pink-gloss/40 bg-white/65 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-2xl font-bold italic text-burgundy-deep">
                The Developer Hotline
              </p>
              <p className="mt-0.5 text-xs tracking-wide text-ink-subtle">
                One Call. A World of Code. • Software Engineering Portfolio of Kokila Mishra
              </p>
            </div>

            <nav
              aria-label="Footer directory links"
              className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-ink-muted"
            >
              {TELEPHONE_DIRECTORY.map((entry) => (
                <Link
                  key={entry.digit}
                  to={entry.route}
                  className="transition-colors hover:text-rose-accent"
                >
                  <span className="font-mono text-gold-dark">{entry.digit}.</span>{' '}
                  {entry.shortLabel}
                </Link>
              ))}
              {(import.meta.env.DEV || import.meta.env.VITE_DASHBOARD_APP === 'true') && (
                <Link
                  to="/dashboard"
                  className="font-medium text-burgundy transition-colors hover:text-rose-accent"
                >
                  Private Studio
                </Link>
              )}
            </nav>
          </div>

          <div className="gold-rule my-5" aria-hidden="true" />

          <div className="flex flex-col gap-2 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
            <p>© {CURRENT_YEAR} Kokila Mishra. Crafted with React, TypeScript & Tailwind CSS.</p>
            <p className="font-mono text-[11px]">
              Tip: Press keys 1–9 on the homepage to dial any extension.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
