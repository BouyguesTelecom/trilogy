---
slug: dropdown-separator
name: DropdownSeparator
family: Actions
familyOrder: 1
order: 13
parent: dropdown
description: Separates groups of dropdown actions.
---

## Examples

### Basic

Separate adjacent actions.

```tsx
<Dropdown defaultOpen>
  <DropdownTrigger>
    <button type="button">Actions</button>
  </DropdownTrigger>
  <DropdownMenu>
    <DropdownItem>Edit</DropdownItem>
    <DropdownSeparator />
    <DropdownItem>Delete</DropdownItem>
  </DropdownMenu>
</Dropdown>
```

## API Reference

| Prop                                 | Type          | Default | Support      | Description                      |
| ------------------------------------ | ------------- | ------- | ------------ | -------------------------------- |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style overrides. |
