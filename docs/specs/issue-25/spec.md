## Summary
- `can(role, action)` returns `true` when the role may do the action and `false` in every other case; it never throws.
- `owner` may `read`, `write`, `delete` and `manage-members`; `editor` may `read` and `write`; `viewer` may only `read`.
- Only the exact names count: `Owner`, ` owner` and `Read` are refused, and so are names that every JavaScript object carries, such as `constructor` or `__proto__`.
- A value that is not a string is refused too, even one that converts to a valid name, such as `["owner"]`.
- The roles and their rights are fixed in the code: applications cannot add or change them.

## Need
The owner wants applications to ask one function whether a user may do something. They will rely on it as their only access control, so a wrong `true` gives access directly and any doubt must end in a refusal. No function exported by `src/index.ts:1-8` does this.

## Acceptance criteria
1. `can` is a named export of `src/index.ts`, declared as `can(role: string, action: string): boolean`. It lives in its own file, `src/can.ts`.
2. The 12 pairs of a known role and a known action return exactly:

   | Role | `read` | `write` | `delete` | `manage-members` |
   |---|---|---|---|---|
   | `owner` | `true` | `true` | `true` | `true` |
   | `editor` | `true` | `true` | `false` | `false` |
   | `viewer` | `true` | `false` | `false` | `false` |

3. An unknown role returns `false` with each of the 4 actions. Checked with `"admin"` and `""`.
4. An unknown action returns `false` with each of the 3 roles, `owner` included. Checked with `"publish"` and `""`.
5. Each of `"constructor"`, `"__proto__"`, `"prototype"`, `"toString"`, `"valueOf"` and `"hasOwnProperty"` returns `false`:
   - as the role, with each of the 4 actions;
   - as the action, with each of the 3 roles;
   - as both the role and the action.
6. Names are compared exactly, without changing case or removing spaces:
   - `"Owner"`, `"OWNER"`, `" owner"`, `"owner "` and `"owner\n"` as the role return `false` with `"read"`;
   - `"Read"`, `"READ"`, `" read"`, `"read "`, `"manage_members"` and `"manage"` as the action return `false` with `"owner"`.
7. A value that is not a string returns `false` and does not throw. Checked with `undefined`, `null`, `0`, `true`, `{}`, `Symbol("owner")`, `Object.create(null)` and an object whose `toString` throws, each as the role with `"read"` and as the action with `"owner"`. Also checked with `can(["owner"], "read")` and `can("owner", ["read"])`.
8. Properties added to `Object.prototype` grant nothing: while `Object.prototype.admin` holds `["read"]`, `can("admin", "read")` returns `false`. The test removes the property afterwards, even when it fails.
9. Every result is the boolean `true` or `false`, checked with `toBe`, never another truthy or falsy value.
10. `can` is the only new export of `src/index.ts`: the table of rights is not exported, from there or from `src/can.ts`.
11. `test/can.test.ts` covers criteria 2 to 9 and imports the function from `src/index.ts`.
12. The function table of `README.md` has a row for `can(role, action)`, before `fibonacci`, with one example. The row names the three roles and says that anything unknown is refused.
13. `package.json` and `pnpm-lock.yaml` are unchanged, and `.okala/checks.sh` exits with 0.

## Assumptions
- The parameters are typed `string`, not a list of the allowed names, because the issue expects unknown names to reach the function and be refused.
- The issue does not mention values that are not strings. They are refused because roles can come from data that TypeScript does not check, and the issue asks for a function that never throws.
- `can` only judges the role it is given. Finding the real role of the user, from a trusted source, is up to the application.
- A refusal gives no reason and writes no log, because the issue only asks for `false`.
- The README row goes first because the table at `README.md:11` is in alphabetical order.
- The description at `README.md:3` ("text helpers", "nothing here ships anywhere") stays as it is, because the issue does not ask to change it.

## Out of scope
- Roles or actions other than those listed, and any way to configure them.
- Several roles for one user, and rights on a particular item, such as "its author may delete it".
- Exported types or lists for the roles and actions.
- A variant that throws when access is refused.
- Protection against code in the same process that replaces JavaScript's built-in methods.
