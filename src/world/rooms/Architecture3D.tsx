import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { CatmullRomCurve3, Group, Mesh, TubeGeometry, Vector3 } from 'three';
import type { ArchitectureLayer, ArchitectureNode, ProjectArchitectureConfig } from '@/types/architecture';
import { NODE_TYPE_META } from '@/architecture/nodeMeta';
import { createNodeTexture, getDeskWoodTexture, getDraftingPaperTexture } from '../textures';
import { PALETTE } from '../palette';

const LAYER_ORDER: ArchitectureLayer[] = ['client', 'edge', 'application', 'data', 'ops'];
const LAYER_LABEL: Record<ArchitectureLayer, string> = {
  client: 'Client',
  edge: 'Edge',
  application: 'Application',
  data: 'Data',
  ops: 'Operations',
};
const COL_GAP = 0.56;
const ROW_GAP = 0.3;
const NODE_W = 0.44;
const NODE_D = 0.24;
const NODE_H = 0.045;

export interface BlueprintLayout {
  positions: Map<string, Vector3>;
  tableWidth: number;
  tableDepth: number;
}

/** Positions are relative to the table centre, node tops sit above the table surface. */
export function layoutBlueprint(arch: ProjectArchitectureConfig): BlueprintLayout {
  const layers = LAYER_ORDER.filter((l) => arch.nodes.some((n) => n.layer === l));
  const positions = new Map<string, Vector3>();
  let maxRows = 1;
  layers.forEach((layer, ci) => {
    const inLayer = arch.nodes.filter((n) => n.layer === layer);
    maxRows = Math.max(maxRows, inLayer.length);
    inLayer.forEach((n, ri) => {
      positions.set(
        n.id,
        new Vector3((ci - (layers.length - 1) / 2) * COL_GAP, 0.07, (ri - (inLayer.length - 1) / 2) * ROW_GAP + 0.05),
      );
    });
  });
  return {
    positions,
    tableWidth: Math.max(1.6, layers.length * COL_GAP + 0.5),
    tableDepth: Math.max(0.9, maxRows * ROW_GAP + 0.55),
  };
}

function NodeBlock({
  node,
  position,
  selected,
  hovered,
  onSelect,
  onHover,
}: {
  node: ArchitectureNode;
  position: Vector3;
  selected: boolean;
  hovered: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}) {
  const stage = node.status ?? 'planned';
  const tex = useMemo(
    () => createNodeTexture(node.label, NODE_TYPE_META[node.type].label, stage),
    [node.label, node.type, stage],
  );
  useEffect(() => () => tex.dispose(), [tex]);
  const g = useRef<Group>(null);
  useFrame((_, dt) => {
    if (!g.current) return;
    const target = position.y + (selected ? 0.07 : hovered ? 0.035 : 0);
    g.current.position.y += (target - g.current.position.y) * Math.min(1, dt * 9);
  });
  const edge = stage === 'implemented' ? PALETTE.gold : stage === 'in-progress' ? PALETTE.dustyRose : '#cdbba0';
  return (
    <group ref={g} position={position.toArray()}>
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          onHover(false);
          document.body.style.cursor = '';
        }}
      >
        <RoundedBox args={[NODE_W, NODE_H, NODE_D]} radius={0.008} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial
            color={edge}
            metalness={stage === 'implemented' ? 0.9 : 0.1}
            roughness={0.35}
            emissive={selected ? '#5a3d10' : '#000000'}
            emissiveIntensity={selected ? 0.6 : 0}
          />
        </RoundedBox>
        <mesh position={[0, NODE_H / 2 + 0.0008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[NODE_W - 0.02, NODE_D - 0.02]} />
          <meshStandardMaterial map={tex} roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

function Link({
  from,
  to,
  reduced,
}: {
  from: Vector3;
  to: Vector3;
  reduced: boolean;
}) {
  const curve = useMemo(() => {
    const a = from.clone().add(new Vector3(0, NODE_H / 2 + 0.01, 0));
    const b = to.clone().add(new Vector3(0, NODE_H / 2 + 0.01, 0));
    const mid = a.clone().lerp(b, 0.5);
    mid.y += 0.06 + a.distanceTo(b) * 0.1;
    return new CatmullRomCurve3([a, mid, b]);
  }, [from, to]);
  const geo = useMemo(() => new TubeGeometry(curve, 32, 0.003, 6, false), [curve]);
  useEffect(() => () => geo.dispose(), [geo]);
  const pulse = useRef<Mesh>(null);
  const offset = useMemo(() => Math.random(), []);
  useFrame((s) => {
    if (!pulse.current) return;
    const t = reduced ? 0.5 : (s.clock.elapsedTime * 0.25 + offset) % 1;
    pulse.current.position.copy(curve.getPoint(t));
  });
  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial color="#8c2340" roughness={0.6} />
      </mesh>
      <mesh ref={pulse}>
        <sphereGeometry args={[0.009, 12, 10]} />
        <meshBasicMaterial color="#ffd98a" toneMapped={false} />
      </mesh>
    </group>
  );
}

