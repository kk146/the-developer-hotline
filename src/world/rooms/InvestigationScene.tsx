import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { MathUtils, Object3D, Vector3 } from 'three';
import type { ProjectArchitectureConfig } from '@/types/architecture';
import { Desk, DeskLamp, DeskProps, RoomShell } from '../Furniture';
import { PALETTE, TONES } from '../palette';
import { Architecture3D, type BlueprintLayout } from './Architecture3D';
import { BOARD_Z, EvidenceBoard, type BoardLayout } from './EvidenceBoard';
import { ProjectFolders } from './ProjectFolders';
import type { EvidenceItem } from './roomContent';
import type { Vector3 as V3 } from 'three';

export type FocusTarget =
  | { kind: 'board' }
  | { kind: 'desk' }
  | { kind: 'blueprint' }
  | { kind: 'card'; position: V3 }
  | { kind: 'folder'; position: V3 }
  | { kind: 'node'; position: V3 };

export const DESK_TOP = 0.75;
export const DESK_Z = -1.2;
export const BLUEPRINT_CENTER: [number, number] = [2.25, -1.25];
export const BLUEPRINT_TOP = 0.82;

function Rig({ target, board, reducedMotion }: { target: FocusTarget; board: BoardLayout; reducedMotion: boolean }) {
  const { camera, size } = useThree();
  const look = useMemo(() => new Vector3(0, 1.6, BOARD_Z), []);
  const pos = useMemo(() => new Vector3(0, 1.7, 2), []);
  const wantPos = useMemo(() => new Vector3(), []);
  const wantLook = useMemo(() => new Vector3(), []);
  const first = useMemo(() => ({ v: true }), []);

  useFrame((state, dt) => {
    const aspect = size.width / size.height;
    switch (target.kind) {
      case 'board': {
        const d = MathUtils.clamp((board.width + 0.6) / (0.728 * aspect * 0.95), 3.2, 8);
        wantLook.set(0, board.centerY - 0.15, BOARD_Z);
        wantPos.set(0, 1.6, BOARD_Z + d);
        break;
      }
      case 'desk':
        wantLook.set(0, DESK_TOP + 0.02, DESK_Z + 0.12);
        wantPos.set(0, 1.62, DESK_Z + 1.15 * MathUtils.clamp(1.4 / aspect, 1, 2));
        break;
      case 'blueprint':
        wantLook.set(BLUEPRINT_CENTER[0], BLUEPRINT_TOP, BLUEPRINT_CENTER[1] + 0.05);
        wantPos.set(BLUEPRINT_CENTER[0], 1.85, BLUEPRINT_CENTER[1] + 1.25 * MathUtils.clamp(1.5 / aspect, 1, 2));
        break;
      case 'card': {
        const d = MathUtils.clamp(1.75 * (1.5 / aspect), 1.75, 3.6);
        // shift so the card sits left of the inspector panel on wide screens
        const shift = aspect > 1.2 ? 0.42 : 0;
        wantLook.set(target.position.x + shift, target.position.y, BOARD_Z);
        wantPos.set(target.position.x + shift, target.position.y + 0.03, BOARD_Z + d);
        break;
      }
      case 'folder':
        wantLook.set(target.position.x, DESK_TOP + 0.06, target.position.z - 0.02);
        wantPos.set(target.position.x + (aspect > 1.2 ? 0.0 : 0), 1.32, target.position.z + 0.62);
        break;
      case 'node': {
        const wx = BLUEPRINT_CENTER[0] + target.position.x;
        const wz = BLUEPRINT_CENTER[1] + target.position.z;
        wantLook.set(wx, BLUEPRINT_TOP + 0.07, wz);
        wantPos.set(wx, BLUEPRINT_TOP + 0.62, wz + 0.58);
        break;
      }
    }
    if (!reducedMotion) {
      wantPos.x += state.pointer.x * 0.04;
      wantPos.y += state.pointer.y * 0.02;
    }
    const lambda = reducedMotion || first.v ? 60 : 2.3;
    first.v = false;
    pos.x = MathUtils.damp(pos.x, wantPos.x, lambda, dt);
    pos.y = MathUtils.damp(pos.y, wantPos.y, lambda, dt);
    pos.z = MathUtils.damp(pos.z, wantPos.z, lambda, dt);
    look.x = MathUtils.damp(look.x, wantLook.x, lambda, dt);
    look.y = MathUtils.damp(look.y, wantLook.y, lambda, dt);
    look.z = MathUtils.damp(look.z, wantLook.z, lambda, dt);
    camera.position.copy(pos);
    camera.lookAt(look);
  });
  return null;
}

