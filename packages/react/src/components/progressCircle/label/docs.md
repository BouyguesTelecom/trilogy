---
slug: progress-circle-label
name: ProgressCircleLabel
family: Feedback
familyOrder: 2
order: 21
parent: progress-circle
description: Shows a secondary text under the value of a progress circle.
---

## Examples

### Basic

Use it for the maximum or the unit, under the value.

```tsx
<ProgressCircle value={25} max={50}>
  <ProgressCircleContent>
    <ProgressCircleValue />
    <ProgressCircleLabel>/50 Go</ProgressCircleLabel>
  </ProgressCircleContent>
</ProgressCircle>
```

## API Reference

Its size follows the `size` of the circle. Place it after `ProgressCircleValue`, inside `ProgressCircleContent`.

| Prop                    | Type          | Default | Support      | Description                     |
| ----------------------- | ------------- | ------- | ------------ | ------------------------------- |
| `children`              | `ReactNode`   | —       | Web · Mobile | Label content.                  |
| `id`, `testId`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style override. |
| `className`             | `string`      | —       | Web          | Additional CSS classes.         |
