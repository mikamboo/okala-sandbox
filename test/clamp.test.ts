import { expect, it } from "vitest";
import { clamp } from "../src/index.js";

it("leaves a number that is in range", () => {
  expect(clamp(5, 0, 10)).toBe(5);
});

it("raises a number below the range to min", () => {
  expect(clamp(-3, 0, 10)).toBe(0);
});

it("lowers a number above the range to max", () => {
  expect(clamp(42, 0, 10)).toBe(10);
});

it("includes both bounds", () => {
  expect(clamp(0, 0, 10)).toBe(0);
  expect(clamp(10, 0, 10)).toBe(10);
});

it("refuses min greater than max", () => {
  expect(() => clamp(5, 10, 0)).toThrow(RangeError);
});

it("refuses NaN in any argument", () => {
  expect(() => clamp(Number.NaN, 0, 10)).toThrow(RangeError);
  expect(() => clamp(5, Number.NaN, 10)).toThrow(RangeError);
  expect(() => clamp(5, 0, Number.NaN)).toThrow(RangeError);
});

it("accepts min equal to max", () => {
  expect(clamp(7, 3, 3)).toBe(3);
  expect(clamp(-1, 3, 3)).toBe(3);
});

it("keeps decimals", () => {
  expect(clamp(2.5, 0, 10)).toBe(2.5);
  expect(clamp(1.5, 2.25, 10)).toBe(2.25);
});

it("accepts infinities", () => {
  expect(clamp(5, -Infinity, Infinity)).toBe(5);
  expect(clamp(Infinity, 0, 10)).toBe(10);
  expect(clamp(-Infinity, 0, 10)).toBe(0);
});
