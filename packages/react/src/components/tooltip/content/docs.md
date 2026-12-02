---
slug: tooltip-content
name: TooltipContent
family: Feedback
familyOrder: 2
order: 10
parent: tooltip
description: The label shown by a tooltip, with a background and an arrow.
---

## Examples

### Basic

Place the label inside the content. Text is styled automatically on Native.

```tsx
<Tooltip defaultOpen>
  <TooltipTrigger>Hover me</TooltipTrigger>
  <TooltipContent>Lorem ipsum dolor sit amet</TooltipContent>
</Tooltip>
```

### Background

Use `background` to change the color of the content and its arrow; the text switches between the default and the inverse color to stay readable.

```tsx
<Tooltip defaultOpen>
  <TooltipTrigger>Warning</TooltipTrigger>
  <TooltipContent background="warning">Check your input</TooltipContent>
</Tooltip>
```

## API Reference

| Prop                                 | Type               | Default     | Support      | Description                                       |
| ------------------------------------ | ------------------ | ----------- | ------------ | ------------------------------------------------- |
| `background`                         | `BackgroundColors` | `secondary` | Web · Mobile | Semantic background of the content and its arrow. |
| `children`                           | `ReactNode`        | —           | Web · Mobile | Label content.                                    |
| `id`, `testId`, `className`, `style` | `CommonProps`      | —           | Web · Mobile | Identifiers and style overrides.                  |
