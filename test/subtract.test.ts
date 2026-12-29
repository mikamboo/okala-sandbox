import { expect, it } from "vitest";
import { subtract } from "../src/index.js";

it.each([
  [5, 3, 2],
  [3, 5, -2],
  [5, 0, 5],
  [0, 5, -5],
  [5, 5, 0],
  [-5, -3, -2],
  [5, -3, 8],
])("gives the first number minus the second: %i and %i give %i", (a, b, result) => {
  expect(subtract(a, b)).toBe(result);
});

it("does not round a decimal result", () => {
  expect(subtract(2.5, 1)).toBe(1.5);
  expect(subtract(0.3, 0.1)).toBe(0.19999999999999998);
});

it.each([
  [Number.NaN, 1, Number.NaN],
  [1, Number.NaN, Number.NaN],
  [Infinity, Infinity, Number.NaN],
  [Infinity, 1, Infinity],
  [1, Infinity, -Infinity],
])("follows JavaScript arithmetic: %s and %s give %s", (a, b, result) => {
  expect(subtract(a, b)).toBe(result);
});
