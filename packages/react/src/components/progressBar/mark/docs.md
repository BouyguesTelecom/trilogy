---
slug: progress-bar-mark
name: ProgressBarMark
family: Feedback
familyOrder: 2
order: 15
parent: progress-bar
description: Shows a value below the track of a progress bar, at its place on the scale.
---

## Examples

### Basic

Without children, a mark shows its `value`.

```tsx
<ProgressBar value={45}>
  <ProgressBarMarks>
    <ProgressBarMark value={0} />
    <ProgressBarMark value={50} />
    <ProgressBarMark value={100} />
  </ProgressBarMarks>
</ProgressBar>
```

### Custom content

Give it children to replace the text.

```tsx
<ProgressBar value={45}>
  <ProgressBarMarks>
    <ProgressBarMark value={0}>Start</ProgressBarMark>
    <ProgressBarMark value={100}>Done</ProgressBarMark>
  </ProgressBarMarks>
</ProgressBar>
```

## API Reference

The mark is placed from the `min` and `max` of the `ProgressBar`, and its edge is kept inside the bar at both ends. It must be inside `ProgressBarMarks`.

| Prop                    | Type          | Default | Support      | Description                                  |
| ----------------------- | ------------- | ------- | ------------ | -------------------------------------------- |
| `value`                 | `number`      | —       | Web · Mobile | Value on the scale where the mark is placed. |
| `children`              | `ReactNode`   | `value` | Web · Mobile | Replaces the displayed text.                 |
| `id`, `testId`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style override.              |
| `className`             | `string`      | —       | Web          | Additional CSS classes.                      |
