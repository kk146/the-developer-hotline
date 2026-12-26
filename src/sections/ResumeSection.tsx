import { Download, ExternalLink, FileText } from 'lucide-react';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Badge } from '@/components/ui/Badge';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';

export function ResumeSection() {
  const { content } = usePortfolioContent();
  const RESUME_DATA = content.resume;
  return (
    <div className="space-y-8">
      {RESUME_DATA.isPlaceholder && (
        <PlaceholderNotice
          title="Placeholder Resume PDF Attached"
          message="A clean placeholder PDF is currently linked so the download flow works end-to-end. Replace public/resume/Kokila_Mishra_Resume_Placeholder.pdf with your final PDF and update src/data/resume.ts."
          fileHint="public/resume/ & src/data/resume.ts"
        />
      )}

      <EditorialCard accent="burgundy" className="overflow-hidden">
        <div className="pink-editorial-hero grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <Badge
              variant="gold"
              className="border-white/85 bg-white/80 font-mono text-[10px] uppercase tracking-widest text-rose-accent"
            >
              <FileText className="h-3 w-3" aria-hidden="true" />
              {RESUME_DATA.lastUpdatedLabel}
            </Badge>
            <h2 className="mt-3 font-display text-3xl font-bold text-burgundy-deep sm:text-4xl">
              Kokila Mishra — Curriculum Vitae
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              {RESUME_DATA.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={RESUME_DATA.pdfUrl}
                download={RESUME_DATA.fileName}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-accent to-burgundy px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-105"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>

              <a
                href={RESUME_DATA.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/80 px-5 py-2.5 text-sm font-semibold text-burgundy-deep transition-colors hover:bg-white"
              >
                <ExternalLink className="h-4 w-4 text-rose-accent" aria-hidden="true" />
                <span>Open in New Tab</span>
              </a>
            </div>
          </div>

          {/* Stylized Dossier Paper Preview Card */}
          <div className="lg:col-span-4">
            <div className="mx-auto max-w-xs rounded-2xl border border-white/90 bg-white/90 p-5 text-ink shadow-[var(--shadow-editorial)]">
              <div className="border-b border-pink-gloss/40 pb-3">
                <p className="font-display text-xl font-bold text-burgundy-deep">
                  Kokila Mishra
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-rose-accent">
                  Software Engineering Portfolio
                </p>
              </div>
              <div className="mt-3 space-y-2">
                <div className="h-2 w-4/5 rounded-full bg-blush" />
                <div className="h-2 w-full rounded-full bg-blush-soft" />
                <div className="h-2 w-3/4 rounded-full bg-blush-soft" />
              </div>
              <div className="mt-4 space-y-1.5 border-t border-pink-gloss/35 pt-3">
                <p className="font-mono text-[10px] text-ink-subtle">
                  File: {RESUME_DATA.fileName}
                </p>
                <p className="font-mono text-[10px] text-rose-accent">
                  Format: Portable Document Format (.pdf)
                </p>
              </div>
            </div>
          </div>
        </div>
      </EditorialCard>

      {/* Executive Highlights Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {RESUME_DATA.highlights.map((item) => (
          <EditorialCard key={item.label} className="p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-dark">
              {item.label}
            </p>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-burgundy-deep">
              {item.value}
            </p>
          </EditorialCard>
        ))}
      </div>
    </div>
  );
}
