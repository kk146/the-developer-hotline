import { useLayoutEffect, useMemo, useRef } from 'react';
import { RoundedBox } from '@react-three/drei';
import {
  BoxGeometry,
  CanvasTexture,
  Color,
  DoubleSide,
  InstancedMesh,
  LatheGeometry,
  MathUtils,
  Object3D,
  PlaneGeometry,
  SRGBColorSpace,
  Vector2,
} from 'three';
import { PALETTE, TONES } from './palette';
import {
  getArtTexture,
  getDeskWoodTexture,
  getLeatherTexture,
  getPlasterTexture,
  getRugTexture,
  getWoodBumpTexture,
  getWoodFloorTexture,
} from './textures';

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

const ROOM = { w: 8, d: 7.6, h: 3.4, backZ: -3.4 } as const;

function Brass(props: { color?: string; rough?: number }) {
  return (
    <meshStandardMaterial
      color={props.color ?? PALETTE.gold}
      metalness={1}
      roughness={props.rough ?? 0.3}
      envMapIntensity={1.2}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Walls with wainscoting                                              */
/* ------------------------------------------------------------------ */

function WallPanels({ width, panels = 5 }: { width: number; panels?: number }) {
  const gap = width / panels;
  const trim = 0.035;
  return (
    <group>
      {/* baseboard */}
      <mesh position={[0, 0.14, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.28, 0.06]} />
        <meshStandardMaterial color={PALETTE.ivory} roughness={0.45} />
      </mesh>
      {/* chair rail */}
      <mesh position={[0, 1.12, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.07, 0.08]} />
        <meshStandardMaterial color={PALETTE.ivory} roughness={0.45} />
      </mesh>
      {/* wainscot panels */}
      {Array.from({ length: panels }).map((_, i) => {
        const cx = -width / 2 + gap * (i + 0.5);
        const pw = gap - 0.24;
        const ph = 0.66;
        const cy = 0.7;
        return (
          <group key={i} position={[cx, cy, 0.02]}>
            {[
              [0, ph / 2, pw, trim],
              [0, -ph / 2, pw, trim],
              [-pw / 2, 0, trim, ph],
              [pw / 2, 0, trim, ph],
            ].map(([x, y, w, h], j) => (
              <mesh key={j} position={[x, y, 0.01]} receiveShadow castShadow>
                <boxGeometry args={[w, h, 0.03]} />
                <meshStandardMaterial color={PALETTE.ivory} roughness={0.5} />
              </mesh>
            ))}
          </group>
        );
      })}
      {/* crown moulding */}
      <mesh position={[0, ROOM.h - 0.1, 0.05]} receiveShadow>
        <boxGeometry args={[width, 0.2, 0.1]} />
        <meshStandardMaterial color={PALETTE.ivory} roughness={0.5} />
      </mesh>
      <mesh position={[0, ROOM.h - 0.22, 0.03]}>
        <boxGeometry args={[width, 0.03, 0.06]} />
        <Brass rough={0.4} />
      </mesh>
    </group>
  );
}

function Window() {
  const glow = '#fff0d2';
  return (
    <group position={[-ROOM.w / 2 + 0.01, 1.85, -1.0]} rotation={[0, Math.PI / 2, 0]}>
      <mesh>
        <planeGeometry args={[1.4, 2.2]} />
        <meshBasicMaterial color={glow} toneMapped={false} />
      </mesh>
      {/* muntins */}
      {[-0.35, 0.35].map((x) => (
        <mesh key={x} position={[x, 0, 0.02]}>
          <boxGeometry args={[0.035, 2.2, 0.04]} />
          <meshStandardMaterial color={PALETTE.ivory} roughness={0.5} />
        </mesh>
      ))}
      {[-0.55, 0.0, 0.55].map((y) => (
        <mesh key={y} position={[0, y, 0.02]}>
          <boxGeometry args={[1.4, 0.035, 0.04]} />
          <meshStandardMaterial color={PALETTE.ivory} roughness={0.5} />
        </mesh>
      ))}
      {/* frame */}
      {[
        [0, 1.13, 1.52, 0.1],
        [0, -1.13, 1.52, 0.1],
        [-0.76, 0, 0.1, 2.36],
        [0.76, 0, 0.1, 2.36],
      ].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, 0.03]} castShadow>
          <boxGeometry args={[w, h, 0.09]} />
          <meshStandardMaterial color={PALETTE.ivory} roughness={0.45} />
        </mesh>
      ))}
      <Curtain x={-0.95} />
      <Curtain x={0.95} />
      {/* brass rod */}
      <mesh position={[0, 1.32, 0.12]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.018, 0.018, 2.5, 16]} />
        <Brass />
      </mesh>
    </group>
  );
}

