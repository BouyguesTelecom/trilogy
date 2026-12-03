---
slug: dropdown
name: Dropdown
family: Actions
familyOrder: 1
order: 8
description: Displays a menu of actions from a trigger.
---

## Examples

### Basic

Compose a trigger and a menu with independent actions.

```tsx
<Dropdown>
  <DropdownTrigger>
    <button type="button">Actions</button>
  </DropdownTrigger>
  <DropdownMenu>
    <DropdownItem onSelect={() => console.log("Edit")}>Edit</DropdownItem>
    <DropdownItem disabled>Delete</DropdownItem>
    <DropdownSeparator />
    <DropdownItem active>Current</DropdownItem>
  </DropdownMenu>
</Dropdown>
```

## API Reference

`onSelect` belongs to each item. Selection requests closing the menu; a controlled parent must update `open` in `onOpenChange`.

On Web, the menu is rendered in a portal on `document.body`, so no parent can clip it, and keeps the theme of its trigger. Outside pointer presses, Escape and Tab close the menu and return focus to the trigger. Its position is recalculated from the trigger and viewport: it opens above when below-space is insufficient and above has more room, clamps horizontally to the viewport, and scrolls internally when necessary. Page scrolling is locked by default while open; set `scrollLock={false}` to opt out. On Native, the menu is rendered in a transparent full-screen modal, so it escapes clipping and z-index constraints from parent cards, lists, and modals. Its width may grow to the available screen width and its position is anchored to the trigger. Tapping outside or using Android back closes it; `scrollLock` is Web-only.

| Prop                                 | Type                                                | Default | Support      | Description                                                                                                                                      |
| ------------------------------------ | --------------------------------------------------- | ------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `open`                               | `boolean`                                           | —       | Web · Mobile | Controlled visibility.                                                                                                                           |
| `defaultOpen`                        | `boolean`                                           | `false` | Web · Mobile | Initial uncontrolled visibility.                                                                                                                 |
| `onOpenChange`                       | `(open: boolean, event?: InteractionEvent) => void` | —       | Web · Mobile | Reports requested visibility changes with the next value, then the causing event (`undefined` for a timer, hardware back or a controlled value). |
| `onClick`                            | `ClickEvent` handler                                | —       | Web · Mobile | Trigger activation callback.                                                                                                                     |
| `scrollLock`                         | `boolean`                                           | `true`  | Web          | Prevents page scrolling while open; set false to opt out.                                                                                        |
| `children`                           | `ReactNode`                                         | —       | Web · Mobile | Trigger and menu.                                                                                                                                |
| `id`, `testId`, `className`, `style` | `CommonProps`                                       | —       | Web · Mobile | Identifiers and style overrides.                                                                                                                 |
