import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Badge } from '@/components/ui/Badge';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';

export function EducationSection() {
  const { content } = usePortfolioContent();
  const EDUCATION_ENTRIES = content.education;
  return (
    <div className="space-y-8">
      <PlaceholderNotice
        title="Editable Education Record"
        message="No degrees or institutions have been assumed or fabricated. Replace the academic template slot with your real qualifications whenever ready."
        fileHint="src/data/education.ts"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {EDUCATION_ENTRIES.map((entry) => (
          <EditorialCard
            key={entry.id}
            accent={entry.isEditablePlaceholder ? 'blush' : 'gold'}
            className="flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="gold" className="font-mono text-[10px]">
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  {entry.period}
                </Badge>
                {entry.isEditablePlaceholder && (
                  <Badge variant="outline" className="font-mono text-[10px]">
                    Editable Placeholder
                  </Badge>
                )}
              </div>

              <div className="mt-4 flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/60 bg-cream text-burgundy">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-bold text-burgundy-deep">
                    {entry.program}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-dusty-rose-dark">
                    {entry.institution}
                  </p>
                  {entry.location && (
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-ink-subtle">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {entry.location}
                    </p>
                  )}
                </div>
              </div>

              {entry.details && (
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {entry.details}
                </p>
              )}
            </div>

            {entry.coursework && entry.coursework.length > 0 && (
              <div className="mt-5 border-t border-gold/30 pt-4">
                <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Key Focus & Coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {entry.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-gold/45 bg-cream/85 px-2.5 py-1 font-mono text-[11px] text-burgundy-deep"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </EditorialCard>
        ))}
      </div>
    </div>
  );
}
