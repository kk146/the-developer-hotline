import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { getDirectoryEntryByDigit } from '@/data/directory';
import {
  DIAL_HOLES,
  FINGER_STOP_ANGLE_DEG,
  polarToCartesian,
} from '@/utils/dialGeometry';
import { cn } from '@/utils/cn';

interface RotaryDialProps {
  rotation: number;
  isDragging: boolean;
  activeDigit: number | null;
  disabled?: boolean;
  onDialDigit: (digit: number) => void;
  onStartDrag: (
    digit: number,
    clientX: number,
    clientY: number,
    rect: DOMRect,
  ) => void;
  onMoveDrag: (clientX: number, clientY: number, rect: DOMRect) => void;
  onEndDrag: () => void;
}

/**
 * Percentage-based geometry inside the circular brushed champagne-gold wheel
 * so it scales crisply from mobile to large desktop inside the photographic phone bezel.
 */
const RING_RADIUS_PCT = 36.2;
const HOLE_DIAMETER_PCT = 18.2;

export function RotaryDial({
  rotation,
  isDragging,
  activeDigit,
  disabled = false,
  onDialDigit,
  onStartDrag,
  onMoveDrag,
  onEndDrag,
}: RotaryDialProps) {
  const dialRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const stopPoint = polarToCartesian(50, 50, 44.5, FINGER_STOP_ANGLE_DEG);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dialRef.current) return;
    event.preventDefault();
    onMoveDrag(
      event.clientX,
      event.clientY,
      dialRef.current.getBoundingClientRect(),
    );
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    onEndDrag();
  };

  return (
    <div
      ref={dialRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative h-full w-full rounded-full select-none touch-none"
      role="group"
      aria-label="Interactive rotary telephone dial. Drag clockwise or press any number from 1 to 9."
    >
      {/* Rotating Brushed Champagne-Gold Metallic Finger Wheel */}
      <motion.div
        animate={{ rotate: rotation }}
        transition={
          isDragging
            ? { duration: 0 }
            : shouldReduceMotion
              ? { duration: 0.12 }
              : rotation === 0
                ? {
                    type: 'spring',
                    stiffness: 145,
                    damping: 18,
                    mass: 1.05,
                  }
                : {
                    duration: 0.34,
                    ease: [0.32, 0.72, 0, 1],
                  }
        }
        className="champagne-wheel absolute inset-0 rounded-full border border-[#a88958]/70 shadow-[inset_0_2px_8px_rgba(255,250,240,0.65),inset_0_-4px_10px_rgba(110,82,42,0.35),0_4px_14px_rgba(61,27,41,0.18)]"
      >
        {/* Subtle circular brushed-metal sheen ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2%] rounded-full border border-white/35"
        />

        {/* 10 Clean Recessed Creamy-Ivory Finger Wells (no clutter inside!) */}
        {DIAL_HOLES.map((hole) => {
          const pos = polarToCartesian(50, 50, RING_RADIUS_PCT, hole.restAngleDeg);
          const entry = getDirectoryEntryByDigit(hole.digit);
          const isActive = activeDigit === hole.digit;
          const ariaLabel = entry
            ? `Dial ${hole.digit} for ${entry.label}`
            : `Dial ${hole.digit} (unassigned extension)`;

          return (
            <button
              key={hole.digit}
              type="button"
              disabled={disabled}
              aria-label={ariaLabel}
              title={
                entry
                  ? `${hole.digit} — ${entry.label}`
                  : `${hole.digit} — Unassigned`
              }
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                width: `${HOLE_DIAMETER_PCT}%`,
                height: `${HOLE_DIAMETER_PCT}%`,
              }}
              onPointerDown={(event) => {
                if (disabled || !dialRef.current) return;
                event.preventDefault();
                event.currentTarget.setPointerCapture?.(event.pointerId);
                onStartDrag(
                  hole.digit,
                  event.clientX,
                  event.clientY,
                  dialRef.current.getBoundingClientRect(),
                );
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onDialDigit(hole.digit);
                }
              }}
              className={cn(
                'group absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-all cursor-grab active:cursor-grabbing',
                isActive
                  ? 'border-rose-accent bg-gradient-to-br from-[#fff5f8] via-[#fde3ec] to-[#f7c8d9] shadow-[inset_0_3px_8px_rgba(184,75,120,0.32)] ring-2 ring-white/80'
                  : 'border-[#9e7f4f]/75 bg-gradient-to-br from-[#f8f0e4] via-[#fdf9f2] to-[#efe3d0] shadow-[inset_0_3px_8px_rgba(92,68,36,0.28),0_1px_2px_rgba(255,255,255,0.65)] hover:border-rose-accent/80 hover:from-[#fff6f9] hover:to-[#fbe2eb]',
              )}
            >
              {/* Counter-rotate the digit slightly so it stays effortlessly readable while spinning */}
              <span
                style={{ transform: `rotate(${-rotation}deg)` }}
                className={cn(
                  'font-mono text-xs font-semibold transition-colors sm:text-sm',
                  isActive
                    ? 'text-rose-accent'
                    : 'text-burgundy-deep/90 group-hover:text-rose-accent',
                )}
              >
                {hole.digit}
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* Stationary Warm-Cream Center Medallion (matches reference aesthetic!) */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[47%] w-[47%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#b79867] bg-gradient-to-br from-[#faf2e6] via-[#f6ecdc] to-[#eee0ca] p-[5%] text-center shadow-[inset_0_2px_6px_rgba(255,255,255,0.85),0_4px_12px_rgba(84,58,28,0.22)]">
        <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#cbb082]/60 px-2">
          <span className="font-display text-[11px] font-bold uppercase leading-[1.1] tracking-[0.06em] text-burgundy-deep sm:text-sm">
            Code Is
            <br />
            Calling.
          </span>
          <span className="mt-1 font-display text-[9px] italic leading-tight text-ink-muted sm:text-[11px]">
            dial 1–9 to explore
          </span>
        </div>
      </div>

      {/* Sculpted Metallic Champagne-Gold Triangle Finger Stop (exact match to reference!) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 56"
        style={{
          left: `${stopPoint.x}%`,
          top: `${stopPoint.y}%`,
          transform: `translate(-36%, -50%) rotate(${FINGER_STOP_ANGLE_DEG - 122}deg)`,
        }}
        className="pointer-events-none absolute z-20 h-[18%] w-[18%] drop-shadow-[0_4px_6px_rgba(61,27,41,0.32)]"
      >
        <defs>
          <linearGradient id="goldTriangleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3e5cc" />
            <stop offset="48%" stopColor="#cfb17f" />
            <stop offset="100%" stopColor="#947444" />
          </linearGradient>
        </defs>
        <path
          d="M 8 28 L 54 6 Q 60 3 60 11 L 60 45 Q 60 53 54 50 L 8 28 Z"
          fill="url(#goldTriangleGrad)"
          stroke="#8a6c3e"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M 15 28 L 53 11 L 53 45 Z"
          fill="none"
          stroke="rgba(255,250,240,0.6)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