function Curtain({ x }: { x: number }) {
  const geo = useMemo(() => {
    const g = new PlaneGeometry(0.62, 2.7, 48, 2);
    const p = g.getAttribute('position');
    for (let i = 0; i < p.count; i += 1) {
      p.setZ(i, Math.sin(p.getX(i) * 34) * 0.035 + 0.1);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} position={[x, 0.0, 0.1]} castShadow>
      <meshPhysicalMaterial
        color={PALETTE.burgundy}
        roughness={0.85}
        sheen={1}
        sheenColor={PALETTE.dustyRose}
        sheenRoughness={0.5}
        side={DoubleSide}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Frames                                                              */
/* ------------------------------------------------------------------ */

function Frame({
  position,
  size,
  variant,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  size: [number, number];
  variant: 0 | 1 | 2;
  rotation?: [number, number, number];
}) {
  const tex = useMemo(() => getArtTexture(variant), [variant]);
  const [w, h] = size;
  const b = 0.05;
  return (
    <group position={position} rotation={rotation}>
      {[
        [0, h / 2 + b / 2, w + b * 2, b],
        [0, -h / 2 - b / 2, w + b * 2, b],
        [-w / 2 - b / 2, 0, b, h],
        [w / 2 + b / 2, 0, b, h],
      ].map(([x, y, fw, fh], i) => (
        <mesh key={i} position={[x, y, 0.02]} castShadow>
          <boxGeometry args={[fw, fh, 0.05]} />
          <Brass rough={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.005]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={tex} roughness={0.7} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Bookshelf (instanced books)                                         */
/* ------------------------------------------------------------------ */

function Bookshelf({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  const ref = useRef<InstancedMesh>(null);
  const shelves = [0.35, 0.95, 1.55, 2.15, 2.75];
  const colors = [PALETTE.burgundy, PALETTE.dustyRose, PALETTE.gold, PALETTE.blush, '#6b3a2c', '#3d2a26', PALETTE.ivory];

  const books = useMemo(() => {
    const out: { x: number; y: number; w: number; h: number; d: number; c: string; tilt: number }[] = [];
    let seed = 9;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    shelves.slice(0, -1).forEach((sy) => {
      let x = -0.78;
      while (x < 0.7) {
        const w = 0.035 + rnd() * 0.04;
        const h = 0.34 + rnd() * 0.18;
        if (rnd() > 0.93) {
          x += 0.14;
          continue;
        }
        out.push({ x: x + w / 2, y: sy + 0.02 + h / 2, w, h, d: 0.24 + rnd() * 0.06, c: colors[Math.floor(rnd() * colors.length)], tilt: 0 });
        x += w + 0.004;
      }
    });
    return out;
    // eslint-disable-next-line
  }, []);

  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new Object3D();
    const col = new Color();
    books.forEach((b, i) => {
      o.position.set(b.x, b.y, 0);
      o.scale.set(b.w, b.h, b.d);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, col.set(b.c));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [books]);

  return (
    <group position={position} rotation={rotation}>
      {/* carcass */}
      {[-0.86, 0.86].map((x) => (
        <mesh key={x} position={[x, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 3.1, 0.34]} />
          <meshStandardMaterial color={TONES.walnut} roughness={0.5} />
        </mesh>
      ))}
      {shelves.map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.78, 0.04, 0.34]} />
          <meshStandardMaterial color={TONES.walnut} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 1.55, -0.16]} receiveShadow>
        <boxGeometry args={[1.7, 3.1, 0.02]} />
        <meshStandardMaterial color="#2b1a16" roughness={0.7} />
      </mesh>
      <instancedMesh ref={ref} args={[new BoxGeometry(1, 1, 1), undefined, books.length]} castShadow receiveShadow>
        <meshStandardMaterial roughness={0.7} />
      </instancedMesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Room shell                                                          */
/* ------------------------------------------------------------------ */

export interface RoomShellProps {
  wallColor?: string;
  frames?: boolean;
  bookshelves?: boolean;
}

export function RoomShell({ wallColor = '#fbf6ee', frames = true, bookshelves = true }: RoomShellProps = {}) {
  const floorTex = useMemo(() => getWoodFloorTexture(), []);
  const bump = useMemo(() => getWoodBumpTexture(), []);
  const plaster = useMemo(() => getPlasterTexture(), []);
  const rugTex = useMemo(() => getRugTexture(), []);

  const wallMat = <meshStandardMaterial map={plaster} roughness={0.9} color={wallColor} />;

  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[ROOM.w, ROOM.d + 2]} />
        <meshPhysicalMaterial
          map={floorTex}
          bumpMap={bump}
          bumpScale={0.6}
          roughness={0.42}
          clearcoat={0.35}
          clearcoatRoughness={0.3}
        />
      </mesh>
      {/* ceiling */}
      <mesh position={[0, ROOM.h, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[ROOM.w, ROOM.d + 2]} />
        <meshStandardMaterial color="#f3e9db" roughness={0.95} />
      </mesh>
      {/* back wall */}
      <group position={[0, 0, ROOM.backZ]}>
        <mesh position={[0, ROOM.h / 2, 0]} receiveShadow>
          <planeGeometry args={[ROOM.w, ROOM.h]} />
          {wallMat}
        </mesh>
        <WallPanels width={ROOM.w} panels={6} />
      </group>
      {/* left wall (window) */}
      <group position={[-ROOM.w / 2, 0, 0.2]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, ROOM.h / 2, 0]} receiveShadow>
          <planeGeometry args={[ROOM.d + 2, ROOM.h]} />
          {wallMat}
        </mesh>
        <WallPanels width={ROOM.d + 2} panels={7} />
      </group>
      {/* right wall */}
      <group position={[ROOM.w / 2, 0, 0.2]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, ROOM.h / 2, 0]} receiveShadow>
          <planeGeometry args={[ROOM.d + 2, ROOM.h]} />
          {wallMat}
        </mesh>
        <WallPanels width={ROOM.d + 2} panels={7} />
      </group>

      <Window />

      {/* rug under the desk */}
      <mesh position={[0, 0.006, -1.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.6, 3.6]} />
        <meshStandardMaterial map={rugTex} roughness={0.95} />
      </mesh>

      {/* artwork above the desk and on the side wall */}
      {frames && (
        <>
          <Frame position={[0, 2.05, ROOM.backZ + 0.05]} size={[0.8, 1.0]} variant={1} />
          <Frame position={[-1.25, 1.95, ROOM.backZ + 0.05]} size={[0.42, 0.52]} variant={0} />
          <Frame position={[1.25, 1.95, ROOM.backZ + 0.05]} size={[0.42, 0.52]} variant={2} />
        </>
      )}
      {bookshelves && (
        <>
          <Bookshelf position={[ROOM.w / 2 - 0.2, 0, -1.2]} rotation={[0, -Math.PI / 2, 0]} />
          <Bookshelf position={[-ROOM.w / 2 + 0.2, 0, 1.8]} rotation={[0, Math.PI / 2, 0]} />
        </>
      )}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Desk, lamp & props                                                  */
/* ------------------------------------------------------------------ */

function Nameplate() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 160;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    const draw = () => {
      ctx.fillStyle = '#1f1512';
      ctx.fillRect(0, 0, 1024, 160);
      ctx.fillStyle = PALETTE.gold;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 72px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('KOKILA MISHRA', 512, 62);
      ctx.font = '500 32px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('S O F T W A R E   E N G I N E E R I N G', 512, 122);
    };
    draw();
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    void document.fonts?.load('700 40px "Cormorant Garamond"').then(() => {
      draw();
      t.needsUpdate = true;
    });
    return t;
  }, []);
  return (
    <group>
      <mesh position={[0, 0.012, 0]} castShadow>
        <boxGeometry args={[0.26, 0.024, 0.05]} />
        <Brass rough={0.28} />
      </mesh>
      <mesh position={[0, 0.045, 0.004]} rotation={[-0.42, 0, 0]} castShadow>
        <boxGeometry args={[0.24, 0.05, 0.012]} />
        <Brass rough={0.28} />
      </mesh>
      <mesh position={[0, 0.0455, 0.0105]} rotation={[-0.42, 0, 0]}>
        <planeGeometry args={[0.225, 0.036]} />
        <meshStandardMaterial map={tex} roughness={0.5} />
      </mesh>
    </group>
  );
}

function Mug() {
  const geo = useMemo(() => {
    const pts = [
      new Vector2(0.0, 0),
      new Vector2(0.036, 0),
      new Vector2(0.04, 0.004),
      new Vector2(0.042, 0.09),
      new Vector2(0.04, 0.095),
      new Vector2(0.036, 0.09),
      new Vector2(0.036, 0.012),
      new Vector2(0.0, 0.012),
    ];
    return new LatheGeometry(pts, 40);
  }, []);
  return (
    <group>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial color={PALETTE.ivory} roughness={0.2} clearcoat={1} side={DoubleSide} />
      </mesh>
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.035, 32]} />
        <meshStandardMaterial color="#2a1710" roughness={0.2} />
      </mesh>
      <mesh position={[0.043, 0.05, 0]} rotation={[0, 0, 0]} castShadow>
        <torusGeometry args={[0.022, 0.006, 10, 24, Math.PI]} />
        <meshPhysicalMaterial color={PALETTE.ivory} roughness={0.2} clearcoat={1} />
      </mesh>
    </group>
  );
}

function BookStack() {
  const items: [number, string, number][] = [
    [0.034, PALETTE.burgundy, 0],
    [0.028, PALETTE.ivory, 0.05],
    [0.03, TONES.walnut, -0.04],
  ];
  let y = 0;
  return (
    <group>
      {items.map(([h, c, rot], i) => {
        const my = y + h / 2;
        y += h;
        return (
          <group key={i} position={[0, my, 0]} rotation={[0, rot, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.2, h, 0.14]} />
              <meshStandardMaterial color={c} roughness={0.6} />
            </mesh>
            <mesh position={[0.005, 0, 0.0]}>
              <boxGeometry args={[0.195, h * 0.82, 0.145]} />
              <meshStandardMaterial color="#efe3cf" roughness={0.9} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[-0.0, y + 0.0015, 0]}>
        <boxGeometry args={[0.001, 0.001, 0.001]} />
        <meshBasicMaterial visible={false} />
      </mesh>
    </group>
  );
}

export function Desk({ topY = 0.75 }: { topY?: number }) {
  const deskTex = useMemo(() => getDeskWoodTexture(), []);
  const bump = useMemo(() => getWoodBumpTexture(), []);
  const leather = useMemo(() => getLeatherTexture(), []);
  const W = 1.7;
  const D = 0.85;
  const woodMat = (
    <meshPhysicalMaterial map={deskTex} bumpMap={bump} bumpScale={0.4} roughness={0.32} clearcoat={0.6} clearcoatRoughness={0.25} />
  );
  return (
    <group>
      {/* top */}
      <RoundedBox args={[W, 0.045, D]} radius={0.014} smoothness={4} position={[0, topY - 0.0225, 0]} castShadow receiveShadow>
        {woodMat}
      </RoundedBox>
      {/* brass edge inlay */}
      <mesh position={[0, topY - 0.0452, D / 2 - 0.004]}>
        <boxGeometry args={[W - 0.02, 0.006, 0.006]} />
        <Brass rough={0.3} />
      </mesh>
      {/* leather blotter */}
      <mesh position={[0, topY + 0.003, 0.02]} receiveShadow>
        <boxGeometry args={[0.74, 0.006, 0.5]} />
        <meshStandardMaterial map={leather} roughness={0.55} />
      </mesh>
      <mesh position={[0, topY + 0.0062, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.0, 0.0001, 4]} />
        <meshBasicMaterial visible={false} />
      </mesh>
      {/* gold tooling on blotter */}
      {[
        [0, 0.265, 0.7, 0.003],
        [0, -0.225, 0.7, 0.003],
        [-0.355, 0.02, 0.003, 0.48],
        [0.355, 0.02, 0.003, 0.48],
      ].map(([x, z, w, d], i) => (
        <mesh key={i} position={[x, topY + 0.0063, z]}>
          <boxGeometry args={[w, 0.001, d]} />
          <Brass rough={0.4} />
        </mesh>
      ))}
      {/* pedestals with drawers (facing the visitor) */}
      {[-0.62, 0.62].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, (topY - 0.045) / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.44, topY - 0.045, D - 0.06]} />
            <meshPhysicalMaterial map={deskTex} bumpMap={bump} bumpScale={0.3} roughness={0.4} clearcoat={0.4} />
          </mesh>
          {[0.13, 0.31, 0.5].map((y, i) => (
            <group key={y} position={[0, y + 0.04, D / 2 - 0.028]}>
              <mesh castShadow>
                <boxGeometry args={[0.4, i === 2 ? 0.27 : 0.15, 0.02]} />
                <meshPhysicalMaterial map={deskTex} roughness={0.3} clearcoat={0.5} />
              </mesh>
              <mesh position={[0, 0, 0.018]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.014, 0.014, 0.012, 20]} />
                <Brass />
              </mesh>
              <mesh position={[0, 0, 0.03]}>
                <sphereGeometry args={[0.012, 16, 12]} />
                <Brass />
              </mesh>
            </group>
          ))}
          {/* brass plinth */}
          <mesh position={[0, 0.012, 0]}>
            <boxGeometry args={[0.46, 0.024, D - 0.04]} />
            <Brass rough={0.45} />
          </mesh>
        </group>
      ))}
      {/* modesty / back panel */}
      <mesh position={[0, topY * 0.62, -D / 2 + 0.03]} castShadow receiveShadow>
        <boxGeometry args={[0.84, topY * 0.7, 0.03]} />
        <meshStandardMaterial map={deskTex} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function DeskLamp({ onTarget }: { onTarget?: never }) {
  void onTarget;
  const baseGeo = useMemo(() => {
    const pts = [
      new Vector2(0.0, 0),
      new Vector2(0.075, 0),
      new Vector2(0.08, 0.006),
      new Vector2(0.07, 0.016),
      new Vector2(0.03, 0.03),
      new Vector2(0.016, 0.06),
      new Vector2(0.012, 0.1),
      new Vector2(0.0, 0.1),
    ];
    return new LatheGeometry(pts, 40);
  }, []);
  const shadeGeo = useMemo(() => {
    const pts = [
      new Vector2(0.03, 0),
      new Vector2(0.05, 0.02),
      new Vector2(0.095, 0.075),
      new Vector2(0.115, 0.115),
      new Vector2(0.113, 0.118),
      new Vector2(0.092, 0.08),
      new Vector2(0.046, 0.026),
      new Vector2(0.026, 0.004),
    ];
    return new LatheGeometry(pts, 48);
  }, []);
  return (
    <group>
      <mesh geometry={baseGeo} castShadow receiveShadow>
        <Brass rough={0.28} />
      </mesh>
      {/* stem */}
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.009, 0.011, 0.24, 16]} />
        <Brass rough={0.28} />
      </mesh>
      {/* shade, tilted toward the telephone */}
      <group position={[0, 0.34, 0]} rotation={[0.5, 0, -0.35]}>
        <mesh geometry={shadeGeo} rotation={[Math.PI, 0, 0]} position={[0, 0.115, 0]} castShadow>
          <meshPhysicalMaterial color={PALETTE.burgundy} roughness={0.35} clearcoat={0.8} side={DoubleSide} />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <sphereGeometry args={[0.03, 20, 16]} />
          <meshBasicMaterial color="#fff2d0" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.114, 0.004, 10, 48]} />
          <Brass />
        </mesh>
      </group>
    </group>
  );
}

export function DeskProps({ topY }: { topY: number }) {
  return (
    <group>
      <group position={[-0.5, topY + 0.006, 0.28]} rotation={[0, 0.25, 0]}>
        <Nameplate />
      </group>
      <group position={[0.58, topY + 0.006, -0.08]} rotation={[0, -0.3, 0]}>
        <Mug />
      </group>
      <group position={[-0.62, topY + 0.006, -0.18]} rotation={[0, 0.2, 0]}>
        <BookStack />
      </group>
      {/* notepad & pen */}
      <group position={[0.42, topY + 0.006, 0.26]} rotation={[0, -0.15, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.14, 0.01, 0.19]} />
          <meshStandardMaterial color={PALETTE.ivory} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.0085, -0.085]}>
          <boxGeometry args={[0.14, 0.008, 0.02]} />
          <meshStandardMaterial color={PALETTE.burgundy} roughness={0.6} />
        </mesh>
        <mesh position={[0.04, 0.012, 0.01]} rotation={[0, 0.35, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.0045, 0.0045, 0.13, 12]} />
          <Brass />
        </mesh>
      </group>
    </group>
  );
}

export { ROOM, MathUtils };
