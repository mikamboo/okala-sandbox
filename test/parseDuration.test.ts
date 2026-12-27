import { expect, it } from "vitest";
import { parseDuration } from "../src/index.js";

function expectSeconds(cases: Record<string, number>): void {
  for (const [text, seconds] of Object.entries(cases)) expect(parseDuration(text), text).toBe(seconds);
}

function expectErrorQuotingText(texts: string[]): void {
  for (const text of texts) expect(() => parseDuration(text), text).toThrow(text);
}

it("reads a single unit", () => {
  expectSeconds({ "2h": 7200, "45m": 2700, "30s": 30 });
});

it("adds up units, some of which can be skipped", () => {
  expectSeconds({ "1h30m": 5400, "1h 30m 15s": 5415, "1h15s": 3615 });
});

it("reads a final number right after the hours as minutes", () => {
  expectSeconds({ "1h30": 5400, "1h 30": 5400, "1h05": 3900 });
});

it("ignores case and extra spaces", () => {
  expectSeconds({
    "1h30m15s": 5415,
    "1H 30M 15S": 5415,
    "  1h   30m 15s  ": 5415,
    "1 h 30 m 15 s": 5415,
    "1h\t30m\n15s": 5415,
  });
});

it("accepts values above 59", () => {
  expectSeconds({ "90m": 5400, "1h90": 9000, "100s": 100 });
});

it("accepts zero", () => {
  expectSeconds({ "0s": 0, "0h0m0s": 0 });
});

it("refuses an empty text", () => {
  for (const text of ["", "   "]) expect(() => parseDuration(text)).toThrow("empty");
});

it("names an unknown unit", () => {
  expect(() => parseDuration("5d")).toThrow('"d"');
  expect(() => parseDuration("5min")).toThrow('"min"');
  expect(() => parseDuration("1h 5x")).toThrow('"x"');
});

it("refuses a negative number", () => {
  for (const text of ["-5m", "- 5m", "1h -30m", "-5", "1h-30m"]) {
    expect(() => parseDuration(text), text).toThrow("negative");
  }
});

it("refuses units in the wrong order or repeated", () => {
  expectErrorQuotingText(["30m 1h", "15s 1m", "1h 2h", "5m 5m"]);
});

it("refuses a number without a unit, except at the end right after the hours", () => {
  expectErrorQuotingText(["90", "5m30", "1h30m15", "1h30 15s", "1h 3 0"]);
});

it("refuses a malformed text", () => {
  expectErrorQuotingText(["1.5h", "1,5h", "h", "h30", "1h, 30m", "1 0m"]);
});

it("refuses a total too large to be exact", () => {
  expectSeconds({ "9007199254740991s": Number.MAX_SAFE_INTEGER });
  expectErrorQuotingText(["9007199254740992s"]);
});
