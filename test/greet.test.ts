import { expect, it } from "vitest";
import { greet } from "../src/index.js";

it("greets by name, without the spaces around it", () => {
  expect(greet(" Ada ")).toBe("Hello, Ada!");
});

it("greets everyone when there is no name", () => {
  expect(greet("  ")).toBe("Hello, everyone!");
});

it("keeps the spaces inside the name", () => {
  expect(greet("Ada Lovelace")).toBe("Hello, Ada Lovelace!");
});

it("removes the tabs and line breaks around the name", () => {
  expect(greet("\t\nAda\n\t")).toBe("Hello, Ada!");
});

it("greets everyone when the name is only tabs and line breaks", () => {
  expect(greet("\t\n")).toBe("Hello, everyone!");
});
