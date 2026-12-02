---
slug: tooltip-trigger
name: TooltipTrigger
family: Feedback
familyOrder: 2
order: 9
parent: tooltip
description: The element a tooltip describes.
---

## Examples

### Basic

Place the label as text inside the trigger. Text renders in a focusable element so keyboard users can open the tooltip.

```tsx
<Tooltip>
  <TooltipTrigger>Hover me</TooltipTrigger>
  <TooltipContent>Lorem ipsum</TooltipContent>
</Tooltip>
```

### Element

Pass an element to describe your own control, such as a `Button`.

```tsx
<Tooltip>
  <TooltipTrigger>
    <Button>Save</Button>
  </TooltipTrigger>
  <TooltipContent>Saves your changes</TooltipContent>
</Tooltip>
```

## API Reference

On Web, an element child is wrapped in a `display: contents` span instead of being cloned and receives `aria-describedby` while the content is open. On Native, the trigger is wrapped in a view that opens the content after a 500 ms long press.

| Prop       | Type        | Default | Support      | Description                                                      |
| ---------- | ----------- | ------- | ------------ | ---------------------------------------------------------------- |
| `children` | `ReactNode` | —       | Web · Mobile | Text rendered in a focusable element, or an element to describe. |
