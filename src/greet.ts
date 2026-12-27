/** Greets someone by name. Without a usable name, greets everyone. */
export function greet(name: string): string {
  const trimmed = name.trim();
  return `Hello, ${trimmed === "" ? "everyone" : trimmed}!`;
}
