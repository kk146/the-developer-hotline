import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import {
  CatmullRomCurve3,
  Curve,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Path,
  Plane,
  Raycaster,
  Shape,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DIAL_HOLES, FINGER_STOP_ANGLE_DEG } from '@/utils/dialGeometry';
import type { DialStatus } from '@/types/telephone';
import { PALETTE } from '../palette';
import { getDialBadgeTexture, getNumberPlateTexture } from '../textures';

/**
 * Procedural rotary telephone.
 *
 * Authored in "phone units" (width ≈ 2.4) and scaled by 0.1 so the finished object is ≈ 24 cm wide
 * in a metre-scaled room. Everything is built from custom geometry:
 *  - pillowy lacquered body (extruded side profile, tapered, crease-smoothed)
 *  - sloped dial deck with machined gold bezel, ten-hole finger wheel, printed number plate
 *  - handset (swept tube + lathed bell cups + gold collars) resting on a prong cradle
 *  - helical coiled cord
 */

const BODY_DEPTH = 2.16;
const RING_R = 0.64; // radius at which finger holes sit
const HOLE_R = 0.135;
const WHEEL_OUTER = 0.9;
const WHEEL_INNER = 0.34;

/** Slope of the dial deck in phone coordinates (see buildBody profile). */
const DECK_ANGLE_X = -74 * (Math.PI / 180);
const DECK_POS: [number, number, number] = [0, 0.71, 0.375];

function polar(radius: number, angleDeg: number): [number, number] {
  const a = (angleDeg * Math.PI) / 180;
  return [Math.sin(a) * radius, Math.cos(a) * radius];
}

function buildBody() {
  const s = new Shape();
  s.moveTo(-1.35, 0);
  s.lineTo(1.35, 0);
  s.quadraticCurveTo(1.5, 0, 1.5, 0.14);
  s.lineTo(1.4, 0.32);
  s.lineTo(-0.7, 0.92);
  s.quadraticCurveTo(-0.85, 0.95, -1.0, 0.95);
  s.lineTo(-1.25, 0.95);
  s.quadraticCurveTo(-1.35, 0.95, -1.35, 0.8);
  s.lineTo(-1.35, 0);
  const geo = new ExtrudeGeometry(s, {
    depth: BODY_DEPTH,
    bevelEnabled: true,
    bevelSize: 0.09,
    bevelThickness: 0.12,
    bevelSegments: 8,
    curveSegments: 14,
  });
  geo.rotateY(-Math.PI / 2);
  geo.translate(BODY_DEPTH / 2, 0, 0);
  // Taper the plan view: narrower at the back, full width at the front.
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i += 1) {
    const z = pos.getZ(i);
    const t = MathUtils.clamp((z + 1.45) / 3.05, 0, 1);
    pos.setX(i, pos.getX(i) * (0.8 + 0.2 * t));
  }
  geo.deleteAttribute('normal');
  const smooth = toCreasedNormals(geo, 0.75);
  return smooth;
}

function buildWheelGeometry() {
  const shape = new Shape();
  shape.absarc(0, 0, WHEEL_OUTER, 0, Math.PI * 2, false);
  const inner = new Path();
  inner.absarc(0, 0, WHEEL_INNER, 0, Math.PI * 2, true);
  shape.holes.push(inner);
  DIAL_HOLES.forEach((h) => {
    const [x, y] = polar(RING_R, h.restAngleDeg);
    const hole = new Path();
    hole.absarc(x, y, HOLE_R, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  });
  return new ExtrudeGeometry(shape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelSize: 0.014,
    bevelThickness: 0.014,
    bevelSegments: 3,
    curveSegments: 56,
  });
}

function buildProngGeometry() {
  const s = new Shape();
  s.moveTo(-0.12, 0);
  s.lineTo(0.12, 0);
  s.lineTo(0.08, 0.36);
  s.quadraticCurveTo(0, 0.44, -0.08, 0.36);
  s.closePath();
  const g = new ExtrudeGeometry(s, {
    depth: 0.1,
    bevelEnabled: true,
    bevelSize: 0.02,
    bevelThickness: 0.02,
    bevelSegments: 4,
  });
  g.translate(0, 0, -0.05);
  return g;
}

