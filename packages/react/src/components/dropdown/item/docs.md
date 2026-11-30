---
slug: dropdown-item
name: DropdownItem
family: Actions
familyOrder: 1
order: 12
parent: dropdown
description: Runs an action from a dropdown menu.
---

## Examples

### Basic

Each item owns its selection callback.

```tsx
<Dropdown defaultOpen>
  <DropdownTrigger>
    <button type="button">Actions</button>
  </DropdownTrigger>
  <DropdownMenu>
    <DropdownItem onSelect={() => console.log("Selected")}>Open</DropdownItem>
  </DropdownMenu>
</Dropdown>
```

## API Reference

| Prop                                 | Type          | Default | Support      | Description                                 |
| ------------------------------------ | ------------- | ------- | ------------ | ------------------------------------------- |
| `active`                             | `boolean`     | `false` | Web · Mobile | Marks the current item.                     |
| `disabled`                           | `boolean`     | `false` | Web · Mobile | Prevents selection.                         |
| `onSelect`                           | `() => void`  | —       | Web · Mobile | Called when selected.                       |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Item content, optionally including an icon. |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style overrides.            |
