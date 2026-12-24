import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Eye,
  FolderOpen,
  Home,
  LayoutList,
  ListTree,
  Network,
  Phone,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useHotlineAudio } from '@/hooks/useHotlineAudio';
import { NODE_TYPE_META, STAGE_BADGE_LABELS } from '@/architecture/nodeMeta';
import { WebGLBoundary } from '../WebGLBoundary';
import { layoutBlueprint } from './Architecture3D';
import { layoutBoard } from './EvidenceBoard';
import { EvidenceDetail } from './EvidenceDetail';
import { folderPositions } from './ProjectFolders';
import {
  DESK_TOP,
  DESK_Z,
  InvestigationScene,
  type FocusTarget,
} from './InvestigationScene';
import type { EvidenceItem, RoomConfig } from './roomContent';

const hudButton =
  'inline-flex items-center gap-1.5 rounded-full border border-[#D6B77A]/50 bg-[#30211E]/75 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F7F0E8] backdrop-blur-md transition-colors hover:bg-[#551F36]/85 cursor-pointer';

type ViewMode = 'board' | 'desk' | 'blueprint';

interface Props {
  config: RoomConfig;
  onExit: (reason: 'user' | 'error') => void;
}

export function InvestigationRoomExperience({ config, onExit }: Props) {
  const navigate = useNavigate();
  const { isMuted, toggleMute, playClick } = useHotlineAudio();
  const reducedMotion = useReducedMotion() ?? false;

  const board = useMemo(() => layoutBoard(config.items.length), [config.items.length]);
  const folderPos = useMemo(
    () => folderPositions(config.items.length, DESK_Z, DESK_TOP),
    [config.items.length],
  );
  const architecture = config.project?.architecture;
  const hasBlueprint = Boolean(architecture && architecture.nodes.length > 0);
  const blueprint = useMemo(() => (hasBlueprint && architecture ? layoutBlueprint(architecture) : undefined), [
    hasBlueprint,
    architecture,
  ]);

  const [view, setView] = useState<ViewMode>(config.folders ? 'desk' : 'board');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [indexOpen, setIndexOpen] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1100);
  const [ready, setReady] = useState(false);

  const lowPower = useMemo(
    () => typeof window !== 'undefined' && (window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4),
    [],
  );

  const selectedItem: EvidenceItem | undefined = config.items.find((i) => i.id === selectedId);
  const selectedNode = architecture?.nodes.find((n) => n.id === selectedNodeId);

  const nodeItem: EvidenceItem | undefined = useMemo(() => {
    if (!selectedNode || !architecture) return undefined;
    const labelOf = (id: string) => architecture.nodes.find((n) => n.id === id)?.label ?? id;
    const stage = selectedNode.status ?? 'planned';
    const links = architecture.connections.filter((c) => c.from === selectedNode.id || c.to === selectedNode.id);
    return {
      id: `node-${selectedNode.id}`,
      tag: `${NODE_TYPE_META[selectedNode.type].label} · ${selectedNode.layer}`,
      title: selectedNode.label,
      summary: selectedNode.summary,
      badge: STAGE_BADGE_LABELS[stage],
      placeholder: stage !== 'implemented',
      sections: [
        { heading: 'What it does', lines: [selectedNode.summary] },
        { heading: 'Why it is required', lines: [selectedNode.purpose] },
        { heading: 'How it works', lines: [selectedNode.howItWorks] },
        { heading: 'Technology', lines: selectedNode.technology },
        {
          heading: 'Communicates with',
          lines: links.length
            ? links.map((c) => {
                const other = c.from === selectedNode.id ? c.to : c.from;
                const dir = c.from === selectedNode.id ? '→' : '←';
                return `${dir} ${labelOf(other)}${c.label ? ` — ${c.label}` : ''}${c.protocol ? ` (${c.protocol})` : ''}`;
              })
            : selectedNode.communicatesWith.map(labelOf),
        },
        { heading: 'Role in the project / decisions', lines: selectedNode.engineeringDecisions },
        { heading: 'Implementation status', lines: [STAGE_BADGE_LABELS[stage]] },
      ],
    };
  }, [selectedNode, architecture]);

  const inspected: EvidenceItem | undefined = view === 'blueprint' ? nodeItem : selectedItem;

  const target: FocusTarget = useMemo(() => {
    if (view === 'blueprint') {
      if (selectedNode && blueprint) {
        const p = blueprint.positions.get(selectedNode.id);
        if (p) return { kind: 'node', position: p };
      }
      return { kind: 'blueprint' };
    }
    if (selectedItem) {
      const idx = config.items.findIndex((i) => i.id === selectedItem.id);
      if (config.folders && view === 'desk') return { kind: 'folder', position: folderPos[idx] };
      return { kind: 'card', position: board.positions[idx] };
    }
    return view === 'desk' ? { kind: 'desk' } : { kind: 'board' };
  }, [view, selectedItem, selectedNode, blueprint, config.items, config.folders, board.positions, folderPos]);

  const selectItem = useCallback(
    (id: string) => {
      playClick();
      setSelectedId(id);
      setSelectedNodeId(null);
      setView((v) => (v === 'blueprint' ? 'board' : v));
    },
    [playClick],
  );

  const close = useCallback(() => {
    setSelectedId(null);
    setSelectedNodeId(null);
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (view === 'blueprint' && architecture) {
        const nodes = architecture.nodes;
        const i = nodes.findIndex((n) => n.id === selectedNodeId);
        const next = nodes[(i + dir + nodes.length) % nodes.length];
        setSelectedNodeId(next.id);
        return;
      }
      const i = config.items.findIndex((it) => it.id === selectedId);
      const next = config.items[(i + dir + config.items.length) % config.items.length];
      setSelectedId(next.id);
    },
    [view, architecture, selectedNodeId, config.items, selectedId],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      if (e.key === 'Escape') close();
      if (inspected && e.key === 'ArrowRight') step(1);
      if (inspected && e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close, inspected, step]);

  const switchView = (v: ViewMode) => {
    playClick();
    close();
    setView(v);
  };

  const isProjectCase = Boolean(config.project);

  return (
    <div className="space-y-10">
      <section
        aria-label={`3D investigation room: ${config.title}`}
        className="relative left-1/2 -mt-8 h-[calc(100svh-4.25rem)] min-h-[600px] w-screen -translate-x-1/2 overflow-hidden bg-[#1c110d] sm:-mt-10"
      >
        <p className="sr-only">
          An investigation room for {config.title}. Evidence cards are pinned to a corkboard; select a card, or use the
          evidence index, to read the full details. All content is also available as plain text below the scene.
        </p>

        <div className="absolute inset-0" style={{ touchAction: 'none' }}>
          <WebGLBoundary onFail={() => onExit('error')}>
            <Canvas
              shadows
              dpr={[1, lowPower ? 1.25 : 1.75]}
              camera={{ fov: 40, near: 0.05, far: 30, position: [0, 1.7, 3] }}
              gl={{ antialias: true, powerPreference: 'high-performance' }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener('webglcontextlost', (e) => {
                  e.preventDefault();
                  onExit('error');
                });
                requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
              }}
              onPointerMissed={() => {
                if (view !== 'blueprint') setSelectedId(null);
                else setSelectedNodeId(null);
              }}
            >
              <InvestigationScene
                items={config.items}
                board={board}
                folders={Boolean(config.folders)}
                folderPositions={folderPos}
                architecture={hasBlueprint ? architecture : undefined}
                blueprint={blueprint}
                target={target}
                selectedId={selectedId}
                hoveredId={hoveredId}
                selectedNodeId={selectedNodeId}
                hoveredNodeId={hoveredNodeId}
                reducedMotion={reducedMotion}
                lowPower={lowPower}
                onSelect={selectItem}
                onHover={setHoveredId}
                onSelectNode={(id) => {
                  playClick();
                  setSelectedNodeId(id);
                }}
                onHoverNode={setHoveredNodeId}
              />
            </Canvas>
          </WebGLBoundary>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(28,17,13,0.6)_100%)]"
        />

        {/* Room indicator + navigation */}
        <div className="absolute left-4 top-4 max-w-[60%] sm:left-6 sm:top-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D6B77A]">{config.ext} · Current room</p>
          <h1 className="font-display text-2xl font-semibold italic leading-tight text-[#F7F0E8] drop-shadow sm:text-3xl">
            {config.title}
          </h1>
          <p className="mt-0.5 text-xs text-[#E8C8CC] sm:text-sm">{config.subtitle}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={hudButton} onClick={() => navigate(-1)} aria-label="Go back">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back</span>
            </button>
            <Link to="/" className={hudButton} aria-label="Return to the telephone room">
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Telephone</span>
            </Link>
            {isProjectCase && (
              <Link to="/projects" className={hudButton}>
                <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Archive</span>
              </Link>
            )}
          </div>
        </div>

        <div className="absolute right-4 top-4 flex max-w-[60%] flex-wrap items-center justify-end gap-2 sm:right-6 sm:top-5">
          {config.folders && (
            <button type="button" className={hudButton} onClick={() => switchView(view === 'desk' ? 'board' : 'desk')}>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{view === 'desk' ? 'Case board' : 'Desk folders'}</span>
            </button>
          )}
          {hasBlueprint && (
            <button
              type="button"
              className={hudButton}
              onClick={() => switchView(view === 'blueprint' ? 'board' : 'blueprint')}
              aria-pressed={view === 'blueprint'}
            >
              <Network className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{view === 'blueprint' ? 'Case board' : 'Architecture blueprint'}</span>
            </button>
          )}
          <button type="button" className={hudButton} onClick={() => setIndexOpen((o) => !o)} aria-expanded={indexOpen}>
            <ListTree className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Index</span>
          </button>
          <button
            type="button"
            className={hudButton}
            onClick={toggleMute}
            aria-pressed={!isMuted}
            aria-label={isMuted ? 'Turn sound effects on' : 'Turn sound effects off'}
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
          <button type="button" className={hudButton} onClick={() => onExit('user')}>
            <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Classic view</span>
          </button>
        </div>

        {/* Evidence index (accessible alternative to clicking in 3D) */}
        <AnimatePresence>
          {indexOpen && (
            <motion.nav
              key="index"
              aria-label="Evidence index"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="absolute bottom-16 left-4 top-40 hidden w-60 overflow-y-auto rounded-2xl border border-[#D6B77A]/40 bg-[#30211E]/80 p-3 backdrop-blur-md sm:left-6 md:block"
            >
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D6B77A]">
                {view === 'blueprint' ? 'Architecture nodes' : 'Evidence index'}
              </p>
              <ol className="space-y-1">
                {view === 'blueprint' && architecture
                  ? architecture.nodes.map((n) => (
                      <li key={n.id}>
                        <button
                          type="button"
                          onClick={() => {
                            playClick();
                            setSelectedNodeId(n.id);
                          }}
                          aria-current={selectedNodeId === n.id}
                          className={`w-full cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors ${
                            selectedNodeId === n.id ? 'bg-[#551F36] text-[#F7F0E8]' : 'text-[#F7F0E8]/85 hover:bg-white/10'
                          }`}
                        >
                          <span className="block font-mono text-[9px] uppercase tracking-wider text-[#D6B77A]">
                            {NODE_TYPE_META[n.type].label} · {STAGE_BADGE_LABELS[n.status ?? 'planned']}
                          </span>
                          {n.label}
                        </button>
                      </li>
                    ))
                  : config.items.map((it) => (
                      <li key={it.id}>
                        <button
                          type="button"
                          onClick={() => selectItem(it.id)}
                          aria-current={selectedId === it.id}
                          className={`w-full cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors ${
                            selectedId === it.id ? 'bg-[#551F36] text-[#F7F0E8]' : 'text-[#F7F0E8]/85 hover:bg-white/10'
                          }`}
                        >
                          <span className="block font-mono text-[9px] uppercase tracking-wider text-[#D6B77A]">{it.tag}</span>
                          {it.title}
                        </button>
                      </li>
                    ))}
              </ol>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Inspector */}
        <AnimatePresence>
          {inspected && (
            <motion.aside
              key="inspector"
              role="complementary"
              aria-label="Selected evidence details"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 40 }}
              className="absolute inset-x-3 bottom-14 z-10 flex max-h-[52%] flex-col rounded-2xl border border-[#D6B77A]/70 bg-[#F7F0E8]/97 shadow-2xl backdrop-blur-md md:inset-x-auto md:bottom-6 md:right-6 md:top-20 md:max-h-none md:w-[26rem]"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#D6B77A]/50 px-4 py-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="cursor-pointer rounded-full p-1.5 text-[#551F36] hover:bg-[#E8C8CC]/60"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="cursor-pointer rounded-full p-1.5 text-[#551F36] hover:bg-[#E8C8CC]/60"
                    aria-label="Next"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="cursor-pointer rounded-full p-1.5 text-[#551F36] hover:bg-[#E8C8CC]/60"
                  aria-label="Close details"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="overflow-y-auto px-5 py-4">
                <EvidenceDetail item={inspected} />
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Hint */}
        {!inspected && (
          <p className="pointer-events-none absolute inset-x-0 bottom-4 px-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#F7F0E8]/80 sm:bottom-6">
            {view === 'blueprint'
              ? 'Select a module on the drafting table to inspect it'
              : config.folders && view === 'desk'
                ? 'Select a case folder to open it'
                : 'Select a card on the evidence board · Esc to step back'}
          </p>
        )}

        <AnimatePresence>
          {!ready && (
            <motion.div
              key="load"
              exit={{ opacity: 0 }}
              role="status"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#1c110d] text-center"
            >
              <Phone className="h-6 w-6 animate-pulse text-[#D6B77A]" aria-hidden="true" />
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#F7F0E8]/80">Opening {config.title}…</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section aria-label="Full text version" className="mx-auto max-w-3xl space-y-8 rounded-3xl border border-gold/40 bg-ivory/90 p-6 sm:p-8">
        <header>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold-dark">{config.ext}</p>
          <h2 className="font-display text-3xl font-bold text-burgundy-deep">{config.title} — text version</h2>
          <p className="mt-1 text-sm text-ink-muted">
            The same information as the 3D room, readable without any interaction.
          </p>
        </header>
        {config.items.map((it) => (
          <div key={it.id} className="border-t border-gold/40 pt-6">
            <EvidenceDetail item={it} headingLevel={3} />
          </div>
        ))}
      </section>
    </div>
  );
}
