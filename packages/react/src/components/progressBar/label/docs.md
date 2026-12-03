---
slug: progress-bar-label
name: ProgressBarLabel
family: Feedback
familyOrder: 2
order: 10
parent: progress-bar
description: Shows the label of a progress bar and names it for assistive technologies.
---

## Examples

### Basic

Put the label inside the bar. It sits at the top left, above the track.

```tsx
<ProgressBar value={56}>
  <ProgressBarLabel>Upload progress</ProgressBarLabel>
</ProgressBar>
```

## API Reference

The text of the label is the accessible name of the progress bar. It must be a direct child of `ProgressBar`.

| Prop              | Type          | Default | Support      | Description                    |
| ----------------- | ------------- | ------- | ------------ | ------------------------------ |
| `children`        | `ReactNode`   | —       | Web · Mobile | Label content.                 |
| `testId`, `style` | `CommonProps` | —       | Web · Mobile | Identifier and style override. |
| `className`       | `string`      | —       | Web          | Additional CSS classes.        |