function buildCupGeometry() {
  // (radius, height) profile of a hollow bell; open end faces down (y = 0).
  const pts: Vector2[] = [
    new Vector2(0.46, 0),
    new Vector2(0.45, 0.07),
    new Vector2(0.4, 0.16),
    new Vector2(0.31, 0.27),
    new Vector2(0.2, 0.35),
    new Vector2(0.1, 0.39),
    new Vector2(0.0, 0.4),
  ];
  return new LatheGeometry(pts, 56);
}

class CoilCurve extends Curve<Vector3> {
  base: CatmullRomCurve3;
  radius: number;
  turns: number;
  constructor(base: CatmullRomCurve3, radius: number, turns: number) {
    super();
    this.base = base;
    this.radius = radius;
    this.turns = turns;
  }
  getPoint(t: number, target = new Vector3()): Vector3 {
    const p = this.base.getPointAt(t);
    const tan = this.base.getTangentAt(t);
    const up = Math.abs(tan.y) > 0.92 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0);
    const n1 = new Vector3().crossVectors(tan, up).normalize();
    const n2 = new Vector3().crossVectors(tan, n1).normalize();
    const a = t * this.turns * Math.PI * 2;
    return target
      .copy(p)
      .addScaledVector(n1, Math.cos(a) * this.radius)
      .addScaledVector(n2, Math.sin(a) * this.radius);
  }
}

export interface RotaryTelephone3DProps {
  /** Wheel rotation in degrees (clockwise) driven by useRotaryDial. */
  rotation: number;
  isDragging: boolean;
  activeDigit: number | null;
  hoveredDigit: number | null;
  status: DialStatus;
  /** Gently pulse the dial until the visitor first interacts. */
  showHint: boolean;
  onHoverDigit: (digit: number | null) => void;
  onDialDigit: (digit: number) => void;
  onStartDrag: (digit: number, x: number, y: number, rect: DOMRect) => void;
  onMoveDrag: (x: number, y: number, rect: DOMRect) => void;
  onEndDrag: () => void;
}

const ZERO_RECT = typeof DOMRect !== 'undefined' ? new DOMRect(0, 0, 0, 0) : ({} as DOMRect);

