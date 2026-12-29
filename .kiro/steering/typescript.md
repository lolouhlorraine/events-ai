---
inclusion: fileMatch
fileMatchPattern: ["**/*.ts", "**/*.tsx", "**/tsconfig.*.json"]
---

# TypeScript Conventions

Applies to all TypeScript in the repo: frontend code under `src/` and the Express backend (`server.ts`). Each scope has its own tsconfig (`tsconfig.app.json` for `src/`, `tsconfig.server.json` for `server.ts`).

## Compile-time rules (already enforced by `tsconfig.app.json`)

- `strict` is on: no implicit `any`, no unchecked nullable access. Fix the code, don't loosen the config.
- `verbatimModuleSyntax` is on: use `import type { X }` (or `type { X }` within a mixed import) for types, values for runtime imports.
- `erasableSyntaxOnly` is on: no `enum` (including `const enum`), no constructor parameter properties, no namespaces with runtime code. Use `const` objects with `as const`, plain unions, and explicit class fields instead.
- `noUnusedLocals` / `noUnusedParameters` are on: delete genuinely unused locals and parameters. The `_` prefix is reserved for intentionally unused function parameters (TypeScript exempts them from `noUnusedParameters`); it is not a way to keep dead locals around.

## Naming Conventions
- Use camelCase for variables and functions
- Use PascalCase for classes, interfaces, type aliases, and React components
- Use UPPER_SNAKE_CASE only for hardcoded primitive constants (URLs, config keys); other module-level constants stay camelCase

## File Structure
- One component per file, PascalCase filename matching the component (matches `react.md`)
- Non-component modules (types, hooks, utils) use camelCase filenames, colocated with their feature
- Import modules directly; do not create `index.ts` barrel files

## Style
- Infer types where the compiler can; annotate function boundaries (parameters and return types) and exported APIs. Don't restate what initialization already proves.
- Never use `any`. For untrusted input (API responses, parsed JSON), type it as `unknown` and narrow, or validate against an explicit interface before use.
- Model event data with explicit exported interfaces so the backend contract is visible and reusable (`server.ts` exports the server-side shape; mirror it in `src/types.ts` for the frontend).
- Prefer discriminated unions over optional-field soup for variant data (e.g. event status, category).
- Prefer `type` aliases for unions/aliases and `interface` for object shapes that API consumers may extend.
- Prefer `value satisfies Type` (TS 4.9+, available here) over `value as Type` when you need to check an object literal against a type while keeping its narrower inferred type.
- No non-null assertions (`!`) except where a DOM/ref invariant is genuinely guaranteed (e.g. `document.getElementById` on a Vite-controlled root); otherwise narrow.
- Keep assertions minimal and safe: `as const`, or validate; avoid chain-casts through `unknown` to force a type.
- Errors from `catch` are `unknown` under strict mode; narrow before reading properties.

## Verification
- `npm run build` runs `tsc -b` (app, node, and server configs) and is the type-check gate; run it (and `npm run lint`) before considering frontend or backend work done.
