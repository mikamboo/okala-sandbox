import { expect, it } from "vitest";
import { can } from "../src/index.js";

const ROLES = ["owner", "editor", "viewer"];
const ACTIONS = ["read", "write", "delete", "manage-members"];

it.each([
  ["owner", "read", true],
  ["owner", "write", true],
  ["owner", "delete", true],
  ["owner", "manage-members", true],
  ["editor", "read", true],
  ["editor", "write", true],
  ["editor", "delete", false],
  ["editor", "manage-members", false],
  ["viewer", "read", true],
  ["viewer", "write", false],
  ["viewer", "delete", false],
  ["viewer", "manage-members", false],
])("decides whether %s may %s: %s", (role, action, allowed) => {
  expect(can(role, action)).toBe(allowed);
});

it("refuses an unknown role", () => {
  for (const role of ["admin", ""]) {
    for (const action of ACTIONS) {
      expect(can(role, action), `"${role}" ${action}`).toBe(false);
    }
  }
});

it("refuses an unknown action, even to the owner", () => {
  for (const action of ["publish", ""]) {
    for (const role of ROLES) {
      expect(can(role, action), `${role} "${action}"`).toBe(false);
    }
  }
});

it("refuses the names that every object inherits", () => {
  const inherited = ["constructor", "__proto__", "prototype", "toString", "valueOf", "hasOwnProperty"];
  for (const name of inherited) {
    for (const action of ACTIONS) {
      expect(can(name, action), `${name} ${action}`).toBe(false);
    }
    for (const role of ROLES) {
      expect(can(role, name), `${role} ${name}`).toBe(false);
    }
    expect(can(name, name), `${name} ${name}`).toBe(false);
  }
});

it("compares names exactly", () => {
  for (const role of ["Owner", "OWNER", " owner", "owner ", "owner\n"]) {
    expect(can(role, "read"), JSON.stringify(role)).toBe(false);
  }
  for (const action of ["Read", "READ", " read", "read ", "manage_members", "manage"]) {
    expect(can("owner", action), JSON.stringify(action)).toBe(false);
  }
});

it("refuses a value that is not a string, without throwing", () => {
  const throwing = {
    toString() {
      throw new Error("must not be called");
    },
  };
  const values: unknown[] = [undefined, null, 0, true, {}, Symbol("owner"), Object.create(null), throwing];
  // Some of these values cannot be written as text: name them by their index.
  for (const [index, value] of values.entries()) {
    expect(can(value as string, "read"), `role ${index}`).toBe(false);
    expect(can("owner", value as string), `action ${index}`).toBe(false);
  }
});

it("refuses an array that converts to a valid name", () => {
  const role: unknown = ["owner"];
  const action: unknown = ["read"];
  expect(can(role as string, "read")).toBe(false);
  expect(can("owner", action as string)).toBe(false);
});

it("grants nothing from a property added to Object.prototype", () => {
  let allowed: boolean;
  Object.assign(Object.prototype, { admin: ["read"] });
  try {
    allowed = can("admin", "read");
  } finally {
    Reflect.deleteProperty(Object.prototype, "admin");
  }
  expect(allowed).toBe(false);
});
