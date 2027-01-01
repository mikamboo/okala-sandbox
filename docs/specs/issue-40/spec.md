## Summary
- A new function `celsiusToFahrenheit(celsius)` converts a temperature from degrees Celsius to degrees Fahrenheit with `F = C × 9/5 + 32`: `celsiusToFahrenheit(100)` gives `212`.
- The result is not rounded, the same as `square` (`src/square.ts:1`), so `celsiusToFahrenheit(37)` gives about `98.6`.
- `NaN`, `Infinity` and `-Infinity` are not refused. They follow JavaScript arithmetic, the same as `square` (`test/square.test.ts:18-25`).
- The function goes in `src/celsiusToFahrenheit.ts`, is exported from `src/index.ts`, is tested in `test/celsiusToFahrenheit.test.ts`, and gets a row in the `README.md` table.

## Need
The project owner wants a Celsius-to-Fahrenheit converter in the library. The issue only has a title, and no such function exists today (`src/index.ts:1-13`). This spec settles the name, the rounding, the non-finite inputs and where the function goes.

## Acceptance criteria
1. `celsiusToFahrenheit` can be imported from `src/index.ts` and has the signature `celsiusToFahrenheit(celsius: number): number`.
2. `celsiusToFahrenheit(0)` returns `32`, `celsiusToFahrenheit(100)` returns `212`, and `celsiusToFahrenheit(-40)` returns `-40` (each checked with `toBe`).
3. `celsiusToFahrenheit(37)` is close to `98.6`, and `celsiusToFahrenheit(-273.15)` is close to `-459.67` (checked with `toBeCloseTo`). The result is not rounded to a whole number or to a fixed number of decimals.
4. `celsiusToFahrenheit(NaN)` returns `NaN`, `celsiusToFahrenheit(Infinity)` returns `Infinity`, and `celsiusToFahrenheit(-Infinity)` returns `-Infinity`. None of them throws.
5. The function is in its own file, `src/celsiusToFahrenheit.ts`, with a one-line JSDoc comment like `src/square.ts:1`. Its export line in `src/index.ts` goes right after the `can` line and before the `chunk` line.
6. `test/celsiusToFahrenheit.test.ts` imports from `../src/index.js` and covers criteria 2 to 4.
7. The `README.md` function table (`README.md:11-25`) has a row for `celsiusToFahrenheit(celsius)`, placed right after the `can` row, with the example `celsiusToFahrenheit(100)` gives `212`.
8. `.okala/checks.sh` passes, the existing tests are unchanged, and `package.json` gains no dependency.

## Assumptions
- The name is `celsiusToFahrenheit`, with the correct spelling. The issue title writes "celcius" and "farenheit".
- There is no rounding: `square` and `subtract` do not round (`README.md:22-23`), and a caller can round the result if they need to.
- Non-finite inputs are passed through, not refused. `square` does the same (`test/square.test.ts:18-25`). `clamp` throws on `NaN` (`src/clamp.ts:3`), but it has bounds to check, and this function has none.
- Values below absolute zero (−273.15 °C) are converted and not refused: the issue asks for a conversion, not for a check that the temperature is physically possible.
- The decimal cases use `toBeCloseTo` so the builder can write either `c * 9 / 5 + 32` or `c * 1.8 + 32`.
- The export and README row go between `can` and `chunk`, in alphabetical order, the same placement rule as `docs/specs/issue-38/spec.md:31`.

## Out of scope
- The reverse conversion (`fahrenheitToCelsius`) and Kelvin.
- Rounding options, formatting with a unit (`°F`), or parsing strings.
- Run-time type checks that the input is a number: the TypeScript signature covers them.
