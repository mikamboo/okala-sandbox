## Summary
- `formatBytes(bytes)` writes a file size with the unit `B`, `kB`, `MB` or `GB`, each 1000 times the previous one: `formatBytes(1500)` gives `1.5 kB`.
- The number has at most one decimal and never ends in `.0`; an exact half rounds up, so `1250` gives `1.3 kB`.
- A size that rounds up to 1000 moves to the next unit (`999999` gives `1 MB`), except in `GB`, the last unit (`5000000000000` gives `5000 GB`).
- A negative or non-integer value throws a `RangeError` that names the value received.

## Need
The owner wants this library of text helpers to write file sizes in a form people can read. No function exported by `src/index.ts:1-7` does it.

## Acceptance criteria
1. `formatBytes` is a named export of `src/index.ts`, takes one `number` and returns a `string`. It lives in its own file, `src/formatBytes.ts`.
2. These calls return exactly the result shown, with one ordinary space (U+0020) before the unit:

   | Case | Call | Result |
   |---|---|---|
   | Zero | `formatBytes(0)` | `"0 B"` |
   | One byte | `formatBytes(1)` | `"1 B"` |
   | Last size in `B` | `formatBytes(999)` | `"999 B"` |
   | First size in `kB` | `formatBytes(1000)` | `"1 kB"` |
   | One decimal | `formatBytes(1500)` | `"1.5 kB"` |
   | First size in `MB` | `formatBytes(1000000)` | `"1 MB"` |
   | No `.0` | `formatBytes(2000000)` | `"2 MB"` |
   | First size in `GB` | `formatBytes(1000000000)` | `"1 GB"` |
   | Above `GB` | `formatBytes(5000000000000)` | `"5000 GB"` |

3. The number is rounded to the nearest tenth of its unit, and an exact half rounds up:

   | Case | Call | Result |
   |---|---|---|
   | Rounds down to a whole number | `formatBytes(1049)` | `"1 kB"` |
   | Exact half | `formatBytes(1050)` | `"1.1 kB"` |
   | Exact half | `formatBytes(1150)` | `"1.2 kB"` |
   | Exact half | `formatBytes(1250)` | `"1.3 kB"` |
   | Rounds up to a whole number | `formatBytes(1999)` | `"2 kB"` |

4. A size that rounds up to 1000 uses the next unit, when there is one:

   | Case | Call | Result |
   |---|---|---|
   | Just below the switch to `MB` | `formatBytes(999949)` | `"999.9 kB"` |
   | Switch to `MB` | `formatBytes(999950)` | `"1 MB"` |
   | Example of the issue | `formatBytes(999999)` | `"1 MB"` |
   | Just below the switch to `GB` | `formatBytes(999949999)` | `"999.9 MB"` |
   | Switch to `GB` | `formatBytes(999950000)` | `"1 GB"` |
   | No unit after `GB` | `formatBytes(999999999999)` | `"1000 GB"` |

5. `formatBytes(Number.MAX_SAFE_INTEGER)` returns `"9007199.3 GB"`.
6. `formatBytes` throws a `RangeError` for each of `-1`, `-1.5`, `1.5`, `NaN`, `Infinity` and `-Infinity`. The message is `bytes must be an integer of 0 or more, got <value>`, for example `bytes must be an integer of 0 or more, got -1`.
7. `test/formatBytes.test.ts` covers criteria 2 to 6 and imports the function from `src/index.ts`.
8. The function table of `README.md` has a row for `formatBytes(bytes)`, between `fibonacci` and `greet`, with one example.
9. `package.json` and `pnpm-lock.yaml` are unchanged, and `.okala/checks.sh` exits with 0.

## Assumptions
- An exact half rounds up, because the issue only says "rounded" and this is the usual rule. The half is judged on the exact number of bytes, not on a decimal approximation of it, hence `1150` in criterion 3.
- The decimal separator is a point and thousands are not grouped, whatever the machine's language, as in the issue's `1.5 kB` and `5000 GB`.
- An integer above `Number.MAX_SAFE_INTEGER` is accepted, because the issue only refuses negative and non-integer values. Its exact text is not guaranteed, since JavaScript no longer represents such numbers exactly.
- `-0` is not negative and gives `0 B`.
- The error message follows the form of `src/toRoman.ts:24` and `src/fibonacci.ts:7`.
- The README row goes between `fibonacci` and `greet` because the table at `README.md:11` is in alphabetical order.

## Out of scope
- Units above `GB`, and binary units (`KiB`, 1024).
- Options for the number of decimals, the language or the separator.
- Reading a formatted size back into a number of bytes.
- `bigint` sizes, and a dedicated error for arguments that are not numbers.
