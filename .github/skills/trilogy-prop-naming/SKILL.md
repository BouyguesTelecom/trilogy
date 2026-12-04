---
name: trilogy-prop-naming
description: "Harmonize public prop and event-handler names across Trilogy components: one canonical name per concept (variant, orientation, placement, align, open/onOpenChange, onClick, ...). Apply whenever a public prop is added, renamed, or retyped."
---

# Trilogy Prop Naming

Two props that do the same thing must have the same name, the same value set, and the same type shape in every component. Apply this skill to every public prop, event handler, and shared interface that is created or modified, on React Web and React Native.

## Procedure

1. **Look before naming.** Search existing `*.types.ts` files and `packages/react/src/interfaces/` for the same concept (not only the same word) and reuse the existing name, value set, and enum shape. Check the vocabulary below first.
2. **Use the canonical name** from the table, even if a sibling component still uses an older name. New components and new props never copy a known deviation.
3. **Do not rename an existing public prop silently.** If a requested change touches a known deviation or you find a new one, report it and propose the migration (see Compatibility). Ask before renaming or removing a public prop.
4. **Keep every surface aligned:** types, JSDoc, docs `API Reference` table, stories, tests, `apps/cross-app` examples, and the Figma UI property name (a Figma variant/instance property uses the same name as the React prop it maps to).

## Canonical vocabulary

| Concept                                           | Prop                                                                               | Values / type                                                                                                                    | Reference                                                           | Known deviations                                                                                              |
| ------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Complete visual style of a component              | `variant`                                                                          | enum `<Component>Variant`                                                                                                        | `Button`, `Card`                                                    | —                                                                                                             |
| Semantic status (info, success, warning, error)   | `status`                                                                           | enum `<Component>Status`                                                                                                         | `Alert`                                                             | —                                                                                                             |
| Scale                                             | `size`                                                                             | enum `<Component>Size`                                                                                                           | `Badge`, `Sticker`, `Text`                                          | —                                                                                                             |
| Text color / background color                     | `color` / `background`                                                             | semantic color enums (`TextColor`, `BackgroundColor`)                                                                            | `Text`, `Badge`                                                     | —                                                                                                             |
| Spacing / radius override                         | `padding` / `borderRadius`                                                         | theme token names                                                                                                                | `Card`                                                              | —                                                                                                             |
| Layout axis of children                           | `orientation`                                                                      | `horizontal` \| `vertical`                                                                                                       | `Card`, `ButtonList`                                                | —                                                                                                             |
| Side or corner of an anchor where an element sits | `placement`                                                                        | sides `top`, `right`, `bottom`, `left` or corners `top-left`, `top-right`, `bottom-left`, `bottom-right`                         | `Popover` (sides), `BadgeAnchor` (corners), `Switch.labelPlacement` | —                                                                                                             |
| Alignment along one axis                          | `align`                                                                            | `start` \| `center` \| `end`                                                                                                     | `CardGroupAddOn`                                                    | `ButtonList` mirrors CSS flex with `alignItems` / `justifyContent` (documented exception for flex containers) |
| Rendered HTML tag                                 | `markup`                                                                           | enum `<Component>Markup`                                                                                                         | `Title`, `Text`, `Button`                                           | —                                                                                                             |
| Progress state (completed, current, upcoming)     | `state`                                                                            | enum `<Component>State`; separate from `status`, which is the semantic color                                                     | `TimelineItem`                                                      | —                                                                                                             |
| Boolean state                                     | adjective: `disabled`, `active`, `selected`, `checked`, `loading`, `open`, `inset` | `boolean`, opt-in, never prefixed with `is`, `has`, or `show`                                                                    | `Button`, `DropdownItem`                                            | —                                                                                                             |
| Controlled / uncontrolled state                   | `<state>`, `default<State>`, `on<State>Change(next, event)`                        | `open` / `defaultOpen` / `onOpenChange(open: boolean, event?: InteractionEvent)`; same shape for `page`, `value`, `checked`, ... | `Dropdown`, `AccordionItem`, `Popover`, `Pagination`                | —                                                                                                             |
| Activation                                        | `onClick(event: ClickEvent)` from `OnClickProps`                                   | one handler on both platforms                                                                                                    | `Button`, `Dropdown`, `Popover`                                     | —                                                                                                             |
| Choosing an item                                  | `onSelect`                                                                         | `(event: ClickEvent) => void`                                                                                                    | `DropdownItem`                                                      | —                                                                                                             |
| Content slot                                      | the role name, or `<role>Icon`                                                     | `ReactNode`                                                                                                                      | `Breadcrumb.separator`, `AccordionHeader.expandIcon`                | —                                                                                                             |
| Durations                                         | `delay` (before an action such as opening), `timeout` (automatic dismissal)        | `number` in milliseconds, unset by default                                                                                       | `Tooltip`                                                           | —                                                                                                             |
| Shared                                            | `id`, `testId`, `className`, `style`, `children`, `accessibilityLabel`             | from `CommonProps` / `AccessibilityProps`                                                                                        | all                                                                 | —                                                                                                             |

## Rules behind the table

