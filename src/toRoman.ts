/** The largest number that the standard notation can write. */
const MAX_NUMBER = 3999;

/** The symbols and subtractive pairs, from the largest value to the smallest. */
const NUMERALS: readonly (readonly [number, string])[] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

/** Writes the whole number `n` in uppercase Roman numerals. */
export function toRoman(n: number): string {
  if (!Number.isInteger(n) || n < 1 || n > MAX_NUMBER) {
    throw new RangeError(`n must be an integer from 1 to ${MAX_NUMBER}, got ${String(n)}`);
  }
  let rest = n;
  let roman = "";
  for (const [value, numeral] of NUMERALS) {
    roman += numeral.repeat(Math.floor(rest / value));
    rest %= value;
  }
  return roman;
}
