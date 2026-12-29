## Summary
- A new function `subtract(a, b)` returns `a` minus `b`: `subtract(5, 3)` gives `2`.
- The result is exactly that of the JavaScript expression `a - b`, with no rounding, so `subtract(0.3, 0.1)` gives `0.19999999999999998`.
- The function never throws for `number` arguments: `NaN` and the infinities follow normal JavaScript arithmetic.
- The exported name is spelled `subtract`, not `substract` as in the issue title.

## Need
The project owner asks for a subtraction function in the library, which has no arithmetic helper on two numbers today (`src/index.ts:1-9`). The issue has only a title, so the details below are settled here.

## Acceptance criteria
1. `subtract` can be imported from `src/index.ts`, takes two required `number` parameters, `a` then `b`, and returns a `number`.
2. `subtract(5, 3)` returns `2`, and `subtract(3, 5)` returns `-2`.
3. `subtract(5, 0)` returns `5`, `subtract(0, 5)` returns `-5`, and `subtract(5, 5)` returns `0`.
4. `subtract(-5, -3)` returns `-2`, and `subtract(5, -3)` returns `8`.
5. `subtract(2.5, 1)` returns `1.5`, and `subtract(0.3, 0.1)` returns `0.19999999999999998`, the unrounded value.
6. `subtract(NaN, 1)`, `subtract(1, NaN)` and `subtract(Infinity, Infinity)` return `NaN`; `subtract(Infinity, 1)` returns `Infinity`, and `subtract(1, Infinity)` returns `-Infinity`. None of them throws.
7. The function is in its own file, `src/subtract.ts`, and `test/subtract.test.ts` covers criteria 2 to 6.
8. The function table of `README.md` has a row for `subtract(a, b)`, between `slugify` and `toRoman`, with one example.
9. `corepack pnpm test` and `corepack pnpm typecheck` pass, and no existing function or test changes.

## Assumptions
- "Add substract to number function" means "add a function that subtracts two numbers". No existing function in `src/` converts to a number or does general arithmetic that could be extended.
- `NaN` and the infinities are not refused, unlike in `src/fibonacci.ts:6`, `src/toRoman.ts:23` and `src/formatBytes.ts:14`. Those functions accept only a limited range of integers, while subtraction is defined for every `number`.
- Decimal results are not rounded, because any chosen precision would be arbitrary and would alter valid results.
- Values that are not numbers are excluded by the TypeScript signature. There is no runtime check, and their result is unspecified.
- The README row goes between `slugify` and `toRoman` because the table at `README.md:11-21` is in alphabetical order.

## Out of scope
- Other operations, such as addition, multiplication or division.
- An alias with the spelling `substract`.
- More than two operands, `bigint` values, and exact decimal arithmetic.
- Changing the README introduction, which describes a library of text helpers (`README.md:3`).
