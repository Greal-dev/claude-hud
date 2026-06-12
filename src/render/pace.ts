import type { RenderContext } from "../types.js";
import { critical, cyan, green } from "./colors.js";

export const FIVE_HOUR_WINDOW_MS = 5 * 60 * 60 * 1000;
export const SEVEN_DAY_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

// EVM pace index: ratio of quota consumed to time elapsed within a rate-limit
// window. P = (used% / 100) / (elapsed / windowMs). It reads as "the fraction
// of the quota you are on track to consume by reset at this pace": P > 1 means
// you will be throttled before the window resets; P < 1 means you have margin.
const PACE_MIN_ELAPSED_FRACTION = 0.02; // suppress right after reset (ratio unstable)
const PACE_FAST_THRESHOLD = 1.15;
const PACE_SLOW_THRESHOLD = 0.85;

export function computePaceIndex(
  percent: number | null,
  resetAt: Date | null,
  windowMs: number,
  now: number,
): number | null {
  if (percent === null || resetAt === null) {
    return null;
  }
  const windowStart = resetAt.getTime() - windowMs;
  const elapsedFraction = (now - windowStart) / windowMs;
  if (
    !Number.isFinite(elapsedFraction)
    || elapsedFraction < PACE_MIN_ELAPSED_FRACTION
    || elapsedFraction > 1
  ) {
    return null;
  }
  return (percent / 100) / elapsedFraction;
}

export function formatPaceIndex(
  percent: number | null,
  resetAt: Date | null,
  windowMs: number,
  colors?: RenderContext["config"]["colors"],
  now: number = Date.now(),
): string {
  const pace = computePaceIndex(percent, resetAt, windowMs, now);
  if (pace === null) {
    return '';
  }
  const value = pace.toFixed(1);
  if (pace >= PACE_FAST_THRESHOLD) {
    return critical(`▲${value}`, colors); // burning faster than time
  }
  if (pace <= PACE_SLOW_THRESHOLD) {
    return cyan(`▼${value}`); // margin to spare
  }
  return green(`≈${value}`); // on pace
}
