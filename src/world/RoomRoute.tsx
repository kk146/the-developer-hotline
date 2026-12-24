import { lazy, Suspense, useState, type ReactNode } from 'react';
import { Box } from 'lucide-react';
import { getProjectRoomConfig, getRoomConfig, type RoomConfig } from './rooms/roomContent';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { supportsWebGL } from './WebGLBoundary';
import { getPreferredView, setPreferredView } from './viewPreference';
import type { ResolvedProject } from '@/types/project';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

// The 3D engine (three.js + R3F) is only downloaded when a room is actually shown in 3D.
const InvestigationRoomExperience = lazy(() =>
  import('./rooms/InvestigationRoomExperience').then((m) => ({ default: m.InvestigationRoomExperience })),
);

function RoomFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-burgundy" />
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-subtle">Opening the room…</p>
    </div>
  );
}

interface RoomRouteProps {
  /** Config for the room (computed from src/data). */
  config: RoomConfig | undefined;
  /** Classic 2D page shown for non-WebGL browsers or when the visitor prefers it. */
  children: ReactNode;
}

function RoomRouteInner({ config, children }: RoomRouteProps) {
  useDocumentTitle(config?.title);
  const canUse3D = supportsWebGL() && Boolean(config);
  const [mode, setMode] = useState<'3d' | '2d'>(() => (canUse3D && getPreferredView() === '3d' ? '3d' : '2d'));

  if (mode === '3d' && config) {
    return (
      <Suspense fallback={<RoomFallback />}>
        <InvestigationRoomExperience
          config={config}
          onExit={(reason) => {
            if (reason === 'user') setPreferredView('2d');
            setMode('2d');
          }}
        />
      </Suspense>
    );
  }

  return (
    <>
      {canUse3D && (
        <div className="mb-6 flex justify-end">
          <button
            type="button"
            onClick={() => {
              setPreferredView('3d');
              setMode('3d');
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold bg-burgundy px-5 py-2 text-sm font-medium text-ivory transition-colors hover:brightness-110"
          >
            <Box className="h-4 w-4" aria-hidden="true" />
            Enter the 3D room
          </button>
        </div>
      )}
      {children}
    </>
  );
}

/** Renders a portfolio section as a 3D investigation room, with the classic page as fallback. */
export function RoomRoute({ roomId, children }: { roomId: string; children: ReactNode }) {
  const { content } = usePortfolioContent();
  const config = getRoomConfig(roomId, content);
  return (
    <RoomRouteInner key={roomId} config={config}>
      {children}
    </RoomRouteInner>
  );
}

/** A single project's case study, shown as its own investigation room with a 3D architecture blueprint. */
export function ProjectRoomRoute({ project, children }: { project: ResolvedProject; children: ReactNode }) {
  const config = getProjectRoomConfig(project);
  return (
    <RoomRouteInner key={project.slug} config={config}>
      {children}
    </RoomRouteInner>
  );
}
