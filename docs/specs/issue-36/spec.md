## Summary
- A new function `clamp(n, min, max)` returns `n` kept between `min` and `max`, both included: `clamp(42, 0, 10)` gives `10`.
- It throws a `RangeError` when `min` is greater than `max`, or when any of the three arguments is `NaN`.
- `min` equal to `max` is allowed, and infinite bounds are accepted: `clamp(5, -Infinity, Infinity)` gives `5`.
- The function lives in `src/clamp.ts`, is exported from `src/index.ts`, is tested in `test/clamp.test.ts` and gets a row in the `README.md` table.

## Need
The project owner wants a clamp helper in the library. No clamp exists today (`src/index.ts:1-11`). The issue states the behaviour and the error cases, and this spec settles the few limits it leaves open.

## Acceptance criteria
1. `clamp` can be imported from `src/index.ts`. It takes three required `number` parameters, `n`, `min` and `max`, in that order, and returns a `number`.
2. `clamp(5, 0, 10)` returns `5`.
3. `clamp(-3, 0, 10)` returns `0`.
4. `clamp(42, 0, 10)` returns `10`.
5. `clamp(0, 0, 10)` returns `0`, and `clamp(10, 0, 10)` returns `10`.
6. `clamp(5, 10, 0)` throws a `RangeError`.
7. `clamp(NaN, 0, 10)`, `clamp(5, NaN, 10)` and `clamp(5, 0, NaN)` each throw a `RangeError`.
8. `clamp(7, 3, 3)` and `clamp(-1, 3, 3)` both return `3`, with no error.
9. Decimals are returned unchanged when in range: `clamp(2.5, 0, 10)` returns `2.5`, and `clamp(1.5, 2.25, 10)` returns `2.25`.
10. Infinities are accepted: `clamp(5, -Infinity, Infinity)` returns `5`, `clamp(Infinity, 0, 10)` returns `10`, and `clamp(-Infinity, 0, 10)` returns `0`.
11. The `RangeError` message names the wrong value, like `src/truncate.ts:3` and `src/fibonacci.ts:7` do. A test checks only the error type.
12. The function is in its own file, `src/clamp.ts`; its export line in `src/index.ts` sits first, before `can`, keeping the alphabetical order; `test/clamp.test.ts` covers criteria 2 to 10.
13. The `README.md` function table has a row for `clamp(n, min, max)`, placed before the `can` row, with one example.
14. `.okala/checks.sh` passes, the existing tests are unchanged, and `package.json` gains no dependency.

## Assumptions
- `min === max` is valid: the issue only refuses `min > max`, and a single allowed value is a meaningful range.
- Infinite values are ordinary numbers here, not refused: the issue names only `NaN`, and infinite bounds are a common way to clamp on one side only.
- The README row is added because every function in `src/` has one (`README.md:11-23`) and earlier specs asked for it (`docs/specs/issue-34/spec.md:17`).
- The ordering of `-0` and `0` is not specified; whichever one the function returns is accepted.

## Out of scope
- Run-time checks for values that are not numbers, and `bigint` support: the TypeScript signature covers them.
- Swapping `min` and `max` when they are reversed, instead of throwing.
- Variants with optional bounds or rounding.
