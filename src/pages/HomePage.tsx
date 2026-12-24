import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, FolderSearch, Pause, Play, Sparkles } from 'lucide-react';
import { PageTransition } from '@/components/layout/PageTransition';
import { Badge } from '@/components/ui/Badge';
import { PinkMotionVisual } from '@/components/ui/PinkMotionVisual';
import { RotaryTelephone } from '@/telephone/RotaryTelephone';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { TelephoneRoomExperience } from '@/world/TelephoneRoomExperience';
import { supportsWebGL } from '@/world/WebGLBoundary';
import { getPreferredView, setPreferredView } from '@/world/viewPreference';

function initialView(): '3d' | '2d' {
  if (!supportsWebGL()) return '2d';
  return getPreferredView();
}

const persistView = setPreferredView;

export function HomePage() {
  useDocumentTitle();
  const [view, setView] = useState<'3d' | '2d'>(initialView);

  if (view === '3d') {
    return (
      <PageTransition>
        <TelephoneRoomExperience
          onExit={(reason) => {
            if (reason === 'user') persistView('2d');
            setView('2d');
          }}
        />
      </PageTransition>
    );
  }

  return (
    <ClassicHome
      canEnter3D={supportsWebGL()}
      onEnter3D={() => {
        persistView('3d');
        setView('3d');
      }}
    />
  );
}

function ClassicHome({ canEnter3D, onEnter3D }: { canEnter3D: boolean; onEnter3D: () => void }) {
  const [motionPlaying, setMotionPlaying] = useState(true);

  return (
    <PageTransition className="space-y-8">
      {/* Dynamic Pinkish Liquid-Silk Motion Hero */}
      <section aria-label="The Developer Hotline hero">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-pink-gloss/60 shadow-[var(--shadow-editorial)]">
          {/* GPU-Accelerated Flowing Pink Motion Visual */}
          <div className="absolute inset-0">
            <PinkMotionVisual isPlaying={motionPlaying} />
          </div>

          {/* Foreground Editorial Copy */}
          <div className="relative z-10 px-6 pb-12 pt-10 text-center sm:px-10 sm:pb-14 sm:pt-12">
            <div className="mb-3.5 flex flex-wrap items-center justify-center gap-2">
              <Badge
                variant="gold"
                className="border-white/85 bg-white/80 font-mono text-[10px] uppercase tracking-[0.22em] backdrop-blur-md"
              >
                <Sparkles className="h-3 w-3 text-rose-accent" aria-hidden="true" />
                One Call. A World of Code.
              </Badge>
              <Badge
                variant="blush"
                className="border-white/80 bg-white/70 font-mono text-[10px] backdrop-blur-md"
              >
                Kokila Mishra
              </Badge>
            </div>

            <h1 className="mx-auto max-w-4xl font-display text-4xl font-bold tracking-tight text-burgundy-deep sm:text-5xl lg:text-[3.5rem]">
              Welcome to{' '}
              <span className="italic text-rose-accent">
                The Developer Hotline.
              </span>
            </h1>
            <p className="mx-auto mt-2.5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Dial a number to explore my professional journey.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-accent to-burgundy px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:brightness-105"
              >
                <FolderSearch className="h-4 w-4" aria-hidden="true" />
                <span>Project Investigation Room (Ext. 3)</span>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/85 px-5 py-2.5 text-sm font-medium text-burgundy-deep backdrop-blur-md transition-colors hover:bg-white"
              >
                <span>About Kokila</span>
                <ArrowRight className="h-4 w-4 text-rose-accent" aria-hidden="true" />
              </Link>
              {canEnter3D && (
                <button
                  type="button"
                  onClick={onEnter3D}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold bg-burgundy px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:brightness-110"
                >
                  <Box className="h-4 w-4" aria-hidden="true" />
                  <span>Enter the 3D room</span>
                </button>
              )}
            </div>
          </div>

          {/* Un-occluded Foreground Motion Control Bar */}
          <div className="relative z-20 flex items-center justify-between border-t border-white/55 bg-white/35 px-5 py-2 backdrop-blur-sm">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-burgundy-deep/85">
              <Sparkles className="h-3 w-3 text-rose-accent" aria-hidden="true" />
              Kokila Mishra • Live Pink Studio Backdrop
            </span>

            <button
              type="button"
              onClick={() => setMotionPlaying((prev) => !prev)}
              aria-pressed={!motionPlaying}
              aria-label={
                motionPlaying
                  ? 'Pause pinkish motion visual'
                  : 'Play pinkish motion visual'
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-burgundy-deep shadow-2xs transition-colors hover:bg-white cursor-pointer"
            >
              {motionPlaying ? (
                <>
                  <Pause className="h-3 w-3 text-rose-accent" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-rose-accent" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Centerpiece Glossy Pink Rotary Telephone + Switchboard Directory */}
      <section aria-label="Interactive Rotary Telephone">
        <RotaryTelephone />
      </section>
    </PageTransition>
  );
}
