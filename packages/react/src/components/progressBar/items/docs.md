---
slug: progress-bar-items
name: ProgressBarItems
family: Feedback
familyOrder: 2
order: 12
parent: progress-bar
description: Holds the segments of a progress bar and draws its track.
---

## Examples

### Basic

Put one `ProgressBarItem` per segment inside. They stack in the order they are written.

```tsx
<ProgressBar>
  <ProgressBarItems>
    <ProgressBarItem value={30} />
    <ProgressBarItem value={20} color="success" />
  </ProgressBarItems>
</ProgressBar>
```

## API Reference

It draws the track and exposes the bar to assistive technologies as a progress bar, with the value, `min` and `max` of the `ProgressBar`. It must be a direct child of `ProgressBar`. Use the `value` shorthand of `ProgressBar` instead for a single segment.

| Prop                    | Type          | Default | Support      | Description                     |
| ----------------------- | ------------- | ------- | ------------ | ------------------------------- |
| `children`              | `ReactNode`   | —       | Web · Mobile | `ProgressBarItem` children.     |
| `id`, `testId`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style override. |
| `className`             | `string`      | —       | Web          | Additional CSS classes.         |
