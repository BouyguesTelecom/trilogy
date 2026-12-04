---
slug: step
name: Step
family: Navigation
familyOrder: 5
order: 13
parent: stepper
description: One bar of a stepper; its children are its label.
---

## Examples

### Basic

A step is a bar. Its children are its label, shown above the bars while it is the active step.

```tsx
<Stepper value={1}>
  <StepperLabel />
  <Steps accessibilityLabel="Progress">
    <Step>Informations</Step>
    <Step>Paiement</Step>
  </Steps>
</Stepper>
```

### Status

`status` colors the step: `information`, `warning`, `success` or `error`.

```tsx
<Stepper value={4}>
  <Steps accessibilityLabel="Progress">
    <Step status="information" />
    <Step status="success" />
    <Step status="warning" />
    <Step status="error" />
  </Steps>
</Stepper>
```

## API Reference

The active step fills from its start, over 400ms, when the stepper is mounted and when a step becomes the active one; the steps before it are already full, and a step that is no longer reached empties at once; with reduced motion enabled it changes instantly. The color of a step comes from its `status` first, then from its position: dark blue when it is the active step or comes before it, grey otherwise. The step is not rendered with its children: `Steps` shows them. The step is named by the `stepLabel` of the stepper, with its status, unless it has an `accessibilityLabel`. It must be a direct child of `Steps`.
