/** The last position whose number is below `Number.MAX_SAFE_INTEGER`. */
const MAX_POSITION = 78;

/** Returns the number at position `n` of the Fibonacci sequence, starting from 0. */
export function fibonacci(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > MAX_POSITION) {
    throw new RangeError(`n must be an integer from 0 to ${MAX_POSITION}, got ${String(n)}`);
  }
  let current = 0;
  let next = 1;
  for (let position = 0; position < n; position++) [current, next] = [next, current + next];
  return current;
}
