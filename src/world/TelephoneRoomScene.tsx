import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { MathUtils, Object3D, Vector3 } from 'three';
import type { DirectionalLight } from 'three';
import { PALETTE } from './palette';
import { Desk, DeskLamp, DeskProps, RoomShell } from './Furniture';
import { RotaryTelephone3D, type RotaryTelephone3DProps } from './objects/RotaryTelephone3D';

export type CameraStage = 'intro' | 'wide' | 'hero' | 'connecting';

const DESK_TOP = 0.75;
const DESK_Z = -1.2;
const PHONE_POS: [number, number, number] = [0, DESK_TOP + 0.006, DESK_Z - 0.0];
const LAMP_POS: [number, number, number] = [0.66, DESK_TOP + 0.006, DESK_Z - 0.24];

interface Pose {
  pos: Vector3;
  look: Vector3;
}

const POSES: Record<CameraStage, Pose> = {
  intro: { pos: new Vector3(1.4, 1.95, 3.9), look: new Vector3(0, 1.0, -1.4) },
  wide: { pos: new Vector3(1.55, 1.62, 1.45), look: new Vector3(0, 1.15, -1.5) },
  hero: { pos: new Vector3(0, 1.44, -0.32), look: new Vector3(0, 0.78, -1.2) },
  connecting: { pos: new Vector3(0, 1.24, -0.58), look: new Vector3(0, 0.82, -1.2) },
};

/**
 * Cinematic camera rig. Smoothly damps position and look-at towards the pose of the current stage,
 * with a very small pointer parallax. Reduced-motion visitors get an instant cut and no parallax.
 */
function CameraRig({ stage, reducedMotion }: { stage: CameraStage; reducedMotion: boolean }) {
  const { camera, size } = useThree();
  const look = useRef(POSES.intro.look.clone());
  const first = useRef(true);
  const tmpPos = useMemo(() => new Vector3(), []);
  const tmpLook = useMemo(() => new Vector3(), []);

  useFrame((state, dt) => {
    const pose = POSES[stage];
    const aspect = size.width / size.height;
    // Pull back on narrow / portrait viewports so the telephone always fits.
    const fit = stage === 'wide' || stage === 'intro' ? 1 : MathUtils.clamp(1.3 / aspect, 1, 2.4);
    tmpLook.copy(pose.look);
    tmpPos.copy(pose.pos).sub(pose.look).multiplyScalar(fit).add(pose.look);
    if (!reducedMotion) {
      tmpPos.x += state.pointer.x * 0.05;
      tmpPos.y += state.pointer.y * 0.025;
    }
    const lambda = reducedMotion || first.current ? 60 : stage === 'connecting' ? 2.4 : 1.7;
    first.current = false;
    camera.position.x = MathUtils.damp(camera.position.x, tmpPos.x, lambda, dt);
    camera.position.y = MathUtils.damp(camera.position.y, tmpPos.y, lambda, dt);
    camera.position.z = MathUtils.damp(camera.position.z, tmpPos.z, lambda, dt);
    look.current.x = MathUtils.damp(look.current.x, tmpLook.x, lambda, dt);
    look.current.y = MathUtils.damp(look.current.y, tmpLook.y, lambda, dt);
    look.current.z = MathUtils.damp(look.current.z, tmpLook.z, lambda, dt);
    camera.lookAt(look.current);
  });
  return null;
}

function Lighting({ lowPower }: { lowPower: boolean }) {
  const sun = useRef<DirectionalLight>(null);
  const sunTarget = useMemo(() => {
    const o = new Object3D();
    o.position.set(0, 0.6, -1.2);
    return o;
  }, []);
  const lampTarget = useMemo(() => {
    const o = new Object3D();
    o.position.set(0, DESK_TOP + 0.04, DESK_Z + 0.02);
    return o;
  }, []);

  useEffect(() => {
    if (sun.current) sun.current.target = sunTarget;
  }, [sunTarget]);

  return (
    <>
      <hemisphereLight args={['#fff1dd', '#4a2f24', 0.5]} />
      <Environment resolution={256} frames={1} environmentIntensity={0.55}>
        <Lightformer form="rect" intensity={5} color="#ffe6bf" position={[-6, 2, -1]} rotation={[0, Math.PI / 2, 0]} scale={[6, 4, 1]} />
        <Lightformer form="rect" intensity={1.8} color="#fff4e6" position={[0, 5, -1]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 6, 1]} />
        <Lightformer form="rect" intensity={0.9} color={PALETTE.blush} position={[0, 2, 6]} rotation={[0, Math.PI, 0]} scale={[8, 3, 1]} />
        <Lightformer form="ring" intensity={2.5} color={PALETTE.gold} position={[3, 2.5, -2]} rotation={[0, -Math.PI / 2, 0]} scale={1.2} />
      </Environment>

      {/* window light */}
      <primitive object={sunTarget} />
      <directionalLight
        ref={sun}
        position={[-5.5, 3.0, -0.4]}
        intensity={2.4}
        color="#ffe2b8"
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

      {/* brass desk lamp pool of light on the telephone */}
      <primitive object={lampTarget} />
      <spotLight
        position={[LAMP_POS[0] - 0.03, LAMP_POS[1] + 0.4, LAMP_POS[2] + 0.04]}
        target={lampTarget}
        angle={0.7}
        penumbra={0.85}
        intensity={3.2}
        decay={2}
        distance={4}
        color="#ffd9a0"
        castShadow
        shadow-mapSize={lowPower ? [1024, 1024] : [2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.01}
      />
      {/* soft warm chandelier-ish fill so the room never goes muddy */}
      <pointLight position={[0, 2.8, -0.5]} intensity={1.6} distance={9} decay={2} color="#ffe9cf" />
    </>
  );
}

export interface TelephoneRoomSceneProps extends RotaryTelephone3DProps {
  stage: CameraStage;
  reducedMotion: boolean;
  lowPower: boolean;
}

export function TelephoneRoomScene({ stage, reducedMotion, lowPower, ...phone }: TelephoneRoomSceneProps) {
  return (
    <>
      <color attach="background" args={['#1c110d']} />
      <Lighting lowPower={lowPower} />
      <CameraRig stage={stage} reducedMotion={reducedMotion} />
      <RoomShell />
      <group position={[0, 0, DESK_Z]}>
        <Desk topY={DESK_TOP} />
        <DeskProps topY={DESK_TOP} />
        <group position={[LAMP_POS[0], 0, LAMP_POS[2] - DESK_Z]}>
          <group position={[0, LAMP_POS[1], 0]}>
            <DeskLamp />
          </group>
        </group>
      </group>
      <group position={[PHONE_POS[0], PHONE_POS[1], PHONE_POS[2]]}>
        <RotaryTelephone3D {...phone} />
      </group>
    </>
  );
}
