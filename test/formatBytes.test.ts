import { expect, it } from "vitest";
import { formatBytes } from "../src/index.js";

it.each([
  [0, "0 B"],
  [1, "1 B"],
  [999, "999 B"],
  [1000, "1 kB"],
  [1500, "1.5 kB"],
  [1000000, "1 MB"],
  [2000000, "2 MB"],
  [1000000000, "1 GB"],
  [5000000000000, "5000 GB"],
])("writes %i as %s", (bytes, text) => {
  expect(formatBytes(bytes)).toBe(text);
});

it.each([
  [1049, "1 kB"],
  [1050, "1.1 kB"],
  [1150, "1.2 kB"],
  [1250, "1.3 kB"],
  [1999, "2 kB"],
])("rounds %i to the nearest tenth, an exact half up: %s", (bytes, text) => {
  expect(formatBytes(bytes)).toBe(text);
});

it.each([
  [999949, "999.9 kB"],
  [999950, "1 MB"],
  [999999, "1 MB"],
  [999949999, "999.9 MB"],
  [999950000, "1 GB"],
  [999999999999, "1000 GB"],
])("moves to the next unit, when there is one, if the size rounds to 1000: %i is %s", (bytes, text) => {
  expect(formatBytes(bytes)).toBe(text);
});

it("writes the largest safe integer", () => {
  expect(formatBytes(Number.MAX_SAFE_INTEGER)).toBe("9007199.3 GB");
});

it("rounds the exact halves of large sizes up, and one byte less down", () => {
  expect(formatBytes(9007199250000000)).toBe("9007199.3 GB");
  expect(formatBytes(9007199249999999)).toBe("9007199.2 GB");
});

it("refuses a size that is negative or not an integer", () => {
  for (const bytes of [-1, -1.5, 1.5, Number.NaN, Infinity, -Infinity]) {
    expect(() => formatBytes(bytes), String(bytes)).toThrow(RangeError);
    expect(() => formatBytes(bytes), String(bytes)).toThrow(
      new RangeError(`bytes must be an integer of 0 or more, got ${String(bytes)}`),
    );
  }
});
