---
slug: dropdown-trigger
name: DropdownTrigger
family: Actions
familyOrder: 1
order: 9
parent: dropdown
description: Toggles a dropdown menu.
---

## Examples

### Basic

Place the label inside the trigger.

```tsx
<Dropdown>
  <DropdownTrigger>
    <button type="button">Actions</button>
  </DropdownTrigger>
  <DropdownMenu>
    <DropdownItem>Open</DropdownItem>
  </DropdownMenu>
</Dropdown>
```

## API Reference

| Prop                                 | Type           | Default | Support      | Description                             |
| ------------------------------------ | -------------- | ------- | ------------ | --------------------------------------- |
| `children`                           | `ReactElement` | —       | Web · Mobile | Élément unique cloné comme déclencheur. |
| `id`, `testId`, `className`, `style` | `CommonProps`  | —       | Web · Mobile | Identifiers and style overrides.        |
