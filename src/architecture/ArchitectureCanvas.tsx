import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import type {
  ArchitectureConnection,
  ArchitectureLayer,
  ArchitectureNode,
} from '@/types/architecture';
import { NODE_TYPE_META, STAGE_BADGE_LABELS } from './nodeMeta';
import { cn } from '@/utils/cn';

interface ArchitectureCanvasProps {
  nodes: ArchitectureNode[];
  connections: ArchitectureConnection[];
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
}

interface MeasuredEdge {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  active: boolean;
  protocol?: string;
}

const LAYER_ORDER: { key: ArchitectureLayer; title: string }[] = [
  { key: 'client', title: 'Client Layer' },
  { key: 'edge', title: 'Gateway & Auth' },
  { key: 'application', title: 'Application Logic' },
  { key: 'data', title: 'Data Storage' },
  { key: 'ops', title: 'Quality, Ops & Integrations' },
];

export function ArchitectureCanvas({
  nodes,
  connections,
  selectedNodeId,
  onSelectNode,
}: ArchitectureCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [edges, setEdges] = useState<MeasuredEdge[]>([]);
  const [svgBounds, setSvgBounds] = useState({ width: 0, height: 0 });

  // Group only the layers actually used by this project
  const activeLayers = useMemo(() => {
    return LAYER_ORDER.map((layer) => ({
      ...layer,
      nodes: nodes.filter((node) => node.layer === layer.key),
    })).filter((group) => group.nodes.length > 0);
  }, [nodes]);

  const measureConnections = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    setSvgBounds({ width: containerRect.width, height: containerRect.height });

    const nextEdges: MeasuredEdge[] = [];
    connections.forEach((conn, idx) => {
      const fromEl = nodeRefs.current[conn.from];
      const toEl = nodeRefs.current[conn.to];
      if (!fromEl || !toEl) return;

      const fromRect = fromEl.getBoundingClientRect();
      const toRect = toEl.getBoundingClientRect();

      const x1 = fromRect.left - containerRect.left + fromRect.width / 2;
      const y1 = fromRect.top - containerRect.top + fromRect.height / 2;
      const x2 = toRect.left - containerRect.left + toRect.width / 2;
      const y2 = toRect.top - containerRect.top + toRect.height / 2;

      nextEdges.push({
        key: `${conn.from}-${conn.to}-${idx}`,
        x1,
        y1,
        x2,
        y2,
        active: conn.from === selectedNodeId || conn.to === selectedNodeId,
        protocol: conn.protocol,
      });
    });

    setEdges(nextEdges);
  }, [connections, selectedNodeId]);

  useLayoutEffect(() => {
    measureConnections();
  }, [measureConnections, nodes]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      measureConnections();
    });
    observer.observe(container);
    window.addEventListener('resize', measureConnections);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureConnections);
    };
  }, [measureConnections]);

  const connectedNodeIds = useMemo(() => {
    const ids = new Set<string>([selectedNodeId]);
    connections.forEach((conn) => {
      if (conn.from === selectedNodeId) ids.add(conn.to);
      if (conn.to === selectedNodeId) ids.add(conn.from);
    });
    return ids;
  }, [connections, selectedNodeId]);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-2xl border border-gold/65 bg-cream/80 p-5 shadow-inner sm:p-6"
    >
      {/* Subtle architectural drafting grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(rgba(107, 29, 47, 0.16) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Dynamic SVG Connecting Lines Layer (visible on sm+ where geometry is measured) */}
      {svgBounds.width > 0 && svgBounds.height > 0 && (
        <svg
          aria-hidden="true"
          width={svgBounds.width}
          height={svgBounds.height}
          className="pointer-events-none absolute inset-0 z-0 hidden sm:block"
        >
          <defs>
            <marker
              id="blueprint-arrow-idle"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(156, 124, 65, 0.65)" />
            </marker>
            <marker
              id="blueprint-arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#d96b96" />
            </marker>
          </defs>

          {edges.map((edge) => {
            const dx = edge.x2 - edge.x1;
            const dy = edge.y2 - edge.y1;
            const cx1 = edge.x1 + dx * 0.25;
            const cy1 = edge.y1 + dy * 0.55;
            const cx2 = edge.x2 - dx * 0.25;
            const cy2 = edge.y2 - dy * 0.55;
            const d = `M ${edge.x1} ${edge.y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${edge.x2} ${edge.y2}`;
            return (
              <path
                key={edge.key}
                d={d}
                fill="none"
                stroke={edge.active ? '#d96b96' : 'rgba(204, 176, 128, 0.55)'}
                strokeWidth={edge.active ? 2.4 : 1.5}
                strokeDasharray={edge.active ? undefined : '5 5'}
                markerEnd={
                  edge.active
                    ? 'url(#blueprint-arrow-active)'
                    : 'url(#blueprint-arrow-idle)'
                }
                className="transition-all duration-300"
              />
            );
          })}
        </svg>
      )}

      {/* Interactive Layered Nodes */}
      <div className="relative z-10 space-y-6">
        {activeLayers.map((layer, layerIndex) => (
          <div key={layer.key}>
            <div className="mb-2.5 flex items-center gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                0{layerIndex + 1} • {layer.title}
              </span>
              <span className="h-px flex-1 bg-gold/30" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {layer.nodes.map((node) => {
                const meta = NODE_TYPE_META[node.type];
                const Icon = meta.icon;
                const isSelected = node.id === selectedNodeId;
                const isConnected = connectedNodeIds.has(node.id);

                return (
                  <button
                    key={node.id}
                    ref={(el) => {
                      nodeRefs.current[node.id] = el;
                    }}
                    type="button"
                    onClick={() => onSelectNode(node.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'group relative flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer',
                        isSelected
                          ? 'border-rose-accent bg-gradient-to-br from-rose-accent to-burgundy text-white shadow-[var(--shadow-editorial)] ring-2 ring-gold-light'
                          : isConnected
                            ? 'border-pink-gloss/70 bg-white text-ink shadow-xs hover:-translate-y-0.5 hover:border-rose-accent'
                            : 'border-pink-gloss/40 bg-white/85 text-ink opacity-90 hover:opacity-100 hover:border-rose-accent/60',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors',
                        isSelected
                          ? 'border-gold-light/60 bg-burgundy-deep text-gold-light'
                          : 'border-gold/55 bg-cream text-burgundy group-hover:bg-blush/50',
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span
                          className={cn(
                            'font-mono text-[10px] uppercase tracking-[0.16em]',
                            isSelected ? 'text-gold-light' : 'text-gold-dark',
                          )}
                        >
                          {meta.label}
                        </span>
                        {node.status && (
                          <span
                            className={cn(
                              'rounded-full px-2 py-0.5 font-mono text-[9px] uppercase',
                              isSelected
                                ? 'bg-burgundy-deep/80 text-blush'
                                : 'bg-cream text-ink-subtle',
                            )}
                          >
                            {STAGE_BADGE_LABELS[node.status]}
                          </span>
                        )}
                      </div>

                      <p
                        className={cn(
                          'mt-0.5 font-display text-lg font-bold leading-snug',
                          isSelected ? 'text-ivory' : 'text-burgundy-deep',
                        )}
                      >
                        {node.label}
                      </p>

                      <p
                        className={cn(
                          'mt-1 line-clamp-2 text-xs leading-relaxed',
                          isSelected ? 'text-blush/90' : 'text-ink-muted',
                        )}
                      >
                        {node.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mobile flow arrow cue between layers */}
            {layerIndex < activeLayers.length - 1 && (
              <div
                aria-hidden="true"
                className="mt-3 flex justify-center text-gold-dark sm:hidden"
              >
                <ArrowDown className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
