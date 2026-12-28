/**
 * Every right that exists: what is not listed here is refused.
 * Keep a `Map` of `Set`s: unlike an object, they compare names exactly, without
 * converting them, and never find inherited names such as `constructor`.
 */
const ACTIONS_BY_ROLE: ReadonlyMap<string, ReadonlySet<string>> = new Map([
  ["owner", new Set(["read", "write", "delete", "manage-members"])],
  ["editor", new Set(["read", "write"])],
  ["viewer", new Set(["read"])],
]);

/** Tells whether a role may do an action. An unknown role or action is refused, never an error. */
export function can(role: string, action: string): boolean {
  return ACTIONS_BY_ROLE.get(role)?.has(action) ?? false;
}
