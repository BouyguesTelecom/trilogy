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
    <DropdownItem onSelect={(event) => console.log("Selected", event.type)}>
      Open
    </DropdownItem>
  </DropdownMenu>
</Dropdown>
```

## API Reference

| Prop                                 | Type                          | Default | Support      | Description                                                      |
| ------------------------------------ | ----------------------------- | ------- | ------------ | ---------------------------------------------------------------- |
| `active`                             | `boolean`                     | `false` | Web · Mobile | Marks the current item with a subtle surface and semibold label. |
| `disabled`                           | `boolean`                     | `false` | Web · Mobile | Prevents selection.                                              |
| `onSelect`                           | `(event: ClickEvent) => void` | —       | Web · Mobile | Called when selected.                                            |
| `children`                           | `ReactNode`                   | —       | Web · Mobile | Item content, optionally including an icon.                      |
| `id`, `testId`, `className`, `style` | `CommonProps`                 | —       | Web · Mobile | Identifiers and style overrides.                                 |

Each item uses `spacing-sm` (12 px) padding and `radius-sm` corners on Web and Native. Long labels wrap within the item instead of forcing horizontal scrolling.
