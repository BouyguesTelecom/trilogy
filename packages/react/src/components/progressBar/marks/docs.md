---
slug: progress-bar-marks
name: ProgressBarMarks
family: Feedback
familyOrder: 2
order: 14
parent: progress-bar
description: Holds the marks displayed below the track of a progress bar.
---

## Examples

### Basic

Put one `ProgressBarMark` per value inside. The row sits below the track.

```tsx
<ProgressBar value={45}>
  <ProgressBarMarks>
    <ProgressBarMark value={0} />
    <ProgressBarMark value={100} />
  </ProgressBarMarks>
</ProgressBar>
```

## API Reference

The marks are only visual: the progress bar already announces its value, so the row is hidden from assistive technologies. It must be a direct child of `ProgressBar`, after the label.

| Prop                    | Type          | Default | Support      | Description                     |
| ----------------------- | ------------- | ------- | ------------ | ------------------------------- |
| `children`              | `ReactNode`   | —       | Web · Mobile | `ProgressBarMark` children.     |
| `id`, `testId`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style override. |
| `className`             | `string`      | —       | Web          | Additional CSS classes.         |
