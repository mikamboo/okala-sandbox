## Summary
- A new file `src/can.ts` holds a private `Map` from each role to the `Set` of its actions, and `can` is a single lookup in it.
- `Map` and `Set` compare without converting values and never read the object prototype, so `__proto__`, `Owner` and `["owner"]` are all refused by the same lookup, without special cases.
- A missing role ends in `?? false`: the only way to get `true` is an exact role and an exact action listed in the table.
- `test/can.test.ts` checks the 12 known pairs and every refusal in the spec, through `src/index.ts`.
- No new dependency, no protected path, and about 100 changed lines, below the limit of 400.

## Changes
| File | Change |
|---|---|
| `src/can.ts` | New. A private constant `ACTIONS_BY_ROLE` and `export function can(role: string, action: string): boolean`, each with a short doc comment as in the other files |
| `src/index.ts` | `export { can } from "./can.js";` as the first line, in alphabetical order |
| `test/can.test.ts` | New. See "Tests" |
| `README.md` | New row for `can(role, action)` before `fibonacci` (`README.md:13`): names the three roles, says anything unknown is refused, and gives one example, `can("editor", "delete")` gives `false` |

## Decisions
- **Table**: `ACTIONS_BY_ROLE` is a `ReadonlyMap<string, ReadonlySet<string>>`, built with `new Map([...])` and one `new Set([...])` per role. It follows `SECONDS_PER_UNIT` in `src/parseDuration.ts:1`. The read-only types stop accidental changes inside the module.
  - Rejected: a plain object indexed by role. It finds `constructor` and `__proto__` through the prototype, converts `["owner"]` to `"owner"`, and depends on an `Object.hasOwn` guard that a later edit could lose.
  - Rejected: a `switch` or chained comparisons. Equally safe, but the rights are harder to compare with the issue at a glance.
- **All rights written out**: `owner` lists its four actions. No "owner may do everything" shortcut, which would grant unknown actions (criterion 4), and no inheritance between roles.
- **Body**: `return ACTIONS_BY_ROLE.get(role)?.has(action) ?? false;`. `has` returns a boolean and `??` covers the unknown role, so the result is always `true` or `false`.
- **No `typeof` guard, no `try`/`catch`**: `Map.get` and `Set.has` accept any value, never call its `toString`, and do not throw. A guard would be dead code. No trimming or case change either.
- **Comment**: say in `src/can.ts` why the table is a `Map` of `Set`s (exact comparison, no prototype), so that nobody simplifies it to an object.

## Tests
All in `test/can.test.ts`, with plain `it` blocks and loops as in `test/parseDuration.test.ts`. Every assertion uses `toBe(true)` or `toBe(false)`, which proves criterion 9.

| Test | Criteria |
|---|---|
| The 12 pairs, each with its expected result written by hand, not computed from a rule | 2 |
| `"admin"` and `""` as the role with the 4 actions | 3 |
| `"publish"` and `""` as the action with the 3 roles | 4 |
| The 6 inherited names as the role, as the action, and as both | 5 |
| The spec's variants of `owner` with `"read"`, and of the actions with `"owner"` | 6 |
| Values that are not strings, on each side, plus `["owner"]` and `["read"]` | 7 |
| `Object.prototype.admin` holding `["read"]` | 8 |

Points of attention for the builder:
- Keep the inherited names in arrays, not as keys of an object literal: `{ "__proto__": ... }` sets the prototype and the case silently disappears.
- Type the non-string values as `unknown[]` and pass them with `as string`. Do not put them in a template string or a test title: a `Symbol`, `Object.create(null)` and the throwing `toString` would make the test itself fail. Use the index in the list as the assertion message.
- For criterion 8, set the property with `Object.assign(Object.prototype, { admin: ["read"] })`, call `can` inside `try`, and remove the property in `finally` with `Reflect.deleteProperty(Object.prototype, "admin")`. Store the result and call `expect` after the `finally`, so vitest never runs with a modified prototype.

Criteria 1, 10, 12 and 13 need no test: the import and `tsc` prove the export and its signature, and the diff and `.okala/checks.sh` show the rest.

## Risks
- **A wrong `true` gives access directly.** The table is the only place where a right is granted; the reviewer should compare it, and the 12 expected results, with the issue.
- **Typing error by the caller**: `can("owner", "manage_members")` compiles and returns `false`. This fails on the safe side; the spec chose `string` parameters.
- **Compatibility**: the change only adds an export. There is no stored data, no shared state that changes, and no concurrent use to consider. Reverting the commit is a full way back until applications call `can`.
