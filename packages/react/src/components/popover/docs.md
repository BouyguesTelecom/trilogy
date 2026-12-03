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

### Placement

Force the side of the trigger where the content opens with `placement`: `top`, `right`, `bottom` or `left`. On Web the content opens from the matching edge of the trigger and follows it on scroll.

```tsx
<Popover placement="right">
  <PopoverTrigger>Open Popover</PopoverTrigger>
  <PopoverContent>Popover content</PopoverContent>
</Popover>
```

## API Reference

On Web, the content is rendered in a portal on `document.body`, so no parent can clip it, and keeps the theme of its trigger. Focus moves into the content when it opens; outside pointer presses and Escape close the popover, Escape and tabbing out of the content return focus to the trigger. Without `placement`, the content is positioned from the trigger and viewport and opens above when below-space is insufficient; with `placement`, it opens from the trigger edge, never flips and is not clamped to the viewport. Page scrolling is not locked. On Native, the content is portaled above its parents and anchored to the trigger. Tapping outside or using Android back closes it. Native requires `OverlayPortalProvider` at the application root.

| Prop                                 | Type                                                | Default | Support      | Description                                                                                                                                      |
| ------------------------------------ | --------------------------------------------------- | ------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `open`                               | `boolean`                                           | —       | Web · Mobile | Controlled visibility.                                                                                                                           |
| `defaultOpen`                        | `boolean`                                           | `false` | Web · Mobile | Initial uncontrolled visibility.                                                                                                                 |
| `onOpenChange`                       | `(open: boolean, event?: InteractionEvent) => void` | —       | Web · Mobile | Reports requested visibility changes with the next value, then the causing event (`undefined` for a timer, hardware back or a controlled value). |
| `placement`                          | `PopoverPlacement`                                  | auto    | Web · Mobile | Forces the side: `top`, `right`, `bottom`, `left`.                                                                                               |
| `onClick`                            | `ClickEvent` handler                                | —       | Web · Mobile | Trigger activation callback.                                                                                                                     |
| `children`                           | `ReactNode`                                         | —       | Web · Mobile | Trigger and content.                                                                                                                             |
| `id`, `testId`, `className`, `style` | `CommonProps`                                       | —       | Web · Mobile | Identifiers and style overrides.                                                                                                                 |
