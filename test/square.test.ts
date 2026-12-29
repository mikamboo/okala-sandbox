import { expect, it } from "vitest";
import { square } from "../src/index.js";

it.each([
  [5, 25],
  [1, 1],
  [0, 0],
  [-5, 25],
])("multiplies the number by itself: %i gives %i", (n, result) => {
  expect(square(n)).toBe(result);
});

it("does not round a decimal result", () => {
  expect(square(1.5)).toBe(2.25);
  expect(square(0.1)).toBe(0.010000000000000002);
});

it.each([
  [Number.NaN, Number.NaN],
  [Infinity, Infinity],
  [-Infinity, Infinity],
  [1e200, Infinity],
])("follows JavaScript arithmetic: %s gives %s", (n, result) => {
  expect(square(n)).toBe(result);
});
