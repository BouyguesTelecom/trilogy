---
slug: progress-bar
name: ProgressBar
family: Feedback
familyOrder: 2
order: 9
description: Shows the progress of a task, or a distribution with several stacked segments.
---

## Examples

### Basic

Pass the progress in `value`. The bar fills that share of the scale, from `min` (0) to `max` (100).

```tsx
<ProgressBar value={56} />
```

### Full anatomy

Every part together. `ProgressBarLabel` and `ProgressBarValue` come first, then `ProgressBarItems` with one `ProgressBarItem` per segment, then `ProgressBarMarks` with one `ProgressBarMark` per value. `min`, `max` and `getValueText` live on the `ProgressBar`.

```tsx
<ProgressBar
  min={0}
  max={100}
  getValueText={(value, max) => `${value} / ${max} GB`}
>
  <ProgressBarLabel>Disk usage</ProgressBarLabel>
  <ProgressBarValue />
  <ProgressBarItems>
    <ProgressBarItem value={15} />
    <ProgressBarItem value={15} color="information" />
    <ProgressBarItem value={15} color="success" />
    <ProgressBarItem value={30} color="warning" />
  </ProgressBarItems>
  <ProgressBarMarks>
    <ProgressBarMark value={0}>0</ProgressBarMark>
    <ProgressBarMark value={50}>50 GB</ProgressBarMark>
    <ProgressBarMark value={100}>100 GB</ProgressBarMark>
  </ProgressBarMarks>
</ProgressBar>
```

### Label and value

Compose the bar with `ProgressBarLabel`, shown at the top left and naming the bar, and `ProgressBarValue`, shown at the top right with the current value.

```tsx
<ProgressBar value={56}>
  <ProgressBarLabel>Upload progress</ProgressBarLabel>
  <ProgressBarValue />
</ProgressBar>
```

### Format the value

`getValueText` formats the current value, for example with a unit. It is displayed by `ProgressBarValue` and spoken by assistive technologies. Give `ProgressBarValue` children to replace the text.

```tsx
<ProgressBar value={65} getValueText={(value, max) => `${value} / ${max} GB`}>
  <ProgressBarLabel>Storage</ProgressBarLabel>
  <ProgressBarValue />
</ProgressBar>
```

### Stacked

Wrap `ProgressBarItem` children in `ProgressBarItems` to stack segments: each item is one segment, sized by its own `value`, in the order they are written. Without `color`, the items take the default colors by position.

```tsx
<ProgressBar>
  <ProgressBarLabel>Disk usage</ProgressBarLabel>
  <ProgressBarValue />
  <ProgressBarItems>
    <ProgressBarItem value={15} />
    <ProgressBarItem value={15} color="information" />
    <ProgressBarItem value={15} color="success" />
    <ProgressBarItem value={30} color="warning" />
  </ProgressBarItems>
</ProgressBar>
```

### Color

Use `color` on a bar with `value`, and `color` on each `ProgressBarItem` when stacked. Colors are the text colors.

```tsx
<div className="preview-stack">
  <ProgressBar value={40} color="success" />
  <ProgressBar>
    <ProgressBarItems>
      <ProgressBarItem value={20} color="error" />
      <ProgressBarItem value={30} color="brand" />
    </ProgressBarItems>
  </ProgressBar>
</div>
```

### Scale

`min` and `max` set the scale. The bar starts at `min` and every `value` is a size on that scale: with `min={20}`, `[30]` shows 50.

```tsx
<ProgressBar value={30} min={20} max={120}>
  <ProgressBarLabel>Temperature</ProgressBarLabel>
  <ProgressBarValue />
</ProgressBar>
```

### Marks

Display values below the track with `ProgressBarMarks`, which holds one `ProgressBarMark` per value. Each mark is placed at its `value` on the scale; its children replace the displayed text.

```tsx
<ProgressBar value={45}>
  <ProgressBarLabel>Level</ProgressBarLabel>
  <ProgressBarMarks>
    <ProgressBarMark value={0}>Start</ProgressBarMark>
    <ProgressBarMark value={50}>Half</ProgressBarMark>
    <ProgressBarMark value={100}>Done</ProgressBarMark>
  </ProgressBarMarks>
</ProgressBar>
```

## API Reference

The bar is exposed as a progress bar with its value, `min` and `max`. `ProgressBarLabel` names it, or `accessibilityLabel` when there is none. The label, the value and the marks shown on screen are hidden from assistive technologies so they are not read twice. `ProgressBarLabel`, `ProgressBarValue`, `ProgressBarItems` and `ProgressBarMarks` must be direct children of `ProgressBar`, written in the order they appear: label and value first, then the track, then the marks. Without `ProgressBarItems`, the `value` shorthand draws the track between the label and the marks. The current value is `min` plus the sum of the items, and the sum never goes past `max`. The component has no indeterminate state.

| Prop                    | Type                                     | Default   | Support      | Description                                                                                 |
| ----------------------- | ---------------------------------------- | --------- | ------------ | ------------------------------------------------------------------------------------------- |
| `children`              | `ReactNode`                              | —         | Web · Mobile | `ProgressBarLabel`, `ProgressBarValue`, `ProgressBarItems` and `ProgressBarMarks` children. |
| `value`                 | `number`                                 | —         | Web · Mobile | Shorthand for a single segment. Ignored when the bar has `ProgressBarItems`.                |
| `min`                   | `number`                                 | `0`       | Web · Mobile | Lowest value of the scale. The bar starts here.                                             |
| `max`                   | `number`                                 | `100`     | Web · Mobile | Highest value of the scale.                                                                 |
| `color`                 | `TextColor`                              | `primary` | Web · Mobile | Color of the `value` shorthand.                                                             |
| `getValueText`          | `(value: number, max: number) => string` | —         | Web · Mobile | Displayed and spoken text of the current value.                                             |
| `accessibilityLabel`    | `string`                                 | —         | Web · Mobile | Accessible name when there is no `ProgressBarLabel`.                                        |
| `id`, `testId`, `style` | `CommonProps`                            | —         | Web · Mobile | Identifiers and style override.                                                             |
| `className`             | `string`                                 | —         | Web          | Additional CSS classes.                                                                     |
