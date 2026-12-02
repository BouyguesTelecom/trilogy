---
name: trilogy-cross-app-examples
description: "Add, update, or remove the Trilogy Explorer examples in apps/cross-app whenever a public component is added or removed, or a prop is added, modified, or removed."
---

# Trilogy Cross-App Examples

`apps/cross-app` is the Trilogy Explorer: a single codebase that runs on Web (Vite) and Native (Expo Router) and shows every public component. Keep it in sync with the public API of `@trilogy-ds/react`.

## When to apply

Apply this skill whenever code changes the **public API** of a component in `packages/react/src/components`:

- A public component or subcomponent is **added** or **removed**.
- A public prop, enum member, or accepted value is **added**, **modified** (renamed, retyped, default or behavior changed), or **removed**.

Skip it for changes with no public API effect (internal refactors, bug fixes, style-only fixes, tests, docs, JSDoc) and for sync-only Figma work that does not change code. Do not touch Figma or Code Connect from this skill.

## Where examples live

- One screen per component **family**: `apps/cross-app/src/app/<route>.tsx`, where `<route>` is the lowercase kebab-case family name (`button`, `breadcrumb`, `dropdown`). Subcomponents are shown on their family's screen and never get their own route.
- The same file serves both platforms: Web loads it through `import.meta.glob` in `apps/cross-app/index.tsx`, Native through Expo Router. Routes are registered only in `apps/cross-app/src/data/screenRoutes.ts` (`SCREEN_ROUTES`); there is no other registry or navigation list.
- Model a new screen on an existing one (`button.tsx`, `dropdown.tsx`, `card.tsx`): default export `<Family>Screen`, root `ScrollView` from `../components`, one `Wrapper` (from `../components/wrapper`) per example with a short `title`.
- Import Trilogy components only from `@trilogy-ds/react` (public exports, never deep or relative `packages/react/src` paths). Reuse the cross-app helpers (`IconCamera`, `ScrollView`, `Wrapper`). Do not add dependencies.
- Examples are static and must render on Web and Native; use `react-native` primitives for non-Trilogy elements.
- If a component needs an app-level provider (for example `DropdownPortalProvider` in `apps/cross-app/src/app/_layout.tsx`), add or keep it there, and in `apps/cross-app/index.tsx` for Web when needed.

## What to do

**Component added**

1. Create `apps/cross-app/src/app/<route>.tsx` with a basic example, then one `Wrapper` per variant, size, status, state, or other documented prop value, and a composed example including every public subcomponent of the family.
2. Append the route to `SCREEN_ROUTES`. Extend an existing family screen instead when the component belongs to an existing family.

**Component removed**

1. Delete its example (or the whole screen if the family is gone) and remove its route from `SCREEN_ROUTES`.
2. Remove imports, providers, or helpers that only that example used.

**Prop added**

1. Add a `Wrapper` that demonstrates the prop. For an enum or finite set, show **every value**. For a boolean, show it on and, when it changes rendering, the default off.
2. Show it on the platform(s) that support it; for a platform-only prop, keep the example valid on the other platform (no crash, no type error).

**Prop modified**

1. Update every existing example that uses the old name, type, value, or default so it compiles and still shows the intended behavior.
2. Add or adjust an example when a new value or behavior appeared.

**Prop removed**

1. Remove the prop and any removed values from all examples, and delete examples that existed only for it. No dangling usages.

## Verification

- Run `npx tsc -p apps/cross-app/tsconfig.json --noEmit 2>&1 | grep '^apps/cross-app/src/app/'` and fix every error it reports. The unfiltered output contains unrelated errors from the `@/` alias shared with `packages/react/src` and from `src/theme`; do not fix those here, but report them if they hide a real problem.
- Confirm every file in `apps/cross-app/src/app/*.tsx` (excluding `_*.tsx`) matches an entry in `SCREEN_ROUTES`, and vice versa.
- Report which examples were added, updated, or removed, and any example that could not be verified on Web or Native.
