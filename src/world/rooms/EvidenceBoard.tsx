import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CatmullRomCurve3, Group, MathUtils, TubeGeometry, Vector3 } from 'three';
import type { EvidenceItem } from './roomContent';
import { createCardTexture, getCorkTexture } from '../textures';
import { PALETTE, TONES } from '../palette';

export const BOARD_Z = -3.34;
const BOARD_BOTTOM = 0.95;
const CARD_W = 0.98;
const CARD_H = 0.686;
const GAP_X = 1.2;
const GAP_Y = 0.86;

export interface BoardLayout {
  positions: Vector3[];
  width: number;
  height: number;
  centerY: number;
}

export function layoutBoard(count: number): BoardLayout {
  const cols = count <= 3 ? Math.max(count, 1) : count <= 8 ? 4 : 5;
  const rows = Math.max(1, Math.ceil(count / cols));
  const width = cols * GAP_X + 0.5;
  const height = rows * GAP_Y + 0.45;
  const centerY = BOARD_BOTTOM + height / 2;
  const positions: Vector3[] = [];
  for (let i = 0; i < count; i += 1) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    // centre incomplete last rows
    const inRow = r === rows - 1 ? count - r * cols : cols;
    const x = (c - (inRow - 1) / 2) * GAP_X;
    const y = centerY + ((rows - 1) / 2 - r) * GAP_Y;
    positions.push(new Vector3(x, y, BOARD_Z + 0.07));
  }
  return { positions, width, height, centerY };
}

interface CardProps {
  item: EvidenceItem;
  position: Vector3;
  tilt: number;
  selected: boolean;
  hovered: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}

function Card({ item, position, tilt, selected, hovered, onSelect, onHover }: CardProps) {
  const group = useRef<Group>(null);
  const tex = useMemo(
    () =>
      createCardTexture({
        tag: item.tag,
        title: item.title,
        summary: item.summary,
        badge: item.badge,
        placeholder: item.placeholder,
      }),
    [item],
  );
  useEffect(() => () => tex.dispose(), [tex]);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const targetZ = selected ? 0.1 : hovered ? 0.05 : 0;
    const targetS = selected ? 1.08 : hovered ? 1.04 : 1;
    g.position.z = MathUtils.damp(g.position.z, position.z + targetZ, 10, dt);
    const s = MathUtils.damp(g.scale.x, targetS, 10, dt);
    g.scale.set(s, s, 1);
  });

  return (
    <group ref={group} position={position.toArray()} rotation={[0, 0, tilt]}>
      <mesh
        castShadow
        receiveShadow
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
        <boxGeometry args={[CARD_W, CARD_H, 0.006]} />
        <meshStandardMaterial map={tex} roughness={0.85} emissive={hovered || selected ? '#3a2a10' : '#000000'} emissiveMap={tex} emissiveIntensity={hovered || selected ? 0.35 : 0} />
      </mesh>
      {/* brass pin */}
      <mesh position={[0, CARD_H / 2 - 0.045, 0.02]} castShadow>
        <sphereGeometry args={[0.02, 16, 12]} />
        <meshStandardMaterial color={PALETTE.gold} metalness={1} roughness={0.25} />
      </mesh>
    </group>
  );
}

function Strings({ positions }: { positions: Vector3[] }) {
  const geos = useMemo(() => {
    const out: TubeGeometry[] = [];
    for (let i = 0; i < positions.length - 1; i += 1) {
      const a = positions[i].clone().add(new Vector3(0, CARD_H / 2 - 0.045, 0.1));
      const b = positions[i + 1].clone().add(new Vector3(0, CARD_H / 2 - 0.045, 0.1));
      const mid = a.clone().lerp(b, 0.5);
      mid.y -= 0.06 + a.distanceTo(b) * 0.04;
      mid.z += 0.012;
      out.push(new TubeGeometry(new CatmullRomCurve3([a, mid, b]), 24, 0.0035, 5, false));
    }
    // cross-link every third card for a "connected evidence" feel
    for (let i = 0; i + 2 < positions.length; i += 3) {
      const a = positions[i].clone().add(new Vector3(0, CARD_H / 2 - 0.045, 0.1));
      const b = positions[i + 2].clone().add(new Vector3(0, CARD_H / 2 - 0.045, 0.1));
      const mid = a.clone().lerp(b, 0.5);
      mid.y -= 0.18;
      mid.z += 0.02;
      out.push(new TubeGeometry(new CatmullRomCurve3([a, mid, b]), 24, 0.0032, 5, false));
    }
    return out;
  }, [positions]);
  useEffect(() => () => geos.forEach((g) => g.dispose()), [geos]);
  return (
    <group>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color="#8c2340" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

interface BoardProps {
  items: EvidenceItem[];
  layout: BoardLayout;
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

/** Walnut-framed cork evidence board with pinned index cards connected by string. */
export function EvidenceBoard({ items, layout, selectedId, hoveredId, onSelect, onHover }: BoardProps) {
  const cork = useMemo(() => getCorkTexture(), []);
  const tilts = useMemo(() => items.map((_, i) => (((i * 37) % 11) - 5) * 0.0045), [items]);
  const { width, height, centerY } = layout;
  const f = 0.09;
  return (
    <group>
      <mesh position={[0, centerY, BOARD_Z]} receiveShadow>
        <boxGeometry args={[width, height, 0.04]} />
        <meshStandardMaterial map={cork} roughness={0.95} />
      </mesh>
      {[
        [0, centerY + height / 2 + f / 2, width + f * 2, f],
        [0, centerY - height / 2 - f / 2, width + f * 2, f],
        [-width / 2 - f / 2, centerY, f, height],
        [width / 2 + f / 2, centerY, f, height],
      ].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, BOARD_Z + 0.02]} castShadow receiveShadow>
          <boxGeometry args={[w, h, 0.08]} />
          <meshPhysicalMaterial color={TONES.walnut} roughness={0.4} clearcoat={0.5} />
        </mesh>
      ))}
      <Strings positions={layout.positions} />
      {items.map((item, i) => (
        <Card
          key={item.id}
          item={item}
          position={layout.positions[i]}
          tilt={tilts[i]}
          selected={selectedId === item.id}
          hovered={hoveredId === item.id}
          onSelect={() => onSelect(item.id)}
          onHover={(h) => onHover(h ? item.id : null)}
        />
      ))}
    </group>
  );
}
