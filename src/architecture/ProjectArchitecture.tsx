import { useState } from 'react';
import { Compass, MousePointerClick } from 'lucide-react';
import type { ProjectArchitectureConfig } from '@/types/architecture';
import { ArchitectureCanvas } from './ArchitectureCanvas';
import { NodeDetailPanel } from './NodeDetailPanel';

interface ProjectArchitectureProps {
  architecture: ProjectArchitectureConfig;
  projectTitle: string;
}

export function ProjectArchitecture({
  architecture,
  projectTitle,
}: ProjectArchitectureProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    architecture.nodes[0]?.id ?? '',
  );

  if (architecture.nodes.length === 0) {
    return null;
  }

  const activeNode =
    architecture.nodes.find((node) => node.id === selectedNodeId) ??
    architecture.nodes[0];

  return (
    <section aria-labelledby="architecture-blueprint-heading" className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-dark">
            Interactive System Blueprint
          </p>
          <h2
            id="architecture-blueprint-heading"
            className="mt-1 font-display text-3xl font-bold text-burgundy-deep"
          >
            Architecture Diagram — {projectTitle}
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-cream px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-burgundy">
          <MousePointerClick className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
          Click any node to inspect
        </span>
      </div>

      {architecture.overview && (
        <p className="flex items-start gap-2.5 rounded-xl border border-gold/40 bg-ivory/90 px-4 py-3 text-sm leading-relaxed text-ink-muted">
          <Compass className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
          <span>{architecture.overview}</span>
        </p>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <ArchitectureCanvas
            nodes={architecture.nodes}
            connections={architecture.connections}
            selectedNodeId={activeNode.id}
            onSelectNode={setSelectedNodeId}
          />
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <NodeDetailPanel
            node={activeNode}
            allNodes={architecture.nodes}
            connections={architecture.connections}
            onSelectNode={setSelectedNodeId}
          />
        </div>
      </div>
    </section>
  );
}
