/** Shortens a text to at most `max` characters, the final `…` included. */
export function truncate(text: string, max: number): string {
  if (!Number.isInteger(max) || max < 1) throw new RangeError(`max must be a positive integer, got ${String(max)}`);
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}
