import { expect, it } from "vitest";
import { toRoman } from "../src/index.js";

it.each([
  [1, "I"],
  [4, "IV"],
  [9, "IX"],
  [2026, "MMXXVI"],
  [3999, "MMMCMXCIX"],
])("writes %i as %s", (n, roman) => {
  expect(toRoman(n)).toBe(roman);
});

it.each([
  [5, "V"],
  [10, "X"],
  [40, "XL"],
  [50, "L"],
  [90, "XC"],
  [100, "C"],
  [400, "CD"],
  [500, "D"],
  [900, "CM"],
  [1000, "M"],
])("writes the symbol or subtractive pair of %i as %s", (n, roman) => {
  expect(toRoman(n)).toBe(roman);
});

it("writes the longest result", () => {
  expect(toRoman(3888)).toBe("MMMDCCCLXXXVIII");
});

it("uses only uppercase Roman letters for every accepted number", () => {
  for (let n = 1; n <= 3999; n++) {
    expect(toRoman(n), `number ${n}`).toMatch(/^[IVXLCDM]+$/);
  }
});

it("refuses a number that is below 1, above 3999 or not an integer", () => {
  for (const n of [0, -1, 4000, 2.5, Number.NaN, Infinity, -Infinity]) {
    expect(() => toRoman(n), String(n)).toThrow(RangeError);
    expect(() => toRoman(n), String(n)).toThrow(
      new RangeError(`n must be an integer from 1 to 3999, got ${String(n)}`),
    );
  }
});
