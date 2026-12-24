import { useCallback, useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useProgress } from '@react-three/drei';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, LayoutList, Volume2, VolumeX, ZoomOut } from 'lucide-react';
import { useRotaryDial } from '@/hooks/useRotaryDial';
import { useHotlineAudio } from '@/hooks/useHotlineAudio';
import { getDirectoryEntryByDigit } from '@/data/directory';
import { ConnectingOverlay } from '@/telephone/ConnectingOverlay';
import { InvalidNumberToast } from '@/telephone/InvalidNumberToast';
import { DirectoryCard } from '@/telephone/DirectoryCard';
import { TelephoneRoomScene, type CameraStage } from './TelephoneRoomScene';
import { WebGLBoundary } from './WebGLBoundary';

const INTRO_KEY = 'hotline-intro-seen';

function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_KEY, '1');
  } catch {
    /* ignore */
  }
}

const hudButton =
  'inline-flex items-center gap-1.5 rounded-full border border-[#D6B77A]/50 bg-[#30211E]/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F7F0E8] backdrop-blur-md transition-colors hover:bg-[#551F36]/80 cursor-pointer';

interface Props {
  /** Called when the visitor chooses the classic view or the 3D scene fails. */
  onExit: (reason: 'user' | 'error') => void;
}

export function TelephoneRoomExperience({ onExit }: Props) {
  const dial = useRotaryDial();
  const { isMuted, toggleMute } = useHotlineAudio();
  const reducedMotion = useReducedMotion() ?? false;
  const { progress } = useProgress();

  const [ready, setReady] = useState(false);
  const [introDone, setIntroDone] = useState<boolean>(hasSeenIntro);
  const [view, setView] = useState<'hero' | 'wide'>('hero');
  const [hovered, setHovered] = useState<number | null>(null);
  const [interacted, setInteracted] = useState(false);
  const [snap, setSnap] = useState(false);

  const lowPower = useMemo(
    () => typeof window !== 'undefined' && (window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4),
    [],
  );

  const stage: CameraStage = !introDone
    ? 'intro'
    : dial.dialStatus === 'connecting'
      ? 'connecting'
      : view;

  const finishIntro = useCallback(() => {
    markIntroSeen();
    setIntroDone(true);
  }, []);

  const skipIntro = useCallback(() => {
    setSnap(true);
    finishIntro();
    window.setTimeout(() => setSnap(false), 300);
  }, [finishIntro]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setView('hero');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const hoveredEntry = hovered !== null ? getDirectoryEntryByDigit(hovered) : undefined;
  const statusText = hoveredEntry
    ? `${hoveredEntry.digit} — ${hoveredEntry.label}`
    : dial.dialStatus === 'dialing'
      ? 'Dialing…'
      : dial.dialStatus === 'connecting'
        ? 'Connecting…'
        : 'Line ready';

  return (
    <div className="space-y-10">
      <section
        aria-label="Interactive 3D telephone room"
        className="relative left-1/2 -mt-8 h-[calc(100svh-4.25rem)] min-h-[560px] w-screen -translate-x-1/2 overflow-hidden bg-[#1c110d] sm:-mt-10"
      >
        <p className="sr-only">
          A vintage luxury parlour with a walnut desk, a brass lamp and a blush-pink rotary telephone. Drag or click a
          number on the dial, press keys 1 to 9, or use the directory below the scene to open a portfolio section.
        </p>

        <div className="absolute inset-0" style={{ touchAction: 'none' }}>
          <WebGLBoundary onFail={() => onExit('error')}>
            <Canvas
              shadows
              dpr={[1, lowPower ? 1.25 : 1.75]}
              camera={{ fov: 40, near: 0.05, far: 30, position: [1.4, 1.95, 3.9] }}
              gl={{ antialias: true, powerPreference: 'high-performance' }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener('webglcontextlost', (e) => {
                  e.preventDefault();
                  onExit('error');
                });
                requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
              }}
            >
              <TelephoneRoomScene
                stage={stage}
                reducedMotion={reducedMotion || snap}
                lowPower={lowPower}
                rotation={dial.rotation}
                isDragging={dial.isDragging}
                activeDigit={dial.activeDigit}
                hoveredDigit={hovered}
                status={dial.dialStatus}
                showHint={introDone && !interacted}
                onHoverDigit={setHovered}
                onDialDigit={dial.dialDigit}
                onStartDrag={(d, x, y, r) => {
                  setInteracted(true);
                  dial.startDrag(d, x, y, r);
                }}
                onMoveDrag={dial.moveDrag}
                onEndDrag={dial.endDrag}
              />
            </Canvas>
          </WebGLBoundary>
        </div>

        {/* Soft vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(28,17,13,0.55)_100%)]"
        />

        {/* Room indicator */}
        <div className="pointer-events-none absolute left-4 top-4 sm:left-6 sm:top-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D6B77A]">Ext. 00 · Welcome</p>
          <h1 className="font-display text-2xl font-semibold italic text-[#F7F0E8] drop-shadow sm:text-3xl">
            The Telephone Room
          </h1>
        </div>

        {/* Controls */}
        <div className="absolute right-4 top-4 flex flex-wrap items-center justify-end gap-2 sm:right-6 sm:top-5">
          <button
            type="button"
            className={hudButton}
            onClick={() => setView((v) => (v === 'hero' ? 'wide' : 'hero'))}
            aria-label={view === 'hero' ? 'Pull back to see the whole room' : 'Return to the telephone'}
          >
            {view === 'hero' ? <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
            <span className="hidden sm:inline">{view === 'hero' ? 'Room view' : 'Telephone'}</span>
          </button>
          <button
            type="button"
            className={hudButton}
            onClick={toggleMute}
            aria-pressed={!isMuted}
            aria-label={isMuted ? 'Turn sound effects on' : 'Turn sound effects off'}
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
            <span className="hidden sm:inline">{isMuted ? 'Sound off' : 'Sound on'}</span>
          </button>
          <button type="button" className={hudButton} onClick={() => onExit('user')}>
            <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Classic view</span>
          </button>
        </div>

        {/* Bottom status + hints */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center gap-2 px-4 sm:bottom-6">
          <AnimatePresence mode="wait">
            {dial.connectingEntry && (
              <div className="pointer-events-auto w-full max-w-xl">
                <ConnectingOverlay key="c" entry={dial.connectingEntry} onJumpNow={dial.jumpNow} />
              </div>
            )}
            {dial.invalidMessage && !dial.connectingEntry && (
              <div className="pointer-events-auto w-full max-w-xl">
                <InvalidNumberToast key="i" message={dial.invalidMessage} onDismiss={dial.clearInvalid} />
              </div>
            )}
          </AnimatePresence>
          <div
            role="status"
            aria-live="polite"
            className="rounded-full border border-[#D6B77A]/45 bg-[#30211E]/75 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F7F0E8] backdrop-blur-md"
          >
            {statusText}
          </div>
          <p className="hidden rounded-full bg-[#1c110d]/65 px-3.5 py-1 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#F7F0E8]/90 backdrop-blur-sm sm:block">
            Drag a number clockwise to the finger stop · tap a number · or press keys 1–9
          </p>
          <p className="rounded-full bg-[#1c110d]/65 px-3.5 py-1 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#F7F0E8]/90 backdrop-blur-sm sm:hidden">
            Tap or drag a number on the dial
          </p>
        </div>

        {/* Intro splash & loader */}
        <AnimatePresence>
          {(!ready || !introDone) && (
            <motion.div
              key="intro"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.9 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#1c110d]/85 px-6 text-center backdrop-blur-sm"
              style={{ pointerEvents: introDone ? 'none' : 'auto' }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D6B77A]">Kokila Mishra · Portfolio</p>
              <h2 className="mt-3 font-display text-5xl font-semibold italic text-[#F7F0E8] sm:text-7xl">
                The Developer Hotline
              </h2>
              <p className="mt-3 font-display text-xl italic text-[#E8C8CC] sm:text-2xl">One Call. A World of Code.</p>

              {!ready ? (
                <div className="mt-8 w-56" role="status" aria-live="polite">
                  <div className="h-px w-full bg-[#D6B77A]/30">
                    <div
                      className="h-px bg-[#D6B77A] transition-all"
                      style={{ width: `${Math.max(8, Math.round(progress))}%` }}
                    />
                  </div>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#F7F0E8]/70">
                    Connecting the line…
                  </p>
                </div>
              ) : (
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={finishIntro}
                    autoFocus
                    className="rounded-full border border-[#D6B77A] bg-[#551F36] px-7 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#F7F0E8] transition-colors hover:bg-[#6b2845] cursor-pointer"
                  >
                    Enter the room
                  </button>
                  <button
                    type="button"
                    onClick={skipIntro}
                    className="rounded-full border border-[#F7F0E8]/35 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#F7F0E8]/85 transition-colors hover:bg-white/10 cursor-pointer"
                  >
                    Skip intro
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section aria-label="Directory — conventional navigation" className="mx-auto max-w-3xl">
        <p className="mb-3 text-center text-sm text-ink-muted">
          Prefer not to use the telephone? Every extension is also available here and in the top navigation.
        </p>
        <DirectoryCard activeDigit={dial.activeDigit} onDialDigit={dial.dialDigit} />
      </section>
    </div>
  );
}
