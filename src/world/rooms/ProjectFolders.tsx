import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, MathUtils, Vector3 } from 'three';
import type { EvidenceItem } from './roomContent';
import { createFolderLabelTexture } from '../textures';
import { PALETTE } from '../palette';

const FOLDER_W = 0.22;
const FOLDER_D = 0.3;

/** World-space folder positions on the desk (desk top y = 0.75 at z = -1.2). */
export function folderPositions(count: number, deskZ: number, topY: number): Vector3[] {
  if (count <= 4) {
    const spacing = Math.min(0.42, 1.3 / Math.max(count, 1));
    return Array.from(
      { length: count },
      (_, i) => new Vector3((i - (count - 1) / 2) * spacing, topY + 0.008, deskZ + 0.16),
    );
  }
  const cols = Math.ceil(count / 2);
  const spacingX = Math.min(0.28, 1.28 / Math.max(cols, 1));
  const rowZ = [deskZ - 0.12, deskZ + 0.24];
  const out: Vector3[] = [];
  for (let i = 0; i < count; i += 1) {
    const row = i < cols ? 0 : 1;
    const col = row === 0 ? i : i - cols;
    const inRow = row === 0 ? cols : count - cols;
    out.push(
      new Vector3(
        (col - (inRow - 1) / 2) * spacingX,
        topY + 0.008,
        rowZ[row],
      ),
    );
  }
  return out;
}

interface FolderProps {
  item: EvidenceItem;
  position: Vector3;
  rotY: number;
  open: boolean;
  hovered: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}

function Folder({ item, position, rotY, open, hovered, onSelect, onHover }: FolderProps) {
  const lid = useRef<Group>(null);
  const root = useRef<Group>(null);
  const label = useMemo(() => createFolderLabelTexture(item.tag, item.title, item.badge), [item]);
  useEffect(() => () => label.dispose(), [label]);
  const amount = useRef(0);

  useFrame((_, dt) => {
    const target = open ? 1 : hovered ? 0.22 : 0;
    amount.current = MathUtils.damp(amount.current, target, 6, dt);
    if (lid.current) lid.current.rotation.x = -amount.current * 1.95;
    if (root.current) root.current.position.y = position.y + (hovered || open ? 0.012 : 0);
  });

  return (
    <group ref={root} position={position.toArray()} rotation={[0, rotY, 0]} scale={0.86}>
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
        {/* back cover */}
        <mesh position={[0, 0.003, 0]} castShadow receiveShadow>
          <boxGeometry args={[FOLDER_W, 0.006, FOLDER_D]} />
          <meshStandardMaterial color="#c9a672" roughness={0.8} />
        </mesh>
        {/* papers */}
        <mesh position={[0, 0.012, 0.004]} castShadow receiveShadow>
          <boxGeometry args={[FOLDER_W - 0.016, 0.012, FOLDER_D - 0.026]} />
          <meshStandardMaterial color="#f4ecde" roughness={0.9} />
        </mesh>
        <mesh position={[0.004, 0.019, 0.002]} rotation={[0, 0.04, 0]}>
          <boxGeometry args={[FOLDER_W - 0.03, 0.001, FOLDER_D - 0.05]} />
          <meshStandardMaterial color="#ffffff" roughness={0.9} />
        </mesh>
        {/* hinge at the back edge */}
        <group ref={lid} position={[0, 0.02, -FOLDER_D / 2]}>
          <mesh position={[0, 0.002, FOLDER_D / 2]} castShadow>
            <boxGeometry args={[FOLDER_W, 0.004, FOLDER_D]} />
            <meshStandardMaterial color="#c9a672" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.0045, FOLDER_D / 2]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[FOLDER_W, FOLDER_D]} />
            <meshStandardMaterial map={label} roughness={0.85} />
          </mesh>
          {/* tab */}
          <mesh position={[FOLDER_W / 2 - 0.045, 0.002, FOLDER_D + 0.012]} castShadow>
            <boxGeometry args={[0.07, 0.004, 0.026]} />
            <meshStandardMaterial color="#c9a672" roughness={0.8} />
          </mesh>
          {/* brass fastener */}
          <mesh position={[0, 0.006, FOLDER_D - 0.03]} castShadow>
            <cylinderGeometry args={[0.008, 0.008, 0.005, 16]} />
            <meshStandardMaterial color={PALETTE.gold} metalness={1} roughness={0.3} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

interface Props {
  items: EvidenceItem[];
  positions: Vector3[];
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

export function ProjectFolders({ items, positions, selectedId, hoveredId, onSelect, onHover }: Props) {
  return (
    <group>
      {items.map((item, i) => (
        <Folder
          key={item.id}
          item={item}
          position={positions[i]}
          rotY={(((i * 53) % 9) - 4) * 0.03}
          open={selectedId === item.id}
          hovered={hoveredId === item.id}
          onSelect={() => onSelect(item.id)}
          onHover={(h) => onHover(h ? item.id : null)}
        />
      ))}
    </group>
  );
}