interface Props {
  architecture: ProjectArchitectureConfig;
  layout: BlueprintLayout;
  center: [number, number];
  topY: number;
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  reducedMotion: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

/** Drafting table carrying the project's real architecture as interactive 3D modules. */
export function Architecture3D({
  architecture,
  layout,
  center,
  topY,
  selectedNodeId,
  hoveredNodeId,
  reducedMotion,
  onSelect,
  onHover,
}: Props) {
  const wood = useMemo(() => getDeskWoodTexture(), []);
  const paper = useMemo(() => getDraftingPaperTexture(), []);
  const { tableWidth, tableDepth } = layout;
  const layers = LAYER_ORDER.filter((l) => architecture.nodes.some((n) => n.layer === l));
  return (
    <group position={[center[0], 0, center[1]]}>
      {/* table */}
      <RoundedBox args={[tableWidth, 0.05, tableDepth]} radius={0.012} position={[0, topY - 0.025, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial map={wood} roughness={0.35} clearcoat={0.5} />
      </RoundedBox>
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([sx, sz]) => (
        <mesh key={`${sx}${sz}`} position={[sx * (tableWidth / 2 - 0.06), topY / 2 - 0.02, sz * (tableDepth / 2 - 0.06)]} castShadow>
          <cylinderGeometry args={[0.03, 0.02, topY - 0.05, 16]} />
          <meshPhysicalMaterial map={wood} roughness={0.4} />
        </mesh>
      ))}
      {/* drafting paper */}
      <mesh position={[0, topY + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[tableWidth - 0.14, tableDepth - 0.14]} />
        <meshStandardMaterial map={paper} roughness={0.9} />
      </mesh>
      {/* layer rules */}
      {layers.map((l, i) => (
        <mesh
          key={l}
          position={[(i - (layers.length - 1) / 2) * COL_GAP, topY + 0.003, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.004, tableDepth - 0.22]} />
          <meshBasicMaterial color="#8a6d3b" transparent opacity={0.35} />
        </mesh>
      ))}
      <group position={[0, topY, 0]}>
        {architecture.connections.map((c, i) => {
          const a = layout.positions.get(c.from);
          const b = layout.positions.get(c.to);
          if (!a || !b) return null;
          return <Link key={`${c.from}-${c.to}-${i}`} from={a} to={b} reduced={reducedMotion} />;
        })}
        {architecture.nodes.map((n) => {
          const p = layout.positions.get(n.id);
          if (!p) return null;
          return (
            <NodeBlock
              key={n.id}
              node={n}
              position={p}
              selected={selectedNodeId === n.id}
              hovered={hoveredNodeId === n.id}
              onSelect={() => onSelect(n.id)}
              onHover={(h) => onHover(h ? n.id : null)}
            />
          );
        })}
      </group>
    </group>
  );
}

export { LAYER_LABEL };
