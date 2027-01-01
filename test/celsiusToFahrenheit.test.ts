import { expect, it } from "vitest";
import { celsiusToFahrenheit } from "../src/index.js";

it.each([
  [0, 32],
  [100, 212],
  [-40, -40],
])("converts %s °C to %s °F", (celsius, fahrenheit) => {
  expect(celsiusToFahrenheit(celsius)).toBe(fahrenheit);
});

it("does not round a decimal result", () => {
  expect(celsiusToFahrenheit(37)).toBeCloseTo(98.6);
  expect(celsiusToFahrenheit(-273.15)).toBeCloseTo(-459.67);
  expect(celsiusToFahrenheit(0.5)).toBeCloseTo(32.9);
  expect(Number.isInteger(celsiusToFahrenheit(0.5))).toBe(false);
});

it.each([
  [Number.NaN, Number.NaN],
  [Infinity, Infinity],
  [-Infinity, -Infinity],
])("follows JavaScript arithmetic: %s gives %s", (celsius, fahrenheit) => {
  expect(() => celsiusToFahrenheit(celsius)).not.toThrow();
  expect(celsiusToFahrenheit(celsius)).toBe(fahrenheit);
});
