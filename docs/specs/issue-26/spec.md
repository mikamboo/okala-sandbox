## Summary
- `test/greet.test.ts` gains a test that spaces inside the name are kept: `Ada Lovelace` gives `Hello, Ada Lovelace!`.
- It also gains tests that tabs and line breaks around the name are removed, and that a name made only of them gives `Hello, everyone!`.
- `src/greet.ts` already behaves this way and does not change; the new tests pass against it as it is.

## Need
The project owner wants two existing behaviours of `greet` protected against regressions. Today `test/greet.test.ts:4` and `test/greet.test.ts:8` only cover plain spaces around the name and a name made only of plain spaces.

## Acceptance criteria
1. `test/greet.test.ts` asserts that `greet("Ada Lovelace")` returns exactly `Hello, Ada Lovelace!`.
2. It asserts that `greet` returns exactly `Hello, Ada!` for a name with at least one tab and one line break on each side, such as `"\t\nAda\n\t"`.
3. It asserts that `greet` returns exactly `Hello, everyone!` for a name made only of tabs and line breaks, with at least one of each, such as `"\t\n"`.
4. The two existing tests are still present and unchanged.
5. Apart from the spec that okala commits under `docs/specs/`, `test/greet.test.ts` is the only file changed.
6. `.okala/checks.sh` exits 0.

## Assumptions
- "Line breaks" means `\n`; also testing `\r\n` is allowed but not required.
- How the assertions are grouped into `it` blocks, and their titles, are left to the builder.
- "Change no other file" does not forbid the spec file, which okala adds itself.

## Out of scope
- Any change to `greet`, including collapsing repeated spaces inside a name.
- Tests for tabs or line breaks inside a name, which the issue does not mention.
