export function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

export function easeOutExpo(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped === 1 ? 1 : 1 - Math.pow(2, -10 * clamped);
}

export function interpolateMetric(
  target: number,
  progress: number,
  decimals = 0
): string {
  const eased = easeOutCubic(progress);
  const value = target * eased;
  return decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
}

export function computeParallaxOffset(
  elementTop: number,
  viewportHeight: number,
  maxShiftPx: number
): number {
  if (viewportHeight <= 0) return 0;
  const normalized = (elementTop / viewportHeight) * 2 - 1; // -1 at top, 0 mid, +1 bottom
  const clamped = Math.max(-1, Math.min(1, normalized));
  return Number((clamped * maxShiftPx).toFixed(2));
}
