import { expect, it } from "vitest";
import { fibonacci } from "../src/index.js";

it("gives the first numbers of the sequence, starting from 0", () => {
  expect(fibonacci(0)).toBe(0);
  expect(fibonacci(1)).toBe(1);
  expect(fibonacci(2)).toBe(1);
  expect(fibonacci(10)).toBe(55);
});

it("is exact up to the last accepted position", () => {
  expect(fibonacci(77)).toBe(5527939700884757);
  expect(fibonacci(78)).toBe(8944394323791464);
});

it("adds up the two previous numbers at every position, without losing precision", () => {
  for (let n = 2; n <= 78; n++) {
    expect(fibonacci(n), `position ${n}`).toBe(fibonacci(n - 1) + fibonacci(n - 2));
    expect(Number.isSafeInteger(fibonacci(n)), `position ${n}`).toBe(true);
  }
});

it("refuses a position that is negative, not an integer or above 78", () => {
  for (const n of [-1, 79, 2.5, Number.NaN, Infinity, -Infinity]) {
    expect(() => fibonacci(n), String(n)).toThrow(RangeError);
    expect(() => fibonacci(n), String(n)).toThrow(
      new RangeError(`n must be an integer from 0 to 78, got ${String(n)}`),
    );
  }
});

it.each([
  ['the string "5"', "5", "5"],
  ["null", null, "null"],
  ["undefined", undefined, "undefined"],
])("refuses %s, which is not a number", (_name, value, shown) => {
  const call = () => fibonacci(value as unknown as number);
  expect(call).toThrow(RangeError);
  expect(call).toThrow(new RangeError(`n must be an integer from 0 to 78, got ${shown}`));
});
