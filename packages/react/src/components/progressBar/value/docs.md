---
slug: progress-bar-value
name: ProgressBarValue
family: Feedback
familyOrder: 2
order: 11
parent: progress-bar
description: Shows the current value of a progress bar at the top right.
---

## Examples

### Basic

Without children, it shows the current value of the bar.

```tsx
<ProgressBar value={56}>
  <ProgressBarLabel>Upload progress</ProgressBarLabel>
  <ProgressBarValue />
</ProgressBar>
```

### Custom text

Give it children to replace the text, or use `getValueText` on the bar to format the value everywhere.

```tsx
<ProgressBar value={56}>
  <ProgressBarValue>56 of 100 files</ProgressBarValue>
</ProgressBar>
```

## API Reference

The bar already announces its value, so the displayed text is hidden from assistive technologies. It must be a direct child of `ProgressBar`.

| Prop                    | Type          | Default          | Support      | Description                     |
| ----------------------- | ------------- | ---------------- | ------------ | ------------------------------- |
| `children`              | `ReactNode`   | value of the bar | Web · Mobile | Replaces the current value.     |
| `id`, `testId`, `style` | `CommonProps` | —                | Web · Mobile | Identifiers and style override. |
| `className`             | `string`      | —                | Web          | Additional CSS classes.         |
