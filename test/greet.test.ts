import { expect, it } from "vitest";
import { greet } from "../src/index.js";

it("greets by name, without the spaces around it", () => {
  expect(greet(" Ada ")).toBe("Hello, Ada!");
});

it("greets everyone when there is no name", () => {
  expect(greet("  ")).toBe("Hello, everyone!");
});
