import { useState } from 'react';
import { Image as ImageIcon, Maximize2, X } from 'lucide-react';
import type { ProjectScreenshot } from '@/types/project';

interface ProjectGalleryProps {
  screenshots?: ProjectScreenshot[];
  projectTitle: string;
}

export function ProjectGallery({
  screenshots,
  projectTitle,
}: ProjectGalleryProps) {
  const [selected, setSelected] = useState<ProjectScreenshot | null>(null);

  if (!screenshots || screenshots.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gold/65 bg-cream/65 p-6 text-center">
        <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-ivory text-gold-dark">
          <ImageIcon className="h-4 w-4" aria-hidden="true" />
        </div>
        <p className="font-display text-lg font-semibold text-burgundy-deep">
          Visual Exhibits Pending
        </p>
        <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-ink-muted">
          Screenshots and UI captures for {projectTitle} have not been uploaded
          yet. Adding entries to the <code className="font-mono">screenshots</code>{' '}
          array in <code className="font-mono">src/data/projects.ts</code> will
          populate this gallery automatically.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {screenshots.map((shot, idx) => (
          <figure
            key={`${shot.src}-${idx}`}
            className="group overflow-hidden rounded-2xl border border-gold/55 bg-ivory shadow-xs"
          >
            <button
              type="button"
              onClick={() => setSelected(shot)}
              className="relative block w-full overflow-hidden text-left cursor-pointer"
              aria-label={`Enlarge screenshot: ${shot.alt}`}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-burgundy-deep/80 text-ivory opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
            {shot.caption && (
              <figcaption className="border-t border-gold/30 px-4 py-2.5 text-xs text-ink-muted">
                {shot.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-gold bg-ivory shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close screenshot preview"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-burgundy-deep text-ivory shadow-md hover:bg-burgundy cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <img
              src={selected.src}
              alt={selected.alt}
              className="max-h-[78vh] w-auto object-contain"
            />
            {selected.caption && (
              <p className="border-t border-gold/35 bg-cream px-5 py-3 text-sm text-ink-muted">
                {selected.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
