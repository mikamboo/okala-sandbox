## Summary
- `toRoman(n)` writes a whole number from 1 to 3999 in uppercase Roman numerals: `toRoman(2026)` gives `MMXXVI`.
- Fours and nines use the subtractive form: `4` gives `IV`, not `IIII`, and `3999` gives `MMMCMXCIX`.
- Any other input throws a `RangeError` that states the accepted range and the value received, for example `n must be an integer from 1 to 3999, got 0`.
- The function is exported from `src/index.ts`, tested in `test/` and listed in the `README.md` table, with no new dependency.

## Need
The owner wants this library of text helpers to write whole numbers in Roman numerals. No existing function does it. Callers need a clear error, not a wrong numeral, for numbers that the standard notation cannot write.

## Acceptance criteria
1. `toRoman` is a named export of `src/index.ts`, takes one `number` and returns a `string`. It lives in its own file, `src/toRoman.ts`.
2. These calls return exactly:

   | Call | Result |
   |---|---|
   | `toRoman(1)` | `I` |
   | `toRoman(4)` | `IV` |
   | `toRoman(9)` | `IX` |
   | `toRoman(2026)` | `MMXXVI` |
   | `toRoman(3999)` | `MMMCMXCIX` |

3. Each symbol and each subtractive pair is correct: `5` gives `V`, `10` gives `X`, `40` gives `XL`, `50` gives `L`, `90` gives `XC`, `100` gives `C`, `400` gives `CD`, `500` gives `D`, `900` gives `CM`, `1000` gives `M`.
4. The longest result is correct: `toRoman(3888)` returns `MMMDCCCLXXXVIII`.
5. For every integer from 1 to 3999, the result is not empty and contains only the letters `I`, `V`, `X`, `L`, `C`, `D` and `M`, in uppercase.
6. `toRoman(n)` throws a `RangeError` for each of `0`, `-1`, `4000`, `2.5`, `NaN`, `Infinity` and `-Infinity`.
7. The message of that error is exactly `n must be an integer from 1 to 3999, got <value>`, where `<value>` is `String(n)`: `toRoman(4000)` gives `n must be an integer from 1 to 3999, got 4000`.
8. `test/toRoman.test.ts` covers criteria 2 to 7 and imports the function from `src/index.ts`.
9. The function table of `README.md` has a row for `toRoman(n)`, between `slugify` and `truncate`, that gives the accepted range and one example.
10. `package.json` and `pnpm-lock.yaml` are unchanged, and `.okala/checks.sh` exits with 0.

## Assumptions
- The issue asks only for "a clear message". The exact wording follows the existing one in `src/fibonacci.ts:7`.
- One message serves all invalid inputs, as in `src/fibonacci.ts:6`, instead of one per cause.
- `2.0` is accepted, because JavaScript does not distinguish it from `2`.
- The README row goes between `slugify` and `truncate` because the table at `README.md:11` is in alphabetical order.

## Out of scope
- Reading Roman numerals back into numbers.
- Lowercase output, or an option for it.
- Zero, negative numbers and numbers above 3999, including overline notation.
- Accepting numbers written as text, such as `"12"`.
