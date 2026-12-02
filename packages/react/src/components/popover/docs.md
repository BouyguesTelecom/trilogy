---
slug: popover
name: Popover
family: Actions
familyOrder: 1
order: 11
description: Displays floating content from a trigger.
---

## Examples

### Basic

Compose a trigger and a content panel. Text children render a button.

```tsx
<Popover>
  <PopoverTrigger>Open Popover</PopoverTrigger>
  <PopoverContent>Popover content</PopoverContent>
</Popover>
```

### Element trigger

Use any element as the trigger; it receives the ARIA attributes and the toggle behavior.

```tsx
<Popover>
  <PopoverTrigger>
    <button type="button">Details</button>
  </PopoverTrigger>
  <PopoverContent>Popover content</PopoverContent>
</Popover>
```

## API Reference

On Web, outside pointer presses and Escape close the popover; Escape returns focus to the trigger. The content is positioned from the trigger and viewport, opens above when below-space is insufficient, and does not lock page scrolling. On Native, the content is portaled above its parents and anchored to the trigger. Tapping outside or using Android back closes it. Native requires `PopoverPortalProvider` at the application root.

| Prop                                 | Type                      | Default | Support      | Description                           |
| ------------------------------------ | ------------------------- | ------- | ------------ | ------------------------------------- |
| `open`                               | `boolean`                 | —       | Web · Mobile | Controlled visibility.                |
| `defaultOpen`                        | `boolean`                 | `false` | Web · Mobile | Initial uncontrolled visibility.      |
| `onOpenChange`                       | `(open: boolean) => void` | —       | Web · Mobile | Reports requested visibility changes. |
| `children`                           | `ReactNode`               | —       | Web · Mobile | Trigger and content.                  |
| `id`, `testId`, `className`, `style` | `CommonProps`             | —       | Web · Mobile | Identifiers and style overrides.      |
