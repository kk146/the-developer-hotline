import { Code2, ExternalLink, FolderGit2, GitBranch } from 'lucide-react';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Badge } from '@/components/ui/Badge';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';

export function GitHubSection() {
  const { content } = usePortfolioContent();
  const GITHUB_DATA = content.github;
  return (
    <div className="space-y-8">
      {GITHUB_DATA.isPlaceholder && (
        <PlaceholderNotice
          title="Connect Your Live GitHub Profile"
          message="No contribution graphs, commit streaks, or star counts have been invented. Update your exact GitHub username and repository URLs in src/data/github.ts."
          fileHint="src/data/github.ts"
        />
      )}

      {/* Profile Header Card */}
      <EditorialCard accent="burgundy" className="overflow-hidden">
        <div className="pink-editorial-hero flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/85 bg-white/85 text-rose-accent shadow-xs">
              <GitBranch className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-rose-accent">
                Source Control & Open Builds
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-burgundy-deep">
                @{GITHUB_DATA.username}
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-ink-muted">
                {GITHUB_DATA.bioNote}
              </p>
            </div>
          </div>

          <a
            href={GITHUB_DATA.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-accent to-burgundy px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-105"
          >
            <span>Open GitHub Profile</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </EditorialCard>

      {/* Curated Repository Links */}
      <section aria-labelledby="repo-links-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <FolderGit2 className="h-5 w-5 text-gold-dark" aria-hidden="true" />
          <h3
            id="repo-links-heading"
            className="font-display text-3xl font-bold text-burgundy-deep"
          >
            Project Repositories
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {GITHUB_DATA.repositories.map((repo) => (
            <EditorialCard
              key={repo.name}
              interactive
              className="flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-burgundy-deep">
                    <Code2 className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                    {repo.name}
                  </span>
                  <Badge
                    variant={repo.status === 'active' ? 'blush' : 'cream'}
                    className="font-mono text-[10px] uppercase"
                  >
                    {repo.status}
                  </Badge>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {repo.description}
                </p>

                {repo.topics && repo.topics.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {repo.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md border border-gold/45 bg-cream px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5 border-t border-gold/30 pt-4">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy transition-colors hover:text-burgundy-deep"
                >
                  <span>Visit Repository Link</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </EditorialCard>
          ))}
        </div>
      </section>
    </div>
  );
}
