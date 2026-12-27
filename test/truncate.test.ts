import { expect, it } from "vitest";
import { truncate } from "../src/index.js";

it("leaves a text that fits", () => {
  expect(truncate("hello", 5)).toBe("hello");
});

it("cuts a longer text, the ellipsis included in the length", () => {
  expect(truncate("hello world", 7)).toBe("hello…");
  expect(truncate("hello", 1)).toBe("…");
});

it("refuses a length that makes no sense", () => {
  for (const max of [0, -1, 2.5, Number.NaN]) expect(() => truncate("hello", max)).toThrow(RangeError);
});
