## Summary
- `test/fibonacci.test.ts` gains exactly 3 tests, one each for the wrong-type values `"5"`, `null` and `undefined`.
- Each test checks that `fibonacci` throws its existing `RangeError`, including the message that names the refused value.
- `src/fibonacci.ts` does not change: it already refuses anything that is not an integer from 0 to 78.
- The existing tests stay as they are, and no other source, test or configuration file changes.

## Need
The project owner wants the refusal of wrong-type parameters protected by tests. TypeScript excludes these values for typed callers, but untyped callers can still pass them, and `test/fibonacci.test.ts:24` only covers invalid numbers.

## Acceptance criteria
1. A test checks that calling `fibonacci` with the string `"5"` throws a `RangeError` with the message `n must be an integer from 0 to 78, got 5`.
2. A test checks that calling `fibonacci` with `null` throws a `RangeError` with the message `n must be an integer from 0 to 78, got null`.
3. A test checks that calling `fibonacci` with an explicit `undefined` throws a `RangeError` with the message `n must be an integer from 0 to 78, got undefined`.
4. The test run reports 7 passing tests for `test/fibonacci.test.ts`: the 4 existing ones, unchanged, and 3 new ones, each with a name that identifies its value.
5. `pnpm run typecheck` and `pnpm run test` both succeed.
6. Apart from the documents okala commits under `docs/specs/issue-30/`, the diff touches only `test/fibonacci.test.ts`.

## Assumptions
- The message is checked as well as the error type, as `test/fibonacci.test.ts:26` already does. The expected texts come from `src/fibonacci.ts:7`.
- The string appears without quotes in the message (`got 5`), because `src/fibonacci.ts:7` uses `String(n)`. The test records this behaviour as it is.
- "3 tests" means 3 tests reported separately, so that a failure names the value concerned. One test looping over the 3 values does not meet the need; a parameterised test reported as 3 does.
- The strict type check covers `test` (`tsconfig.json:11`), so the wrong-type values must be passed in a way it accepts, inside the test file only.

## Out of scope
- Changing the function, its signature or its error message, for example to quote strings or throw a `TypeError`.
- Testing other wrong types, such as booleans, objects, arrays, `BigInt` values or a call without an argument.
- Rewriting or regrouping the existing tests.