export function RotaryTelephone3D(props: RotaryTelephone3DProps) {
  const { rotation, isDragging, activeDigit, hoveredDigit, status, showHint } = props;
  const { camera, gl } = useThree();

  // Always read the latest callbacks from window listeners.
  const cb = useRef(props);
  cb.current = props;

  const mountRef = useRef<Group>(null);
  const wheelRef = useRef<Group>(null);
  const handsetRef = useRef<Group>(null);
  const cordRef = useRef<Mesh>(null);
  const hintRef = useRef<Mesh>(null);
  const wheelAngle = useRef(0);
  const handsetLift = useRef(0);
  const dragging = useRef(false);

  const assets = useMemo(() => {
    const lacquer = new MeshPhysicalMaterial({
      color: PALETTE.blush,
      roughness: 0.24,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.07,
      sheen: 0.4,
      sheenColor: PALETTE.dustyRose,
    });
    const lacquerDeep = new MeshPhysicalMaterial({
      color: '#d6aab2',
      roughness: 0.26,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });
    const gold = new MeshStandardMaterial({
      color: PALETTE.gold,
      metalness: 1,
      roughness: 0.26,
      envMapIntensity: 1.25,
    });
    const goldSoft = new MeshStandardMaterial({
      color: '#c9a566',
      metalness: 1,
      roughness: 0.38,
      envMapIntensity: 1.1,
    });
    const cord = new MeshPhysicalMaterial({
      color: PALETTE.dustyRose,
      roughness: 0.4,
      clearcoat: 0.6,
      clearcoatRoughness: 0.25,
    });
    const lacquerDouble = new MeshPhysicalMaterial({
      color: PALETTE.blush,
      roughness: 0.24,
      clearcoat: 1,
      clearcoatRoughness: 0.07,
      side: DoubleSide,
    });
    const stopShape = new Shape();
    stopShape.moveTo(0, -0.1);
    stopShape.lineTo(0.12, 0.12);
    stopShape.lineTo(-0.12, 0.12);
    stopShape.closePath();
    const stopGeo = new ExtrudeGeometry(stopShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelSize: 0.015,
      bevelThickness: 0.015,
      bevelSegments: 3,
    });
    const grille = new MeshStandardMaterial({ color: '#2a1a16', roughness: 0.8 });
    const hintMat = new MeshBasicMaterial({
      color: PALETTE.gold,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    });
    const hoverMat = new MeshBasicMaterial({ color: '#ffe2a3', toneMapped: false });
    const plateTex = getNumberPlateTexture(DIAL_HOLES, RING_R / 0.93);
    const plate = new MeshStandardMaterial({ map: plateTex, roughness: 0.55 });
    const badge = new MeshStandardMaterial({ map: getDialBadgeTexture(), roughness: 0.45 });
    const bodyGeo = buildBody();
    const wheelGeo = buildWheelGeometry();
    const prongGeo = buildProngGeometry();
    const cupGeo = buildCupGeometry();
    const handleCurve = new CatmullRomCurve3([
      new Vector3(-1.38, 1.32, 0),
      new Vector3(-1.05, 1.5, 0),
      new Vector3(-0.5, 1.62, 0),
      new Vector3(0, 1.65, 0),
      new Vector3(0.5, 1.62, 0),
      new Vector3(1.05, 1.5, 0),
      new Vector3(1.38, 1.32, 0),
    ]);
    const handleGeo = new TubeGeometry(handleCurve, 64, 0.16, 20, false);
    const cordBase = new CatmullRomCurve3([
      new Vector3(-1.45, 1.12, -1.08),
      new Vector3(-1.8, 0.62, -1.25),
      new Vector3(-2.2, 0.16, -1.05),
      new Vector3(-2.55, 0.12, -0.3),
      new Vector3(-2.05, 0.12, 0.4),
      new Vector3(-1.5, 0.2, 0.0),
      new Vector3(-1.0, 0.26, -0.35),
    ]);
    const cordGeo = new TubeGeometry(new CoilCurve(cordBase, 0.095, 78), 1100, 0.034, 6, false);
    return {
      lacquer,
      lacquerDouble,
      stopGeo,
      lacquerDeep,
      gold,
      goldSoft,
      cord,
      grille,
      hintMat,
      hoverMat,
      plate,
      badge,
      bodyGeo,
      wheelGeo,
      prongGeo,
      cupGeo,
      handleGeo,
      cordGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(assets).forEach((v) => {
        if ('dispose' in v && typeof v.dispose === 'function') v.dispose();
      });
    };
  }, [assets]);

  /** Convert a pointer position to coordinates on the dial plane (phone units). */
  const localFromClient = useCallback(
    (clientX: number, clientY: number): { x: number; y: number } | null => {
      const m = mountRef.current;
      if (!m) return null;
      const rect = gl.domElement.getBoundingClientRect();
      const ndc = new Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1,
      );
      const rc = new Raycaster();
      rc.setFromCamera(ndc, camera);
      m.updateWorldMatrix(true, false);
      const normal = new Vector3(0, 0, 1).transformDirection(m.matrixWorld);
      const origin = new Vector3().setFromMatrixPosition(m.matrixWorld);
      const plane = new Plane().setFromNormalAndCoplanarPoint(normal, origin);
      const hit = new Vector3();
      if (!rc.ray.intersectPlane(plane, hit)) return null;
      m.worldToLocal(hit);
      return { x: hit.x, y: hit.y };
    },
    [camera, gl],
  );

  const onWindowMove = useCallback(
    (e: PointerEvent) => {
      if (!dragging.current) return;
      const p = localFromClient(e.clientX, e.clientY);
      if (p) cb.current.onMoveDrag(p.x, -p.y, ZERO_RECT);
    },
    [localFromClient],
  );

  const onWindowUp = useCallback(() => {
    if (!dragging.current) return;
    dragging.current = false;
    window.removeEventListener('pointermove', onWindowMove);
    window.removeEventListener('pointerup', onWindowUp);
    window.removeEventListener('pointercancel', onWindowUp);
    cb.current.onEndDrag();
  }, [onWindowMove]);

  useEffect(
    () => () => {
      window.removeEventListener('pointermove', onWindowMove);
      window.removeEventListener('pointerup', onWindowUp);
      window.removeEventListener('pointercancel', onWindowUp);
      document.body.style.cursor = '';
    },
    [onWindowMove, onWindowUp],
  );

  useFrame((state, dt) => {
    // Finger wheel: follows the pointer directly while dragging, otherwise springs.
    const target = rotation;
    if (isDragging) {
      wheelAngle.current = target;
    } else {
      const lambda = target > wheelAngle.current ? 9 : 3.6;
      wheelAngle.current = MathUtils.damp(wheelAngle.current, target, lambda, dt);
      if (Math.abs(wheelAngle.current - target) < 0.05) wheelAngle.current = target;
    }
    if (wheelRef.current) wheelRef.current.rotation.z = -MathUtils.degToRad(wheelAngle.current);

    // Handset lifts slightly off the cradle when a call connects.
    const liftTarget = status === 'connecting' ? 1 : 0;
    handsetLift.current = MathUtils.damp(handsetLift.current, liftTarget, 5, dt);
    if (handsetRef.current) {
      handsetRef.current.position.y = handsetLift.current * 0.28;
      handsetRef.current.position.z = -1.08 - handsetLift.current * 0.1;
      handsetRef.current.rotation.x = -handsetLift.current * 0.18;
    }
    if (cordRef.current) {
      cordRef.current.scale.y = 1 + handsetLift.current * 0.24;
    }

    // Idle affordance: a soft gold halo breathing around the dial.
    if (hintRef.current) {
      const mat = hintRef.current.material as MeshBasicMaterial;
      const pulse = 0.5 + 0.5 * Math.sin(state.clock.elapsedTime * 2.2);
      mat.opacity = showHint && status === 'idle' ? 0.18 + pulse * 0.4 : MathUtils.damp(mat.opacity, 0, 8, dt);
    }
  });

  const cupPositions: [number, number][] = [
    [-1.38, 1.14],
    [1.38, 1.14],
  ];

  return (
    <group scale={0.1}>
      {/* Body */}
      <mesh geometry={assets.bodyGeo} material={assets.lacquer} position={[0, 0.07, 0]} castShadow receiveShadow />
      {/* Feet */}
      {[
        [-1.0, -1.0],
        [1.0, -1.0],
        [-1.1, 1.0],
        [1.1, 1.0],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.04, z]} scale={[1, 0.6, 1]} material={assets.gold} castShadow>
          <sphereGeometry args={[0.1, 20, 12]} />
        </mesh>
      ))}

      {/* Dial deck */}
      <group ref={mountRef} position={[DECK_POS[0], DECK_POS[1] + 0.07, DECK_POS[2]]} rotation={[DECK_ANGLE_X, 0, 0]}>
        {/* Recessed backing so the deck reads as a machined cut-out */}
        <mesh position={[0, 0, 0.004]} material={assets.lacquerDeep}>
          <circleGeometry args={[1.02, 72]} />
        </mesh>
        {/* Gold bezel */}
        <mesh position={[0, 0, 0.03]} material={assets.gold} castShadow>
          <torusGeometry args={[0.975, 0.045, 16, 96]} />
        </mesh>
        <mesh position={[0, 0, 0.02]} material={assets.goldSoft}>
          <torusGeometry args={[1.02, 0.018, 12, 96]} />
        </mesh>
        {/* Printed number plate (static) */}
        <mesh position={[0, 0, 0.02]} material={assets.plate} receiveShadow>
          <circleGeometry args={[0.93, 96]} />
        </mesh>
        {/* Finger wheel (rotates) */}
        <group ref={wheelRef} position={[0, 0, 0.06]}>
          <mesh geometry={assets.wheelGeo} material={assets.gold} castShadow receiveShadow />
          {DIAL_HOLES.map((h) => {
            const [x, y] = polar(RING_R, h.restAngleDeg);
            const active = hoveredDigit === h.digit || activeDigit === h.digit;
            return (
              <group key={h.digit} position={[x, y, 0.1]}>
                {active && (
                  <mesh material={assets.hoverMat} position={[0, 0, 0.002]}>
                    <ringGeometry args={[HOLE_R + 0.012, HOLE_R + 0.04, 48]} />
                  </mesh>
                )}
                <mesh
                  onPointerOver={(e) => {
                    e.stopPropagation();
                    cb.current.onHoverDigit(h.digit);
                    document.body.style.cursor = 'pointer';
                  }}
                  onPointerOut={() => {
                    cb.current.onHoverDigit(null);
                    document.body.style.cursor = '';
                  }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    if (status === 'connecting') return;
                    const p = localFromClient(e.nativeEvent.clientX, e.nativeEvent.clientY);
                    cb.current.onStartDrag(h.digit, p?.x ?? 0, -(p?.y ?? 0), ZERO_RECT);
                    dragging.current = true;
                    window.addEventListener('pointermove', onWindowMove);
                    window.addEventListener('pointerup', onWindowUp);
                    window.addEventListener('pointercancel', onWindowUp);
                  }}
                >
                  <circleGeometry args={[HOLE_R + 0.03, 24]} />
                  <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                </mesh>
              </group>
            );
          })}
        </group>
        {/* Centre badge */}
        <mesh position={[0, 0, 0.1]} material={assets.badge}>
          <circleGeometry args={[0.31, 64]} />
        </mesh>
        <mesh position={[0, 0, 0.098]} material={assets.gold}>
          <torusGeometry args={[0.315, 0.02, 12, 64]} />
        </mesh>
        {/* Finger stop */}
        <group
          position={[...polar(0.97, FINGER_STOP_ANGLE_DEG), 0.12] as [number, number, number]}
          rotation={[0, 0, -MathUtils.degToRad(FINGER_STOP_ANGLE_DEG)]}
        >
          <mesh geometry={assets.stopGeo} material={assets.gold} castShadow />
        </group>
        {/* Idle hint halo */}
        <mesh ref={hintRef} material={assets.hintMat} position={[0, 0, 0.14]}>
          <ringGeometry args={[1.08, 1.14, 96]} />
        </mesh>
      </group>

      {/* Cradle prongs */}
      {[-0.62, 0.62].map((x) => (
        <mesh key={x} geometry={assets.prongGeo} material={assets.gold} position={[x, 1.1, -0.78]} castShadow />
      ))}

      {/* Handset */}
      <group ref={handsetRef} position={[0, 0, -1.08]}>
        <mesh geometry={assets.handleGeo} material={assets.lacquer} castShadow receiveShadow />
        {cupPositions.map(([x, y]) => (
          <group key={x} position={[x, y, 0]}>
            <mesh geometry={assets.cupGeo} material={assets.lacquerDouble} castShadow receiveShadow />
            <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]} material={assets.gold} castShadow>
              <torusGeometry args={[0.455, 0.032, 14, 64]} />
            </mesh>
            <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]} material={assets.grille}>
              <circleGeometry args={[0.4, 40]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Coiled cord */}
      <mesh ref={cordRef} geometry={assets.cordGeo} material={assets.cord} castShadow receiveShadow />
    </group>
  );
}
