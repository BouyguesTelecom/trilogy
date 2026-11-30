---
slug: dropdown-group
name: DropdownGroup
family: Actions
familyOrder: 1
order: 11
parent: dropdown
description: Groups related dropdown items.
---

## Examples

### Basic

Group related actions in a menu.

```tsx
<Dropdown defaultOpen>
  <DropdownTrigger>
    <button type="button">Actions</button>
  </DropdownTrigger>
  <DropdownMenu>
    <DropdownGroup>
      <DropdownItem>Open</DropdownItem>
    </DropdownGroup>
  </DropdownMenu>
</Dropdown>
```

## API Reference

| Prop                                 | Type          | Default | Support      | Description                      |
| ------------------------------------ | ------------- | ------- | ------------ | -------------------------------- |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Grouped items.                   |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style overrides. |
