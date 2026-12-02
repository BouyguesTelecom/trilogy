---
slug: dropdown-menu
name: DropdownMenu
family: Actions
familyOrder: 1
order: 10
parent: dropdown
description: Contains the dropdown actions.
---

## Examples

### Basic

Place items inside the menu.

On Web, the menu flips above the trigger when needed, clamps to the viewport edges, and uses internal scrolling when its content is taller than the available space.

On Web, the menu is rendered in a portal on `document.body`. On Native, the menu opens in a transparent full-screen modal anchored to the trigger, so parent containers cannot clip it; the panel can use the available screen width.

```tsx
<Dropdown defaultOpen>
  <DropdownTrigger>
    <button type="button">Actions</button>
  </DropdownTrigger>
  <DropdownMenu>
    <DropdownItem>Open</DropdownItem>
  </DropdownMenu>
</Dropdown>
```

## API Reference

| Prop                                 | Type          | Default | Support      | Description                      |
| ------------------------------------ | ------------- | ------- | ------------ | -------------------------------- |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Menu content.                    |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style overrides. |
