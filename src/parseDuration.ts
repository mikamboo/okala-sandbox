const SECONDS_PER_UNIT = new Map([
  ["h", 3600],
  ["m", 60],
  ["s", 1],
]);

/** Turns a duration such as `1h 30m 15s` into seconds. In `1h30`, the final number counts as minutes. */
export function parseDuration(text: string): number {
  const trimmed = text.trim();
  if (trimmed === "") throw new Error("Duration is empty");
  if (/[-\u2212]\s*\d/.test(trimmed)) throw new Error(`Duration cannot be negative: "${text}"`);

  const part = /(\d+)\s*(\p{L}*)\s*/uy;
  let total = 0;
  let previousUnit = "";
  let previousSize = Infinity;
  while (part.lastIndex < trimmed.length) {
    const match = part.exec(trimmed);
    if (!match) throw new Error(`Invalid duration: "${text}"`);
    const [, digits, writtenUnit = ""] = match;

    const impliesMinutes = writtenUnit === "" && previousUnit === "h" && part.lastIndex === trimmed.length;
    const unit = impliesMinutes ? "m" : writtenUnit.toLowerCase();
    if (unit === "") throw new Error(`Invalid duration, ${digits} has no unit: "${text}"`);
    const size = SECONDS_PER_UNIT.get(unit);
    if (size === undefined) throw new Error(`Unknown unit "${writtenUnit}" in duration "${text}", expected h, m or s`);
    if (size >= previousSize) {
      throw new Error(`Units must go from largest to smallest, each at most once: "${text}"`);
    }

    total += Number(digits) * size;
    previousUnit = unit;
    previousSize = size;
  }
  if (total > Number.MAX_SAFE_INTEGER) throw new Error(`Duration is too large: "${text}"`);
  return total;
}
