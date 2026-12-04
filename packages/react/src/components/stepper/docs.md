---
slug: stepper
name: Stepper
family: Navigation
familyOrder: 5
order: 10
description: Shows the progress through a sequence of steps.
---

## Examples

### Basic

Compose a `StepperLabel`, which writes the active step, and `Steps`, which wraps one `Step` per step. `value` is the position of the active step, from 1: it and the steps before it are dark blue, the next ones are grey. The children of the active `Step` are its label, shown above the bars.

```tsx
<Stepper value={2}>
  <StepperLabel />
  <Steps accessibilityLabel="Checkout progress">
    <Step>Panier</Step>
    <Step>Livraison</Step>
    <Step>Paiement</Step>
    <Step>Confirmation</Step>
  </Steps>
</Stepper>
```

### Status

A `Step` with a `status` takes the status color instead of its position color, whether it is before, at or after the active step.

```tsx
<Stepper value={3}>
  <StepperLabel />
  <Steps accessibilityLabel="Checkout progress">
    <Step status="success" />
    <Step status="warning" />
    <Step>Paiement</Step>
    <Step status="error" />
    <Step />
  </Steps>
</Stepper>
```

### Translation

The text of `StepperLabel` and the accessible names of the steps are in English by default. Translate them with `getLabelText` on `StepperLabel` and `stepLabel` on `Stepper`.

```tsx
<Stepper value={2} stepLabel={(step, count) => `Étape ${step} sur ${count}`}>
  <StepperLabel getLabelText={(step, count) => `Étape ${step} sur ${count}`} />
  <Steps accessibilityLabel="Progression">
    <Step>Panier</Step>
    <Step>Livraison</Step>
    <Step>Paiement</Step>
  </Steps>
</Stepper>
```

## API Reference

`Stepper` holds the active step and counts the steps of its `Steps`, which must be its direct child. `StepperLabel` is optional. A `value` past the last step fills every bar, and the `StepperLabel` then reads the last step.
