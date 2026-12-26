import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Badge } from '@/components/ui/Badge';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';

export function ExperienceSection() {
  const { content } = usePortfolioContent();
  const EXPERIENCE_ENTRIES = content.experience;
  return (
    <div className="space-y-8">
      <PlaceholderNotice
        title="Editable Experience Timeline"
        message="No employment history has been fabricated. Keep, edit, or append your real work experience, internships, freelance work, and transferable roles directly in the timeline data file."
        fileHint="src/data/experience.ts"
      />

      <ol className="relative space-y-6 border-l-2 border-gold/55 pl-6 sm:pl-8">
        {EXPERIENCE_ENTRIES.map((entry) => (
          <li key={entry.id} className="relative">
            {/* Timeline brass node */}
            <span
              aria-hidden="true"
              className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gold bg-burgundy sm:-left-[41px]"
            />

            <EditorialCard
              accent={entry.isEditablePlaceholder ? 'blush' : 'gold'}
              className="p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="gold" className="font-mono text-[10px]">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {entry.period}
                    </Badge>
                    {entry.isEditablePlaceholder && (
                      <Badge variant="outline" className="font-mono text-[10px]">
                        Editable Template Slot
                      </Badge>
                    )}
                  </div>
                  <h2 className="mt-2.5 font-display text-2xl font-bold text-burgundy-deep sm:text-3xl">
                    {entry.role}
                  </h2>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-dusty-rose-dark">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {entry.organization}
                    </span>
                    {entry.location && (
                      <span className="inline-flex items-center gap-1 text-xs text-ink-subtle">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {entry.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {entry.summary}
              </p>

              {entry.responsibilities.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    Key Responsibilities
                  </h3>
                  <ul className="mt-2 space-y-2 text-sm text-ink-muted">
                    {entry.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {entry.achievements && entry.achievements.length > 0 && (
                <div className="mt-4 rounded-xl border border-gold/40 bg-ivory/90 p-4">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy">
                    Notable Milestones & Achievements
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
                    {entry.achievements.map((ach, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {entry.technologies && entry.technologies.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-gold/30 pt-4">
                  {entry.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-gold/45 bg-cream px-2.5 py-0.5 font-mono text-[11px] text-burgundy-deep"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </EditorialCard>
          </li>
        ))}
      </ol>
    </div>
  );
}
