# okala-sandbox

A tiny TypeScript library of text helpers. okala practises on it: nothing here ships anywhere.

```bash
corepack pnpm install
corepack pnpm test
corepack pnpm typecheck
```

| Function | What it does |
|---|---|
| `greet(name)` | `Hello, Ada!`, or `Hello, everyone!` without a name |
| `truncate(text, max)` | Shortens a text to `max` characters, `…` included |

One function per file in `src/`, exported from `src/index.ts`, with its tests in `test/`.
