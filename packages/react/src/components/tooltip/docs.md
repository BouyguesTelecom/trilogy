---
slug: tooltip
name: Tooltip
family: Feedback
familyOrder: 2
order: 8
description: Shows a short label with an arrow when a trigger is hovered or focused.
---

## Examples

### Basic

Compose a trigger and its content. The content opens on hover or keyboard focus and closes on leave, blur or Escape.

```tsx
<Tooltip>
  <TooltipTrigger>Hover me</TooltipTrigger>
  <TooltipContent>Lorem ipsum dolor sit amet</TooltipContent>
</Tooltip>
```

### Element trigger

Use any element as the trigger; it is described by the content while the tooltip is open.

```tsx
<Tooltip>
  <TooltipTrigger>
    <Button>Save</Button>
  </TooltipTrigger>
  <TooltipContent>Saves your changes</TooltipContent>
</Tooltip>
```

### Placement

Choose the side of the trigger with `placement`: `top`, `right`, `bottom` (default) or `left`. The arrow always points to the trigger.

```tsx
<Tooltip placement="top" defaultOpen>
  <TooltipTrigger>Top</TooltipTrigger>
  <TooltipContent>Lorem ipsum</TooltipContent>
</Tooltip>
```

### Background

Set the content and arrow color with `background` on `TooltipContent`. The text color adapts to the background.

```tsx
<Tooltip defaultOpen>
  <TooltipTrigger>Success</TooltipTrigger>
  <TooltipContent background="success">Saved</TooltipContent>
</Tooltip>
```

### Delay and timeout

By default the content opens immediately and stays open until dismissed. Use `delay` to wait before opening (hover or focus on Web, long-press duration on Native, 500 ms by default there) and `timeout` to close it automatically after a number of milliseconds.

```tsx
<Tooltip delay={300} timeout={3000}>
  <TooltipTrigger>Hover me</TooltipTrigger>
  <TooltipContent>Disappears after 3 seconds</TooltipContent>
</Tooltip>
```

## API Reference

On Web, the content opens on hover or focus of the tooltip area, closes on leave, blur or Escape, and is rendered in a portal on `document.body`, anchored to the trigger so it follows it on scroll. On Native there is no hover: a long press on the trigger opens the content, and tapping outside or using Android back closes it. Native requires `OverlayPortalProvider` at the application root.

| Prop                                 | Type                                                | Default  | Support      | Description                                                                                                                                      |
| ------------------------------------ | --------------------------------------------------- | -------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `open`                               | `boolean`                                           | —        | Web · Mobile | Controlled visibility.                                                                                                                           |
| `defaultOpen`                        | `boolean`                                           | `false`  | Web · Mobile | Initial uncontrolled visibility.                                                                                                                 |
| `onOpenChange`                       | `(open: boolean, event?: InteractionEvent) => void` | —        | Web · Mobile | Reports requested visibility changes with the next value, then the causing event (`undefined` for a timer, hardware back or a controlled value). |
| `placement`                          | `TooltipPlacement`                                  | `bottom` | Web · Mobile | Side of the trigger: `top`, `right`, `bottom`, `left`.                                                                                           |
| `delay`                              | `number` (ms)                                       | —        | Web · Mobile | Delay before opening; on Mobile, the long-press duration (500 by default).                                                                       |
| `timeout`                            | `number` (ms)                                       | —        | Web · Mobile | Closes the open content after this time; stays open by default.                                                                                  |
| `children`                           | `ReactNode`                                         | —        | Web · Mobile | Trigger and content.                                                                                                                             |
| `id`, `testId`, `className`, `style` | `CommonProps`                                       | —        | Web · Mobile | Identifiers and style overrides.                                                                                                                 |
