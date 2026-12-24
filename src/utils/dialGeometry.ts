/**
 * Pure geometry helpers for a classic 10-hole rotary telephone dial.
 *
 * Angles are in degrees measured clockwise from 12 o'clock (0 deg = top, 90 deg = right).
 * Classic layout:
 * - Finger stop sits at ~128 deg (roughly 4:15 position).
 * - Digit 1 sits near 62 deg (roughly 2 o'clock).
 * - Digits progress counter-clockwise from 1 -> 9 -> 0 so higher digits require
 *   a longer clockwise rotation to reach the finger stop!
 */

export interface DialHoleSpec {
  digit: number;
  /** Resting angle in degrees clockwise from 12 o'clock */
  restAngleDeg: number;
  /** Clockwise travel angle required to reach the finger stop */
  travelDeg: number;
}

export const FINGER_STOP_ANGLE_DEG = 126;

const ORDERED_DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0] as const;
const START_ANGLE_DEG = 64;
const STEP_ANGLE_DEG = 27.5;

export const DIAL_HOLES: readonly DialHoleSpec[] = ORDERED_DIGITS.map(
  (digit, index) => {
    const restAngleDeg = normalizeAngle(START_ANGLE_DEG - index * STEP_ANGLE_DEG);
    // Clockwise distance from restAngleDeg to FINGER_STOP_ANGLE_DEG
    const rawTravel = normalizeAngle(FINGER_STOP_ANGLE_DEG - restAngleDeg);
    const travelDeg = rawTravel < 30 ? rawTravel + 360 : rawTravel;
    return {
      digit,
      restAngleDeg,
      travelDeg,
    };
  },
);

export function normalizeAngle(deg: number): number {
  const mod = deg % 360;
  return mod < 0 ? mod + 360 : mod;
}

/**
 * Convert an angle (degrees clockwise from 12 o'clock) and radius
 * into (x, y) coordinates centered around (cx, cy).
 */
export function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleDeg: number,
): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

/**
 * Calculate angle (degrees clockwise from 12 o'clock) from center (cx, cy) to pointer (px, py).
 */
export function pointerAngleFromCenter(
  cx: number,
  cy: number,
  px: number,
  py: number,
): number {
  const rad = Math.atan2(py - cy, px - cx);
  const deg = (rad * 180) / Math.PI + 90;
  return normalizeAngle(deg);
}

/**
 * Computes clockwise angular delta from startAngle to currentAngle in [0, 360).
 */
export function clockwiseDelta(startAngle: number, currentAngle: number): number {
  return normalizeAngle(currentAngle - startAngle);
}

export function getHoleSpec(digit: number): DialHoleSpec | undefined {
  return DIAL_HOLES.find((hole) => hole.digit === digit);
}
