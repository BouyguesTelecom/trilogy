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
    <DropdownGroup>
      <DropdownItem onSelect={() => console.log("Edit")}>Edit</DropdownItem>
      <DropdownItem disabled>Delete</DropdownItem>
    </DropdownGroup>
    <DropdownSeparator />
    <DropdownItem active>Current</DropdownItem>
  </DropdownMenu>
</Dropdown>
```

## API Reference

`onSelect` belongs to each item. Selection requests closing the menu; a controlled parent must update `open` in `onOpenChange`.

On Web, outside pointer presses and Escape close the menu. On Native, the trigger, selection, and Android hardware back request closure; outside taps do not. The Native menu is positioned within its parent and may be clipped by ancestors.

| Prop                                 | Type                      | Default | Support      | Description                           |
| ------------------------------------ | ------------------------- | ------- | ------------ | ------------------------------------- |
| `open`                               | `boolean`                 | —       | Web · Mobile | Controlled visibility.                |
| `defaultOpen`                        | `boolean`                 | `false` | Web · Mobile | Initial uncontrolled visibility.      |
| `onOpenChange`                       | `(open: boolean) => void` | —       | Web · Mobile | Reports requested visibility changes. |
| `onClick`                            | `ClickEvent` handler      | —       | Web · Mobile | Trigger activation callback.          |
| `children`                           | `ReactNode`               | —       | Web · Mobile | Trigger and menu.                     |
| `id`, `testId`, `className`, `style` | `CommonProps`             | —       | Web · Mobile | Identifiers and style overrides.      |