function ArchiveLighting({ lowPower, boardCenterY }: { lowPower: boolean; boardCenterY: number }) {
  const sunTarget = useMemo(() => {
    const o = new Object3D();
    o.position.set(0, 0.6, -1.2);
    return o;
  }, []);
  const boardTarget = useMemo(() => {
    const o = new Object3D();
    o.position.set(0, boardCenterY, BOARD_Z);
    return o;
  }, [boardCenterY]);
  const deskTarget = useMemo(() => {
    const o = new Object3D();
    o.position.set(0, DESK_TOP, DESK_Z + 0.1);
    return o;
  }, []);
  useEffect(() => undefined, []);
  return (
    <>
      <hemisphereLight args={['#ffe9cf', '#3a2420', 0.42]} />
      <Environment resolution={256} frames={1} environmentIntensity={0.4}>
        <Lightformer form="rect" intensity={4} color="#ffe0b0" position={[-6, 2, -1]} rotation={[0, Math.PI / 2, 0]} scale={[6, 4, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#fff0dc" position={[0, 5, -1]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 6, 1]} />
        <Lightformer form="rect" intensity={0.7} color={PALETTE.blush} position={[0, 2, 6]} rotation={[0, Math.PI, 0]} scale={[8, 3, 1]} />
      </Environment>
      <primitive object={sunTarget} />
      <directionalLight
        position={[-5.5, 3.0, -0.4]}
        target={sunTarget}
        intensity={1.5}
        color="#ffdcae"
        castShadow={!lowPower}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-camera-near={0.5}
        shadow-camera-far={14}
      />
      {/* picture-light style wash across the evidence board */}
      <primitive object={boardTarget} />
      <spotLight
        position={[0, 3.15, BOARD_Z + 1.6]}
        target={boardTarget}
        angle={0.95}
        penumbra={0.9}
        intensity={14}
        decay={2}
        distance={9}
        color="#ffe2b4"
        castShadow
        shadow-mapSize={lowPower ? [1024, 1024] : [2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.012}
      />
      {/* desk pool */}
      <primitive object={deskTarget} />
      <spotLight
        position={[0.6, DESK_TOP + 0.75, DESK_Z - 0.1]}
        target={deskTarget}
        angle={0.9}
        penumbra={0.9}
        intensity={3.2}
        decay={2}
        distance={5}
        color="#ffd9a0"
        castShadow
        shadow-mapSize={lowPower ? [1024, 1024] : [2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.01}
      />
      <pointLight position={[0, 2.8, -0.5]} intensity={1.2} distance={9} decay={2} color="#ffe9cf" />
    </>
  );
}

export interface InvestigationSceneProps {
  items: EvidenceItem[];
  board: BoardLayout;
  folders: boolean;
  folderPositions: Vector3[];
  architecture?: ProjectArchitectureConfig;
  blueprint?: BlueprintLayout;
  target: FocusTarget;
  selectedId: string | null;
  hoveredId: string | null;
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  reducedMotion: boolean;
  lowPower: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  onSelectNode: (id: string) => void;
  onHoverNode: (id: string | null) => void;
}

function FilingCabinet({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.52, 1.44, 0.56]} />
        <meshPhysicalMaterial color={TONES.walnut} roughness={0.42} clearcoat={0.4} />
      </mesh>
      {[0.24, 0.58, 0.92, 1.24].map((y) => (
        <group key={y} position={[0, y, 0.285]}>
          <mesh castShadow>
            <boxGeometry args={[0.45, 0.28, 0.02]} />
            <meshPhysicalMaterial color={TONES.walnutDark} roughness={0.38} clearcoat={0.45} />
          </mesh>
          {/* brass label frame */}
          <mesh position={[0, 0.055, 0.014]}>
            <boxGeometry args={[0.14, 0.055, 0.008]} />
            <meshStandardMaterial color={PALETTE.gold} metalness={1} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.055, 0.019]}>
            <planeGeometry args={[0.11, 0.035]} />
            <meshStandardMaterial color={PALETTE.ivory} roughness={0.9} />
          </mesh>
          {/* brass pull */}
          <mesh position={[0, -0.04, 0.022]} castShadow>
            <boxGeometry args={[0.1, 0.016, 0.018]} />
            <meshStandardMaterial color={PALETTE.gold} metalness={1} roughness={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function MagnifyingGlass({ position, rotation = [0, 0, 0] }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* brass rim */}
      <mesh position={[0, 0.012, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.048, 0.006, 12, 40]} />
        <meshStandardMaterial color={PALETTE.gold} metalness={1} roughness={0.25} />
      </mesh>
      {/* glass lens */}
      <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.045, 32]} />
        <meshPhysicalMaterial color="#eef6ff" roughness={0.05} transmission={0.85} transparent opacity={0.45} ior={1.5} />
      </mesh>
      {/* brass collar + walnut handle */}
      <mesh position={[0, 0.012, 0.062]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.007, 0.007, 0.024, 12]} />
        <meshStandardMaterial color={PALETTE.gold} metalness={1} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.012, 0.125]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.009, 0.012, 0.11, 14]} />
        <meshPhysicalMaterial color={TONES.walnutDark} roughness={0.35} clearcoat={0.6} />
      </mesh>
    </group>
  );
}

