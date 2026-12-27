## Summary
- `parseDuration(text)` turns a duration made of hours, minutes and seconds into a whole number of seconds: `1h 30m 15s` gives `5415`.
- A final number without a unit counts as minutes only when it directly follows the hours: `1h30` gives `5400`, while `90`, `5m30` and `1h30m15` are refused.
- Case and spaces around numbers and units are ignored, and values above 59 are accepted: `90m` gives `5400`.
- Units must go from largest to smallest, each at most once: `30m 1h` and `1h 2h` throw an error.
- Empty texts, unknown units, negative numbers, decimals and any other malformed text throw an error whose message names the problem or quotes the text.

## Need
Users of this text helper library need to turn a duration typed by a person into a number of seconds they can compute with. The library has no such function today (`src/index.ts:1-3`). Invalid text must be refused with a clear message, never turned into a wrong number.

## Acceptance criteria
Function, imported from `src/index.ts`, with the signature `parseDuration(text: string): number`.

Accepted texts:

1. `"2h"` returns `7200`, `"45m"` returns `2700` and `"30s"` returns `30`.
2. `"1h30m"` returns `5400`, `"1h 30m 15s"` returns `5415` and `"1h15s"` returns `3615`: a unit can be skipped.
3. `"1h30"` and `"1h 30"` return `5400`, and `"1h05"` returns `3900`.
4. `"1H 30M 15S"`, `"  1h   30m 15s  "`, `"1 h 30 m 15 s"` and `"1h\t30m\n15s"` return the same value as their compact lowercase form (`5415`).
5. `"90m"` returns `5400`, `"1h90"` returns `9000` and `"100s"` returns `100`.
6. `"0s"` and `"0h0m0s"` return `0`.

Refused texts. Each call throws an `Error` (or a subclass), and never returns a value such as `NaN`:

7. `""` and `"   "`: the message contains the word `empty`.
8. `"5d"`, `"5min"` and `"1h 5x"`: the message contains the unknown unit (`d`, `min`, `x`) in double quotes, for example `"min"`.
9. `"-5m"`, `"- 5m"`, `"1h -30m"` and `"-5"`: the message contains the word `negative`.
10. `"30m 1h"`, `"15s 1m"`, `"1h 2h"` and `"5m 5m"` (wrong order or repeated unit): the message contains the received text.
11. `"90"`, `"5m30"`, `"1h30m15"` and `"1h30 15s"` (number without a unit where it is not allowed): the message contains the received text.
12. `"1.5h"`, `"1,5h"`, `"h"`, `"h30"`, `"1h, 30m"` and `"1 0m"` (malformed text): the message contains the received text.
13. `"9007199254740991s"` returns `9007199254740991`, and `"9007199254740992s"` throws an error whose message contains the received text: a total above `Number.MAX_SAFE_INTEGER` is refused.

Project:

14. The function is in its own file, `src/parseDuration.ts`, and is exported from `src/index.ts`, as `README.md:17` requires.
15. `test/parseDuration.test.ts` covers criteria 1 to 13.
16. The function table in `README.md:11` has a row for `parseDuration(text)`.
17. `corepack pnpm test` and `corepack pnpm typecheck` pass.

## Assumptions
- A number alone (`90`) is refused, because it could mean minutes or seconds.
- `5m30` is refused: the issue defines a missing unit only after hours.
- Breaking the order or repeating a unit throws. The issue states the rule but does not list it among the error cases.
- Values above 59 are accepted, because the issue sets no limit and their meaning is clear.
- Decimals are refused, because the issue shows only whole numbers.
- "Extra spaces" means any whitespace before, after or between numbers and units, but not inside a number: `1 0m` is not `10m`.
- Any minus sign placed before a number makes it negative, so `1h-30m` is refused and not read as a separator.
- The exact wording and the error class are free beyond the criteria above. When a text has several faults, any one of them may be reported.
- `text` is always a string, as the type says; there is no runtime type check, like `slugify` (`src/slugify.ts:2`).

## Out of scope
- Other units (days, weeks, milliseconds) and long names such as `min` or `hours`.
- Other formats, such as `01:30:00` or ISO 8601 (`PT1H30M`).
- The reverse function, from seconds to text, and options such as a default unit.
- Any change to `greet`, `slugify` or `truncate`, and any new dependency.
