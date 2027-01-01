/** Keeps `n` between `min` and `max`, both included. */
export function clamp(n: number, min: number, max: number): number {
  if (Number.isNaN(n)) throw new RangeError(`n must be a number, got ${String(n)}`);
  if (Number.isNaN(min)) throw new RangeError(`min must be a number, got ${String(min)}`);
  if (Number.isNaN(max)) throw new RangeError(`max must be a number, got ${String(max)}`);
  if (min > max) throw new RangeError(`min must not be greater than max, got ${String(min)} > ${String(max)}`);
  return Math.min(Math.max(n, min), max);
}
