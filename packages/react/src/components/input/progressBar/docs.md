---
slug: input-progress-bar
name: InputProgressBar
family: Forms
familyOrder: 6
order: 23
parent: input
description: Shows how many requirements of an input are met, with a color that follows the progress.
---

## Examples

### Basic

Pass the number of met requirements in `value` and their total in `max`. The bar is an error up to half, a warning below the total, and a success when complete.

```tsx
<InputProgressBar
  value={2}
  max={4}
  accessibilityLabel="Password requirements met"
/>
```

### Colors

The color is chosen from the share of met requirements, not set by a prop.

```tsx
<div className="preview-stack">
  <InputProgressBar value={1} max={4} accessibilityLabel="One of four met" />
  <InputProgressBar value={3} max={4} accessibilityLabel="Three of four met" />
  <InputProgressBar value={4} max={4} accessibilityLabel="All met" />
</div>
```

## API Reference

`InputProgressBar` is a `ProgressBar` exposed as a progress bar with its value and `max`, named by `accessibilityLabel`. Inside an `InputSecurity`, `value` and `max` default to the number of `valid` rules and the number of rules, so you can leave them out. Write the state of each requirement in text with `InputRules` too, so the color is not the only cue.

| Prop                    | Type          | Default                 | Support      | Description                          |
| ----------------------- | ------------- | ----------------------- | ------------ | ------------------------------------ |
| `value`                 | `number`      | `0`, or the valid rules | Web · Mobile | Number of met requirements.          |
| `max`                   | `number`      | `100`, or the rules     | Web · Mobile | Total number of requirements.        |
| `accessibilityLabel`    | `string`      | —                       | Web · Mobile | Accessible name of the progress bar. |
| `id`, `testId`, `style` | `CommonProps` | —                       | Web · Mobile | Identifiers and style override.      |
| `className`             | `string`      | —                       | Web          | Additional CSS classes.              |
