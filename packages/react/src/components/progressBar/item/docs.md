---
slug: progress-bar-item
name: ProgressBarItem
family: Feedback
familyOrder: 2
order: 13
parent: progress-bar
description: Draws one segment of a progress bar; several items stack.
---

## Examples

### Basic

Each item is a segment sized by its `value` on the scale of the bar. Items stack in the order they are written.

```tsx
<ProgressBar>
  <ProgressBarItems>
    <ProgressBarItem value={15} />
    <ProgressBarItem value={15} color="information" />
    <ProgressBarItem value={15} color="success" />
    <ProgressBarItem value={30} color="warning" />
  </ProgressBarItems>
</ProgressBar>
```

## API Reference

The total of the items never goes past `max`: the last items are cut. Without `color`, the colors follow the position: `primary`, `information`, `success`, `warning`, `accent`, `error`, `brand`, then `secondary`. It must be a direct child of `ProgressBarItems`.

| Prop                    | Type          | Default           | Support      | Description                                  |
| ----------------------- | ------------- | ----------------- | ------------ | -------------------------------------------- |
| `value`                 | `number`      | —                 | Web · Mobile | Size of the segment on the scale of the bar. |
| `color`                 | `TextColor`   | color by position | Web · Mobile | Segment color, as in `Text`.                 |
| `id`, `testId`, `style` | `CommonProps` | —                 | Web · Mobile | Identifiers and style override.              |
| `className`             | `string`      | —                 | Web          | Additional CSS classes.                      |
