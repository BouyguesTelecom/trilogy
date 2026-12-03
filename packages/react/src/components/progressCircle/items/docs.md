---
slug: progress-circle-items
name: ProgressCircleItems
family: Feedback
familyOrder: 2
order: 17
parent: progress-circle
description: Draws the ring of a progress circle and holds its arcs.
---

## Examples

### Basic

Put one `ProgressCircleItem` per arc inside. They stack clockwise from the top in the order they are written.

```tsx
<ProgressCircle>
  <ProgressCircleItems>
    <ProgressCircleItem value={30} />
    <ProgressCircleItem value={20} color="success" />
  </ProgressCircleItems>
</ProgressCircle>
```

## API Reference

It draws the track and exposes the circle to assistive technologies as a progress bar, with the value, `min` and `max` of the `ProgressCircle`. It must be a direct child of `ProgressCircle`. Use the `value` shorthand of `ProgressCircle` for a single arc.

| Prop                    | Type          | Default | Support      | Description                     |
| ----------------------- | ------------- | ------- | ------------ | ------------------------------- |
| `children`              | `ReactNode`   | —       | Web · Mobile | `ProgressCircleItem` children.  |
| `id`, `testId`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style override. |
| `className`             | `string`      | —       | Web          | Additional CSS classes.         |
