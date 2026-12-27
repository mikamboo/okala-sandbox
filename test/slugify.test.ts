import { expect, it } from "vitest";
import { slugify } from "../src/index.js";

it("removes accents and keeps their letter", () => {
  expect(slugify("Été à Libreville")).toBe("ete-a-libreville");
});

it("lowers uppercase and keeps digits", () => {
  expect(slugify("Top 10 Tips")).toBe("top-10-tips");
});

it("turns a run of unusable characters into one hyphen", () => {
  expect(slugify("Hello,  World -- again")).toBe("hello-world-again");
});

it("separates on apostrophes and underscores", () => {
  expect(slugify("L'été")).toBe("l-ete");
  expect(slugify("snake_case")).toBe("snake-case");
});

it("leaves no hyphen at the start or the end", () => {
  expect(slugify("  --Hello!-- ")).toBe("hello");
});

it("treats combining and precomposed accents alike", () => {
  expect(slugify("e\u0301te\u0301")).toBe("ete");
  expect(slugify("\u00e9t\u00e9")).toBe("ete");
});

it("spells out the French ligatures", () => {
  expect(slugify("Cœur")).toBe("coeur");
  expect(slugify("Œuvre")).toBe("oeuvre");
  expect(slugify("Ex æquo")).toBe("ex-aequo");
});

it("gives an empty string when no character is usable", () => {
  for (const text of ["", "   ", "!!!", "---", "日本語"]) expect(slugify(text)).toBe("");
});

it("leaves a valid slug unchanged", () => {
  expect(slugify("ete-a-libreville")).toBe("ete-a-libreville");
});
