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