- **One concept, one name.** `direction` is not a placement and `position` is not an orientation: use `orientation` for the layout axis and `placement` for where an element sits relative to an anchor. Do not introduce synonyms (`appearance`, `kind`, `type`, `theme`, `side`, `location`, `layout`, `mode`) for `variant`, `status`, `orientation`, or `placement`. `type` stays reserved for HTML or protocol types such as `Button.type`.
- **State changes use `on<State>Change`, never `onChange`, `onToggle`, or `onVisibilityChange`.** The handler receives the next value first and the event second (see Handler arguments). A component whose state is a value uses `value`, `defaultValue`, and `onValueChange(value, event)`. If a form-field component needs a native-like `onChange`, ask for a decision first.
- **Public handlers are platform-neutral.** Expose `onClick` (typed with `ClickEvent`), not `onPress`, `onTap`, or `onActivate`, even when the Native implementation uses `onPress` internally.
- **Booleans are adjectives, camelCase, and opt-in.** Do not add a default such as `false` unless it is documented behavior. Use enums, not several booleans, when the values are mutually exclusive.
- **Enums:** follow the architecture skill (`<Component><Prop>`, accept both ``Enum | `${Enum}` ``). Use the same member values for the same concept in every component (for example `horizontal` / `vertical`, never `row` / `column` for `orientation`).
- **Same concept, same value set.** If two components expose `placement`, they use the same value spellings (`top-left`, not `topLeft` or `top_left`), even if each supports a subset.

## Handler arguments: information first, event last

Every public handler has the same shape on Web and Native: `handler(info, event)`.

- **`info`** is what the component reports to the consumer: a single value (`open`, `page`, `values`, `extended`) or, when there are several facts, one object, for example a select reports `onChange({ value, name, id }, event)`. A handler with nothing to report receives the event alone: `onClick(event)`, `onSelect(event)`.
- **`event`** is the platform event that caused the call, forwarded as the same object so the consumer can handle it per device and call `stopPropagation()` or `preventDefault()`. Type it `ClickEvent` for a click or press, and `InteractionEvent` for anything else (keyboard, focus, hover, gesture, outside touch, accessibility action). Both types resolve per platform in `packages/react/src/interfaces`: React synthetic or DOM events on Web, `GestureResponderEvent` or `NativeSyntheticEvent` on Native. Never type a public handler with a React Native or DOM event directly.
- **Required or optional:** `event` is required when the handler can only fire from that user event (`onClick`, `onSelect`, `onPageChange`). It is optional (`event?: InteractionEvent`) when the change can happen without one: a `delay` or `timeout` timer, hardware back, a controlled value reconciled by the parent, a gesture that has no React event. Document when it is `undefined`.
- **Call the handler synchronously inside the event dispatch** when there is an event, so `stopPropagation()` still has an effect. Never call `stopPropagation()` or `preventDefault()` on the event for the consumer, before or after the handler; a disabled control that ignores the interaction and calls no handler is the only exception. Do not wrap or copy the event.
- **Controlled state still reports.** Call the handler with `(next, event)` even when the parent controls the value.
- **Carry the event through the internals:** state setters, context functions and hooks take the event as their last argument (`setOpen(next, event)`), so no layer drops it.
- **Tests** assert the arguments of every handler (`(info, event)`, with `event` defined for user interactions and `undefined` for timers) and, on Web, that a `stopPropagation()` called by the consumer stops the parent's handler.

## Compatibility when renaming

1. Never rename or remove a public prop without explicit approval.
2. **Before the library is in production** (no released consumers), rename directly: no deprecated alias, update every usage. Do not keep dead props for compatibility.
3. **Once a component is in production**, add the canonical prop, keep the old one as a deprecated alias (`@deprecated Use <new>` in its types JSDoc), map both to the same behavior with the canonical prop taking precedence, and cover both in tests.
4. Update types, JSDoc, docs table, stories, tests, `apps/cross-app` examples, and the Figma property name together. Remove an alias only on explicit request.

## Known deviations

Keep these lists current: remove an entry when it is migrated and add any new deviation you find while working. Report new deviations instead of fixing them unrequested.

**Migrated** (renamed directly, no alias, because nothing is in production yet):

- `Card.appearance` / `CardAppearance` → `variant` / `CardVariant`
- `ButtonList.direction` / `ButtonListDirection` (`row` / `column`) → `orientation` / `ButtonListOrientation` (`horizontal` / `vertical`)
- `BadgeAnchor.position` / `BadgeAnchorPosition` → `placement` / `BadgeAnchorPlacement`
- `Button.fullwidth` → `fullWidth`
- `Popover` was created with `placement`
- Handlers now follow `(info, event)`: `onOpenChange`, `onExtendedChange`, `onPageChange`, `onValueChange`, `onValueCommit` and `onSelect` receive the platform event; `Button` no longer stops click propagation itself

**Still open:**

- `ButtonList.alignItems` / `justifyContent`: kept as CSS-flex names by design.
- `Fab.placement` is an object of numeric edge offsets (`{ top, right, bottom, left }`), not a side or corner enum like `Popover` and `BadgeAnchor`.
- `CountdownFormat` members use `SCREAMING_SNAKE_CASE` (`DAY_HOUR_MIN_SEC`) instead of camelCase.
- `DropdownTrigger` accepts only an element (`ReactElement`) while `PopoverTrigger` also accepts text (`ReactNode`).
- `BreadcrumbItem` has `href` / `routerLink` but no `to`, unlike `Button`.
- `AccordionHeaderProps` redeclares `accessibilityLabel` instead of extending `AccessibilityProps`.
- Figma only: `AccordionItem` / `AccordionHeader` use Title-case variant properties (`Open`, `State`) while the rest of the file and the React props use camelCase (`state`, `open`).

## Report

State which canonical names were used, which existing components were checked for the same concept, and any deviation found or migrated.
