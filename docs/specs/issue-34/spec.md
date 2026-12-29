## Summary
- A new function `square(n)` returns `n` multiplied by itself: `square(5)` gives `25`.
- The result is exactly that of the JavaScript expression `n * n`, with no rounding, so `square(0.1)` gives `0.010000000000000002`.
- No number is refused: `NaN` gives `NaN`, both infinities give `Infinity`, and nothing throws.
- The function is exported from `src/index.ts`, tested in `test/square.test.ts` and listed in the `README.md` table.

## Need
The project owner asks for a square function in the library, which has none today (`src/index.ts:1-10`). The issue has only a title, so the details below are settled here.

## Acceptance criteria
1. `square` can be imported from `src/index.ts`, takes one required `number` parameter, `n`, and returns a `number`.
2. `square(5)` returns `25`, `square(1)` returns `1`, and `square(0)` returns `0`.
3. `square(-5)` returns `25`.
4. `square(1.5)` returns `2.25`, and `square(0.1)` returns `0.010000000000000002`, the unrounded value.
5. `square(NaN)` returns `NaN`; `square(Infinity)` and `square(-Infinity)` return `Infinity`; `square(1e200)`, whose square is too large for a `number`, returns `Infinity`. None of them throws.
6. The function is in its own file, `src/square.ts`, and `test/square.test.ts` covers criteria 2 to 5.
7. The function table of `README.md` has a row for `square(n)`, between `slugify` and `subtract`, with one example.
8. `.okala/checks.sh` passes, and the existing tests are unchanged.

## Assumptions
- "Square" means the number multiplied by itself, not the geometric shape or the square root: the library has number functions and nothing about shapes.
- Decimals, `NaN` and infinities follow plain JavaScript arithmetic, as in `subtract` (`test/subtract.test.ts:16-29`). They are not refused as in `src/fibonacci.ts`, because a square is defined for every number.
- Results above `Number.MAX_SAFE_INTEGER` may be inexact, as with any JavaScript multiplication.

## Out of scope
- Square root, cube or a general power function.
- `bigint` support, and run-time checks for values that are not numbers: the TypeScript signature covers them.
- Rounding or formatting the result.
