# okala-sandbox

A tiny TypeScript library of text helpers. okala practises on it: nothing here ships anywhere.

```bash
corepack pnpm install
corepack pnpm test
corepack pnpm typecheck
```

| Function | What it does |
|---|---|
| `clamp(n, min, max)` | Keeps `n` between `min` and `max`, both included, and refuses `NaN` or `min` above `max`: `clamp(42, 0, 10)` gives `10` |
| `can(role, action)` | Tells whether an `owner`, `editor` or `viewer` may do an action, and refuses anything unknown: `can("editor", "delete")` gives `false` |
| `celsiusToFahrenheit(celsius)` | Converts degrees Celsius to degrees Fahrenheit, without rounding the result: `celsiusToFahrenheit(100)` gives `212` |
| `chunk(items, size)` | Splits an array into arrays of `size` items, the last one maybe shorter, and refuses a `size` that is not a whole number of 1 or more: `chunk([1, 2, 3, 4, 5], 2)` gives `[[1, 2], [3, 4], [5]]` |
| `fibonacci(n)` | Gives the number at position `n` of the Fibonacci sequence, `n` from 0 to 78: `fibonacci(10)` gives `55` |
| `formatBytes(bytes)` | Writes a file size with the unit `B`, `kB`, `MB` or `GB`: `formatBytes(1500)` gives `1.5 kB` |
| `greet(name)` | `Hello, Ada!`, or `Hello, everyone!` without a name |
| `initials(name)` | Gives the uppercase first letter of each word of a name: `Élodie Durand` gives `ÉD` |
| `parseDuration(text)` | Turns a duration into seconds: `1h 30m 15s` gives `5415`, `1h30` gives `5400` |
| `slugify(text)` | Turns a title into a URL part: `Été à Libreville` gives `ete-a-libreville` |
| `square(n)` | Multiplies `n` by itself, without rounding the result: `square(5)` gives `25` |
| `subtract(a, b)` | Subtracts `b` from `a`, without rounding the result: `subtract(5, 3)` gives `2` |
| `toRoman(n)` | Writes a whole number in Roman numerals, `n` from 1 to 3999: `toRoman(2026)` gives `MMXXVI` |
| `truncate(text, max)` | Shortens a text to `max` characters, `…` included |

One function per file in `src/`, exported from `src/index.ts`, with its tests in `test/`.
