---
slug: popover-content
name: PopoverContent
family: Actions
familyOrder: 1
order: 13
parent: popover
description: Floating panel with a white background and shadow.
---

## Examples

### Basic

Place any content inside the panel.

```tsx
<Popover defaultOpen>
  <PopoverTrigger>Open Popover</PopoverTrigger>
  <PopoverContent>Popover content</PopoverContent>
</Popover>
```

## API Reference

| Prop                                 | Type          | Default | Support      | Description                      |
| ------------------------------------ | ------------- | ------- | ------------ | -------------------------------- |
| `children`                           | `ReactNode`   | —       | Web · Mobile | Panel content.                   |
| `id`, `testId`, `className`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style overrides. |
