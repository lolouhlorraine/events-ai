---
inclusion: fileMatch
fileMatchPattern: ["src/**/*.tsx", "src/**/*.ts", "src/**/*.jsx", "src/**/*.css"]
---
# React (frontend under `src/`)

Applies to all frontend code. React 19 + `react-dom/client` with Vite; React Compiler is enabled, so write plain, idiomatic React.

## Component style

- Function components only; no class components.
- One component per file, PascalCase filename matching the component (`src/components/EventCard.tsx`).
- Type props with a local `Props` interface above the component; annotate return type as `React.JSX.Element` only when useful, otherwise let the compiler infer.
- Do not use `React.FC` or `React.FunctionComponent`; type `children` explicitly (`children?: React.ReactNode`) when a component accepts them.
- Keep components pure: no data fetching, DOM measurement, subscriptions, or `Math.random()` in the render body; those belong in event handlers or effects.

## React Compiler (enabled in `vite.config.ts`)

- The compiler memoizes automatically: write plain code and let it optimize re-renders and expensive render-time calculations.
- Do not add `useMemo`, `useCallback`, or `React.memo` for performance. They remain valid escape hatches when you need precise control over memoization (e.g. keeping an effect dependency stable); note the reason in a comment when you use one.
- Compiler constraints double as style rules: keep values read during render stable, don't mutate props/state/locals mid-render, and avoid reading mutable values (e.g. DOM nodes) outside effects and event handlers.

## React 19 specifics

- Mount with `createRoot` from `react-dom/client` (already done in `src/main.tsx`); never use `ReactDOM.render` or `react-dom` server entry points.
- `forwardRef` is not needed: accept `ref` as a regular prop (`ref?: React.Ref<HTMLDivElement>`) and pass it through.
- Use the built-in `use(Context)` hook or plain `useContext`; wrap providers once near the root (`src/main.tsx` or `App.tsx`), not deep in the tree.
- `StrictMode` is on: effects run twice in development, so make them idempotent and always clean up (AbortController for fetch, remove listeners, clear timers).
- `defaultProps` and `propTypes` on function components are removed in React 19: use ES6 default parameters in the destructured props (`function Heading({ text = 'Hello' }: Props)`) and TypeScript for prop typing.
- The new automatic JSX transform is required by React 19; `@vitejs/plugin-react` already provides it, so never add `import React from 'react'` just for JSX.
- Forms: use controlled inputs and submit handlers; `useActionState`/`useOptimistic` are available from `react` if an async form flow is genuinely needed, but prefer the simplest thing that works in this training project.

## State and data

- Prefer local component state (`useState`) and lifting it up; colocate state with the closest common ancestor of its consumers.
- No global state library for now; add one only if prop drilling demonstrably hurts, and record the decision here.
- Fetch data from the Express backend with `fetch` inside `useEffect` plus an AbortController cleanup, or in event handlers. Type API responses as `unknown` and narrow/validate before use (see `typescript.md`).
- Derive values during render instead of syncing them into state; derive with plain expressions or `use()` rather than mirrored `useEffect` state.

## Project constraints

- Keep the dependency surface small: `react`, `react-dom` only for UI; no UI kit, CSS-in-JS, or icon libraries unless a task explicitly requires one.
- Styling stays plain colocated CSS per component (`.css` next to the component), matching `App.css`.
- `eslint-plugin-react-hooks` v7 runs via `npm run lint` using the `recommended-latest` preset, which also enforces the compiler rules (`purity`, `immutability`, `refs`, `set-state-in-effect`); its warnings are fix-before-done. `npm run build` (`tsc -b` + Vite build) is the verification gate.
