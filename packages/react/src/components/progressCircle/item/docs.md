---
slug: progress-circle-item
name: ProgressCircleItem
family: Feedback
familyOrder: 2
order: 18
parent: progress-circle
description: Draws one arc of a progress circle; several items stack.
---

## Examples

### Basic

Each item is an arc sized by its `value` on the scale of the circle.

```tsx
<ProgressCircle>
  <ProgressCircleItems>
    <ProgressCircleItem value={15} />
    <ProgressCircleItem value={15} color="information" />
    <ProgressCircleItem value={30} color="warning" />
  </ProgressCircleItems>
</ProgressCircle>
```

## API Reference

The total of the items never goes past `max`: the last items are cut. Without `color`, the colors follow the position: `primary`, `information`, `success`, `warning`, `accent`, `error`, `brand`, then `secondary`. The arc is drawn by the ring, so `style` and `className` are not available. It must be a direct child of `ProgressCircleItems`.

| Prop           | Type          | Default           | Support      | Description                                 |
| -------------- | ------------- | ----------------- | ------------ | ------------------------------------------- |
| `value`        | `number`      | —                 | Web · Mobile | Size of the arc on the scale of the circle. |
| `color`        | `TextColor`   | color by position | Web · Mobile | Arc color, as in `Text`.                    |
| `id`, `testId` | `CommonProps` | —                 | Web · Mobile | Identifiers.                                |
