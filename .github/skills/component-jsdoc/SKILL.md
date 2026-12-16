---
name: component-jsdoc
description: "Write, update, or verify the JSDoc of public Trilogy components (comments only) using one identical structure: shared, Web, then Native props."
argument-hint: "Name of the Trilogy component(s) to document"
---

# Trilogy Component JSDoc

Goal: every public component and subcomponent has the same JSDoc structure.

## Scope: comments only

- Edit JSDoc comments only. Never change code, types, imports, destructuring, logic, styles, or tests.
- If the code contradicts the documentation you would write (missing prop, wrong default), report it to the user instead of fixing it.
- Write in English, one short sentence per prop.

## Where to write

For each component `<Name>` in `packages/react/components/<dir>/`:

| File | JSDoc |
| --- | --- |
| `<Name>.tsx` (Web) | Main block above the component declaration |
| `<Name>.native.tsx` (Native) | Same main block, same text |
| `<Name>Props.ts` | One short `/** ... */` above every property declared directly in the interface (not inherited ones) |

- Apply to every subcomponent (for example `BoxContent`, `CardImage`) with its own block.
- If a component has only one implementation file, document that file and skip the other.

## Step 1: resolve the props of each platform

Do this before writing anything. Never decide from the destructured parameters alone.

1. Find the props type each file uses: `forwardRef<XRef, WebProps>` in `<Name>.tsx`, `forwardRef<XNativeRef, NativeProps>` in `<Name>.native.tsx`. They are often different interfaces (for example `BreadcrumbWebProps` for Web, `BreadcrumbProps` for Native).
2. Expand each interface recursively through every `extends` (facets like `Accessibility`, `Dev`, `CommonProps`, `Clickable`, `Invertable`, other component props, `Omit<...>`/`Pick<...>`) until you have the full flat list of props for that platform. Open each facet file in `packages/react/objects/facets/`.
3. Check what each implementation does with each prop, including props that reach the root element through `...others` / rest spread. A forwarded prop has an effect only if the target understands it (`View` accepts `accessibilityLabel`; a DOM element does not, and it does not become `aria-label`). A later spread overrides an earlier fixed attribute.
4. Classify each prop by its **effect**:
   - Has an effect on both platforms: **shared** (describe both behaviors if they differ).
   - Has an effect on Web only: **Web section**, even if the type is declared in the shared interface.
   - Has an effect on Native only: **Native section**, even if the type is declared in the shared interface.
5. The type lists tell you which props exist; the implementation tells you where they are effective. A prop reaching an element through `...others` but absent from that platform's type is not part of its public API: do not list it for that platform.

Example (`Breadcrumb`): `BreadcrumbWebProps extends BreadcrumbProps, CommonProps` and `BreadcrumbProps extends Accessibility, Dev`. `accessibilityLabel` is typed on both but only applied on Native (Web `aria-label` is fixed by the translation), so it goes in the Native section. `id` and `className` exist on Web only. `children` and `testId` are shared.

## Main block structure

Always in this order, with these exact dividers:

```ts
/**
 * <Name> Component
 * <One sentence: what the component is for.>
 * @param <prop> {<Type>} <Description>
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param <prop> {<Type>} <Description>
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param <prop> {<Type>} <Description>
 */
```

1. Title line `<Name> Component`, then one purpose sentence.
2. Shared props first (no divider), then the Web divider and Web-only props, then the Native divider and Native-only props.
3. Omit a divider and its section when that platform has no unique props. Do not write `None.`.
4. If both platforms have the same API, add no divider at all.
5. Inside a section, order props: content (`children`, `label`), visual (`variant`, `status`, `inverted`), behavior (`disabled`, `value`), handlers (`onClick`), then common props (`testId`, `id`).
6. Document every prop from the resolved lists of Step 1, including those inherited through `extends` (`Clickable`, `Accessibility`, `Dev`, `CommonProps`). Do not write a `@param` for `...others` itself, `ref`, or internal props.

## Prop line rules

- Format: `@param name {Type} Description`. Use the real type from `<Name>Props.ts`. For enums, write the enum name and list values in parentheses, for example `(INFO|SUCCESS|WARNING|ERROR)`.
- Mention a default only when the implementation defines one (`Default: <value>.`). If the default differs by platform, say so.
- Handlers use the full signature, information first and event last: `@param onOpenChange {(open: boolean, event?: InteractionEvent) => void}`. State in the description when `event` is `undefined` (timer, hardware back, controlled value).
- Placement follows the effect (Step 1), not the interface that declares the prop. A prop that is effective on one platform only goes in that platform's section. Write the same description in both implementation files; never write "ignored on Web/Native".
- A prop effective on both platforms stays in the shared section, even when the behavior differs. Describe both behaviors.
- If a prop has no effect anywhere, say why. Never invent behavior.

## Props file (`<Name>Props.ts`)

```ts
export interface BadgeProps extends Clickable, CommonProps {
  /** Text shown in the badge */
  label?: string | number
  /** Color variant: `SUCCESS`, `INFO`, `WARNING`, `ERROR`, `MAIN`, or `ACCENT` */
  variant?: BadgeVariant | BadgeVariantValues
}
```

- One single-line comment per directly declared property, consistent with the `@param` text in the main block.
- Handlers repeat the full signature and name the information and the event.
- Do not comment enums, type aliases, or inherited properties (they are documented in the main block only).

## Verification checklist

1. Every prop of each platform's resolved list (including inherited and `...others` forwarded ones) has a `@param` in the right section; none documents a prop that no longer exists.
2. The main block is identical in the Web and Native files.
3. Dividers use the exact text above, in the order shared, Web, Native.
4. Every direct property in `<Name>Props.ts` has a comment matching the main block.
5. `git diff` shows comment lines only.
