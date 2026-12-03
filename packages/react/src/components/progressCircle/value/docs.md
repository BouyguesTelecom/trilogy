---
slug: progress-circle-value
name: ProgressCircleValue
family: Feedback
familyOrder: 2
order: 20
parent: progress-circle
description: Shows the current value in the center of a progress circle.
---

## Examples

### Basic

Without children, it shows the current value of the circle. Its size follows the `size` of the circle.

```tsx
<ProgressCircle value={25} max={50} getValueText={(value) => `${value} Go`}>
  <ProgressCircleContent>
    <ProgressCircleValue />
  </ProgressCircleContent>
</ProgressCircle>
```

## API Reference

Give it children to replace the text, or use `getValueText` on the circle to format the value everywhere. It must be inside a `ProgressCircle`.

| Prop                    | Type          | Default             | Support      | Description                     |
| ----------------------- | ------------- | ------------------- | ------------ | ------------------------------- |
| `children`              | `ReactNode`   | value of the circle | Web · Mobile | Replaces the current value.     |
| `id`, `testId`, `style` | `CommonProps` | —                   | Web · Mobile | Identifiers and style override. |
| `className`             | `string`      | —                   | Web          | Additional CSS classes.         |
