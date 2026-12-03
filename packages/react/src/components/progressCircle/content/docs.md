---
slug: progress-circle-content
name: ProgressCircleContent
family: Feedback
familyOrder: 2
order: 19
parent: progress-circle
description: Centers the value and the label inside a progress circle.
---

## Examples

### Basic

Put the value and the label inside. They are centered in the ring.

```tsx
<ProgressCircle value={25} max={50}>
  <ProgressCircleContent>
    <ProgressCircleValue />
    <ProgressCircleLabel>/50 Go</ProgressCircleLabel>
  </ProgressCircleContent>
</ProgressCircle>
```

## API Reference

The content is only visual: the circle already announces its value, so it is hidden from assistive technologies. It must be a direct child of `ProgressCircle`.

| Prop                    | Type          | Default | Support      | Description                     |
| ----------------------- | ------------- | ------- | ------------ | ------------------------------- |
| `children`              | `ReactNode`   | —       | Web · Mobile | Content of the center.          |
| `id`, `testId`, `style` | `CommonProps` | —       | Web · Mobile | Identifiers and style override. |
| `className`             | `string`      | —       | Web          | Additional CSS classes.         |
