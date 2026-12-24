import { ArrowRight, CheckCircle2, Layers, Lightbulb, Link2 } from 'lucide-react';
import type {
  ArchitectureConnection,
  ArchitectureNode,
} from '@/types/architecture';
import { NODE_TYPE_META, STAGE_BADGE_LABELS } from './nodeMeta';
import { Badge } from '@/components/ui/Badge';

interface NodeDetailPanelProps {
  node: ArchitectureNode;
  allNodes: ArchitectureNode[];
  connections: ArchitectureConnection[];
  onSelectNode: (nodeId: string) => void;
}

export function NodeDetailPanel({
  node,
  allNodes,
  connections,
  onSelectNode,
}: NodeDetailPanelProps) {
  const meta = NODE_TYPE_META[node.type];
  const Icon = meta.icon;

  const relatedConnections = connections.filter(
    (conn) => conn.from === node.id || conn.to === node.id,
  );

  const neighborNodes = allNodes.filter(
    (candidate) =>
      candidate.id !== node.id &&
      (node.communicatesWith.includes(candidate.id) ||
        relatedConnections.some(
          (conn) => conn.from === candidate.id || conn.to === candidate.id,
        )),
  );

  return (
    <aside
      aria-label={`Architecture details for ${node.label}`}
      className="rounded-2xl border border-gold/65 bg-ivory p-5 shadow-[var(--shadow-card)] sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gold/35 pb-4">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/70 bg-burgundy text-gold-light shadow-xs">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-dark">
              {meta.label} Component
            </p>
            <h3 className="font-display text-2xl font-bold text-burgundy-deep">
              {node.label}
            </h3>
          </div>
        </div>

        {node.status && (
          <Badge
            variant={
              node.status === 'implemented'
                ? 'burgundy'
                : node.status === 'in-progress'
                  ? 'blush'
                  : 'cream'
            }
            className="font-mono text-[10px] uppercase"
          >
            {STAGE_BADGE_LABELS[node.status]}
          </Badge>
        )}
      </div>

      {/* Technologies Used */}
      <div className="mt-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">
          Technology Stack
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {node.technology.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-gold/55 bg-cream px-2.5 py-1 font-mono text-xs font-medium text-burgundy-deep"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Structured Explanations */}
      <div className="mt-5 space-y-4 text-sm leading-relaxed">
        <div>
          <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-burgundy">
            What It Does
          </h4>
          <p className="mt-1 text-ink-muted">{node.summary}</p>
        </div>

        <div>
          <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-burgundy">
            Why It Exists
          </h4>
          <p className="mt-1 text-ink-muted">{node.purpose}</p>
        </div>

        <div>
          <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-burgundy">
            How It Works
          </h4>
          <p className="mt-1 text-ink-muted">{node.howItWorks}</p>
        </div>

        {/* Communication & Data Flow */}
        {(relatedConnections.length > 0 || neighborNodes.length > 0) && (
          <div className="rounded-xl border border-gold/40 bg-cream/70 p-4">
            <h4 className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-burgundy-deep">
              <Link2 className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              Component Communication
            </h4>

            {relatedConnections.length > 0 && (
              <ul className="mt-2.5 space-y-2 text-xs text-ink-muted">
                {relatedConnections.map((conn, idx) => {
                  const isOutgoing = conn.from === node.id;
                  const peerId = isOutgoing ? conn.to : conn.from;
                  const peer = allNodes.find((n) => n.id === peerId);
                  if (!peer) return null;
                  return (
                    <li
                      key={`${conn.from}-${conn.to}-${idx}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gold/30 bg-ivory px-3 py-2"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] uppercase text-gold-dark">
                          {isOutgoing ? 'Sends to' : 'Receives from'}
                        </span>
                        <ArrowRight className="h-3 w-3 text-ink-subtle" aria-hidden="true" />
                        <button
                          type="button"
                          onClick={() => onSelectNode(peer.id)}
                          className="font-semibold text-burgundy underline decoration-gold/70 underline-offset-2 hover:text-burgundy-deep cursor-pointer"
                        >
                          {peer.label}
                        </button>
                      </div>
                      {(conn.protocol || conn.label) && (
                        <span className="font-mono text-[10px] text-ink-subtle">
                          {conn.label}
                          {conn.protocol ? ` (${conn.protocol})` : ''}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}

            {relatedConnections.length === 0 && neighborNodes.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {neighborNodes.map((peer) => (
                  <button
                    key={peer.id}
                    type="button"
                    onClick={() => onSelectNode(peer.id)}
                    className="rounded-full border border-gold/60 bg-ivory px-2.5 py-1 text-xs font-medium text-burgundy hover:bg-blush/50 cursor-pointer"
                  >
                    {peer.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Important Engineering Decisions */}
        {node.engineeringDecisions.length > 0 && (
          <div className="rounded-xl border border-dusty-rose/45 bg-blush-soft/75 p-4">
            <h4 className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-burgundy-deep">
              <Lightbulb className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
              Key Engineering Decisions
            </h4>
            <ul className="mt-2 space-y-2">
              {node.engineeringDecisions.map((decision, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-ink">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-burgundy"
                    aria-hidden="true"
                  />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {relatedConnections.length === 0 &&
          neighborNodes.length === 0 &&
          node.engineeringDecisions.length === 0 && (
            <p className="flex items-center gap-2 text-xs text-ink-subtle">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Standalone architectural component.
            </p>
          )}
      </div>
    </aside>
  );
}
