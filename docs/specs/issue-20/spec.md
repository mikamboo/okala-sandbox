## Summary
- `initials(name)` returns the first letter of each word in uppercase, without dots or spaces: `initials("Ada Lovelace")` gives `AL`.
- Only whitespace separates words, so a hyphen does not start a new one: `Jean-Paul Sartre` gives `JS`.
- Accents are kept, however they are encoded: `Élodie Durand` gives `ÉD`.
- Punctuation and digits before the first letter are skipped, and a word without any letter adds nothing: `(Ada) 42` gives `A`.
- A name without any word gives an empty string, never an error.

## Need
The owner wants this library of text helpers to give the initials of a person's name. No existing function does it, and `slugify` cannot serve as a base because it removes accents (`src/slugify.ts:5-6`).

## Acceptance criteria
1. `initials` is a named export of `src/index.ts`, takes one `string` and returns a `string`. It lives in its own file, `src/initials.ts`.
2. These calls return exactly the result shown (escapes are JavaScript string escapes):

   | Case | Call | Result |
   |---|---|---|
   | Two words | `initials("Ada Lovelace")` | `"AL"` |
   | One lowercase word | `initials("ada")` | `"A"` |
   | More than two words | `initials("ada king lovelace")` | `"AKL"` |
   | Hyphen | `initials("Jean-Paul Sartre")` | `"JS"` |
   | Apostrophe | `initials("Conan O'Brien")` | `"CO"` |
   | Extra whitespace | `initials("  Ada \t\r\n  Lovelace\n")` | `"AL"` |
   | Tab only | `initials("Ada\tLovelace")` | `"AL"` |
   | Line break only | `initials("Ada\nLovelace")` | `"AL"` |

3. Accents are kept, and both encodings give the same precomposed result: `initials("\u00c9lodie Durand")`, `initials("\u00e9lodie durand")` and `initials("E\u0301lodie Durand")` all return `"\u00c9D"`.
4. An accent that has no precomposed form stays with its letter: `initials("m\u0302ario")` returns `"M\u0302"`.
5. Characters before the first letter of a word are skipped: `initials("(Ada) \"Lovelace\"")` returns `"AL"`.
6. A word without any letter adds nothing: `initials("Ada - Lovelace 42")` returns `"AL"`.
7. A letter stored as two UTF-16 units is returned whole: `initials("\u{20BB7}田")` returns `"\u{20BB7}"`.
8. `initials("")`, `initials("   ")`, `initials("\t\n")` and `initials("42 !!!")` return `""`.
9. `test/initials.test.ts` covers criteria 2 to 8 and imports the function from `src/index.ts`.
10. The function table of `README.md` has a row for `initials(name)`, between `greet` and `parseDuration`, with one example.
11. `package.json` and `pnpm-lock.yaml` are unchanged, and `.okala/checks.sh` exits with 0.

## Assumptions
- "First letter" is read literally: a letter of any alphabet, not a digit or a symbol. So `42` gives nothing, and `2nd` gives `N`.
- Both encodings of an accent give the same result, as `test/slugify.test.ts:25` already requires for `slugify`.
- Any whitespace JavaScript recognises separates words, the non-breaking space included, consistent with the `trim()` of `src/greet.ts:3`.
- Uppercase follows the standard JavaScript rules, independent of the machine's language. A letter whose uppercase is two letters gives both: `ß` gives `SS`.
- The README row goes between `greet` and `parseDuration` because the table at `README.md:11` is in alphabetical order.

## Out of scope
- A maximum number of initials, or keeping only the first and last.
- Dots, spaces or any other separator between initials, or an option for them.
- Special treatment of particles (`de`, `van`) and titles (`Dr`): they count as words.
- Splitting names written without spaces, such as Chinese or Japanese ones.
- Checking at run time that the argument is a string.
