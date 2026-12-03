---
slug: progress-circle
name: ProgressCircle
family: Feedback
familyOrder: 2
order: 16
description: Shows the progress of a task as a ring, or a distribution with several stacked arcs.
---

## Examples

### Basic

Pass the progress in `value`. The ring fills that share of the scale, from `min` (0) to `max` (100), clockwise from the top.

```tsx
<ProgressCircle value={56} />
```

### Full anatomy

Every part together. `ProgressCircleItems` draws the ring with one `ProgressCircleItem` per arc, and `ProgressCircleContent` centers the value and the label. `min`, `max`, `size` and `getValueText` live on the `ProgressCircle`.

```tsx
<ProgressCircle size="large" max={50} getValueText={(value) => `${value} Go`}>
  <ProgressCircleItems>
    <ProgressCircleItem value={10} />
    <ProgressCircleItem value={5} color="information" />
    <ProgressCircleItem value={10} color="success" />
  </ProgressCircleItems>
  <ProgressCircleContent>
    <ProgressCircleValue />
    <ProgressCircleLabel>/50 Go</ProgressCircleLabel>
  </ProgressCircleContent>
</ProgressCircle>
```

### Value and label

With `value`, add `ProgressCircleContent` to show the current value and a label in the center. `getValueText` formats the value, for example with a unit; it is also the spoken text.

```tsx
<ProgressCircle value={25} max={50} getValueText={(value) => `${value} Go`}>
  <ProgressCircleContent>
    <ProgressCircleValue />
    <ProgressCircleLabel>/50 Go</ProgressCircleLabel>
  </ProgressCircleContent>
</ProgressCircle>
```

### Size

`size` sets the diameter and the size of the text in the center: `small` (80px), `default` (120px) or `large` (160px).

```tsx
<div className="preview-stack">
  <ProgressCircle value={25} size="small" />
  <ProgressCircle value={25} size="default" />
  <ProgressCircle value={25} size="large" />
</div>
```

### Stacked

Wrap `ProgressCircleItem` children in `ProgressCircleItems` to stack arcs: each item is one arc, sized by its own `value`, one after the other in the order they are written. Without `color`, the items take the default colors by position.

```tsx
<ProgressCircle>
  <ProgressCircleItems>
    <ProgressCircleItem value={15} />
    <ProgressCircleItem value={15} color="information" />
    <ProgressCircleItem value={15} color="success" />
    <ProgressCircleItem value={30} color="warning" />
  </ProgressCircleItems>
  <ProgressCircleContent>
    <ProgressCircleValue />
  </ProgressCircleContent>
</ProgressCircle>
```

### Color

Use `color` on a circle with `value`, and `color` on each `ProgressCircleItem` when stacked. Colors are the text colors.

```tsx
<div className="preview-stack">
  <ProgressCircle value={40} color="success" />
  <ProgressCircle>
    <ProgressCircleItems>
      <ProgressCircleItem value={20} color="error" />
      <ProgressCircleItem value={30} color="brand" />
    </ProgressCircleItems>
  </ProgressCircle>
</div>
```

## API Reference

The ring is exposed as a progress bar with its value, `min` and `max`, and `accessibilityLabel` names it. The center is hidden from assistive technologies so the value is not read twice. `ProgressCircleItems` and `ProgressCircleContent` must be direct children of `ProgressCircle`. Without `ProgressCircleItems`, the `value` shorthand draws the ring. The current value is `min` plus the sum of the items, and the sum never goes past `max`.

| Prop                    | Type                                     | Default   | Support      | Description                                                    |
| ----------------------- | ---------------------------------------- | --------- | ------------ | -------------------------------------------------------------- |
| `children`              | `ReactNode`                              | —         | Web · Mobile | `ProgressCircleItems` and `ProgressCircleContent` children.    |
| `value`                 | `number`                                 | —         | Web · Mobile | Shorthand for a single arc. Ignored when the circle has items. |
| `min`                   | `number`                                 | `0`       | Web · Mobile | Lowest value of the scale. The ring starts here.               |
| `max`                   | `number`                                 | `100`     | Web · Mobile | Highest value of the scale.                                    |
| `size`                  | `ProgressCircleSize`                     | `default` | Web · Mobile | `small` (80px), `default` (120px) or `large` (160px).          |
| `color`                 | `TextColor`                              | `primary` | Web · Mobile | Color of the `value` shorthand.                                |
| `getValueText`          | `(value: number, max: number) => string` | —         | Web · Mobile | Displayed and spoken text of the current value.                |
| `accessibilityLabel`    | `string`                                 | —         | Web · Mobile | Accessible name of the progress circle.                        |
| `id`, `testId`, `style` | `CommonProps`                            | —         | Web · Mobile | Identifiers and style override.                                |
| `className`             | `string`                                 | —         | Web          | Additional CSS classes.                                        |
