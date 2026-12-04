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

Compose a `Stepper`, which wraps one `Step` per step. `value` is the position of the active step, starting from 1: it and the steps before it are dark blue, the next ones are grey. The children of the active `Step` are its label, shown above the bars. `Stepper` automatically displays the counter.

```tsx
<Stepper value={2} accessibilityLabel="Checkout progress">
  <Step>Panier</Step>
  <Step>Livraison</Step>
  <Step>Paiement</Step>
  <Step>Confirmation</Step>
</Stepper>
```

### Status

A `Step` with a `status` takes the status color instead of its position color, whether it is before, at, or after the active step.

```tsx
<Stepper value={3}>
  <Step status="success" />
  <Step status="warning" />
  <Step>Paiement</Step>
  <Step status="error" />
  <Step />
</Stepper>
```

### Translation

The counter and accessible names are in English by default. Translate them with `getLabelText` and `stepLabel` on `Stepper`; `accessibilityLabel` names the list.

```tsx
const formatStep = (step: number, count: number) => `Étape ${step} sur ${count}`

<Stepper value={2} accessibilityLabel="Progression" getLabelText={formatStep} stepLabel={formatStep}>
  <Step>Panier</Step>
  <Step>Livraison</Step>
  <Step>Paiement</Step>
</Stepper>
```

## API Reference

`Stepper` holds the active step and counts the steps of its children `Step`, which must be its direct child. A `value` past the last step fills every bar, and the `Stepper` then reads the last step.
