import { expect, it } from "vitest";
import { initials } from "../src/index.js";

it.each([
  ["two words", "Ada Lovelace", "AL"],
  ["one lowercase word", "ada", "A"],
  ["more than two words", "ada king lovelace", "AKL"],
  ["a hyphen", "Jean-Paul Sartre", "JS"],
  ["an apostrophe", "Conan O'Brien", "CO"],
  ["extra whitespace", "  Ada \t\r\n  Lovelace\n", "AL"],
  ["a tab only", "Ada\tLovelace", "AL"],
  ["a line break only", "Ada\nLovelace", "AL"],
])("gives the initials of a name with %s", (_case, name, expected) => {
  expect(initials(name)).toBe(expected);
});

it("keeps accents, in both Unicode forms", () => {
  expect(initials("\u00c9lodie Durand")).toBe("\u00c9D");
  expect(initials("\u00e9lodie durand")).toBe("\u00c9D");
  expect(initials("E\u0301lodie Durand")).toBe("\u00c9D");
});

it("composes an accent that only the uppercase letter can absorb", () => {
  expect(initials("i\u0307pek")).toBe("\u0130");
});

it("keeps an accent without a precomposed form with its letter", () => {
  expect(initials("m\u0302ario")).toBe("M\u0302");
});

it("skips the characters before the first letter of a word", () => {
  expect(initials('(Ada) "Lovelace"')).toBe("AL");
});

it("ignores a word without any letter", () => {
  expect(initials("Ada - Lovelace 42")).toBe("AL");
});

it("returns a letter stored as two UTF-16 units whole", () => {
  expect(initials("\u{20BB7}田")).toBe("\u{20BB7}");
});

it.each(["", "   ", "\t\n", "42 !!!"])("gives an empty string for %j", (name) => {
  expect(initials(name)).toBe("");
});
