---
slug: steps
name: Steps
family: Navigation
familyOrder: 5
order: 12
parent: stepper
description: Wraps the steps of a stepper and shows the label of the active one.
---

## Examples

### Basic

Put one `Step` per step in `Steps`. It lays them out as a row of bars, and shows the children of the active `Step` above them. Give it an `accessibilityLabel` that names the sequence.

```tsx
<Stepper value={1}>
  <Steps accessibilityLabel="Checkout progress">
    <Step>Panier</Step>
    <Step>Livraison</Step>
    <Step>Paiement</Step>
  </Steps>
</Stepper>
```

## API Reference

The bars are a list in which the active one is the current step. A text label is styled as the label of the step; any other element is kept as it is. `Step` must be a direct child of `Steps`, which must be a direct child of `Stepper`.
