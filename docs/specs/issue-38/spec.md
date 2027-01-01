## Summary
- A new function `chunk(items, size)` splits an array into arrays of `size` items, in the same order, and the last one may be shorter: `chunk([1, 2, 3, 4, 5], 2)` gives `[[1, 2], [3, 4], [5]]`.
- `chunk([], 3)` gives `[]`, and a `size` larger than the array gives one array holding every item.
- It throws a `RangeError` when `size` is not a whole number of 1 or more: `0`, `-1`, `1.5`, `NaN` and `Infinity` are all refused.
- `items` is never changed, and the result shares no array with it.
- The function lives in `src/chunk.ts`, is exported from `src/index.ts`, is tested in `test/chunk.test.ts` and gets a row in the `README.md` table.

## Need
The project owner wants an array chunking helper in the library. No `chunk` exists today (`src/index.ts:1-12`). The issue gives the behaviour and the error cases; this spec settles the type, `Infinity` and the README row.

## Acceptance criteria
1. `chunk` can be imported from `src/index.ts`. It is generic, `chunk<T>(items: readonly T[], size: number): T[][]`, so `chunk(["a", "b"], 1)` is typed `string[][]`.
2. `chunk([1, 2, 3, 4], 2)` returns `[[1, 2], [3, 4]]`.
3. `chunk([1, 2, 3, 4, 5], 2)` returns `[[1, 2], [3, 4], [5]]`.
4. `chunk([1, 2], 5)` returns `[[1, 2]]`.
5. `chunk([1, 2, 3], 3)` returns `[[1, 2, 3]]`, and `chunk([1, 2, 3], 1)` returns `[[1], [2], [3]]`.
6. `chunk([], 3)` returns `[]`.
7. After `const items = [1, 2, 3]; const result = chunk(items, 3);`, `items` still equals `[1, 2, 3]` and `result[0] !== items` (a new array is returned even when there is only one chunk).
8. `chunk([1, 2], 0)`, `chunk([1, 2], -1)`, `chunk([1, 2], 1.5)`, `chunk([1, 2], NaN)` and `chunk([1, 2], Infinity)` each throw a `RangeError`.
9. `chunk([], 0)` also throws a `RangeError`: `size` is checked even when `items` is empty.
10. The `RangeError` message names the wrong value, like `src/clamp.ts:3`. A test checks only the error type.
11. The function is in its own file, `src/chunk.ts`. Its export line in `src/index.ts` sits right after the `can` line. `test/chunk.test.ts` covers criteria 2 to 9.
12. The `README.md` function table (`README.md:11-24`) has a row for `chunk(items, size)`, placed right after the `can` row, with one example.
13. `.okala/checks.sh` passes, the existing tests are unchanged, and `package.json` gains no dependency.

## Assumptions
- `Infinity` is refused: it is not a whole number (`Number.isInteger(Infinity)` is `false`), which matches the issue's wording "a whole number of 1 or more".
- The parameter type is `readonly T[]` so callers can pass read-only arrays; the issue names no type.
- Chunks are new arrays even when `size` is at least the length of `items`, so that changing the result never changes `items`.
- The README row is added because every function in `src/` has one (`README.md:13-24`) and earlier specs asked for it (`docs/specs/issue-36/spec.md:23`).
- The `can`/`chunk` placement follows alphabetical order between `can` and `fibonacci`; the existing `clamp` line stays first, as today in `src/index.ts:1`.

## Out of scope
- Run-time checks that `items` is an array or `size` is a number: the TypeScript signature covers them.
- Special handling of sparse arrays (holes), strings or other iterables.
- Options such as padding the last chunk or dropping it when short.
- Reordering the existing lines of `src/index.ts` or `README.md`.
