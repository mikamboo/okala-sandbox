/**
 * The units above `B`, from the largest to the smallest: the first size written in
 * the unit, the bytes in a tenth of it, and its symbol. `MB` and `GB` start early,
 * at the first size that would round up to 1000 of the unit below.
 */
const UNITS: readonly (readonly [number, number, string])[] = [
  [999_950_000, 100_000_000, "GB"],
  [999_950, 100_000, "MB"],
  [1000, 100, "kB"],
];

/** Writes a file size for people to read, with at most one decimal: `1500` gives `1.5 kB`. */
export function formatBytes(bytes: number): string {
  if (!Number.isInteger(bytes) || bytes < 0) {
    throw new RangeError(`bytes must be an integer of 0 or more, got ${String(bytes)}`);
  }
  for (const [start, tenth, symbol] of UNITS) {
    if (bytes >= start) {
      // Count whole tenths, so that an exact half is never lost to a decimal approximation.
      const rest = bytes % tenth;
      const tenths = (bytes - rest) / tenth + (rest >= tenth / 2 ? 1 : 0);
      return `${tenths / 10} ${symbol}`;
    }
  }
  return `${bytes} B`;
}
