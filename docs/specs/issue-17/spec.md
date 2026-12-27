## Summary
- `fibonacci(n)` returns the number at position `n` of the Fibonacci sequence, starting from 0: `fibonacci(10)` is `55`.
- Positions 0 to 78 are accepted, and every result is an exact `number`; `fibonacci(78)` is `8944394323791464`.
- A position that is negative, not an integer or above 78 throws a `RangeError` whose message gives the accepted range and the received value.
- The function is exported from `src/index.ts` and listed in the README table, with no new dependency.

## Need
The owner wants users of the library to get a Fibonacci number by its position. Results must never be silently rounded, so positions whose value exceeds `Number.MAX_SAFE_INTEGER` are refused.

## Acceptance criteria
1. `fibonacci` can be imported from `src/index.ts`, takes one `number` and returns a `number` (not a `bigint`).
2. `fibonacci(0)` returns `0`, `fibonacci(1)` returns `1`, `fibonacci(2)` returns `1` and `fibonacci(10)` returns `55`.
3. `fibonacci(77)` returns `5527939700884757` and `fibonacci(78)` returns `8944394323791464`.
4. For every integer `n` from 2 to 78, `fibonacci(n)` equals `fibonacci(n - 1) + fibonacci(n - 2)`, and `Number.isSafeInteger(fibonacci(n))` is `true`.
5. `fibonacci(-1)` throws a `RangeError`.
6. `fibonacci(2.5)`, `fibonacci(NaN)`, `fibonacci(Infinity)` and `fibonacci(-Infinity)` each throw a `RangeError`.
7. `fibonacci(79)` throws a `RangeError`.
8. The message of each of these errors contains `0`, `78` and the received value: `fibonacci(-1)` throws exactly `n must be an integer from 0 to 78, got -1`, and `fibonacci(2.5)` ends with `got 2.5`.
9. The function is in its own file, `src/fibonacci.ts`, and its tests are in `test/fibonacci.test.ts`, as `README.md:18` requires. The tests cover criteria 2 to 8.
10. The table at `README.md:11-16` has a row for `fibonacci(n)` that mentions the accepted range, 0 to 78.
11. `package.json` and `pnpm-lock.yaml` are unchanged, and `corepack pnpm typecheck` and `corepack pnpm test` pass.

## Assumptions
- The issue asks for "a clear message" without giving it; the wording in criterion 8 follows the one in `src/truncate.ts:3`.
- One message serves all the refused values, since it states the whole rule.
- `NaN` and the infinities count as "not an integer", as in `src/truncate.ts:3`.
- The parameter is typed `number`; there is no conversion of strings or other types, as for `max` in `src/truncate.ts:2`.
- The function belongs in this library although `README.md:3` speaks of text helpers, because the owner asked for it. That sentence stays as it is.

## Out of scope
- Positions above 78, through `bigint` or approximate results.
- Negative positions (the "negafibonacci" extension).
- A function that returns the whole sequence, or an exported constant for the limit.
- Any change to the existing functions.
