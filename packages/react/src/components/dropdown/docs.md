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

On Web, outside pointer presses and Escape close the menu. Its position is recalculated from the trigger and viewport: it opens above when below-space is insufficient and above has more room, clamps horizontally to the viewport, and scrolls internally when necessary. Page scrolling is locked by default while open; set `scrollLock={false}` to opt out. On Native, outside taps do not close the menu and `scrollLock` is ignored. The Native menu is positioned within its parent and may be clipped by ancestors.

| Prop                                 | Type                      | Default | Support      | Description                                               |
| ------------------------------------ | ------------------------- | ------- | ------------ | --------------------------------------------------------- |
| `open`                               | `boolean`                 | —       | Web · Mobile | Controlled visibility.                                    |
| `defaultOpen`                        | `boolean`                 | `false` | Web · Mobile | Initial uncontrolled visibility.                          |
| `onOpenChange`                       | `(open: boolean) => void` | —       | Web · Mobile | Reports requested visibility changes.                     |
| `onClick`                            | `ClickEvent` handler      | —       | Web · Mobile | Trigger activation callback.                              |
| `scrollLock`                         | `boolean`                 | `true`  | Web          | Prevents page scrolling while open; set false to opt out. |
| `children`                           | `ReactNode`               | —       | Web · Mobile | Trigger and menu.                                         |
| `id`, `testId`, `className`, `style` | `CommonProps`             | —       | Web · Mobile | Identifiers and style overrides.                          |
