import { expect, expectTypeOf, it } from "vitest";
import { chunk } from "../src/index.js";

it("is typed from the items", () => {
  expectTypeOf(chunk(["a", "b"], 1)).toEqualTypeOf<string[][]>();
});

it("splits into full chunks", () => {
  expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
});

it("keeps a shorter last chunk", () => {
  expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
});

it("gives one chunk when size is larger than the array", () => {
  expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
});

it("handles size equal to the length and size 1", () => {
  expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
  expect(chunk([1, 2, 3], 1)).toEqual([[1], [2], [3]]);
});

it("gives no chunk for an empty array", () => {
  expect(chunk([], 3)).toEqual([]);
});

it("never changes items nor returns it", () => {
  const items = [1, 2, 3];
  const result = chunk(items, 3);
  expect(items).toEqual([1, 2, 3]);
  expect(result[0]).not.toBe(items);
});

it("refuses a size that is not a whole number of 1 or more", () => {
  expect(() => chunk([1, 2], 0)).toThrow(RangeError);
  expect(() => chunk([1, 2], -1)).toThrow(RangeError);
  expect(() => chunk([1, 2], 1.5)).toThrow(RangeError);
  expect(() => chunk([1, 2], Number.NaN)).toThrow(RangeError);
  expect(() => chunk([1, 2], Infinity)).toThrow(RangeError);
});

it("checks size even when items is empty", () => {
  expect(() => chunk([], 0)).toThrow(RangeError);
});