export function InvestigationScene(p: InvestigationSceneProps) {
  return (
    <>
      <color attach="background" args={['#1c110d']} />
      <ArchiveLighting lowPower={p.lowPower} boardCenterY={p.board.centerY} />
      <Rig target={p.target} board={p.board} reducedMotion={p.reducedMotion} />
      <RoomShell wallColor="#7a5a52" frames={false} bookshelves={!p.architecture} />
      <EvidenceBoard
        items={p.items}
        layout={p.board}
        selectedId={p.selectedId}
        hoveredId={p.hoveredId}
        onSelect={p.onSelect}
        onHover={p.onHover}
      />
      <group position={[0, 0, DESK_Z]}>
        <Desk topY={DESK_TOP} />
        {!p.folders && <DeskProps topY={DESK_TOP} />}
        {p.folders && <MagnifyingGlass position={[-0.64, DESK_TOP + 0.006, 0.18]} rotation={[0, 0.55, 0]} />}
        <group position={[0.66, DESK_TOP + 0.006, -0.24]}>
          <DeskLamp />
        </group>
      </group>
      <FilingCabinet position={[-3.35, 0, -2.55]} rotation={[0, 0.45, 0]} />
      {!p.architecture && <FilingCabinet position={[3.35, 0, -2.55]} rotation={[0, -0.45, 0]} />}
      {p.folders && (
        <ProjectFolders
          items={p.items}
          positions={p.folderPositions}
          selectedId={p.selectedId}
          hoveredId={p.hoveredId}
          onSelect={p.onSelect}
          onHover={p.onHover}
        />
      )}
      {p.architecture && p.blueprint && (
        <Architecture3D
          architecture={p.architecture}
          layout={p.blueprint}
          center={BLUEPRINT_CENTER}
          topY={BLUEPRINT_TOP}
          selectedNodeId={p.selectedNodeId}
          hoveredNodeId={p.hoveredNodeId}
          reducedMotion={p.reducedMotion}
          onSelect={p.onSelectNode}
          onHover={p.onHoverNode}
        />
      )}
    </>
  );
}
