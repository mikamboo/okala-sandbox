## Summary
- `slugify(text)` turns a title into a URL part made only of `a-z`, `0-9` and single hyphens, with no hyphen at the start or the end.
- Accents are removed but their letter is kept: `Été à Libreville` gives `ete-a-libreville`.
- Every run of other characters (spaces, punctuation, apostrophes, emoji, underscores) becomes one hyphen: `L'été` gives `l-ete`.
- The French ligatures `œ` and `æ` become `oe` and `ae`, a choice the issue does not mention: `Cœur` gives `coeur`, not `c-ur`.
- A text without any usable character gives an empty string, never an error.

## Need
Users of this text helper library need to build a readable URL part from a title, including French titles with accents. The library has no such function today: `src/index.ts:1` exports only `greet` and `truncate`.

## Acceptance criteria
Function, imported from `src/index.ts`, with the signature `slugify(text: string): string`:

1. `slugify("Été à Libreville")` returns `"ete-a-libreville"`.
2. `slugify("Top 10 Tips")` returns `"top-10-tips"`: uppercase is lowered and digits are kept.
3. `slugify("Hello,  World -- again")` returns `"hello-world-again"`: a run of unusable characters, existing hyphens included, gives one hyphen.
4. `slugify("L'été")` returns `"l-ete"` and `slugify("snake_case")` returns `"snake-case"`.
5. `slugify("  --Hello!-- ")` returns `"hello"`.
6. `slugify("e\u0301te\u0301")` (accents written as separate combining characters) returns `"ete"`, the same as `slugify("\u00e9t\u00e9")`.
7. `slugify("Cœur")` returns `"coeur"`, `slugify("Œuvre")` returns `"oeuvre"` and `slugify("Ex æquo")` returns `"ex-aequo"`.
8. `slugify("")`, `slugify("   ")`, `slugify("!!!")`, `slugify("---")` and `slugify("日本語")` each return `""`.
9. `slugify("ete-a-libreville")` returns `"ete-a-libreville"`: a valid slug is unchanged.

Project:

10. The function is in its own file, `src/slugify.ts`, and is exported from `src/index.ts`, as `README.md:16` requires.
11. `test/slugify.test.ts` covers criteria 1 to 9.
12. The function table in `README.md:11` has a row for `slugify(text)`.
13. `corepack pnpm test` and `corepack pnpm typecheck` pass.

## Assumptions
- `œ` and `æ` are spelled out because the issue's example is French, where words such as `cœur` would otherwise be split in two.
- Any other character that is not `a-z` or `0-9` once lowercased and stripped of its accents acts as a separator. This includes `ß`, `ø`, `ł` and non-Latin letters: `slugify("Straße")` returns `"stra-e"`.
- An apostrophe is a separator like any other punctuation, so `Don't` gives `don-t`.
- The result has no maximum length, because the issue sets none.
- `text` is always a string, as the type says; there is no runtime check, like `greet` (`src/greet.ts:2`).

## Out of scope
- Transliteration of other letters or alphabets (`ß` to `ss`, `ø` to `o`, Cyrillic, Chinese).
- Words for symbols, such as `&` to `and`.
- Uniqueness of slugs, a maximum length, and options such as another separator.
- Any change to `greet` or `truncate`, and any new dependency.
